'use client';

import React, { useState } from 'react';
import Navbar from '@/components/apex/Navbar';
import PricingSection from '@/components/apex/PricingSection';
import Footer from '@/components/apex/Footer';
import OperationalAuditModal from '@/components/apex/OperationalAuditModal';

export default function PricingPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTopic, setModalTopic] = useState<string | undefined>(undefined);

  const handleOpenModal = (topic?: string) => {
    setModalTopic(topic);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0D0F12] text-[#F3F4F6] flex flex-col font-sans selection:bg-[#2563EB] selection:text-white">
      <Navbar onOpenConsultationModal={() => handleOpenModal('Pricing & Package Review')} />

      <main className="flex-1 pt-[84px] sm:pt-24 flex flex-col justify-center">
        <PricingSection
          variant="dark"
          sourceTag="pricing-page-gate"
          onSelectPlan={(plan) => handleOpenModal(plan)}
        />
      </main>

      <Footer onOpenConsultationModal={() => handleOpenModal('Pricing & Package Review')} />

      <OperationalAuditModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultTopic={modalTopic}
      />
    </div>
  );
}
