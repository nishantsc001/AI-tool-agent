'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/apex/Navbar';
import Footer from '@/components/apex/Footer';
import OperationalAuditModal from '@/components/apex/OperationalAuditModal';
import { ArrowRight, PhoneCall, Cpu, Database, Code2, CheckCircle2, ChevronRight } from 'lucide-react';

export default function ServicesPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<string | undefined>(undefined);

  const handleOpenModal = (topic?: string) => {
    setSelectedTopic(topic);
    setIsModalOpen(true);
  };

  const serviceCategories = [
    {
      id: 'ai-voice-agents',
      title: 'AI Voice Agents',
      subtitle: 'Intelligent Telephony & 24/7 Voice Receptionists',
      description: 'Conversational voice agents answering inbound calls, scheduling appointments, qualifying leads, and transferring emergencies in under 500ms.',
      items: [
        'AI receptionist with human conversational cadence',
        'Inbound call handling & symptom/inquiry triage',
        'Direct appointment scheduling (Google, Outlook, Dentrix)',
        'Speed-to-lead qualification calls (<45 seconds)',
        'Customer support FAQ answering 24/7/365',
        'Bidirectional CRM & calendar synchronization',
        'After-hours & weekend communication capture'
      ],
      href: '/services/ai-voice-agents',
      cta: 'Explore AI Voice Solutions',
      icon: <PhoneCall className="w-6 h-6 text-emerald-400" />,
      accentColor: 'border-emerald-500/20 bg-emerald-500/5 text-emerald-400'
    },
    {
      id: 'business-automation',
      title: 'AI Business Automation',
      subtitle: 'Autonomous Workflow & Task Execution Engines',
      description: 'Streamline repetitive administrative processes, parse complex documents, and trigger multi-step business actions autonomously.',
      items: [
        'End-to-end workflow automation & event triggers',
        'Business process automation (BPA) with human-in-the-loop',
        'AI-powered task execution & intelligent agent routing',
        'Automated document & invoice processing (PDF, Scan, CSV)',
        'Speed-to-lead WhatsApp, SMS & email auto-dispatch',
        'Automated client onboarding & contract generation',
        'Slack & Teams exception alerting and monitoring'
      ],
      href: '/services/business-automation',
      cta: 'Explore Automation Solutions',
      icon: <Cpu className="w-6 h-6 text-sky-400" />,
      accentColor: 'border-sky-500/20 bg-sky-500/5 text-sky-400'
    },
    {
      id: 'crm-integrations',
      title: 'CRM & System Integrations',
      subtitle: 'Data Pipelines & Unified Enterprise Architecture',
      description: 'Connect fragmented business applications into a real-time synchronized data ecosystem with zero data loss or duplicate records.',
      items: [
        'Enterprise CRM implementation (HubSpot, Salesforce, Zoho)',
        'Bespoke CRM customization, custom fields & pipeline stages',
        'REST, GraphQL & Webhook API integrations',
        'Bidirectional workflow synchronization between databases',
        'Third-party application & payment integrations (Stripe, ERP)',
        'Server-side Meta CAPI & Google Ads conversion tracking',
        'Automated lead enrichment and deal scoring'
      ],
      href: '/services/crm-integrations',
      cta: 'Explore Integration Solutions',
      icon: <Database className="w-6 h-6 text-indigo-400" />,
      accentColor: 'border-indigo-500/20 bg-indigo-500/5 text-indigo-400'
    },
    {
      id: 'custom-software-development',
      title: 'Custom Software Development',
      subtitle: 'Modern Web Platforms, Portals & Bespoke Systems',
      description: 'Engineer high-performance web applications, client portals, and bespoke management systems with 100% root code ownership.',
      items: [
        'Modern web application development (Next.js, TypeScript)',
        'Custom executive dashboards & real-time analytics',
        'Internal business management systems & ERP workflows',
        'Scalable backend development & microservice architecture',
        'High-availability database architecture (Postgres, Redis)',
        'Custom API development & third-party developer extranets',
        'Complete root code transfer with zero vendor lock-in'
      ],
      href: '/services/custom-software-development',
      cta: 'Discuss Your Project',
      icon: <Code2 className="w-6 h-6 text-amber-400" />,
      accentColor: 'border-amber-500/20 bg-amber-500/5 text-amber-400'
    }
  ];

  return (
    <div className="min-h-screen bg-[#090D16] text-[#F3F4F6] flex flex-col font-sans selection:bg-sky-500 selection:text-white">
      <Navbar onOpenConsultationModal={() => handleOpenModal('Services Overview Consultation')} />

      <main className="flex-1 pt-32 pb-24">
        {/* Page Hero */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-sky-400 mb-4">
              <span>Enterprise Software &amp; AI Capabilities</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
              Technology Solutions That Move Your Business Forward.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
              We design, build, and deploy intelligent business systems that eliminate operational friction,
              automate repetitive human tasks, and deliver lasting competitive advantage.
            </p>
          </div>
        </div>

        {/* 4 Main Services Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {serviceCategories.map((service, index) => (
            <div
              key={service.id}
              className="p-8 sm:p-10 rounded-2xl bg-[#0E131F] border border-white/10 hover:border-white/20 transition-all shadow-xl"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Header & Overview (5 cols) */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-xl bg-white/5 border border-white/10 shrink-0">
                      {service.icon}
                    </div>
                    <span className="text-xs font-mono text-slate-500 uppercase tracking-wider">
                      Category 0{index + 1}
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-bold text-white">
                    {service.title}
                  </h2>
                  <div className="text-xs font-mono text-sky-400">
                    {service.subtitle}
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed font-normal">
                    {service.description}
                  </p>

                  <div className="pt-4">
                    <Link
                      href={service.href}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-white font-semibold text-xs transition-all shadow-md shadow-sky-500/20 group"
                    >
                      <span>{service.cta}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>

                {/* Right Capabilities Checklist (7 cols) */}
                <div className="lg:col-span-7 bg-white/[0.02] border border-white/5 rounded-xl p-6">
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-4 font-semibold">
                    Core Solutions &amp; Scope of Work:
                  </div>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300">
                    {service.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-slate-400">
                    <span>100% Code Transfer</span>
                    <Link
                      href={service.href}
                      className="text-sky-400 hover:underline font-semibold flex items-center gap-1"
                    >
                      <span>Detailed Specifications</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Banner */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
          <div className="p-8 sm:p-12 rounded-2xl bg-gradient-to-r from-sky-950/40 via-[#0E131F] to-[#0E131F] border border-sky-500/30 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Have a unique operational challenge or custom tech stack?
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                Schedule a direct architecture consultation with our senior systems team. We evaluate requirements,
                outline trade-offs, and deliver a clear technical proposal.
              </p>
            </div>

            <button
              type="button"
              onClick={() => handleOpenModal('Custom Systems Architecture Call')}
              className="px-6 py-3 rounded-lg bg-sky-500 hover:bg-sky-400 text-white font-semibold text-xs transition-all shadow-lg shadow-sky-500/20 shrink-0 cursor-pointer"
            >
              Book Architecture Consultation
            </button>
          </div>
        </div>
      </main>

      <Footer onOpenConsultationModal={() => handleOpenModal()} />

      <OperationalAuditModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialTopic={selectedTopic}
      />
    </div>
  );
}
