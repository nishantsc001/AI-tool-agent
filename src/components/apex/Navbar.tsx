'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  Globe,
  Phone,
  Database,
  TrendingUp,
  ShieldCheck,
  FileText,
  FileCheck,
  Sliders,
  ExternalLink,
} from 'lucide-react';
import { BRAND_INFO } from '@/data/apexData';
import AnnouncementBar from './AnnouncementBar';
import { useDemoAccess } from './DemoAccessProvider';

interface NavbarProps {
  onOpenConsultationModal: () => void;
}

export default function Navbar({ onOpenConsultationModal }: NavbarProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { isUnlocked, openDemoModal } = useDemoAccess();

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setActiveDropdown(null);
    setMobileMenuOpen(false);
  }, [pathname]);

  const toggleDropdown = (menuName: string) => {
    setActiveDropdown((prev) => (prev === menuName ? null : menuName));
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* 0 & 1: TOP ANNOUNCEMENT MARQUEE & UTILITY STATUS BARS */}
      <div
        className={`transition-all duration-300 ease-in-out overflow-hidden ${
          isScrolled
            ? 'max-h-0 opacity-0 pointer-events-none -translate-y-2'
            : 'max-h-28 opacity-100 translate-y-0'
        }`}
      >
        <AnnouncementBar onOpenConsultationModal={onOpenConsultationModal} />

        <div className="hidden lg:block bg-white/85 backdrop-blur-md border-b border-slate-200/80 text-xs text-[#64748B] py-1.5 font-sans">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
            <div className="flex items-center gap-4 text-[11px]">
              <span className="flex items-center gap-1.5 text-[#0F172A] font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
                <span>Production Systems Operational</span>
              </span>
              <span className="text-slate-300">|</span>
              <span>SLA: Sub-480ms Telemetry Response</span>
              <span className="text-slate-300">|</span>
              <span>SOC2 &amp; HIPAA Baseline</span>
            </div>

            <div className="flex items-center gap-4 text-[11px]">
              {isUnlocked ? (
                <a
                  href={`tel:${BRAND_INFO.phone}`}
                  className="text-[#059669] hover:text-[#047857] font-semibold transition-colors flex items-center gap-1.5"
                >
                  <Phone className="w-3 h-3" />
                  <span>Live AI Demo: {BRAND_INFO.phoneDisplay}</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => openDemoModal('navbar-top-bar')}
                  className="text-[#059669] hover:text-[#047857] font-semibold transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <Phone className="w-3 h-3" />
                  <span>Unlock Live AI Demo</span>
                </button>
              )}
              <span className="text-slate-300">|</span>
              <Link href="/contract" className="hover:text-[#0F172A] transition-colors">
                Client SOW Standard
              </Link>
              <span className="text-slate-300">|</span>
              <Link href="/terms" className="hover:text-[#0F172A] transition-colors">
                Terms of Engagement
              </Link>
              <span className="text-slate-300">|</span>
              <Link
                href="/dashboard"
                className="text-[#2563EB] hover:underline font-medium flex items-center gap-1"
              >
                <span>Telemetry Console</span>
                <ExternalLink className="w-2.5 h-2.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* 2. PRIMARY BRIGHT GLASS MENU BAR */}
      <div
        ref={dropdownRef}
        className={`transition-colors duration-200 ${
          isScrolled
            ? 'bg-white/92 backdrop-blur-lg border-b border-slate-200 shadow-sm'
            : 'bg-white/85 backdrop-blur-md border-b border-slate-200/80'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16">
            {/* Crisp Bright Brand Logo */}
            <Link
              href="/"
              className="flex items-center gap-2.5 group focus:outline-none shrink-0"
              aria-label="Apex & Core Systems Homepage"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo-icon.svg"
                alt=""
                className="h-9 w-9 rounded-lg object-contain transition-opacity group-hover:opacity-90 shrink-0"
              />
              <div className="leading-tight">
                <div className="text-sm sm:text-base font-extrabold tracking-tight text-[#0F172A]">
                  APEX &amp; CORE
                </div>
                <div className="text-[9px] font-semibold tracking-[0.18em] text-[#64748B] uppercase">
                  Systems &amp; Advisory
                </div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              {/* Menu 1: Services Megamenu */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => toggleDropdown('services')}
                  onMouseEnter={() => setActiveDropdown('services')}
                  className={`px-3 py-2 text-xs font-semibold rounded-lg flex items-center gap-1 transition-colors cursor-pointer ${
                    activeDropdown === 'services' || pathname.startsWith('/services')
                      ? 'text-[#0F172A] bg-slate-100'
                      : 'text-[#475569] hover:text-[#0F172A] hover:bg-slate-100/70'
                  }`}
                  aria-expanded={activeDropdown === 'services'}
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      activeDropdown === 'services' ? 'rotate-180 text-[#2563EB]' : 'text-slate-400'
                    }`}
                  />
                </button>

                {activeDropdown === 'services' && (
                  <div
                    onMouseLeave={() => setActiveDropdown(null)}
                    className="absolute top-full left-0 w-[580px] bg-white/96 backdrop-blur-xl border border-slate-200 shadow-2xl p-4 rounded-xl mt-1 grid grid-cols-2 gap-2 animate-in fade-in slide-in-from-top-1 duration-150"
                  >
                    <Link
                      href="/services/web-platforms"
                      className="p-3 bg-slate-50/80 hover:bg-blue-50/70 border border-slate-200 rounded-lg transition-colors group flex gap-3"
                    >
                      <Globe className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs font-bold text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                          Web Platforms &amp; Edge
                        </div>
                        <div className="text-[11px] text-[#475569] mt-1 leading-relaxed">
                          Sub-second load times, headless App Router, and programmatic SEO.
                        </div>
                      </div>
                    </Link>

                    <Link
                      href="/services/voice-telephony"
                      className="p-3 bg-slate-50/80 hover:bg-emerald-50/70 border border-slate-200 rounded-lg transition-colors group flex gap-3"
                    >
                      <Phone className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs font-bold text-[#0F172A] group-hover:text-[#059669] transition-colors">
                          24/7 Voice Telephony
                        </div>
                        <div className="text-[11px] text-[#475569] mt-1 leading-relaxed">
                          Sub-480ms autonomous phone triage and calendar booking.
                        </div>
                      </div>
                    </Link>

                    <Link
                      href="/services/crm-database"
                      className="p-3 bg-slate-50/80 hover:bg-violet-50/70 border border-slate-200 rounded-lg transition-colors group flex gap-3"
                    >
                      <Database className="w-5 h-5 text-[#7C3AED] shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs font-bold text-[#0F172A] group-hover:text-[#7C3AED] transition-colors">
                          CRM &amp; Database Sync
                        </div>
                        <div className="text-[11px] text-[#475569] mt-1 leading-relaxed">
                          Postgres, Dentrix, Salesforce, and zero duplicate data entry.
                        </div>
                      </div>
                    </Link>

                    <Link
                      href="/services/attribution-engineering"
                      className="p-3 bg-slate-50/80 hover:bg-amber-50/70 border border-slate-200 rounded-lg transition-colors group flex gap-3"
                    >
                      <TrendingUp className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs font-bold text-[#0F172A] group-hover:text-[#D97706] transition-colors">
                          Closed-Loop Attribution
                        </div>
                        <div className="text-[11px] text-[#475569] mt-1 leading-relaxed">
                          Meta CAPI &amp; Google OCT server-to-server value bidding.
                        </div>
                      </div>
                    </Link>

                    <div className="col-span-2 pt-2 border-t border-slate-200 flex items-center justify-between px-2 text-xs">
                      <span className="text-[#64748B]">Want an end-to-end scope?</span>
                      <Link href="/pricing" className="text-[#2563EB] hover:underline font-semibold flex items-center gap-1">
                        <span>View Packages &amp; Pricing</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              <Link
                href="/#process"
                className="px-3 py-2 text-xs font-semibold text-[#475569] hover:text-[#0F172A] hover:bg-slate-100/70 rounded-lg transition-colors"
              >
                Our Process
              </Link>

              <Link
                href="/#case-studies"
                className="px-3 py-2 text-xs font-semibold text-[#475569] hover:text-[#0F172A] hover:bg-slate-100/70 rounded-lg transition-colors"
              >
                Case Studies
              </Link>

              <Link
                href="/#estimator"
                className="px-3 py-2 text-xs font-semibold text-[#475569] hover:text-[#0F172A] hover:bg-slate-100/70 rounded-lg transition-colors flex items-center gap-1.5"
              >
                <Sliders className="w-3.5 h-3.5 text-[#D97706]" />
                <span>Estimator</span>
              </Link>

              <Link
                href="/pricing"
                className={`px-3 py-2 text-xs font-semibold rounded-lg transition-colors ${
                  pathname === '/pricing'
                    ? 'text-[#059669] bg-emerald-50'
                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-slate-100/70'
                }`}
              >
                Pricing
              </Link>

              {/* Governance & Contracts Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => toggleDropdown('governance')}
                  onMouseEnter={() => setActiveDropdown('governance')}
                  className={`px-3 py-2 text-xs font-semibold rounded-lg flex items-center gap-1 transition-colors cursor-pointer ${
                    activeDropdown === 'governance' || pathname === '/contract' || pathname === '/terms' || pathname === '/privacy'
                      ? 'text-[#0F172A] bg-slate-100'
                      : 'text-[#475569] hover:text-[#0F172A] hover:bg-slate-100/70'
                  }`}
                  aria-expanded={activeDropdown === 'governance'}
                >
                  <span>Governance &amp; Terms</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      activeDropdown === 'governance' ? 'rotate-180 text-[#2563EB]' : 'text-slate-400'
                    }`}
                  />
                </button>

                {activeDropdown === 'governance' && (
                  <div
                    onMouseLeave={() => setActiveDropdown(null)}
                    className="absolute top-full left-0 w-80 bg-white/96 backdrop-blur-xl border border-slate-200 shadow-2xl p-3 rounded-xl mt-1 space-y-1.5 animate-in fade-in slide-in-from-top-1 duration-150"
                  >
                    <Link
                      href="/contract"
                      className="p-2.5 bg-slate-50/80 hover:bg-blue-50/70 border border-slate-200 rounded-lg block transition-colors"
                    >
                      <div className="flex items-center gap-2 text-xs font-bold text-[#0F172A]">
                        <FileCheck className="w-3.5 h-3.5 text-[#2563EB]" />
                        <span>Client Contract &amp; SOW</span>
                      </div>
                      <div className="text-[11px] text-[#475569] mt-0.5">
                        Mandatory 100% root code ownership standard.
                      </div>
                    </Link>

                    <Link
                      href="/terms"
                      className="p-2.5 bg-slate-50/80 hover:bg-slate-100 border border-slate-200 rounded-lg block transition-colors"
                    >
                      <div className="flex items-center gap-2 text-xs font-bold text-[#0F172A]">
                        <FileText className="w-3.5 h-3.5 text-slate-600" />
                        <span>Terms of Engagement (MSA)</span>
                      </div>
                      <div className="text-[11px] text-[#475569] mt-0.5">
                        Fixed milestones, acceptance testing &amp; 30-day warranty.
                      </div>
                    </Link>

                    <Link
                      href="/privacy"
                      className="p-2.5 bg-slate-50/80 hover:bg-emerald-50/70 border border-slate-200 rounded-lg block transition-colors"
                    >
                      <div className="flex items-center gap-2 text-xs font-bold text-[#0F172A]">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#059669]" />
                        <span>Privacy Policy &amp; HIPAA</span>
                      </div>
                      <div className="text-[11px] text-[#475569] mt-0.5">
                        Clinical BAA isolation, zero data monetization.
                      </div>
                    </Link>
                  </div>
                )}
              </div>

              <Link
                href="/contact"
                className={`px-3 py-2 text-xs font-semibold rounded-lg transition-colors ${
                  pathname === '/contact'
                    ? 'text-[#2563EB] bg-blue-50'
                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-slate-100/70'
                }`}
              >
                Contact Desk
              </Link>
            </nav>

            {/* Right Action Call Button */}
            <div className="hidden sm:flex items-center shrink-0">
              {isUnlocked ? (
                <a
                  href={`tel:${BRAND_INFO.phone}`}
                  className="h-10 px-4 rounded-lg bg-[#059669] hover:bg-[#047857] text-xs font-semibold text-white transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
                  title={`Call 24/7 Live AI Demo: ${BRAND_INFO.phoneDisplay}`}
                  aria-label={`Call 24/7 Live AI Demo: ${BRAND_INFO.phoneDisplay}`}
                >
                  <Phone className="w-3.5 h-3.5 shrink-0" />
                  <span>{BRAND_INFO.phoneDisplay}</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => openDemoModal('navbar-call-demo')}
                  className="h-10 px-4 rounded-lg bg-[#059669] hover:bg-[#047857] text-xs font-semibold text-white transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 shadow-sm cursor-pointer"
                  title="Verify Name & Email to Call 24/7 Live AI Demo"
                  aria-label="Call AI Demo"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-200 animate-pulse" />
                  <Phone className="w-3.5 h-3.5 shrink-0" />
                  <span>Call AI Demo</span>
                </button>
              )}
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="p-2.5 border border-slate-200 bg-white text-[#475569] hover:text-[#0F172A] rounded-lg min-w-[44px] min-h-[44px] flex items-center justify-center shadow-2xs"
                aria-label="Open Navigation Menu"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 3. MOBILE MENU DRAWER */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />

          <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-white border-l border-slate-200 p-6 flex flex-col justify-between shadow-2xl overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 focus:outline-none"
                  aria-label="Apex & Core Systems Homepage"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/logo-icon.svg" alt="" className="h-8 w-8 rounded-lg object-contain" />
                  <span className="text-sm font-extrabold text-[#0F172A]">APEX &amp; CORE</span>
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 border border-slate-200 text-slate-500 hover:text-slate-900 rounded-lg min-w-[44px] min-h-[44px] flex items-center justify-center"
                  aria-label="Close Navigation Menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="mt-6 space-y-2">
                <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider px-2 py-1">
                  Services
                </div>
                <Link
                  href="/services"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 text-sm font-semibold text-[#0F172A] rounded-lg bg-slate-50 border border-slate-200"
                >
                  All Engineering Services →
                </Link>
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <Link
                    href="/services/web-platforms"
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 text-xs text-[#475569] hover:text-[#0F172A] rounded-lg bg-slate-50 border border-slate-200"
                  >
                    Web Platforms
                  </Link>
                  <Link
                    href="/services/voice-telephony"
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 text-xs text-[#475569] hover:text-[#0F172A] rounded-lg bg-slate-50 border border-slate-200"
                  >
                    Voice Telephony
                  </Link>
                  <Link
                    href="/services/crm-database"
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 text-xs text-[#475569] hover:text-[#0F172A] rounded-lg bg-slate-50 border border-slate-200"
                  >
                    CRM &amp; Database
                  </Link>
                  <Link
                    href="/services/attribution-engineering"
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 text-xs text-[#475569] hover:text-[#0F172A] rounded-lg bg-slate-50 border border-slate-200"
                  >
                    Attribution (CAPI)
                  </Link>
                </div>

                <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider px-2 pt-4 pb-1">
                  Navigation
                </div>
                <Link
                  href="/#process"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2.5 text-sm text-[#334155] hover:text-[#0F172A] border-b border-slate-100"
                >
                  Our Process
                </Link>
                <Link
                  href="/#case-studies"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2.5 text-sm text-[#334155] hover:text-[#0F172A] border-b border-slate-100"
                >
                  Case Studies
                </Link>
                <Link
                  href="/pricing"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2.5 text-sm text-[#059669] font-semibold border-b border-slate-100"
                >
                  Pricing &amp; Packages
                </Link>

                <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider px-2 pt-4 pb-1">
                  Governance &amp; Terms
                </div>
                <Link
                  href="/contract"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 text-xs text-[#475569] hover:text-[#0F172A]"
                >
                  Client Contract &amp; SOW Standard
                </Link>
                <Link
                  href="/terms"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 text-xs text-[#475569] hover:text-[#0F172A]"
                >
                  Terms of Engagement (MSA)
                </Link>
                <Link
                  href="/privacy"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 text-xs text-[#475569] hover:text-[#0F172A]"
                >
                  Privacy Policy &amp; HIPAA BAA
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2.5 text-sm font-semibold text-[#2563EB] border-t border-slate-100 mt-2"
                >
                  Contact &amp; Office Directory →
                </Link>
              </nav>
            </div>

            <div className="pt-6 border-t border-slate-200 space-y-2.5">
              {isUnlocked ? (
                <a
                  href={`tel:${BRAND_INFO.phone}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#059669] text-xs font-semibold text-white hover:bg-[#047857] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Live AI Demo: {BRAND_INFO.phoneDisplay}</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openDemoModal('navbar-mobile-drawer');
                  }}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#059669] text-xs font-semibold text-white hover:bg-[#047857] transition-colors cursor-pointer"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Unlock Live AI Demo Call</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenConsultationModal();
                }}
                className="w-full btn-institutional-secondary text-xs py-3 cursor-pointer"
              >
                <span>Book a Consultation</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
