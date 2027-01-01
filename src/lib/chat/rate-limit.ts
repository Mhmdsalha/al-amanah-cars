const limits = [
  { count: 8, windowMs: 60_000 },
  { count: 60, windowMs: 24 * 60 * 60_000 },
];
const longestWindowMs = Math.max(...limits.map((limit) => limit.windowMs));
const maxVisitors = 5000;
const requestTimes = new Map<string, number[]>();

/**
 * Counts requests in memory, so each server instance keeps its own count and a restart clears it.
 * It stops one visitor from using up the free quota in a burst; Google's own quota is the hard limit.
 */
export function isRateLimited(visitor: string, now = Date.now()) {
  const times = (requestTimes.get(visitor) ?? []).filter((time) => now - time < longestWindowMs);
  const isLimited = limits.some(
    (limit) => times.filter((time) => now - time < limit.windowMs).length >= limit.count,
  );

  if (!isLimited) {
    times.push(now);
  }

  // Re-inserting keeps the map ordered by last use, so the first key is the one to drop.
  requestTimes.delete(visitor);
  requestTimes.set(visitor, times);

  if (requestTimes.size > maxVisitors) {
    requestTimes.delete(requestTimes.keys().next().value as string);
  }

  return isLimited;
}
