'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  PhoneCall,
  CalendarCheck,
  Clock,
  CheckCircle2,
  ArrowRight,
  Play,
  RotateCcw,
  PhoneOff,
  AlertCircle,
  Globe,
  Database,
  TrendingUp,
  ArrowUpRight,
  Mic,
  Volume2,
  ShieldCheck,
  PhoneIncoming,
  Radio,
} from 'lucide-react';
import { BRAND_INFO } from '@/data/apexData';
import OperationalAuditModal from '@/components/apex/OperationalAuditModal';
import PricingSection from '@/components/apex/PricingSection';
import SocialLinks from '@/components/apex/SocialLinks';
import { useDemoAccess } from '@/components/apex/DemoAccessProvider';

interface ScenarioData {
  id: 'booking' | 'hours' | 'transfer';
  label: string;
  callerLine: string;
  aiReply: string;
  step3Label: string;
  step3Detail: string;
  outcomeTitle: string;
  outcomeMeta: string;
  latency: string;
}

const SCENARIOS: ScenarioData[] = [
  {
    id: 'booking',
    label: 'Book Appointment',
    callerLine: 'Hi, do you have any appointment slots open tomorrow afternoon?',
    aiReply:
      'Of course! We have 2:30 PM and 4:00 PM open tomorrow. Shall I book 2:30 PM and text your confirmation?',
    step3Label: 'Calendar Synced',
    step3Detail: 'Checked live slots & reserved 2:30 PM',
    outcomeTitle: 'Appointment Booked & Confirmed',
    outcomeMeta: 'Tomorrow at 2:30 PM • Added to Calendar + CRM',
    latency: '0.46s response',
  },
  {
    id: 'hours',
    label: 'Hours & Info',
    callerLine: 'What are your working hours and how fast can we launch?',
    aiReply:
      'Our team operates Monday to Saturday, 8 AM to 6 PM — and this AI line answers 24/7. Launch takes under 7 days.',
    step3Label: 'Knowledge Base Matched',
    step3Detail: 'Pulled verified hours & setup timeline',
    outcomeTitle: 'Customer Informed & Lead Saved',
    outcomeMeta: 'Answered clearly in 18s • Follow-up note logged',
    latency: '0.42s response',
  },
  {
    id: 'transfer',
    label: 'Urgent Transfer',
    callerLine: 'We have an urgent client request and need to speak with someone now.',
    aiReply:
      'I completely understand. Let me connect you directly to our on-call specialist right now with your summary.',
    step3Label: 'Priority Routing',
    step3Detail: 'Detected urgent intent & flagged specialist',
    outcomeTitle: 'Warm Handoff to Your Team',
    outcomeMeta: 'Connected live with full call context',
    latency: '0.48s response',
  },
];

const PIPELINE_STEPS = [
  { id: 0, title: 'Customer Calls', sub: 'Any hour, zero wait' },
  { id: 1, title: 'AI Speaks Back', sub: 'Natural voice <0.5s' },
  { id: 2, title: 'Real-Time Action', sub: 'Checks rules & calendar' },
  { id: 3, title: 'Done Automatically', sub: 'Booked & synced' },
];

const ADDONS = [
  {
    title: 'Website & Booking Page',
    tag: 'Add-On 01',
    icon: Globe,
    accent: 'text-[#2563EB] bg-blue-50 border-blue-200',
    borderAccent: 'hover:border-blue-300',
    description:
      'A fast, mobile-ready landing site and booking page built to turn clicks from social media into booked appointments.',
  },
  {
    title: 'CRM & Calendar Sync',
    tag: 'Add-On 02',
    icon: Database,
    accent: 'text-[#7C3AED] bg-violet-50 border-violet-200',
    borderAccent: 'hover:border-violet-300',
    description:
      'Every caller name, phone number, call summary, and booked slot flows straight into your CRM without manual entry.',
  },
  {
    title: 'Ad ROI & Revenue Tracking',
    tag: 'Add-On 03',
    icon: TrendingUp,
    accent: 'text-[#D97706] bg-amber-50 border-amber-200',
    borderAccent: 'hover:border-amber-300',
    description:
      'Connect confirmed phone bookings back to Meta and Google Ads so your ad spend finds higher-value customers.',
  },
];

