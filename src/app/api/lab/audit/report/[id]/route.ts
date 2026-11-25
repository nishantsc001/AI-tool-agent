import { NextResponse } from 'next/server';
import { getAuditReportById } from '@/lib/storage/memoryStore';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const report = getAuditReportById(id);

    if (!report) {
      return NextResponse.json(
        { error: 'Audit report not found', message: `No report exists with ID: ${id}` },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      report,
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: 'Failed to retrieve audit report', message: error?.message },
      { status: 500 }
    );
  }
}
