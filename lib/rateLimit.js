// Lightweight in-memory sliding-window IP rate limiter for Next.js API routes
// Protects admission submit, upload, and tracking endpoints against spam & brute force

const globalStore = globalThis.__misRateLimitStore || new Map();
if (!globalThis.__misRateLimitStore) {
  globalThis.__misRateLimitStore = globalStore;
}

export function getClientIp(request) {
  const cfIp = request.headers.get("cf-connecting-ip");
  if (cfIp) return cfIp.trim();

  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }

  const realIp = request.headers.get("x-real-ip");
  if (realIp) return realIp.trim();

  return "127.0.0.1";
}

/**
 * Check rate limit for a given bucket & client IP.
 * @param {string} bucket - Unique endpoint bucket (e.g. "admission_submit")
 * @param {string} ip - Client IP string
 * @param {number} maxRequests - Max allowed requests in window
 * @param {number} windowMs - Window duration in milliseconds
 */
export function checkRateLimit(bucket, ip, maxRequests, windowMs) {
  const now = Date.now();
  const key = `${bucket}:${ip}`;
  const cutoff = now - windowMs;

  // Opportunistic cleanup so memory stays tiny
  if (globalStore.size > 2000) {
    for (const [k, timestamps] of globalStore.entries()) {
      const fresh = timestamps.filter((t) => t > cutoff);
      if (fresh.length === 0) globalStore.delete(k);
      else globalStore.set(k, fresh);
    }
  }

  const existing = (globalStore.get(key) || []).filter((t) => t > cutoff);

  if (existing.length >= maxRequests) {
    const oldest = existing[0] || now;
    const retryAfterSec = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
    globalStore.set(key, existing);
    return {
      allowed: false,
      remaining: 0,
      retryAfterSec,
    };
  }

  existing.push(now);
  globalStore.set(key, existing);

  return {
    allowed: true,
    remaining: Math.max(0, maxRequests - existing.length),
    retryAfterSec: 0,
  };
}
