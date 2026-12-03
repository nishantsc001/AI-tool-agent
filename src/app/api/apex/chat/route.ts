import { NextResponse } from 'next/server';
import {
  BRAND_INFO,
  SERVICES,
  PRICING_TIERS,
  PRICING_ADDONS,
  PROCESS_STEPS,
} from '@/data/apexData';

interface ChatTurn {
  role: 'user' | 'assistant';
  content: string;
}

interface ChatRequestBody {
  message: string;
  history?: ChatTurn[];
  isUnlocked?: boolean;
  currentPath?: string;
}

export interface AssistantAction {
  type: 'open-demo' | 'open-team-form' | 'scroll-pricing';
  label: string;
}

interface AssistantReply {
  reply: string;
  actions?: AssistantAction[];
  provider: 'gemini' | 'openai' | 'grounded-kb';
}

function buildSystemContext(isUnlocked: boolean): string {
  const pricingSummary = isUnlocked
    ? PRICING_TIERS.map(
        (t) => `- ${t.name}: ${t.monthlyPrice} (${t.billingNote}) + ${t.setupFee}. Highlights: ${t.features.slice(0, 3).join('; ')}`
      ).join('\n') +
      '\nAdd-Ons:\n' +
      PRICING_ADDONS.map((a) => `- ${a.name}: ${a.price} (${a.billingCycle})`).join('\n')
    : 'Pricing Policy: Exact dollar prices are unlocked only after the visitor verifies Name, Valid Email ID, and optional Company Name on the Pricing section or Demo Unlock prompt. Explain the package structure honestly without revealing locked figures until unlocked.';

  const servicesSummary = SERVICES.map(
    (s) => `- ${s.title}: ${s.description} Typical outcome: ${s.typicalOutcome}`
  ).join('\n');

  const processSummary = PROCESS_STEPS.map(
    (p) => `- Step ${p.number} (${p.title}, ${p.timeframe}): ${p.description}`
  ).join('\n');

  return [
    `You are APEX, the intelligent website assistant for ${BRAND_INFO.name} (${BRAND_INFO.title}).`,
    'Answer concisely (2-4 short sentences or concise bullets), clearly, and accurately based ONLY on verified facts below.',
    'Do NOT invent features, discounts, SLAs, or prices that are not listed below. Do NOT claim backend integrations execute inside this chat.',
    'Encourage interested visitors to test the Live 24/7 AI Demo or request a setup walkthrough with the team.',
    '',
    'CORE CAPABILITIES:',
    servicesSummary,
    '',
    'AI VOICE RECEPTIONIST REAL-TIME FLOW:',
    '- Answers inbound calls 24/7 in under 0.5 seconds with natural conversational voice.',
    '- Shares verified business hours, services, and FAQs.',
    '- Checks live calendar availability and books appointments automatically with confirmation.',
    '- Transfers urgent inquiries live to staff with full call summary context.',
    '- Syncs caller details, transcripts, and bookings into CRMs/calendars.',
    '',
    'IMPLEMENTATION TIMELINE:',
    processSummary,
    '',
    'PRICING:',
    pricingSummary,
  ].join('\n');
}

