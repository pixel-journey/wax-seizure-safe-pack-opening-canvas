import { describe, expect, it } from "vitest";
import {
  maxCountInWindow,
  minWindowMsForCount,
  planRevealOffsets,
  reveals,
  revealsSafe,
} from "./pack";

describe("pack reveals", () => {
  it("slows anything faster than 3 per second", () => {
    expect(reveals(3, 1_000)).toEqual({ shown: 3, slowed: false });
    expect(reveals(4, 1_000)).toEqual({ shown: 1, slowed: true });
    expect(reveals(3, 999)).toEqual({ shown: 1, slowed: true });
  });

  it("equality is not slowed (3 in 1000)", () => {
    expect(reveals(3, 1000).slowed).toBe(false);
    expect(reveals(3, 1000).shown).toBe(3);
  });

  it("when slowed, shown collapses to 1 not 3", () => {
    expect(reveals(10, 1000)).toEqual({ shown: 1, slowed: true });
  });

  it("refuses count outside 1..50", () => {
    expect(() => reveals(0, 1000)).toThrow(/count/);
    expect(() => reveals(51, 1000)).toThrow(/count/);
    expect(revealsSafe(0, 1000).ok).toBe(false);
  });

  it("maxCountInWindow is 3 for 1000ms", () => {
    const row = maxCountInWindow(1000);
    expect(row.ok).toBe(true);
    if (!row.ok) return;
    expect(row.maxCount).toBe(3);
    expect(reveals(row.maxCount, 1000).slowed).toBe(false);
    expect(reveals(row.maxCount + 1, 1000).slowed).toBe(true);
  });

  it("min window keeps 4 reveals unslowed", () => {
    const min = minWindowMsForCount(4);
    expect(min.ok).toBe(true);
    if (!min.ok) return;
    expect(min.windowMs).toBe(Math.ceil(4000 / 3));
    expect(reveals(4, min.windowMs).slowed).toBe(false);
  });

  it("plan collapses offsets when slowed", () => {
    const row = planRevealOffsets(4, 1000);
    expect(row.ok).toBe(true);
    if (!row.ok) return;
    expect(row.slowed).toBe(true);
    expect(row.offsetsMs).toEqual([0]);
  });
});
