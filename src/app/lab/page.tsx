'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/apex/Navbar';
import Footer from '@/components/apex/Footer';
import OperationalAuditModal from '@/components/apex/OperationalAuditModal';
import { BRAND_INFO } from '@/data/apexData';
import { useDemoAccess } from '@/components/apex/DemoAccessProvider';
import {
  Sparkles,
  Bot,
  PhoneCall,
  Zap,
  FileText,
  Headphones,
  TrendingUp,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Layers,
  Database,
  ExternalLink,
  ChevronRight,
  X,
  Code2,
  Cpu,
  Globe,
  Activity
} from 'lucide-react';

interface LabProduct {
  id: string;
  number: string;
  name: string;
  tagline: string;
  status: 'live' | 'preview';
  statusLabel: string;
  statusColor: string;
  icon: any;
  iconColor: string;
  route: string;
  problem: string;
  solution: string;
  capabilities: string[];
  sampleInput: string;
  sampleOutput: string;
  workflow: string[];
  integrations: string[];
  roiMetrics: { label: string; value: string }[];
  technicalStack: string[];
}

const LAB_PRODUCTS: LabProduct[] = [
  {
    id: 'business-audit-agent',
    number: '01',
    name: 'AI Business Audit Agent',
    tagline: 'Autonomous website & operational bottleneck diagnosis engine',
    status: 'live',
    statusLabel: 'LIVE PRODUCTION MVP',
    statusColor: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    icon: Globe,
    iconColor: 'text-emerald-400',
    route: '/lab/audit',
    problem: 'Enterprises lose up to 35% of inbound revenue because they cannot diagnose technical friction, slow lead response times, or missing after-hours inquiry capture on their digital touchpoints.',
    solution: 'Crawls public domains with SSRF protection, inspects DOM and security headers, evaluates conversion barriers, and synthesizes an evidence-based roadmap distinguishing verified findings from AI hypotheses.',
    capabilities: [
      'SSRF-safe real-time HTTP & DOM crawler',
      'Transparent 100-point scoring algorithm across 5 operational pillars',
      'Strict evidence segregation (Verified vs. AI Hypotheses)',
      'Instant demo mode across Healthcare, Solar EPC, B2B SaaS, and Finance',
      'Downloadable PDF and printable executive dossiers',
    ],
    sampleInput: 'Target URL: https://acmesurgical.com',
    sampleOutput: 'Score: 68/100 (Grade C) | 8 Verified Findings | 3 Hypotheses | 4 Prioritized Implementations | Est. +24% Revenue Recovery',
    workflow: [
      '1. Target URL Syntax & SSRF Security Validation',
      '2. Sub-8s Safe Crawler & Header Extraction',
      '3. Heuristic Scoring (Speed, Forms, Viewport, SSL)',
      '4. LLM Synthesis (Gemini 1.5/2.0 or Deterministic Engine)',
      '5. Structured Dossier Delivery & Consultation Handoff',
    ],
    integrations: ['Google Gemini API', 'OpenAI GPT-4o', 'Lighthouse Metrics', 'PostgreSQL Ledger', 'Vercel Edge Network'],
    roiMetrics: [
      { label: 'Audit Run Time', value: '<4.5s' },
      { label: 'Avg Bottlenecks Found', value: '7-12' },
      { label: 'Estimated Revenue Lift', value: '+18-32%' },
    ],
    technicalStack: ['Next.js 16 App Router', 'TypeScript', 'Zod Schemas', 'Tailwind CSS v4', 'SSRF Guardrails'],
  },
  {
    id: 'voice-receptionist',
    number: '02',
    name: 'AI Receptionist & Appointment Agent',
    tagline: 'Sub-480ms conversational telephony & multi-calendar sync',
    status: 'preview',
    statusLabel: 'ARCHITECTURE READY',
    statusColor: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
    icon: PhoneCall,
    iconColor: 'text-blue-400',
    route: '/lab/audit?preset=demo-dental',
    problem: 'Front desks miss up to 30% of incoming patient and client calls during peak lunch hours, procedures, and after 5:00 PM, driving prospective clients to competing local practices.',
    solution: 'Deploys an autonomous conversational voice receptionist answering within 2 rings, answering deep clinical or service FAQs, checking calendar slot availability, and booking appointments directly.',
    capabilities: [
      'Sub-480ms voice round-trip latency eliminates robotic lag',
      'Direct bi-directional sync with Google Calendar, Outlook, and Dentrix/EHR',
      'Real-time emergency triage with automated SMS dispatch to on-duty staff',
      '100% HIPAA/SOC2 compliant encrypted call recording and transcript ledger',
    ],
    sampleInput: 'Inbound Caller: "Hi, do you have an opening for a root canal consultation tomorrow after 3 PM?"',
    sampleOutput: 'AI Voice: "I have Dr. Stevens available at 3:30 PM tomorrow at our Downtown office. Shall I confirm that under your name?"',
    workflow: [
      '1. Twilio Voice Inbound SIP Webhook Trigger',
      '2. Deepgram Nova-2 Low-Latency Speech-to-Text',
      '3. Fast LLM Dialog Agent with Function Calling',
      '4. Calendar Free/Busy Slot Check & Reservation',
      '5. ElevenLabs / Cartesia Ultra-Realistic Audio Synthesis',
    ],
    integrations: ['Twilio SIP Telephony', 'Google Calendar API', 'HubSpot Meetings', 'Deepgram STT', 'Cartesia Voice'],
    roiMetrics: [
      { label: 'Call Answer Rate', value: '99.8%' },
      { label: 'Voice Response Time', value: '<480ms' },
      { label: 'Hours Saved / Month', value: '85 hrs' },
    ],
    technicalStack: ['WebSockets', 'Twilio Voice', 'Fastify / Node.js Microservice', 'OpenAI Realtime / Gemini Live'],
  },
  {
    id: 'lead-conversion-engine',
    number: '03',
    name: 'AI Lead Conversion Engine',
    tagline: 'Sub-45s inbound qualification & omni-channel triage',
    status: 'preview',
    statusLabel: 'ARCHITECTURE READY',
    statusColor: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
    icon: Zap,
    iconColor: 'text-amber-400',
    route: '/lab/audit?preset=demo-solar',
    problem: 'High-ticket B2B and contracting leads go cold when sales reps take hours to respond. Harvard Business Review studies prove responding after 15 minutes causes an 8x drop in qualification rate.',
    solution: 'Ingests inbound form submissions via webhooks, enriches company data, triggers immediate automated two-way SMS and phone qualification, and schedules sales meetings on account executive calendars.',
    capabilities: [
      'Instant sub-45s outbound WhatsApp and SMS conversational verification',
      'Clearbit / Apollo corporate domain revenue and employee enrichment',
      'Automated sales rep routing based on territory and project budget',
      'Closed-loop conversion signal dispatch to Meta CAPI and Google Ads',
    ],
    sampleInput: 'Web Form Lead: John Smith, 800kW Commercial Solar RFP, Austin TX',
    sampleOutput: 'Outbound Triage Triggered (18s): "Hello John, this is SunPeak Engineering. We reviewed your 800kW solar RFP..."',
    workflow: [
      '1. Web Form Submission to /api/leads',
      '2. Domain & Clearbit Company Data Enrichment',
      '3. Automated Conversational WhatsApp / SMS Ping',
      '4. Lead Score Calculation (1-100)',
      '5. High-Priority Direct Sales Rep Ring-Through',
    ],
    integrations: ['HubSpot CRM', 'Salesforce', 'Meta Conversions API', 'Twilio Messaging', 'Slack Webhooks'],
    roiMetrics: [
      { label: 'Speed-to-Lead', value: '<45s' },
      { label: 'Lead Qualification Lift', value: '+42%' },
      { label: 'CPA Reduction', value: '-34%' },
    ],
    technicalStack: ['Next.js Route Handlers', 'PostgreSQL Event Sourcing', 'Redis Queue', 'Twilio API'],
  },
  {
    id: 'doc-processor',
    number: '04',
    name: 'AI Document Processing Agent',
    tagline: 'Autonomous tabular extraction & clinical dossier parsing',
    status: 'preview',
    statusLabel: 'ARCHITECTURE READY',
    statusColor: 'bg-purple-500/15 text-purple-400 border-purple-500/30',
    icon: FileText,
    iconColor: 'text-purple-400',
    route: '/lab/audit?preset=demo-finance',
    problem: 'Financial, legal, and clinical operations waste hundreds of hours manually keying complex PDF invoices, medical records, and bank statements into enterprise databases.',
    solution: 'Applies multimodal vision models and layout-aware OCR to parse multi-page PDFs, validate mathematical line items, flag compliance discrepancies, and output clean typed JSON schemas.',
    capabilities: [
      'Multi-page PDF and scanned image document ingest',
      'Layout-aware tabular line item extraction with sub-cent accuracy',
      'Automated mathematical ledger cross-checking and discrepancy flagging',
      'Direct export to QuickBooks, SAP, Xero, and PostgreSQL databases',
    ],
    sampleInput: 'Scanned 14-page Commercial Utility Bill & EPC Equipment Invoice (PDF)',
    sampleOutput: 'Extracted 128 line items with 99.7% confidence, verified kWh consumption rates, and exported to ERP ledger.',
    workflow: [
      '1. Secure S3 / Cloud Storage Encrypted Upload',
      '2. PDF Rasterization & Optical Alignment',
      '3. Multimodal Vision Model Tabular Extraction',
      '4. Automated Mathematical Reconciliation Rule Check',
      '5. ERP / Database Ingestion & Anomaly Alert',
    ],
    integrations: ['Google Document AI', 'OpenAI Vision', 'AWS S3 Vault', 'QuickBooks Online', 'SAP ERP'],
    roiMetrics: [
      { label: 'Extraction Accuracy', value: '99.4%' },
      { label: 'Processing Time', value: '3.2s / page' },
      { label: 'Labor Cost Reduction', value: '-78%' },
    ],
    technicalStack: ['Python / TypeScript Pipeline', 'Tesseract & Vision LLM', 'PostgreSQL JSONB', 'AWS KMS'],
  },
  {
    id: 'support-os',
    number: '05',
    name: 'AI Customer Support OS',
    tagline: 'Autonomous multi-tier triage with human-in-the-loop escalation',
    status: 'preview',
    statusLabel: 'ARCHITECTURE READY',
    statusColor: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/30',
    icon: Headphones,
    iconColor: 'text-cyan-400',
    route: '/task-agents',
    problem: 'High customer support ticket volumes overwhelm human agents with repetitive queries, resulting in 24+ hour response delays and frustrated enterprise clients.',
    solution: 'A multi-agent customer support operating system that autonomously resolves tier-1 technical questions, processes return or cancellation webhooks, and smoothly escalates complex edge cases to human specialists.',
    capabilities: [
      'Embeddings-backed knowledge retrieval across company SOPs and technical docs',
      'Autonomous safe action execution (password resets, order lookup, refund triage)',
      'Real-time sentiment and urgency monitoring with instant human takeover',
      'Bi-directional sync with Zendesk, Intercom, and Jira Service Desk',
    ],
    sampleInput: 'Customer Ticket: "My API key is throwing rate-limit 429 errors on the production cluster."',
    sampleOutput: 'Autonomous Agent: Diagnosed cluster concurrency limit, temporarily raised burst capacity, and provided optimized retry header code sample.',
    workflow: [
      '1. Ticket Ingest via Email / Webhook / In-App Chat',
      '2. Intent Classification & RAG Knowledge Lookup',
      '3. Autonomous Solution Generation or Safe Tool Execution',
      '4. Confidence Check Threshold (>0.92 = Autonomous Reply)',
      '5. Escalation with Pre-Drafted Solution to Human Agent',
    ],
    integrations: ['Zendesk API', 'Intercom', 'Jira Service Management', 'Pinecone Vector DB', 'Slack'],
    roiMetrics: [
      { label: 'Autonomous Deflection', value: '68%' },
      { label: 'First Response Time', value: '<3s' },
      { label: 'CSAT Rating', value: '4.8 / 5.0' },
    ],
    technicalStack: ['LangChain / LangGraph', 'Pinecone / pgvector', 'Next.js API Routes', 'Zendesk SDK'],
  },
  {
    id: 'revenue-intel',
    number: '06',
    name: 'AI Revenue Intelligence Agent',
    tagline: 'Closed-loop attribution & predictive churn forecasting',
    status: 'preview',
    statusLabel: 'ARCHITECTURE READY',
    statusColor: 'bg-violet-500/15 text-violet-400 border-violet-500/30',
    icon: TrendingUp,
    iconColor: 'text-violet-400',
    route: '/lab/audit?preset=demo-saas',
    problem: 'Marketing and finance leaders make ad allocation decisions using inaccurate browser cookies, while customer success teams discover account churn only after clients cancel.',
    solution: 'Tracks customer touchpoints through server-to-server closed-loop conversions (Meta CAPI & Google OCT) and monitors account telemetry to predict account churn 60 days before contract renewal.',
    capabilities: [
      'Server-side ad network signal synchronization bypassing iOS ad blockers',
      'Predictive customer health scoring using product usage telemetry',
      'Automated proactive outreach triggers for at-risk enterprise accounts',
      'Executive revenue attribution dashboards with calculated ROI metrics',
    ],
    sampleInput: 'Account Telemetry: Acme Corp weekly active user logins decreased by 45% over 14 days.',
    sampleOutput: 'Predictive Alert: Churn Probability 78%. Scheduled executive review ticket and drafted customer success re-engagement plan.',
    workflow: [
      '1. Continuous Database & Stripe Telemetry Ingest',
      '2. Churn Risk Machine Learning Inference Model',
      '3. Offline Conversion Hashing & Meta CAPI Dispatch',
      '4. Executive Revenue Attribution Reporting',
      '5. Proactive CSM Account Intervention Trigger',
    ],
    integrations: ['Meta Conversions API', 'Google Ads OCT', 'Stripe Billing', 'Mixpanel / Segment', 'PostgreSQL'],
    roiMetrics: [
      { label: 'Ad CPA Reduction', value: '-38%' },
      { label: 'Early Churn Detection', value: '60 Days' },
      { label: 'Attributed Ad Revenue Lift', value: '+24%' },
    ],
    technicalStack: ['PostgreSQL TimescaleDB', 'Meta Graph API', 'Python Inference Worker', 'Next.js App Router'],
  },
];

