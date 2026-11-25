import { CrawledWebsiteData, AuditFinding, AuditRecommendation } from '../types/audit';

export interface AIAuditSynthesisResult {
  businessName: string;
  detectedIndustry: string;
  executiveSummary: string;
  verifiedFindings: AuditFinding[];
  hypotheses: AuditFinding[];
  recommendations: AuditRecommendation[];
  aiProviderUsed: string;
}

export interface AIProvider {
  name: string;
  generateAuditSynthesis(crawlData: CrawledWebsiteData): Promise<AIAuditSynthesisResult>;
}

import { FallbackAIProvider } from './fallback';
import { GeminiAIProvider } from './gemini';
import { OpenAIAIProvider } from './openai';

export function getAIProvider(): AIProvider {
  const geminiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
  if (geminiKey) {
    return new GeminiAIProvider(geminiKey);
  }

  const openaiKey = process.env.OPENAI_API_KEY;
  if (openaiKey) {
    return new OpenAIAIProvider(openaiKey);
  }

  // Zero-configuration fallback with deterministic intelligent rule synthesis
  return new FallbackAIProvider();
}
