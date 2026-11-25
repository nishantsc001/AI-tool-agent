import { NextResponse } from 'next/server';
import { AuditConsultationRequestSchema } from '@/lib/types/audit';
import { saveConsultationRequest } from '@/lib/storage/memoryStore';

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

    return NextResponse.json(
      {
        success: true,
        message: 'Your consultation request has been dispatched to an Apex & Core Principal Systems Architect.',
        referenceId: `REF-${Math.floor(1000 + Math.random() * 9000)}`,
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
