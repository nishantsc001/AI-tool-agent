import React, { Suspense } from 'react';
import ServiceDetailClient from './ServiceDetailClient';

export async function generateStaticParams() {
  return [
    { slug: 'web-platforms' },
    { slug: 'voice-telephony' },
    { slug: 'crm-database' },
    { slug: 'attribution-engineering' },
  ];
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const resolvedParams = await params;

  return (
    <Suspense fallback={<div className="min-h-screen bg-[#161D2A] text-[#F3F4F6] p-8">Loading service details...</div>}>
      <ServiceDetailClient slug={resolvedParams.slug} />
    </Suspense>
  );
}
