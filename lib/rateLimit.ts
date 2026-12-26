export type RateLimitResult =
  { allowed: true } | { allowed: false; retryAfter: number };

const SWEEP_THRESHOLD = 1_000;

const windows = new Map<string, { count: number; resetAt: number }>();

function sweepExpired(now: number) {
  for (const [key, window] of windows) {
    if (window.resetAt <= now) windows.delete(key);
  }
}

/**
 * Cuenta la request dentro de una ventana de `windowSeconds` y decide si pasa
 * el límite. Los contadores viven en memoria: cada instancia cuenta por su
 * cuenta y se reinician con el proceso.
 */
export function rateLimit(
  key: string,
  limit: number,
  windowSeconds: number,
): RateLimitResult {
  const now = Date.now();
  if (windows.size >= SWEEP_THRESHOLD) sweepExpired(now);

  let window = windows.get(key);
  if (!window || window.resetAt <= now) {
    window = { count: 0, resetAt: now + windowSeconds * 1_000 };
    windows.set(key, window);
  }
  window.count += 1;

  if (window.count <= limit) return { allowed: true };

  return {
    allowed: false,
    retryAfter: Math.ceil((window.resetAt - now) / 1_000),
  };
}
