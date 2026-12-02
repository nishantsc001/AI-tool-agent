'use client';

import React, { useState } from 'react';
import Navbar from '@/components/apex/Navbar';
import Hero from '@/components/apex/Hero';
import CapabilitiesSpecSheets from '@/components/apex/CapabilitiesSpecSheets';
import DiagnosticProtocol from '@/components/apex/DiagnosticProtocol';
import CaseHistories from '@/components/apex/CaseHistories';
import FeasibilityDiagnostic from '@/components/apex/FeasibilityDiagnostic';
import PricingSection from '@/components/apex/PricingSection';
import TechnicalIntake from '@/components/apex/TechnicalIntake';
import Footer from '@/components/apex/Footer';
import OperationalAuditModal from '@/components/apex/OperationalAuditModal';

export default function HomePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTopic, setModalTopic] = useState<string | undefined>(undefined);

  // Configuration passed from Estimator or Service cards to Contact Section
  const [contactConfig, setContactConfig] = useState<{
    challenge?: string;
    volume?: number;
    hoursSaved?: number;
    revenueImpact?: number;
    recommendation?: string;
    service?: string;
  } | null>(null);

  const handleOpenModal = (topic?: string) => {
    setModalTopic(topic);
    setIsModalOpen(true);
  };

  const handleScrollToServices = () => {
    const el = document.getElementById('services');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleScrollToProcess = () => {
    const el = document.getElementById('process');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectService = (serviceTitle: string) => {
    setContactConfig({ service: serviceTitle });
    const contactEl = document.getElementById('contact');
    if (contactEl) contactEl.scrollIntoView({ behavior: 'smooth' });
  };

  const handleEstimatorSelect = (config: {
    challenge: string;
    volume: number;
    hoursSaved: number;
    revenueImpact: number;
    recommendation: string;
  }) => {
    setContactConfig(config);
    const contactEl = document.getElementById('contact');
    if (contactEl) contactEl.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0D0F12] text-[#F3F4F6] flex flex-col font-sans selection:bg-[#2563EB] selection:text-white">
      {/* Navigation Header with Logo */}
      <Navbar onOpenConsultationModal={() => handleOpenModal()} />

      <main className="flex-1">
        {/* Hero Section with Architectural Banner Image */}
        <Hero
          onOpenConsultationModal={() => handleOpenModal()}
          onScrollToServices={handleScrollToServices}
          onScrollToProcess={handleScrollToProcess}
        />

        {/* Core Services Section with Real Photographic Cards */}
        <CapabilitiesSpecSheets onSelectService={handleSelectService} />

        {/* Our Engineering Process with Team Collaboration Photo */}
        <DiagnosticProtocol onOpenConsultationModal={() => handleOpenModal('Engineering Process & Scope Review')} />

        {/* Real-World Case Studies with Photography & Verified Outcomes */}
        <CaseHistories onOpenConsultationModal={() => handleOpenModal('Case Study Technical Review')} />

        {/* Interactive Project & ROI Estimator */}
        <FeasibilityDiagnostic onSelectConfiguration={handleEstimatorSelect} />

        {/* Gated Package Pricing Matrix */}
        <PricingSection variant="dark" onSelectPlan={(plan) => handleOpenModal(plan)} />

        {/* Direct Contact & Project Consultation Section */}
        <TechnicalIntake initialConfig={contactConfig} />
      </main>

      {/* Main Footer with Global Offices & Certifications */}
      <Footer onOpenConsultationModal={() => handleOpenModal()} />

      {/* Consultation Scheduling Modal */}
      <OperationalAuditModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultTopic={modalTopic}
      />
    </div>
  );
}
