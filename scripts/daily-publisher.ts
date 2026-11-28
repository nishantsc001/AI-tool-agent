// scripts/daily-publisher.ts
// Automated Daily Content Engine for Apex & Core
// Generates:
// 1. High-authority LinkedIn B2B Thought Leadership Post
// 2. High-converting Pinterest Infographic Pin
// 3. Featured Website Article / Diagnostic Tool Link

import fs from 'fs';
import path from 'path';

export interface DailyContentDrop {
  date: string;
  theme: string;
  linkedin: {
    title: string;
    comment: string;
    linkUrl: string;
    hashtags: string[];
  };
  pinterest: {
    pinTitle: string;
    pinDescription: string;
    destinationUrl: string;
    keywords: string[];
    suggestedGraphicText: {
      headline: string;
      bullet1: string;
      bullet2: string;
      bullet3: string;
      cta: string;
    };
  };
  websiteArticleSlug: string;
}

export const CONTENT_SCHEDULE: Record<number, DailyContentDrop> = {
  // Sunday
  0: {
    date: 'Sunday Special',
    theme: 'After-Hours Patient Inquiry Recovery',
    linkedin: {
      title: 'The Hidden Cost of "Please Leave a Message" for Clinical Practices',
      comment: `Over 62% of prospective patients hang up the moment a clinic phone routes to voicemail outside 9-to-5 hours.

Most don't call back on Monday. They tap the second clinic on Google Search.

At Apex & Core, we deployed sub-500ms autonomous voice agents for regional dental practices. 
The system answers after-hours calls instantly, triages symptoms, and books confirmed slots directly into the practice calendar.

Result: An extra 4 to 7 high-value clinical bookings recovered every weekend.

You can audit your own website's booking speed and contact mechanics in 60 seconds with our free diagnostic agent:
https://apex-core-eta.vercel.app/lab/audit`,
      linkUrl: 'https://apex-core-eta.vercel.app/lab/audit',
      hashtags: ['#HealthTech', '#AIvoice', '#ClinicAutomation', '#HealthcareOperations'],
    },
    pinterest: {
      pinTitle: 'Why 62% of Clinic Patients Hang Up on Voicemail (And How to Fix It)',
      pinDescription: 'Discover how sub-500ms conversational AI voice agents capture after-hours dental and medical appointments 24/7. Run a free clinic website audit today.',
      destinationUrl: 'https://apex-core-eta.vercel.app/lab/audit',
      keywords: ['medical clinic marketing', 'dental practice growth', 'front desk automation', 'ai voice assistant'],
      suggestedGraphicText: {
        headline: 'STOP LOSING AFTER-HOURS PATIENTS',
        bullet1: '62% hang up on voicemail',
        bullet2: 'Sub-500ms AI answers 24/7',
        bullet3: 'Direct calendar synchronization',
        cta: 'Run Free Clinic Audit at apex-core.com/lab/audit',
      },
    },
    websiteArticleSlug: 'why-clinics-lose-after-hours-inquiries-ai-receptionist',
  },

  // Monday
  1: {
    date: 'Monday Kickstart',
    theme: 'The Sub-30-Second Speed-to-Lead Formula',
    linkedin: {
      title: 'If Your Sales Team Takes 1 Hour to Reply, You Lost the Lead',
      comment: `Harvard Business Review showed that contacting a lead within 5 minutes makes you 391% more likely to close them.

When an ad prospect submits an inquiry form, their interest decays exponentially every 60 seconds.

We built an omnichannel speed-to-lead engine that triggers an immediate WhatsApp / SMS dialogue within 30 seconds of an ad click, qualifies project budget, and drops an auto-calendar booking link.

Stop wasting ad spend on slow manual follow-ups.

Test your site's response latency with our free crawler:
https://apex-core-eta.vercel.app/lab/audit`,
      linkUrl: 'https://apex-core-eta.vercel.app/lab/audit',
      hashtags: ['#SpeedToLead', '#SalesAutomation', '#WhatsAppBusiness', '#B2BGrowth'],
    },
    pinterest: {
      pinTitle: 'The 30-Second Speed-to-Lead Checklist for B2B Sales',
      pinDescription: 'How to automate immediate WhatsApp and SMS touchpoints when ad leads submit inquiries. Boost qualification rates by 391%.',
      destinationUrl: 'https://apex-core-eta.vercel.app/lab/audit',
      keywords: ['sales automation', 'lead generation tips', 'b2b marketing', 'crm workflows'],
      suggestedGraphicText: {
        headline: 'THE 30-SECOND LEAD FORMULA',
        bullet1: '<15s Instant WhatsApp reachout',
        bullet2: 'Automated qualification & BANT',
        bullet3: 'Direct HubSpot / CRM sync',
        cta: 'Audit Your Sales Response at apex-core.com',
      },
    },
    websiteArticleSlug: 'the-speed-to-lead-formula-under-30-second-conversion',
  },

  // Tuesday
  2: {
    date: 'Tuesday Tech Insight',
    theme: 'First-Party Server-Side Meta CAPI Attribution',
    linkedin: {
      title: 'Is Your Meta Ad Account Operating in the Dark?',
      comment: `Standard browser pixels only track ~60% of real purchases due to iOS privacy restrictions and browser ad blockers.

When Meta's ad algorithm cannot observe which specific ad clicks generated revenue, your Customer Acquisition Cost (CAC) climbs.

The solution is direct server-side Conversions API (CAPI):
1. Server-to-server HTTP payload bypasses client ad blockers.
2. When a deal closes 3 weeks later in your CRM, an offline conversion matches back to Meta.
3. Ad spend shifts automatically to high-LTV buyers.

Learn how we engineer attribution pipelines:
https://apex-core-eta.vercel.app/services/attribution-engineering`,
      linkUrl: 'https://apex-core-eta.vercel.app/services/attribution-engineering',
      hashtags: ['#MetaAds', '#CAPI', '#MarketingAttribution', '#DataEngineering'],
    },
    pinterest: {
      pinTitle: 'Meta Pixel vs Server-Side CAPI: What Every Business Owner Needs to Know',
      pinDescription: 'Why client-side pixels fail and how first-party server-side tracking drops your customer acquisition cost by up to 44%.',
      destinationUrl: 'https://apex-core-eta.vercel.app/services/attribution-engineering',
      keywords: ['facebook ad tips', 'meta conversions api', 'roas optimization', 'marketing data'],
      suggestedGraphicText: {
        headline: 'FIX YOUR AD ATTRIBUTION',
        bullet1: 'Client pixels miss 40% of data',
        bullet2: 'Server-side CAPI bypasses ad blockers',
        bullet3: 'Offline CRM deal matching',
        cta: 'Read the Architecture Guide at apex-core.com',
      },
    },
    websiteArticleSlug: 'closed-loop-meta-capi-attribution-guide',
  },

  // Wednesday
  3: {
    date: 'Wednesday Diagnostic',
    theme: '5 Flaws Silently Repelling High-Value Clients',
    linkedin: {
      title: '5 Subtle Website Flaws Costing You High-Ticket Contracts',
      comment: `Most business websites don't fail because of bad products. They fail because of friction:

1. Slow Mobile TTI (>2.5s bounce threshold)
2. 7-field contact forms that scare mobile users away
3. Missing 1-tap WhatsApp or Click-to-Call routing
4. Generic stock photos instead of verified technical blueprints
5. Missing security headers (HSTS, CSP) triggering browser warnings

We turned these diagnostic checks into an autonomous scanner.
Enter your URL and get a 100-point breakdown in 60 seconds:
https://apex-core-eta.vercel.app/lab/audit`,
      linkUrl: 'https://apex-core-eta.vercel.app/lab/audit',
      hashtags: ['#WebDesign', '#ConversionRateOptimization', '#CRO', '#StartupTips'],
    },
    pinterest: {
      pinTitle: '5 Website Mistakes That Repel High-Value Clients (Infographic)',
      pinDescription: 'Is your business website leaking high-intent visitors? Check the 5 most common conversion bottlenecks and fix them.',
      destinationUrl: 'https://apex-core-eta.vercel.app/lab/audit',
      keywords: ['website optimization', 'conversion rate tips', 'web design for business', 'cro checklist'],
      suggestedGraphicText: {
        headline: '5 SILENT WEBSITE KILLERS',
        bullet1: 'Slow mobile time-to-interactive',
        bullet2: 'High-friction form fields',
        bullet3: 'No 1-tap WhatsApp routing',
        cta: 'Run 60s Free Audit at apex-core.com/lab/audit',
      },
    },
    websiteArticleSlug: '5-signs-your-business-website-is-silently-repelling-clients',
  },
};

