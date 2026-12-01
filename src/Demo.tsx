"use client";

import { useMemo, useState } from "react";
import {
  maxCountInWindow,
  minWindowMsForCount,
  planRevealOffsets,
  revealsSafe,
} from "./pack";

export function Demo() {
  const [count, setCount] = useState(4);
  const [windowMs, setWindowMs] = useState(1000);

  const view = useMemo(() => {
    const gate = revealsSafe(count, windowMs);
    const min = minWindowMsForCount(count);
    const max = maxCountInWindow(windowMs);
    const plan = planRevealOffsets(count, windowMs);
    return { gate, min, max, plan };
  }, [count, windowMs]);

  return (
    <main className="wrap">
      <p className="kicker">Educational reference</p>
      <h1>Three reveals a second, not four</h1>
      <p className="lede">
        3 in 1000 ms stays 3. 4 becomes a single reveal. Animations lab clamps to 3; this lab
        collapses to 1. Nothing is animated. Not a WCAG audit.
      </p>

      <label>
        Count
        <input
          type="number"
          min={1}
          max={50}
          value={count}
          onChange={(e) => setCount(Number(e.target.value) || 1)}
        />
      </label>
      <label>
        Window (ms)
        <input
          type="number"
          min={1}
          max={60000}
          value={windowMs}
          onChange={(e) => setWindowMs(Number(e.target.value) || 1)}
        />
      </label>

      {!view.gate.ok ? (
        <p>{view.gate.reason}</p>
      ) : (
        <section>
          <p>
            shown <strong>{view.gate.shown}</strong> · slowed{" "}
            <strong>{String(view.gate.slowed)}</strong>
          </p>
          {view.max.ok && (
            <p>
              Max unslowed in this window: <strong>{view.max.maxCount}</strong>
            </p>
          )}
          {view.min.ok && (
            <p>
              Minimum window for {count} unslowed reveals:{" "}
              <strong>{view.min.windowMs} ms</strong>
            </p>
          )}
          {view.plan.ok && (
            <p>
              Offsets (ms): {view.plan.offsetsMs.join(", ")}
              {view.plan.slowed ? " (collapsed pose)" : ""}
            </p>
          )}
        </section>
      )}
    </main>
  );
}
