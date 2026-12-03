'use client';

import React, { useState, useEffect } from 'react';
import { X, ArrowRight, Zap, TrendingUp, PhoneCall, Globe, ShieldCheck } from 'lucide-react';

interface AnnouncementBarProps {
  onOpenConsultationModal?: () => void;
}

const DAILY_OFFERS: Record<number, string> = {
  0: '🌙 Weekend Special: Stop Missing After-Hours Inquiries — Lock In 25% Off Setup Before Monday',
  1: '🚀 Monday Kickstart: Start Your 14-Day AI Automation Trial + Free Custom Architecture Setup',
  2: '⚡ Tuesday Tech Boost: Book a 10-Min Demo Today & Lock In 20% Off Your First 3 Months',
  3: '📊 Mid-Week Clinic Audit: Free After-Hours Patient Lead Audit + ₹0 Onboarding Fee',
  4: '🔥 Thursday Growth Offer: Automate Your Front Desk — Get 1 Month FREE on Annual Deployment',
  5: '🎯 Friday Fast-Track: Deploy Before Monday — Free Custom AI Telephony & Booking Setup Included',
  6: '🌙 Weekend Special: Capture 30% More Weekend Leads — Lock In 25% Off System Setup Today',
};

export default function AnnouncementBar({ onOpenConsultationModal }: AnnouncementBarProps) {
  // Static default for Next.js prerender compliance, real-time day evaluated strictly in useEffect
  const [dayIndex, setDayIndex] = useState<number>(1);
  const [isDismissed, setIsDismissed] = useState<boolean>(false);

  useEffect(() => {
    // Dynamic client-side date evaluation
    setDayIndex(new Date().getDay());

    try {
      const dismissed = sessionStorage.getItem('apex_announcement_dismissed');
      if (dismissed === 'true') {
        setIsDismissed(true);
      }
    } catch {
      // sessionStorage not accessible
    }
  }, []);

  const handleDismiss = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsDismissed(true);
    try {
      sessionStorage.setItem('apex_announcement_dismissed', 'true');
    } catch {
      // ignore
    }
  };

  const handleClickBar = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    } else if (onOpenConsultationModal) {
      onOpenConsultationModal();
    } else {
      window.location.href = '/contact';
    }
  };

  if (isDismissed) {
    return null;
  }

  const currentOffer = DAILY_OFFERS[dayIndex] || DAILY_OFFERS[1];

  const TICKER_ITEMS = [
    {
      id: 'lead-growth',
      badge: 'UP TO +30% LEADS',
      badgeClass: 'text-emerald-700 bg-emerald-50 border-emerald-200',
      icon: TrendingUp,
      iconColor: 'text-emerald-600',
      text: 'Up to 30% more qualified patient & client leads captured with automated response architecture',
      cta: 'View System',
    },
    {
      id: 'voice-agents',
      badge: 'LIVE AI DEMO',
      badgeClass: 'text-blue-700 bg-blue-50 border-blue-200',
      icon: PhoneCall,
      iconColor: 'text-blue-600',
      text: 'Test our 24/7 AI Voice Receptionist live — unlock instant demo call access & live appointment booking',
      cta: 'Unlock AI Demo',
    },
    {
      id: 'web-conversion',
      badge: 'HIGH-CONVERTING WEB',
      badgeClass: 'text-amber-700 bg-amber-50 border-amber-200',
      icon: Globe,
      iconColor: 'text-amber-600',
      text: 'How engineered headless architecture & sub-second page speeds lift visitor conversion rates by 2.4x',
      cta: 'Case Study',
    },
    {
      id: 'daily-protocol',
      badge: 'SPECIAL PROTOCOL',
      badgeClass: 'text-violet-700 bg-violet-50 border-violet-200',
      icon: Zap,
      iconColor: 'text-violet-600',
      text: currentOffer,
      cta: 'Claim Offer',
    },
    {
      id: 'ad-attribution',
      badge: 'CAPI & ADS ATTRIBUTION',
      badgeClass: 'text-cyan-700 bg-cyan-50 border-cyan-200',
      icon: ShieldCheck,
      iconColor: 'text-cyan-600',
      text: 'Closed-loop Meta CAPI & database sync drops customer acquisition CPA by up to 44%',
      cta: 'Explore Setup',
    },
  ];

  return (
    <div
      role="banner"
      aria-label="Institutional Technical & Daily Announcements"
      onClick={handleClickBar}
      className="relative w-full h-[28px] sm:h-[30px] bg-gradient-to-r from-[#EFF6FF] via-[#ECFDF5] to-[#F5F3FF] text-slate-700 overflow-hidden border-b border-slate-200/80 cursor-pointer select-none transition-colors duration-200 pause-on-hover group"
    >
      {/* Edge gradient fade masks for seamless horizontal flow */}
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-8 sm:w-16 bg-gradient-to-r from-[#EFF6FF] via-[#EFF6FF]/80 to-transparent z-10" />
      <div className="pointer-events-none absolute right-7 sm:right-10 top-0 bottom-0 w-8 sm:w-16 bg-gradient-to-l from-[#F5F3FF] via-[#F5F3FF]/80 to-transparent z-10" />

      {/* Scrolling Track (2 identical sets for seamless continuous marquee loop) */}
      <div
        className="h-full flex items-center animate-marquee-continuous"
        style={{ animationDuration: '46s' }}
      >
        {/* Track Set A */}
        <div className="flex items-center shrink-0">
          {TICKER_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={`track-a-${item.id}`}
                className="flex items-center shrink-0 px-3 sm:px-4 space-x-2"
              >
                {/* Monospaced Technical Micro-Badge */}
                <span
                  className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-[3px] font-mono text-[9.5px] font-semibold tracking-wider uppercase border ${item.badgeClass}`}
                >
                  <Icon className="w-2.5 h-2.5 shrink-0" />
                  <span>{item.badge}</span>
                </span>

                {/* Announcement Headline / Stat */}
                <span
                  suppressHydrationWarning
                  className="text-[11px] sm:text-[11.5px] font-medium text-slate-700 tracking-tight whitespace-nowrap group-hover:text-slate-950 transition-colors"
                >
                  {item.text}
                </span>

                {/* Micro Action Pill */}
                <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-[3px] bg-white hover:bg-slate-50 text-[10px] font-mono text-slate-700 border border-slate-200 transition-colors whitespace-nowrap ml-1">
                  <span>{item.cta}</span>
                  <ArrowRight className="w-2.5 h-2.5 text-slate-500 group-hover:translate-x-0.5 transition-transform" />
                </span>

                {/* Geometric Hairline Separator */}
                <span className="text-slate-400 text-[10px] font-serif px-2 opacity-70">
                  ✦
                </span>
              </div>
            );
          })}
        </div>

        {/* Track Set B (Duplicate for continuous loop) */}
        <div className="flex items-center shrink-0" aria-hidden="true">
          {TICKER_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={`track-b-${item.id}`}
                className="flex items-center shrink-0 px-3 sm:px-4 space-x-2"
              >
                {/* Monospaced Technical Micro-Badge */}
                <span
                  className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-[3px] font-mono text-[9.5px] font-semibold tracking-wider uppercase border ${item.badgeClass}`}
                >
                  <Icon className="w-2.5 h-2.5 shrink-0" />
                  <span>{item.badge}</span>
                </span>

                {/* Announcement Headline / Stat */}
                <span
                  suppressHydrationWarning
                  className="text-[11px] sm:text-[11.5px] font-medium text-slate-700 tracking-tight whitespace-nowrap group-hover:text-slate-950 transition-colors"
                >
                  {item.text}
                </span>

                {/* Micro Action Pill */}
                <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-[3px] bg-white hover:bg-slate-50 text-[10px] font-mono text-slate-700 border border-slate-200 transition-colors whitespace-nowrap ml-1">
                  <span>{item.cta}</span>
                  <ArrowRight className="w-2.5 h-2.5 text-slate-500 group-hover:translate-x-0.5 transition-transform" />
                </span>

                {/* Geometric Hairline Separator */}
                <span className="text-slate-400 text-[10px] font-serif px-2 opacity-70">
                  ✦
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Subtle Dismiss Button (Pinned cleanly to far right) */}
      <div className="absolute right-1 sm:right-2 top-1/2 -translate-y-1/2 z-20 flex items-center pl-1 bg-white/80 backdrop-blur-xs rounded">
        <button
          type="button"
          onClick={handleDismiss}
          className="w-4.5 h-4.5 rounded-[3px] bg-transparent hover:bg-slate-200 text-slate-500 hover:text-slate-900 flex items-center justify-center transition-colors border border-transparent focus:outline-none focus:ring-1 focus:ring-slate-400"
          title="Dismiss announcement bar"
          aria-label="Close announcement bar"
        >
          <X className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}
