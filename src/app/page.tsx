'use client';

import React, { useState } from 'react';
import Navbar from '@/components/apex/Navbar';
import ModernHero from '@/components/apex/ModernHero';
import MainServicesSection from '@/components/apex/MainServicesSection';
import WhyApexCoreSection from '@/components/apex/WhyApexCoreSection';
import ToolsProductsSection from '@/components/apex/ToolsProductsSection';
import IndustriesServeSection from '@/components/apex/IndustriesServeSection';
import FeaturedCaseStudiesSection from '@/components/apex/FeaturedCaseStudiesSection';
import LatestInsightsSection from '@/components/apex/LatestInsightsSection';
import PartnershipApproachSection from '@/components/apex/PartnershipApproachSection';
import ContactEnquirySection from '@/components/apex/ContactEnquirySection';
import Footer from '@/components/apex/Footer';
import OperationalAuditModal from '@/components/apex/OperationalAuditModal';

export default function HomePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTopic, setModalTopic] = useState<string | undefined>(undefined);

  const handleOpenModal = (topic?: string) => {
    setModalTopic(topic);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#090D16] text-[#F3F4F6] flex flex-col font-sans selection:bg-sky-500 selection:text-white">
      {/* 1. Global Navigation Bar */}
      <Navbar onOpenConsultationModal={() => handleOpenModal('Consultation Request')} />

      <main className="flex-1">
        {/* SECTION 1: HERO SECTION */}
        <ModernHero onOpenConsultationModal={() => handleOpenModal('Architecture Consultation')} />

        {/* SECTION 2: MAIN SERVICES */}
        <MainServicesSection />

        {/* SECTION 3: WHY APEX & CORE */}
        <WhyApexCoreSection />

        {/* SECTION 4: TOOLS & PRODUCTS */}
        <ToolsProductsSection />

        {/* SECTION 5: INDUSTRIES WE SERVE */}
        <IndustriesServeSection />

        {/* SECTION 6: FEATURED CASE STUDIES */}
        <FeaturedCaseStudiesSection />

        {/* SECTION 7: LATEST INSIGHTS / BLOG */}
        <LatestInsightsSection />

        {/* SECTION 8: TESTIMONIALS / APPROACH TO CLIENT PARTNERSHIPS */}
        <PartnershipApproachSection />

        {/* SECTION 9: CONTACT / FINAL CTA */}
        <ContactEnquirySection onOpenConsultationModal={() => handleOpenModal('Technical Discovery Call')} />
      </main>

      {/* Global Footer */}
      <Footer onOpenConsultationModal={() => handleOpenModal('Consultation Request')} />

      {/* Consultation Booking & Systems Audit Modal */}
      <OperationalAuditModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialTopic={modalTopic}
      />
    </div>
  );
}
