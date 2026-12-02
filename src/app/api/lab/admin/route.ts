import { NextResponse } from 'next/server';
import { getAdminMetrics, getAllAuditReports, getConsultationRequests } from '@/lib/storage/memoryStore';
import {
  getAllUnifiedLeads,
  getPersistenceStatus,
  probeSheetsConnection,
} from '@/lib/storage/leadsStore';

const ADMIN_SECRET = process.env.APEX_ADMIN_KEY || 'apex-lab-secret-2026';

export async function GET(request: Request) {
  try {
    const authHeader = request.headers.get('authorization') || request.headers.get('x-admin-key') || '';
    const token = authHeader.replace(/^Bearer\s+/i, '').trim();

    const { searchParams } = new URL(request.url);
    const keyParam = searchParams.get('key');

    if (token !== ADMIN_SECRET && keyParam !== ADMIN_SECRET) {
      return NextResponse.json(
        { error: 'Unauthorized', message: 'Valid administrator key required.' },
        { status: 401 }
      );
    }

    const metrics = getAdminMetrics();
    const reports = getAllAuditReports().map(r => ({
      id: r.id,
      targetUrl: r.targetUrl,
      domain: r.domain,
      scannedAt: r.scannedAt,
      mode: r.mode,
      businessName: r.businessName,
      industry: r.detectedIndustry,
      overallScore: r.scorecard.overallScore,
      grade: r.scorecard.grade,
      recommendationsCount: r.recommendations.length,
      aiProvider: r.aiProviderUsed,
    }));
    const consultations = getConsultationRequests();
    const [leads, sheetsDiagnostic] = await Promise.all([
      getAllUnifiedLeads(),
      probeSheetsConnection(),
    ]);
    const persistence = getPersistenceStatus();

    return NextResponse.json({
      success: true,
      timestamp: new Date().toISOString(),
      persistence,
      sheetsDiagnostic,
      metrics: {
        ...metrics,
        consultationInquiries: Math.max(metrics.consultationInquiries, leads.length),
      },
      reports,
      consultations,
      leads,
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: 'Admin dashboard failed to load', message: error?.message },
      { status: 500 }
    );
  }
}
