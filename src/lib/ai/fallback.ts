import { CrawledWebsiteData, AuditFinding, AuditRecommendation } from '../types/audit';
import { AIProvider, AIAuditSynthesisResult } from './provider';

export class FallbackAIProvider implements AIProvider {
  name = 'Apex Heuristic & Deterministic Synthesis Engine (Zero-Cost Baseline)';

  async generateAuditSynthesis(data: CrawledWebsiteData): Promise<AIAuditSynthesisResult> {
    const textLower = (data.title + ' ' + data.description + ' ' + data.pageTextSample).toLowerCase();

    // 1. Detect Industry
    let detectedIndustry = 'Professional Services & Consulting';
    if (/dental|dentist|orthodont|clinic|health|doctor|patient|medical|surgery/i.test(textLower)) {
      detectedIndustry = 'Healthcare & Clinical Practice';
    } else if (/solar|energy|roofing|construction|contractor|hvac|epc|commercial infrastructure/i.test(textLower)) {
      detectedIndustry = 'Commercial Infrastructure & Solar EPC';
    } else if (/real estate|realty|property|broker|leasing|mortgage/i.test(textLower)) {
      detectedIndustry = 'Real Estate & Property Development';
    } else if (/saas|software|platform|cloud|api|devops|cyber|fintech/i.test(textLower)) {
      detectedIndustry = 'Technology & B2B SaaS';
    } else if (/shop|store|cart|apparel|products|ecommerce|checkout/i.test(textLower)) {
      detectedIndustry = 'E-Commerce & Direct-to-Consumer';
    } else if (/legal|law|attorney|lawyer|counsel|litigation/i.test(textLower)) {
      detectedIndustry = 'Legal Practice & Advisory';
    }

    // 2. Business Name derivation
    let businessName = data.domain.replace(/^www\./i, '').split('.')[0];
    businessName = businessName.charAt(0).toUpperCase() + businessName.slice(1);
    if (data.title && data.title.includes('|')) {
      const parts = data.title.split('|');
      businessName = parts[0].trim();
    } else if (data.title && data.title.includes(' - ')) {
      const parts = data.title.split(' - ');
      businessName = parts[0].trim();
    }

    // 3. Verified Findings (Observed from DOM/HTTP headers)
    const verifiedFindings: AuditFinding[] = [];

    // Performance
    if (data.loadTimeMs < 1000) {
      verifiedFindings.push({
        id: 'perf-latency-pass',
        category: 'performance',
        title: 'Rapid Server Response Latency',
        description: `Initial HTML server response completed in ${data.loadTimeMs}ms, comfortably beating the standard 1,200ms threshold.`,
        status: 'pass',
        impact: 'low',
        isVerified: true,
        evidence: `HTTP round-trip measured at ${data.loadTimeMs}ms`,
        metricValue: `${data.loadTimeMs}ms`,
      });
    } else {
      verifiedFindings.push({
        id: 'perf-latency-warn',
        category: 'performance',
        title: 'Elevated Initial Response Latency',
        description: `Initial HTML response was ${data.loadTimeMs}ms. Slower response times degrade Google Core Web Vitals and increase visitor drop-off before rendering begins.`,
        status: data.loadTimeMs > 2200 ? 'fail' : 'warning',
        impact: 'high',
        isVerified: true,
        evidence: `Observed HTTP latency: ${data.loadTimeMs}ms`,
        metricValue: `${data.loadTimeMs}ms`,
      });
    }

    // Mobile Viewport
    if (data.hasMetaViewport) {
      verifiedFindings.push({
        id: 'mobile-viewport-pass',
        category: 'performance',
        title: 'Mobile Viewport Meta Tag Detected',
        description: 'Standard responsive viewport declaration is active, allowing proper layout scaling across mobile and tablet devices.',
        status: 'pass',
        impact: 'low',
        isVerified: true,
        evidence: '<meta name="viewport" content="width=device-width..."> present in DOM',
      });
    } else {
      verifiedFindings.push({
        id: 'mobile-viewport-fail',
        category: 'performance',
        title: 'Missing Mobile Viewport Meta Tag',
        description: 'No responsive viewport tag detected. Mobile devices will render desktop layouts with awkward pinching and high bounce rates.',
        status: 'fail',
        impact: 'critical',
        isVerified: true,
        evidence: 'No meta viewport found in HTML head',
      });
    }

    // Telephony & Contact Access
    if (data.hasPhoneLink) {
      verifiedFindings.push({
        id: 'contact-phone-pass',
        category: 'conversion',
        title: 'Direct Telephony Channel Available',
        description: 'Observable telephone contact number or tel: link allows instant outbound dialing for mobile visitors.',
        status: 'pass',
        impact: 'medium',
        isVerified: true,
        evidence: 'Click-to-call tel: or formatted phone pattern detected',
      });
    } else {
      verifiedFindings.push({
        id: 'contact-phone-warn',
        category: 'conversion',
        title: 'No Direct Telephone Call Mechanism',
        description: 'No prominent click-to-call link detected on the primary page. High-intent mobile buyers preferring direct phone conversations face friction.',
        status: 'warning',
        impact: 'high',
        isVerified: true,
        evidence: 'Zero tel: links or direct phone patterns in DOM',
      });
    }

    // Appointment Booking
    if (data.hasAppointmentWidget) {
      verifiedFindings.push({
        id: 'booking-widget-pass',
        category: 'automation',
        title: 'Self-Serve Online Scheduling Widget Active',
        description: 'Online calendar/appointment scheduling integration (Calendly/HubSpot/Acuity) detected, eliminating manual back-and-forth email scheduling.',
        status: 'pass',
        impact: 'medium',
        isVerified: true,
        evidence: 'Identified calendar embed script or scheduling links',
      });
    } else {
      verifiedFindings.push({
        id: 'booking-widget-fail',
        category: 'automation',
        title: 'Absence of Self-Service Calendar Scheduling',
        description: 'No embedded booking mechanism detected. Prospects seeking immediate appointments must wait for manual callback or email replies.',
        status: 'warning',
        impact: 'high',
        isVerified: true,
        evidence: 'No automated calendar embed found',
      });
    }

    // Live Chat & Support
    if (data.hasLiveChat) {
      verifiedFindings.push({
        id: 'support-chat-pass',
        category: 'customer_support',
        title: 'Live Chat Support System Detected',
        description: 'Interactive chat widget found, providing real-time engagement for inquiring web visitors.',
        status: 'pass',
        impact: 'medium',
        isVerified: true,
        evidence: 'Customer support widget script loaded',
      });
    } else {
      verifiedFindings.push({
        id: 'support-chat-fail',
        category: 'customer_support',
        title: 'No Immediate In-Browser Chat Support',
        description: 'No live chat or automated bot widget detected. Visitors with quick pre-purchase questions cannot get instant verification.',
        status: 'warning',
        impact: 'medium',
        isVerified: true,
        evidence: 'Zero live chat widgets identified in DOM',
      });
    }

    // Security Headers
    if (data.hasHsts) {
      verifiedFindings.push({
        id: 'sec-hsts-pass',
        category: 'security',
        title: 'Strict-Transport-Security (HSTS) Enforced',
        description: 'Server enforces encrypted HTTPS transport across all client sessions, protecting data from interception.',
        status: 'pass',
        impact: 'low',
        isVerified: true,
        evidence: 'strict-transport-security header returned by server',
      });
    } else {
      verifiedFindings.push({
        id: 'sec-hsts-warn',
        category: 'security',
        title: 'Missing HSTS Encryption Header',
        description: 'Strict-Transport-Security header is not configured. Allows potential downgrade attacks on insecure Wi-Fi networks.',
        status: 'warning',
        impact: 'medium',
        isVerified: true,
        evidence: 'HSTS header omitted in server response',
      });
    }

    // Structured Data (Schema.org)
    if (data.hasSchemaOrg) {
      verifiedFindings.push({
        id: 'seo-schema-pass',
        category: 'seo',
        title: 'Structured Schema.org Metadata Detected',
        description: 'Rich JSON-LD or microdata present, enhancing search engine understanding for Google rich snippets.',
        status: 'pass',
        impact: 'medium',
        isVerified: true,
        evidence: 'application/ld+json script detected in DOM',
      });
    } else {
      verifiedFindings.push({
        id: 'seo-schema-warn',
        category: 'seo',
        title: 'Missing Structured JSON-LD Schema',
        description: 'No structured organization or local business schema found. Google cannot extract rich operational details or business hours.',
        status: 'warning',
        impact: 'medium',
        isVerified: true,
        evidence: 'No application/ld+json markup found',
      });
    }

    // 4. AI-Generated Hypotheses (Transparently distinguished as unverified estimates)
    const hypotheses: AuditFinding[] = [
      {
        id: 'hypo-after-hours-drop',
        category: 'conversion',
        title: 'Estimated After-Hours Inbound Inquiry Drop-Off',
        description: 'Without a 24/7 autonomous phone or chat receptionist, an estimated 20% to 35% of high-intent inquiries arriving outside 9-to-5 business hours are likely lost to faster-responding competitors.',
        status: 'warning',
        impact: 'high',
        isVerified: false,
        evidence: 'Hypothesis derived from industry benchmark of uncaptured after-hours web and phone volume.',
      },
      {
        id: 'hypo-manual-crm-sync',
        category: 'automation',
        title: 'Potential Manual Data Entry Overhead',
        description: 'If web form inquiries and phone calls are manually transcribed into spreadsheets or disparate CRMs, administrative staff likely spend 10 to 18 hours weekly on redundant data entry.',
        status: 'warning',
        impact: 'medium',
        isVerified: false,
        evidence: 'Hypothesis based on standard operational workflows when bidirectional webhook pipelines are absent.',
      },
      {
        id: 'hypo-speed-to-lead',
        category: 'conversion',
        title: 'Speed-to-Lead Delay Risk',
        description: 'Inquiries answered after 15+ minutes suffer an 8x drop in lead qualification rate compared to autonomous instant outreach under 60 seconds.',
        status: 'warning',
        impact: 'high',
        isVerified: false,
        evidence: 'Hypothesis supported by Harvard Business Review lead response velocity research.',
      },
    ];

    // 5. Tailored Recommendations mapped to Apex & Core Services
    const recommendations: AuditRecommendation[] = [];

    // Rec 1: Voice Telephony
    if (!data.hasAppointmentWidget || !data.hasPhoneLink || detectedIndustry === 'Healthcare & Clinical Practice') {
      recommendations.push({
        id: 'rec-voice-telephony',
        priority: 'critical',
        title: 'Deploy 24/7 Autonomous Voice Receptionist & Cal Sync',
        description: 'Implement a sub-480ms conversational AI voice agent to handle inbound calls, answer FAQs, triage emergency inquiries, and directly book appointments on practice calendars 24 hours a day.',
        estimatedHoursSavedPerMonth: 65,
        estimatedRevenueLiftPercent: 18,
        apexServiceSlug: 'voice-telephony',
        apexServiceName: '24/7 Autonomous Voice Telephony',
        implementationRoadmapDays: 14,
        technicalStack: ['Twilio SIP Telephony', 'Sub-480ms LLM Voice Pipeline', 'EHR/Google Calendar Bi-directional Sync', 'HIPAA/SOC2 Compliant Audio Logs'],
        assumptions: 'Assumes current inbound call volume of 200+ calls/month with ~25% after-hours or busy-hour voicemail overflow.',
      });
    }

    // Rec 2: Speed to Lead & CRM Pipeline
    recommendations.push({
      id: 'rec-crm-pipeline',
      priority: 'high',
      title: 'Automate Instant Sub-45s Lead Triage & CRM Sync',
      description: 'Connect web form submissions to an automated triage webhook that triggers instant SMS/WhatsApp verification and synchronizes contact dossiers directly into your primary CRM without manual copying.',
      estimatedHoursSavedPerMonth: 40,
      estimatedRevenueLiftPercent: 12,
      apexServiceSlug: 'crm-database',
      apexServiceName: 'CRM & Database Pipelines',
      implementationRoadmapDays: 10,
      technicalStack: ['Serverless Webhook Dispatcher', 'PostgreSQL Audit Store', 'HubSpot/Salesforce API Sync', 'Twilio Messaging'],
      assumptions: 'Assumes 50+ monthly inbound web submissions currently managed through manual email notifications.',
    });

    // Rec 3: High-Converting Web Platform
    if (data.loadTimeMs > 1200 || !data.hasSchemaOrg || data.detectedTechStack.includes('WordPress') || data.detectedTechStack.includes('Wix')) {
      recommendations.push({
        id: 'rec-web-platform',
        priority: 'high',
        title: 'Upgrade to Sub-Second Headless Web Platform',
        description: 'Rebuild monolithic legacy website into an ultra-fast Next.js architecture with Edge caching, structured Schema.org markup, and sub-400ms page transitions to maximize visitor conversion.',
        estimatedHoursSavedPerMonth: 20,
        estimatedRevenueLiftPercent: 15,
        apexServiceSlug: 'web-platforms',
        apexServiceName: 'Web & Cloud Platforms',
        implementationRoadmapDays: 21,
        technicalStack: ['Next.js App Router', 'Tailwind CSS', 'Vercel Edge Network', 'Cloudflare DNS & WAF'],
        assumptions: 'Assumes visitor bounce rates improve by 20-30% as page load times drop from multi-second delays to sub-second speeds.',
      });
    }

    // Rec 4: Closed-Loop Attribution
    recommendations.push({
      id: 'rec-attribution-engineering',
      priority: 'medium',
      title: 'Implement Closed-Loop Meta CAPI & Google Offline Conversion Tracking',
      description: 'Deploy server-side conversion tracking that feeds verified closed deals back to ad networks, reducing cost per qualified acquisition by training bidding algorithms on actual revenue.',
      estimatedHoursSavedPerMonth: 15,
      estimatedRevenueLiftPercent: 14,
      apexServiceSlug: 'attribution-engineering',
      apexServiceName: 'Closed-Loop Attribution Engineering',
      implementationRoadmapDays: 12,
      technicalStack: ['Meta Conversions API (CAPI)', 'Google Ads Offline API', 'SHA-256 Data Masking', 'Event Deduplication Worker'],
      assumptions: 'Assumes active paid search or social advertising spend exceeding $3,000/month.',
    });

    const executiveSummary = `Comprehensive technical and operational audit of ${data.domain} (${detectedIndustry}). Analysis identified ${verifiedFindings.length} verified technical attributes across performance, conversion architecture, and security. Critical opportunities exist in automating inbound contact response, establishing direct calendar appointment booking, and deploying 24/7 telephony triage to capture after-hours business.`;

    return {
      businessName,
      detectedIndustry,
      executiveSummary,
      verifiedFindings,
      hypotheses,
      recommendations,
      aiProviderUsed: this.name,
    };
  }
}
