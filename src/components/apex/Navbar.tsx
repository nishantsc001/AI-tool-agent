'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  PhoneCall,
  Cpu,
  Database,
  Code2,
  Activity,
  Calculator,
  Bot,
  Sliders,
  Film,
  Building2,
  Stethoscope,
  Sun,
  Sparkles,
  ExternalLink,
  ChevronRight,
  Phone,
} from 'lucide-react';
import { BRAND_INFO, CORE_SERVICES, AI_PRODUCTS } from '@/data/apexData';

interface NavbarProps {
  onOpenConsultationModal?: () => void;
}

export default function Navbar({ onOpenConsultationModal }: NavbarProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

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

  // Scroll detection for compact blur navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close on route change
  useEffect(() => {
    setActiveDropdown(null);
    setMobileMenuOpen(false);
  }, [pathname]);

  const handleBookClick = () => {
    if (onOpenConsultationModal) {
      onOpenConsultationModal();
    } else {
      window.location.href = '/contact';
    }
  };

  const getServiceIcon = (id: string) => {
    switch (id) {
      case 'ai-voice-agents':
        return <PhoneCall className="w-4 h-4 text-emerald-400" />;
      case 'business-automation':
        return <Cpu className="w-4 h-4 text-sky-400" />;
      case 'crm-integrations':
        return <Database className="w-4 h-4 text-indigo-400" />;
      case 'custom-software-development':
        return <Code2 className="w-4 h-4 text-amber-400" />;
      default:
        return <Sparkles className="w-4 h-4 text-sky-400" />;
    }
  };

  const getProductIcon = (id: string) => {
    switch (id) {
      case 'audit-agent':
        return <Activity className="w-4 h-4 text-emerald-400" />;
      case 'roi-calculator':
        return <Calculator className="w-4 h-4 text-sky-400" />;
      case 'voice-simulator':
        return <Phone className="w-4 h-4 text-purple-400" />;
      case 'lead-triage':
        return <Bot className="w-4 h-4 text-amber-400" />;
      case 'telephony-dashboard':
        return <Sliders className="w-4 h-4 text-blue-400" />;
      case 'shorts-studio':
        return <Film className="w-4 h-4 text-rose-400" />;
      default:
        return <Sparkles className="w-4 h-4 text-sky-400" />;
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Precision Navigation Container */}
      <div
        ref={dropdownRef}
        className={`transition-all duration-200 border-b ${
          isScrolled
            ? 'bg-[#090D16]/95 backdrop-blur-md border-white/10 shadow-2xl py-3'
            : 'bg-[#090D16]/80 backdrop-blur-sm border-white/5 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-3 group focus:outline-none shrink-0"
              aria-label="Apex & Core Systems Homepage"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo.svg"
                alt="Apex & Core"
                className="h-8 sm:h-9 w-auto object-contain transition-opacity group-hover:opacity-90"
              />
              <span className="hidden sm:inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-mono tracking-wider uppercase bg-white/5 border border-white/10 text-slate-300">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Systems
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              <Link
                href="/"
                className={`px-3 py-2 text-xs font-medium rounded-lg transition-colors ${
                  pathname === '/'
                    ? 'text-white bg-white/10 font-semibold'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                Home
              </Link>

              {/* 1. Services Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setActiveDropdown(activeDropdown === 'services' ? null : 'services')}
                  onMouseEnter={() => setActiveDropdown('services')}
                  className={`px-3 py-2 text-xs font-medium rounded-lg flex items-center gap-1.5 transition-colors ${
                    activeDropdown === 'services' || pathname.startsWith('/services')
                      ? 'text-white bg-white/10 font-semibold'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                  aria-expanded={activeDropdown === 'services'}
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      activeDropdown === 'services' ? 'rotate-180 text-sky-400' : 'text-slate-400'
                    }`}
                  />
                </button>

                {activeDropdown === 'services' && (
                  <div
                    onMouseLeave={() => setActiveDropdown(null)}
                    className="absolute top-full left-0 w-[540px] bg-[#0E131F] border border-white/10 shadow-2xl p-4 rounded-xl mt-1.5 grid grid-cols-2 gap-2 animate-in fade-in slide-in-from-top-1 duration-150"
                  >
                    {CORE_SERVICES.map((s) => (
                      <Link
                        key={s.id}
                        href={s.href}
                        className="p-3 bg-white/[0.03] hover:bg-white/[0.08] border border-white/5 hover:border-sky-500/30 rounded-lg transition-all group flex gap-3"
                      >
                        <div className="p-2 rounded-md bg-white/5 border border-white/5 shrink-0 self-start">
                          {getServiceIcon(s.id)}
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-white group-hover:text-sky-400 transition-colors flex items-center gap-1">
                            <span>{s.title}</span>
                            <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </div>
                          <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-2 leading-relaxed">
                            {s.shortDescription}
                          </p>
                        </div>
                      </Link>
                    ))}

                    <div className="col-span-2 pt-2.5 mt-1 border-t border-white/5 flex items-center justify-between px-2 text-xs">
                      <span className="text-slate-400 text-[11px]">Bespoke architecture tailored to your stack</span>
                      <Link
                        href="/services"
                        className="text-sky-400 hover:text-sky-300 font-semibold flex items-center gap-1"
                      >
                        <span>Explore All Services</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* 2. Tools & Products Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setActiveDropdown(activeDropdown === 'tools' ? null : 'tools')}
                  onMouseEnter={() => setActiveDropdown('tools')}
                  className={`px-3 py-2 text-xs font-medium rounded-lg flex items-center gap-1.5 transition-colors ${
                    activeDropdown === 'tools' || pathname.startsWith('/tools') || pathname.startsWith('/lab')
                      ? 'text-white bg-white/10 font-semibold'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                  aria-expanded={activeDropdown === 'tools'}
                >
                  <span>Tools &amp; Products</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      activeDropdown === 'tools' ? 'rotate-180 text-sky-400' : 'text-slate-400'
                    }`}
                  />
                </button>

                {activeDropdown === 'tools' && (
                  <div
                    onMouseLeave={() => setActiveDropdown(null)}
                    className="absolute top-full left-0 w-[580px] bg-[#0E131F] border border-white/10 shadow-2xl p-4 rounded-xl mt-1.5 grid grid-cols-2 gap-2 animate-in fade-in slide-in-from-top-1 duration-150"
                  >
                    {AI_PRODUCTS.map((prod) => (
                      <Link
                        key={prod.id}
                        href={prod.url}
                        className="p-3 bg-white/[0.03] hover:bg-white/[0.08] border border-white/5 hover:border-emerald-500/30 rounded-lg transition-all group flex gap-3"
                      >
                        <div className="p-2 rounded-md bg-white/5 border border-white/5 shrink-0 self-start">
                          {getProductIcon(prod.id)}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-xs font-semibold text-white group-hover:text-emerald-400 truncate transition-colors">
                              {prod.name}
                            </span>
                            <span className="text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-white/5 text-slate-400 shrink-0">
                              {prod.badge}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-2 leading-relaxed">
                            {prod.shortDescription}
                          </p>
                        </div>
                      </Link>
                    ))}

                    <div className="col-span-2 pt-2.5 mt-1 border-t border-white/5 flex items-center justify-between px-2 text-xs">
                      <span className="text-slate-400 text-[11px]">Experience working tools and simulators live</span>
                      <Link
                        href="/tools"
                        className="text-emerald-400 hover:text-emerald-300 font-semibold flex items-center gap-1"
                      >
                        <span>Explore All Tools &amp; Products</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* 3. Industries */}
              <Link
                href="/industries"
                className={`px-3 py-2 text-xs font-medium rounded-lg transition-colors ${
                  pathname.startsWith('/industries')
                    ? 'text-white bg-white/10 font-semibold'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                Industries
              </Link>

              {/* 4. Insights / Blog */}
              <Link
                href="/insights"
                className={`px-3 py-2 text-xs font-medium rounded-lg transition-colors ${
                  pathname.startsWith('/insights') || pathname.startsWith('/blog')
                    ? 'text-white bg-white/10 font-semibold'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                Insights
              </Link>

              {/* 5. About Us */}
              <Link
                href="/about"
                className={`px-3 py-2 text-xs font-medium rounded-lg transition-colors ${
                  pathname === '/about'
                    ? 'text-white bg-white/10 font-semibold'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                About Us
              </Link>

              {/* 6. Contact */}
              <Link
                href="/contact"
                className={`px-3 py-2 text-xs font-medium rounded-lg transition-colors ${
                  pathname === '/contact'
                    ? 'text-white bg-white/10 font-semibold'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                Contact
              </Link>
            </nav>

            {/* Right CTAs */}
            <div className="hidden sm:flex items-center gap-3">
              <a
                href={`tel:${BRAND_INFO.phone}`}
                className="hidden xl:flex items-center gap-1.5 text-xs text-slate-300 hover:text-white transition-colors font-mono px-3 py-1.5 rounded-lg border border-white/5 bg-white/[0.02]"
              >
                <PhoneCall className="w-3.5 h-3.5 text-emerald-400" />
                <span>+1 (650) 491-3377</span>
              </a>

              <button
                type="button"
                onClick={handleBookClick}
                className="px-4 py-2 text-xs font-semibold rounded-lg bg-sky-500 hover:bg-sky-400 text-white transition-all shadow-md shadow-sky-500/20 hover:shadow-sky-500/30 flex items-center gap-2 group cursor-pointer"
              >
                <span>Book a Consultation</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="p-2.5 border border-white/10 bg-white/5 text-slate-300 hover:text-white rounded-lg min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-label="Open Navigation Menu"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Drawer (Responsive Drawer Navigation) */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-[#090D16] border-l border-white/10 p-6 overflow-y-auto flex flex-col justify-between shadow-2xl">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-white/10">
                <Link href="/" onClick={() => setMobileMenuOpen(false)}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/logo.svg" alt="Apex & Core" className="h-7 w-auto" />
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-lg bg-white/5 text-slate-400 hover:text-white"
                  aria-label="Close Navigation Menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="py-6 space-y-4">
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-sm font-medium text-white hover:text-sky-400 py-1"
                >
                  Home
                </Link>

                {/* Mobile Services */}
                <div className="space-y-2 pt-2 border-t border-white/5">
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    Services
                  </div>
                  {CORE_SERVICES.map((s) => (
                    <Link
                      key={s.id}
                      href={s.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-2.5 text-sm text-slate-300 hover:text-white py-1.5 pl-2"
                    >
                      {getServiceIcon(s.id)}
                      <span>{s.title}</span>
                    </Link>
                  ))}
                  <Link
                    href="/services"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-xs font-medium text-sky-400 hover:underline pl-2 pt-1"
                  >
                    View All Services &rarr;
                  </Link>
                </div>

                {/* Mobile Tools */}
                <div className="space-y-2 pt-2 border-t border-white/5">
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    Tools &amp; Products
                  </div>
                  {AI_PRODUCTS.map((prod) => (
                    <Link
                      key={prod.id}
                      href={prod.url}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-2.5 text-sm text-slate-300 hover:text-white py-1.5 pl-2"
                    >
                      {getProductIcon(prod.id)}
                      <span className="truncate">{prod.name}</span>
                    </Link>
                  ))}
                  <Link
                    href="/tools"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-xs font-medium text-emerald-400 hover:underline pl-2 pt-1"
                  >
                    View All Tools &rarr;
                  </Link>
                </div>

                {/* Other Navigation Links */}
                <div className="space-y-2 pt-2 border-t border-white/5">
                  <Link
                    href="/industries"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-sm font-medium text-white hover:text-sky-400 py-1"
                  >
                    Industries
                  </Link>
                  <Link
                    href="/insights"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-sm font-medium text-white hover:text-sky-400 py-1"
                  >
                    Insights &amp; Blog
                  </Link>
                  <Link
                    href="/about"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-sm font-medium text-white hover:text-sky-400 py-1"
                  >
                    About Us
                  </Link>
                  <Link
                    href="/contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-sm font-medium text-white hover:text-sky-400 py-1"
                  >
                    Contact
                  </Link>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-white/10 space-y-3">
              <a
                href={`tel:${BRAND_INFO.phone}`}
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg border border-white/10 text-xs font-mono text-slate-300 hover:text-white"
              >
                <PhoneCall className="w-3.5 h-3.5 text-emerald-400" />
                <span>US Desk: +1 (650) 491-3377</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleBookClick();
                }}
                className="w-full py-3 rounded-lg bg-sky-500 hover:bg-sky-400 text-white font-semibold text-xs transition-colors flex items-center justify-center gap-2"
              >
                <span>Book a Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
