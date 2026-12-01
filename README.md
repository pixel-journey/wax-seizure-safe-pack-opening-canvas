# wax-seizure-safe-pack-opening-canvas

> **Trust label:** `educational-reference`  
> **Catalog:** `wax-ecosystem-blueprint-catalog` (private index; not this public course)

**One-sentence goal:** Teach a **pack reveal rate gate** — more than three reveals per second collapses to a single safe pose — without animating anything or claiming WCAG conformance.

## Locked scene

Slowed when `count * 1000 > 3 * windowMs`. Equality is **not** slowed. When slowed, `shown` becomes **1**, not 3.

| Call | Result |
| --- | --- |
| `reveals(3, 1000)` | `{ shown: 3, slowed: false }` |
| `reveals(4, 1000)` | `{ shown: 1, slowed: true }` |
| `reveals(3, 999)` | `{ shown: 1, slowed: true }` |
| `maxCountInWindow(1000)` | maxCount **3** |
| `minWindowMsForCount(4)` | window that keeps 4 unslowed |

## What is actually in the repo

| Piece | Role |
| --- | --- |
| `src/pack.ts` | `reveals`, `revealsSafe`, **`maxCountInWindow`**, `minWindowMsForCount`, `planRevealOffsets` |
| `src/pack.test.ts` | Bounds, equality, collapse, max/min window |
| `src/Demo.tsx` | Count / window controls |
| [docs/API-USAGE.md](docs/API-USAGE.md) | Not animation / not WCAG |
| [EDUCATION.md](EDUCATION.md) | Course |

## Quick start

```bash
npm install
npm test
npm run dev
```

## Not the same as the animations lab

| Lab | Excess behavior |
| --- | --- |
| **This (pack canvas)** | collapse to **shown: 1** |
| `wax-seizure-safe-animations` | **clamp** to 3/s |

## Boundaries

- Nothing is animated
- Not a live pack unbox
- Not a WCAG audit or medical guarantee
- count 1..50 · windowMs 1..60000

MIT — Pixel Journey
