'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  X,
  PhoneCall,
  Lock,
  CheckCircle2,
  Copy,
  Check,
  AlertCircle,
  ShieldCheck,
} from 'lucide-react';
import { BRAND_INFO } from '@/data/apexData';
import { trackEvent } from '@/lib/analytics';

interface UnlockedLead {
  name: string;
  email: string;
  company?: string;
}

interface DemoAccessContextValue {
  isUnlocked: boolean;
  unlockedLead: UnlockedLead | null;
  openDemoModal: (source?: string) => void;
  closeDemoModal: () => void;
  unlockWithLead: (input: {
    name: string;
    email: string;
    company?: string;
    source: string;
    notes?: string;
  }) => Promise<{ ok: boolean; error?: string }>;
}

const DemoAccessContext = createContext<DemoAccessContextValue>({
  isUnlocked: false,
  unlockedLead: null,
  openDemoModal: () => {},
  closeDemoModal: () => {},
  unlockWithLead: async () => ({ ok: false }),
});

export function useDemoAccess() {
  return useContext(DemoAccessContext);
}

const STORAGE_KEY = 'apex_demo_dial_access_v1';
const EMAIL_REGEX = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

export default function DemoAccessProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [sourceContext, setSourceContext] = useState<string>('website-demo-cta');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [unlockedLead, setUnlockedLead] = useState<UnlockedLead | null>(null);

  // Form states
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  // Restore unlock status on client mount
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as UnlockedLead;
        if (parsed?.name && parsed?.email && EMAIL_REGEX.test(parsed.email)) {
          setUnlockedLead(parsed);
          setIsUnlocked(true);
        }
      }
    } catch {
      // sessionStorage not accessible
    }
  }, []);

  const closeDemoModal = useCallback(() => {
    setIsOpen(false);
    setErrorMsg('');
  }, []);

  const openDemoModal = useCallback((source?: string) => {
    if (source) setSourceContext(source);
    setErrorMsg('');
    setIsOpen(true);
    trackEvent('gate_modal_opened', { source: source || 'unknown' });
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDemoModal();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, closeDemoModal]);

  const unlockWithLead = useCallback(
    async ({
      name,
      email: rawEmail,
      company: rawCompany,
      source,
      notes,
    }: {
      name: string;
      email: string;
      company?: string;
      source: string;
      notes?: string;
    }): Promise<{ ok: boolean; error?: string }> => {
      const cleanName = name.trim();
      const cleanEmail = rawEmail.trim();
      const cleanCompany = (rawCompany || '').trim();

      if (cleanName.length < 2) {
        return { ok: false, error: 'Please enter your full name.' };
      }

      if (!EMAIL_REGEX.test(cleanEmail)) {
        return {
          ok: false,
          error: 'Please enter a valid email address (for example, name@company.com).',
        };
      }

      try {
        const res = await fetch('/api/leads', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: cleanName,
            email: cleanEmail,
            company: cleanCompany || undefined,
            source,
            notes: notes || `Unlocked gated access via ${source}`,
          }),
        });

        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          return {
            ok: false,
            error: data?.error || 'Could not verify details. Please check your email and try again.',
          };
        }

        const leadData: UnlockedLead = {
          name: cleanName,
          email: cleanEmail,
          ...(cleanCompany ? { company: cleanCompany } : {}),
        };

        setUnlockedLead(leadData);
        setIsUnlocked(true);
        trackEvent('pricing_demo_unlocked', {
          source,
          hasCompany: Boolean(cleanCompany),
        });
        try {
          sessionStorage.setItem(STORAGE_KEY, JSON.stringify(leadData));
        } catch {
          // ignore
        }
        return { ok: true };
      } catch {
        return {
          ok: false,
          error: 'Network error while verifying your details. Please try again.',
        };
      }
    },
    []
  );

  const handleUnlockSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setIsSubmitting(true);
    const result = await unlockWithLead({
      name: fullName,
      email,
      company,
      source: sourceContext,
      notes: `Unlocked 24/7 Live AI Voice Demo dial access via ${sourceContext}`,
    });
    if (!result.ok && result.error) {
      setErrorMsg(result.error);
    }
    setIsSubmitting(false);
  };

  const handleCopyNumber = async () => {
    try {
      await navigator.clipboard.writeText(BRAND_INFO.phoneDisplay);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable
    }
  };

  return (
    <DemoAccessContext.Provider
      value={{
        isUnlocked,
        unlockedLead,
        openDemoModal,
        closeDemoModal,
        unlockWithLead,
      }}
    >
      {children}

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Unlock 24/7 Live AI Demo Call"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            className="fixed inset-0 bg-slate-900/45 backdrop-blur-sm transition-opacity"
            onClick={closeDemoModal}
          />

          <div className="relative w-full max-w-md bg-white border border-slate-200 shadow-2xl p-6 sm:p-7 z-10 font-sans rounded-2xl text-[#0F172A]">
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-200">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center text-[#059669]">
                  <PhoneCall className="w-4 h-4" />
                </div>
                <span className="text-sm font-bold text-[#0F172A]">
                  {isUnlocked ? 'Live AI Demo Line Ready' : 'Unlock Live AI Demo Call'}
                </span>
              </div>

              <button
                type="button"
                onClick={closeDemoModal}
                aria-label="Close Demo Access Modal"
                className="p-1.5 border border-slate-200 text-slate-500 hover:text-slate-900 rounded-lg transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {isUnlocked ? (
              <div className="mt-5 space-y-4">
                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-xs text-emerald-800 flex items-center gap-2 font-medium">
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-[#059669]" />
                  <span>
                    Verified for {unlockedLead?.name} ({unlockedLead?.email})
                  </span>
                </div>

                <div className="p-5 bg-slate-50 border border-slate-200 rounded-xl text-center">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#64748B] mb-1.5">
                    24/7 Live AI Voice Receptionist
                  </div>
                  <div className="text-2xl font-bold font-mono text-[#0F172A] tracking-tight">
                    {BRAND_INFO.phoneDisplay}
                  </div>
                  <p className="text-xs text-[#475569] mt-2 leading-relaxed">
                    Call right now to ask about working hours, services, or book an appointment
                    live with our AI receptionist.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5">
                  <a
                    href={`tel:${BRAND_INFO.phone}`}
                    className="flex-1 min-h-[44px] px-4 py-2.5 rounded-lg bg-[#059669] hover:bg-[#047857] text-white font-bold text-xs inline-flex items-center justify-center gap-2 transition-colors shadow-sm"
                  >
                    <PhoneCall className="w-4 h-4 shrink-0" />
                    <span>Dial {BRAND_INFO.phoneDisplay}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyNumber}
                    className="min-h-[44px] px-4 py-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-200 text-xs font-semibold text-[#0F172A] inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#059669]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleUnlockSubmit} className="mt-5 space-y-4">
                <div className="p-3 bg-emerald-50/70 border-l-2 border-[#059669] rounded text-xs text-[#475569] leading-relaxed">
                  Enter your name and a valid email address to unlock our 24/7 AI Receptionist phone
                  number and test a live booking call.
                </div>

                {errorMsg && (
                  <div className="p-3 bg-rose-50 border border-rose-200 rounded-lg text-xs text-rose-700 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-[#475569] uppercase mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full min-h-[42px] px-3 py-2 bg-slate-50 border border-slate-200 text-xs text-[#0F172A] rounded-lg focus:bg-white focus:border-[#059669] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#475569] uppercase mb-1.5">
                    Valid Email ID *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="w-full min-h-[42px] px-3 py-2 bg-slate-50 border border-slate-200 text-xs text-[#0F172A] rounded-lg focus:bg-white focus:border-[#059669] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#475569] uppercase mb-1.5">
                    Company Name <span className="text-[#64748B] font-normal">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Acme Dental Group"
                    className="w-full min-h-[42px] px-3 py-2 bg-slate-50 border border-slate-200 text-xs text-[#0F172A] rounded-lg focus:bg-white focus:border-[#059669] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full min-h-[46px] px-4 py-3 rounded-lg bg-[#059669] hover:bg-[#047857] disabled:opacity-60 text-white font-bold text-xs inline-flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm"
                >
                  <Lock className="w-3.5 h-3.5 shrink-0" />
                  <span>{isSubmitting ? 'Verifying...' : 'Unlock Demo Number & Dial'}</span>
                </button>

                <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#64748B]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#059669]" />
                  <span>Instant unlock • Zero spam</span>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </DemoAccessContext.Provider>
  );
}
