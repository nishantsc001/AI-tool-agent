'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { BRAND_INFO } from '@/data/apexData';
import SocialLinks from '@/components/apex/SocialLinks';
import { useDemoAccess } from '@/components/apex/DemoAccessProvider';
import { ShieldCheck, PhoneCall, Mail, ArrowUpRight } from 'lucide-react';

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
    <footer className="bg-[#090B0E] border-t border-[#232730] text-[#9CA3AF] text-xs">
      {/* Compliance Strip */}
      <div className="border-b border-[#1A1E26] py-4 bg-[#0D0F12]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-6 text-xs text-[#9CA3AF]">
            {BRAND_INFO.certifications.map((item, idx) => (
              <span key={idx} className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#10B981]" />
                <span>{item}</span>
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2 text-xs text-[#6B7280]">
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
            <Link href="/" className="inline-block focus:outline-none" aria-label="Apex & Core Systems Homepage">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo.svg"
                alt="Apex & Core Systems"
                className="h-8 sm:h-9 w-auto object-contain"
              />
            </Link>

            <p className="text-xs text-[#9CA3AF] leading-relaxed max-w-sm">
              Digital engineering and technical advisory consultancy. We build durable web
              platforms, autonomous voice telephony, and CRM synchronization pipelines for
              growing enterprises.
            </p>

            <div className="pt-1">
              <button
                type="button"
                onClick={onOpenConsultationModal}
                className="btn-institutional-primary text-xs px-3.5 py-1.5"
              >
                <span>Schedule Consultation</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="pt-2 space-y-2">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-[#6B7280]">
                Social Channels
              </div>
              <SocialLinks variant="compact" />
            </div>
          </div>

          {/* Services Links */}
          <div>
            <div className="text-[#F3F4F6] text-xs font-semibold mb-3 tracking-wider uppercase">
              Services
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/services/web-platforms" className="hover:text-white transition-colors">
                  Web &amp; Cloud Platforms
                </Link>
              </li>
              <li>
                <Link href="/services/voice-telephony" className="hover:text-white transition-colors">
                  24/7 Voice Telephony
                </Link>
              </li>
              <li>
                <Link href="/services/crm-database" className="hover:text-white transition-colors">
                  CRM &amp; Data Pipelines
                </Link>
              </li>
              <li>
                <Link href="/services/attribution-engineering" className="hover:text-white transition-colors">
                  Closed-Loop Attribution
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-[#3B82F6] hover:underline transition-colors font-medium">
                  All Services →
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-[#34D399] hover:underline transition-colors font-medium">
                  Pricing &amp; Packages →
                </Link>
              </li>
              <li className="pt-1 border-t border-[#1E232E]">
                <Link href="/blog" className="text-[#38BDF8] hover:text-white transition-colors font-medium flex items-center gap-1">
                  <span>Intelligence Journal</span>
                  <span className="text-[10px] font-mono text-[#6B7280]">NEW</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* AI Lab Solutions */}
          <div>
            <div className="text-[#F3F4F6] text-xs font-semibold mb-3 tracking-wider uppercase flex items-center gap-1.5">
              <span className="text-[#38BDF8]">AI Lab Solutions</span>
              <span className="text-[9px] px-1 py-0.2 rounded bg-cyan-500/20 text-cyan-300 font-mono">6 ENGINES</span>
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/lab" className="text-[#38BDF8] hover:text-white transition-colors flex items-center gap-1.5 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8] animate-pulse" />
                  <span>AI Solutions Lab Hub</span>
                </Link>
              </li>
              <li>
                <Link href="/lab/audit" className="text-[#10B981] hover:text-white transition-colors flex items-center gap-1.5 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                  <span>AI Business Audit Agent (Live)</span>
                </Link>
              </li>
              <li>
                <Link href="/lab" className="text-[#9CA3AF] hover:text-white transition-colors">
                  AI Voice Receptionist (Sub-500ms)
                </Link>
              </li>
              <li>
                <Link href="/lab" className="text-[#9CA3AF] hover:text-white transition-colors">
                  AI Lead Conversion Engine (&lt;30s)
                </Link>
              </li>
              <li>
                <Link href="/lab" className="text-[#9CA3AF] hover:text-white transition-colors">
                  AI Document Processing Agent
                </Link>
              </li>
              <li>
                <Link href="/lab" className="text-[#9CA3AF] hover:text-white transition-colors">
                  AI Customer Support OS
                </Link>
              </li>
              <li>
                <Link href="/lab" className="text-[#9CA3AF] hover:text-white transition-colors">
                  AI Revenue Intelligence (Meta CAPI)
                </Link>
              </li>
              <li className="pt-1.5 border-t border-[#1E232E]">
                <Link href="/lab/admin" className="text-[#60A5FA] hover:text-white transition-colors flex items-center gap-1">
                  <span>Admin Operations Console</span>
                  <span className="text-[9px] font-mono text-[#6B7280]">→</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Office Location */}
          <div>
            <div className="text-[#F3F4F6] text-xs font-semibold mb-3 tracking-wider uppercase">
              Office Location
            </div>
            <ul className="space-y-2 text-xs">
              {BRAND_INFO.offices.map((office) => (
                <li key={office.city}>
                  <span className="text-[#D1D5DB] block font-medium">{office.city}</span>
                  <span className="text-[#9CA3AF] text-[11px] block">{office.address}</span>
                  <span className="text-[#6B7280] text-[11px] block">{office.region}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div>
            <div className="text-[#F3F4F6] text-xs font-semibold mb-3 tracking-wider uppercase">
              Direct Contact
            </div>
            <ul className="space-y-2.5 text-xs">
              <li>
                <span className="text-[#10B981] block text-[10px] uppercase font-semibold">24/7 Live AI Demo &amp; Booking Line:</span>
                {isUnlocked ? (
                  <a href={`tel:${BRAND_INFO.phone}`} className="text-[#F3F4F6] hover:text-[#10B981] font-semibold transition-colors block mt-0.5">
                    {BRAND_INFO.phoneDisplay}
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => openDemoModal('footer-direct-contact')}
                    className="text-[#F3F4F6] hover:text-[#10B981] font-semibold transition-colors block mt-0.5 cursor-pointer text-left"
                  >
                    Unlock Demo Number →
                  </button>
                )}
                <span className="text-[#9CA3AF] text-[11px] block mt-0.5">
                  Verify email to test AI &amp; book
                </span>
              </li>
              <li>
                <span className="text-[#6B7280] block text-[10px] uppercase">Technical Intake:</span>
                <Link href="/contact" className="text-[#3B82F6] hover:underline font-medium">
                  Submit Project Inquiry →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Legal Links */}
        <div className="mt-8 pt-5 border-t border-[#1E232E] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6B7280]">
          <div>
            © {currentYear} {BRAND_INFO.name}. All rights reserved. 100% client code ownership.
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link href="/privacy" className="hover:text-[#F3F4F6] transition-colors">Privacy Policy</Link>
            <span>•</span>
            <Link href="/terms" className="hover:text-[#F3F4F6] transition-colors">Terms of Engagement</Link>
            <span>•</span>
            <Link href="/contract" className="hover:text-[#F3F4F6] transition-colors">Client Contract &amp; SOW</Link>
            <span>•</span>
            <Link href="/contact" className="hover:text-[#F3F4F6] transition-colors">Contact Desk</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
