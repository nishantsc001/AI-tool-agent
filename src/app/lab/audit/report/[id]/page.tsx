import React, { Suspense } from 'react';
import ReportDetailClient from './ReportDetailClient';

export async function generateStaticParams() {
  return [
    { id: 'demo-dental' },
    { id: 'demo-solar' },
    { id: 'demo-finance' },
    { id: 'demo-saas' },
  ];
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function AuditReportDetailPage({ params }: PageProps) {
  const resolvedParams = await params;

  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0D0F12] text-[#F3F4F6] p-8">Loading audit report...</div>}>
      <ReportDetailClient id={resolvedParams.id} />
    </Suspense>
  );
}
