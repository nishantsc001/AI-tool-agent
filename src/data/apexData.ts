export interface ProcessStep {
  number: string;
  title: string;
  timeframe: string;
  description: string;
  keyDeliverable: string;
  activities: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  benefits: string[];
  techStack: string[];
  typicalOutcome: string;
}

export interface CaseStudy {
  id: string;
  client: string;
  industry: string;
  scale: string;
  imageUrl: string;
  imageAlt: string;
  challenge: string;
  solution: string;
  results: {
    label: string;
    value: string;
    delta: string;
  }[];
  testimonial: {
    quote: string;
    author: string;
    title: string;
    organization: string;
  };
}

export interface CapabilitySpec {
  id: string;
  code: string;
  title: string;
  category: string;
  headline?: string;
  technologies?: string[];
  focus?: string[];
  specifications: {
    label: string;
    value: string;
    benchmark: string;
    protocol: string;
  }[];
  architectureSummary?: string;
  interfaceContract: {
    language: string;
    filename: string;
    code: string;
  };
}

export const ARCHITECTURE_PRINCIPLES = [
  {
    title: "100% Client-Owned Repository",
    code: "ROOT-OWNERSHIP",
    description: "You receive full root access to the GitHub/GitLab repository, Terraform infrastructure, and Docker containers. Zero proprietary vendor wrappers.",
  },
  {
    title: "Zero-Trust Security & BAA Architecture",
    code: "ZERO-TRUST-BAA",
    description: "All endpoints protected via cryptographic signatures, role-based access control, and AES-256 rest encryption. HIPAA BAA contracts executed prior to clinical database touchpoints.",
  },
  {
    title: "Deterministic State & Idempotency",
    code: "IDEMPOTENT-STATE",
    description: "Every webhook, phone session event, and CRM mutation carries unique idempotency keys and exponential backoff retry buffers to eliminate race conditions.",
  },
  {
    title: "Telemetry & Open Observability",
    code: "OPEN-TELEMETRY",
    description: "Instrumented with OpenTelemetry and structured JSON logging. Export metrics directly into your Datadog, Prometheus, or Grafana dashboards with full audit transparency.",
  },
];

export const BRAND_INFO = {
  name: "Apex & Core Systems",
  title: "Systems Engineering & Advisory",
  tagline: "Durable digital systems engineered for modern business.",
  description:
    "We are a digital engineering and technical advisory consultancy. We design and build modern web platforms, autonomous customer voice systems, and integrated data pipelines that eliminate operational friction and accelerate growth.",
  phone: "+1 (650) 491-3377",
  phoneDisplay: "+1 (650) 491-3377",
  email: "nishantsc0@proton.me",
  whatsapp: "918825122097",
  whatsappDisplay: "+91-8825122097",
  address: "DLF Phase-3, Gurgaon, Haryana, India",
  offices: [
    { city: "Gurgaon", address: "DLF Phase-3", region: "Haryana, India" },
  ],
  certifications: [
    "SOC2 Type II Aligned",
    "HIPAA BAA Architecture",
    "GDPR Compliant Data Silos",
    "ISO/IEC 27001 Controls",
  ],
};

