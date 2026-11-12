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
      badgeClass: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/25',
      icon: TrendingUp,
      iconColor: 'text-emerald-400',
      text: 'Up to 30% more qualified patient & client leads captured with automated response architecture',
      cta: 'View System',
    },
    {
      id: 'voice-agents',
      badge: 'AI VOICE IMPACT',
      badgeClass: 'text-blue-400 bg-blue-500/10 border-blue-500/25',
      icon: PhoneCall,
      iconColor: 'text-blue-400',
      text: 'Sub-480ms conversational AI voice agents eliminate 99.4% of missed after-hours inquiries & patient drop-off',
      cta: 'Hear Voice Demo',
    },
    {
      id: 'web-conversion',
      badge: 'HIGH-CONVERTING WEB',
      badgeClass: 'text-amber-400 bg-amber-500/10 border-amber-500/25',
      icon: Globe,
      iconColor: 'text-amber-400',
      text: 'How engineered headless architecture & sub-second page speeds lift visitor conversion rates by 2.4x',
      cta: 'Case Study',
    },
    {
      id: 'daily-protocol',
      badge: 'SPECIAL PROTOCOL',
      badgeClass: 'text-purple-400 bg-purple-500/10 border-purple-500/25',
      icon: Zap,
      iconColor: 'text-purple-400',
      text: currentOffer,
      cta: 'Claim Offer',
    },
    {
      id: 'ad-attribution',
      badge: 'CAPI & ADS ATTRIBUTION',
      badgeClass: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/25',
      icon: ShieldCheck,
      iconColor: 'text-cyan-400',
      text: 'Closed-loop Meta CAPI & database sync drops customer acquisition CPA by up to 44%',
      cta: 'Explore Setup',
    },
  ];

  return (
    <div
      role="banner"
      aria-label="Institutional Technical & Daily Announcements"
      onClick={handleClickBar}
      className="relative w-full h-[28px] sm:h-[30px] bg-[#07090D] text-zinc-300 overflow-hidden border-b border-[#1E232E] cursor-pointer select-none transition-colors duration-200 pause-on-hover hover:bg-[#0B0E14] group"
    >
      {/* Edge gradient fade masks for seamless horizontal flow */}
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-8 sm:w-16 bg-gradient-to-r from-[#07090D] via-[#07090D]/80 to-transparent z-10" />
      <div className="pointer-events-none absolute right-7 sm:right-10 top-0 bottom-0 w-8 sm:w-16 bg-gradient-to-l from-[#07090D] via-[#07090D]/80 to-transparent z-10" />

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
                  className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-[2px] font-mono text-[9.5px] font-semibold tracking-wider uppercase border ${item.badgeClass}`}
                >
                  <Icon className="w-2.5 h-2.5 shrink-0" />
                  <span>{item.badge}</span>
                </span>

                {/* Announcement Headline / Stat */}
                <span
                  suppressHydrationWarning
                  className="text-[11px] sm:text-[11.5px] font-medium text-zinc-200 tracking-tight whitespace-nowrap group-hover:text-white transition-colors"
                >
                  {item.text}
                </span>

                {/* Micro Action Pill */}
                <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-[2px] bg-[#141820] hover:bg-[#1F2736] text-[10px] font-mono text-zinc-300 hover:text-white border border-[#232730] transition-colors whitespace-nowrap ml-1">
                  <span>{item.cta}</span>
                  <ArrowRight className="w-2.5 h-2.5 text-zinc-400 group-hover:translate-x-0.5 transition-transform" />
                </span>

                {/* Geometric Hairline Separator */}
                <span className="text-[#3A4252] text-[10px] font-serif px-2 opacity-70">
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
                  className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-[2px] font-mono text-[9.5px] font-semibold tracking-wider uppercase border ${item.badgeClass}`}
                >
                  <Icon className="w-2.5 h-2.5 shrink-0" />
                  <span>{item.badge}</span>
                </span>

                {/* Announcement Headline / Stat */}
                <span
                  suppressHydrationWarning
                  className="text-[11px] sm:text-[11.5px] font-medium text-zinc-200 tracking-tight whitespace-nowrap group-hover:text-white transition-colors"
                >
                  {item.text}
                </span>

                {/* Micro Action Pill */}
                <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-[2px] bg-[#141820] hover:bg-[#1F2736] text-[10px] font-mono text-zinc-300 hover:text-white border border-[#232730] transition-colors whitespace-nowrap ml-1">
                  <span>{item.cta}</span>
                  <ArrowRight className="w-2.5 h-2.5 text-zinc-400 group-hover:translate-x-0.5 transition-transform" />
                </span>

                {/* Geometric Hairline Separator */}
                <span className="text-[#3A4252] text-[10px] font-serif px-2 opacity-70">
                  ✦
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Subtle Dismiss Button (Pinned cleanly to far right) */}
      <div className="absolute right-1 sm:right-2 top-1/2 -translate-y-1/2 z-20 flex items-center pl-1 bg-[#07090D]/90 backdrop-blur-xs">
        <button
          type="button"
          onClick={handleDismiss}
          className="w-4.5 h-4.5 rounded-[2px] bg-transparent hover:bg-[#1E232E] text-zinc-400 hover:text-white flex items-center justify-center transition-colors border border-transparent hover:border-[#2D3748] focus:outline-none focus:ring-1 focus:ring-zinc-500"
          title="Dismiss announcement bar"
          aria-label="Close announcement bar"
        >
          <X className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}
