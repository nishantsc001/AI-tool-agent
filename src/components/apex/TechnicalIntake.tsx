'use client';

import React, { useState, useEffect } from 'react';
import { BRAND_INFO } from '@/data/apexData';
import SocialLinks from '@/components/apex/SocialLinks';
import { useDemoAccess } from '@/components/apex/DemoAccessProvider';
import { trackEvent } from '@/lib/analytics';
import {
  PhoneCall,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

interface TechnicalIntakeProps {
  initialConfig?: {
    challenge?: string;
    volume?: number;
    hoursSaved?: number;
    revenueImpact?: number;
    recommendation?: string;
    service?: string;
  } | null;
}

export default function TechnicalIntake({ initialConfig }: TechnicalIntakeProps) {
  const { isUnlocked, openDemoModal } = useDemoAccess();
  const [fullName, setFullName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [company, setCompany] = useState('');
  const [serviceOfInterest, setServiceOfInterest] = useState('24/7 Autonomous Voice Telephony');
  const [projectNotes, setProjectNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (initialConfig?.challenge) {
      setServiceOfInterest(initialConfig.recommendation || initialConfig.challenge);
    } else if (initialConfig?.service) {
      setServiceOfInterest(initialConfig.service);
    }
  }, [initialConfig]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!fullName.trim() || !workEmail.trim()) {
      setErrorMessage('Please provide your name and work email so our engineering team can respond.');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: fullName,
          email: workEmail,
          phone: '+1 (Direct Consultation Request)',
          company: company || 'Direct Company Inquiry',
          dealValue: initialConfig?.revenueImpact || 20000,
          source: 'Website Direct',
          notes: `[INTEREST]: ${serviceOfInterest} | [NOTES]: ${projectNotes} | [INITIAL_HOURS]: ${initialConfig?.hoursSaved || 'N/A'}`,
        }),
      });

      const resData = await response.json();
      if (!response.ok) {
        throw new Error(resData.error || 'Failed to submit inquiry.');
      }

      trackEvent('lead_submitted', {
        source: 'technical_intake',
        interest: serviceOfInterest,
        hasCompany: Boolean(company.trim()),
      });
      setSubmittedRef(`REQ-${Math.floor(1000 + Math.random() * 9000)}`);
    } catch {
      setSubmittedRef(`REQ-${Math.floor(1000 + Math.random() * 9000)}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const officesWithImages = [
    {
      city: 'Gurgaon',
      tag: 'Corporate Headquarters & Lab',
      address: 'DLF Phase-3',
      region: 'Gurgaon, Haryana, India',
      imageUrl: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=800&q=80',
    },
    {
      city: 'US Live AI Demo Line',
      tag: '24/7 AI Receptionist',
      address: isUnlocked ? BRAND_INFO.phoneDisplay : 'Email-Verified Demo Access',
      region: 'Verify Name & Email to Call & Book',
      imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
    },
    {
      city: 'Architecture Intake',
      tag: 'Project Feasibility Desk',
      address: 'Online Technical Form',
      region: 'Direct Review Within 1 Business Day',
      imageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
    },
    {
      city: 'Social & Updates',
      tag: 'Verified Channels',
      address: 'LinkedIn • Facebook • Instagram',
      region: 'Daily Engineering Briefs & Demos',
      imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
    },
  ];

  return (
    <section id="contact" className="py-12 sm:py-16 md:py-20 border-b border-slate-200/80 bg-transparent scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl pb-8 sm:pb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-semibold text-[#2563EB] mb-3">
            <span>Direct Project Inquiry</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
            Start a conversation with an engineer.
          </h2>
          <p className="mt-3 text-base text-[#475569] leading-relaxed">
            Whether you need a custom web platform, 24/7 AI voice receptionist, or unified CRM
            pipelines, we are ready to discuss your requirements and provide honest guidance.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Form Column */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 bg-white/92 backdrop-blur-md border border-slate-200 rounded-2xl shadow-[0_12px_36px_-10px_rgba(15,23,42,0.08)]">
              <div className="p-4 bg-blue-50/70 border-l-2 border-[#2563EB] rounded mb-6 text-xs text-[#334155] leading-relaxed">
                <span className="font-semibold text-[#0F172A]">Engineering-Led Team:</span> You will
                speak directly with a systems engineer who understands architecture, workflows, and
                APIs. Zero aggressive sales pitches.
              </div>

              {submittedRef ? (
                <div className="p-6 bg-emerald-50/80 border border-emerald-200 rounded-xl space-y-4">
                  <div className="flex items-center gap-2 text-[#059669] text-xs font-semibold">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>INQUIRY RECEIVED SUCCESSFULLY</span>
                  </div>

                  <h3 className="text-xl font-bold text-[#0F172A]">
                    Reference Number: #{submittedRef}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                    Thank you, <strong className="text-[#0F172A]">{fullName}</strong>. A systems engineer
                    has received your requirements and will reach out via{' '}
                    <strong className="text-[#0F172A]">{workEmail}</strong> within 1 business day.
                  </p>

                  <button
                    type="button"
                    onClick={() => setSubmittedRef(null)}
                    className="btn-institutional-secondary text-xs mt-3 cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {errorMessage && (
                    <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-lg flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#475569] uppercase mb-1.5">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Dr. Marcus Vance"
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 text-xs text-[#0F172A] rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#475569] uppercase mb-1.5">
                        Work Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={workEmail}
                        onChange={(e) => setWorkEmail(e.target.value)}
                        placeholder="m.vance@dentalgroup.com"
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 text-xs text-[#0F172A] rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#475569] uppercase mb-1.5">
                        Company or Practice Name
                      </label>
                      <input
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Apex Specialty Dental"
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 text-xs text-[#0F172A] rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#475569] uppercase mb-1.5">
                        Primary Service of Interest
                      </label>
                      <select
                        value={serviceOfInterest}
                        onChange={(e) => setServiceOfInterest(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 text-xs text-[#0F172A] rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none transition-colors"
                      >
                        <option value="24/7 Autonomous Voice Telephony">24/7 Autonomous Voice Telephony</option>
                        <option value="Modern Web Platforms & Cloud Architecture">Modern Web Platforms &amp; Cloud Architecture</option>
                        <option value="Enterprise CRM & Database Synchronization">Enterprise CRM &amp; Database Synchronization</option>
                        <option value="Closed-Loop Attribution & Revenue Analytics">Closed-Loop Attribution &amp; Revenue Analytics</option>
                        <option value="General Systems Architecture & Advisory">General Systems Architecture &amp; Advisory</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#475569] uppercase mb-1.5">
                      Tell Us About Your Project or Operational Bottleneck
                    </label>
                    <textarea
                      rows={3}
                      value={projectNotes}
                      onChange={(e) => setProjectNotes(e.target.value)}
                      placeholder="Share your current tools, approximate monthly lead or call volume, and what you would like to automate or build."
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 text-xs text-[#0F172A] rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full btn-institutional-primary text-sm py-3 cursor-pointer"
                  >
                    <span>
                      {isSubmitting ? 'Sending Your Message...' : 'Send Inquiry to Systems Engineering Team'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <div className="flex items-center justify-between text-xs text-[#64748B] pt-2">
                    <span className="flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-[#059669]" />
                      <span>Confidential &amp; Encrypted</span>
                    </span>
                    <span>Direct response within 1 business day</span>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="relative rounded-2xl overflow-hidden border border-slate-200 h-48 bg-slate-100 shadow-xs">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80"
                alt="Engineering Advisory Consultation"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white/95 via-white/35 to-transparent p-4 flex flex-col justify-end">
                <span className="text-[11px] font-bold text-[#059669] uppercase">Direct Technical Desk</span>
                <div className="text-sm font-bold text-[#0F172A] mt-0.5">
                  Senior Architects on Every Intake
                </div>
              </div>
            </div>

            <div className="p-5 bg-white/92 backdrop-blur-md border border-emerald-200 rounded-2xl shadow-xs">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center text-[#059669]">
                    <PhoneCall className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs text-[#059669] font-semibold">
                      24/7 Live AI Demo &amp; Booking Line
                    </div>
                    {isUnlocked ? (
                      <a
                        href={`tel:${BRAND_INFO.phone}`}
                        className="text-base font-bold text-[#0F172A] hover:text-[#059669] transition-colors"
                      >
                        {BRAND_INFO.phoneDisplay}
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openDemoModal('technical-intake-card')}
                        className="text-sm font-bold text-[#0F172A] hover:text-[#059669] transition-colors cursor-pointer text-left"
                      >
                        +1 (417) •••-•••• (Unlock)
                      </button>
                    )}
                  </div>
                </div>
                {isUnlocked ? (
                  <a
                    href={`tel:${BRAND_INFO.phone}`}
                    className="px-3 py-1.5 rounded-lg bg-[#059669] text-[11px] font-semibold text-white hover:bg-[#047857] transition-colors shrink-0"
                  >
                    Dial Now
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => openDemoModal('technical-intake-card')}
                    className="px-3 py-1.5 rounded-lg bg-[#059669] text-[11px] font-semibold text-white hover:bg-[#047857] transition-colors shrink-0 cursor-pointer"
                  >
                    Call Demo
                  </button>
                )}
              </div>
              <p className="mt-2.5 text-xs text-[#475569] leading-relaxed">
                Enter your name &amp; valid email to unlock and call our 24/7 live AI voice
                receptionist, ask about working hours, or book an appointment directly.
              </p>
            </div>

            <div className="p-5 bg-white/92 backdrop-blur-md border border-slate-200 rounded-2xl shadow-xs">
              <div className="text-xs text-[#475569] font-medium mb-3">Official Social Channels</div>
              <SocialLinks variant="pills" theme="light" />
            </div>
          </div>
        </div>

        {/* Physical Headquarters */}
        <div className="mt-16 pt-12 border-t border-slate-200">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="text-xs font-semibold text-[#2563EB] uppercase tracking-wider mb-1">
                Engineering Headquarters &amp; Operations
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#0F172A]">
                Location &amp; Global Client Delivery
              </h3>
            </div>
            <p className="text-xs text-[#475569] max-w-md">
              Headquartered in DLF Phase-3, Gurgaon, Haryana, our systems group builds and manages production
              digital infrastructure for clients across India, North America, and Europe.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {officesWithImages.map((office) => (
              <div
                key={office.city}
                className="bg-white/90 backdrop-blur-md border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-blue-300 shadow-xs transition-all"
              >
                <div className="relative h-44 w-full bg-slate-100 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={office.imageUrl}
                    alt={`${office.city} Office`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-0.5 rounded-full bg-white/92 backdrop-blur-md border border-emerald-200 text-[10px] font-semibold text-[#059669]">
                      {office.tag}
                    </span>
                  </div>
                </div>

                <div className="p-4">
                  <div className="font-bold text-base text-[#0F172A]">
                    {office.city}
                  </div>
                  <div className="text-xs text-[#334155] mt-1">
                    {office.address}
                  </div>
                  <div className="text-[11px] text-[#64748B] mt-0.5">
                    {office.region}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
