import { NextResponse } from 'next/server';
import { AuditConsultationRequestSchema } from '@/lib/types/audit';
import { saveConsultationRequest } from '@/lib/storage/memoryStore';
import { saveUnifiedLead } from '@/lib/storage/leadsStore';

export async function POST(request: Request) {
  try {
    const rawBody = await request.json();
    const parseResult = AuditConsultationRequestSchema.safeParse(rawBody);

    if (!parseResult.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: parseResult.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const payload = parseResult.data;
    saveConsultationRequest(payload);

    const referenceId = `REF-${Math.floor(1000 + Math.random() * 9000)}`;
    await saveUnifiedLead({
      id: referenceId,
      name: payload.name,
      email: payload.email,
      company: payload.company || payload.domain || 'Audit Report Lead',
      phone: payload.phone || undefined,
      source: `Audit Report (${payload.domain})`,
      notes: `[AUDIT_ID]: ${payload.auditId} | [SERVICE]: ${payload.primaryRecommendationId || 'Architecture Review'} | [MSG]: ${payload.message || 'N/A'}`,
      createdAt: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Your consultation request has been dispatched to an Apex & Core Principal Systems Architect.',
        referenceId,
        data: payload,
      },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { error: 'Failed to submit consultation request', message: error?.message },
      { status: 500 }
    );
  }
}
