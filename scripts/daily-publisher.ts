// scripts/daily-publisher.ts
// Autonomous Twice-Daily Content Engine for Apex & Core
// Board ID: 236298380388072986 (AI Business Systems & Automation)

export interface FacebookPostPayload {
  message: string;
  linkUrl: string;
  imageUrl: string;
}

export interface InstagramPostPayload {
  caption: string;
  imageUrl: string;
}

export interface SocialPostBundle {
  slot: 'morning' | 'evening';
  theme: string;
  linkedin: {
    comment: string;
    title: string;
    description: string;
    url: string;
    imageUrl: string;
  };
  pinterest: {
    title: string;
    description: string;
    boardId: string;
    sourceUrl: string;
    imageUrl: string;
  };
  facebook?: FacebookPostPayload;
  instagram?: InstagramPostPayload;
}

export const TWICE_DAILY_SCHEDULE: Record<number, { morning: SocialPostBundle; evening: SocialPostBundle }> = {
  // Sunday
  0: {
    morning: {
      slot: 'morning',
      theme: 'Weekend Clinic Inquiry Drop-offs',
      linkedin: {
        comment: `Over 62% of patient inquiries sent to healthcare clinics on weekends are lost to voicemail.

By Monday morning, over half of those callers have booked with another provider.

At Apex & Core, our sub-500ms conversational AI telephony agent answers calls 24/7, triages symptoms, and confirms calendar appointments directly into the clinic's software.

Benchmark your clinic's web booking and response latency:
https://apex-core-eta.vercel.app/lab/audit

#HealthcareAI #ClinicGrowth #VoiceTelephony #Automation #B2B`,
        title: 'Why 62% of Clinic Patients Hang Up on Voicemail',
        description: 'Discover how autonomous conversational AI voice agents capture after-hours appointments 24/7.',
        url: 'https://apex-core-eta.vercel.app/lab/audit',
        imageUrl: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80',
      },
      pinterest: {
        title: 'Why 62% of Clinic Patients Hang Up on Voicemail (And How to Fix It)',
        description: 'How autonomous AI voice telephony captures after-hours appointments 24/7. Run a free clinic website audit with Apex & Core.',
        boardId: '236298380388072986',
        sourceUrl: 'https://apex-core-eta.vercel.app/lab/audit',
        imageUrl: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80',
      },
    },
    evening: {
      slot: 'evening',
      theme: 'Zero-Touch Calendar Synchronization',
      linkedin: {
        comment: `Front-desk burnout is real: the average medical receptionist spends 2.5 hours every day returning missed calls and rescheduling appointments.

With autonomous calendar synchronization:
• Patient calls are answered in under 500ms.
• Slots are verified in real-time in Dentrix, Athena, or Google Calendar.
• Immediate SMS confirmation is dispatched with intake forms.

Free up your staff to care for patients in the clinic.

Read our full clinical architecture breakdown:
https://apex-core-eta.vercel.app/blog/why-clinics-lose-after-hours-inquiries-ai-receptionist

#MedicalPractice #HealthcareOps #WorkflowAutomation #HealthTech`,
        title: 'Eliminating Front-Desk Voicemail Burnout with AI',
        description: 'How automated calendar synchronization restores 2.5 hours per day to clinical staff.',
        url: 'https://apex-core-eta.vercel.app/blog/why-clinics-lose-after-hours-inquiries-ai-receptionist',
        imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80',
      },
      pinterest: {
        title: 'Front-Desk Automation: Save 2.5 Hours Every Day (Infographic)',
        description: 'Zero-touch appointment booking and calendar sync for medical practices and dental clinics. Explore the architecture at Apex & Core.',
        boardId: '236298380388072986',
        sourceUrl: 'https://apex-core-eta.vercel.app/blog/why-clinics-lose-after-hours-inquiries-ai-receptionist',
        imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80',
      },
    },
  },

  // Monday
  1: {
    morning: {
      slot: 'morning',
      theme: 'The Sub-30-Second Speed-to-Lead Rule',
      linkedin: {
        comment: `The Harvard Business Review proved it: contacting an inbound sales lead within 5 minutes makes you 391% more likely to close the deal.

If your team waits 2 hours, qualification rates drop by over 800%.

Our ConvertOS engine deploys an automated WhatsApp & SMS qualifier within 30 seconds of an ad click, pre-qualifies project size, and locks in a calendar meeting.

Stop burning paid ad budget on slow manual follow-ups.

Test your website's response speed:
https://apex-core-eta.vercel.app/lab/audit

#SpeedToLead #SalesAcceleration #B2BMarketing #Automation`,
        title: 'The Sub-30-Second Speed to Lead Blueprint',
        description: 'Convert ad clicks into scheduled meetings before prospective clients leave your site.',
        url: 'https://apex-core-eta.vercel.app/lab/audit',
        imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
      },
      pinterest: {
        title: 'The 30-Second Speed to Lead Formula (B2B Infographic)',
        description: 'Automate instant WhatsApp & SMS engagement within 30 seconds of an inquiry. Boost qualification rates by 391%.',
        boardId: '236298380388072986',
        sourceUrl: 'https://apex-core-eta.vercel.app/lab/audit',
        imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
      },
    },
    evening: {
      slot: 'evening',
      theme: 'CRM Bi-directional Sync',
      linkedin: {
        comment: `Most B2B lead generation pipelines break at the database boundary:
- Leads trapped in Meta Ad Manager.
- WhatsApp chats siloed on rep phones.
- Outdated contact records in HubSpot or Salesforce.

At Apex & Core, we engineer bi-directional CRM sync pipelines where every touchpoint, audio transcript, and deal status updates in real-time.

Explore our CRM engineering blueprint:
https://apex-core-eta.vercel.app/services/crm-database

#CRM #HubSpot #Salesforce #DataPipelines #SystemsEngineering`,
        title: 'Fixing the Broken CRM & Ad Lead Pipeline',
        description: 'Bi-directional synchronization connecting ad forms, WhatsApp chats, and sales pipelines.',
        url: 'https://apex-core-eta.vercel.app/services/crm-database',
        imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
      },
      pinterest: {
        title: 'How to Connect Meta Ads, WhatsApp & CRM Automatically',
        description: 'Stop losing leads between ad forms and your sales team. Build a 2-way CRM synchronization engine with Apex & Core.',
        boardId: '236298380388072986',
        sourceUrl: 'https://apex-core-eta.vercel.app/services/crm-database',
        imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
      },
    },
  },

  // Tuesday
  2: {
    morning: {
      slot: 'morning',
      theme: 'Server-Side Meta CAPI vs Client Pixels',
      linkedin: {
        comment: `Is your Meta ad account optimizing against incomplete data?

Between iOS privacy restrictions, ad blockers, and cookie expiration caps, browser pixels now miss up to 40% of conversion events.

Server-Side Conversions API (CAPI) connects your server directly to Meta:
✓ 100% signal delivery bypassing browser blockers.
✓ Offline CRM conversion matching weeks after the initial click.
✓ Algorithm trains on high-LTV buyers instead of tire-kickers.

Learn how we engineer attribution infrastructure:
https://apex-core-eta.vercel.app/services/attribution-engineering

#MetaAds #CAPI #ROAS #PerformanceMarketing #AdAttribution`,
        title: 'Why Server-Side Meta CAPI is Essential for B2B',
        description: 'Bypass browser ad blockers and send verified offline CRM revenue data back to Meta.',
        url: 'https://apex-core-eta.vercel.app/services/attribution-engineering',
        imageUrl: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1200&q=80',
      },
      pinterest: {
        title: 'Meta Pixel vs Server-Side CAPI: The Complete Comparison',
        description: 'Why standard browser pixels lose 40% of your data and how server-side tracking lowers Customer Acquisition Cost.',
        boardId: '236298380388072986',
        sourceUrl: 'https://apex-core-eta.vercel.app/services/attribution-engineering',
        imageUrl: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=800&q=80',
      },
    },
    evening: {
      slot: 'evening',
      theme: 'Attribution Engineering Guide',
      linkedin: {
        comment: `Attribution isn't just about analytics dashboards. It's about feeding the ad auction accurate revenue feedback.

When your ad platform knows which keyword or creative generated a $25,000 contract, it automatically cuts spend on low-converting audiences.

Read our complete architectural guide:
https://apex-core-eta.vercel.app/blog/closed-loop-meta-capi-attribution-guide

#DataEngineering #AdTech #CAC #ROASOptimization`,
        title: 'Closed-Loop Ad Attribution Engineering Guide',
        description: 'How server-to-server data pipelines connect ad spend directly to closed revenue.',
        url: 'https://apex-core-eta.vercel.app/blog/closed-loop-meta-capi-attribution-guide',
        imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
      },
      pinterest: {
        title: 'The Closed-Loop Ad Attribution Roadmap for Growth',
        description: 'Connect paid ad clicks to closed CRM revenue. Explore the complete server-side attribution blueprint.',
        boardId: '236298380388072986',
        sourceUrl: 'https://apex-core-eta.vercel.app/blog/closed-loop-meta-capi-attribution-guide',
        imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
      },
    },
  },

  // Wednesday
  3: {
    morning: {
      slot: 'morning',
      theme: '5 Website Mistakes Repelling Clients',
      linkedin: {
        comment: `5 subtle architectural mistakes that secretly destroy website conversion:

1. Slow Mobile TTI (>2.5s bounce threshold)
2. 7-field forms before letting a user ask a simple question
3. No 1-tap WhatsApp or Click-to-Call button on mobile viewports
4. Generic stock photos instead of real architectural proofs
5. Missing security headers (HSTS, CSP) triggering browser warnings

We codified these checks into our free diagnostic crawler.
Enter your URL and get an instant 100-point audit:
https://apex-core-eta.vercel.app/lab/audit

#CRO #WebDevelopment #UserExperience #BusinessGrowth`,
        title: '5 Warning Signs Your Website Is Silently Repelling Clients',
        description: 'Run our free 60-second diagnostic audit to detect conversion leaks on your site.',
        url: 'https://apex-core-eta.vercel.app/lab/audit',
        imageUrl: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80',
      },
      pinterest: {
        title: '5 Mistakes That Kill Website Conversions (Infographic)',
        description: 'Is your website silently leaking high-value leads? Check the 5 most common conversion bottlenecks.',
        boardId: '236298380388072986',
        sourceUrl: 'https://apex-core-eta.vercel.app/lab/audit',
        imageUrl: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
      },
    },
    evening: {
      slot: 'evening',
      theme: 'Engineering Journal Release',
      linkedin: {
        comment: `We just published a deep dive on our Engineering Journal:
"5 Warning Signs Your Business Website Is Silently Repelling High-Value Clients"

Read the full breakdown on page speed thresholds, mobile friction, and conversion-first engineering:
https://apex-core-eta.vercel.app/blog/5-signs-your-business-website-is-silently-repelling-clients

#WebEngineering #Nextjs #CRO #SoftwareArchitecture`,
        title: '5 Signs Your Website Is Repelling Clients (Article)',
        description: 'Read the in-depth architectural breakdown on Apex & Core Intelligence Journal.',
        url: 'https://apex-core-eta.vercel.app/blog/5-signs-your-business-website-is-silently-repelling-clients',
        imageUrl: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80',
      },
      pinterest: {
        title: 'The High-Converting Website Architecture Blueprint',
        description: 'How to design business web platforms for sub-second speeds and maximum lead conversion.',
        boardId: '236298380388072986',
        sourceUrl: 'https://apex-core-eta.vercel.app/blog/5-signs-your-business-website-is-silently-repelling-clients',
        imageUrl: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
      },
    },
  },

  // Thursday
  4: {
    morning: {
      slot: 'morning',
      theme: 'Autonomous Document Processing for Commercial Operations',
      linkedin: {
        comment: `Processing commercial EPC specs, multi-page compliance filings, and supplier invoices by hand costs growing businesses 15+ hours per week per staff member.

With multimodal OCR and strict schema validation:
✓ Documents are ingested instantly via webhook or upload.
✓ Structured JSON is extracted with field-level confidence scores.
✓ Low-confidence fields route automatically to a human review queue.

Explore the Apex DocuMatrix engine:
https://apex-core-eta.vercel.app/lab

#DocumentAI #OCR #EnterpriseAutomation #OperationsExcellence`,
        title: 'Autonomous Document Processing for Commercial Operations',
        description: 'Extract structured schemas from complex contracts, invoices, and EPC solar specs.',
        url: 'https://apex-core-eta.vercel.app/lab',
        imageUrl: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=1200&q=80',
      },
      pinterest: {
        title: 'How to Automate Invoices & Contracts with AI (Infographic)',
        description: 'Extract clean structured data from PDFs, invoices, and commercial contracts automatically with Apex & Core.',
        boardId: '236298380388072986',
        sourceUrl: 'https://apex-core-eta.vercel.app/lab',
        imageUrl: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=800&q=80',
      },
    },
    evening: {
      slot: 'evening',
      theme: 'Commercial Clean Energy Case Study',
      linkedin: {
        comment: `How SunPeak Commercial Infrastructure automated commercial solar qualification:
- 44% reduction in lead qualification time.
- Integrated roof-size and utility bill calculation.
- Automated technical proposal dispatch within 4 minutes.

Read the verified client case study:
https://apex-core-eta.vercel.app/#case-studies

#SolarEnergy #CleanTech #EPC #CommercialSolar #Automation`,
        title: 'Commercial Solar EPC Automation Case Study',
        description: 'How specialized automation cut commercial solar qualification time by 44%.',
        url: 'https://apex-core-eta.vercel.app/#case-studies',
        imageUrl: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=1200&q=80',
      },
      pinterest: {
        title: 'Commercial Solar EPC Lead Automation (Case Study)',
        description: 'How commercial solar companies automate customer qualification and bill analysis.',
        boardId: '236298380388072986',
        sourceUrl: 'https://apex-core-eta.vercel.app/#case-studies',
        imageUrl: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=800&q=80',
      },
    },
  },

  // Friday
  5: {
    morning: {
      slot: 'morning',
      theme: 'Zero-Hallucination Customer Support Architecture',
      linkedin: {
        comment: `Why do generic chatbots fail in enterprise environments?
Hallucinations. If an AI gives inaccurate pricing or false compliance guarantees, it's a liability.

At Apex & Core, our SupportMesh OS enforces:
1. Strict RAG over verified internal documents only.
2. Mandatory citation metadata for every statement.
3. Automatic escalation to human agents if confidence dips below 92%.

Deploy support automation without brand risk:
https://apex-core-eta.vercel.app/lab

#CustomerSupport #EnterpriseAI #RAG #AIArchitecture`,
        title: 'Deploying Enterprise AI Support Without Hallucinations',
        description: 'How citation-grounded RAG architectures resolve tier-1 tickets safely.',
        url: 'https://apex-core-eta.vercel.app/lab',
        imageUrl: 'https://images.unsplash.com/photo-1534536281715-e28d76689b4d?auto=format&fit=crop&w=1200&q=80',
      },
      pinterest: {
        title: 'How to Build an AI Customer Support Agent (Without Hallucinations)',
        description: 'Enterprise guide to knowledge-grounded support agents with automated human escalation.',
        boardId: '236298380388072986',
        sourceUrl: 'https://apex-core-eta.vercel.app/lab',
        imageUrl: 'https://images.unsplash.com/photo-1534536281715-e28d76689b4d?auto=format&fit=crop&w=800&q=80',
      },
    },
    evening: {
      slot: 'evening',
      theme: 'Weekend Preparedness for B2B Operations',
      linkedin: {
        comment: `Going into the weekend:
How many calls, inquiries, and ad form submissions will hit your business between Friday 6 PM and Monday 8 AM?

If your systems are offline, your acquisition cost spikes.

Run a free scan on your website to ensure your after-hours capture mechanisms are active:
https://apex-core-eta.vercel.app/lab/audit

#WeekendGrowth #BusinessOperations #AItelephony #ApexCore`,
        title: 'Prepare Your Business Systems for the Weekend',
        description: 'Audit your after-hours capture mechanics with the Apex & Core Diagnostic Agent.',
        url: 'https://apex-core-eta.vercel.app/lab/audit',
        imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
      },
      pinterest: {
        title: 'Weekend Lead Capture Checklist for Business Owners',
        description: 'How to capture and qualify weekend inquiries automatically without staff on duty.',
        boardId: '236298380388072986',
        sourceUrl: 'https://apex-core-eta.vercel.app/lab/audit',
        imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
      },
    },
  },

  // Saturday
  6: {
    morning: {
      slot: 'morning',
      theme: 'Weekend Special: Capture 30% More Weekend Inquiries',
      linkedin: {
        comment: `Weekend inquiries have the highest intent of any commercial traffic: buyers have time to research and are actively comparing solutions.

If your website forces them to fill a form and wait for Monday, you forfeit 30% of your potential pipeline.

With an autonomous front desk:
✓ Inquiries answered in seconds.
✓ Calendars booked automatically.
✓ CRM updated in real-time.

Test your website for free right now:
https://apex-core-eta.vercel.app/lab/audit

#WeekendSpecial #AIautomation #BusinessIntelligence #CRO`,
        title: 'Capture 30% More Weekend Business Inquiries',
        description: 'Never miss an after-hours patient or customer inquiry with autonomous front-desk agents.',
        url: 'https://apex-core-eta.vercel.app/lab/audit',
        imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
      },
      pinterest: {
        title: 'How to Capture Weekend Leads on Autopilot (Checklist)',
        description: 'Capture 30% more weekend patient and client inquiries with zero staff overtime. Try Apex & Core.',
        boardId: '236298380388072986',
        sourceUrl: 'https://apex-core-eta.vercel.app/lab/audit',
        imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
      },
    },
    evening: {
      slot: 'evening',
      theme: 'Weekly Systems Retrospective',
      linkedin: {
        comment: `The businesses winning in 2026 aren't hiring more front-desk staff to handle volume. They are deploying autonomous systems to handle repetitive triage, so their teams can focus on high-value client delivery.

Explore our 6 flagship autonomous production engines:
https://apex-core-eta.vercel.app/lab

#AIengines #EnterpriseSoftware #AutonomousOperations #ApexCore`,
        title: 'The Six Autonomous Engines of Modern Business',
        description: 'Explore the full catalog of autonomous business systems in the Apex AI Solutions Lab.',
        url: 'https://apex-core-eta.vercel.app/lab',
        imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
      },
      pinterest: {
        title: '6 AI Engines That Transform Business Operations (Guide)',
        description: 'Explore 6 production AI engines for voice telephony, speed-to-lead, document OCR, and revenue intelligence.',
        boardId: '236298380388072986',
        sourceUrl: 'https://apex-core-eta.vercel.app/lab',
        imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
      },
    },
  },
};

