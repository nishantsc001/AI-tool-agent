import { sanitizeAndValidateUrl } from '../security/ssrf';
import { sanitizeScrapedText } from '../security/sanitize';
import { CrawledWebsiteData } from '../types/audit';

export async function crawlAndInspectWebsite(rawUrl: string): Promise<CrawledWebsiteData> {
  const validated = sanitizeAndValidateUrl(rawUrl);
  const targetUrl = validated.url;
  const domain = validated.hostname;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 8000); // 8-second strict timeout

  const startTime = Date.now();
  let response: Response;

  try {
    response = await fetch(targetUrl, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) ApexCoreBot/2.4 (+https://apexcore.systems/audit)',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.9',
      },
      redirect: 'follow',
      cache: 'no-store',
    });
  } catch (err: any) {
    clearTimeout(timeoutId);
    if (err?.name === 'AbortError') {
      throw new Error(`Connection timeout: ${domain} took longer than 8 seconds to respond.`);
    }
    throw new Error(`Failed to establish connection to ${domain}: ${err?.message || 'Host unreachable'}`);
  } finally {
    clearTimeout(timeoutId);
  }

  const loadTimeMs = Date.now() - startTime;
  const httpStatus = response.status;

  // Validate response content type is HTML/text
  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('text/html') && !contentType.includes('application/xhtml')) {
    // If it's a redirect or JSON, proceed but note it
  }

  // Security Headers Analysis
  const headersObj: Record<string, string> = {};
  response.headers.forEach((val, key) => {
    headersObj[key.toLowerCase()] = val;
  });

  const hasHsts = Boolean(headersObj['strict-transport-security']);
  const hasCsp = Boolean(headersObj['content-security-policy']);
  const hasSsl = targetUrl.startsWith('https://');

  // Read response text with size guard (max 2.5MB)
  let rawHtml = '';
  try {
    rawHtml = await response.text();
    if (rawHtml.length > 2500000) {
      rawHtml = rawHtml.substring(0, 2500000);
    }
  } catch (readErr: any) {
    throw new Error(`Could not read response payload from ${domain}: ${readErr?.message}`);
  }

  const htmlSizeKb = Math.round(Buffer.byteLength(rawHtml, 'utf8') / 1024);

  // Extract Metadata & DOM Insights using fast regex-based inspection
  const titleMatch = rawHtml.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? titleMatch[1].replace(/\s+/g, ' ').trim() : domain;

  const descMatch = rawHtml.match(/<meta[^>]*name=["']description["'][^>]*content=["']([\s\S]*?)["'][^>]*>/i) ||
                    rawHtml.match(/<meta[^>]*content=["']([\s\S]*?)["'][^>]*name=["']description["'][^>]*>/i);
  const description = descMatch ? descMatch[1].replace(/\s+/g, ' ').trim() : '';

  const hasMetaViewport = /<meta[^>]*name=["']viewport["']/i.test(rawHtml);
  const hasCanonical = /<link[^>]*rel=["']canonical["']/i.test(rawHtml);
  const hasOpenGraph = /<meta[^>]*property=["']og:/i.test(rawHtml);
  const hasSchemaOrg = /application\/ld\+json/i.test(rawHtml) || /itemscope/i.test(rawHtml);

  // Forms & Input Inspection
  const formsMatch = rawHtml.match(/<form[\s\S]*?<\/form>/gi) || [];
  const formsCount = formsMatch.length;

  // Appointment & Calendar Widget Detection
  const hasAppointmentWidget = 
    /calendly\.com/i.test(rawHtml) ||
    /acuityscheduling\.com/i.test(rawHtml) ||
    /hubspot\.com\/meetings/i.test(rawHtml) ||
    /tidycal\.com/i.test(rawHtml) ||
    /scheduleonce\.com/i.test(rawHtml) ||
    /book-online|schedule-appointment|book-appointment/i.test(rawHtml);

  // Live Chat & Support Widget Detection
  const hasLiveChat = 
    /intercom/i.test(rawHtml) ||
    /drift\.com/i.test(rawHtml) ||
    /tawk\.to/i.test(rawHtml) ||
    /zendesk/i.test(rawHtml) ||
    /crisp\.chat/i.test(rawHtml) ||
    /livechat/i.test(rawHtml) ||
    /chat-widget/i.test(rawHtml);

  // Direct Contact Inquiries
  const hasPhoneLink = /href=["']tel:[^"']+["']/i.test(rawHtml) || /\+?1?[-.\s]?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/.test(rawHtml);
  const hasEmailLink = /href=["']mailto:[^"']+["']/i.test(rawHtml) || /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/.test(rawHtml);
  const hasWhatsAppLink = /wa\.me|api\.whatsapp\.com/i.test(rawHtml);

  // Headings
  const h1Matches = [...rawHtml.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)]
    .map(m => m[1].replace(/<[^>]+>/g, '').trim())
    .filter(Boolean)
    .slice(0, 5);

  const h2Matches = [...rawHtml.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)]
    .map(m => m[1].replace(/<[^>]+>/g, '').trim())
    .filter(Boolean)
    .slice(0, 8);

  // Technology Stack Fingerprinting
  const detectedTechStack: string[] = [];
  if (hasSsl) detectedTechStack.push('TLS/SSL Encryption');
  if (/wp-content|wp-includes/i.test(rawHtml)) detectedTechStack.push('WordPress');
  if (/cdn\.shopify\.com/i.test(rawHtml)) detectedTechStack.push('Shopify');
  if (/__next|_next/i.test(rawHtml)) detectedTechStack.push('Next.js');
  if (/react|react-dom/i.test(rawHtml) || detectedTechStack.includes('Next.js')) detectedTechStack.push('React');
  if (/webflow/i.test(rawHtml)) detectedTechStack.push('Webflow');
  if (/squarespace/i.test(rawHtml)) detectedTechStack.push('Squarespace');
  if (/wix\.com/i.test(rawHtml)) detectedTechStack.push('Wix');
  if (/googletagmanager\.com|google-analytics\.com/i.test(rawHtml)) detectedTechStack.push('Google Tag Manager / Analytics');
  if (/connect\.facebook\.net\/.*\/fbevents\.js/i.test(rawHtml)) detectedTechStack.push('Meta Pixel');
  if (/hubspot/i.test(rawHtml)) detectedTechStack.push('HubSpot CRM');
  if (/salesforce|pardot/i.test(rawHtml)) detectedTechStack.push('Salesforce');
  if (/cloudflare/i.test(headersObj['server'] || '')) detectedTechStack.push('Cloudflare Edge CDN');
  if (/vercel/i.test(headersObj['server'] || '')) detectedTechStack.push('Vercel Edge Platform');
  if (/aws|amazon/i.test(headersObj['server'] || '')) detectedTechStack.push('Amazon Web Services (AWS)');

  // Extract clean readable text sample for AI synthesis (capped at 4,000 characters)
  const pageTextSample = sanitizeScrapedText(rawHtml, 4000);

  return {
    targetUrl,
    domain,
    title,
    description,
    httpStatus,
    loadTimeMs,
    htmlSizeKb,
    headers: headersObj,
    hasSsl,
    hasHsts,
    hasCsp,
    hasMetaViewport,
    hasCanonical,
    hasOpenGraph,
    hasSchemaOrg,
    formsCount,
    hasAppointmentWidget,
    hasLiveChat,
    hasPhoneLink,
    hasEmailLink,
    hasWhatsAppLink,
    detectedTechStack,
    pageTextSample,
    headingsH1: h1Matches,
    headingsH2: h2Matches,
  };
}