function buildGroundedFallback(
  message: string,
  isUnlocked: boolean
): { reply: string; actions: AssistantAction[] } {
  const q = message.toLowerCase();

  if (q.includes('demo') || q.includes('call') || q.includes('test') || q.includes('number')) {
    return {
      reply: isUnlocked
        ? `Your live AI demo access is already unlocked! You can call our 24/7 AI Voice Receptionist directly at ${BRAND_INFO.phoneDisplay} to test real-time call answering and appointment booking.`
        : 'You can test our 24/7 AI Voice Receptionist live by phone right now. Enter your name and valid email (company optional) to unlock the demo number and hear how it answers in under 0.5 seconds.',
      actions: [
        { type: 'open-demo', label: isUnlocked ? `Dial Live: ${BRAND_INFO.phoneDisplay}` : 'Unlock Live AI Demo' },
        { type: 'open-team-form', label: 'Request Setup' },
      ],
    };
  }

  if (q.includes('book') || q.includes('appointment') || q.includes('schedule')) {
    return {
      reply:
        'During an incoming call, the AI checks your live calendar availability in real time, offers open time slots to the customer, reserves the chosen slot immediately, and triggers confirmation + CRM logging with zero manual entry.',
      actions: [
        { type: 'open-demo', label: isUnlocked ? 'Call Live AI Demo' : 'Try Live Demo Call' },
        { type: 'open-team-form', label: 'Talk to Our Team' },
      ],
    };
  }

  if (q.includes('crm') || q.includes('calendar') || q.includes('sync') || q.includes('integrat') || q.includes('add-on') || q.includes('roi') || q.includes('website')) {
    return {
      reply:
        'Every call syncs caller details, transcripts, and booked slots directly into calendars and CRMs (Google Calendar, Outlook, HubSpot, Salesforce, Dentrix, or PostgreSQL). You can also add a fast booking website page and Meta CAPI / Google Offline Conversion revenue tracking anytime.',
      actions: [
        { type: 'scroll-pricing', label: isUnlocked ? 'View Add-On Pricing' : 'Unlock Pricing & Add-Ons' },
        { type: 'open-team-form', label: 'Discuss Your Stack' },
      ],
    };
  }

  if (q.includes('price') || q.includes('pricing') || q.includes('cost') || q.includes('package') || q.includes('plan')) {
    if (isUnlocked) {
      return {
        reply:
          'Here are our verified packages:\n• AI Voice Receptionist: $497/mo + $950 one-time setup (up to 1,000 mins/mo, live booking & urgent transfers)\n• Growth Systems Suite: $1,250/mo + $2,400 setup (Voice + Booking Website + Bidirectional CRM Sync)\n• Enterprise Architecture: From $3,500/mo (multi-location SIP, Meta CAPI / Google OCT & HIPAA BAA)\nModular add-ons start at $250/mo.',
        actions: [
          { type: 'scroll-pricing', label: 'Compare All Plans' },
          { type: 'open-team-form', label: 'Request Custom Scope' },
        ],
      };
    }

    return {
      reply:
        'We offer three tiers — AI Voice Receptionist (Core), Growth Systems Suite (Voice + Web + CRM), and Enterprise Architecture — plus modular add-ons. Per our pricing policy, exact rates unlock immediately once you enter your Name, Valid Email ID, and optional Company Name.',
      actions: [
        { type: 'scroll-pricing', label: 'Unlock Pricing Now' },
        { type: 'open-demo', label: 'Unlock Demo & Pricing' },
      ],
    };
  }

  if (q.includes('team') || q.includes('talk') || q.includes('human') || q.includes('setup') || q.includes('contact') || q.includes('consult')) {
    return {
      reply:
        'I can connect you directly with the Apex & Core engineering team for a setup walkthrough (typical launch takes under 7 days for core voice reception). Share your details below and our team will reach out cleanly.',
      actions: [{ type: 'open-team-form', label: 'Send Brief to Our Team' }],
    };
  }

  if (q.includes('how') || q.includes('work') || q.includes('voice') || q.includes('receptionist')) {
    return {
      reply:
        'Our 24/7 AI Voice Receptionist picks up every inbound call in under 0.5 seconds, answers questions about your hours and services, checks live calendar availability to book appointments automatically, and transfers urgent callers to your staff with a summary.',
      actions: [
        { type: 'open-demo', label: isUnlocked ? 'Call Live AI Demo' : 'Try Live AI Demo' },
        { type: 'scroll-pricing', label: isUnlocked ? 'View Pricing' : 'Unlock Pricing' },
      ],
    };
  }

  return {
    reply:
      'I can walk you through how our 24/7 AI Voice Receptionist handles calls and calendar bookings in real time, explain our CRM/Website/Ad ROI add-ons, or help you test the live phone demo and setup options. What would you like to focus on?',
    actions: [
      { type: 'open-demo', label: isUnlocked ? 'Call Live AI Demo' : 'Try Live AI Demo' },
      { type: 'open-team-form', label: 'Talk to Our Team' },
    ],
  };
}

