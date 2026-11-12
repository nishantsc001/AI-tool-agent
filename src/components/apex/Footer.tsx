'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { BRAND_INFO } from '@/data/apexData';
import { ShieldCheck, PhoneCall, Mail, ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onOpenConsultationModal: () => void;
}

export default function Footer({ onOpenConsultationModal }: FooterProps) {
  const [currentYear, setCurrentYear] = useState<number>(2026);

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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded bg-[#14171D] border border-[#232730] p-1.5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/logo-icon.svg"
                  alt="Apex & Core Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-bold text-base text-[#F3F4F6]">
                {BRAND_INFO.name}
              </span>
            </div>

            <p className="text-xs text-[#9CA3AF] leading-relaxed max-w-sm">
              Digital engineering and technical advisory consultancy. We build durable web
              platforms, autonomous voice telephony, and CRM synchronization pipelines for
              growing enterprises.
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenConsultationModal}
                className="btn-institutional-primary text-xs px-4 py-2"
              >
                <span>Schedule a Consultation</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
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
                  24/7 Autonomous Voice Telephony
                </Link>
              </li>
              <li>
                <Link href="/services/crm-database" className="hover:text-white transition-colors">
                  CRM &amp; Database Pipelines
                </Link>
              </li>
              <li>
                <Link href="/services/attribution-engineering" className="hover:text-white transition-colors">
                  Closed-Loop Attribution
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-[#3B82F6] hover:underline transition-colors font-medium">
                  All Engineering Services →
                </Link>
              </li>
            </ul>
          </div>

          {/* Offices Links */}
          <div>
            <div className="text-[#F3F4F6] text-xs font-semibold mb-3 tracking-wider uppercase">
              Global Offices
            </div>
            <ul className="space-y-2 text-xs">
              {BRAND_INFO.offices.map((office) => (
                <li key={office.city}>
                  <span className="text-[#D1D5DB] block font-medium">{office.city}</span>
                  <span className="text-[#6B7280] text-[11px]">{office.address}</span>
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
                <span className="text-[#6B7280] block text-[10px] uppercase">Telephone (US Desk):</span>
                <a href={`tel:${BRAND_INFO.phone}`} className="text-[#D1D5DB] hover:text-white font-medium">
                  {BRAND_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <span className="text-[#6B7280] block text-[10px] uppercase">Engineering Desk:</span>
                <a href={`mailto:${BRAND_INFO.email}`} className="text-[#D1D5DB] hover:text-white font-medium">
                  {BRAND_INFO.email}
                </a>
              </li>
              <li>
                <span className="text-[#6B7280] block text-[10px] uppercase">Direct WhatsApp:</span>
                <a
                  href={`https://wa.me/${BRAND_INFO.whatsapp}?text=Hello%20Apex%20%26%20Core%20Systems,%20I%20would%20like%20to%20discuss%20a%20technical%20project.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#22C55E] hover:underline font-medium flex items-center gap-1.5"
                >
                  <span>{BRAND_INFO.whatsappDisplay || '+91-8825122097'}</span>
                  <span>(WhatsApp →)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Legal Links */}
        <div className="mt-12 pt-6 border-t border-[#1E232E] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6B7280]">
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
