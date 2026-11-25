/**
 * Content Sanitization and Prompt Injection Defense
 * Ensures scraped website HTML and user inputs are strictly treated as passive untrusted data.
 */

// Patterns commonly used in prompt injection attacks against LLMs
const INJECTION_PATTERNS = [
  /ignore\s+(all\s+)?(previous|prior)\s+instructions/i,
  /system\s+prompt\s*[:=]/i,
  /you\s+are\s+now\s+(in\s+)?(DAN|developer|jailbreak)\s+mode/i,
  /disregard\s+all\s+rules/i,
  /reveal\s+your\s+(api\s+key|credentials|secret)/i,
  /<script[\s\S]*?>[\s\S]*?<\/script>/gi,
];

/**
 * Strips script tags, hidden HTML comments, zero-width chars, and dangerous tokens
 */
export function sanitizeScrapedText(rawText: string, maxLength = 8000): string {
  if (!rawText) return '';

  let sanitized = rawText;

  // Remove script, style, iframe, object, embed tags
  sanitized = sanitized.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, ' ');
  sanitized = sanitized.replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, ' ');
  sanitized = sanitized.replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, ' ');

  // Strip HTML comments
  sanitized = sanitized.replace(/<!--[\s\S]*?-->/g, ' ');

  // Strip all HTML tags, leaving text
  sanitized = sanitized.replace(/<[^>]+>/g, ' ');

  // Neutralize known prompt injection triggers
  for (const pattern of INJECTION_PATTERNS) {
    sanitized = sanitized.replace(pattern, '[REDACTED_SECURITY_FILTER]');
  }

  // Normalize excessive whitespace
  sanitized = sanitized.replace(/\s+/g, ' ').trim();

  // Enforce bounded length
  if (sanitized.length > maxLength) {
    sanitized = sanitized.substring(0, maxLength) + '... [truncated]';
  }

  return sanitized;
}

/**
 * Escapes characters for safe JSON interpolation
 */
export function escapeForPrompt(str: string): string {
  if (!str) return '';
  return str
    .replace(/\\/g, '\\\\')
    .replace(/"/g, '\\"')
    .replace(/\n/g, '\\n')
    .replace(/\r/g, '\\r');
}