export default function LabHubPage() {
  const { isUnlocked, openDemoModal } = useDemoAccess();
  const [selectedProduct, setSelectedProduct] = useState<LabProduct | null>(null);
  const [isConsultationModalOpen, setIsConsultationModalOpen] = useState(false);
  const [consultationTopic, setConsultationTopic] = useState<string>('AI Solutions Lab Project');

  const handleOpenConsultation = (topic: string) => {
    setConsultationTopic(topic);
    setIsConsultationModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0D0F12] text-[#F3F4F6] flex flex-col font-sans selection:bg-[#2563EB] selection:text-white">
      {/* Primary Navigation */}
      <Navbar onOpenConsultationModal={() => handleOpenConsultation('AI Solutions Lab Overview')} />

      <main className="flex-1 pt-28 sm:pt-32 pb-16 md:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Banner */}
          <div className="border-b border-[#232730] pb-10 sm:pb-12">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#14171D] border border-[#232730] text-xs font-mono font-medium text-[#38BDF8]">
                <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>APEX &amp; CORE LABS</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-mono font-medium text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>6 AUTONOMOUS ENGINES</span>
              </span>
              <Link
                href="/lab/admin"
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#14171D] hover:bg-[#1E232E] border border-[#232730] text-xs font-mono text-[#9CA3AF] hover:text-white transition-colors ml-auto"
              >
                <span>Admin Ops Console</span>
                <ExternalLink className="w-3 h-3 text-[#6B7280]" />
              </Link>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F3F4F6] leading-[1.12]">
              AI Solutions Lab
            </h1>

            <p className="mt-4 text-base sm:text-lg text-[#9CA3AF] max-w-3xl leading-relaxed">
              We do not present static marketing decks. Every product below is an engineered, functional
              autonomous AI system designed to eliminate operational drag, automate patient and client
              workflows, and accelerate commercial growth.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {isUnlocked ? (
                <a
                  href={`tel:${BRAND_INFO.phone}`}
                  className="inline-flex items-center gap-2.5 px-5 py-3 rounded-sm bg-[#10B981]/10 border border-[#10B981]/35 text-xs sm:text-sm font-semibold text-[#10B981] hover:bg-[#10B981]/20 hover:text-white transition-colors"
                >
                  <PhoneCall className="w-4 h-4 shrink-0" />
                  <span>Call Live 24/7 AI Receptionist Demo &amp; Book: {BRAND_INFO.phoneDisplay}</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => openDemoModal('solutions-lab-header')}
                  className="inline-flex items-center gap-2.5 px-5 py-3 rounded-sm bg-[#10B981]/10 border border-[#10B981]/35 text-xs sm:text-sm font-semibold text-[#10B981] hover:bg-[#10B981]/20 hover:text-white transition-colors cursor-pointer"
                >
                  <PhoneCall className="w-4 h-4 shrink-0" />
                  <span>Unlock Live 24/7 AI Receptionist Demo Call</span>
                </button>
              )}
            </div>

            {/* Telemetry Strip */}
            <div className="mt-8 pt-6 border-t border-[#1E232E] grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-3.5 bg-[#14171D] border border-[#232730] rounded-sm">
                <div className="text-xs text-[#9CA3AF] uppercase font-mono">Architecture</div>
                <div className="text-base font-bold text-[#F3F4F6] mt-0.5">Provider-Independent</div>
              </div>
              <div className="p-3.5 bg-[#14171D] border border-[#232730] rounded-sm">
                <div className="text-xs text-[#9CA3AF] uppercase font-mono">Telephony Latency</div>
                <div className="text-base font-bold text-emerald-400 mt-0.5">&lt;480ms Real-Time</div>
              </div>
              <div className="p-3.5 bg-[#14171D] border border-[#232730] rounded-sm">
                <div className="text-xs text-[#9CA3AF] uppercase font-mono">Security Protocol</div>
                <div className="text-base font-bold text-[#38BDF8] mt-0.5">SSRF Guard + HSTS</div>
              </div>
              <div className="p-3.5 bg-[#14171D] border border-[#232730] rounded-sm">
                <div className="text-xs text-[#9CA3AF] uppercase font-mono">Client Code IP</div>
                <div className="text-base font-bold text-[#F3F4F6] mt-0.5">100% Handover</div>
              </div>
            </div>
          </div>

          {/* Featured Production Flagship Banner: AI Business Audit Agent */}
          <div className="mt-10 p-6 sm:p-8 bg-gradient-to-r from-[#14171D] via-[#101318] to-[#14171D] border-2 border-emerald-500/30 rounded-lg relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-mono font-bold mb-3">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>FLAGSHIP LIVE PRODUCT (PHASE 3 MVP)</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">
                  Apex Intelligence — AI Business Audit Agent
                </h2>
                <p className="mt-2 text-sm text-[#D1D5DB] leading-relaxed">
                  Enter any public business URL to execute an automated, SSRF-safe crawl inspecting mobile responsiveness,
                  appointment booking barriers, SEO posture, and speed-to-lead gaps with an evidence-grounded ROI roadmap.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-mono text-[#9CA3AF]">
                  <span className="text-emerald-400">✓ Real Live Domain Scanning</span>
                  <span>•</span>
                  <span>✓ 4 Industry Demo Presets</span>
                  <span>•</span>
                  <span>✓ Zero Hardcoded Claims</span>
                </div>
              </div>

              <div className="shrink-0 flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
                <Link
                  href="/lab/audit"
                  className="btn-institutional-primary text-xs px-5 py-3 font-bold flex items-center justify-center gap-2 shadow-lg"
                >
                  <span>Launch Live Audit Scanner</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/lab/audit?preset=demo-dental"
                  className="btn-institutional-secondary text-xs px-4 py-3 flex items-center justify-center gap-2"
                >
                  <span>Explore Sample Dossier</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#9CA3AF]" />
                </Link>
              </div>
            </div>
          </div>

          {/* Six Core Lab Engines Grid */}
          <div className="mt-12">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#F3F4F6]">
                  The Six Autonomous Lab Engines
                </h3>
                <p className="text-xs sm:text-sm text-[#9CA3AF] mt-1">
                  Click any product to inspect its technical architecture, workflow stages, and sample inputs/outputs.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {LAB_PRODUCTS.map((prod) => {
                const Icon = prod.icon;
                const isLive = prod.status === 'live';

                return (
                  <div
                    key={prod.id}
                    className="bg-[#14171D] border border-[#232730] hover:border-[#384152] rounded-sm p-6 flex flex-col justify-between transition-all duration-200 group relative"
                  >
                    <div>
                      {/* Top Header */}
                      <div className="flex items-center justify-between pb-4 border-b border-[#232730]">
                        <div className="flex items-center gap-2.5">
                          <div className={`p-2 rounded bg-[#101318] border border-[#232730] ${prod.iconColor}`}>
                            <Icon className="w-4 h-4" />
                          </div>
                          <span className="font-mono text-xs font-bold text-[#6B7280]">
                            ENGINE {prod.number}
                          </span>
                        </div>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-semibold border ${prod.statusColor}`}>
                          {prod.statusLabel}
                        </span>
                      </div>

                      {/* Title & Tagline */}
                      <h4 className="text-lg font-bold text-[#F3F4F6] mt-4 group-hover:text-[#38BDF8] transition-colors">
                        {prod.name}
                      </h4>
                      <p className="text-xs text-[#9CA3AF] mt-1 line-clamp-1 font-mono">
                        {prod.tagline}
                      </p>

                      {/* Business Problem */}
                      <div className="mt-4 p-3 bg-[#101318] border border-[#232730] rounded">
                        <div className="text-[10px] uppercase font-mono font-bold text-[#EF4444] mb-1">
                          Operational Bottleneck Solved
                        </div>
                        <p className="text-xs text-[#D1D5DB] leading-relaxed line-clamp-3">
                          {prod.problem}
                        </p>
                      </div>

                      {/* Capabilities Highlights */}
                      <div className="mt-4 space-y-1.5">
                        {prod.capabilities.slice(0, 3).map((cap, i) => (
                          <div key={i} className="flex items-start gap-2 text-xs text-[#9CA3AF]">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                            <span className="line-clamp-1">{cap}</span>
                          </div>
                        ))}
                      </div>

                      {/* ROI Metrics Grid */}
                      <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-[#1E232E] text-center">
                        {prod.roiMetrics.map((metric, i) => (
                          <div key={i} className="p-1.5 bg-[#101318] border border-[#232730] rounded">
                            <div className="text-xs font-bold text-white">{metric.value}</div>
                            <div className="text-[9px] text-[#9CA3AF] truncate mt-0.5">{metric.label}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Bottom Actions */}
                    <div className="mt-6 pt-4 border-t border-[#1E232E] flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(prod)}
                        className="text-xs text-[#9CA3AF] hover:text-white font-medium flex items-center gap-1 transition-colors"
                      >
                        <span>Inspect Architecture</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>

                      {isLive ? (
                        <Link
                          href={prod.route}
                          className="btn-institutional-primary text-xs px-3.5 py-1.5 font-bold flex items-center gap-1.5"
                        >
                          <span>Launch Live</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      ) : prod.id === 'voice-receptionist' ? (
                        isUnlocked ? (
                          <a
                            href={`tel:${BRAND_INFO.phone}`}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[2px] bg-[#10B981]/15 border border-[#10B981]/40 text-xs font-mono font-bold text-[#10B981] hover:bg-[#10B981]/25 hover:text-white transition-colors"
                          >
                            <PhoneCall className="w-3.5 h-3.5" />
                            <span>Dial Demo</span>
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => openDemoModal('lab-engine-voice-card')}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[2px] bg-[#10B981]/15 border border-[#10B981]/40 text-xs font-mono font-bold text-[#10B981] hover:bg-[#10B981]/25 hover:text-white transition-colors cursor-pointer"
                          >
                            <PhoneCall className="w-3.5 h-3.5" />
                            <span>Call Live Demo</span>
                          </button>
                        )
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleOpenConsultation(`Custom Implementation: ${prod.name}`)}
                          className="px-3 py-1.5 rounded-[2px] bg-[#141820] hover:bg-[#1E232E] text-zinc-300 hover:text-white border border-[#232730] text-xs font-mono font-medium transition-colors"
                        >
                          Request Pilot →
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </main>

      {/* Technical Architecture Modal / Drawer */}
      {selectedProduct && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="bg-[#14171D] border border-[#232730] rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between pb-4 border-b border-[#232730]">
              <div>
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold border ${selectedProduct.statusColor}`}>
                    ENGINE {selectedProduct.number} • {selectedProduct.statusLabel}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mt-1.5">
                  {selectedProduct.name}
                </h3>
                <p className="text-xs sm:text-sm text-[#9CA3AF] font-mono mt-0.5">
                  {selectedProduct.tagline}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                className="p-1.5 rounded bg-[#101318] hover:bg-[#1E232E] text-zinc-400 hover:text-white border border-[#232730] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-6 mt-6">
              {/* Problem & Solution */}
              <div>
                <h4 className="text-xs font-mono uppercase font-bold text-[#38BDF8] tracking-wider mb-2">
                  Operational Problem &amp; Architecture
                </h4>
                <div className="p-4 bg-[#101318] border border-[#232730] rounded text-xs text-[#D1D5DB] leading-relaxed">
                  <p className="font-semibold text-white mb-1">Problem:</p>
                  <p className="mb-3 text-[#9CA3AF]">{selectedProduct.problem}</p>
                  <p className="font-semibold text-white mb-1">Engineered Solution:</p>
                  <p className="text-[#34D399]">{selectedProduct.solution}</p>
                </div>
              </div>

              {/* Workflow Pipeline */}
              <div>
                <h4 className="text-xs font-mono uppercase font-bold text-[#A78BFA] tracking-wider mb-2">
                  Autonomous Execution Pipeline
                </h4>
                <div className="space-y-2">
                  {selectedProduct.workflow.map((step, idx) => (
                    <div key={idx} className="p-2.5 bg-[#101318] border border-[#232730] rounded flex items-center gap-3 text-xs font-mono text-[#D1D5DB]">
                      <span className="w-5 h-5 rounded-full bg-[#1E232E] flex items-center justify-center text-[10px] text-[#9CA3AF] shrink-0">
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sample Input / Output */}
              <div>
                <h4 className="text-xs font-mono uppercase font-bold text-[#F59E0B] tracking-wider mb-2">
                  Verified Input &amp; Output Schema
                </h4>
                <div className="space-y-2 text-xs font-mono">
                  <div className="p-3 bg-[#0A0D12] border border-[#232730] rounded text-[#9CA3AF]">
                    <span className="text-[#F59E0B] font-bold block mb-1">Sample Input:</span>
                    {selectedProduct.sampleInput}
                  </div>
                  <div className="p-3 bg-[#0A0D12] border border-[#232730] rounded text-emerald-300">
                    <span className="text-emerald-400 font-bold block mb-1">Sample AI Output:</span>
                    {selectedProduct.sampleOutput}
                  </div>
                </div>
              </div>

              {/* Supported Integrations & Tech Stack */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <h4 className="text-xs font-mono uppercase font-bold text-[#6B7280] tracking-wider mb-2">
                    Supported Integrations
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProduct.integrations.map((item, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded bg-[#101318] border border-[#232730] text-[11px] font-mono text-[#D1D5DB]">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-mono uppercase font-bold text-[#6B7280] tracking-wider mb-2">
                    Underlying Tech Stack
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProduct.technicalStack.map((item, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded bg-[#101318] border border-[#232730] text-[11px] font-mono text-[#38BDF8]">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer Actions */}
            <div className="mt-8 pt-4 border-t border-[#232730] flex flex-col sm:flex-row items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                className="w-full sm:w-auto px-4 py-2 rounded text-xs text-[#9CA3AF] hover:text-white transition-colors"
              >
                Close Blueprint
              </button>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => {
                    const prodName = selectedProduct.name;
                    setSelectedProduct(null);
                    handleOpenConsultation(`Custom Implementation: ${prodName}`);
                  }}
                  className="w-full sm:w-auto btn-institutional-secondary text-xs px-4 py-2 font-semibold"
                >
                  Request Custom Scope
                </button>

                {selectedProduct.status === 'live' ? (
                  <Link
                    href={selectedProduct.route}
                    className="w-full sm:w-auto btn-institutional-primary text-xs px-4 py-2 font-bold flex items-center justify-center gap-1.5"
                  >
                    <span>Launch Product Now</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                ) : selectedProduct.id === 'voice-receptionist' ? (
                  isUnlocked ? (
                    <a
                      href={`tel:${BRAND_INFO.phone}`}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-sm bg-[#10B981]/15 border border-[#10B981]/40 text-xs font-bold text-[#10B981] hover:bg-[#10B981]/25 hover:text-white transition-colors"
                    >
                      <PhoneCall className="w-3.5 h-3.5" />
                      <span>Call Live Demo: {BRAND_INFO.phoneDisplay}</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedProduct(null);
                        openDemoModal('lab-engine-voice-modal');
                      }}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-sm bg-[#10B981]/15 border border-[#10B981]/40 text-xs font-bold text-[#10B981] hover:bg-[#10B981]/25 hover:text-white transition-colors cursor-pointer"
                    >
                      <PhoneCall className="w-3.5 h-3.5" />
                      <span>Unlock Live AI Demo Call</span>
                    </button>
                  )
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      const prodName = selectedProduct.name;
                      setSelectedProduct(null);
                      handleOpenConsultation(`Early Pilot Access: ${prodName}`);
                    }}
                    className="w-full sm:w-auto btn-institutional-primary text-xs px-4 py-2 font-bold"
                  >
                    Enroll in Private Pilot
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Footer */}
      <Footer onOpenConsultationModal={() => handleOpenConsultation('AI Solutions Lab Consultation')} />

      {/* Consultation Scheduling Modal */}
      <OperationalAuditModal
        isOpen={isConsultationModalOpen}
        onClose={() => setIsConsultationModalOpen(false)}
        defaultTopic={consultationTopic}
      />
    </div>
  );
}
