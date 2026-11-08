'use client';

import React, { useState } from 'react';
import Navbar from '../components/layout/Navbar';
import Hero from '../components/home/Hero';
import VoiceAgentDemo from '../components/home/VoiceAgentDemo';
import WebsitesGrowthSection from '../components/home/WebsitesGrowthSection';
import CrmWorkflowSection from '../components/home/CrmWorkflowSection';
import RoiCalculator from '../components/home/RoiCalculator';
import PricingSection from '../components/home/PricingSection';
import TestimonialsAndFaq from '../components/home/TestimonialsAndFaq';
import CustomerIntakeSection from '../components/home/CustomerIntakeSection';
import Footer from '../components/layout/Footer';
import BookDemoModal from '../components/home/BookDemoModal';
import FloatingContactWidget from '../components/layout/FloatingContactWidget';

export default function HomePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalIndustry, setModalIndustry] = useState<string | undefined>(undefined);

  const handleOpenModal = (industry?: string) => {
    setModalIndustry(industry);
    setIsModalOpen(true);
  };

  const handleScrollToVoiceDemo = () => {
    const el = document.getElementById('voice-agents');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-white flex flex-col selection:bg-indigo-500 selection:text-white">
      {/* Top Navbar */}
      <Navbar onOpenDemo={() => handleOpenModal()} />

      <main className="flex-1">
        {/* Hero Section */}
        <Hero
          onOpenDemo={() => handleOpenModal()}
          onOpenVoiceSimulator={handleScrollToVoiceDemo}
        />

        {/* AI Voice Calling Section with Live Audio Simulation */}
        <VoiceAgentDemo onOpenBookingModal={handleOpenModal} />

        {/* Websites & Growth (SEO + Ads CAPI Closed Loop) */}
        <WebsitesGrowthSection />

        {/* CRM & Multi-Channel Workflow Automation */}
        <CrmWorkflowSection />

        {/* Interactive ROI & Revenue Expansion Calculator */}
        <RoiCalculator onOpenBooking={() => handleOpenModal()} />

        {/* Transparent Pricing Packages */}
        <PricingSection onSelectPlan={(plan) => handleOpenModal(plan)} />

        {/* Case Studies & FAQ */}
        <TestimonialsAndFaq />

        {/* Customer Information & Project Intake Form */}
        <CustomerIntakeSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Booking / Speed-to-Lead Test Modal */}
      <BookDemoModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultIndustry={modalIndustry}
      />

      {/* Floating Speed-to-Lead & WhatsApp Contact Widget */}
      <FloatingContactWidget onOpenVoiceDemo={handleScrollToVoiceDemo} />
    </div>
  );
}