export const APEX_BRAND = BRAND_INFO;

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Discovery & Needs Assessment",
    timeframe: "Week 01",
    description:
      "We sit down with your technical and operations team to evaluate your current software stack, staff workloads, and customer touchpoints. We clarify exact business goals and technical boundaries.",
    keyDeliverable: "Detailed Technical Requirements & Opportunity Assessment",
    activities: [
      "Review existing software, APIs, and databases",
      "Map out staff friction points and manual bottlenecks",
      "Evaluate off-the-shelf vs. custom software tradeoffs",
      "Establish clear success criteria and measurable milestones",
    ],
  },
  {
    number: "02",
    title: "System Architecture & Roadmap",
    timeframe: "Week 01 - 02",
    description:
      "We design the technical blueprint: data pipelines, cloud infrastructure, security protocols, and third-party integrations. You receive a concrete architecture plan before development starts.",
    keyDeliverable: "Technical Architecture Blueprint & Project Roadmap",
    activities: [
      "Data entity schemas and integration workflows",
      "Security, privacy, and compliance review (HIPAA / SOC2)",
      "High-availability cloud architecture diagrams",
      "Fixed scope, timeline, and investment proposal",
    ],
  },
  {
    number: "03",
    title: "Agile Engineering Sprints",
    timeframe: "Weeks 02 - 04",
    description:
      "Our senior engineers build your web platform, voice pipelines, or database integrations using modern, maintainable technology. You get weekly staging builds and complete transparency throughout.",
    keyDeliverable: "Production-Ready Staging Build & Test Suite",
    activities: [
      "High-performance Next.js and cloud edge deployments",
      "Low-latency voice calling agents with natural telephony",
      "Robust, bidirectional CRM and database synchronization",
      "Comprehensive automated testing and load simulation",
    ],
  },
  {
    number: "04",
    title: "Launch, Training & Handover",
    timeframe: "Week 04+",
    description:
      "We manage a seamless cutover with zero downtime, train your team on day-to-day operations, and transfer 100% root code repository and cloud infrastructure ownership directly to you.",
    keyDeliverable: "Complete Root Code Transfer & Ops Runbook",
    activities: [
      "Zero-downtime production cutover",
      "Staff onboarding and live operations runbook",
      "Complete GitHub/GitLab repository root ownership transfer",
      "Dedicated 30-day post-launch warranty and engineering support",
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "web-platforms",
    title: "Modern Web Platforms & Cloud Architecture",
    category: "High-Performance Engineering",
    description:
      "Fast, responsive web applications and secure client portals designed for exceptional user experience, core web vitals, and scalable cloud performance.",
    imageUrl:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Modern web analytics and platform dashboard",
    benefits: [
      "Sub-second page load times across global edge networks",
      "Programmatic SEO structures designed for search visibility",
      "Enterprise authentication, role-based access, and client portals",
      "100% client code ownership with clean, modular TypeScript",
    ],
    techStack: ["Next.js (App Router)", "TypeScript", "Tailwind CSS", "Cloudflare Edge", "PostgreSQL"],
    typicalOutcome: "90+ Lighthouse score, 65% faster load times, zero vendor lock-in.",
  },
  {
    id: "voice-telephony",
    title: "24/7 Autonomous Voice Telephony",
    category: "Intelligent Customer Operations",
    description:
      "Natural conversational voice agents that answer inbound telephone calls, qualify prospective customers, book appointments directly into your calendar, and route urgent calls to your team.",
    imageUrl:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Modern customer voice support and digital communications",
    benefits: [
      "Sub-500ms conversational response time with natural interruptions",
      "Instant calendar scheduling synced directly with your CRM/EHR",
      "Sub-45s speed-to-lead outbound follow-up for web inquiries",
      "Warm call transfers to human staff when high-priority cases arise",
    ],
    techStack: ["Neural Speech Synthesis", "SIP Trunks", "WebSockets", "Twilio / Telnyx", "Retell / Vapi"],
    typicalOutcome: "Virtually eliminates missed calls (down to <0.5%) and recovers thousands in lost inquiries.",
  },
  {
    id: "crm-database",
    title: "Enterprise CRM & Database Synchronization",
    category: "Data Pipelines & Automation",
    description:
      "Eliminate repetitive manual data entry by connecting your CRM, clinical or financial software, and internal databases into one synchronized, real-time workflow.",
    imageUrl:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Clean enterprise database servers and data infrastructure",
    benefits: [
      "Bidirectional data sync between Salesforce, HubSpot, Dentrix, and Postgres",
      "Automated lead enrichment, qualification routing, and follow-up reminders",
      "Dormant contact reactivation protocols that re-engage lost leads",
      "Zero duplicate records with strict idempotency and audit logs",
    ],
    techStack: ["PostgreSQL", "Salesforce API", "HubSpot SDK", "Dentrix / EHR Webhooks", "Redis Queues"],
    typicalOutcome: "Saves 15 to 25 staff hours per week and ensures 100% data consistency.",
  },
  {
    id: "attribution-engineering",
    title: "Closed-Loop Attribution & Revenue Analytics",
    category: "Growth & Telemetry Engineering",
    description:
      "Connect verified CRM deal values back into advertising platforms via server-side APIs, training ad algorithms to target high-margin customers instead of casual clicks.",
    imageUrl:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Performance business analytics and revenue charts",
    benefits: [
      "Server-to-server Meta CAPI & Google Ads Offline Conversion Tracking (OCT)",
      "Protects ad tracking against browser cookie restrictions and iOS blocks",
      "Optimizes bidding algorithms based on actual revenue, not vanity clicks",
      "Clear revenue reconciliation dashboard linking ad spend to closed deals",
    ],
    techStack: ["Meta Conversions API", "Google Ads OCT", "Server-Side GTM", "Node.js", "REST APIs"],
    typicalOutcome: "30% to 45% reduction in customer acquisition costs within 60 days.",
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "apex-dental",
    client: "Apex Specialty Dental",
    industry: "Healthcare & Multi-Location Dental Surgery",
    scale: "5 Clinical Practices in the San Francisco Bay Area",
    imageUrl:
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Modern clean clinical dental surgery office",
    challenge:
      "During peak triage hours, 38% of inbound phone calls went to voicemail. Valuable surgical cosmetic and dental implant inquiries were abandoned before staff could call back.",
    solution:
      "Deployed a 24/7 intelligent voice triage assistant integrated directly with Dentrix practice management to verify patient insurance, answer common questions, and book surgical consults immediately.",
    results: [
      { label: "Missed Emergency Calls", value: "<0.5%", delta: "-98.9%" },
      { label: "Recovered Surgical Pipeline", value: "$71,400 / mo", delta: "+$71.4k" },
      { label: "Average Call Answer Time", value: "<1.5 seconds", delta: "-96%" },
    ],
    testimonial: {
      quote:
        "Missed emergency calls dropped below half a percent. Over $70,000 in monthly surgical pipeline was recovered without adding a single administrative hire.",
      author: "Dr. M. Vance",
      title: "Managing Director & Chief of Surgery",
      organization: "Apex Specialty Dental Group",
    },
  },
  {
    id: "sunpeak-solar",
    client: "SunPeak Commercial Infrastructure",
    industry: "Commercial Clean Energy & Solar EPC",
    scale: "Regional Commercial Developer (Southwest US)",
    imageUrl:
      "https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Modern commercial solar energy installation",
    challenge:
      "Commercial solar bids submitted on their website were sitting in sales rep queues for over 4 hours. Prospective clients were researching competitors before the first phone call was made.",
    solution:
      "Built a sub-45-second automated outbound verification call combined with a server-to-server Meta CAPI loop that feeds signed project values directly back into ad bidding models.",
    results: [
      { label: "Speed-to-Lead Response", value: "38 seconds", delta: "-99.7%" },
      { label: "Customer Acquisition Cost", value: "-44.0%", delta: "Dropped 44%" },
      { label: "Lead-to-Show Rate", value: "11.6%", delta: "+141%" },
    ],
    testimonial: {
      quote:
        "Our speed-to-lead dropped from four hours to 38 seconds. Our ad acquisition costs fell by 44% within two months because the ad platforms were finally trained on real revenue.",
      author: "Elena Rostova",
      title: "VP of Growth & Commercial Operations",
      organization: "SunPeak Commercial Infrastructure",
    },
  },
  {
    id: "thorne-property",
    client: "Thorne Property Group",
    industry: "Commercial Real Estate & Institutional Assets",
    scale: "$340M+ Managed Commercial Portfolio",
    imageUrl:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Modern high-rise commercial architecture",
    challenge:
      "A dormant database of over 1,800 investor and tenant contacts was receiving zero follow-up because brokers were completely consumed by ongoing transactions.",
    solution:
      "Created a conversational voice and WhatsApp reactivation campaign that reached out to dormant contacts, verified current purchasing criteria, and scheduled buyer tours.",
    results: [
      { label: "Qualified Buyer Showings", value: "34 Showings", delta: "+34 Booked" },
      { label: "Database Response Rate", value: "12.8%", delta: "+12.8%" },
      { label: "Attributed Transacted Value", value: "$8.4 Million", delta: "+$8.4M" },
    ],
    testimonial: {
      quote:
        "We reactivated 34 qualified buyer showings in the first 30 days without adding any headcount. It resulted in two retail asset transactions worth $8.4M.",
      author: "Julian Thorne",
      title: "Managing Principal",
      organization: "Thorne Property Group",
    },
  },
];

