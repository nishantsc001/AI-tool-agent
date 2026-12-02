'use client';

import React, { useState } from 'react';
import { ARCHITECTURE_PRINCIPLES } from '@/data/apexData';
import { ShieldCheck, GitCommit, Database, Lock, Server, Terminal, Cpu, ArrowRight } from 'lucide-react';

export default function ArchitectureSection() {
  const [activeTab, setActiveTab] = useState<number>(0);

  return (
    <section id="architecture-specs" className="py-20 md:py-28 border-b border-[#232730] bg-[#0D0F12]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#232730]">
          <div>
            <div className="inline-flex items-center gap-2 font-mono-code text-[11px] text-[#60A5FA] uppercase tracking-wider mb-2">
              <span>[INFRASTRUCTURE &amp; GOVERNANCE]</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#F3F4F6]">
              Institutional Architecture &amp; Security Baseline
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#9CA3AF] max-w-2xl">
              We engineer zero-lock-in digital operations. Every system is built on standard open
              protocols, transferring 100% root code ownership to your team upon completion.
            </p>
          </div>

          <div className="font-mono-code text-xs text-[#6B7280]">
            SECURITY MODEL: DEFENSE-IN-DEPTH // SOC2 TYPE II
          </div>
        </div>

        {/* 4 Architecture Principles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
          {ARCHITECTURE_PRINCIPLES.map((principle, idx) => (
            <div
              key={principle.code}
              className="p-6 bg-[#14171D] border border-[#232730] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-[#232730]">
                  <span className="font-mono-code text-[10px] text-[#60A5FA]">
                    [{principle.code}]
                  </span>
                  <span className="w-1.5 h-1.5 rounded-none bg-[#3B82F6]" />
                </div>

                <h3 className="text-sm font-semibold text-[#F3F4F6] mt-4">
                  {principle.title}
                </h3>

                <p className="mt-3 text-xs text-[#9CA3AF] leading-relaxed">
                  {principle.description}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-[#1E232E] font-mono-code text-[10px] text-[#6B7280] flex items-center justify-between">
                <span>AUDIT CONTROL</span>
                <span className="text-[#34D399]">COMPLIANT</span>
              </div>
            </div>
          ))}
        </div>

        {/* Visual Architecture Topology Diagram (Linear/Palantir styled) */}
        <div className="mt-10 border border-[#232730] bg-[#14171D] p-6 lg:p-8">
          <div className="flex items-center justify-between pb-4 border-b border-[#232730]">
            <span className="font-mono-code text-xs text-[#6B7280] uppercase">
              // END-TO-END TELEMETRY &amp; DATA PIPELINE TOPOLOGY
            </span>
            <span className="text-[10px] font-mono-code text-[#10B981]">
              [DETERMINISTIC EVENT LOOP]
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mt-6">
            {/* Node 1 */}
            <div className="p-4 bg-[#101318] border border-[#232730]">
              <div className="text-[10px] font-mono-code text-[#6B7280] mb-1">01. INGESTION</div>
              <div className="text-xs font-semibold text-[#F3F4F6]">SIP Trunk / Edge Webhook</div>
              <div className="text-[11px] font-mono-code text-[#9CA3AF] mt-2">
                PSTN / Twilio / Next.js Edge
              </div>
              <div className="mt-3 text-[10px] font-mono-code text-[#34D399]">
                Latency: &lt; 95ms
              </div>
            </div>

            {/* Node 2 */}
            <div className="p-4 bg-[#101318] border border-[#232730]">
              <div className="text-[10px] font-mono-code text-[#6B7280] mb-1">02. REASONING ENGINE</div>
              <div className="text-xs font-semibold text-[#F3F4F6]">Streaming Neural Pipeline</div>
              <div className="text-[11px] font-mono-code text-[#9CA3AF] mt-2">
                WebSocket VAD &amp; Context Router
              </div>
              <div className="mt-3 text-[10px] font-mono-code text-[#34D399]">
                Latency: &lt; 385ms
              </div>
            </div>

            {/* Node 3 */}
            <div className="p-4 bg-[#101318] border border-[#232730]">
              <div className="text-[10px] font-mono-code text-[#6B7280] mb-1">03. STATE SYNCHRONIZATION</div>
              <div className="text-xs font-semibold text-[#F3F4F6]">EHR / CRM Database Sync</div>
              <div className="text-[11px] font-mono-code text-[#9CA3AF] mt-2">
                Postgres / Dentrix / Salesforce
              </div>
              <div className="mt-3 text-[10px] font-mono-code text-[#34D399]">
                Idempotency: 100%
              </div>
            </div>

            {/* Node 4 */}
            <div className="p-4 bg-[#101318] border border-[#232730]">
              <div className="text-[10px] font-mono-code text-[#6B7280] mb-1">04. CLOSED ATTRIBUTION</div>
              <div className="text-xs font-semibold text-[#F3F4F6]">Server-Side Meta CAPI / OCT</div>
              <div className="text-[11px] font-mono-code text-[#9CA3AF] mt-2">
                Value-Based Ad Bidding Feedback
              </div>
              <div className="mt-3 text-[10px] font-mono-code text-[#34D399]">
                Match Quality: 9.2/10
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
