export interface UnifiedLeadRecord {
  id: string;
  name: string;
  email: string;
  company: string;
  phone?: string;
  source: string;
  notes: string;
  createdAt: string;
}

export interface PersistenceStatus {
  persistent: boolean;
  provider: 'supabase' | 'google-sheets' | 'memory-only';
  emailAlerts: boolean;
}

const ADMIN_SECRET = process.env.APEX_ADMIN_KEY || 'apex-lab-secret-2026';

// Keep in-memory list anchored on globalThis across Next.js dev/warm serverless reloads
const globalForLeads = globalThis as unknown as {
  __apexUnifiedLeads?: UnifiedLeadRecord[];
};

if (!globalForLeads.__apexUnifiedLeads) {
  globalForLeads.__apexUnifiedLeads = [];
}

export function getPersistenceStatus(): PersistenceStatus {
  const hasSupabase = Boolean(
    process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY
  );
  const hasSheets = Boolean(process.env.LEADS_SCRIPT_URL);
  const hasResend = Boolean(process.env.RESEND_API_KEY);

  return {
    persistent: hasSupabase || hasSheets,
    provider: hasSupabase ? 'supabase' : hasSheets ? 'google-sheets' : 'memory-only',
    emailAlerts: hasResend || hasSheets,
  };
}

export async function saveUnifiedLead(record: UnifiedLeadRecord): Promise<void> {
  globalForLeads.__apexUnifiedLeads!.unshift(record);

  const tasks: Promise<unknown>[] = [];

  // 1. Optional permanent Supabase PostgreSQL via REST (zero extra deps)
  if (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    const baseUrl = process.env.SUPABASE_URL.replace(/\/+$/, '');
    tasks.push(
      fetch(`${baseUrl}/rest/v1/apex_leads`, {
        method: 'POST',
        headers: {
          apikey: process.env.SUPABASE_SERVICE_ROLE_KEY,
          Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`,
          'Content-Type': 'application/json',
          Prefer: 'return=minimal',
        },
        body: JSON.stringify({
          id: record.id,
          name: record.name,
          email: record.email,
          company: record.company,
          phone: record.phone || null,
          source: record.source,
          notes: record.notes,
          created_at: record.createdAt,
        }),
      }).catch((err) => console.error('[leadsStore] Supabase save error:', err))
    );
  }

  // 2. Optional permanent Google Sheets + Gmail Alert via Google Apps Script Web App
  if (process.env.LEADS_SCRIPT_URL) {
    tasks.push(
      fetch(process.env.LEADS_SCRIPT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          key: ADMIN_SECRET,
          ...record,
        }),
      }).catch((err) => console.error('[leadsStore] Google Sheets save error:', err))
    );
  }

  // 3. Optional instant email notification via Resend (free tier: 3,000/month forever)
  if (process.env.RESEND_API_KEY && process.env.INTERNAL_ALERT_EMAIL) {
    tasks.push(
      fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL || 'Apex & Core Alerts <onboarding@resend.dev>',
          to: [process.env.INTERNAL_ALERT_EMAIL],
          subject: `[Apex & Core Lead] ${record.name} (${record.source})`,
          html: `
            <h2>New Website Submission (${record.id})</h2>
            <p><strong>Source:</strong> ${record.source}</p>
            <p><strong>Name:</strong> ${record.name}</p>
            <p><strong>Email:</strong> ${record.email}</p>
            <p><strong>Company:</strong> ${record.company}</p>
            ${record.phone ? `<p><strong>Phone:</strong> ${record.phone}</p>` : ''}
            <p><strong>Details:</strong> ${record.notes}</p>
            <p><strong>Submitted At:</strong> ${record.createdAt}</p>
          `,
        }),
      }).catch((err) => console.error('[leadsStore] Resend email error:', err))
    );
  }

  await Promise.allSettled(tasks);
}

export async function getAllUnifiedLeads(): Promise<UnifiedLeadRecord[]> {
  const byId = new Map<string, UnifiedLeadRecord>();

  // Start with warm in-memory records
  for (const item of globalForLeads.__apexUnifiedLeads!) {
    byId.set(item.id, item);
  }

  // Fetch persistent history from Supabase if configured
  if (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    try {
      const baseUrl = process.env.SUPABASE_URL.replace(/\/+$/, '');
      const res = await fetch(
        `${baseUrl}/rest/v1/apex_leads?select=*&order=created_at.desc&limit=200`,
        {
          headers: {
            apikey: process.env.SUPABASE_SERVICE_ROLE_KEY,
            Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`,
          },
          cache: 'no-store',
        }
      );
      if (res.ok) {
        const rows = (await res.json()) as Array<Record<string, string>>;
        for (const r of rows) {
          byId.set(r.id, {
            id: r.id,
            name: r.name,
            email: r.email,
            company: r.company || 'Direct Inquiry',
            phone: r.phone || undefined,
            source: r.source || 'Website',
            notes: r.notes || '',
            createdAt: r.created_at,
          });
        }
      }
    } catch (err) {
      console.error('[leadsStore] Supabase fetch error:', err);
    }
  } else if (process.env.LEADS_SCRIPT_URL) {
    // Otherwise fetch persistent history from Google Sheets Web App if configured
    try {
      const sep = process.env.LEADS_SCRIPT_URL.includes('?') ? '&' : '?';
      const res = await fetch(
        `${process.env.LEADS_SCRIPT_URL}${sep}action=list&key=${encodeURIComponent(ADMIN_SECRET)}`,
        { cache: 'no-store' }
      );
      if (res.ok) {
        const payload = (await res.json()) as { leads?: UnifiedLeadRecord[] };
        for (const r of payload.leads || []) {
          if (r?.id) byId.set(r.id, r);
        }
      }
    } catch (err) {
      console.error('[leadsStore] Google Sheets fetch error:', err);
    }
  }

  return Array.from(byId.values()).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}
