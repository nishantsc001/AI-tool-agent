'use client';

import React, { useState } from 'react';
import Navbar from '@/components/apex/Navbar';
import Footer from '@/components/apex/Footer';
import TechnicalIntake from '@/components/apex/TechnicalIntake';
import OperationalAuditModal from '@/components/apex/OperationalAuditModal';
import { BRAND_INFO } from '@/data/apexData';
import { PhoneCall, Mail, MessageSquare, ShieldCheck, MapPin, Clock, ArrowRight } from 'lucide-react';

export default function ContactPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#161D2A] text-[#F3F4F6] flex flex-col font-sans selection:bg-[#2563EB] selection:text-white">
      <Navbar onOpenConsultationModal={() => setIsModalOpen(true)} />

      <main className="flex-1 pt-36 md:pt-44 pb-20">
        {/* Contact Hero Banner */}
        <div className="relative py-16 md:py-24 border-b border-[#344056] overflow-hidden bg-[#161D2A]">
          <div className="absolute inset-0 z-0 pointer-events-none">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1800&q=80"
              alt="Apex & Core Systems Engineering Headquarters"
              className="w-full h-full object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#161D2A] via-[#161D2A]/85 to-transparent" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#20293A] border border-[#344056] text-xs font-medium text-[#3B82F6] mb-4">
                <span>Technical Advisory &amp; Client Engagement</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#F3F4F6]">
                Direct Contact &amp; Engineering Consultation
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[#D1D5DB] leading-relaxed">
                Connect directly with our systems engineering desk. We review your requirements,
                answer technical questions, and evaluate automation or platform feasibility without sales pressure.
              </p>
            </div>
          </div>
        </div>

        {/* Contact & Technical Intake Component */}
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
