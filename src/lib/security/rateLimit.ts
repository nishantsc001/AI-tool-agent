/**
 * In-memory sliding window rate limiter
 * Enforces per-IP limits and per-domain crawl cooldowns.
 */

interface RateLimitRecord {
  count: number;
  resetAt: number;
}

const ipLimits = new Map<string, RateLimitRecord>();
const domainCooldowns = new Map<string, number>();

// Clean up stale entries every 10 minutes
if (typeof setInterval !== 'undefined') {
  setInterval(() => {
    const now = Date.now();
    for (const [ip, record] of ipLimits.entries()) {
      if (record.resetAt <= now) {
        ipLimits.delete(ip);
      }
    }
    for (const [domain, nextAllowed] of domainCooldowns.entries()) {
      if (nextAllowed <= now) {
        domainCooldowns.delete(domain);
      }
    }
  }, 10 * 60 * 1000);
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetInSeconds: number;
  reason?: string;
}

/**
 * Checks client IP limits: maximum 10 audits per 5 minutes
 */
export function checkIpRateLimit(clientIp: string, maxRequests = 10, windowSeconds = 300): RateLimitResult {
  const now = Date.now();
  const record = ipLimits.get(clientIp);

  if (!record || record.resetAt <= now) {
    ipLimits.set(clientIp, {
      count: 1,
      resetAt: now + windowSeconds * 1000,
    });
    return {
      allowed: true,
      remaining: maxRequests - 1,
      resetInSeconds: windowSeconds,
    };
  }

  if (record.count >= maxRequests) {
    const resetInSeconds = Math.max(1, Math.ceil((record.resetAt - now) / 1000));
    return {
      allowed: false,
      remaining: 0,
      resetInSeconds,
      reason: `Audit rate limit reached (${maxRequests} scans per ${Math.round(windowSeconds / 60)} minutes). Please retry in ${resetInSeconds}s.`,
    };
  }

  record.count += 1;
  const remaining = maxRequests - record.count;
  const resetInSeconds = Math.max(1, Math.ceil((record.resetAt - now) / 1000));

  return {
    allowed: true,
    remaining,
    resetInSeconds,
  };
}

/**
 * Enforces per-domain crawl cooldown (1 scan every 60 seconds per domain)
 */
export function checkDomainCooldown(domain: string, cooldownSeconds = 60): { allowed: boolean; retryAfterSeconds: number } {
  const normalized = domain.toLowerCase();
  const now = Date.now();
  const nextAllowed = domainCooldowns.get(normalized);

  if (nextAllowed && nextAllowed > now) {
    const retryAfter = Math.ceil((nextAllowed - now) / 1000);
    return { allowed: false, retryAfterSeconds: retryAfter };
  }

  domainCooldowns.set(normalized, now + cooldownSeconds * 1000);
  return { allowed: true, retryAfterSeconds: 0 };
}