export interface CoreServiceItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  iconName: string;
  href: string;
  problemsSolved: string[];
  capabilities: string[];
  howItWorks: { step: string; title: string; description: string }[];
  techStack: string[];
  caseStudyHighlight: string;
  faqs: { question: string; answer: string }[];
}

export const CORE_SERVICES: CoreServiceItem[] = [
  {
    id: "ai-voice-agents",
    slug: "ai-voice-agents",
    title: "AI Voice Agents",
    category: "Intelligent Telephony",
    shortDescription: "Intelligent voice agents that handle customer calls, enquiries, appointment requests and business communication.",
    fullDescription: "Deploy sub-500ms conversational AI voice agents capable of answering inbound calls, scheduling appointments, qualifying leads, and transferring urgent calls 24/7 without delays.",
    iconName: "PhoneCall",
    href: "/services/ai-voice-agents",
    problemsSolved: [
      "Over 60% of after-hours and weekend callers hang up on voicemail and call competitors.",
      "Front-desk staff spend 2.5+ hours daily answering repetitive FAQs and scheduling bookings.",
      "Inbound web inquiries take hours to receive a callback, dropping qualification rates by 800%."
    ],
    capabilities: [
      "24/7 Inbound Call Answering & After-Hours Triage",
      "Instant Calendar Scheduling (Google, Outlook, Dentrix, Athena)",
      "Sub-45s Speed-to-Lead Outbound Qualification Calls",
      "Warm Transfers to Human Staff on High-Priority Cases",
      "Automated Post-Call SMS Summaries & CRM Ingestion"
    ],
    howItWorks: [
      { step: "01", title: "SIP / Number Connection", description: "Forward your existing business phone number or provision dedicated local/toll-free US numbers." },
      { step: "02", title: "Custom Knowledge Protocol", description: "We train the agent on your operational protocols, service pricing, scheduling rules, and FAQs." },
      { step: "03", title: "CRM & Calendar Sync", description: "Connect directly to your scheduling software and CRM to read live availability and lock bookings." },
      { step: "04", title: "Go-Live & Quality Assurance", description: "Sub-500ms response testing, human escalation workflows, and live transcript review." }
    ],
    techStack: ["Neural Speech Synthesis", "SIP Telephony", "Twilio / Telnyx", "WebSockets", "CRM Webhooks"],
    caseStudyHighlight: "Reduced missed patient calls to <0.5% and captured $71.4k in monthly surgical pipeline for a multi-location dental practice.",
    faqs: [
      { question: "How natural does the AI voice sound?", answer: "Our agents utilize low-latency neural voice models that support natural interruptions, pauses, and tone modulation. Most callers interact seamlessly as they would with a human receptionist." },
      { question: "Can it transfer calls to my on-call staff?", answer: "Yes. When a caller reports an emergency or requests a specific team member, the agent executes an immediate warm or blind transfer to your chosen phone number." },
      { question: "Does it work with my existing phone number?", answer: "Yes. You simply set a conditional call forwarding rule on your existing carrier (e.g., when busy or unanswered after 3 rings) to route to the AI agent." }
    ]
  },
  {
    id: "business-automation",
    slug: "business-automation",
    title: "AI Business Automation",
    category: "Workflow Engineering",
    shortDescription: "Automate repetitive workflows, business processes and operational tasks using intelligent systems.",
    fullDescription: "Eliminate administrative bottlenecks by implementing end-to-end intelligent automation that handles documents, extracts data, updates records, and routes approvals with zero human friction.",
    iconName: "Cpu",
    href: "/services/business-automation",
    problemsSolved: [
      "Staff waste 15-20 hours every week manually copying data across disparate software tools.",
      "Customer onboarding forms and PDF invoices sit unprocessed in inbox queues.",
      "Manual human handoffs cause operational delays, lost documents, and compliance errors."
    ],
    capabilities: [
      "Autonomous Multi-Agent Task Execution",
      "Intelligent Document & Invoice Parsing (PDF, Scan, CSV)",
      "Speed-to-Lead WhatsApp, SMS & Email Auto-Response",
      "Automated Client Onboarding & Contract Generation",
      "Exception Handling & Slack/Teams Alert Dispatch"
    ],
    howItWorks: [
      { step: "01", title: "Workflow Audit", description: "Identify time-sink manual tasks, repetitive data entry, and software silo boundaries." },
      { step: "02", title: "Pipeline Architecture", description: "Design fault-tolerant event streams with validation checks, fallbacks, and retry policies." },
      { step: "03", title: "System Orchestration", description: "Integrate APIs, webhooks, and AI reasoning models to process data autonomously." },
      { step: "04", title: "Telemetry & Handover", description: "Deploy automated monitoring with audit logging, alerting, and staff training runbooks." }
    ],
    techStack: ["Node.js / Python", "Event-Driven Queues", "OCR & LLM Extraction", "Webhook Gateways", "PostgreSQL"],
    caseStudyHighlight: "Automated 800+ monthly supplier invoices for a regional enterprise, cutting processing time from 4 days to 40 seconds.",
    faqs: [
      { question: "What happens if an unexpected document format arrives?", answer: "Our pipelines implement strict anomaly detection: standard documents process automatically, while unrecognized exceptions are flagged directly to your team with full context." },
      { question: "Do we need to replace our current software?", answer: "No. We build integrations that connect into your existing ERP, accounting, and communication tools." }
    ]
  },
  {
    id: "crm-integrations",
    slug: "crm-integrations",
    title: "CRM & System Integrations",
    category: "Data Systems",
    shortDescription: "Connect your existing business applications, automate data workflows and create seamless operational systems.",
    fullDescription: "Unify your CRM, marketing ads, internal databases, and communications into a synchronized, real-time ecosystem with zero data loss and automated deal stage progression.",
    iconName: "Database",
    href: "/services/crm-integrations",
    problemsSolved: [
      "Customer records are fragmented across ad portals, email inboxes, spreadsheets, and CRMs.",
      "Sales reps forget to update deal stages, resulting in broken forecasts and neglected leads.",
      "Ad bidding algorithms receive no offline conversion signals, wasting marketing spend."
    ],
    capabilities: [
      "Bidirectional CRM Sync (HubSpot, Salesforce, Dentrix, Zoho)",
      "Server-to-Server Meta CAPI & Google Ads Conversion Tracking",
      "Automated Lead Enrichment & Scoring",
      "Dormant Lead & Client Reactivation Sequences",
      "Idempotent Data Pipelines with Zero Duplicate Records"
    ],
    howItWorks: [
      { step: "01", title: "Schema Mapping", description: "Map custom fields, lifecycle stages, and identity resolution rules across all tools." },
      { step: "02", title: "Webhook & API Wiring", description: "Engineer secure, bidirectional synchronization pipelines with queuing to prevent rate limits." },
      { step: "03", title: "Server-Side Attribution", description: "Connect deal revenue back to ad channels to train algorithms on real profit." },
      { step: "04", title: "Testing & Monitoring", description: "Rigorous staging data reconciliation ensuring 100% data consistency." }
    ],
    techStack: ["Salesforce REST API", "HubSpot SDK", "Meta Conversions API", "Google Ads API", "Redis"],
    caseStudyHighlight: "Reduced customer acquisition costs by 44% for a commercial solar developer by feeding verified deal revenue back into Meta CAPI.",
    faqs: [
      { question: "Can you fix broken existing Zapier or Make setups?", answer: "Yes. We often audit and replace fragile no-code chains with robust, server-grade webhook pipelines that never break or drop leads." },
      { question: "How do you handle privacy and compliance?", answer: "All data pipelines operate in encrypted environments with strict SOC2/HIPAA hygiene and zero persistent storage of sensitive credentials." }
    ]
  },
  {
    id: "custom-software-development",
    slug: "custom-software-development",
    title: "Custom Software Development",
    category: "Full-Stack Engineering",
    shortDescription: "Build scalable websites, business applications, dashboards and custom software tailored to your requirements.",
    fullDescription: "From high-performance web platforms and client portals to bespoke internal operational tools and analytics dashboards, we engineer scalable software with 100% root code ownership.",
    iconName: "Code2",
    href: "/services/custom-software-development",
    problemsSolved: [
      "Out-of-the-box SaaS tools lack the custom workflows your specific business model requires.",
      "Slow, bloated websites hurt conversion rates and fail Google Core Web Vitals.",
      "Vendor lock-in leaves businesses trapped in recurring monthly fees without owning their assets."
    ],
    capabilities: [
      "High-Performance Next.js & React Web Platforms",
      "Bespoke Client Portals & Secure Extranets",
      "Real-Time Executive Analytics Dashboards",
      "Robust REST & GraphQL API Architecture",
      "100% Source Code & Infrastructure Transfer"
    ],
    howItWorks: [
      { step: "01", title: "Technical Blueprint", description: "Comprehensive specification covering UX wireframes, database schemas, and API contracts." },
      { step: "02", title: "Sprint-Based Engineering", description: "Rapid, transparent two-week sprints with interactive staging environments." },
      { step: "03", title: "Automated QA & Security", description: "Rigorous unit testing, vulnerability scanning, and performance benchmarking." },
      { step: "04", title: "Production Deployment", description: "Zero-downtime release, root repository transfer, and 30-day post-launch warranty." }
    ],
    techStack: ["Next.js (App Router)", "TypeScript", "Tailwind CSS", "PostgreSQL / Prisma", "Cloudflare / Vercel"],
    caseStudyHighlight: "Engineered a custom commercial property investor portal managing $340M+ in assets, achieving sub-second load times.",
    faqs: [
      { question: "Do we own the software code?", answer: "Yes, 100%. We transfer full repository ownership and cloud deployment access upon project completion with zero recurring licensing fees to us." },
      { question: "What is your typical development timeframe?", answer: "Most custom platforms and tools are engineered, tested, and launched in 3 to 6 weeks depending on technical complexity." }
    ]
  }
];

