import { CrawledWebsiteData } from '../types/audit';
import { AIProvider, AIAuditSynthesisResult } from './provider';
import { FallbackAIProvider } from './fallback';
import { escapeForPrompt } from '../security/sanitize';

export class OpenAIAIProvider implements AIProvider {
  name = 'OpenAI API';
  private apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async generateAuditSynthesis(data: CrawledWebsiteData): Promise<AIAuditSynthesisResult> {
    const fallback = new FallbackAIProvider();
    const baseline = await fallback.generateAuditSynthesis(data);

    try {
      const prompt = `You are a Principal Enterprise Systems Architect at Apex & Core Systems.
Analyze this website crawl dossier and generate a high-precision, evidence-based business automation audit.
Domain: ${data.domain}
Title: ${escapeForPrompt(data.title)}
Observed Load Time: ${data.loadTimeMs}ms
HTML Size: ${data.htmlSizeKb}KB
Forms Count: ${data.formsCount}
Has Appointment Widget: ${data.hasAppointmentWidget}
Has Live Chat: ${data.hasLiveChat}
Has Phone Link: ${data.hasPhoneLink}
Has Email Link: ${data.hasEmailLink}
Has WhatsApp: ${data.hasWhatsAppLink}
Detected Technologies: ${data.detectedTechStack.join(', ')}
Text Sample:
${escapeForPrompt(data.pageTextSample)}

RULES:
1. Clearly distinguish VERIFIED findings (observed directly in DOM/Headers) from HYPOTHESES (unverified estimates/inferences).
2. Never invent internal revenues, customer numbers, or proprietary backend data.
3. Respond STRICTLY in valid JSON matching this schema:
{
  "businessName": "Company Name",
  "detectedIndustry": "Industry Name",
  "executiveSummary": "Concise executive summary.",
  "additionalHypotheses": [
    {
      "id": "hypo-1",
      "category": "conversion",
      "title": "Hypothesis Title",
      "description": "Details.",
      "status": "warning",
      "impact": "high",
      "isVerified": false,
      "evidence": "Stated assumption."
    }
  ],
  "recommendations": [
    {
      "id": "rec-1",
      "priority": "critical",
      "title": "Recommendation Title",
      "description": "Details.",
      "estimatedHoursSavedPerMonth": 45,
      "estimatedRevenueLiftPercent": 15,
      "apexServiceSlug": "voice-telephony",
      "apexServiceName": "24/7 Autonomous Voice Telephony",
      "implementationRoadmapDays": 14,
      "technicalStack": ["Tool 1"],
      "assumptions": "Assumptions."
    }
  ]
}`;

      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            { role: 'system', content: 'You are an enterprise AI systems auditor. Output valid JSON only.' },
            { role: 'user', content: prompt },
          ],
          response_format: { type: 'json_object' },
          temperature: 0.2,
        }),
      });

      if (!response.ok) {
        console.warn(`OpenAI API returned status ${response.status}. Using intelligent fallback.`);
        return baseline;
      }

      const json = await response.json();
      const rawText = json?.choices?.[0]?.message?.content;
      if (!rawText) return baseline;

      const parsed = JSON.parse(rawText);

      return {
        businessName: parsed.businessName || baseline.businessName,
        detectedIndustry: parsed.detectedIndustry || baseline.detectedIndustry,
        executiveSummary: parsed.executiveSummary || baseline.executiveSummary,
        verifiedFindings: baseline.verifiedFindings,
        hypotheses: Array.isArray(parsed.additionalHypotheses) && parsed.additionalHypotheses.length > 0
          ? parsed.additionalHypotheses
          : baseline.hypotheses,
        recommendations: Array.isArray(parsed.recommendations) && parsed.recommendations.length > 0
          ? parsed.recommendations
          : baseline.recommendations,
        aiProviderUsed: `${this.name} (gpt-4o-mini)`,
      };
    } catch (err) {
      console.warn('OpenAI synthesis failed, reverting to baseline:', err);
      return baseline;
    }
  }
}
