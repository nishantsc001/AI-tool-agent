'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  Bot,
  PhoneCall,
  Sparkles,
  LayoutDashboard,
  Menu,
  X,
  ArrowRight,
  Globe,
  Workflow,
  Calculator,
  Zap,
  FileText,
  MessageSquare,
  ChevronDown
} from 'lucide-react';

interface NavbarProps {
  onOpenDemo?: () => void;
}

export default function Navbar({ onOpenDemo }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu if clicked outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    if (isMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMenuOpen]);

  const navItems = [
    {
      name: 'Voice Agents',
      href: '#voice-agents',
      icon: PhoneCall,
      color: 'text-sky-400',
      desc: '24/7 Inbound & sub-45s speed-to-lead calling'
    },
    {
      name: 'Websites & Ads SEO',
      href: '#websites-growth',
      icon: Globe,
      color: 'text-indigo-400',
      desc: 'Programmatic SEO & Meta/Google CAPI closed loop'
    },
    {
      name: 'CRM Automations',
      href: '#crm-workflows',
      icon: Workflow,
      color: 'text-purple-400',
      desc: 'Autonomous multi-channel prospect pipelines'
    },
    {
      name: 'ROI Calculator',
      href: '#roi-calculator',
      icon: Calculator,
      color: 'text-emerald-400',
      desc: 'Calculate estimated revenue & hours saved'
    },
    {
      name: 'Pricing & Maintenance',
      href: '#pricing',
      icon: Zap,
      color: 'text-amber-400',
      desc: 'One-time setup fee + monthly infrastructure'
    },
    {
      name: 'Contact & Quote',
      href: '#contact-intake',
      icon: FileText,
      color: 'text-rose-400',
      desc: 'Custom project discovery & intake form'
    }
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#090d16]/95 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/40 py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo on Left */}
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

          {/* Right Top Corner Controls & Menu */}
          <div className="flex items-center gap-3" ref={menuRef}>
            
            {/* Quick Live Dashboard Button */}
            <Link
              href="/dashboard"
              className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 transition-colors"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <LayoutDashboard className="w-3.5 h-3.5 text-emerald-400" />
              <span>Dashboard</span>
            </Link>

            {/* Quick Simulate Button */}
            <button
              onClick={onOpenDemo}
              className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-sky-500 via-indigo-600 to-purple-600 hover:opacity-90 text-white shadow-md shadow-indigo-500/25 transition-all active:scale-95"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Simulate Call</span>
            </button>

            {/* Menu Trigger Button in Top Right Corner */}
            <div className="relative">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className={`flex items-center gap-2.5 px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                  isMenuOpen
                    ? 'bg-indigo-600 text-white border-indigo-400 shadow-lg shadow-indigo-600/30'
                    : 'bg-white/5 hover:bg-white/10 text-white border-white/15 hover:border-white/25'
                }`}
                aria-label="Toggle navigation menu"
              >
                {isMenuOpen ? (
                  <X className="w-4 h-4 text-white" />
                ) : (
                  <Menu className="w-4 h-4 text-sky-400" />
                )}
                <span>Menu</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Top-Right Dropdown / Popover Menu */}
              {isMenuOpen && (
                <div className="absolute right-0 top-full mt-2.5 w-80 sm:w-96 rounded-2xl glass-panel p-4 border border-white/20 bg-[#0d1527]/98 shadow-2xl backdrop-blur-2xl animate-in fade-in slide-in-from-top-2 duration-200 text-xs z-50">
                  
                  {/* Menu Header */}
                  <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-2">
                    <span className="font-bold text-slate-300 uppercase tracking-wider text-[11px]">
                      Navigation &amp; Solutions
                    </span>
                    <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                      Telephony Live
                    </span>
                  </div>

                  {/* Nav Links List */}
                  <div className="space-y-1">
                    {navItems.map((item) => {
                      const Icon = item.icon;
                      return (
                        <a
                          key={item.name}
                          href={item.href}
                          onClick={() => setIsMenuOpen(false)}
                          className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/5 border border-transparent hover:border-white/5 transition-all group"
                        >
                          <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-110 transition-transform">
                            <Icon className={`w-4 h-4 ${item.color}`} />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between text-white font-semibold text-xs group-hover:text-sky-300 transition-colors">
                              <span>{item.name}</span>
                              <ArrowRight className="w-3 h-3 text-slate-500 group-hover:text-sky-400 group-hover:translate-x-0.5 transition-all" />
                            </div>
                            <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">
                              {item.desc}
                            </p>
                          </div>
                        </a>
                      );
                    })}
                  </div>

                  {/* Dashboard Featured Link inside Menu */}
                  <div className="pt-2.5 mt-2 border-t border-white/10">
                    <Link
                      href="/dashboard"
                      onClick={() => setIsMenuOpen(false)}
                      className="w-full flex items-center justify-between p-2.5 rounded-xl bg-gradient-to-r from-emerald-500/10 to-indigo-500/10 border border-emerald-500/20 hover:border-emerald-500/40 transition-all text-xs"
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        <LayoutDashboard className="w-4 h-4 text-emerald-400" />
                        <span className="font-bold text-white">Open Live Dashboard</span>
                      </div>
                      <span className="text-[10px] text-emerald-400 font-mono font-semibold">CRM &amp; Calls →</span>
                    </Link>
                  </div>

                  {/* Direct Contact strip inside menu */}
                  <div className="pt-2 mt-2 border-t border-white/5 flex items-center justify-between text-[11px] text-slate-400 px-1">
                    <span>US Line: <a href="tel:+18382037844" className="text-slate-300 hover:text-white font-mono">+1 (838) 203-7844</a></span>
                    <a
                      href="https://wa.me/918825122097"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-400 hover:underline flex items-center gap-1 font-mono font-medium"
                    >
                      <MessageSquare className="w-3 h-3" /> WhatsApp
                    </a>
                  </div>

                </div>
              )}
            </div>

          </div>

        </div>
      </div>
    </header>
  );
}