function inferActionsFromText(
  message: string,
  reply: string,
  isUnlocked: boolean
): AssistantAction[] {
  const combined = `${message} ${reply}`.toLowerCase();
  const actions: AssistantAction[] = [];

  if (combined.includes('demo') || combined.includes('call')) {
    actions.push({
      type: 'open-demo',
      label: isUnlocked ? `Dial Live: ${BRAND_INFO.phoneDisplay}` : 'Try Live AI Demo',
    });
  }
  if (combined.includes('pricing') || combined.includes('package') || combined.includes('unlock')) {
    actions.push({
      type: 'scroll-pricing',
      label: isUnlocked ? 'View Pricing Tiers' : 'Unlock Pricing',
    });
  }
  if (actions.length < 2) {
    actions.push({ type: 'open-team-form', label: 'Talk to Our Team' });
  }
  return actions.slice(0, 2);
}

async function queryGemini(
  apiKey: string,
  systemPrompt: string,
  history: ChatTurn[],
  userMessage: string
): Promise<string | null> {
  const contents = [
    ...history.slice(-6).map((t) => ({
      role: t.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: t.content }],
    })),
    { role: 'user', parts: [{ text: userMessage }] },
  ];

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents,
        generationConfig: { temperature: 0.35, maxOutputTokens: 320 },
      }),
    }
  );
  if (!res.ok) return null;
  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  return typeof text === 'string' && text.trim() ? text.trim() : null;
}

async function queryOpenAI(
  apiKey: string,
  systemPrompt: string,
  history: ChatTurn[],
  userMessage: string
): Promise<string | null> {
  const messages = [
    { role: 'system', content: systemPrompt },
    ...history.slice(-6).map((t) => ({ role: t.role, content: t.content })),
    { role: 'user', content: userMessage },
  ];

  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages,
      temperature: 0.35,
      max_tokens: 320,
    }),
  });
  if (!res.ok) return null;
  const data = await res.json();
  const text = data?.choices?.[0]?.message?.content;
  return typeof text === 'string' && text.trim() ? text.trim() : null;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ChatRequestBody;
    const message = typeof body.message === 'string' ? body.message.trim() : '';
    const isUnlocked = Boolean(body.isUnlocked);
    const history = Array.isArray(body.history) ? body.history : [];

    if (!message) {
      return NextResponse.json({ error: 'Message is required.' }, { status: 400 });
    }

    const systemPrompt = buildSystemContext(isUnlocked);
    const geminiKey = (process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || '').trim();
    const openaiKey = (process.env.OPENAI_API_KEY || '').trim();

    if (geminiKey) {
      try {
        const aiText = await queryGemini(geminiKey, systemPrompt, history, message);
        if (aiText) {
          const payload: AssistantReply = {
            reply: aiText,
            actions: inferActionsFromText(message, aiText, isUnlocked),
            provider: 'gemini',
          };
          return NextResponse.json(payload);
        }
      } catch {
        // Fall through cleanly to secondary provider / grounded knowledge engine
      }
    }

    if (openaiKey) {
      try {
        const aiText = await queryOpenAI(openaiKey, systemPrompt, history, message);
        if (aiText) {
          const payload: AssistantReply = {
            reply: aiText,
            actions: inferActionsFromText(message, aiText, isUnlocked),
            provider: 'openai',
          };
          return NextResponse.json(payload);
        }
      } catch {
        // Fall through cleanly to grounded knowledge engine
      }
    }

    const fallback = buildGroundedFallback(message, isUnlocked);
    const payload: AssistantReply = {
      reply: fallback.reply,
      actions: fallback.actions,
      provider: 'grounded-kb',
    };
    return NextResponse.json(payload);
  } catch {
    return NextResponse.json(
      { error: 'Unable to process APEX chat message right now.' },
      { status: 500 }
    );
  }
}
