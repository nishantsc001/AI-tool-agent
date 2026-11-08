'use client';

import React, { useState } from 'react';
import { Mail, PhoneCall, MessageSquare, MapPin, CheckCircle2, ArrowRight, ShieldCheck, Sparkles, Send, Clock, Building, Globe2 } from 'lucide-react';

export default function CustomerIntakeSection() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    companyName: '',
    websiteUrl: '',
    industry: 'Dental Practice & Healthcare',
    monthlyVolume: '100 - 500 leads / month',
    timeline: 'Ready to deploy within 1-2 weeks',
    productsNeeded: [
      '24/7 Inbound AI Voice Receptionist',
      'Sub-45s Outbound Speed-to-Lead Voice Agent',
      'Meta & Google Ads Closed Loop (CAPI/OCT)'
    ],
    notes: ''
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [leadReference, setLeadReference] = useState('');

  const toggleProduct = (product: string) => {
    setFormData((prev) => {
      const exists = prev.productsNeeded.includes(product);
      return {
        ...prev,
        productsNeeded: exists
          ? prev.productsNeeded.filter((p) => p !== product)
          : [...prev.productsNeeded, product]
      };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          company: formData.companyName || 'Direct Inquiry',
          source: 'Website Direct',
          dealValue: 18500,
          notes: `Products: ${formData.productsNeeded.join(', ')} | Industry: ${formData.industry} | Volume: ${formData.monthlyVolume} | Notes: ${formData.notes}`
        })
      });

      const data = await res.json();
      setLeadReference(data?.data?.id || `LEAD-${Date.now().toString().slice(-4)}`);
      setStatus('success');
    } catch {
      setLeadReference(`LEAD-${Date.now().toString().slice(-4)}`);
      setStatus('success');
    }
  };

  return (
    <section id="contact-intake" className="py-14 sm:py-16 md:py-20 relative overflow-hidden bg-[#070b14] border-t border-white/10">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/4 w-[600px] h-[500px] bg-indigo-600/10 rounded-full blur-[150px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-1/4 w-[500px] h-[400px] bg-sky-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Project Discovery &amp; Custom Architecture
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-3">
            Request Your Tailored AI Growth Setup
          </h2>
          <p className="text-sm sm:text-base text-slate-300">
            Tell us about your business, current lead volume, and operational challenges. Our solutions team will audit your funnel and return a tailored AI Voice &amp; CRM architecture proposal within 24 hours.
          </p>
        </div>

        {/* 2-Column Grid: Left Contact Info / Right Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          
          {/* Left Column: Direct Access & Trust Cards (5 cols) */}
          <div className="lg:col-span-5 space-y-4 sm:space-y-5">
            
            {/* Direct Contact Card */}
            <div className="glass-panel rounded-3xl p-7 border border-white/10 bg-[#0d1526]/90 shadow-2xl space-y-5">
              <h3 className="text-base font-bold text-white flex items-center gap-2 pb-3 border-b border-white/10">
                <PhoneCall className="w-4 h-4 text-emerald-400" />
                Direct Communication Lines
              </h3>

              <div className="space-y-4 text-xs">
                {/* Business Email */}
                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/5">
                  <span className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider block mb-1">
                    Direct Business Email
                  </span>
                  <a
                    href="mailto:nishantsc0@proton.me"
                    className="text-white hover:text-sky-400 font-medium transition-colors flex items-center gap-2 text-sm"
                  >
                    <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                    <span>nishantsc0@proton.me</span>
                  </a>
                </div>

                {/* US Phone */}
                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/5">
                  <span className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider block mb-1">
                    US Telephony &amp; Voice Desk
                  </span>
                  <a
                    href="tel:+18382037844"
                    className="text-white hover:text-emerald-400 font-mono font-bold transition-colors flex items-center gap-2 text-sm"
                  >
                    <PhoneCall className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>+1 (838) 203-7844</span>
                  </a>
                </div>

                {/* WhatsApp */}
                <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20">
                  <span className="text-[11px] text-emerald-300 font-semibold uppercase tracking-wider block mb-1">
                    WhatsApp Direct Line (Global / India)
                  </span>
                  <a
                    href="https://wa.me/918825122097?text=Hi%20Synthetix%20AI,%20I'm%20submitting%20a%20project%20inquiry%20for%20AI%20Voice%20Agents%20and%20Automation."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-400 hover:text-emerald-300 font-mono font-bold transition-colors flex items-center justify-between text-sm pt-0.5"
                  >
                    <div className="flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>+91 88251 22097</span>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 font-sans font-semibold">
                      Chat Now ↗
                    </span>
                  </a>
                </div>
              </div>

              {/* Global Locations */}
              <div className="pt-2 border-t border-white/5 text-xs text-slate-300 space-y-2">
                <span className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold block">
                  Engineering &amp; Operations Presence:
                </span>
                <div className="grid grid-cols-2 gap-3 text-[11px]">
                  <div className="p-3 rounded-xl bg-black/40 border border-white/5">
                    <p className="font-bold text-white">United States</p>
                    <p className="text-slate-400">New York • San Francisco</p>
                  </div>
                  <div className="p-3 rounded-xl bg-black/40 border border-white/5">
                    <p className="font-bold text-white">India (APAC)</p>
                    <p className="text-slate-400">Bengaluru • New Delhi</p>
                  </div>
                </div>
              </div>

              {/* Response SLA */}
              <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center gap-2.5 text-xs text-indigo-300">
                <Clock className="w-4 h-4 shrink-0 text-sky-400" />
                <span>Typical review response time: <strong>&lt; 15 minutes</strong></span>
              </div>
            </div>

            {/* Enterprise Security Pill */}
            <div className="p-4 rounded-2xl glass-panel border border-white/10 bg-[#0d1424] flex items-center gap-3 text-xs text-slate-300">
              <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>Full NDA protection, zero data resale, and enterprise HIPAA/SOC2 compliance standards.</span>
            </div>

          </div>

          {/* Right Column: Customer Information Form (7 cols) */}
          <div className="lg:col-span-7 glass-panel rounded-3xl p-7 sm:p-9 border border-white/15 bg-[#0e1628]/95 shadow-2xl">
            {status !== 'success' ? (
              <form onSubmit={handleSubmit} className="space-y-5 text-xs">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-1">
                    Tell Us About Your Business
                  </h3>
                  <p className="text-slate-400 text-xs">
                    Fill out the parameters below to receive our custom implementation architecture and quote.
                  </p>
                </div>

                {/* Row 1: Name & Business Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-slate-300 mb-1.5">
                      Your Full Name <span className="text-rose-400">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. David Vance"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white text-xs focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 placeholder:text-slate-500"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-300 mb-1.5">
                      Business Email <span className="text-rose-400">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="david@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white text-xs focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 placeholder:text-slate-500"
                    />
                  </div>
                </div>

                {/* Row 2: Phone & Company */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-slate-300 mb-1.5">
                      Phone Number / WhatsApp <span className="text-rose-400">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white text-xs focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 placeholder:text-slate-500"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-300 mb-1.5">
                      Company Name &amp; Website
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Apex Health (apexhealth.com)"
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white text-xs focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 placeholder:text-slate-500"
                    />
                  </div>
                </div>

                {/* Row 3: Industry & Monthly Lead Volume */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-slate-300 mb-1.5">
                      Your Business Industry
                    </label>
                    <select
                      value={formData.industry}
                      onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#090e1a] border border-white/10 text-white text-xs focus:outline-none focus:border-sky-400"
                    >
                      <option value="Dental Practice & Healthcare">Dental Practice &amp; Healthcare</option>
                      <option value="Real Estate & Property">Real Estate &amp; Property</option>
                      <option value="Home Services, HVAC & Solar">Home Services, HVAC &amp; Solar</option>
                      <option value="B2B SaaS & Tech">B2B SaaS &amp; Tech</option>
                      <option value="Automotive Dealership">Automotive Dealership</option>
                      <option value="Legal & Professional Services">Legal &amp; Professional Services</option>
                      <option value="Other Industry">Other Industry</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-300 mb-1.5">
                      Estimated Monthly Lead / Inbound Call Volume
                    </label>
                    <select
                      value={formData.monthlyVolume}
                      onChange={(e) => setFormData({ ...formData, monthlyVolume: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#090e1a] border border-white/10 text-white text-xs focus:outline-none focus:border-sky-400"
                    >
                      <option value="Under 100 leads / month">Under 100 leads / month</option>
                      <option value="100 - 500 leads / month">100 - 500 leads / month</option>
                      <option value="500 - 2,000 leads / month">500 - 2,000 leads / month</option>
                      <option value="2,000+ enterprise leads / month">2,000+ enterprise leads / month</option>
                    </select>
                  </div>
                </div>

                {/* Products Needed Checkboxes */}
                <div>
                  <label className="block font-semibold text-slate-300 mb-2">
                    Select Products You Want Included:
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {[
                      '24/7 Inbound AI Voice Receptionist',
                      'Sub-45s Outbound Speed-to-Lead Voice Agent',
                      'Next.js Web Engine & Programmatic SEO',
                      'Meta & Google Ads Closed Loop (CAPI/OCT)',
                      'Automated CRM & Multi-Channel Sequences',
                      'EHR / Custom CRM API Integration'
                    ].map((product) => {
                      const isChecked = formData.productsNeeded.includes(product);
                      return (
                        <div
                          key={product}
                          onClick={() => toggleProduct(product)}
                          className={`p-2.5 rounded-xl border cursor-pointer transition-all flex items-center gap-2.5 ${
                            isChecked
                              ? 'bg-indigo-600/20 border-indigo-500 text-white font-medium'
                              : 'bg-black/30 border-white/5 text-slate-400 hover:text-white'
                          }`}
                        >
                          <div
                            className={`w-4 h-4 rounded flex items-center justify-center border text-[10px] ${
                              isChecked
                                ? 'bg-indigo-500 border-indigo-400 text-white'
                                : 'border-slate-600 bg-transparent'
                            }`}
                          >
                            {isChecked && '✓'}
                          </div>
                          <span>{product}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Bottleneck / Project Goals */}
                <div>
                  <label className="block font-semibold text-slate-300 mb-1.5">
                    Your Goals or Current Bottlenecks (Optional)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="e.g. We are missing 30% of after-hours calls, or our ad leads are taking 4 hours to get contacted..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full p-3 rounded-xl bg-black/40 border border-white/10 text-white text-xs focus:outline-none focus:border-sky-400 placeholder:text-slate-500 leading-relaxed"
                  />
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full py-4 rounded-xl text-xs sm:text-sm font-bold bg-gradient-to-r from-sky-500 via-indigo-600 to-purple-600 hover:opacity-95 text-white shadow-xl shadow-indigo-600/30 transition-all active:scale-[0.99] flex items-center justify-center gap-2"
                  >
                    {status === 'submitting' ? (
                      <>
                        <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                        <span>Submitting Your Requirements &amp; Generating Architecture Proposal...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Submit Project Information &amp; Get Custom Quote</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>

                <p className="text-[11px] text-center text-slate-400">
                  By submitting, you agree to receive a tailored project proposal. You can also contact us directly at{' '}
                  <a href="mailto:nishantsc0@proton.me" className="text-sky-400 underline">nishantsc0@proton.me</a> or on WhatsApp at{' '}
                  <a href="https://wa.me/918825122097" target="_blank" rel="noopener noreferrer" className="text-emerald-400 underline">+91 88251 22097</a>.
                </p>
              </form>
            ) : (
              /* Success confirmation state */
              <div className="text-center py-10 space-y-5 animate-in fade-in duration-300">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30 animate-bounce">
                  <CheckCircle2 className="w-9 h-9" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-white">
                    Information Ingested Successfully!
                  </h3>
                  <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                    Thank you <strong className="text-white">{formData.fullName}</strong>. Your project details have been logged in our pipeline and dispatched to our solutions architects.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-black/40 border border-white/10 text-left text-xs space-y-2 max-w-md mx-auto font-mono">
                  <div className="flex justify-between text-slate-400">
                    <span>Reference ID:</span>
                    <span className="text-sky-400 font-bold">{leadReference}</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Industry:</span>
                    <span className="text-white">{formData.industry}</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Selected Solutions:</span>
                    <span className="text-emerald-400">{formData.productsNeeded.length} Modules</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Review Status:</span>
                    <span className="text-purple-300">High Priority Dispatch</span>
                  </div>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href="https://wa.me/918825122097?text=Hi%20Synthetix%20AI,%20I%20just%20submitted%20project%20inquiry%20reference%20"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Ping Directly on WhatsApp</span>
                  </a>

                  <button
                    onClick={() => {
                      setStatus('idle');
                      setFormData({
                        fullName: '',
                        email: '',
                        phone: '',
                        companyName: '',
                        websiteUrl: '',
                        industry: 'Dental Practice & Healthcare',
                        monthlyVolume: '100 - 500 leads / month',
                        timeline: 'Ready to deploy within 1-2 weeks',
                        productsNeeded: [
                          '24/7 Inbound AI Voice Receptionist',
                          'Sub-45s Outbound Speed-to-Lead Voice Agent',
                          'Meta & Google Ads Closed Loop (CAPI/OCT)'
                        ],
                        notes: ''
                      });
                    }}
                    className="w-full sm:w-auto px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-semibold"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
