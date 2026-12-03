'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { BRAND_INFO } from '@/data/apexData';
import SocialLinks from '@/components/apex/SocialLinks';
import { useDemoAccess } from '@/components/apex/DemoAccessProvider';
import { ShieldCheck, ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onOpenConsultationModal: () => void;
}

export default function Footer({ onOpenConsultationModal }: FooterProps) {
  const [currentYear, setCurrentYear] = useState<number>(2026);
  const { isUnlocked, openDemoModal } = useDemoAccess();

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-white/90 backdrop-blur-md border-t border-slate-200 text-[#475569] text-xs">
      {/* Compliance Strip */}
      <div className="border-b border-slate-200/80 py-4 bg-slate-50/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-6 text-xs text-[#475569]">
            {BRAND_INFO.certifications.map((item, idx) => (
              <span key={idx} className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#059669]" />
                <span>{item}</span>
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2 text-xs text-[#64748B]">
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
            <span>All Global Systems Operational</span>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Column */}
          <div className="space-y-3.5">
            <Link href="/" className="inline-flex items-center gap-2.5 focus:outline-none" aria-label="Apex & Core Systems Homepage">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo-icon.svg" alt="" className="h-9 w-9 rounded-lg object-contain shrink-0" />
              <div className="leading-tight">
                <div className="text-sm font-extrabold tracking-tight text-[#0F172A]">APEX &amp; CORE</div>
                <div className="text-[9px] font-semibold tracking-[0.16em] text-[#64748B] uppercase">
                  Systems &amp; Advisory
                </div>
              </div>
            </Link>

            <p className="text-xs text-[#475569] leading-relaxed max-w-sm">
              Digital engineering and technical advisory consultancy. We build durable web
              platforms, autonomous voice telephony, and CRM synchronization pipelines for
              growing enterprises.
            </p>

            <div className="pt-1">
              <button
                type="button"
                onClick={onOpenConsultationModal}
                className="btn-institutional-primary text-xs px-3.5 py-2 cursor-pointer"
              >
                <span>Schedule Consultation</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="pt-2 space-y-2">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
                Social Channels
              </div>
              <SocialLinks variant="compact" theme="light" />
            </div>
          </div>

          {/* Services Links */}
          <div>
            <div className="text-[#0F172A] text-xs font-bold mb-3 tracking-wider uppercase">
              Services
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/services/web-platforms" className="hover:text-[#0F172A] transition-colors">
                  Web &amp; Cloud Platforms
                </Link>
              </li>
              <li>
                <Link href="/services/voice-telephony" className="hover:text-[#0F172A] transition-colors">
                  24/7 Voice Telephony
                </Link>
              </li>
              <li>
                <Link href="/services/crm-database" className="hover:text-[#0F172A] transition-colors">
                  CRM &amp; Data Pipelines
                </Link>
              </li>
              <li>
                <Link href="/services/attribution-engineering" className="hover:text-[#0F172A] transition-colors">
                  Closed-Loop Attribution
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-[#2563EB] hover:underline transition-colors font-medium">
                  All Services →
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-[#059669] hover:underline transition-colors font-medium">
                  Pricing &amp; Packages →
                </Link>
              </li>
              <li className="pt-1 border-t border-slate-200">
                <Link href="/blog" className="text-[#0284C7] hover:text-[#0F172A] transition-colors font-medium flex items-center gap-1">
                  <span>Intelligence Journal</span>
                  <span className="text-[10px] font-mono text-slate-400">NEW</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* AI Lab Solutions */}
          <div>
            <div className="text-[#0F172A] text-xs font-bold mb-3 tracking-wider uppercase flex items-center gap-1.5">
              <span className="text-[#0284C7]">AI Lab Solutions</span>
              <span className="text-[9px] px-1.5 py-0.5 rounded bg-sky-100 text-sky-700 font-mono">6 ENGINES</span>
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/lab" className="text-[#0284C7] hover:underline transition-colors flex items-center gap-1.5 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7] animate-pulse" />
                  <span>AI Solutions Lab Hub</span>
                </Link>
              </li>
              <li>
                <Link href="/lab/audit" className="text-[#059669] hover:underline transition-colors flex items-center gap-1.5 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#059669]" />
                  <span>AI Business Audit Agent (Live)</span>
                </Link>
              </li>
              <li>
                <Link href="/ai-receptionist" className="hover:text-[#0F172A] transition-colors">
                  AI Voice Receptionist (Sub-500ms)
                </Link>
              </li>
              <li>
                <Link href="/lab" className="hover:text-[#0F172A] transition-colors">
                  AI Lead Conversion Engine (&lt;30s)
                </Link>
              </li>
              <li>
                <Link href="/lab" className="hover:text-[#0F172A] transition-colors">
                  AI Document Processing Agent
                </Link>
              </li>
              <li>
                <Link href="/lab" className="hover:text-[#0F172A] transition-colors">
                  AI Customer Support OS
                </Link>
              </li>
              <li>
                <Link href="/lab" className="hover:text-[#0F172A] transition-colors">
                  AI Revenue Intelligence (Meta CAPI)
                </Link>
              </li>
              <li className="pt-1.5 border-t border-slate-200">
                <Link href="/lab/admin" className="text-[#2563EB] hover:underline transition-colors flex items-center gap-1">
                  <span>Admin Operations Console</span>
                  <span className="text-[9px] font-mono text-slate-400">→</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Office Location */}
          <div>
            <div className="text-[#0F172A] text-xs font-bold mb-3 tracking-wider uppercase">
              Office Location
            </div>
            <ul className="space-y-2 text-xs">
              {BRAND_INFO.offices.map((office) => (
                <li key={office.city}>
                  <span className="text-[#0F172A] block font-semibold">{office.city}</span>
                  <span className="text-[#475569] text-[11px] block">{office.address}</span>
                  <span className="text-[#64748B] text-[11px] block">{office.region}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div>
            <div className="text-[#0F172A] text-xs font-bold mb-3 tracking-wider uppercase">
              Direct Contact
            </div>
            <ul className="space-y-2.5 text-xs">
              <li>
                <span className="text-[#059669] block text-[10px] uppercase font-bold">24/7 Live AI Demo &amp; Booking Line:</span>
                {isUnlocked ? (
                  <a href={`tel:${BRAND_INFO.phone}`} className="text-[#0F172A] hover:text-[#059669] font-semibold transition-colors block mt-0.5">
                    {BRAND_INFO.phoneDisplay}
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => openDemoModal('footer-direct-contact')}
                    className="text-[#0F172A] hover:text-[#059669] font-semibold transition-colors block mt-0.5 cursor-pointer text-left"
                  >
                    Unlock Demo Number →
                  </button>
                )}
                <span className="text-[#64748B] text-[11px] block mt-0.5">
                  Verify email to test AI &amp; book
                </span>
              </li>
              <li>
                <span className="text-[#64748B] block text-[10px] uppercase">Technical Intake:</span>
                <Link href="/contact" className="text-[#2563EB] hover:underline font-medium">
                  Submit Project Inquiry →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Legal Links */}
        <div className="mt-8 pt-5 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#64748B]">
          <div>
            © {currentYear} {BRAND_INFO.name}. All rights reserved. 100% client code ownership.
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link href="/privacy" className="hover:text-[#0F172A] transition-colors">Privacy Policy</Link>
            <span>•</span>
            <Link href="/terms" className="hover:text-[#0F172A] transition-colors">Terms of Engagement</Link>
            <span>•</span>
            <Link href="/contract" className="hover:text-[#0F172A] transition-colors">Client Contract &amp; SOW</Link>
            <span>•</span>
            <Link href="/contact" className="hover:text-[#0F172A] transition-colors">Contact Desk</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
