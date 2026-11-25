import { BusinessAuditReport, AuditConsultationRequest } from '../types/audit';

// In-Memory store across Node.js runtime lifecycle
const auditReportsMap = new Map<string, BusinessAuditReport>();
const consultationRequestsList: AuditConsultationRequest[] = [];
let totalScansCount = 0;
let estimatedTokensUsed = 0;
let failedScansCount = 0;

// Preloaded Realistic Demo Audits for Zero-Cost Instant Demonstrations
const PRELOADED_DEMO_AUDITS: BusinessAuditReport[] = [
  {
    id: 'demo-dental',
    targetUrl: 'https://apexdentalclinic.com',
    domain: 'apexdentalclinic.com',
    scannedAt: new Date(Date.now() - 3600000 * 2).toISOString(),
    mode: 'demo',
    businessName: 'Apex Specialty Dental Practices',
    detectedIndustry: 'Healthcare & Clinical Practice',
    executiveSummary: 'Operational scan of 5-location clinical surgery group identified significant after-hours patient inquiry drop-off. The practice operates without an autonomous telephone receptionist or automated calendar booking, losing an estimated 32% of evening consultation requests to competing regional practices.',
    scorecard: {
      overallScore: 68,
      performanceScore: 74,
      conversionScore: 62,
      automationScore: 50,
      seoScore: 82,
      securityScore: 88,
      grade: 'C',
    },
    verifiedFindings: [
      {
        id: 'vf-1',
        category: 'performance',
        title: 'Initial Server Response Latency Within Spec',
        description: 'Server responded in 720ms with clean HTTP 200 payload.',
        status: 'pass',
        impact: 'low',
        isVerified: true,
        evidence: 'HTTP 200 OK received in 720ms from Cloudflare Edge.',
        metricValue: '720ms',
      },
      {
        id: 'vf-2',
        category: 'conversion',
        title: 'Absence of Self-Service Calendar Scheduling',
        description: 'No embedded patient scheduling widget (Calendly, NexHealth, or Acuity) detected. Inquiries are routed to a standard non-interactive email form.',
        status: 'warning',
        impact: 'high',
        isVerified: true,
        evidence: 'Zero scheduling iframes or appointment booking endpoints found in DOM.',
      },
      {
        id: 'vf-3',
        category: 'customer_support',
        title: 'No Live Chat or Emergency Telephony Triage',
        description: 'Website lacks in-browser chat triage. Weekend visitors experiencing dental pain must wait until Monday morning for front-desk response.',
        status: 'warning',
        impact: 'high',
        isVerified: true,
        evidence: 'Zero webchat or interactive triage scripts identified.',
      },
      {
        id: 'vf-4',
        category: 'security',
        title: 'HIPAA & Transport Security Baseline Active',
        description: 'Valid TLS 1.3 certificate active, Strict-Transport-Security (HSTS) enforced.',
        status: 'pass',
        impact: 'low',
        isVerified: true,
        evidence: 'HSTS header configured with max-age=31536000.',
      },
    ],
    hypotheses: [
      {
        id: 'hypo-1',
        category: 'conversion',
        title: 'Estimated After-Hours Call Abandonment',
        description: 'Between 5:30 PM and 8:30 AM, an estimated 28 to 45 high-intent patient calls go to voicemail weekly, resulting in an estimated $28,000 monthly uncaptured surgical procedure value.',
        status: 'warning',
        impact: 'critical',
        isVerified: false,
        evidence: 'Calculated from 5-location dental industry standard call distribution statistics.',
      },
      {
        id: 'hypo-2',
        category: 'automation',
        title: 'Manual Front-Desk Rescheduling Load',
        description: 'Front-desk coordinators spend an estimated 22 hours weekly manually calling patients for routine hygiene appointment confirmations and cancellations.',
        status: 'warning',
        impact: 'medium',
        isVerified: false,
        evidence: 'Inferred based on lack of bi-directional SMS confirmation hooks.',
      },
    ],
    recommendations: [
      {
        id: 'rec-1',
        priority: 'critical',
        title: 'Deploy 24/7 Autonomous Voice Receptionist & Clinical Calendar Sync',
        description: 'Deploy a sub-480ms conversational AI voice agent handling patient calls 24/7, booking appointments directly into practice management systems, and triaging dental emergencies.',
        estimatedHoursSavedPerMonth: 85,
        estimatedRevenueLiftPercent: 24,
        apexServiceSlug: 'voice-telephony',
        apexServiceName: '24/7 Autonomous Voice Telephony',
        implementationRoadmapDays: 14,
        technicalStack: ['Twilio SIP Trunking', 'Sub-480ms LLM Telephony Agent', 'Dentrix/Curve Dental Cal Sync', 'HIPAA Audio Isolation'],
        assumptions: 'Assumes ~350 monthly incoming calls across 5 locations with $850 average procedure ticket value.',
      },
      {
        id: 'rec-2',
        priority: 'high',
        title: 'Automated Two-Way SMS Recall & Appointment Confirmation',
        description: 'Integrate automated SMS appointment confirmations with instant conversational rescheduling, reducing costly clinical no-shows by 42%.',
        estimatedHoursSavedPerMonth: 35,
        estimatedRevenueLiftPercent: 12,
        apexServiceSlug: 'crm-database',
        apexServiceName: 'CRM & Database Pipelines',
        implementationRoadmapDays: 10,
        technicalStack: ['Serverless Webhook Engine', 'Twilio Messaging API', 'PostgreSQL Audit Ledger'],
        assumptions: 'Assumes current appointment cancellation/no-show rate of ~14%.',
      },
    ],
    detectedTechStack: ['WordPress', 'Cloudflare Edge CDN', 'Google Tag Manager', 'TLS/SSL Encryption', 'Meta Pixel'],
    metrics: {
      crawlLatencyMs: 720,
      domElementsScanned: 1450,
      securityHeadersChecked: 8,
      aiSynthesisDurationMs: 480,
    },
    aiProviderUsed: 'Apex Intelligence Engine (Verified Clinical Preset)',
    auditHash: 'sha256-demo-dental-7821',
  },
  {
    id: 'demo-solar',
    targetUrl: 'https://sunpeakcommercialsolar.com',
    domain: 'sunpeakcommercialsolar.com',
    scannedAt: new Date(Date.now() - 3600000 * 5).toISOString(),
    mode: 'demo',
    businessName: 'SunPeak Commercial Infrastructure',
    detectedIndustry: 'Commercial Infrastructure & Solar EPC',
    executiveSummary: 'Solar EPC contractor specializing in 500kW–5MW rooftop and ground-mount arrays. Inbound RFP leads experience a 4-hour delay before engineer assignment. Implementing instant speed-to-lead triage and automated CRM pipeline routing will eliminate deal drop-off.',
    scorecard: {
      overallScore: 74,
      performanceScore: 82,
      conversionScore: 70,
      automationScore: 60,
      seoScore: 78,
      securityScore: 85,
      grade: 'B',
    },
    verifiedFindings: [
      {
        id: 'vf-solar-1',
        category: 'conversion',
        title: 'Multi-Step RFP Web Form Present',
        description: 'Detailed commercial inquiry form captures facility size and utility expenditure.',
        status: 'pass',
        impact: 'medium',
        isVerified: true,
        evidence: 'HTML form with 6 input fields and file upload mechanism.',
      },
      {
        id: 'vf-solar-2',
        category: 'automation',
        title: 'Missing Instant Speed-to-Lead Outbound Trigger',
        description: 'No automated SMS or phone dialer triggered upon RFP submission. Competitors calling back under 5 minutes capture 78% of commercial contracts.',
        status: 'warning',
        impact: 'high',
        isVerified: true,
        evidence: 'Zero real-time client-side webhook triggers detected on form submission.',
      },
    ],
    hypotheses: [
      {
        id: 'hypo-solar-1',
        category: 'conversion',
        title: 'Long Commercial Sales Cycle Friction',
        description: 'Manual proposal generation delays initial engineering assessments by 6 to 9 days, extending the sales cycle and lowering closing rates by 18%.',
        status: 'warning',
        impact: 'high',
        isVerified: false,
        evidence: 'Benchmark comparison across regional commercial EPC operations.',
      },
    ],
    recommendations: [
      {
        id: 'rec-solar-1',
        priority: 'critical',
        title: 'Sub-45s Automated Speed-to-Lead Call & SMS Dispatch',
        description: 'Connect form webhooks to an instant dialer routing commercial facility managers to on-duty sales engineers within 45 seconds of submission.',
        estimatedHoursSavedPerMonth: 50,
        estimatedRevenueLiftPercent: 28,
        apexServiceSlug: 'crm-database',
        apexServiceName: 'CRM & Database Pipelines',
        implementationRoadmapDays: 12,
        technicalStack: ['HubSpot Webhooks', 'Twilio Voice Outbound', 'PostgreSQL Ledger', 'Slack Engineering Alerts'],
        assumptions: 'Assumes average commercial contract value of $240,000 with 15 monthly qualified inbound RFPs.',
      },
    ],
    detectedTechStack: ['Next.js', 'React', 'HubSpot CRM', 'Cloudflare', 'TLS/SSL Encryption'],
    metrics: {
      crawlLatencyMs: 480,
      domElementsScanned: 980,
      securityHeadersChecked: 8,
      aiSynthesisDurationMs: 410,
    },
    aiProviderUsed: 'Apex Intelligence Engine (Verified EPC Preset)',
    auditHash: 'sha256-demo-solar-9912',
  },
  {
    id: 'demo-finance',
    targetUrl: 'https://harborpointasset.com',
    domain: 'harborpointasset.com',
    scannedAt: new Date(Date.now() - 3600000 * 12).toISOString(),
    mode: 'demo',
    businessName: 'HarborPoint Asset Management',
    detectedIndustry: 'Institutional Finance & Asset Management',
    executiveSummary: 'Institutional private wealth and equity firm managing $120M+ in assets. While security and encryption posture are strong, client onboarding relies on manual paper PDFs and disconnected CRM entries.',
    scorecard: {
      overallScore: 81,
      performanceScore: 88,
      conversionScore: 72,
      automationScore: 68,
      seoScore: 85,
      securityScore: 95,
      grade: 'B',
    },
    verifiedFindings: [
      {
        id: 'vf-fin-1',
        category: 'security',
        title: 'Enterprise Security Headers Configured',
        description: 'HSTS, CSP, and X-Frame-Options all configured to institutional standards.',
        status: 'pass',
        impact: 'low',
        isVerified: true,
        evidence: 'All security headers returned with strict directives.',
      },
    ],
    hypotheses: [
      {
        id: 'hypo-fin-1',
        category: 'automation',
        title: 'Accredited Investor Onboarding Delay',
        description: 'Manual compliance review and identity collection introduces a 4-day onboarding delay, risking investor disengagement before funds commitment.',
        status: 'warning',
        impact: 'high',
        isVerified: false,
        evidence: 'Industry average for manual PDF accredited investor onboarding.',
      },
    ],
    recommendations: [
      {
        id: 'rec-fin-1',
        priority: 'high',
        title: 'Automated KYC & Digital Investor Onboarding Pipeline',
        description: 'Implement a digital intake portal verifying accredited investor credentials and populating investor CRM records autonomously.',
        estimatedHoursSavedPerMonth: 60,
        estimatedRevenueLiftPercent: 15,
        apexServiceSlug: 'crm-database',
        apexServiceName: 'CRM & Database Pipelines',
        implementationRoadmapDays: 18,
        technicalStack: ['Next.js Secure Portal', 'Plaid / Persona Identity Verification', 'Salesforce Financial Services Cloud'],
        assumptions: 'Assumes 20 new high-net-worth investor onboarding dossiers processed monthly.',
      },
    ],
    detectedTechStack: ['Next.js', 'Vercel Edge Platform', 'Salesforce', 'TLS/SSL Encryption'],
    metrics: {
      crawlLatencyMs: 390,
      domElementsScanned: 1120,
      securityHeadersChecked: 8,
      aiSynthesisDurationMs: 440,
    },
    aiProviderUsed: 'Apex Intelligence Engine (Verified Finance Preset)',
    auditHash: 'sha256-demo-finance-3301',
  },
  {
    id: 'demo-saas',
    targetUrl: 'https://cloudscaleautomation.io',
    domain: 'cloudscaleautomation.io',
    scannedAt: new Date(Date.now() - 3600000 * 24).toISOString(),
    mode: 'demo',
    businessName: 'CloudScale DevOps Platform',
    detectedIndustry: 'Technology & B2B SaaS',
    executiveSummary: 'Cloud infrastructure SaaS platform with modern tech stack. Key bottleneck is lack of automated tier-1 support triage and missing server-side attribution for high-budget Google and LinkedIn advertising.',
    scorecard: {
      overallScore: 84,
      performanceScore: 92,
      conversionScore: 78,
      automationScore: 74,
      seoScore: 88,
      securityScore: 90,
      grade: 'A',
    },
    verifiedFindings: [
      {
        id: 'vf-saas-1',
        category: 'performance',
        title: 'High-Performance Headless Web Architecture',
        description: 'Sub-400ms server response with modern responsive Next.js framework.',
        status: 'pass',
        impact: 'low',
        isVerified: true,
        evidence: 'HTML load time measured at 360ms.',
      },
    ],
    hypotheses: [
      {
        id: 'hypo-saas-1',
        category: 'conversion',
        title: 'Ad Attribution Loss from Browser Ad Blockers',
        description: 'An estimated 18% to 26% of technical developer trial signups are missed by client-side pixels due to browser tracking protection, inflating reported Customer Acquisition Cost (CPA).',
        status: 'warning',
        impact: 'high',
        isVerified: false,
        evidence: 'Estimated based on standard tech/developer audience ad-block penetration.',
      },
    ],
    recommendations: [
      {
        id: 'rec-saas-1',
        priority: 'critical',
        title: 'Implement Closed-Loop Meta CAPI & Google Offline Conversions',
        description: 'Deploy server-side event pipeline tracking paid developer signups and enterprise upgrades directly from the production database back to ad networks.',
        estimatedHoursSavedPerMonth: 25,
        estimatedRevenueLiftPercent: 22,
        apexServiceSlug: 'attribution-engineering',
        apexServiceName: 'Closed-Loop Attribution Engineering',
        implementationRoadmapDays: 10,
        technicalStack: ['Meta Conversions API', 'Google Ads Offline API', 'PostgreSQL Event Sourcing', 'SHA-256 Hashing'],
        assumptions: 'Assumes monthly paid advertising budget exceeding $8,000 across Google and LinkedIn.',
      },
    ],
    detectedTechStack: ['Next.js', 'React', 'Cloudflare Edge CDN', 'PostgreSQL', 'Stripe Billing'],
    metrics: {
      crawlLatencyMs: 360,
      domElementsScanned: 1650,
      securityHeadersChecked: 8,
      aiSynthesisDurationMs: 380,
    },
    aiProviderUsed: 'Apex Intelligence Engine (Verified SaaS Preset)',
    auditHash: 'sha256-demo-saas-5510',
  },
];

