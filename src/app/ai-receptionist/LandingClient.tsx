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
} from 'lucide-react';
import { BRAND_INFO } from '@/data/apexData';
import OperationalAuditModal from '@/components/apex/OperationalAuditModal';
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
    accent: 'text-[#3B82F6]',
    borderAccent: 'hover:border-[#3B82F6]/45',
    description:
      'A fast, mobile-ready landing site and booking page built to turn clicks from social media into booked appointments.',
  },
  {
    title: 'CRM & Calendar Sync',
    tag: 'Add-On 02',
    icon: Database,
    accent: 'text-[#8B5CF6]',
    borderAccent: 'hover:border-[#8B5CF6]/45',
    description:
      'Every caller name, phone number, call summary, and booked slot flows straight into your CRM without manual entry.',
  },
  {
    title: 'Ad ROI & Revenue Tracking',
    tag: 'Add-On 03',
    icon: TrendingUp,
    accent: 'text-[#F59E0B]',
    borderAccent: 'hover:border-[#F59E0B]/45',
    description:
      'Connect confirmed phone bookings back to Meta and Google Ads so your ad spend finds higher-value customers.',
  },
];

const WAVEFORM_HEIGHTS = [35, 65, 90, 50, 80, 95, 45, 70, 85, 40, 60, 75, 50, 88, 55];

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
    <div className="min-h-screen bg-[#0D0F12] text-[#F3F4F6] flex flex-col font-sans selection:bg-[#2563EB] selection:text-white">
      {/* Minimal Distraction-Free Header */}
      <header className="sticky top-0 z-40 h-16 bg-[#0D0F12]/90 backdrop-blur-md border-b border-[#232730]">
        <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center shrink-0" aria-label="Apex & Core Home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.svg"
              alt="Apex & Core Systems"
              className="h-8 sm:h-9 w-auto object-contain"
            />
          </Link>

          {isUnlocked ? (
            <a
              href={`tel:${BRAND_INFO.phone}`}
              className="h-11 px-4 rounded-sm bg-[#10B981]/15 border border-[#10B981]/40 text-xs sm:text-sm font-semibold text-[#34D399] hover:bg-[#10B981]/25 hover:text-white transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              <PhoneCall className="w-4 h-4 shrink-0" />
              <span>{BRAND_INFO.phoneDisplay}</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() => openDemoModal('ai-receptionist-header')}
              className="h-11 px-4 rounded-sm bg-[#10B981]/15 border border-[#10B981]/40 text-xs sm:text-sm font-semibold text-[#34D399] hover:bg-[#10B981]/25 hover:text-white transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <PhoneCall className="w-4 h-4 shrink-0" />
              <span>Call AI Demo</span>
            </button>
          )}
        </div>
      </header>

      <main className="flex-1">
        {/* 1. CLEAN TARGET PRODUCT HERO */}
        <section className="py-14 sm:py-20 border-b border-[#232730] relative overflow-hidden">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#14171D] border border-[#232730] text-xs font-medium text-[#34D399] mb-6">
              <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
              <span>24/7 AI Voice Receptionist</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F3F4F6] leading-[1.12]">
              Answer Every Call. Book Appointments Automatically.
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#9CA3AF] max-w-2xl mx-auto leading-relaxed">
              No hold music, no missed leads, no extra staff. Our AI receptionist picks up in under
              1 second, answers customer questions, and books straight onto your calendar 24/7.
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">
              {isUnlocked ? (
                <a
                  href={`tel:${BRAND_INFO.phone}`}
                  className="min-h-[48px] px-6 py-3.5 rounded-sm bg-[#10B981] hover:bg-[#059669] text-[#0D0F12] font-bold text-sm inline-flex items-center justify-center gap-2.5 transition-colors shadow-sm"
                >
                  <PhoneCall className="w-4 h-4 shrink-0" />
                  <span>Call Live AI Demo: {BRAND_INFO.phoneDisplay}</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => openDemoModal('ai-receptionist-hero')}
                  className="min-h-[48px] px-6 py-3.5 rounded-sm bg-[#10B981] hover:bg-[#059669] text-[#0D0F12] font-bold text-sm inline-flex items-center justify-center gap-2.5 transition-colors shadow-sm cursor-pointer"
                >
                  <PhoneCall className="w-4 h-4 shrink-0" />
                  <span>Call Live AI Demo</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => handleOpenSetup('24/7 AI Voice Receptionist')}
                className="min-h-[48px] px-6 py-3.5 rounded-sm bg-[#14171D] hover:bg-[#1E232E] border border-[#232730] text-sm font-semibold text-[#F3F4F6] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>Get This For Your Business</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Clean 3-Metric Strip */}
            <div className="mt-12 grid grid-cols-3 gap-4 max-w-xl mx-auto pt-8 border-t border-[#1E232E]">
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-[#34D399]">&lt; 0.5s</div>
                <div className="text-xs text-[#9CA3AF] mt-1">Pickup Speed</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-[#F3F4F6]">24 / 7</div>
                <div className="text-xs text-[#9CA3AF] mt-1">Always Active</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-[#3B82F6]">0</div>
                <div className="text-xs text-[#9CA3AF] mt-1">Missed Calls</div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. VISUAL GRAPHIC: HOW IT SOLVES THE PROBLEM IN REAL TIME */}
        <section className="py-14 sm:py-20 border-b border-[#232730]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <div className="text-xs font-mono uppercase tracking-wider text-[#60A5FA] mb-2">
                The Real-Time Difference
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F3F4F6]">
                Stop Losing Customers to Voicemail
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Visual Card A: Without AI */}
              <div className="bg-[#14171D] border border-[#232730] rounded-sm p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#EF4444]">
                      <PhoneOff className="w-4 h-4" />
                      <span>Before: Traditional Phone Line</span>
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[#EF4444]/10 border border-[#EF4444]/30 text-[11px] font-mono text-[#EF4444]">
                      ~38% Missed
                    </span>
                  </div>

                  {/* Clean Visual Diagram */}
                  <div className="space-y-3">
                    <div className="p-3 bg-[#101318] border border-[#232730] rounded flex items-center justify-between text-xs">
                      <span className="text-[#D1D5DB] font-medium">1. Customer calls during busy hours</span>
                      <Clock className="w-4 h-4 text-[#9CA3AF]" />
                    </div>
                    <div className="flex justify-center">
                      <div className="w-0.5 h-4 bg-[#EF4444]/40" />
                    </div>
                    <div className="p-3 bg-[#101318] border border-[#EF4444]/30 rounded flex items-center justify-between text-xs">
                      <span className="text-[#D1D5DB] font-medium">2. Goes to voicemail or long hold</span>
                      <AlertCircle className="w-4 h-4 text-[#EF4444]" />
                    </div>
                    <div className="flex justify-center">
                      <div className="w-0.5 h-4 bg-[#EF4444]/40" />
                    </div>
                    <div className="p-3.5 bg-[#EF4444]/10 border border-[#EF4444]/35 rounded flex items-center justify-between text-xs">
                      <span className="text-[#FCA5A5] font-semibold">3. Caller hangs up &amp; books competitor</span>
                      <span className="font-mono text-[#EF4444] font-bold">Lost Lead</span>
                    </div>
                  </div>
                </div>

                {/* Bar Visual */}
                <div className="mt-6 pt-4 border-t border-[#1E232E]">
                  <div className="flex justify-between text-[11px] text-[#9CA3AF] mb-1.5">
                    <span>Answered Rate</span>
                    <span className="text-[#EF4444] font-semibold">62%</span>
                  </div>
                  <div className="w-full h-2 bg-[#101318] rounded-full overflow-hidden">
                    <div className="h-full w-[62%] bg-[#EF4444]/80 rounded-full" />
                  </div>
                </div>
              </div>

              {/* Visual Card B: With AI Voice Receptionist */}
              <div className="bg-[#14171D] border border-[#10B981]/35 rounded-sm p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#34D399]">
                      <PhoneCall className="w-4 h-4" />
                      <span>After: AI Voice Receptionist</span>
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[#10B981]/10 border border-[#10B981]/30 text-[11px] font-mono text-[#34D399]">
                      100% Answered
                    </span>
                  </div>

                  {/* Clean Visual Diagram */}
                  <div className="space-y-3">
                    <div className="p-3 bg-[#101318] border border-[#232730] rounded flex items-center justify-between text-xs">
                      <span className="text-[#F3F4F6] font-medium">1. Customer calls day or night</span>
                      <span className="text-[11px] font-mono text-[#34D399]">Ring 1</span>
                    </div>
                    <div className="flex justify-center">
                      <div className="w-0.5 h-4 bg-[#10B981]/50" />
                    </div>
                    <div className="p-3 bg-[#101318] border border-[#10B981]/30 rounded flex items-center justify-between text-xs">
                      <span className="text-[#F3F4F6] font-medium">2. AI answers in 0.48s &amp; checks calendar</span>
                      <Volume2 className="w-4 h-4 text-[#34D399]" />
                    </div>
                    <div className="flex justify-center">
                      <div className="w-0.5 h-4 bg-[#10B981]/50" />
                    </div>
                    <div className="p-3.5 bg-[#10B981]/10 border border-[#10B981]/40 rounded flex items-center justify-between text-xs">
                      <span className="text-[#34D399] font-semibold">3. Slot booked + confirmation sent</span>
                      <CalendarCheck className="w-4 h-4 text-[#34D399]" />
                    </div>
                  </div>
                </div>

                {/* Bar Visual */}
                <div className="mt-6 pt-4 border-t border-[#1E232E]">
                  <div className="flex justify-between text-[11px] text-[#9CA3AF] mb-1.5">
                    <span>Answered Rate</span>
                    <span className="text-[#34D399] font-semibold">99.6%</span>
                  </div>
                  <div className="w-full h-2 bg-[#101318] rounded-full overflow-hidden">
                    <div className="h-full w-[99%] bg-[#10B981] rounded-full" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. INTERACTIVE REAL-TIME "HOW IT WORKS" GRAPHIC */}
        <section className="py-14 sm:py-20 border-b border-[#232730] bg-[#101318]/50">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <div className="text-xs font-mono uppercase tracking-wider text-[#34D399] mb-2">
                Real-Time Flow Simulation
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F3F4F6]">
                How It Works While You Focus on Work
              </h2>
              <p className="mt-2 text-sm text-[#9CA3AF]">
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
                  className={`min-h-[44px] px-4 py-2 rounded-sm text-xs font-semibold transition-colors cursor-pointer ${
                    scenarioIdx === idx
                      ? 'bg-[#2563EB] text-white border border-[#2563EB]'
                      : 'bg-[#14171D] text-[#9CA3AF] border border-[#232730] hover:text-white'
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
                className="min-h-[44px] px-3.5 py-2 rounded-sm bg-[#14171D] border border-[#232730] text-xs font-mono text-[#34D399] hover:border-[#34D399]/50 inline-flex items-center gap-1.5 cursor-pointer"
              >
                {isPlaying ? <RotateCcw className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isPlaying ? 'Replay' : 'Play'}</span>
              </button>
            </div>

            {/* Live Visual Flow Canvas */}
            <div className="bg-[#14171D] border border-[#232730] rounded-sm p-5 sm:p-8 shadow-xl">
              {/* Top Live Telemetry Bar with Voice Waveform Graphic */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#232730]">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#10B981]/15 border border-[#10B981]/35 flex items-center justify-center text-[#34D399]">
                    <Mic className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#F3F4F6] flex items-center gap-2">
                      <span>Live AI Call Engine</span>
                      <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                    </div>
                    <div className="text-[11px] font-mono text-[#9CA3AF]">{scenario.latency}</div>
                  </div>
                </div>

                {/* Real-Time Waveform Graphic */}
                <div className="flex items-center gap-1 h-8 px-3 bg-[#101318] border border-[#232730] rounded" aria-hidden="true">
                  {WAVEFORM_HEIGHTS.map((h, i) => {
                    const lit = (i + activeStep * 3) % 4 !== 0;
                    return (
                      <span
                        key={i}
                        className={`w-1 rounded-full transition-all duration-300 ${
                          lit ? 'bg-[#34D399]' : 'bg-[#232730]'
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
                      className={`text-left p-3.5 rounded-sm border transition-all cursor-pointer ${
                        isCurrent
                          ? 'bg-[#10B981]/10 border-[#10B981] shadow-sm'
                          : isDone
                          ? 'bg-[#101318] border-[#10B981]/40'
                          : 'bg-[#101318] border-[#232730] opacity-70 hover:opacity-100'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span
                          className={`text-[11px] font-mono font-bold ${
                            isCurrent || isDone ? 'text-[#34D399]' : 'text-[#6B7280]'
                          }`}
                        >
                          STEP 0{step.id + 1}
                        </span>
                        {isDone || (isCurrent && step.id === 3) ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#34D399]" />
                        ) : (
                          <span
                            className={`w-2 h-2 rounded-full ${
                              isCurrent ? 'bg-[#34D399] animate-pulse' : 'bg-[#232730]'
                            }`}
                          />
                        )}
                      </div>
                      <div className="text-xs font-bold text-[#F3F4F6]">{step.title}</div>
                      <div className="text-[11px] text-[#9CA3AF] mt-0.5">{step.sub}</div>
                    </button>
                  );
                })}
              </div>

              {/* Real-Time Dialogue & Action Display */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
                {/* Caller + AI Conversation */}
                <div className="lg:col-span-7 space-y-3 bg-[#101318] border border-[#232730] rounded p-4">
                  <div
                    className={`p-3 rounded border transition-all ${
                      activeStep >= 0
                        ? 'bg-[#14171D] border-[#232730] opacity-100'
                        : 'opacity-40'
                    }`}
                  >
                    <div className="text-[10px] font-mono uppercase text-[#9CA3AF] mb-1">
                      Caller Says
                    </div>
                    <p className="text-xs sm:text-sm text-[#F3F4F6] leading-relaxed">
                      &ldquo;{scenario.callerLine}&rdquo;
                    </p>
                  </div>

                  <div
                    className={`p-3 rounded border transition-all ${
                      activeStep >= 1
                        ? 'bg-[#2563EB]/10 border-[#2563EB]/35 opacity-100'
                        : 'bg-[#14171D] border-[#232730] opacity-40'
                    }`}
                  >
                    <div className="text-[10px] font-mono uppercase text-[#60A5FA] mb-1">
                      AI Receptionist Replies
                    </div>
                    <p className="text-xs sm:text-sm text-[#E5E7EB] leading-relaxed">
                      &ldquo;{scenario.aiReply}&rdquo;
                    </p>
                  </div>
                </div>

                {/* Live System Execution Output */}
                <div className="lg:col-span-5 bg-[#101318] border border-[#232730] rounded p-4 flex flex-col justify-between gap-3">
                  <div>
                    <div className="text-[10px] font-mono uppercase text-[#9CA3AF] mb-2">
                      Live Background Sync
                    </div>
                    <div
                      className={`p-3 rounded border transition-all ${
                        activeStep >= 2
                          ? 'bg-[#14171D] border-[#3B82F6]/40'
                          : 'bg-[#14171D] border-[#232730] opacity-50'
                      }`}
                    >
                      <div className="text-xs font-semibold text-[#60A5FA]">
                        {scenario.step3Label}
                      </div>
                      <div className="text-[11px] text-[#9CA3AF] mt-0.5">{scenario.step3Detail}</div>
                    </div>
                  </div>

                  <div
                    className={`p-3.5 rounded border transition-all ${
                      activeStep >= 3
                        ? 'bg-[#10B981]/15 border-[#10B981]/50'
                        : 'bg-[#14171D] border-[#232730] opacity-45'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-xs font-bold text-[#34D399]">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>{scenario.outcomeTitle}</span>
                    </div>
                    <div className="text-[11px] text-[#D1D5DB] mt-1">{scenario.outcomeMeta}</div>
                  </div>
                </div>
              </div>

              {/* Direct Test Prompt Inside Visualizer */}
              <div className="mt-6 pt-5 border-t border-[#232730] flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-[#9CA3AF] text-center sm:text-left">
                  Want to hear this live right now? Unlock &amp; call our demo AI receptionist directly.
                </div>
                {isUnlocked ? (
                  <a
                    href={`tel:${BRAND_INFO.phone}`}
                    className="min-h-[44px] px-4 py-2 rounded-sm bg-[#10B981]/15 border border-[#10B981]/40 text-xs font-semibold text-[#34D399] hover:bg-[#10B981]/25 hover:text-white inline-flex items-center gap-2 whitespace-nowrap transition-colors"
                  >
                    <PhoneCall className="w-3.5 h-3.5 shrink-0" />
                    <span>Dial Live: {BRAND_INFO.phoneDisplay}</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => openDemoModal('ai-receptionist-simulator')}
                    className="min-h-[44px] px-4 py-2 rounded-sm bg-[#10B981]/15 border border-[#10B981]/40 text-xs font-semibold text-[#34D399] hover:bg-[#10B981]/25 hover:text-white inline-flex items-center gap-2 whitespace-nowrap transition-colors cursor-pointer"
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
        <section className="py-14 sm:py-20 border-b border-[#232730]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <div className="text-xs font-mono uppercase tracking-wider text-[#9CA3AF] mb-2">
                Optional Add-Ons
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F3F4F6]">
                Grow Further When Ready
              </h2>
              <p className="mt-2 text-sm text-[#9CA3AF]">
                Start with the AI Voice Receptionist, then add any of these modules anytime.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {ADDONS.map((addon) => {
                const Icon = addon.icon;
                return (
                  <div
                    key={addon.title}
                    className={`bg-[#14171D] border border-[#232730] ${addon.borderAccent} rounded-sm p-6 flex flex-col justify-between transition-colors`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className={`w-10 h-10 rounded bg-[#101318] border border-[#232730] flex items-center justify-center ${addon.accent}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[#6B7280]">
                          {addon.tag}
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-[#F3F4F6]">{addon.title}</h3>
                      <p className="mt-2 text-xs text-[#9CA3AF] leading-relaxed">
                        {addon.description}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleOpenSetup(`AI Receptionist + ${addon.title}`)}
                      className="mt-5 pt-4 border-t border-[#1E232E] text-xs font-semibold text-[#D1D5DB] hover:text-white inline-flex items-center gap-1.5 transition-colors cursor-pointer"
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

        {/* 5. SIMPLE CLOSING CTA */}
        <section className="py-14 sm:py-16">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
            <div className="p-8 sm:p-10 bg-[#14171D] border border-[#232730] rounded-sm">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#34D399] mb-3">
                <ShieldCheck className="w-4 h-4" />
                <span>READY IN DAYS • ZERO MISSED CALLS</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#F3F4F6]">
                Try the Live Demo Call Right Now
              </h2>
              <p className="mt-2 text-sm text-[#9CA3AF] max-w-lg mx-auto">
                Call our demo line to test the AI voice receptionist yourself, ask questions, and
                book a quick setup walkthrough.
              </p>

              <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
                {isUnlocked ? (
                  <a
                    href={`tel:${BRAND_INFO.phone}`}
                    className="min-h-[48px] px-6 py-3 rounded-sm bg-[#10B981] hover:bg-[#059669] text-[#0D0F12] font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <PhoneCall className="w-4 h-4 shrink-0" />
                    <span>{BRAND_INFO.phoneDisplay}</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => openDemoModal('ai-receptionist-bottom-cta')}
                    className="min-h-[48px] px-6 py-3 rounded-sm bg-[#10B981] hover:bg-[#059669] text-[#0D0F12] font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <PhoneCall className="w-4 h-4 shrink-0" />
                    <span>Unlock Demo Number</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => handleOpenSetup('24/7 AI Voice Receptionist Setup')}
                  className="min-h-[48px] px-6 py-3 rounded-sm bg-[#101318] hover:bg-[#1E232E] border border-[#232730] text-sm font-semibold text-[#F3F4F6] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Request Setup</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Clean Minimal Footer */}
      <footer className="border-t border-[#232730] bg-[#0D0F12] py-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-[#9CA3AF]">
            © 2026 {BRAND_INFO.name}
          </div>

          <SocialLinks variant="compact" />

          <Link href="/" className="text-xs text-[#60A5FA] hover:underline inline-flex items-center gap-1">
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
