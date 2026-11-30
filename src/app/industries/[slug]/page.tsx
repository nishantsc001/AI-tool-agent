import React, { Suspense } from 'react';
import IndustryDetailClient from './IndustryDetailClient';

export async function generateStaticParams() {
  return [
    { slug: 'healthcare-dental' },
    { slug: 'solar-home-services' },
    { slug: 'growing-enterprises' },
  ];
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function IndustryDetailPage({ params }: PageProps) {
  const resolvedParams = await params;

  return (
    <Suspense fallback={<div className="min-h-screen bg-[#090D16] text-[#F3F4F6] p-8 font-mono text-xs">Loading industry blueprint...</div>}>
      <IndustryDetailClient slug={resolvedParams.slug} />
    </Suspense>
  );
}
