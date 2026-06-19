import "server-only";

type Entry = { count: number; resetAt: number };

const MAX_KEYS = 10_000;
const store = new Map<string, Entry>();
let lastPrune = 0;

function prune(now: number) {
  for (const [key, entry] of store) {
    if (entry.resetAt < now) store.delete(key);
  }
  lastPrune = now;
}

export function rateLimit(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  if (now - lastPrune > 60_000) prune(now);
  if (store.size > MAX_KEYS) store.clear();

  const entry = store.get(key);
  if (!entry || entry.resetAt < now) {
    store.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true };
  }

  if (entry.count >= limit) {
    return { ok: false };
  }

  entry.count += 1;
  return { ok: true };
}
