import { CrawledWebsiteData, AuditFinding, AuditRecommendation } from '../types/audit';
import { AIProvider, AIAuditSynthesisResult } from './provider';
import { FallbackAIProvider } from './fallback';
import { escapeForPrompt } from '../security/sanitize';

export class GeminiAIProvider implements AIProvider {
  name = 'Google Gemini API';
  private apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async generateAuditSynthesis(data: CrawledWebsiteData): Promise<AIAuditSynthesisResult> {
    const fallback = new FallbackAIProvider();
    const baseline = await fallback.generateAuditSynthesis(data);

    try {
      const prompt = `You are a Principal Enterprise Systems Architect and AI Automation Specialist at Apex & Core Systems.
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
3. Provide prioritized recommendations mapped to automation, telephony, web performance, and CRM synchronization.

Respond STRICTLY with valid JSON following this exact structure:
{
  "businessName": "Company Name",
  "detectedIndustry": "Industry Name",
  "executiveSummary": "Concise 3-sentence executive summary of operational posture and highest-impact automation opportunity.",
  "additionalHypotheses": [
    {
      "id": "hypo-1",
      "category": "conversion",
      "title": "Hypothesis Title",
      "description": "Specific hypothesis detailing potential operational bottlenecks.",
      "status": "warning",
      "impact": "high",
      "isVerified": false,
      "evidence": "Stated assumption / benchmark reference."
    }
  ],
  "recommendations": [
    {
      "id": "rec-1",
      "priority": "critical",
      "title": "Actionable Recommendation Title",
      "description": "Detailed implementation scope.",
      "estimatedHoursSavedPerMonth": 45,
      "estimatedRevenueLiftPercent": 15,
      "apexServiceSlug": "voice-telephony",
      "apexServiceName": "24/7 Autonomous Voice Telephony",
      "implementationRoadmapDays": 14,
      "technicalStack": ["Tool 1", "Tool 2"],
      "assumptions": "Clear operational assumptions."
    }
  ]
}`;

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${this.apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              responseMimeType: 'application/json',
              temperature: 0.2,
            },
          }),
        }
      );

      if (!response.ok) {
        console.warn(`Gemini API returned status ${response.status}. Using intelligent fallback.`);
        return baseline;
      }

      const json = await response.json();
      const rawText = json?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText) return baseline;

      const parsed = JSON.parse(rawText);

      return {
        businessName: parsed.businessName || baseline.businessName,
        detectedIndustry: parsed.detectedIndustry || baseline.detectedIndustry,
        executiveSummary: parsed.executiveSummary || baseline.executiveSummary,
        verifiedFindings: baseline.verifiedFindings, // Keep verified DOM findings intact
        hypotheses: Array.isArray(parsed.additionalHypotheses) && parsed.additionalHypotheses.length > 0
          ? parsed.additionalHypotheses
          : baseline.hypotheses,
        recommendations: Array.isArray(parsed.recommendations) && parsed.recommendations.length > 0
          ? parsed.recommendations
          : baseline.recommendations,
        aiProviderUsed: `${this.name} (gemini-1.5-flash)`,
      };
    } catch (err) {
      console.warn('Gemini synthesis failed, reverting to baseline:', err);
      return baseline;
    }
  }
}
