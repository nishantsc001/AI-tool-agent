/**
 * Server-Side Request Forgery (SSRF) and URL Validation Safeguards
 * Enforces strict destination validation, private network blocking, and protocol restrictions.
 */

export interface ValidatedTarget {
  url: string;
  hostname: string;
  protocol: string;
  port: string;
}

// RFC 1918, RFC 3927 (link-local), RFC 5735 (loopback), and Cloud Metadata ranges
const PRIVATE_IP_PATTERNS = [
  /^127\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,                // 127.0.0.0/8 (Loopback)
  /^10\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,                 // 10.0.0.0/8 (Private)
  /^172\.(1[6-9]|2[0-9]|3[0-1])\.\d{1,3}\.\d{1,3}$/, // 172.16.0.0/12 (Private)
  /^192\.168\.\d{1,3}\.\d{1,3}$/,                    // 192.168.0.0/16 (Private)
  /^169\.254\.\d{1,3}\.\d{1,3}$/,                    // 169.254.0.0/16 (Link-local & AWS/GCP metadata)
  /^0\.0\.0\.0$/,                                     // 0.0.0.0/8
  /^::1$/,                                            // IPv6 Loopback
  /^fc00:/i,                                          // IPv6 Unique Local
  /^fe80:/i,                                          // IPv6 Link-Local
];

const BLOCKED_HOSTNAMES = [
  'localhost',
  'localhost.localdomain',
  'broadcasthost',
  'metadata.google.internal',
  'instance-data',
  'internal',
  'local',
];

const ALLOWED_PORTS = new Set(['', '80', '443', '8080', '8443']);

export function sanitizeAndValidateUrl(rawInput: string): ValidatedTarget {
  if (!rawInput || typeof rawInput !== 'string') {
    throw new Error('Target website URL is required.');
  }

  let cleaned = rawInput.trim();

  // If the user typed "example.com" without scheme, prepend "https://"
  if (!/^https?:\/\//i.test(cleaned)) {
    cleaned = `https://${cleaned}`;
  }

  let parsed: URL;
  try {
    parsed = new URL(cleaned);
  } catch {
    throw new Error('Invalid URL format. Please provide a valid web address (e.g. company.com).');
  }

  // 1. Enforce HTTP/HTTPS only
  const protocol = parsed.protocol.toLowerCase();
  if (protocol !== 'http:' && protocol !== 'https:') {
    throw new Error(`Forbidden protocol "${protocol}". Only HTTP and HTTPS web addresses are permitted.`);
  }

  const hostname = parsed.hostname.toLowerCase();

  // 2. Disallow credentials in URL (user:pass@host)
  if (parsed.username || parsed.password) {
    throw new Error('URLs containing embedded credentials are not allowed.');
  }

  // 3. Block known loopback and internal hostname strings
  if (BLOCKED_HOSTNAMES.includes(hostname) || hostname.endsWith('.local') || hostname.endsWith('.internal')) {
    throw new Error(`Access to private or local host "${hostname}" is restricted.`);
  }

  // 4. Block private and metadata IP literals
  for (const pattern of PRIVATE_IP_PATTERNS) {
    if (pattern.test(hostname)) {
      throw new Error(`Target IP address (${hostname}) resolves to a private or restricted network range.`);
    }
  }

  // 5. Restrict port to standard web ports
  const port = parsed.port;
  if (!ALLOWED_PORTS.has(port)) {
    throw new Error(`Non-standard port ${port} is restricted. Only standard web ports (80, 443, 8080, 8443) are allowed.`);
  }

  // 6. Enforce valid TLD structure
  if (!hostname.includes('.')) {
    throw new Error('Please enter a fully-qualified domain name (e.g. acme-corp.com).');
  }

  return {
    url: parsed.toString(),
    hostname,
    protocol,
    port,
  };
}
