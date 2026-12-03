'use client';

import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { X } from 'lucide-react';
import { useFloatingPosition, AssistantContextZone } from './useFloatingPosition';
import ApexChatWindow from './ApexChatWindow';
import { trackEvent } from '@/lib/analytics';

const CONTEXT_GREETINGS: Record<Exclude<AssistantContextZone, null>, string> = {
  pricing: 'Questions about pricing plans or unlocking rates?',
  demo: 'Want to see how the 24/7 AI receptionist answers live?',
  estimator: 'Need help estimating your call or ROI savings?',
  contact: 'Prefer instant answers here instead of filling a form?',
};

const GREETING_DISMISS_KEY = 'apex_greeting_dismissed_v1';

/**
 * APEX — Floating Website Logo Chat Icon & Assistant.
 * Renders only the glowing website logo emblem (no label text) with a calm slow-interval
 * glitch pulse, and moves near high-intent segments (pricing, demo, estimator, contact)
 * only when the visitor is viewing them.
 */
export default function ApexAssistant() {
  const pathname = usePathname();
  const isLightSurface = !pathname?.startsWith('/shorts-studio');

  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const [greetingVisible, setGreetingVisible] = useState(false);
  const [greetingsDismissed, setGreetingsDismissed] = useState(false);

  const { coords, activeContext, isRightHalf, isBottomHalf, isMobile, reducedMotion } =
    useFloatingPosition({
      capsuleWidth: 56,
      capsuleHeight: 56,
      paused: isOpen || isHovered || isFocused,
    });

  // Restore dismissal state cleanly for the session
  useEffect(() => {
    try {
      if (sessionStorage.getItem(GREETING_DISMISS_KEY) === '1') {
        setGreetingsDismissed(true);
      }
    } catch {
      // sessionStorage unavailable
    }
  }, []);

  // Show contextual speech bubble only when visitor reaches pricing, demo, estimator, or contact
  useEffect(() => {
    if (greetingsDismissed || isOpen || !activeContext || pathname?.startsWith('/shorts-studio')) {
      setGreetingVisible(false);
      return;
    }

    const timer = setTimeout(() => {
      setGreetingVisible(true);
    }, 900);

    return () => clearTimeout(timer);
  }, [activeContext, greetingsDismissed, isOpen, pathname]);

  if (pathname?.startsWith('/shorts-studio')) {
    return null;
  }

  const handleDismissGreeting = (e: React.MouseEvent) => {
    e.stopPropagation();
    setGreetingVisible(false);
    setGreetingsDismissed(true);
    try {
      sessionStorage.setItem(GREETING_DISMISS_KEY, '1');
    } catch {
      // ignore
    }
  };

  const handleOpenChat = () => {
    setGreetingVisible(false);
    setIsOpen(true);
    trackEvent('apex_assistant_opened', {
      context: activeContext || 'general',
      path: pathname || '/',
    });
  };

  const iconStyle: React.CSSProperties = coords
    ? {
        left: `${coords.left}px`,
        top: `${coords.top}px`,
        transition: reducedMotion
          ? 'none'
          : 'left 0.9s cubic-bezier(0.22, 1, 0.36, 1), top 0.9s cubic-bezier(0.22, 1, 0.36, 1)',
      }
    : {
        right: '24px',
        bottom: '24px',
      };

  const bubbleAlignX = isRightHalf ? 'right-0' : 'left-0';
  const bubbleAlignY = isBottomHalf ? 'bottom-full mb-3' : 'top-full mt-3';

  return (
    <div data-apex-assistant="true" className="print:hidden font-sans">
      {/* Glowing Website Logo Chat Icon */}
      {!isOpen && (
        <div
          style={iconStyle}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className="fixed z-50 select-none"
        >
          {/* Contextual Prompt Only Inside Relevant Sections (Pricing / Demo / Estimator / Contact) */}
          {greetingVisible && !greetingsDismissed && activeContext && (
            <div
              onClick={handleOpenChat}
              role="status"
              className={`absolute ${bubbleAlignY} ${bubbleAlignX} w-56 sm:w-64 p-3 pr-7 rounded-2xl border backdrop-blur-xl cursor-pointer transition-all duration-300 apex-msg-enter ${
                isLightSurface
                  ? 'bg-white/95 border-blue-200/90 text-[#0F172A] shadow-[0_12px_32px_-8px_rgba(37,99,235,0.2)]'
                  : 'bg-[#111622]/95 border-[#2E3A54] text-[#F1F5F9] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.65),0_0_20px_rgba(56,189,248,0.16)]'
              }`}
            >
              <p className="text-[11px] sm:text-xs font-medium leading-snug">
                {CONTEXT_GREETINGS[activeContext]}
              </p>
              <button
                type="button"
                onClick={handleDismissGreeting}
                aria-label="Dismiss greeting"
                className={`absolute top-2 right-2 w-5 h-5 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                  isLightSurface
                    ? 'text-slate-400 hover:bg-slate-100 hover:text-slate-700'
                    : 'text-[#64748B] hover:bg-white/10 hover:text-white'
                }`}
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          )}

          {/* Logo-Only Glowing Chat Trigger with Slow-Interval Subtle Glitch */}
          <button
            type="button"
            onClick={handleOpenChat}
            aria-label="Open APEX AI Assistant"
            title="Chat with APEX AI Assistant"
            className={`group relative flex items-center justify-center w-14 h-14 rounded-full border backdrop-blur-xl transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
              isLightSurface
                ? 'bg-white/92 hover:bg-white border-blue-300/80 hover:border-cyan-500 shadow-[0_8px_28px_rgba(37,99,235,0.28),0_0_18px_rgba(139,92,246,0.2)] hover:shadow-[0_10px_34px_rgba(6,182,212,0.4),0_0_24px_rgba(139,92,246,0.3)]'
                : 'bg-[#14171D]/92 hover:bg-[#1A202C] border-[#3B82F6]/60 hover:border-[#34D399] shadow-[0_0_24px_rgba(59,130,246,0.45)] hover:shadow-[0_0_32px_rgba(16,185,129,0.55)]'
            }`}
          >
            {/* Slow Breathing Glow Halo */}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute -inset-1.5 rounded-full bg-gradient-to-tr from-[#3B82F6]/45 via-[#06B6D4]/35 to-[#8B5CF6]/45 blur-md ${
                reducedMotion ? 'opacity-80' : 'apex-slow-glow'
              }`}
            />

            {/* Website Logo Emblem Only + Slow-Interval Subtle Glitch */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo-icon.svg"
              alt="Apex & Core Assistant"
              className={`relative z-10 w-8 h-8 object-contain transition-transform duration-300 group-hover:scale-105 ${
                reducedMotion ? '' : 'apex-slow-glitch'
              }`}
            />

            {/* Tiny Online Status Dot (No Text) */}
            <span
              aria-hidden="true"
              className={`absolute top-0 right-0 z-20 flex h-3 w-3`}
            >
              {!reducedMotion && (
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-70" />
              )}
              <span
                className={`relative inline-flex rounded-full h-3 w-3 bg-[#10B981] ring-2 ${
                  isLightSurface ? 'ring-white' : 'ring-[#0D0F12]'
                }`}
              />
            </span>
          </button>
        </div>
      )}

      {/* Docked Chat Interface */}
      <div
        className={`fixed z-50 transition-all duration-300 ${
          isMobile
            ? 'inset-x-3 bottom-3 flex justify-center'
            : `${isRightHalf ? 'right-6' : 'left-6'} ${isBottomHalf ? 'bottom-6' : 'top-24'}`
        } ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
      >
        <ApexChatWindow
          isOpen={isOpen}
          isLightSurface={isLightSurface}
          onMinimize={() => setIsOpen(false)}
          onClose={() => setIsOpen(false)}
        />
      </div>
    </div>
  );
}