export interface AIProductItem {
  id: string;
  name: string;
  shortDescription: string;
  mainBenefit: string;
  category: string;
  url: string;
  badge: string;
  isExternal?: boolean;
}

export const AI_PRODUCTS: AIProductItem[] = [
  {
    id: "audit-agent",
    name: "AI Website & Systems Audit Agent",
    shortDescription: "Autonomous diagnostic engine crawling website speed, mobile responsiveness, telephony links, and operational leaks.",
    mainBenefit: "Generates an actionable engineering roadmap and score report in 60 seconds.",
    category: "Intelligence & Diagnostics",
    url: "/lab/audit",
    badge: "Interactive Tool"
  },
  {
    id: "roi-calculator",
    name: "Interactive ROI & Labor Calculator",
    shortDescription: "Mathematical simulator modeling operational cost reduction and revenue recovery based on your exact business numbers.",
    mainBenefit: "Quantifies exact dollars saved and payback timeframe before starting any project.",
    category: "Financial Modeling",
    url: "/lab",
    badge: "Live Calculator"
  },
  {
    id: "voice-simulator",
    name: "Sub-500ms Voice Telephony Simulator",
    shortDescription: "Interactive voice response testing environment demonstrating natural turn-taking, speech synthesis, and telephony routing.",
    mainBenefit: "Test realistic conversational turn-taking and appointment booking workflows live.",
    category: "Voice Engineering",
    url: "/services/ai-voice-agents",
    badge: "Interactive Demo"
  },
  {
    id: "lead-triage",
    name: "Autonomous Lead Triage & Dispatcher",
    shortDescription: "Multi-agent intake processor that pre-qualifies web, SMS, and form inquiries with smart ticket dispatching.",
    mainBenefit: "Triages inbound customer volume and routes urgent leads with 0 human overhead.",
    category: "Workflow Automation",
    url: "/task-agents",
    badge: "Functional System"
  },
  {
    id: "telephony-dashboard",
    name: "Real-Time Telephony Console",
    shortDescription: "Live call forwarding management, audio transcript inspection, and webhook dispatcher for telephony operations.",
    mainBenefit: "Centralizes production call flows, forwarding rules, and metrics in one place.",
    category: "Operations & Monitoring",
    url: "/dashboard",
    badge: "Production Console"
  },
  {
    id: "shorts-studio",
    name: "AI Video Shorts & Content Studio",
    shortDescription: "Repurposing engine converting long-form recordings into vertical 9:16 clips with styled captions and automated framing.",
    mainBenefit: "Automates multi-platform social video distribution for LinkedIn, Pinterest, and YouTube.",
    category: "Content Automation",
    url: "/shorts-studio",
    badge: "Creator Studio"
  }
];