const WAVEFORM_HEIGHTS = [35, 65, 90, 50, 80, 95, 45, 70, 85, 40, 60, 75, 50, 88, 55];
const BG_WAVE_BARS = [28, 54, 82, 42, 92, 64, 48, 86, 58, 76, 36, 68, 90, 52, 72, 44, 84, 60];

/**
 * Ambient blurred live phone system and cloud switchboard backdrop
 * giving the page depth and real-time voice activity while preserving text legibility.
 */
function LivePhoneSystemBackdrop({ activeStep }: { activeStep: number }) {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* Bright Daylight Base Gradient & Soft Atmospheric Glows */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#F8FAFC] via-[#FFFFFF] to-[#EFF6FF]" />
      <div className="absolute -top-32 -left-24 w-[520px] h-[520px] rounded-full bg-sky-200/45 blur-[96px]" />
      <div className="absolute top-12 right-[-80px] w-[540px] h-[540px] rounded-full bg-emerald-200/45 blur-[100px]" />
      <div className="absolute bottom-[-120px] left-1/3 w-[600px] h-[420px] rounded-full bg-blue-100/60 blur-[110px]" />

      {/* Subtle Crisp Architectural Grid */}
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(148,163,184,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.12) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Blurred Right-Side Live Smartphone Receptionist Graphic */}
      <div className="hidden sm:block absolute top-20 right-[-30px] lg:right-8 xl:right-16 w-[320px] lg:w-[370px] rotate-6 blur-[2.5px] opacity-65">
        <div className="relative rounded-[40px] bg-white/85 border-2 border-emerald-200/90 shadow-[0_24px_64px_-12px_rgba(16,185,129,0.22)] p-6">
          {/* Top Phone Speaker Notch & Signal */}
          <div className="flex items-center justify-between mb-6">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-100/90 text-[11px] font-mono font-semibold text-emerald-700">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span>LIVE CALL</span>
            </span>
            <div className="w-16 h-2 rounded-full bg-slate-200" />
            <span className="text-[11px] font-mono text-slate-500">00:18</span>
          </div>

          {/* Pulsing Incoming Ring Circles & Phone Emblem */}
          <div className="relative flex items-center justify-center my-6 h-36">
            <span className="absolute w-36 h-36 rounded-full border border-emerald-300/70 animate-ping" />
            <span className="absolute w-28 h-28 rounded-full bg-emerald-100/70 border border-emerald-300/80" />
            <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center shadow-lg">
              <PhoneIncoming className="w-7 h-7" />
            </div>
          </div>

          {/* Caller Line & Voice Equalizer */}
          <div className="text-center mb-5">
            <div className="text-sm font-bold text-slate-800">AI Voice Desk • Active</div>
            <div className="text-xs font-mono text-emerald-700 mt-0.5">
              Answered in 0.46s • Calendar Synced
            </div>
          </div>

          {/* Live Voice Spectrum Bars */}
          <div className="flex items-center justify-center gap-1.5 h-12 px-4 py-2 rounded-2xl bg-slate-100/90 border border-slate-200/80 mb-5">
            {BG_WAVE_BARS.map((height, idx) => {
              const active = (idx + activeStep * 2) % 3 !== 0;
              return (
                <span
                  key={idx}
                  className={`w-1.5 rounded-full transition-all duration-500 ${
                    active ? 'bg-emerald-500' : 'bg-sky-300'
                  }`}
                  style={{ height: `${active ? height : Math.max(24, height * 0.45)}%` }}
                />
              );
            })}
          </div>

          {/* Blurred Call Action Orbs */}
          <div className="grid grid-cols-3 gap-3 pt-2">
            <div className="h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-500">
              <Mic className="w-4 h-4" />
            </div>
            <div className="h-10 rounded-xl bg-emerald-500/90 flex items-center justify-center text-white shadow-sm">
              <Volume2 className="w-4 h-4" />
            </div>
            <div className="h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600">
              <CalendarCheck className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>

      {/* Blurred Left-Side Cloud Telephony & SIP Routing Matrix */}
      <div className="hidden md:block absolute top-48 left-[-40px] lg:left-6 xl:left-14 w-[310px] lg:w-[350px] -rotate-6 blur-[3px] opacity-60">
        <div className="rounded-3xl bg-white/85 border border-sky-200/90 shadow-[0_20px_50px_-12px_rgba(37,99,235,0.16)] p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Radio className="w-4 h-4 text-blue-600 animate-pulse" />
              <span className="text-xs font-mono font-bold text-slate-700">
                CLOUD PHONE ROUTER
              </span>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-[10px] font-mono font-semibold text-emerald-700">
              ONLINE
            </span>
          </div>

          {/* Animated Telephony Routing SVG Lines */}
          <svg
            viewBox="0 0 280 96"
            className="w-full h-24 overflow-visible"
            fill="none"
          >
            <path
              d="M16 20 C 90 20, 95 48, 145 48 C 195 48, 200 20, 264 20"
              stroke="#3B82F6"
              strokeWidth="2.5"
              strokeDasharray="6 6"
              strokeLinecap="round"
            />
            <path
              d="M16 76 C 90 76, 95 48, 145 48 C 195 48, 200 76, 264 76"
              stroke="#10B981"
              strokeWidth="2.5"
              strokeDasharray="6 6"
              strokeLinecap="round"
            />
            <circle cx="16" cy="20" r="7" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
            <circle cx="16" cy="76" r="7" fill="#D1FAE5" stroke="#059669" strokeWidth="2" />
            <circle cx="145" cy="48" r="14" fill="#10B981" fillOpacity="0.18" stroke="#10B981" strokeWidth="2" />
            <circle cx="145" cy="48" r="6" fill="#059669" />
            <circle cx="264" cy="20" r="7" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
            <circle cx="264" cy="76" r="7" fill="#D1FAE5" stroke="#059669" strokeWidth="2" />
          </svg>

          <div className="space-y-2">
            <div className="p-2.5 rounded-xl bg-sky-50/90 border border-sky-200 flex items-center justify-between text-[11px] font-mono text-slate-700">
              <span>Line 01 • Inbound SIP</span>
              <span className="text-emerald-700 font-bold">0.4s</span>
            </div>
            <div className="p-2.5 rounded-xl bg-emerald-50/90 border border-emerald-200 flex items-center justify-between text-[11px] font-mono text-slate-700">
              <span>Booking Sync • Active</span>
              <span className="text-blue-700 font-bold">100%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Soft Blurred Lower Soundwave Horizon */}
      <svg
        viewBox="0 0 1440 220"
        className="absolute bottom-0 left-0 w-full h-44 sm:h-56 blur-[3px] opacity-45"
        preserveAspectRatio="none"
      >
        <path
          d="M0,128 C180,60 360,190 540,124 C720,58 900,180 1080,118 C1260,56 1350,120 1440,96 L1440,220 L0,220 Z"
          fill="#DBEAFE"
        />
        <path
          d="M0,160 C240,110 420,210 660,150 C900,90 1140,195 1440,140"
          stroke="#10B981"
          strokeWidth="3"
          fill="none"
          strokeDasharray="8 8"
        />
      </svg>
    </div>
  );
}

