# API usage

`reveals` / `revealsSafe` / `planRevealOffsets` are pure rate gates. They do not animate, fetch packs, or call AtomicAssets.

Pack product UX should read `shown` and `slowed` before scheduling card poses. Related pure motion flag: [wax-reduced-motion-dashboard](https://github.com/pixel-journey/wax-reduced-motion-dashboard). Flash **clamp** (not collapse) lives in `wax-seizure-safe-animations`.

Unsent builders in `src/api.ts` are not required for the rate gate.