export interface IndustryItem {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  shortDescription: string;
  challenges: string[];
  solutions: string[];
  exampleWorkflow: { title: string; steps: string[] };
  relevantTools: string[];
  imageUrl: string;
}

export const INDUSTRIES_LIST: IndustryItem[] = [
  {
    id: "healthcare-dental",
    slug: "healthcare-dental",
    title: "Dental & Healthcare Practices",
    tagline: "24/7 Patient Inbound Triage & Zero-Touch Practice Management",
    shortDescription: "Autonomous voice receptionists and automated calendar booking designed for dental groups, cosmetic surgery, and medical clinics.",
    challenges: [
      "Over 62% of after-hours patient calls go to voicemail and are lost to competing clinics.",
      "Front-desk staff spend hours playing phone tag to confirm appointments and collect intake details.",
      "Peak morning telephone traffic leads to busy signals, long hold times, and frustrated patients."
    ],
    solutions: [
      "Sub-500ms AI telephone receptionist answering calls 24 hours a day, 7 days a week.",
      "Direct integration with practice management software (Dentrix, Athena, Eaglesoft, Google Calendar).",
      "Automated SMS booking confirmations, reminder dispatch, and intake form collection."
    ],
    exampleWorkflow: {
      title: "After-Hours Emergency & Hygiene Booking Workflow",
      steps: [
        "Patient calls clinic at 8:30 PM with dental discomfort.",
        "AI receptionist answers immediately (<500ms), triages urgency, and verifies insurance provider.",
        "Agent checks Dentrix calendar availability and books patient into emergency slot for 9:00 AM.",
        "Instant SMS confirmation dispatched with clinic directions and digital intake questionnaire."
      ]
    },
    relevantTools: ["AI Voice Receptionist", "AI Systems Audit Agent", "ROI & Labor Calculator"],
    imageUrl: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "solar-home-services",
    slug: "solar-home-services",
    title: "Solar & Home Improvement",
    tagline: "Sub-30-Second Speed-to-Lead & First-Party Attribution Loop",
    shortDescription: "High-velocity lead qualification, automated call routing, and closed-loop ad attribution for solar and commercial home improvement.",
    challenges: [
      "Web form leads wait 2-4 hours before receiving a sales call, drastically reducing show rates.",
      "Ad platforms optimize for cheap vanity clicks instead of qualified homeowners and signed contracts.",
      "Sales reps waste substantial time dialing bad phone numbers and unqualified inquiries."
    ],
    solutions: [
      "Sub-30-second automated outbound verification call triggered the moment an ad form is submitted.",
      "Interactive qualification questionnaire filtering for roof age, electric bill size, and property ownership.",
      "Server-side Meta CAPI integration sending signed deal values back to ad algorithms to lower CAC."
    ],
    exampleWorkflow: {
      title: "Sub-30-Second Speed-to-Lead Engine",
      steps: [
        "Homeowner submits request for solar proposal via Meta ad.",
        "Webhook triggers ConvertOS engine; automated qualification call placed within 28 seconds.",
        "Prospect verifies address and electric bill; call is warm-transferred live to available design specialist.",
        "Signed contract value sent back to Meta CAPI server-to-server to train ad targeting algorithms."
      ]
    },
    relevantTools: ["Speed-to-Lead Dispatcher", "CRM & Meta CAPI Pipeline", "ROI Calculator"],
    imageUrl: "https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "growing-enterprises",
    slug: "growing-enterprises",
    title: "Growing Businesses & Enterprises",
    tagline: "Custom Web Platforms, Intelligent Workflows & Scalable Systems",
    shortDescription: "Bespoke software architecture, multi-system CRM synchronizations, and internal AI tools built to scale operations.",
    challenges: [
      "Manual data handoffs between accounting, sales, and operations cause costly bottlenecks.",
      "Off-the-shelf software doesn't fit custom operational models and charges steep recurring seat fees.",
      "Data fragmentation prevents leadership from seeing accurate, real-time business telemetry."
    ],
    solutions: [
      "Custom web platforms and secure client extranets built with Next.js and modern cloud architecture.",
      "Bidirectional CRM and database synchronization pipelines with automated reconciliation.",
      "100% root code ownership transferred with no ongoing vendor royalties or lock-in."
    ],
    exampleWorkflow: {
      title: "End-to-End Enterprise Operations Engine",
      steps: [
        "Inbound partner proposal submitted via secure client portal.",
        "Automated parsing agent validates financial parameters and enriches company data.",
        "Approval notification pushed to Slack/Teams with one-click executive sign-off.",
        "Contract generated, CRM deal stage updated, and downstream ERP provisioning completed."
      ]
    },
    relevantTools: ["Custom Software Platforms", "Autonomous Lead Triage", "Telephony Operations Console"],
    imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80"
  }
];

