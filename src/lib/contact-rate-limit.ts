const WINDOW_MS = 10 * 60 * 1000;
const MAX_ATTEMPTS = 5;
const MAX_CLIENTS = 10_000;

interface RateLimitEntry {
  count: number;
  windowStartedAt: number;
}

declare global {
  var contactRateLimitStore: Map<string, RateLimitEntry> | undefined;
}

const rateLimitStore =
  globalThis.contactRateLimitStore ??
  (globalThis.contactRateLimitStore = new Map<string, RateLimitEntry>());

export function checkContactRateLimit(
  clientKey: string,
  now = Date.now(),
): { allowed: true } | { allowed: false; retryAfterSeconds: number } {
  const entry = rateLimitStore.get(clientKey);

  if (!entry || now - entry.windowStartedAt >= WINDOW_MS) {
    if (rateLimitStore.size >= MAX_CLIENTS) {
      for (const [key, value] of rateLimitStore) {
        if (now - value.windowStartedAt >= WINDOW_MS) rateLimitStore.delete(key);
      }

      if (rateLimitStore.size >= MAX_CLIENTS) {
        return { allowed: false, retryAfterSeconds: Math.ceil(WINDOW_MS / 1000) };
      }
    }

    rateLimitStore.set(clientKey, { count: 1, windowStartedAt: now });
    return { allowed: true };
  }

  if (entry.count >= MAX_ATTEMPTS) {
    return {
      allowed: false,
      retryAfterSeconds: Math.ceil(
        (entry.windowStartedAt + WINDOW_MS - now) / 1000,
      ),
    };
  }

  entry.count += 1;
  return { allowed: true };
}
