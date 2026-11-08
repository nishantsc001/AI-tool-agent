'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Bot, PhoneCall, Sparkles, LayoutDashboard, Menu, X, ArrowRight } from 'lucide-react';

interface NavbarProps {
  onOpenDemo?: () => void;
}

export default function Navbar({ onOpenDemo }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#090d16]/90 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/40 py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-sky-500 to-emerald-400 p-[1.5px] shadow-lg shadow-indigo-500/20 group-hover:shadow-indigo-500/40 transition-shadow">
              <div className="w-full h-full bg-[#090d16] rounded-[10px] flex items-center justify-center">
                <Bot className="w-5 h-5 text-sky-400 group-hover:scale-110 transition-transform" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg tracking-tight text-white flex items-center gap-1.5">
                Synthetix <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-indigo-400">AI</span>
              </span>
              <span className="text-[10px] uppercase tracking-wider text-slate-400 font-medium">
                Autonomous Growth Suite
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            <a
              href="#voice-agents"
              className="text-sm font-medium text-slate-300 hover:text-white transition-colors flex items-center gap-1.5"
            >
              <PhoneCall className="w-3.5 h-3.5 text-sky-400" />
              Voice Agents
            </a>
            <a
              href="#websites-growth"
              className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
            >
              Websites & Ads SEO
            </a>
            <a
              href="#crm-workflows"
              className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
            >
              CRM Automations
            </a>
            <a
              href="#roi-calculator"
              className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
            >
              ROI Calculator
            </a>
            <a
              href="#pricing"
              className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
            >
              Pricing
            </a>
            <a
              href="#contact-intake"
              className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
            >
              Contact &amp; Quote
            </a>
          </nav>

          {/* CTA Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/dashboard"
              className="flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 transition-colors"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <LayoutDashboard className="w-4 h-4 text-emerald-400" />
              Live Dashboard
            </Link>

            <button
              onClick={onOpenDemo}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-gradient-to-r from-sky-500 via-indigo-600 to-purple-600 hover:opacity-90 text-white shadow-md shadow-indigo-500/25 transition-all active:scale-95"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Simulate Voice Call</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-2">
            <Link
              href="/dashboard"
              className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-white/5 border border-white/10 text-slate-200 flex items-center gap-1.5"
            >
              <LayoutDashboard className="w-3.5 h-3.5 text-emerald-400" />
              Dashboard
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-400 hover:text-white rounded-lg focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0e1424] border-b border-white/10 px-4 pt-3 pb-5 space-y-3 mt-2 shadow-2xl">
          <a
            href="#voice-agents"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm text-slate-200 font-medium hover:text-sky-400"
          >
            AI Voice Agents
          </a>
          <a
            href="#websites-growth"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm text-slate-200 font-medium hover:text-sky-400"
          >
            Websites, SEO & Ads
          </a>
          <a
            href="#crm-workflows"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm text-slate-200 font-medium hover:text-sky-400"
          >
            CRM & Prospect Workflows
          </a>
          <a
            href="#roi-calculator"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm text-slate-200 font-medium hover:text-sky-400"
          >
            ROI Calculator
          </a>
          <a
            href="#pricing"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm text-slate-200 font-medium hover:text-sky-400"
          >
            Pricing &amp; Maintenance
          </a>
          <a
            href="#contact-intake"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm text-slate-200 font-medium hover:text-sky-400"
          >
            Contact &amp; Custom Quote
          </a>
          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDemo?.();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold bg-gradient-to-r from-sky-500 to-indigo-600 text-white"
            >
              <Sparkles className="w-4 h-4" />
              Simulate Live Voice Call
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
