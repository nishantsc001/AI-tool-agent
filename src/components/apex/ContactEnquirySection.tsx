'use client';

import React, { useState } from 'react';
import { Mail, PhoneCall, MessageSquare, Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { BRAND_INFO } from '@/data/apexData';

interface ContactEnquirySectionProps {
  onOpenConsultationModal?: () => void;
}

export default function ContactEnquirySection({ onOpenConsultationModal }: ContactEnquirySectionProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: 'AI Voice Agents',
    description: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successTicket, setSuccessTicket] = useState<{ ticketId: string; slaHours: number } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!formData.name.trim() || !formData.email.trim()) {
      setError('Please provide your name and work email.');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          company: formData.company.trim(),
          notes: `[Service Requested: ${formData.service}]\n${formData.description.trim()}`,
          source: 'Homepage Final CTA Form',
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit enquiry. Please try again.');
      }

      setSuccessTicket({
        ticketId: data.ticketId || `ENG-2026-${Math.floor(1000 + Math.random() * 9000)}`,
        slaHours: data.slaHours || 4,
      });

      setFormData({
        name: '',
        email: '',
        company: '',
        service: 'AI Voice Agents',
        description: '',
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'An unexpected error occurred.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-[#090D16] border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Direct Contact Details & Context (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="text-xs font-mono font-semibold uppercase tracking-wider text-sky-400">
              08 / Direct Engagement
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
              Let&apos;s Build Something Intelligent.
            </h2>

            <p className="text-base text-slate-300 leading-relaxed">
              Have a business challenge or an idea in mind? Let&apos;s discuss how the right technology can help you move forward.
            </p>

            {/* Direct Contact Cards */}
            <div className="pt-4 space-y-3 font-mono text-xs">
              <a
                href={`mailto:${BRAND_INFO.email}`}
                className="p-3.5 rounded-xl bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 text-slate-300 hover:text-white flex items-center gap-3 transition-colors group"
              >
                <div className="w-8 h-8 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] text-slate-500 font-sans uppercase">Business Email</div>
                  <div className="font-semibold text-white">{BRAND_INFO.email}</div>
                </div>
              </a>

              <a
                href={`tel:${BRAND_INFO.phone}`}
                className="p-3.5 rounded-xl bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 text-slate-300 hover:text-white flex items-center gap-3 transition-colors group"
              >
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                  <PhoneCall className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] text-slate-500 font-sans uppercase">US Telephony Desk</div>
                  <div className="font-semibold text-white">+1 (650) 491-3377</div>
                </div>
              </a>

              <a
                href={`https://wa.me/${BRAND_INFO.whatsapp}?text=Hello%20Apex%20%26%20Core%2C%20I%20am%20interested%20in%20discussing%20a%20project.`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-xl bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 text-slate-300 hover:text-white flex items-center gap-3 transition-colors group"
              >
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] text-slate-500 font-sans uppercase">Global WhatsApp</div>
                  <div className="font-semibold text-white">+91-8825122097</div>
                </div>
              </a>
            </div>

            {onOpenConsultationModal && (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={onOpenConsultationModal}
                  className="w-full py-3 rounded-lg border border-sky-500/30 bg-sky-500/10 hover:bg-sky-500/20 text-sky-400 hover:text-sky-300 text-xs font-semibold transition-colors cursor-pointer"
                >
                  Schedule Live Zoom Architecture Call
                </button>
              </div>
            )}
          </div>

          {/* Right Column: Working Contact Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-[#0F1422] border border-white/10 shadow-2xl">
              {successTicket ? (
                <div className="p-6 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                  <h3 className="text-lg font-bold text-white">Enquiry Received</h3>
                  <p className="text-xs text-slate-300 leading-relaxed max-w-md mx-auto">
                    Your requirements have been securely logged. A systems architect will review your project and reply within{' '}
                    <span className="font-bold text-emerald-400">{successTicket.slaHours} hours</span>.
                  </p>
                  <div className="inline-block p-2 rounded bg-black/40 border border-white/10 font-mono text-[11px] text-slate-300">
                    Reference Ticket: <span className="text-emerald-400 font-bold">{successTicket.ticketId}</span>
                  </div>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setSuccessTicket(null)}
                      className="text-xs text-slate-400 hover:text-white underline"
                    >
                      Send another message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {error && (
                    <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 flex items-center gap-2 text-xs text-rose-400">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1.5">
                        Full Name <span className="text-sky-400">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Sarah Jenkins"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-sky-500 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1.5">
                        Business Email <span className="text-sky-400">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="s.jenkins@company.com"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-sky-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1.5">
                        Company Name
                      </label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="e.g. Vanguard Health Group"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-sky-500 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1.5">
                        Service Interested In
                      </label>
                      <select
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#141A28] border border-white/10 text-white text-xs focus:outline-none focus:border-sky-500 transition-colors"
                      >
                        <option value="AI Voice Agents">AI Voice Agents &amp; Receptionists</option>
                        <option value="AI Business Automation">AI Business Automation</option>
                        <option value="CRM & System Integrations">CRM &amp; System Integrations</option>
                        <option value="Custom Software Development">Custom Software Development</option>
                        <option value="Other / General Consultation">Other / General Consultation</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Project Description
                    </label>
                    <textarea
                      rows={4}
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="Tell us about your operational challenge, current software stack, and what you would like to achieve..."
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-sky-500 transition-colors resize-none"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-3 rounded-lg bg-sky-500 hover:bg-sky-400 disabled:opacity-50 text-white font-semibold text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-sky-500/20"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Submitting Enquiry...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Enquiry</span>
                          <Send className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  </div>

                  <p className="text-[11px] text-slate-500 text-center pt-2">
                    Direct engineering triage. We protect client confidentiality with mutual NDA standards.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
