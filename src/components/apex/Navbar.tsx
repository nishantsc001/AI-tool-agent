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
  Building2,
  Lock,
  Activity,
  Layers,
  Sparkles,
  ExternalLink,
  Bot,
} from 'lucide-react';
import { BRAND_INFO, SERVICES } from '@/data/apexData';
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

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle ESC key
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

  // Scroll detection for compact header and top bars hiding
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close on route change
  useEffect(() => {
    setActiveDropdown(null);
    setMobileMenuOpen(false);
  }, [pathname]);

  const toggleDropdown = (menuName: string) => {
    setActiveDropdown((prev) => (prev === menuName ? null : menuName));
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* 0 & 1: TOP ANNOUNCEMENT MARQUEE & UTILITY STATUS BARS (hides when scrolling down from top) */}
      <div
        className={`transition-all duration-300 ease-in-out overflow-hidden ${
          isScrolled
            ? 'max-h-0 opacity-0 pointer-events-none -translate-y-2'
            : 'max-h-28 opacity-100 translate-y-0'
        }`}
      >
        {/* 0. CONTINUOUS SCROLLING ANNOUNCEMENT MARQUEE BAR */}
        <AnnouncementBar onOpenConsultationModal={onOpenConsultationModal} />

        {/* 1. TOP UTILITY STATUS STRIP (Precision 32px height) */}
        <div className="hidden lg:block bg-[#090B0E] border-b border-[#1E232E] text-xs text-[#9CA3AF] py-1.5 font-sans">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
            {/* Left: Operational Status */}
            <div className="flex items-center gap-4 text-[11px]">
              <span className="flex items-center gap-1.5 text-[#D1D5DB]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
                <span>Production Systems Operational</span>
              </span>
              <span className="text-[#333945]">|</span>
              <span className="text-[#9CA3AF]">SLA: Sub-480ms Telemetry Response</span>
              <span className="text-[#333945]">|</span>
              <span className="text-[#9CA3AF]">SOC2 &amp; HIPAA Baseline</span>
            </div>

            {/* Right: Operational Governance & Telemetry Links */}
            <div className="flex items-center gap-4 text-[11px]">
              {isUnlocked ? (
                <a
                  href={`tel:${BRAND_INFO.phone}`}
                  className="text-[#10B981] hover:text-white font-semibold transition-colors flex items-center gap-1.5"
                >
                  <Phone className="w-3 h-3" />
                  <span>Live AI Demo: {BRAND_INFO.phoneDisplay}</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => openDemoModal('navbar-top-bar')}
                  className="text-[#10B981] hover:text-white font-semibold transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <Phone className="w-3 h-3" />
                  <span>Unlock Live AI Demo</span>
                </button>
              )}
              <span className="text-[#333945]">|</span>
              <Link
                href="/contract"
                className="hover:text-white transition-colors"
              >
                Client SOW Standard
              </Link>
              <span className="text-[#333945]">|</span>
              <Link
                href="/terms"
                className="hover:text-white transition-colors"
              >
                Terms of Engagement
              </Link>
              <span className="text-[#333945]">|</span>
              <Link
                href="/dashboard"
                className="text-[#60A5FA] hover:underline flex items-center gap-1"
              >
                <span>Telemetry Console</span>
                <ExternalLink className="w-2.5 h-2.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* 2. PRIMARY INSTITUTIONAL MENU BAR (Precision 64px height) */}
      <div
        ref={dropdownRef}
        className={`transition-colors duration-200 ${
          isScrolled
            ? 'bg-[#0D0F12]/95 backdrop-blur-md border-b border-[#232730] shadow-xl'
            : 'bg-[#0D0F12]/90 backdrop-blur-sm border-b border-[#1F242E]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16">
            {/* Corporate Logo */}
            <Link
              href="/"
              className="flex items-center group focus:outline-none shrink-0"
              aria-label="Apex & Core Systems Homepage"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo.svg"
                alt="Apex & Core Systems"
                className="h-9 sm:h-10 w-auto object-contain transition-opacity group-hover:opacity-90"
              />
            </Link>

            {/* Desktop Navigation Menu Bar Items */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              {/* Menu 1: Services Megamenu */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => toggleDropdown('services')}
                  onMouseEnter={() => setActiveDropdown('services')}
                  className={`px-3 py-2 text-xs font-semibold rounded flex items-center gap-1 transition-colors ${
                    activeDropdown === 'services' || pathname.startsWith('/services')
                      ? 'text-[#F3F4F6] bg-[#14171D]'
                      : 'text-[#9CA3AF] hover:text-[#F3F4F6] hover:bg-[#14171D]/60'
                  }`}
                  aria-expanded={activeDropdown === 'services'}
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      activeDropdown === 'services' ? 'rotate-180 text-[#3B82F6]' : 'text-[#6B7280]'
                    }`}
                  />
                </button>

                {/* Services Dropdown Panel */}
                {activeDropdown === 'services' && (
                  <div
                    onMouseLeave={() => setActiveDropdown(null)}
                    className="absolute top-full left-0 w-[580px] bg-[#0D0F12] border border-[#232730] shadow-2xl p-4 rounded-md mt-1 grid grid-cols-2 gap-2 animate-in fade-in slide-in-from-top-1 duration-150"
                  >
                    <Link
                      href="/services/web-platforms"
                      className="p-3 bg-[#14171D] hover:bg-[#1A1F29] border border-[#232730] rounded transition-colors group flex gap-3"
                    >
                      <Globe className="w-5 h-5 text-[#3B82F6] shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs font-bold text-[#F3F4F6] group-hover:text-[#3B82F6] transition-colors">
                          Web Platforms &amp; Edge
                        </div>
                        <div className="text-[11px] text-[#9CA3AF] mt-1 leading-relaxed">
                          Sub-second load times, headless App Router, and programmatic SEO.
                        </div>
                      </div>
                    </Link>

                    <Link
                      href="/services/voice-telephony"
                      className="p-3 bg-[#14171D] hover:bg-[#1A1F29] border border-[#232730] rounded transition-colors group flex gap-3"
                    >
                      <Phone className="w-5 h-5 text-[#10B981] shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs font-bold text-[#F3F4F6] group-hover:text-[#10B981] transition-colors">
                          24/7 Voice Telephony
                        </div>
                        <div className="text-[11px] text-[#9CA3AF] mt-1 leading-relaxed">
                          Sub-480ms autonomous phone triage and calendar booking.
                        </div>
                      </div>
                    </Link>

                    <Link
                      href="/services/crm-database"
                      className="p-3 bg-[#14171D] hover:bg-[#1A1F29] border border-[#232730] rounded transition-colors group flex gap-3"
                    >
                      <Database className="w-5 h-5 text-[#8B5CF6] shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs font-bold text-[#F3F4F6] group-hover:text-[#8B5CF6] transition-colors">
                          CRM &amp; Database Sync
                        </div>
                        <div className="text-[11px] text-[#9CA3AF] mt-1 leading-relaxed">
                          Postgres, Dentrix, Salesforce, and zero duplicate data entry.
                        </div>
                      </div>
                    </Link>

                    <Link
                      href="/services/attribution-engineering"
                      className="p-3 bg-[#14171D] hover:bg-[#1A1F29] border border-[#232730] rounded transition-colors group flex gap-3"
                    >
                      <TrendingUp className="w-5 h-5 text-[#F59E0B] shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs font-bold text-[#F3F4F6] group-hover:text-[#F59E0B] transition-colors">
                          Closed-Loop Attribution
                        </div>
                        <div className="text-[11px] text-[#9CA3AF] mt-1 leading-relaxed">
                          Meta CAPI &amp; Google OCT server-to-server value bidding.
                        </div>
                      </div>
                    </Link>

                    <div className="col-span-2 pt-2 border-t border-[#1E232E] flex items-center justify-between px-2 text-xs">
                      <span className="text-[#9CA3AF]">Want an end-to-end scope?</span>
                      <Link href="/pricing" className="text-[#3B82F6] hover:underline font-semibold flex items-center gap-1">
                        <span>View Packages &amp; Pricing</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* Menu 2: Our Process */}
              <Link
                href="/#process"
                className="px-3 py-2 text-xs font-semibold text-[#9CA3AF] hover:text-[#F3F4F6] hover:bg-[#14171D]/60 rounded transition-colors"
              >
                Our Process
              </Link>

              {/* Menu 3: Case Studies */}
              <Link
                href="/#case-studies"
                className="px-3 py-2 text-xs font-semibold text-[#9CA3AF] hover:text-[#F3F4F6] hover:bg-[#14171D]/60 rounded transition-colors"
              >
                Case Studies
              </Link>

              {/* Menu 4: Project Estimator */}
              <Link
                href="/#estimator"
                className="px-3 py-2 text-xs font-semibold text-[#9CA3AF] hover:text-[#F3F4F6] hover:bg-[#14171D]/60 rounded transition-colors flex items-center gap-1.5"
              >
                <Sliders className="w-3.5 h-3.5 text-[#F59E0B]" />
                <span>Estimator</span>
              </Link>

              {/* Menu 4B: Gated Pricing */}
              <Link
                href="/pricing"
                className={`px-3 py-2 text-xs font-semibold rounded transition-colors ${
                  pathname === '/pricing'
                    ? 'text-[#34D399] bg-[#14171D]'
                    : 'text-[#9CA3AF] hover:text-[#F3F4F6] hover:bg-[#14171D]/60'
                }`}
              >
                Pricing
              </Link>

              {/* Menu 5: Governance & Contracts Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => toggleDropdown('governance')}
                  onMouseEnter={() => setActiveDropdown('governance')}
                  className={`px-3 py-2 text-xs font-semibold rounded flex items-center gap-1 transition-colors ${
                    activeDropdown === 'governance' || pathname === '/contract' || pathname === '/terms' || pathname === '/privacy'
                      ? 'text-[#F3F4F6] bg-[#14171D]'
                      : 'text-[#9CA3AF] hover:text-[#F3F4F6] hover:bg-[#14171D]/60'
                  }`}
                  aria-expanded={activeDropdown === 'governance'}
                >
                  <span>Governance &amp; Terms</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      activeDropdown === 'governance' ? 'rotate-180 text-[#3B82F6]' : 'text-[#6B7280]'
                    }`}
                  />
                </button>

                {activeDropdown === 'governance' && (
                  <div
                    onMouseLeave={() => setActiveDropdown(null)}
                    className="absolute top-full left-0 w-80 bg-[#0D0F12] border border-[#232730] shadow-2xl p-3 rounded-md mt-1 space-y-1.5 animate-in fade-in slide-in-from-top-1 duration-150"
                  >
                    <Link
                      href="/contract"
                      className="p-2.5 bg-[#14171D] hover:bg-[#1A1F29] border border-[#232730] rounded block transition-colors"
                    >
                      <div className="flex items-center gap-2 text-xs font-bold text-[#F3F4F6]">
                        <FileCheck className="w-3.5 h-3.5 text-[#3B82F6]" />
                        <span>Client Contract &amp; SOW</span>
                      </div>
                      <div className="text-[11px] text-[#9CA3AF] mt-0.5">
                        Mandatory 100% root code ownership standard.
                      </div>
                    </Link>

                    <Link
                      href="/terms"
                      className="p-2.5 bg-[#14171D] hover:bg-[#1A1F29] border border-[#232730] rounded block transition-colors"
                    >
                      <div className="flex items-center gap-2 text-xs font-bold text-[#F3F4F6]">
                        <FileText className="w-3.5 h-3.5 text-[#D1D5DB]" />
                        <span>Terms of Engagement (MSA)</span>
                      </div>
                      <div className="text-[11px] text-[#9CA3AF] mt-0.5">
                        Fixed milestones, acceptance testing &amp; 30-day warranty.
                      </div>
                    </Link>

                    <Link
                      href="/privacy"
                      className="p-2.5 bg-[#14171D] hover:bg-[#1A1F29] border border-[#232730] rounded block transition-colors"
                    >
                      <div className="flex items-center gap-2 text-xs font-bold text-[#F3F4F6]">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#10B981]" />
                        <span>Privacy Policy &amp; HIPAA</span>
                      </div>
                      <div className="text-[11px] text-[#9CA3AF] mt-0.5">
                        Clinical BAA isolation, zero data monetization.
                      </div>
                    </Link>
                  </div>
                )}
              </div>



              {/* Menu 6: Contact Link */}
              <Link
                href="/contact"
                className={`px-3 py-2 text-xs font-semibold rounded transition-colors ${
                  pathname === '/contact'
                    ? 'text-[#3B82F6] bg-[#14171D]'
                    : 'text-[#9CA3AF] hover:text-[#F3F4F6] hover:bg-[#14171D]/60'
                }`}
              >
                Contact Desk
              </Link>
            </nav>

            {/* Right Action Call Button (44px tap target standard) */}
            <div className="hidden sm:flex items-center shrink-0">
              {isUnlocked ? (
                <a
                  href={`tel:${BRAND_INFO.phone}`}
                  className="h-10 px-4 rounded-sm bg-[#10B981]/10 border border-[#10B981]/35 text-xs font-semibold text-[#10B981] hover:bg-[#10B981]/20 hover:text-white transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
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
                  className="h-10 px-4 rounded-sm bg-[#10B981]/10 border border-[#10B981]/35 text-xs font-semibold text-[#10B981] hover:bg-[#10B981]/20 hover:text-white transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
                  title="Verify Name & Email to Call 24/7 Live AI Demo"
                  aria-label="Call AI Demo"
                >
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
                className="p-2.5 border border-[#232730] bg-[#14171D] text-[#9CA3AF] hover:text-[#F3F4F6] rounded min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-label="Open Navigation Menu"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 3. MOBILE MENU DRAWER (Accordion Navigation) */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-black/85 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />

          <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-[#0D0F12] border-l border-[#232730] p-6 flex flex-col justify-between shadow-2xl overflow-y-auto">
            <div>
              {/* Drawer Top */}
              <div className="flex items-center justify-between pb-4 border-b border-[#232730]">
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center focus:outline-none"
                  aria-label="Apex & Core Systems Homepage"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/logo.svg"
                    alt="Apex & Core Systems"
                    className="h-8 w-auto object-contain"
                  />
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 border border-[#232730] text-[#9CA3AF] hover:text-[#F3F4F6] rounded min-w-[44px] min-h-[44px] flex items-center justify-center"
                  aria-label="Close Navigation Menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Navigation Links */}
              <nav className="mt-6 space-y-2">
                <div className="text-[11px] font-semibold text-[#6B7280] uppercase tracking-wider px-2 py-1">
                  Services
                </div>
                <Link
                  href="/services"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 text-sm text-[#D1D5DB] hover:text-white rounded bg-[#14171D] border border-[#232730]"
                >
                  All Engineering Services →
                </Link>
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <Link
                    href="/services/web-platforms"
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 text-xs text-[#9CA3AF] hover:text-white rounded bg-[#101318] border border-[#232730]"
                  >
                    Web Platforms
                  </Link>
                  <Link
                    href="/services/voice-telephony"
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 text-xs text-[#9CA3AF] hover:text-white rounded bg-[#101318] border border-[#232730]"
                  >
                    Voice Telephony
                  </Link>
                  <Link
                    href="/services/crm-database"
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 text-xs text-[#9CA3AF] hover:text-white rounded bg-[#101318] border border-[#232730]"
                  >
                    CRM &amp; Database
                  </Link>
                  <Link
                    href="/services/attribution-engineering"
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 text-xs text-[#9CA3AF] hover:text-white rounded bg-[#101318] border border-[#232730]"
                  >
                    Attribution (CAPI)
                  </Link>
                </div>

                <div className="text-[11px] font-semibold text-[#6B7280] uppercase tracking-wider px-2 pt-4 pb-1">
                  Navigation
                </div>
                <Link
                  href="/#process"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2.5 text-sm text-[#D1D5DB] hover:text-white border-b border-[#1E232E]"
                >
                  Our Process
                </Link>
                <Link
                  href="/#case-studies"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2.5 text-sm text-[#D1D5DB] hover:text-white border-b border-[#1E232E]"
                >
                  Case Studies
                </Link>
                <Link
                  href="/pricing"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2.5 text-sm text-[#34D399] font-semibold hover:text-white border-b border-[#1E232E]"
                >
                  Pricing &amp; Packages
                </Link>

                <div className="text-[11px] font-semibold text-[#6B7280] uppercase tracking-wider px-2 pt-4 pb-1">
                  Governance &amp; Terms
                </div>
                <Link
                  href="/contract"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 text-xs text-[#D1D5DB] hover:text-white"
                >
                  Client Contract &amp; SOW Standard
                </Link>
                <Link
                  href="/terms"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 text-xs text-[#D1D5DB] hover:text-white"
                >
                  Terms of Engagement (MSA)
                </Link>
                <Link
                  href="/privacy"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 text-xs text-[#D1D5DB] hover:text-white"
                >
                  Privacy Policy &amp; HIPAA BAA
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2.5 text-sm font-semibold text-[#3B82F6] hover:text-white border-t border-[#1E232E] mt-2"
                >
                  Contact &amp; Office Directory →
                </Link>
              </nav>
            </div>

            {/* Mobile Bottom Actions */}
            <div className="pt-6 border-t border-[#232730] space-y-2.5">
              {isUnlocked ? (
                <a
                  href={`tel:${BRAND_INFO.phone}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-sm bg-[#10B981]/10 border border-[#10B981]/30 text-xs font-semibold text-[#10B981] hover:bg-[#10B981]/20 hover:text-white transition-colors"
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
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-sm bg-[#10B981]/10 border border-[#10B981]/30 text-xs font-semibold text-[#10B981] hover:bg-[#10B981]/20 hover:text-white transition-colors cursor-pointer"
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
                className="w-full btn-institutional-primary text-xs py-3"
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
