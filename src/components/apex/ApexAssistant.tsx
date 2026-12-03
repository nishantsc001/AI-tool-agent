'use client';

import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { X } from 'lucide-react';
import { useFloatingPosition } from './useFloatingPosition';
import ApexChatWindow from './ApexChatWindow';

const GREETINGS = [
  'Need help choosing the right AI receptionist?',
  'Want to see how automatic appointment booking works?',
  'Curious how your business can answer calls 24/7?',
];

const GREETING_DISMISS_KEY = 'apex_greeting_dismissed_v1';

/**
 * APEX — Intelligent Floating Website Assistant.
 * Renders a futuristic moving capsule (`✦ APEX ●`), non-intrusive speech greetings,
 * and an interactive AI chat panel matched to both light (/ai-receptionist) and dark site surfaces.
 */
export default function ApexAssistant() {
  const pathname = usePathname();
  const isLightSurface = Boolean(pathname?.startsWith('/ai-receptionist'));

  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const [greetingVisible, setGreetingVisible] = useState(false);
  const [greetingIndex, setGreetingIndex] = useState(0);
  const [greetingsDismissed, setGreetingsDismissed] = useState(false);

  const { coords, isRightHalf, isBottomHalf, isMobile, reducedMotion } =
    useFloatingPosition({
      capsuleWidth: 128,
      capsuleHeight: 46,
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

  // Occasionally surface intelligent greeting bubbles when idle & not dismissed
  useEffect(() => {
    if (greetingsDismissed || isOpen || pathname?.startsWith('/shorts-studio')) {
      setGreetingVisible(false);
      return;
    }

    const initialTimer = setTimeout(() => {
      setGreetingVisible(true);
    }, 4500);

    const cycleTimer = setInterval(() => {
      setGreetingIndex((prev) => (prev + 1) % GREETINGS.length);
      setGreetingVisible(true);
    }, 28000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(cycleTimer);
    };
  }, [greetingsDismissed, isOpen, pathname]);

  // Keep full-screen video editor clear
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
  };

  // Fallback safe corner during SSR before client viewport measurement
  const capsuleStyle: React.CSSProperties = coords
    ? {
        left: `${coords.left}px`,
        top: `${coords.top}px`,
        transition: reducedMotion
          ? 'none'
          : 'left 1.15s cubic-bezier(0.22, 1, 0.36, 1), top 1.15s cubic-bezier(0.22, 1, 0.36, 1)',
      }
    : {
        right: '24px',
        bottom: '24px',
      };

  const bubbleAlignX = isRightHalf ? 'right-0' : 'left-0';
  const bubbleAlignY = isBottomHalf ? 'bottom-full mb-3' : 'top-full mt-3';

  return (
    <div data-apex-assistant="true" className="print:hidden font-sans">
      {/* Moving Floating Capsule & Speech Bubble Container */}
      {!isOpen && (
        <div
          style={capsuleStyle}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className="fixed z-50 select-none"
        >
          {/* Occasional Intelligent Greeting Speech Bubble */}
          {greetingVisible && !greetingsDismissed && (
            <div
              onClick={handleOpenChat}
              role="status"
              className={`absolute ${bubbleAlignY} ${bubbleAlignX} w-60 sm:w-64 p-3 pr-7 rounded-2xl border backdrop-blur-xl cursor-pointer transition-all duration-300 apex-msg-enter ${
                isLightSurface
                  ? 'bg-white/95 border-blue-200/90 text-[#0F172A] shadow-[0_12px_32px_-8px_rgba(37,99,235,0.2)]'
                  : 'bg-[#111622]/95 border-[#2E3A54] text-[#F1F5F9] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.65),0_0_20px_rgba(56,189,248,0.16)]'
              }`}
            >
              <p className="text-[11px] sm:text-xs font-medium leading-snug">
                {GREETINGS[greetingIndex]}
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

          {/* Futuristic Glass Capsule: ✦ APEX ● */}
          <div className={isHovered || reducedMotion ? '' : 'apex-float'}>
            <button
              type="button"
              onClick={handleOpenChat}
              aria-label="Open APEX AI Assistant"
              title="Ask APEX — AI Receptionist & Automation Guide"
              className={`group relative flex items-center justify-center gap-2.5 h-[46px] px-4 rounded-full border backdrop-blur-xl transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                isLightSurface
                  ? 'bg-white/88 hover:bg-white border-blue-300/80 hover:border-cyan-500/80 text-[#0F172A] shadow-[0_10px_28px_-6px_rgba(37,99,235,0.28),0_0_18px_rgba(139,92,246,0.16)] hover:shadow-[0_14px_34px_-6px_rgba(6,182,212,0.35),0_0_24px_rgba(139,92,246,0.28)]'
                  : 'bg-[#101521]/88 hover:bg-[#141B2B]/95 border-[#38BDF8]/45 hover:border-[#8B5CF6]/70 text-[#F8FAFC] shadow-[0_10px_30px_-6px_rgba(0,0,0,0.65),0_0_22px_rgba(59,130,246,0.32)] hover:shadow-[0_12px_36px_-6px_rgba(6,182,212,0.45),0_0_28px_rgba(139,92,246,0.38)]'
              }`}
            >
              {/* Soft Blue / Cyan / Purple Glow Halo */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-1 rounded-full bg-gradient-to-r from-[#3B82F6]/30 via-[#06B6D4]/25 to-[#8B5CF6]/30 blur-md opacity-75 group-hover:opacity-100 transition-opacity"
              />

              {/* Animated AI Sparkle */}
              <span
                aria-hidden="true"
                className="relative z-10 text-sm leading-none bg-gradient-to-tr from-[#3B82F6] via-[#06B6D4] to-[#8B5CF6] bg-clip-text text-transparent font-bold apex-sparkle"
              >
                ✦
              </span>

              {/* Clean Brand Label */}
              <span className="relative z-10 text-xs font-extrabold tracking-[0.16em]">
                APEX
              </span>

              {/* Live Green Online Dot */}
              <span className="relative z-10 flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
                {!reducedMotion && (
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
                )}
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#10B981]" />
              </span>
            </button>
          </div>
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
