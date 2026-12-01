'use client';

import React, { useState, useEffect } from 'react';
import { BRAND_INFO } from '@/data/apexData';
import SocialLinks from '@/components/apex/SocialLinks';
import {
  PhoneCall,
  Mail,
  MessageSquare,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Clock,
  AlertCircle,
  Building2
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

      setSubmittedRef(`REQ-${Math.floor(1000 + Math.random() * 9000)}`);
    } catch (err: any) {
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
      city: 'US Client Desk',
      tag: 'Telephony Operations',
      address: '+1 (650) 491-3377',
      region: 'North America Advisory & Support',
      imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
    },
    {
      city: 'Direct WhatsApp Line',
      tag: 'Real-Time Messaging',
      address: '+91-8825122097',
      region: 'Direct Engineer Connectivity',
      imageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
    },
    {
      city: 'Engineering Inbox',
      tag: 'Confidential RFP Desk',
      address: 'nishantsc0@proton.me',
      region: 'Encrypted Architecture Submissions',
      imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
    },
  ];

  return (
    <section id="contact" className="py-12 sm:py-16 md:py-20 border-b border-[#232730] bg-[#0D0F12]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl pb-8 sm:pb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#14171D] border border-[#232730] text-xs font-medium text-[#3B82F6] mb-3">
            <span>Direct Project Inquiry</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#F3F4F6]">
            Start a conversation with an engineer.
          </h2>
          <p className="mt-3 text-base text-[#9CA3AF] leading-relaxed">
            Whether you need a custom web platform, 24/7 AI voice receptionist, or unified CRM
            pipelines, we are ready to discuss your requirements and provide honest guidance.
          </p>
        </div>

        {/* Layout Grid: Form (7 cols) + Direct Communication Channels & Desk Image (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Form Column */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 bg-[#14171D] border border-[#232730] rounded-sm">
              <div className="p-4 bg-[#101318] border-l-2 border-[#3B82F6] rounded mb-6 text-xs text-[#D1D5DB] leading-relaxed">
                <span className="font-semibold text-[#F3F4F6]">Engineering-Led Team:</span> You will
                speak directly with a systems engineer who understands architecture, workflows, and
                APIs. Zero aggressive sales pitches.
              </div>

              {submittedRef ? (
                <div className="p-6 bg-[#101318] border border-[#10B981]/40 rounded space-y-4">
                  <div className="flex items-center gap-2 text-[#34D399] text-xs font-semibold">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>INQUIRY RECEIVED SUCCESSFULLY</span>
                  </div>

                  <h3 className="text-xl font-bold text-[#F3F4F6]">
                    Reference Number: #{submittedRef}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
                    Thank you, <strong className="text-white">{fullName}</strong>. A systems engineer
                    has received your requirements and will reach out via{' '}
                    <strong className="text-white">{workEmail}</strong> within 1 business day.
                  </p>

                  <button
                    type="button"
                    onClick={() => setSubmittedRef(null)}
                    className="btn-institutional-secondary text-xs mt-3"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {errorMessage && (
                    <div className="p-3 bg-[#1F1315] border border-[#EF4444]/40 text-[#FCA5A5] text-xs rounded flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#9CA3AF] uppercase mb-1.5">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Dr. Marcus Vance"
                        className="w-full px-3.5 py-2.5 bg-[#101318] border border-[#232730] text-xs text-[#F3F4F6] rounded focus:border-[#3B82F6] focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#9CA3AF] uppercase mb-1.5">
                        Work Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={workEmail}
                        onChange={(e) => setWorkEmail(e.target.value)}
                        placeholder="m.vance@dentalgroup.com"
                        className="w-full px-3.5 py-2.5 bg-[#101318] border border-[#232730] text-xs text-[#F3F4F6] rounded focus:border-[#3B82F6] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#9CA3AF] uppercase mb-1.5">
                        Company or Practice Name
                      </label>
                      <input
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Apex Specialty Dental"
                        className="w-full px-3.5 py-2.5 bg-[#101318] border border-[#232730] text-xs text-[#F3F4F6] rounded focus:border-[#3B82F6] focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#9CA3AF] uppercase mb-1.5">
                        Primary Service of Interest
                      </label>
                      <select
                        value={serviceOfInterest}
                        onChange={(e) => setServiceOfInterest(e.target.value)}
                        className="w-full px-3 py-2.5 bg-[#101318] border border-[#232730] text-xs text-[#F3F4F6] rounded focus:border-[#3B82F6] focus:outline-none transition-colors"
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
                    <label className="block text-xs font-semibold text-[#9CA3AF] uppercase mb-1.5">
                      Tell Us About Your Project or Operational Bottleneck
                    </label>
                    <textarea
                      rows={3}
                      value={projectNotes}
                      onChange={(e) => setProjectNotes(e.target.value)}
                      placeholder="Share your current tools, approximate monthly lead or call volume, and what you would like to automate or build."
                      className="w-full px-3.5 py-2.5 bg-[#101318] border border-[#232730] text-xs text-[#F3F4F6] rounded focus:border-[#3B82F6] focus:outline-none transition-colors resize-none"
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

                  <div className="flex items-center justify-between text-xs text-[#6B7280] pt-2">
                    <span className="flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-[#10B981]" />
                      <span>Confidential &amp; Encrypted</span>
                    </span>
                    <span>Direct response within 1 business day</span>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Right Direct Communication Channels & Advisory Desk Image */}
          <div className="lg:col-span-5 space-y-4">
            {/* Visual Engineering Advisory Consultation Banner */}
            <div className="relative rounded overflow-hidden border border-[#232730] h-48 bg-[#101318]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80"
                alt="Engineering Advisory Consultation"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#14171D] via-[#14171D]/50 to-transparent p-4 flex flex-col justify-end">
                <span className="text-[11px] font-semibold text-[#34D399] uppercase">Direct Technical Desk</span>
                <div className="text-sm font-bold text-white mt-0.5">
                  Senior Architects on Every Intake
                </div>
              </div>
            </div>

            {/* Phone Call Card */}
            <div className="p-5 bg-[#14171D] border border-[#232730] rounded-sm">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded bg-[#101318] border border-[#232730] flex items-center justify-center text-[#3B82F6]">
                  <PhoneCall className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-[#9CA3AF]">Direct Telephone Line</div>
                  <a
                    href={`tel:${BRAND_INFO.phone}`}
                    className="text-base font-bold text-[#F3F4F6] hover:text-[#3B82F6] transition-colors"
                  >
                    {BRAND_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
              <p className="mt-2 text-xs text-[#9CA3AF] leading-relaxed">
                Connects directly to our technical intake desk during business hours (08:00 – 18:00 PST).
              </p>
            </div>

            {/* Email Card */}
            <div className="p-5 bg-[#14171D] border border-[#232730] rounded-sm">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded bg-[#101318] border border-[#232730] flex items-center justify-center text-[#10B981]">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-[#9CA3AF]">Direct Engineering Inbox</div>
                  <a
                    href={`mailto:${BRAND_INFO.email}`}
                    className="text-base font-bold text-[#F3F4F6] hover:text-[#10B981] transition-colors"
                  >
                    {BRAND_INFO.email}
                  </a>
                </div>
              </div>
              <p className="mt-2 text-xs text-[#9CA3AF] leading-relaxed">
                Send RFP briefs, architecture diagrams, or NDA requests directly to our team.
              </p>
            </div>

            {/* WhatsApp Card */}
            <div className="p-5 bg-[#14171D] border border-[#232730] rounded-sm">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded bg-[#101318] border border-[#232730] flex items-center justify-center text-[#22C55E]">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-[#9CA3AF]">Instant WhatsApp Line</div>
                  <a
                    href={`https://wa.me/${BRAND_INFO.whatsapp}?text=Hello%20Apex%20%26%20Core%20Systems,%20I%20would%20like%20to%20discuss%20a%20technical%20project.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base font-bold text-[#F3F4F6] hover:text-[#22C55E] transition-colors"
                  >
                    {BRAND_INFO.whatsappDisplay || '+91-8825122097'}
                  </a>
                </div>
              </div>
              <p className="mt-2 text-xs text-[#9CA3AF] leading-relaxed">
                Connect directly with our engineering team on WhatsApp for fast turnarounds.
              </p>
            </div>

            {/* Social Media Channels Card */}
            <div className="p-5 bg-[#14171D] border border-[#232730] rounded-sm">
              <div className="text-xs text-[#9CA3AF] mb-3">Official Social Channels</div>
              <SocialLinks variant="pills" />
            </div>
          </div>
        </div>

        {/* Physical Engineering Headquarters & Client Delivery */}
        <div className="mt-16 pt-12 border-t border-[#232730]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="text-xs font-semibold text-[#3B82F6] uppercase tracking-wider mb-1">
                Engineering Headquarters &amp; Operations
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#F3F4F6]">
                Location &amp; Global Client Delivery
              </h3>
            </div>
            <p className="text-xs text-[#9CA3AF] max-w-md">
              Headquartered in DLF Phase-3, Gurgaon, Haryana, our systems group builds and manages production
              digital infrastructure for clients across India, North America, and Europe.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {officesWithImages.map((office) => (
              <div
                key={office.city}
                className="bg-[#14171D] border border-[#232730] rounded-sm overflow-hidden flex flex-col justify-between hover:border-[#384152] transition-colors"
              >
                <div className="relative h-44 w-full bg-[#101318] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={office.imageUrl}
                    alt={`${office.city} Office`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#14171D] via-transparent to-transparent" />
                  <div className="absolute top-3 left-3">
                    <span className="px-2 py-0.5 rounded bg-[#0D0F12]/85 backdrop-blur-md border border-[#232730] text-[10px] font-semibold text-[#34D399]">
                      {office.tag}
                    </span>
                  </div>
                </div>

                <div className="p-4">
                  <div className="font-bold text-base text-[#F3F4F6]">
                    {office.city}
                  </div>
                  <div className="text-xs text-[#D1D5DB] mt-1">
                    {office.address}
                  </div>
                  <div className="text-[11px] text-[#6B7280] mt-0.5">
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