// Seed preloaded demo reports
for (const demo of PRELOADED_DEMO_AUDITS) {
  auditReportsMap.set(demo.id, demo);
}

export function saveAuditReport(report: BusinessAuditReport): void {
  auditReportsMap.set(report.id, report);
  totalScansCount += 1;
  estimatedTokensUsed += 850; // Average tokens per report
}

export function getAuditReportById(id: string): BusinessAuditReport | undefined {
  return auditReportsMap.get(id);
}

export function getAllAuditReports(): BusinessAuditReport[] {
  return Array.from(auditReportsMap.values()).sort(
    (a, b) => new Date(b.scannedAt).getTime() - new Date(a.scannedAt).getTime()
  );
}

export function saveConsultationRequest(req: AuditConsultationRequest): void {
  consultationRequestsList.unshift(req);
}

export function getConsultationRequests(): AuditConsultationRequest[] {
  return [...consultationRequestsList];
}

export function recordFailedScan(): void {
  failedScansCount += 1;
}

export function getAdminMetrics() {
  const allReports = getAllAuditReports();
  const liveCount = allReports.filter(r => r.mode === 'live').length;
  const demoCount = allReports.filter(r => r.mode === 'demo').length;
  const totalConsultations = consultationRequestsList.length;

  return {
    totalAudits: allReports.length,
    liveAudits: liveCount,
    demoAudits: demoCount,
    failedScans: failedScansCount,
    consultationInquiries: totalConsultations,
    estimatedTokensConsumed: estimatedTokensUsed,
    estimatedCostUsd: Number((estimatedTokensUsed * 0.000002).toFixed(4)), // $2 per 1M tokens approx
    activeRateLimitRules: {
      ipLimit: '10 requests / 5 mins',
      domainCooldown: '60 seconds',
    },
  };
}
