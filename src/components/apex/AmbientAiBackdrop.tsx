'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import {
  Cpu,
  PhoneIncoming,
  CalendarCheck,
  TrendingUp,
  Database,
  Mic,
  Volume2,
  GitBranch,
} from 'lucide-react';

const WORKFLOW_BARS = [34, 62, 88, 48, 94, 68, 52, 84, 58, 76, 40, 70, 90, 56];

/**
 * Shared bright colorful ambient backdrop featuring gently blurred animated graphics
 * illustrating AI structure, live phone workflow, and verified results across the site.
 */
export default function AmbientAiBackdrop() {
  const pathname = usePathname();

  // Keep dedicated studio/video editor canvas neutral
  if (pathname?.startsWith('/shorts-studio')) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* Bright Colorful Social-Post Gradient Wash */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#F8FAFC] via-[#FFFFFF] to-[#EFF6FF]" />
      <div className="absolute -top-36 -left-28 w-[560px] h-[560px] rounded-full bg-sky-200/50 blur-[105px]" />
      <div className="absolute top-16 right-[-100px] w-[580px] h-[580px] rounded-full bg-emerald-200/50 blur-[110px]" />
      <div className="absolute bottom-[-130px] left-1/3 w-[640px] h-[460px] rounded-full bg-violet-100/55 blur-[115px]" />

      {/* Crisp Architectural Grid */}
      <div
        className="absolute inset-0 opacity-[0.38]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(148,163,184,0.13) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.13) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* GRAPHIC 1 (Top-Left, Mild Blur): Animated AI Structure & Neural Hub */}
      <div className="hidden md:block absolute top-24 left-[-30px] lg:left-6 xl:left-12 w-[310px] lg:w-[355px] -rotate-3 blur-[2.5px] opacity-60 apex-drift-slow">
        <div className="rounded-3xl bg-white/85 border border-sky-200/90 shadow-[0_20px_50px_-12px_rgba(37,99,235,0.18)] p-5 space-y-3.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-blue-600 animate-pulse" />
              <span className="text-[11px] font-mono font-bold text-slate-700 tracking-wider">
                AI STRUCTURE • NEURAL CORE
              </span>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-blue-100 text-[10px] font-mono font-semibold text-blue-700">
              SYNCED
            </span>
          </div>

          {/* Animated SVG AI Architecture Graph */}
          <svg viewBox="0 0 280 105" className="w-full h-24 overflow-visible" fill="none">
            <path
              d="M28 24 C 84 24, 92 52, 140 52 C 188 52, 196 24, 252 24"
              stroke="#3B82F6"
              strokeWidth="2.4"
              strokeDasharray="8 6"
              strokeLinecap="round"
              className="apex-svg-flow"
            />
            <path
              d="M28 82 C 84 82, 92 52, 140 52 C 188 52, 196 82, 252 82"
              stroke="#10B981"
              strokeWidth="2.4"
              strokeDasharray="8 6"
              strokeLinecap="round"
              className="apex-svg-flow"
            />
            <path
              d="M140 16 L 140 88"
              stroke="#8B5CF6"
              strokeWidth="2"
              strokeDasharray="5 5"
              className="apex-svg-flow"
            />
            <circle cx="28" cy="24" r="8" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
            <circle cx="28" cy="82" r="8" fill="#D1FAE5" stroke="#059669" strokeWidth="2" />
            <circle cx="140" cy="52" r="18" fill="#3B82F6" fillOpacity="0.14" stroke="#2563EB" strokeWidth="2" />
            <circle cx="140" cy="52" r="7" fill="#059669" />
            <circle cx="252" cy="24" r="8" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="2" />
            <circle cx="252" cy="82" r="8" fill="#D1FAE5" stroke="#059669" strokeWidth="2" />
          </svg>

          <div className="grid grid-cols-3 gap-2 text-[10px] font-mono">
            <div className="p-2 rounded-lg bg-sky-50 border border-sky-200 text-blue-700 font-semibold text-center">
              Voice AI
            </div>
            <div className="p-2 rounded-lg bg-violet-50 border border-violet-200 text-violet-700 font-semibold text-center">
              Logic Layer
            </div>
            <div className="p-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 font-semibold text-center">
              CRM Sync
            </div>
          </div>
        </div>
      </div>

      {/* GRAPHIC 2 (Top-Right, Mild Blur): Animated Phone System & Workflow */}
      <div className="hidden sm:block absolute top-24 right-[-24px] lg:right-8 xl:right-14 w-[310px] lg:w-[365px] rotate-4 blur-[2.5px] opacity-65 apex-drift-slow">
        <div className="relative rounded-[36px] bg-white/88 border-2 border-emerald-200/90 shadow-[0_24px_64px_-12px_rgba(16,185,129,0.22)] p-5">
          <div className="flex items-center justify-between mb-4">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-100/90 text-[10px] font-mono font-semibold text-emerald-700">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span>LIVE WORKFLOW</span>
            </span>
            <GitBranch className="w-4 h-4 text-emerald-600" />
            <span className="text-[11px] font-mono text-slate-500">0.46s</span>
          </div>

          <div className="relative flex items-center justify-center my-4 h-28">
            <span className="absolute w-28 h-28 rounded-full border border-emerald-300/70 animate-ping" />
            <span className="absolute w-22 h-22 rounded-full bg-emerald-100/75 border border-emerald-300/80" />
            <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center shadow-lg">
              <PhoneIncoming className="w-6 h-6" />
            </div>
          </div>

          {/* Animated Live Equalizer Spectrum */}
          <div className="flex items-center justify-center gap-1.5 h-10 px-3 py-1.5 rounded-2xl bg-slate-100/90 border border-slate-200/80 mb-4">
            {WORKFLOW_BARS.map((height, idx) => (
              <span
                key={idx}
                className={`w-1.5 rounded-full apex-bar-pulse ${
                  idx % 3 === 0 ? 'bg-emerald-500' : idx % 3 === 1 ? 'bg-sky-500' : 'bg-violet-400'
                }`}
                style={{
                  height: `${height}%`,
                  animationDelay: `${(idx * 140) % 1200}ms`,
                }}
              />
            ))}
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="h-9 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-500">
              <Mic className="w-4 h-4" />
            </div>
            <div className="h-9 rounded-xl bg-emerald-500/90 flex items-center justify-center text-white shadow-xs">
              <Volume2 className="w-4 h-4" />
            </div>
            <div className="h-9 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600">
              <CalendarCheck className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>

      {/* GRAPHIC 3 (Lower-Left, Mild Blur): Animated Verified Results Chart */}
      <div className="hidden lg:block absolute bottom-20 left-8 xl:left-16 w-[300px] -rotate-2 blur-[2.5px] opacity-55">
        <div className="rounded-2xl bg-white/85 border border-emerald-200/80 shadow-xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold text-emerald-700">
              <TrendingUp className="w-4 h-4" />
              <span>LIVE RESULTS METRICS</span>
            </div>
            <Database className="w-3.5 h-3.5 text-blue-600" />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="p-2.5 rounded-xl bg-emerald-50/90 border border-emerald-200">
              <div className="text-sm font-extrabold text-emerald-700">99.6%</div>
              <div className="text-[10px] font-mono text-slate-600">Calls Answered</div>
            </div>
            <div className="p-2.5 rounded-xl bg-blue-50/90 border border-blue-200">
              <div className="text-sm font-extrabold text-blue-700">+38%</div>
              <div className="text-[10px] font-mono text-slate-600">Booked Leads</div>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
              <div className="h-full w-[94%] rounded-full bg-gradient-to-r from-emerald-500 via-sky-500 to-blue-600 animate-pulse" />
            </div>
            <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
              <div className="h-full w-[82%] rounded-full bg-gradient-to-r from-blue-500 to-violet-500 animate-pulse" />
            </div>
          </div>
        </div>
      </div>

      {/* Animated Flowing Wave Horizon */}
      <svg
        viewBox="0 0 1440 220"
        className="absolute bottom-0 left-0 w-full h-44 sm:h-56 blur-[3px] opacity-50"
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
          strokeDasharray="10 8"
          className="apex-svg-flow"
        />
        <path
          d="M0,140 C260,190 480,95 720,145 C960,195 1200,105 1440,155"
          stroke="#3B82F6"
          strokeWidth="2"
          fill="none"
          strokeDasharray="8 8"
          className="apex-svg-flow"
        />
      </svg>
    </div>
  );
}