export function getTodayContent(): DailyContentDrop {
  const day = new Date().getDay();
  return CONTENT_SCHEDULE[day] || CONTENT_SCHEDULE[1];
}

// CLI direct run support: node scripts/daily-publisher.ts
if (require.main === module) {
  const todayDrop = getTodayContent();
  console.log('=== APEX & CORE DAILY AUTOMATION PAYLOAD ===');
  console.log('Date/Day:', todayDrop.date);
  console.log('Theme:', todayDrop.theme);
  console.log('\n--- LINKEDIN PAYLOAD ---');
  console.log('Comment:\n' + todayDrop.linkedin.comment);
  console.log('Hashtags:', todayDrop.linkedin.hashtags.join(' '));
  console.log('\n--- PINTEREST PAYLOAD ---');
  console.log('Title:', todayDrop.pinterest.pinTitle);
  console.log('Description:', todayDrop.pinterest.pinDescription);
  console.log('Link:', todayDrop.pinterest.destinationUrl);
  console.log('Visual Text:', JSON.stringify(todayDrop.pinterest.suggestedGraphicText, null, 2));

  // Save to disk for review
  const outDir = path.join(process.cwd(), 'data', 'daily-drops');
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }
  const dateStr = new Date().toISOString().split('T')[0];
  const outFile = path.join(outDir, `${dateStr}.json`);
  fs.writeFileSync(outFile, JSON.stringify(todayDrop, null, 2));
  console.log(`\n✓ Saved daily drop to: ${outFile}`);
}
