'use client';

import React, { useState, useEffect } from 'react';
import { X, Sparkles, ArrowRight } from 'lucide-react';

interface AnnouncementBarProps {
  onOpenConsultationModal?: () => void;
}

const DAILY_OFFERS: Record<number, string> = {
  0: '🌙 Weekend Special: Stop Missing After-Hours Patient Inquiries — Lock In 25% Off Setup Before Monday!',
  1: '🚀 Monday Kickstart: Start Your FREE 14-Day AI Clinic Automation Trial + Free Custom Setup!',
  2: '⚡ Tuesday Tech Boost: Book a 10-Min Demo Today & Get 20% Off Your First 3 Months!',
  3: '🦷 Mid-Week Clinic Special: Free After-Hours Patient Lead Audit + ₹0 Onboarding Fee!',
  4: '🔥 Thursday Growth Offer: Automate Your Front Desk — Get 1 Month FREE on Annual Plans!',
  5: '🎯 Friday Fast-Track: Go Live Before Monday! Free Custom AI Chat & Booking Setup Included.',
  6: '🌙 Weekend Special: Capture 30% More Weekend Leads — Lock In 25% Off Setup Today!',
};

export default function AnnouncementBar({ onOpenConsultationModal }: AnnouncementBarProps) {
  // Static default for Next.js prerender compliance, real-time day synced in useEffect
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

  return (
    <div
      role="banner"
      aria-label="Daily Special Announcement"
      onClick={handleClickBar}
      className="relative w-full h-[38px] sm:h-[40px] bg-gradient-to-r from-[#1E1B4B] via-[#581C87] via-[#2563EB] to-[#0E7490] animate-gradient-flow text-white overflow-hidden border-b border-white/15 cursor-pointer select-none transition-all duration-300 pause-on-hover group shadow-md"
    >
      {/* Left and right subtle fade masks for smooth entry/exit */}
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-8 sm:w-16 bg-gradient-to-r from-[#1E1B4B]/80 to-transparent z-10" />
      <div className="pointer-events-none absolute right-8 sm:right-12 top-0 bottom-0 w-8 sm:w-16 bg-gradient-to-l from-[#0E7490]/80 to-transparent z-10" />

      {/* Scrolling Track (2 identical sets for seamless infinite loop) */}
      <div className="h-full flex items-center animate-marquee-continuous">
        {/* Set A */}
        <div className="flex items-center shrink-0">
          {[...Array(3)].map((_, i) => (
            <div key={`set-a-${i}`} className="flex items-center shrink-0 px-4 sm:px-6">
              <span suppressHydrationWarning className="text-xs sm:text-[13px] font-semibold text-white tracking-wide flex items-center gap-1.5 drop-shadow-sm whitespace-nowrap">
                <span suppressHydrationWarning>{currentOffer}</span>
              </span>
              <span className="mx-4 text-[#38BDF8] text-xs font-serif opacity-80">✦</span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/20 hover:bg-white/30 text-[10px] font-bold text-white border border-white/25 uppercase tracking-wider whitespace-nowrap">
                <span>Book Demo</span>
                <ArrowRight className="w-2.5 h-2.5" />
              </span>
              <span className="mx-4 text-[#A78BFA] text-xs font-serif opacity-80">✦</span>
            </div>
          ))}
        </div>

        {/* Set B (Duplicate for continuous seamless scroll) */}
        <div className="flex items-center shrink-0">
          {[...Array(3)].map((_, i) => (
            <div key={`set-b-${i}`} className="flex items-center shrink-0 px-4 sm:px-6">
              <span suppressHydrationWarning className="text-xs sm:text-[13px] font-semibold text-white tracking-wide flex items-center gap-1.5 drop-shadow-sm whitespace-nowrap">
                <span suppressHydrationWarning>{currentOffer}</span>
              </span>
              <span className="mx-4 text-[#38BDF8] text-xs font-serif opacity-80">✦</span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/20 hover:bg-white/30 text-[10px] font-bold text-white border border-white/25 uppercase tracking-wider whitespace-nowrap">
                <span>Book Demo</span>
                <ArrowRight className="w-2.5 h-2.5" />
              </span>
              <span className="mx-4 text-[#A78BFA] text-xs font-serif opacity-80">✦</span>
            </div>
          ))}
        </div>
      </div>

      {/* Dismiss Button (Pinned on far right) */}
      <div className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 z-20 flex items-center pl-2">
        <button
          type="button"
          onClick={handleDismiss}
          className="w-5 h-5 rounded-full bg-black/30 hover:bg-black/60 text-white/80 hover:text-white flex items-center justify-center transition-colors border border-white/20 focus:outline-none focus:ring-1 focus:ring-white"
          title="Dismiss announcement"
          aria-label="Close announcement bar"
        >
          <X className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}
