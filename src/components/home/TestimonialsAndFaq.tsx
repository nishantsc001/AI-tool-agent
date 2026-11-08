'use client';

import React, { useState } from 'react';
import { Star, ChevronDown, ChevronUp, Quote, CheckCircle2 } from 'lucide-react';

const caseStudies = [
  {
    company: 'Apex Dental Partners (5 Locations)',
    author: 'Dr. Marcus Vance, Founder',
    result: '+142 New Patients / Mo',
    subtext: 'Missed emergency calls dropped from 38% to 0.4%',
    quote: 'Our front desk staff was constantly missing phone calls while checking in patients. Synthetix AI acts as our 24/7 receptionist. It schedules directly into Dentrix, checks insurance, and has added over $72,000 in monthly revenue.'
  },
  {
    company: 'SunPeak Energy Solutions',
    author: 'Elena Rostova, VP of Growth',
    result: '4.2x Meta & Google ROAS',
    subtext: 'Speed-to-lead cut from 3.5 hours to 38 seconds',
    quote: 'Before Synthetix, our ad leads sat in a spreadsheet for hours. Now, the moment someone clicks our ad and submits their address, the AI voice agent dials them in under 40 seconds. The CAPI feedback loop cut our cost per acquisition in half.'
  },
  {
    company: 'Thorne Luxury Real Estate',
    author: 'Julian Thorne, Managing Principal',
    result: '$1.4M Added Pipeline in 30 Days',
    subtext: 'Reactivated 1,800 stale database contacts automatically',
    quote: 'We fed our old database of 1,800 leads that hadn&apos;t responded in 6 months into the AI reactivation workflow. The voice agent held natural 2-minute conversations and booked 34 private buyer showings without my agents lifting a finger.'
  }
];

const faqs = [
  {
    q: 'How realistic does the AI Voice Calling Agent sound?',
    a: 'Our voice telephony is powered by sub-480ms streaming neural voice engines with real-time natural inflection, conversational pauses, and automatic interruption handling. Over 96% of callers do not realize they are speaking with an AI assistant.'
  },
  {
    q: 'How does the Ads and SEO integration produce optimum output?',
    a: 'Traditional ads and SEO send traffic to static forms and hope visitors wait around. We do two things: 1) We generate hyper-targeted programmatic landing pages that rank for high-intent buyer searches, and 2) When our AI voice agent qualifies a lead or closes a deal, we push that actual dollar value back into Meta CAPI and Google Ads OCT. This trains the ad algorithms to bid only on high-value buyers, slashing acquisition costs by up to 50%.'
  },
  {
    q: 'Can the AI transfer calls to a human agent when requested?',
    a: 'Yes! You can configure custom routing rules. If a VIP client calls, or a caller explicitly requests to speak with a human specialist, the AI seamlessly warm-transfers the call to your team phone number with a live audio summary or Slack alert.'
  },
  {
    q: 'What CRMs and calendars are supported?',
    a: 'We integrate natively with HubSpot, Salesforce, GoHighLevel, Zoho, Pipedrive, Google Calendar, Microsoft Outlook, and custom webhooks (via Zapier, Make, and n8n). Any CRM with an API or webhook can be connected in minutes.'
  },
  {
    q: 'How fast can our business get this fully deployed?',
    a: 'Turnkey deployment typically takes 3 to 5 business days. Our team configures your custom voice knowledge base, integrates your calendar and CRM, sets up the offline conversion tracking loops, and runs end-to-end test calls with you before going live.'
  }
];

export default function TestimonialsAndFaq() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section className="py-14 sm:py-16 md:py-20 relative overflow-hidden bg-[#070b14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Case Studies Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Star className="w-3.5 h-3.5 fill-sky-400" />
            Verified Case Studies
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-3">
            Proven Results Across Demanding Industries
          </h2>
          <p className="text-sm sm:text-base text-slate-300">
            Real companies solving real operational bottlenecks and driving explosive revenue growth.
          </p>
        </div>

        {/* 3 Case Study Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 sm:mb-14">
          {caseStudies.map((cs, idx) => (
            <div
              key={idx}
              className="glass-panel rounded-2xl p-6 sm:p-7 border border-white/10 bg-[#0d1424] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 text-amber-400 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>

                <div className="mb-4">
                  <div className="text-xl font-bold text-emerald-400 font-mono">{cs.result}</div>
                  <div className="text-xs text-slate-400 mt-0.5">{cs.subtext}</div>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed italic mb-6">
                  &quot;{cs.quote}&quot;
                </p>
              </div>

              <div className="pt-4 border-t border-white/5">
                <p className="text-xs font-bold text-white">{cs.author}</p>
                <p className="text-[11px] text-slate-400">{cs.company}</p>
              </div>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-6 sm:mb-8">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
              Frequently Asked Questions
            </h3>
            <p className="text-sm text-slate-400">
              Everything you need to know about our AI voice telephony, websites, and workflow engines.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-xl border border-white/10 bg-[#0e1628]/70 overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 hover:text-sky-300 transition-colors"
                  >
                    <span className="text-sm sm:text-base font-semibold text-white">
                      {faq.q}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-sky-400 shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-sm text-slate-300 leading-relaxed border-t border-white/5">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
