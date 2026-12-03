'use client';

import React, { useState } from 'react';
import { ARCHITECTURE_PRINCIPLES } from '@/data/apexData';
import { ShieldCheck, GitCommit, Database, Lock, Server, Terminal, Cpu, ArrowRight } from 'lucide-react';

export default function ArchitectureSection() {
  return (
    <section id="architecture-specs" className="py-20 md:py-28 border-b border-slate-200/80 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-slate-200">
          <div>
            <div className="inline-flex items-center gap-2 font-mono-code text-[11px] text-[#2563EB] uppercase tracking-wider mb-2">
              <span>[INFRASTRUCTURE &amp; GOVERNANCE]</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#0F172A]">
              Institutional Architecture &amp; Security Baseline
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#475569] max-w-2xl">
              We engineer zero-lock-in digital operations. Every system is built on standard open
              protocols, transferring 100% root code ownership to your team upon completion.
            </p>
          </div>

          <div className="font-mono-code text-xs text-[#64748B]">
            SECURITY MODEL: DEFENSE-IN-DEPTH // SOC2 TYPE II
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
          {ARCHITECTURE_PRINCIPLES.map((principle) => (
            <div
              key={principle.code}
              className="p-6 bg-white/90 backdrop-blur-md border border-slate-200 rounded-2xl flex flex-col justify-between shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <span className="font-mono-code text-[10px] text-[#2563EB] font-semibold">
                    [{principle.code}]
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
                </div>

                <h3 className="text-sm font-semibold text-[#0F172A] mt-4">
                  {principle.title}
                </h3>

                <p className="mt-3 text-xs text-[#475569] leading-relaxed">
                  {principle.description}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-slate-100 font-mono-code text-[10px] text-[#64748B] flex items-center justify-between">
                <span>AUDIT CONTROL</span>
                <span className="text-[#059669] font-semibold">COMPLIANT</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 border border-slate-200 bg-white/92 backdrop-blur-md rounded-2xl p-6 lg:p-8 shadow-sm">
          <div className="flex items-center justify-between pb-4 border-b border-slate-200">
            <span className="font-mono-code text-xs text-[#64748B] uppercase">
              // END-TO-END TELEMETRY &amp; DATA PIPELINE TOPOLOGY
            </span>
            <span className="text-[10px] font-mono-code text-[#059669] font-semibold">
              [DETERMINISTIC EVENT LOOP]
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mt-6">
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
              <div className="text-[10px] font-mono-code text-[#64748B] mb-1">01. INGESTION</div>
              <div className="text-xs font-semibold text-[#0F172A]">SIP Trunk / Edge Webhook</div>
              <div className="text-[11px] font-mono-code text-[#475569] mt-2">
                PSTN / Twilio / Next.js Edge
              </div>
              <div className="mt-3 text-[10px] font-mono-code text-[#059669] font-semibold">
                Latency: &lt; 95ms
              </div>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
              <div className="text-[10px] font-mono-code text-[#64748B] mb-1">02. REASONING ENGINE</div>
              <div className="text-xs font-semibold text-[#0F172A]">Streaming Neural Pipeline</div>
              <div className="text-[11px] font-mono-code text-[#475569] mt-2">
                WebSocket VAD &amp; Context Router
              </div>
              <div className="mt-3 text-[10px] font-mono-code text-[#059669] font-semibold">
                Latency: &lt; 385ms
              </div>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
              <div className="text-[10px] font-mono-code text-[#64748B] mb-1">03. STATE SYNCHRONIZATION</div>
              <div className="text-xs font-semibold text-[#0F172A]">EHR / CRM Database Sync</div>
              <div className="text-[11px] font-mono-code text-[#475569] mt-2">
                Postgres / Dentrix / Salesforce
              </div>
              <div className="mt-3 text-[10px] font-mono-code text-[#059669] font-semibold">
                Idempotency: 100%
              </div>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
              <div className="text-[10px] font-mono-code text-[#64748B] mb-1">04. CLOSED ATTRIBUTION</div>
              <div className="text-xs font-semibold text-[#0F172A]">Server-Side Meta CAPI / OCT</div>
              <div className="text-[11px] font-mono-code text-[#475569] mt-2">
                Value-Based Ad Bidding Feedback
              </div>
              <div className="mt-3 text-[10px] font-mono-code text-[#059669] font-semibold">
                Match Quality: 9.2/10
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
