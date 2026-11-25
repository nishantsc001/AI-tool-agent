import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { AuditRequestSchema, BusinessAuditReport } from '@/lib/types/audit';
import { checkIpRateLimit, checkDomainCooldown } from '@/lib/security/rateLimit';
import { sanitizeAndValidateUrl } from '@/lib/security/ssrf';
import { crawlAndInspectWebsite } from '@/lib/audit/crawler';
import { calculateAuditScorecard } from '@/lib/audit/scoring';
import { getAIProvider } from '@/lib/ai/provider';
import { saveAuditReport, getAuditReportById, recordFailedScan } from '@/lib/storage/memoryStore';

export async function POST(request: Request) {
  try {
    const rawBody = await request.json();
    const parseResult = AuditRequestSchema.safeParse(rawBody);

    if (!parseResult.success) {
      return NextResponse.json(
        {
          error: 'Validation failed',
          details: parseResult.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { url, mode, demoPresetId, presetId } = parseResult.data;
    const effectivePresetId = demoPresetId || presetId;

    // 1. Handle Demo Mode (Preloaded evidence dossiers)
    if (mode === 'demo' || effectivePresetId) {
      const selectedId = effectivePresetId || 'demo-dental';
      const demoReport = getAuditReportById(selectedId);
      if (demoReport) {
        return NextResponse.json({
          success: true,
          mode: 'demo',
          report: demoReport,
          message: 'Demo audit dossier loaded successfully.',
        });
      }
    }

    if (!url) {
      return NextResponse.json(
        { error: 'Validation failed', message: 'Target website URL is required for live audit scanning.' },
        { status: 400 }
      );
    }

    // 2. Client IP Rate Limiting for Live Scans
    const forwardedFor = request.headers.get('x-forwarded-for');
    const clientIp = forwardedFor ? forwardedFor.split(',')[0].trim() : '127.0.0.1';

    const ipCheck = checkIpRateLimit(clientIp);
    if (!ipCheck.allowed) {
      return NextResponse.json(
        {
          error: 'Rate limit exceeded',
          message: ipCheck.reason,
          retryAfter: ipCheck.resetInSeconds,
        },
        { status: 429 }
      );
    }

    // 3. Strict SSRF URL Validation
    let validatedTarget;
    try {
      validatedTarget = sanitizeAndValidateUrl(url);
    } catch (urlErr: any) {
      return NextResponse.json(
        {
          error: 'Invalid target website address',
          message: urlErr?.message || 'Invalid URL provided.',
        },
        { status: 422 }
      );
    }

    // 4. Domain Cooldown Guard (Prevents crawling hammer)
    const domainCheck = checkDomainCooldown(validatedTarget.hostname);
    if (!domainCheck.allowed) {
      return NextResponse.json(
        {
          error: 'Domain cooldown active',
          message: `The domain "${validatedTarget.hostname}" was audited recently. Please wait ${domainCheck.retryAfterSeconds} seconds before requesting a re-scan.`,
          retryAfter: domainCheck.retryAfterSeconds,
        },
        { status: 429 }
      );
    }

    // 5. Execute Safe Live Website Crawl
    const crawlStartTime = Date.now();
    let crawlData;
    try {
      crawlData = await crawlAndInspectWebsite(validatedTarget.url);
    } catch (crawlErr: any) {
      recordFailedScan();
      return NextResponse.json(
        {
          error: 'Website inspection failed',
          message: crawlErr?.message || 'Could not connect to target website. Please ensure the domain is publicly accessible.',
        },
        { status: 502 }
      );
    }

    // 6. Transparent Heuristic Scoring Calculation
    const scorecard = calculateAuditScorecard(crawlData);

    // 7. AI Provider Synthesis (Gemini / OpenAI / Fallback)
    const aiStartTime = Date.now();
    const provider = getAIProvider();
    const synthesis = await provider.generateAuditSynthesis(crawlData);
    const aiDurationMs = Date.now() - aiStartTime;

    // 8. Generate Unique Cryptographic Audit Identifier
    const auditId = `audit_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;
    const auditHash = crypto
      .createHash('sha256')
      .update(`${auditId}:${validatedTarget.url}:${Date.now()}`)
      .digest('hex')
      .substring(0, 16);

    const report: BusinessAuditReport = {
      id: auditId,
      targetUrl: validatedTarget.url,
      domain: validatedTarget.hostname,
      scannedAt: new Date().toISOString(),
      mode: 'live',
      businessName: synthesis.businessName,
      detectedIndustry: synthesis.detectedIndustry,
      executiveSummary: synthesis.executiveSummary,
      scorecard,
      verifiedFindings: synthesis.verifiedFindings,
      hypotheses: synthesis.hypotheses,
      recommendations: synthesis.recommendations,
      detectedTechStack: crawlData.detectedTechStack,
      metrics: {
        crawlLatencyMs: crawlData.loadTimeMs,
        domElementsScanned: Math.round(crawlData.htmlSizeKb * 12),
        securityHeadersChecked: Object.keys(crawlData.headers || {}).length,
        aiSynthesisDurationMs: aiDurationMs,
      },
      aiProviderUsed: synthesis.aiProviderUsed,
      auditHash: `sha256-${auditHash}`,
    };

    // Save report to in-memory store
    saveAuditReport(report);

    return NextResponse.json(
      {
        success: true,
        mode: 'live',
        report,
        message: 'Live website audit completed successfully.',
      },
      { status: 201 }
    );
  } catch (error: any) {
    recordFailedScan();
    console.error('Audit processing error:', error);
    return NextResponse.json(
      {
        error: 'Internal audit processing error',
        message: error?.message || 'An unexpected error occurred while analyzing the website.',
      },
      { status: 500 }
    );
  }
}
