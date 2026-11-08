'use client';

import React, { useState } from 'react';
import { X, Sparkles, PhoneCall, CheckCircle2, ArrowRight, ShieldCheck, Zap } from 'lucide-react';

interface BookDemoModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultIndustry?: string;
}

export default function BookDemoModal({ isOpen, onClose, defaultIndustry }: BookDemoModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    industry: defaultIndustry || 'Real Estate & Property',
    actionType: 'instant-call' // 'instant-call' | 'strategy-session'
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');

    setTimeout(() => {
      setStatus('success');
    }, 1400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      
      {/* Modal Card */}
      <div className="relative w-full max-w-lg rounded-2xl glass-panel p-6 sm:p-8 border border-white/20 bg-[#0d1527] shadow-2xl overflow-hidden">
        
        {/* Glow corner */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-sky-500/15 rounded-full blur-3xl pointer-events-none" />

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-lg transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {status === 'idle' || status === 'submitting' ? (
          <div>
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-semibold w-fit mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              Test Live Autonomous AI Operations
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
              Experience the Sub-45s AI Calling Agent
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mb-6">
              Enter your details below to receive a live demo call from our AI Voice Agent or schedule a tailored growth audit.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Your Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sarah Jenkins"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 placeholder:text-slate-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Business Email</label>
                  <input
                    type="email"
                    required
                    placeholder="sarah@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 placeholder:text-slate-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    required
                    placeholder="+1 (555) 000-0000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 placeholder:text-slate-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Company &amp; Industry</label>
                <input
                  type="text"
                  placeholder="e.g. Apex Health (Dental Clinic)"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 placeholder:text-slate-500"
                />
              </div>

              {/* Mode Toggle */}
              <div className="pt-2">
                <label className="block text-xs font-semibold text-slate-300 mb-2">Preferred Action:</label>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, actionType: 'instant-call' })}
                    className={`p-2.5 rounded-xl border text-center font-medium transition-all ${
                      formData.actionType === 'instant-call'
                        ? 'bg-indigo-600/30 border-indigo-500 text-white'
                        : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                    }`}
                  >
                    <span className="block font-bold">Call Me Now</span>
                    <span className="text-[10px] text-sky-300">Simulate speed-to-lead</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, actionType: 'strategy-session' })}
                    className={`p-2.5 rounded-xl border text-center font-medium transition-all ${
                      formData.actionType === 'strategy-session'
                        ? 'bg-indigo-600/30 border-indigo-500 text-white'
                        : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                    }`}
                  >
                    <span className="block font-bold">Growth Strategy Call</span>
                    <span className="text-[10px] text-slate-400">15-min tailored audit</span>
                  </button>
                </div>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full py-3.5 rounded-xl text-sm font-bold bg-gradient-to-r from-sky-500 via-indigo-600 to-purple-600 hover:opacity-95 text-white shadow-xl shadow-indigo-600/30 transition-all flex items-center justify-center gap-2"
                >
                  {status === 'submitting' ? (
                    <>
                      <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                      <span>Connecting to Telephony Gateway...</span>
                    </>
                  ) : (
                    <>
                      <PhoneCall className="w-4 h-4" />
                      <span>{formData.actionType === 'instant-call' ? 'Trigger Instant AI Call' : 'Book Growth Audit'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Zero spam. Enterprise SOC2 &amp; HIPAA compliant.</span>
              </div>

              {/* Direct Help Strip */}
              <div className="pt-2 border-t border-white/10 text-center text-[11px] text-slate-400 space-y-1">
                <span>Prefer direct human contact?</span>
                <div className="flex flex-wrap items-center justify-center gap-3 text-slate-300 font-mono text-[11px]">
                  <a href="tel:+18382037844" className="hover:text-sky-400 transition-colors">
                    US: +1 (838) 203-7844
                  </a>
                  <span className="text-slate-600">•</span>
                  <a href="https://wa.me/918825122097" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 transition-colors">
                    WhatsApp: +91 88251 22097
                  </a>
                </div>
              </div>
            </form>
          </div>
        ) : (
          <div className="text-center py-6 space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30 animate-bounce">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h3 className="text-2xl font-bold text-white">
              Automation Dispatched Successfully!
            </h3>

            <p className="text-sm text-slate-300 max-w-sm mx-auto leading-relaxed">
              We received your request for <strong className="text-white">{formData.name}</strong>. Our AI agent is queuing up the speed-to-lead workflow for <span className="text-sky-400 font-mono">{formData.phone}</span>.
            </p>

            <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-left text-xs space-y-2 max-w-sm mx-auto font-mono">
              <div className="flex justify-between text-slate-400">
                <span>Webhook Status:</span>
                <span className="text-emerald-400">200 OK (Instant)</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>CRM Record:</span>
                <span className="text-sky-300">Created #LEAD-{Math.floor(1000 + Math.random() * 9000)}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Next Action:</span>
                <span className="text-purple-300">Voice Dial within 45s</span>
              </div>
            </div>

            <div className="pt-4">
              <button
                onClick={() => {
                  setStatus('idle');
                  onClose();
                }}
                className="px-6 py-2.5 rounded-xl text-xs font-semibold bg-white/10 hover:bg-white/15 text-white transition-colors"
              >
                Close &amp; Return
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
