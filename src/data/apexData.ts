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
  phone: "+14172284174",
  phoneDisplay: "+1 (417) 228-4174",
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
  socials: {
    linkedin: "https://www.linkedin.com/in/apex-core-19baa2452/",
    facebook: "https://www.facebook.com/people/ApexCore/61577349102517/",
    instagram: "https://www.instagram.com/apex_core_advisory/",
  },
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

export interface PricingTier {
  id: string;
  name: string;
  badge?: string;
  monthlyPrice: string;
  setupFee: string;
  billingNote: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  ctaLabel: string;
}

export interface PricingAddon {
  id: string;
  name: string;
  price: string;
  billingCycle: string;
  description: string;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "voice-core",
    name: "AI Voice Receptionist",
    badge: "Most Popular",
    monthlyPrice: "$497",
    setupFee: "$950 one-time engineering setup",
    billingNote: "per month • up to 1,000 voice minutes",
    description:
      "24/7 natural AI receptionist that answers every inbound call under 0.5s, qualifies leads, and books directly into your calendar.",
    features: [
      "24/7 inbound call answering (<0.5s pickup latency)",
      "Live Google, Outlook, Calendly, or Dentrix booking",
      "Instant caller transcript, lead log & SMS confirmation",
      "Warm human call transfer for urgent inquiries",
      "Spam call filtering & custom business FAQ training",
    ],
    highlighted: true,
    ctaLabel: "Deploy Voice Receptionist",
  },
  {
    id: "growth-suite",
    name: "Growth Systems Suite",
    badge: "Voice + Web + CRM",
    monthlyPrice: "$1,250",
    setupFee: "$2,400 one-time architecture setup",
    billingNote: "per month • full-stack automation",
    description:
      "Complete customer capture system pairing our 24/7 AI Voice Receptionist with a fast booking website and bidirectional CRM sync.",
    features: [
      "Everything in AI Voice Receptionist (2,500 mins/mo)",
      "High-speed Next.js landing & live booking web platform",
      "Bidirectional HubSpot, Salesforce, or Postgres sync",
      "Automated <45s speed-to-lead outbound form callback",
      "Real-time telemetry console & monthly optimization",
    ],
    ctaLabel: "Select Growth Suite",
  },
  {
    id: "enterprise-custom",
    name: "Enterprise Architecture",
    badge: "Multi-Location / BAA",
    monthlyPrice: "From $3,500",
    setupFee: "Custom scoped Statement of Work (SOW)",
    billingNote: "per month • dedicated cloud & SLA",
    description:
      "Custom-engineered multi-location voice telephony, offline ad attribution (Meta CAPI / Google OCT), and full repository handover.",
    features: [
      "Multi-location SIP trunking & custom call queues",
      "Closed-loop Meta CAPI & Google Ads revenue sync",
      "HIPAA BAA & SOC2 Type II isolated deployment",
      "100% client-owned GitHub repository & Terraform code",
      "Dedicated senior systems engineer & priority SLA",
    ],
    ctaLabel: "Request Enterprise Scope",
  },
];

export const PRICING_ADDONS: PricingAddon[] = [
  {
    id: "addon-website",
    name: "Website & Booking Page",
    price: "$750",
    billingCycle: "one-time setup (or $199/mo managed)",
    description:
      "Mobile-ready landing page built specifically to convert social media traffic into scheduled appointments.",
  },
  {
    id: "addon-crm",
    name: "CRM & Calendar Sync",
    price: "$250",
    billingCycle: "per month",
    description:
      "Zero manual entry: caller details, call summaries, and booked appointments sync live into your CRM.",
  },
  {
    id: "addon-attribution",
    name: "Ad ROI & Conversion Tracking",
    price: "$350",
    billingCycle: "per month",
    description:
      "Server-side Meta CAPI & Google Offline Conversion tracking linking booked phone revenue back to ad spend.",
  },
];