export default function LandingClient() {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTopic, setModalTopic] = useState('AI Voice Receptionist Setup');
  const { isUnlocked, openDemoModal } = useDemoAccess();

  const scenario = SCENARIOS[scenarioIdx];

  // Auto-advance the visual 4-step real-time simulation smoothly
  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % PIPELINE_STEPS.length);
    }, 2200);
    return () => clearInterval(timer);
  }, [isPlaying, scenarioIdx]);

  const handleSelectScenario = (index: number) => {
    setScenarioIdx(index);
    setActiveStep(0);
    setIsPlaying(true);
  };

  const handleOpenSetup = (topic: string) => {
    setModalTopic(topic);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col font-sans selection:bg-[#2563EB] selection:text-white relative">
      {/* Blurred Live Phone System Background */}
      <LivePhoneSystemBackdrop activeStep={activeStep} />

      {/* Minimal Bright Glass Header */}
      <header className="sticky top-0 z-40 h-16 bg-white/85 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 shrink-0" aria-label="Apex & Core Home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo-icon.svg"
              alt=""
              className="h-9 w-9 rounded-lg object-contain shrink-0"
            />
            <div className="leading-tight">
              <div className="text-sm sm:text-base font-extrabold tracking-tight text-[#0F172A]">
                APEX &amp; CORE
              </div>
              <div className="text-[9px] font-semibold tracking-[0.18em] text-[#64748B] uppercase">
                Systems &amp; Advisory
              </div>
            </div>
          </Link>

          {isUnlocked ? (
            <a
              href={`tel:${BRAND_INFO.phone}`}
              className="h-11 px-4 rounded-lg bg-[#059669] hover:bg-[#047857] text-xs sm:text-sm font-semibold text-white transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
            >
              <PhoneCall className="w-4 h-4 shrink-0" />
              <span>{BRAND_INFO.phoneDisplay}</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() => openDemoModal('ai-receptionist-header')}
              className="h-11 px-4 rounded-lg bg-[#059669] hover:bg-[#047857] text-xs sm:text-sm font-semibold text-white transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm cursor-pointer"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-200 animate-pulse" />
              <PhoneCall className="w-4 h-4 shrink-0" />
              <span>Call AI Demo</span>
            </button>
          )}
        </div>
      </header>

      <main className="flex-1 relative z-10">
        {/* 1. CLEAN BRIGHT HERO WITH LIVE PHONE BACKDROP */}
        <section className="py-14 sm:py-20 border-b border-slate-200/70 relative overflow-hidden">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50/95 border border-emerald-200 text-xs font-semibold text-emerald-700 mb-6 shadow-xs backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span>24/7 AI Voice Receptionist • Live Phone System</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#0F172A] leading-[1.12]">
              Answer Every Call. Book Appointments Automatically.
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#475569] max-w-2xl mx-auto leading-relaxed">
              No hold music, no missed leads, no extra staff. Our AI receptionist picks up in under
              1 second, answers customer questions, and books straight onto your calendar 24/7.
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">
              {isUnlocked ? (
                <a
                  href={`tel:${BRAND_INFO.phone}`}
                  className="min-h-[48px] px-6 py-3.5 rounded-lg bg-[#059669] hover:bg-[#047857] text-white font-bold text-sm inline-flex items-center justify-center gap-2.5 transition-colors shadow-[0_8px_22px_-4px_rgba(5,150,105,0.45)]"
                >
                  <PhoneCall className="w-4 h-4 shrink-0" />
                  <span>Call Live AI Demo: {BRAND_INFO.phoneDisplay}</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => openDemoModal('ai-receptionist-hero')}
                  className="min-h-[48px] px-6 py-3.5 rounded-lg bg-[#059669] hover:bg-[#047857] text-white font-bold text-sm inline-flex items-center justify-center gap-2.5 transition-colors shadow-[0_8px_22px_-4px_rgba(5,150,105,0.45)] cursor-pointer"
                >
                  <PhoneCall className="w-4 h-4 shrink-0" />
                  <span>Call Live AI Demo</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => handleOpenSetup('24/7 AI Voice Receptionist')}
                className="min-h-[48px] px-6 py-3.5 rounded-lg bg-white/90 hover:bg-white border border-slate-200 text-sm font-semibold text-[#0F172A] inline-flex items-center justify-center gap-2 transition-colors shadow-sm backdrop-blur-sm cursor-pointer"
              >
                <span>Get This For Your Business</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Clean 3-Metric Strip */}
            <div className="mt-12 grid grid-cols-3 gap-4 max-w-xl mx-auto p-6 rounded-2xl bg-white/80 backdrop-blur-md border border-slate-200/80 shadow-[0_8px_24px_-6px_rgba(15,23,42,0.06)]">
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-[#059669]">&lt; 0.5s</div>
                <div className="text-xs font-medium text-[#64748B] mt-1">Pickup Speed</div>
              </div>
              <div className="border-x border-slate-200/80 px-2">
                <div className="text-2xl sm:text-3xl font-bold text-[#0F172A]">24 / 7</div>
                <div className="text-xs font-medium text-[#64748B] mt-1">Always Active</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-[#2563EB]">0</div>
                <div className="text-xs font-medium text-[#64748B] mt-1">Missed Calls</div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. VISUAL GRAPHIC: HOW IT SOLVES THE PROBLEM IN REAL TIME */}
        <section className="py-14 sm:py-20 border-b border-slate-200/70">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <div className="text-xs font-mono font-semibold uppercase tracking-wider text-[#2563EB] mb-2">
                The Real-Time Difference
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
                Stop Losing Customers to Voicemail
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Visual Card A: Without AI */}
              <div className="bg-white/90 backdrop-blur-md border border-rose-200/90 rounded-2xl p-6 flex flex-col justify-between shadow-[0_4px_20px_-4px_rgba(15,23,42,0.06)]">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-rose-600">
                      <PhoneOff className="w-4 h-4" />
                      <span>Before: Traditional Phone Line</span>
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-[11px] font-mono font-semibold text-rose-700">
                      ~38% Missed
                    </span>
                  </div>

                  {/* Clean Visual Diagram */}
                  <div className="space-y-3">
                    <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex items-center justify-between text-xs">
                      <span className="text-slate-700 font-medium">1. Customer calls during busy hours</span>
                      <Clock className="w-4 h-4 text-slate-400" />
                    </div>
                    <div className="flex justify-center">
                      <div className="w-0.5 h-4 bg-rose-300" />
                    </div>
                    <div className="p-3 bg-slate-50 border border-rose-200 rounded-lg flex items-center justify-between text-xs">
                      <span className="text-slate-700 font-medium">2. Goes to voicemail or long hold</span>
                      <AlertCircle className="w-4 h-4 text-rose-500" />
                    </div>
                    <div className="flex justify-center">
                      <div className="w-0.5 h-4 bg-rose-300" />
                    </div>
                    <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-lg flex items-center justify-between text-xs">
                      <span className="text-rose-800 font-semibold">3. Caller hangs up &amp; books competitor</span>
                      <span className="font-mono text-rose-600 font-bold">Lost Lead</span>
                    </div>
                  </div>
                </div>

                {/* Bar Visual */}
                <div className="mt-6 pt-4 border-t border-slate-100">
                  <div className="flex justify-between text-[11px] text-[#64748B] mb-1.5">
                    <span>Answered Rate</span>
                    <span className="text-rose-600 font-semibold">62%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full w-[62%] bg-rose-500 rounded-full" />
                  </div>
                </div>
              </div>

              {/* Visual Card B: With AI Voice Receptionist */}
              <div className="bg-white/92 backdrop-blur-md border border-emerald-300/90 rounded-2xl p-6 flex flex-col justify-between shadow-[0_10px_30px_-8px_rgba(16,185,129,0.18)]">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-700">
                      <PhoneCall className="w-4 h-4" />
                      <span>After: AI Voice Receptionist</span>
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-mono font-semibold text-emerald-700">
                      100% Answered
                    </span>
                  </div>

                  {/* Clean Visual Diagram */}
                  <div className="space-y-3">
                    <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex items-center justify-between text-xs">
                      <span className="text-slate-800 font-medium">1. Customer calls day or night</span>
                      <span className="text-[11px] font-mono font-semibold text-emerald-700">Ring 1</span>
                    </div>
                    <div className="flex justify-center">
                      <div className="w-0.5 h-4 bg-emerald-400" />
                    </div>
                    <div className="p-3 bg-slate-50 border border-emerald-200 rounded-lg flex items-center justify-between text-xs">
                      <span className="text-slate-800 font-medium">2. AI answers in 0.48s &amp; checks calendar</span>
                      <Volume2 className="w-4 h-4 text-emerald-600" />
                    </div>
                    <div className="flex justify-center">
                      <div className="w-0.5 h-4 bg-emerald-400" />
                    </div>
                    <div className="p-3.5 bg-emerald-50 border border-emerald-300 rounded-lg flex items-center justify-between text-xs">
                      <span className="text-emerald-800 font-semibold">3. Slot booked + confirmation sent</span>
                      <CalendarCheck className="w-4 h-4 text-emerald-600" />
                    </div>
                  </div>
                </div>

                {/* Bar Visual */}
                <div className="mt-6 pt-4 border-t border-slate-100">
                  <div className="flex justify-between text-[11px] text-[#64748B] mb-1.5">
                    <span>Answered Rate</span>
                    <span className="text-emerald-700 font-semibold">99.6%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full w-[99%] bg-emerald-500 rounded-full" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. INTERACTIVE REAL-TIME "HOW IT WORKS" GRAPHIC */}
        <section id="live-demo" data-apex-context="demo" className="py-14 sm:py-20 border-b border-slate-200/70 scroll-mt-20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <div className="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-700 mb-2">
                Real-Time Flow Simulation
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
                How It Works While You Focus on Work
              </h2>
              <p className="mt-2 text-sm text-[#475569]">
                Pick a scenario below to see what happens during a live call.
              </p>
            </div>

            {/* Scenario Switcher + Play Control */}
            <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
              {SCENARIOS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectScenario(idx)}
                  className={`min-h-[44px] px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    scenarioIdx === idx
                      ? 'bg-[#2563EB] text-white border border-[#2563EB] shadow-sm'
                      : 'bg-white/90 text-[#475569] border border-slate-200 hover:text-[#0F172A] hover:bg-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}

              <button
                type="button"
                onClick={() => {
                  setActiveStep(0);
                  setIsPlaying((p) => !p);
                }}
                className="min-h-[44px] px-3.5 py-2 rounded-lg bg-white/90 border border-slate-200 text-xs font-mono font-semibold text-emerald-700 hover:border-emerald-300 hover:bg-emerald-50/60 inline-flex items-center gap-1.5 cursor-pointer"
              >
                {isPlaying ? <RotateCcw className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isPlaying ? 'Replay' : 'Play'}</span>
              </button>
            </div>

            {/* Live Visual Flow Canvas */}
            <div className="bg-white/92 backdrop-blur-lg border border-slate-200 rounded-2xl p-5 sm:p-8 shadow-[0_14px_38px_-10px_rgba(15,23,42,0.08)]">
              {/* Top Live Telemetry Bar with Voice Waveform Graphic */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
                    <Mic className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#0F172A] flex items-center gap-2">
                      <span>Live AI Call Engine</span>
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    </div>
                    <div className="text-[11px] font-mono text-[#64748B]">{scenario.latency}</div>
                  </div>
                </div>

                {/* Real-Time Waveform Graphic */}
                <div className="flex items-center gap-1 h-8 px-3 bg-slate-50 border border-slate-200 rounded-lg" aria-hidden="true">
                  {WAVEFORM_HEIGHTS.map((h, i) => {
                    const lit = (i + activeStep * 3) % 4 !== 0;
                    return (
                      <span
                        key={i}
                        className={`w-1 rounded-full transition-all duration-300 ${
                          lit ? 'bg-emerald-500' : 'bg-slate-200'
                        }`}
                        style={{ height: `${lit ? Math.max(25, h) : 25}%` }}
                      />
                    );
                  })}
                </div>
              </div>

              {/* 4-Step Visual Pipeline Track */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 my-6">
                {PIPELINE_STEPS.map((step) => {
                  const isCurrent = activeStep === step.id;
                  const isDone = activeStep > step.id;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => {
                        setIsPlaying(false);
                        setActiveStep(step.id);
                      }}
                      className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                        isCurrent
                          ? 'bg-emerald-50 border-emerald-400 shadow-xs'
                          : isDone
                          ? 'bg-slate-50 border-emerald-200'
                          : 'bg-slate-50/70 border-slate-200 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span
                          className={`text-[11px] font-mono font-bold ${
                            isCurrent || isDone ? 'text-emerald-700' : 'text-slate-400'
                          }`}
                        >
                          STEP 0{step.id + 1}
                        </span>
                        {isDone || (isCurrent && step.id === 3) ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <span
                            className={`w-2 h-2 rounded-full ${
                              isCurrent ? 'bg-emerald-500 animate-pulse' : 'bg-slate-300'
                            }`}
                          />
                        )}
                      </div>
                      <div className="text-xs font-bold text-[#0F172A]">{step.title}</div>
                      <div className="text-[11px] text-[#64748B] mt-0.5">{step.sub}</div>
                    </button>
                  );
                })}
              </div>

              {/* Real-Time Dialogue & Action Display */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
                {/* Caller + AI Conversation */}
                <div className="lg:col-span-7 space-y-3 bg-slate-50 border border-slate-200 rounded-xl p-4">
                  <div
                    className={`p-3 rounded-lg border transition-all ${
                      activeStep >= 0
                        ? 'bg-white border-slate-200 opacity-100 shadow-2xs'
                        : 'opacity-45'
                    }`}
                  >
                    <div className="text-[10px] font-mono uppercase font-semibold text-[#64748B] mb-1">
                      Caller Says
                    </div>
                    <p className="text-xs sm:text-sm text-[#0F172A] leading-relaxed">
                      &ldquo;{scenario.callerLine}&rdquo;
                    </p>
                  </div>

                  <div
                    className={`p-3 rounded-lg border transition-all ${
                      activeStep >= 1
                        ? 'bg-blue-50/90 border-blue-200 opacity-100'
                        : 'bg-white border-slate-200 opacity-45'
                    }`}
                  >
                    <div className="text-[10px] font-mono uppercase font-semibold text-[#2563EB] mb-1">
                      AI Receptionist Replies
                    </div>
                    <p className="text-xs sm:text-sm text-[#1E293B] leading-relaxed">
                      &ldquo;{scenario.aiReply}&rdquo;
                    </p>
                  </div>
                </div>

                {/* Live System Execution Output */}
                <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col justify-between gap-3">
                  <div>
                    <div className="text-[10px] font-mono uppercase font-semibold text-[#64748B] mb-2">
                      Live Background Sync
                    </div>
                    <div
                      className={`p-3 rounded-lg border transition-all ${
                        activeStep >= 2
                          ? 'bg-white border-blue-200 shadow-2xs'
                          : 'bg-white border-slate-200 opacity-55'
                      }`}
                    >
                      <div className="text-xs font-semibold text-[#2563EB]">
                        {scenario.step3Label}
                      </div>
                      <div className="text-[11px] text-[#475569] mt-0.5">{scenario.step3Detail}</div>
                    </div>
                  </div>

                  <div
                    className={`p-3.5 rounded-lg border transition-all ${
                      activeStep >= 3
                        ? 'bg-emerald-50 border-emerald-300'
                        : 'bg-white border-slate-200 opacity-50'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-xs font-bold text-emerald-700">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>{scenario.outcomeTitle}</span>
                    </div>
                    <div className="text-[11px] text-[#334155] mt-1">{scenario.outcomeMeta}</div>
                  </div>
                </div>
              </div>

              {/* Direct Test Prompt Inside Visualizer */}
              <div className="mt-6 pt-5 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-[#475569] text-center sm:text-left">
                  Want to hear this live right now? Unlock &amp; call our demo AI receptionist directly.
                </div>
                {isUnlocked ? (
                  <a
                    href={`tel:${BRAND_INFO.phone}`}
                    className="min-h-[44px] px-4 py-2 rounded-lg bg-emerald-50 border border-emerald-300 text-xs font-semibold text-emerald-700 hover:bg-emerald-100 inline-flex items-center gap-2 whitespace-nowrap transition-colors"
                  >
                    <PhoneCall className="w-3.5 h-3.5 shrink-0" />
                    <span>Dial Live: {BRAND_INFO.phoneDisplay}</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => openDemoModal('ai-receptionist-simulator')}
                    className="min-h-[44px] px-4 py-2 rounded-lg bg-emerald-50 border border-emerald-300 text-xs font-semibold text-emerald-700 hover:bg-emerald-100 inline-flex items-center gap-2 whitespace-nowrap transition-colors cursor-pointer"
                  >
                    <PhoneCall className="w-3.5 h-3.5 shrink-0" />
                    <span>Unlock &amp; Test Live Demo</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 4. OPTIONAL ADD-ONS AT THE BOTTOM */}
        <section className="py-10 sm:py-16 border-b border-slate-200/70">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <div className="text-xs font-mono font-semibold uppercase tracking-wider text-[#64748B] mb-2">
                Optional Add-Ons
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
                Grow Further When Ready
              </h2>
              <p className="mt-2 text-sm text-[#475569]">
                Start with the AI Voice Receptionist, then add any of these modules anytime.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {ADDONS.map((addon) => {
                const Icon = addon.icon;
                return (
                  <div
                    key={addon.title}
                    className={`bg-white/90 backdrop-blur-md border border-slate-200 ${addon.borderAccent} rounded-2xl p-6 flex flex-col justify-between transition-all shadow-[0_4px_18px_-4px_rgba(15,23,42,0.05)] hover:shadow-md`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className={`w-10 h-10 rounded-lg border flex items-center justify-center ${addon.accent}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[#64748B] font-semibold">
                          {addon.tag}
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-[#0F172A]">{addon.title}</h3>
                      <p className="mt-2 text-xs text-[#475569] leading-relaxed">
                        {addon.description}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleOpenSetup(`AI Receptionist + ${addon.title}`)}
                      className="mt-5 pt-4 border-t border-slate-100 text-xs font-semibold text-[#334155] hover:text-[#2563EB] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <span>Ask About Add-On</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. GATED TRANSPARENT PRICING (UNLOCKED WITH NAME + EMAIL + OPTIONAL COMPANY) */}
        <PricingSection
          variant="light"
          sourceTag="ai-receptionist-pricing-gate"
          onSelectPlan={(plan) => handleOpenSetup(plan)}
        />

        {/* 6. SIMPLE CLOSING CTA */}
        <section data-apex-context="demo" className="py-8 sm:py-16">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
            <div className="p-8 sm:p-10 bg-gradient-to-br from-white/95 via-emerald-50/60 to-sky-50/70 backdrop-blur-md border border-slate-200 rounded-2xl shadow-[0_12px_36px_-10px_rgba(15,23,42,0.08)]">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-emerald-700 mb-3">
                <ShieldCheck className="w-4 h-4" />
                <span>READY IN DAYS • ZERO MISSED CALLS</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A]">
                Try the Live Demo Call Right Now
              </h2>
              <p className="mt-2 text-sm text-[#475569] max-w-lg mx-auto">
                Call our demo line to test the AI voice receptionist yourself, ask questions, and
                book a quick setup walkthrough.
              </p>

              <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
                {isUnlocked ? (
                  <a
                    href={`tel:${BRAND_INFO.phone}`}
                    className="min-h-[48px] px-6 py-3 rounded-lg bg-[#059669] hover:bg-[#047857] text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors shadow-sm"
                  >
                    <PhoneCall className="w-4 h-4 shrink-0" />
                    <span>{BRAND_INFO.phoneDisplay}</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => openDemoModal('ai-receptionist-bottom-cta')}
                    className="min-h-[48px] px-6 py-3 rounded-lg bg-[#059669] hover:bg-[#047857] text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors shadow-sm cursor-pointer"
                  >
                    <PhoneCall className="w-4 h-4 shrink-0" />
                    <span>Unlock Demo Number</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => handleOpenSetup('24/7 AI Voice Receptionist Setup')}
                  className="min-h-[48px] px-6 py-3 rounded-lg bg-white hover:bg-slate-50 border border-slate-200 text-sm font-semibold text-[#0F172A] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Request Setup</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Clean Minimal Bright Footer */}
      <footer className="relative z-10 border-t border-slate-200 bg-white/90 backdrop-blur-md py-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-[#64748B]">
            © 2026 {BRAND_INFO.name}
          </div>

          <SocialLinks variant="compact" theme="light" />

          <Link href="/" className="text-xs font-medium text-[#2563EB] hover:underline inline-flex items-center gap-1">
            <span>Full Website</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </footer>

      <OperationalAuditModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultTopic={modalTopic}
      />
    </div>
  );
}
