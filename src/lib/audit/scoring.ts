import { CrawledWebsiteData, AuditScorecard } from '../types/audit';

export function calculateAuditScorecard(data: CrawledWebsiteData): AuditScorecard {
  // 1. Performance Score (Weight 20%)
  let perf = 100;
  if (data.loadTimeMs > 2500) perf -= 35;
  else if (data.loadTimeMs > 1400) perf -= 20;
  else if (data.loadTimeMs > 800) perf -= 10;

  if (data.htmlSizeKb > 500) perf -= 25;
  else if (data.htmlSizeKb > 250) perf -= 15;
  else if (data.htmlSizeKb > 150) perf -= 5;

  const performanceScore = Math.max(20, Math.min(100, perf));

  // 2. Conversion Score (Weight 25%)
  let conv = 40;
  if (data.formsCount > 0) conv += 20;
  if (data.hasPhoneLink) conv += 15;
  if (data.hasEmailLink) conv += 10;
  if (data.hasAppointmentWidget) conv += 20;
  if (data.headingsH1.length === 1) conv += 10; // Clear single focused value proposition
  else if (data.headingsH1.length > 2) conv -= 10;

  const conversionScore = Math.max(15, Math.min(100, conv));

  // 3. Automation Score (Weight 25%)
  let auto = 30;
  if (data.hasAppointmentWidget) auto += 25;
  if (data.hasLiveChat) auto += 25;
  if (data.hasWhatsAppLink) auto += 10;
  if (data.detectedTechStack.some(t => /HubSpot|Salesforce|CRM/i.test(t))) auto += 15;
  if (data.detectedTechStack.some(t => /Meta Pixel|Google Tag/i.test(t))) auto += 10;

  const automationScore = Math.max(10, Math.min(100, auto));

  // 4. SEO & Findability Score (Weight 15%)
  let seo = 30;
  if (data.title && data.title.length >= 10 && data.title.length <= 70) seo += 20;
  if (data.description && data.description.length >= 40) seo += 20;
  if (data.hasMetaViewport) seo += 15;
  if (data.hasCanonical) seo += 10;
  if (data.hasOpenGraph) seo += 10;
  if (data.hasSchemaOrg) seo += 15;

  const seoScore = Math.max(20, Math.min(100, seo));

  // 5. Security Posture Score (Weight 15%)
  let sec = 40;
  if (data.hasSsl) sec += 30;
  if (data.hasHsts) sec += 20;
  if (data.hasCsp) sec += 15;
  if (data.httpStatus === 200) sec += 10;

  const securityScore = Math.max(20, Math.min(100, sec));

  // Overall Weighted Score
  const overall = Math.round(
    performanceScore * 0.20 +
    conversionScore * 0.25 +
    automationScore * 0.25 +
    seoScore * 0.15 +
    securityScore * 0.15
  );

  const overallScore = Math.max(10, Math.min(100, overall));

  let grade: 'A+' | 'A' | 'B' | 'C' | 'D' | 'F' = 'C';
  if (overallScore >= 92) grade = 'A+';
  else if (overallScore >= 82) grade = 'A';
  else if (overallScore >= 70) grade = 'B';
  else if (overallScore >= 55) grade = 'C';
  else if (overallScore >= 40) grade = 'D';
  else grade = 'F';

  return {
    overallScore,
    performanceScore,
    conversionScore,
    automationScore,
    seoScore,
    securityScore,
    grade,
  };
}
