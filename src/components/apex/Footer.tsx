'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { BRAND_INFO, CORE_SERVICES, AI_PRODUCTS, INDUSTRIES_LIST } from '@/data/apexData';
import { ShieldCheck, PhoneCall, Mail, MessageSquare, ArrowRight } from 'lucide-react';

interface FooterProps {
  onOpenConsultationModal?: () => void;
}

export default function Footer({ onOpenConsultationModal }: FooterProps) {
  const [currentYear, setCurrentYear] = useState<number>(2026);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-[#070A10] border-t border-white/10 text-slate-400 text-xs">
      {/* Top Trust & Operational Status Strip */}
      <div className="border-b border-white/5 py-4 bg-[#090D16]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-6 text-xs text-slate-400">
            <span className="flex items-center gap-1.5 text-slate-300">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>100% Root Code Ownership</span>
            </span>
            <span className="flex items-center gap-1.5 text-slate-300">
              <ShieldCheck className="w-3.5 h-3.5 text-sky-400" />
              <span>SOC2 Type II &amp; HIPAA Hygiene</span>
            </span>
            <span className="flex items-center gap-1.5 text-slate-300">
              <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
              <span>30-Day Post-Launch Warranty</span>
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>US &amp; Global Systems Online</span>
          </div>
        </div>
      </div>

      {/* Main Multi-Column Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10">
          {/* Brand Info (Col 1) */}
          <div className="lg:col-span-1 space-y-4">
            <Link href="/" className="inline-block focus:outline-none" aria-label="Apex & Core Systems Homepage">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo.svg"
                alt="Apex & Core Systems"
                className="h-8 w-auto object-contain"
              />
            </Link>

            <p className="text-xs text-slate-400 leading-relaxed font-normal">
              Technology and software engineering company specializing in AI voice agents, business automation, and custom software systems.
            </p>

            <div className="space-y-1.5 pt-1 text-slate-300 font-mono text-[11px]">
              <div>US Desk: +1 (650) 491-3377</div>
              <div>Email: nishantsc0@proton.me</div>
            </div>
          </div>

          {/* Col 2: Services */}
          <div>
            <div className="text-xs font-semibold text-white uppercase tracking-wider mb-3">
              Services
            </div>
            <ul className="space-y-2 text-xs">
              {CORE_SERVICES.map((s) => (
                <li key={s.id}>
                  <Link href={s.href} className="hover:text-white transition-colors">
                    {s.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services" className="text-sky-400 hover:text-sky-300 transition-colors font-medium">
                  View All Services &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Tools & Products */}
          <div>
            <div className="text-xs font-semibold text-white uppercase tracking-wider mb-3">
              Tools &amp; Products
            </div>
            <ul className="space-y-2 text-xs">
              {AI_PRODUCTS.map((prod) => (
                <li key={prod.id}>
                  <Link href={prod.url} className="hover:text-white transition-colors">
                    {prod.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/tools" className="text-emerald-400 hover:text-emerald-300 transition-colors font-medium">
                  Explore All Tools &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Industries */}
          <div>
            <div className="text-xs font-semibold text-white uppercase tracking-wider mb-3">
              Industries
            </div>
            <ul className="space-y-2 text-xs">
              {INDUSTRIES_LIST.map((ind) => (
                <li key={ind.id}>
                  <Link href={`/industries/${ind.slug}`} className="hover:text-white transition-colors">
                    {ind.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/industries" className="text-amber-400 hover:text-amber-300 transition-colors font-medium">
                  Industry Overview &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 5: Company & Governance */}
          <div>
            <div className="text-xs font-semibold text-white uppercase tracking-wider mb-3">
              Company
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/insights" className="hover:text-white transition-colors">
                  Insights &amp; Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact Desk
                </Link>
              </li>
              <li>
                <Link href="/contract" className="hover:text-white transition-colors">
                  Client SOW Standard
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white transition-colors">
                  Terms of Engagement
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white transition-colors">
                  Privacy Policy &amp; Security
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Copyright */}
        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div>
            &copy; {currentYear} Apex &amp; Core Systems. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <Link href="/terms" className="hover:text-slate-400">Terms</Link>
            <span>•</span>
            <Link href="/privacy" className="hover:text-slate-400">Privacy</Link>
            <span>•</span>
            <Link href="/dashboard" className="hover:text-slate-400">Console</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
