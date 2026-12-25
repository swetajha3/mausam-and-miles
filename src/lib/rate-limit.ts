/**
 * Basic in-memory limiter. Each server instance keeps its own counts, which is
 * enough to slow casual abuse. See the README for a shared-store upgrade.
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const MAX_TRACKED_KEYS = 5000;

const requests = new Map<string, { count: number; resetAt: number }>();

export function checkRateLimit(
  key: string,
  now = Date.now(),
): { allowed: true } | { allowed: false; retryAfterSeconds: number } {
  if (requests.size >= MAX_TRACKED_KEYS) {
    for (const [storedKey, entry] of requests) {
      if (entry.resetAt <= now) requests.delete(storedKey);
    }
    // Still full of live entries: drop the oldest so memory stays bounded.
    if (requests.size >= MAX_TRACKED_KEYS) {
      const oldest = requests.keys().next().value;
      if (oldest !== undefined) requests.delete(oldest);
    }
  }

  const entry = requests.get(key);
  if (!entry || entry.resetAt <= now) {
    requests.delete(key);
    requests.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return { allowed: true };
  }

  if (entry.count >= MAX_REQUESTS) {
    return {
      allowed: false,
      retryAfterSeconds: Math.ceil((entry.resetAt - now) / 1000),
    };
  }

  entry.count += 1;
  return { allowed: true };
}
