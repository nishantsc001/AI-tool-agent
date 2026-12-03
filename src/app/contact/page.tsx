'use client';

import React, { useState } from 'react';
import Navbar from '@/components/apex/Navbar';
import Footer from '@/components/apex/Footer';
import TechnicalIntake from '@/components/apex/TechnicalIntake';
import OperationalAuditModal from '@/components/apex/OperationalAuditModal';

export default function ContactPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-transparent text-[#0F172A] flex flex-col font-sans selection:bg-[#2563EB] selection:text-white">
      <Navbar onOpenConsultationModal={() => setIsModalOpen(true)} />

      <main className="flex-1 pt-28 md:pt-36 pb-16">
        <div className="relative py-12 md:py-16 border-b border-slate-200/80 overflow-hidden">
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl p-7 sm:p-9 rounded-2xl bg-white/88 backdrop-blur-md border border-slate-200 shadow-sm">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-semibold text-[#2563EB] mb-4">
                <span>Technical Advisory &amp; Client Engagement</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#0F172A]">
                Direct Contact &amp; Engineering Consultation
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[#475569] leading-relaxed">
                Connect directly with our systems engineering desk. We review your requirements,
                answer technical questions, and evaluate automation or platform feasibility without sales pressure.
              </p>
            </div>
          </div>
        </div>

        <TechnicalIntake />
      </main>

      <Footer onOpenConsultationModal={() => setIsModalOpen(true)} />

      <OperationalAuditModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
