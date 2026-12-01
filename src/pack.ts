/**
 * How many reveals to show. More than 3 per second becomes one.
 * Nothing is animated.
 */

export type RevealResult = { shown: number; slowed: boolean };

export function reveals(count: number, windowMs: number): RevealResult {
  if (!Number.isInteger(count) || count < 1 || count > 50) {
    throw new Error("count must be an integer from 1 to 50");
  }
  if (!Number.isInteger(windowMs) || windowMs < 1 || windowMs > 60_000) {
    throw new Error("windowMs must be an integer from 1 to 60000");
  }
  const tooFast = count * 1_000 > 3 * windowMs;
  return tooFast ? { shown: 1, slowed: true } : { shown: count, slowed: false };
}

/** UI-friendly form that returns a reason instead of throwing. */
export function revealsSafe(
  count: number,
  windowMs: number
): { ok: false; reason: string } | ({ ok: true } & RevealResult) {
  try {
    return { ok: true, ...reveals(count, windowMs) };
  } catch (e) {
    return { ok: false, reason: e instanceof Error ? e.message : "invalid input" };
  }
}

/**
 * Maximum unslowed reveal count in windowMs at ≤3 / second.
 * floor(3 * windowMs / 1000), at least 0.
 */
export function maxCountInWindow(
  windowMs: number
): { ok: false; reason: string } | { ok: true; maxCount: number } {
  if (!Number.isInteger(windowMs) || windowMs < 1 || windowMs > 60_000) {
    return { ok: false, reason: "windowMs must be an integer from 1 to 60000" };
  }
  return { ok: true, maxCount: Math.floor((3 * windowMs) / 1000) };
}

/**
 * Minimum window (ms) so `count` reveals stay at or under 3 per second.
 * Equality allowed: count * 1000 <= 3 * windowMs → windowMs >= ceil(count * 1000 / 3).
 */
export function minWindowMsForCount(
  count: number
): { ok: false; reason: string } | { ok: true; windowMs: number } {
  if (!Number.isInteger(count) || count < 1 || count > 50) {
    return { ok: false, reason: "count must be an integer from 1 to 50" };
  }
  const windowMs = Math.ceil((count * 1000) / 3);
  if (windowMs > 60_000) {
    return { ok: false, reason: "required window exceeds 60000 ms for this count" };
  }
  return { ok: true, windowMs };
}

/**
 * Educational spacing: if slowed, only one pose; else even gaps across the window.
 * Times are relative offsets from 0, not a clock.
 */
export function planRevealOffsets(
  count: number,
  windowMs: number
):
  | { ok: false; reason: string }
  | { ok: true; slowed: boolean; offsetsMs: number[]; shown: number } {
  const row = revealsSafe(count, windowMs);
  if (!row.ok) return row;
  if (row.slowed) {
    return { ok: true, slowed: true, shown: 1, offsetsMs: [0] };
  }
  if (count === 1) {
    return { ok: true, slowed: false, shown: 1, offsetsMs: [0] };
  }
  const offsetsMs: number[] = [];
  for (let i = 0; i < count; i++) {
    offsetsMs.push(Math.round((i * windowMs) / (count - 1)));
  }
  return { ok: true, slowed: false, shown: count, offsetsMs };
}