export function getPostBundle(slot?: 'morning' | 'evening'): SocialPostBundle {
  const day = new Date().getDay();
  const scheduleForDay = TWICE_DAILY_SCHEDULE[day] || TWICE_DAILY_SCHEDULE[1];
  
  if (slot) {
    return scheduleForDay[slot];
  }

  // Determine slot based on current hour
  const currentHour = new Date().getHours();
  return currentHour < 14 ? scheduleForDay.morning : scheduleForDay.evening;
}

export function getFacebookPayload(bundle: SocialPostBundle): FacebookPostPayload {
  if (bundle.facebook) {
    return bundle.facebook;
  }
  return {
    message: bundle.linkedin.comment,
    linkUrl: bundle.linkedin.url,
    imageUrl: bundle.linkedin.imageUrl || bundle.pinterest.imageUrl,
  };
}

export function getInstagramPayload(bundle: SocialPostBundle): InstagramPostPayload {
  if (bundle.instagram) {
    return bundle.instagram;
  }
  const cleanBody = bundle.linkedin.comment
    .replace(/https?:\/\/\S+/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  const caption = `${cleanBody}\n\n🔗 Explore free tools & audits via link in bio: apex-core-eta.vercel.app`;
  return {
    caption: caption.slice(0, 2200),
    imageUrl: bundle.pinterest.imageUrl || bundle.linkedin.imageUrl,
  };
}
