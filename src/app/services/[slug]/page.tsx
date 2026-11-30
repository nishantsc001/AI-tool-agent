import React, { Suspense } from 'react';
import ServiceDetailClient from './ServiceDetailClient';

export async function generateStaticParams() {
  return [
    // Modern service URLs (Exact spec)
    { slug: 'ai-voice-agents' },
    { slug: 'business-automation' },
    { slug: 'crm-integrations' },
    { slug: 'custom-software-development' },
    // Backwards compatibility legacy slugs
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
    <Suspense fallback={<div className="min-h-screen bg-[#090D16] text-[#F3F4F6] p-8 font-mono text-xs">Loading service specifications...</div>}>
      <ServiceDetailClient slug={resolvedParams.slug} />
    </Suspense>
  );
}
