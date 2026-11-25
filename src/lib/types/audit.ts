import { z } from 'zod';

export const FindingStatusSchema = z.enum(['pass', 'warning', 'fail']);
export type FindingStatus = z.infer<typeof FindingStatusSchema>;

export const FindingImpactSchema = z.enum(['critical', 'high', 'medium', 'low']);
export type FindingImpact = z.infer<typeof FindingImpactSchema>;

export const AuditFindingSchema = z.object({
  id: z.string(),
  category: z.enum(['performance', 'conversion', 'automation', 'seo', 'security', 'customer_support']),
  title: z.string(),
  description: z.string(),
  status: FindingStatusSchema,
  impact: FindingImpactSchema,
  isVerified: z.boolean(), // true = observed directly in DOM/Headers; false = inferred hypothesis
  evidence: z.string(),
  metricValue: z.string().optional(),
});
export type AuditFinding = z.infer<typeof AuditFindingSchema>;

export const AuditRecommendationSchema = z.object({
  id: z.string(),
  priority: FindingImpactSchema,
  title: z.string(),
  description: z.string(),
  estimatedHoursSavedPerMonth: z.number(),
  estimatedRevenueLiftPercent: z.number(),
  apexServiceSlug: z.string(),
  apexServiceName: z.string(),
  implementationRoadmapDays: z.number(),
  technicalStack: z.array(z.string()),
  assumptions: z.string(),
});
export type AuditRecommendation = z.infer<typeof AuditRecommendationSchema>;

export const AuditScorecardSchema = z.object({
  overallScore: z.number().min(0).max(100),
  performanceScore: z.number().min(0).max(100),
  conversionScore: z.number().min(0).max(100),
  automationScore: z.number().min(0).max(100),
  seoScore: z.number().min(0).max(100),
  securityScore: z.number().min(0).max(100),
  grade: z.enum(['A+', 'A', 'B', 'C', 'D', 'F']),
});
export type AuditScorecard = z.infer<typeof AuditScorecardSchema>;

export const CrawledWebsiteDataSchema = z.object({
  targetUrl: z.string(),
  domain: z.string(),
  ipAddress: z.string().optional(),
  title: z.string(),
  description: z.string().optional(),
  httpStatus: z.number(),
  loadTimeMs: z.number(),
  htmlSizeKb: z.number(),
  headers: z.record(z.string(), z.string()).optional(),
  hasSsl: z.boolean(),
  hasHsts: z.boolean(),
  hasCsp: z.boolean(),
  hasMetaViewport: z.boolean(),
  hasCanonical: z.boolean(),
  hasOpenGraph: z.boolean(),
  hasSchemaOrg: z.boolean(),
  formsCount: z.number(),
  hasAppointmentWidget: z.boolean(),
  hasLiveChat: z.boolean(),
  hasPhoneLink: z.boolean(),
  hasEmailLink: z.boolean(),
  hasWhatsAppLink: z.boolean(),
  detectedTechStack: z.array(z.string()),
  pageTextSample: z.string(),
  headingsH1: z.array(z.string()),
  headingsH2: z.array(z.string()),
});
export type CrawledWebsiteData = z.infer<typeof CrawledWebsiteDataSchema>;

export const BusinessAuditReportSchema = z.object({
  id: z.string(),
  targetUrl: z.string(),
  domain: z.string(),
  scannedAt: z.string(),
  mode: z.enum(['live', 'demo']),
  businessName: z.string(),
  detectedIndustry: z.string(),
  executiveSummary: z.string(),
  scorecard: AuditScorecardSchema,
  verifiedFindings: z.array(AuditFindingSchema),
  hypotheses: z.array(AuditFindingSchema),
  recommendations: z.array(AuditRecommendationSchema),
  detectedTechStack: z.array(z.string()),
  metrics: z.object({
    crawlLatencyMs: z.number(),
    domElementsScanned: z.number(),
    securityHeadersChecked: z.number(),
    aiSynthesisDurationMs: z.number(),
  }),
  aiProviderUsed: z.string(),
  auditHash: z.string(),
});
export type BusinessAuditReport = z.infer<typeof BusinessAuditReportSchema>;

export const AuditRequestSchema = z.object({
  url: z.string().min(3).max(500).optional(),
  industry: z.string().optional(),
  email: z.string().email().optional(),
  mode: z.enum(['live', 'demo']).default('live'),
  demoPresetId: z.string().optional(),
  presetId: z.string().optional(),
});
export type AuditRequest = z.infer<typeof AuditRequestSchema>;

export const AuditConsultationRequestSchema = z.object({
  auditId: z.string(),
  domain: z.string(),
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Valid email is required'),
  phone: z.string().optional(),
  company: z.string().optional(),
  primaryRecommendationId: z.string().optional(),
  message: z.string().optional(),
});
export type AuditConsultationRequest = z.infer<typeof AuditConsultationRequestSchema>;
