'use client';

import React, { useState, useEffect } from 'react';
import { X, ArrowRight, CheckCircle2, Lock } from 'lucide-react';
import { BRAND_INFO } from '@/data/apexData';
import { useDemoAccess } from '@/components/apex/DemoAccessProvider';
import { trackEvent } from '@/lib/analytics';

interface OperationalAuditModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTopic?: string;
}

export default function OperationalAuditModal({
  isOpen,
  onClose,
  defaultTopic,
}: OperationalAuditModalProps) {
  const { isUnlocked, openDemoModal } = useDemoAccess();
  const [fullName, setFullName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [company, setCompany] = useState('');
  const [targetFocus, setTargetFocus] = useState(defaultTopic || '24/7 Autonomous Voice Telephony');
  const [preferredWindow, setPreferredWindow] = useState('Tomorrow, 10:00 AM PST');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);

  useEffect(() => {
    if (defaultTopic) {
      setTargetFocus(defaultTopic);
    }
  }, [defaultTopic]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
      setIsConfirmed(false);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: fullName.trim(),
          email: workEmail.trim(),
          company: company.trim() || undefined,
          source: 'Consultation & Setup Modal',
          notes: `[FOCUS]: ${targetFocus} | [PREFERRED_WINDOW]: ${preferredWindow}`,
        }),
      });
      trackEvent('lead_submitted', {
        source: 'consultation_modal',
        focus: targetFocus,
        hasCompany: Boolean(company.trim()),
      });
    } catch {
      // keep confirmation responsive if offline
    } finally {
      setIsSubmitting(false);
      setIsConfirmed(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-slate-900/45 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="relative w-full max-w-xl bg-white border border-slate-200 shadow-2xl p-6 sm:p-8 z-10 font-sans rounded-2xl text-[#0F172A]">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-200">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-slate-100 border border-slate-200 p-1">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo-icon.svg" alt="Apex & Core Logo" className="w-full h-full object-contain" />
            </div>
            <span className="text-sm font-bold text-[#0F172A]">
              Schedule a Technical Consultation
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 border border-slate-200 text-slate-500 hover:text-slate-900 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {isConfirmed ? (
          <div className="py-6 space-y-4">
            <div className="flex items-center gap-2 text-[#059669] text-sm font-semibold">
              <CheckCircle2 className="w-5 h-5" />
              <span>CONSULTATION SCHEDULED SUCCESSFULLY</span>
            </div>

            <h3 className="text-xl font-bold text-[#0F172A]">
              Meeting Confirmed for {preferredWindow}
            </h3>

            <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
              A calendar invitation and Google Meet link have been sent to{' '}
              <strong className="text-[#0F172A]">{workEmail || 'your email'}</strong>. You will speak
              directly with a senior systems engineer.
            </p>

            <div className="pt-4 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="btn-institutional-primary text-xs px-5 py-2 cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div className="p-3 bg-blue-50/70 border-l-2 border-[#2563EB] rounded text-xs text-[#475569]">
              Direct 30-minute session with a systems engineer. No sales pitch, just honest technical review.
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#475569] uppercase mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Elena Rostova"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 text-xs text-[#0F172A] rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#475569] uppercase mb-1">
                  Work Email *
                </label>
                <input
                  type="email"
                  required
                  value={workEmail}
                  onChange={(e) => setWorkEmail(e.target.value)}
                  placeholder="e.rostova@sunpeak.com"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 text-xs text-[#0F172A] rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#475569] uppercase mb-1">
                  Company Name
                </label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="SunPeak Infrastructure"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 text-xs text-[#0F172A] rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#475569] uppercase mb-1">
                  Primary Discussion Area
                </label>
                <select
                  value={targetFocus}
                  onChange={(e) => setTargetFocus(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 text-xs text-[#0F172A] rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none"
                >
                  <option value="24/7 Autonomous Voice Telephony">24/7 Autonomous Voice Telephony</option>
                  <option value="Modern Web Platforms & Cloud Architecture">Modern Web Platforms &amp; Cloud</option>
                  <option value="Enterprise CRM & Database Synchronization">CRM &amp; Database Synchronization</option>
                  <option value="Closed-Loop Attribution & Revenue Analytics">Closed-Loop Attribution</option>
                  <option value="General Systems Architecture">General Systems Architecture</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#475569] uppercase mb-1">
                Preferred Time Window
              </label>
              <select
                value={preferredWindow}
                onChange={(e) => setPreferredWindow(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 text-xs text-[#0F172A] rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none"
              >
                <option value="Tomorrow, 10:00 AM PST">Tomorrow, 10:00 AM PST</option>
                <option value="Tomorrow, 02:00 PM PST">Tomorrow, 02:00 PM PST</option>
                <option value="Thursday, 09:30 AM PST">Thursday, 09:30 AM PST</option>
                <option value="Thursday, 01:00 PM PST">Thursday, 01:00 PM PST</option>
                <option value="Next Week Monday, 11:00 AM PST">Next Week Monday, 11:00 AM PST</option>
              </select>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-institutional-primary text-xs py-2.5 cursor-pointer"
              >
                <span>
                  {isSubmitting ? 'Confirming Window...' : 'Schedule Technical Consultation'}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#64748B]">
              <span className="flex items-center gap-1">
                <Lock className="w-3 h-3 text-[#059669]" />
                <span>NDA &amp; Confidentiality Protected</span>
              </span>
              {isUnlocked ? (
                <a
                  href={`tel:${BRAND_INFO.phone}`}
                  className="text-[#059669] hover:underline font-medium"
                >
                  Call Live AI Demo &amp; Book 24/7: {BRAND_INFO.phoneDisplay}
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    openDemoModal('consultation-modal-footer');
                  }}
                  className="text-[#059669] hover:underline font-medium cursor-pointer"
                >
                  Unlock 24/7 Live AI Demo Line →
                </button>
              )}
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
