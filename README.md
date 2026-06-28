# Bingo Board

A bingo results board for screens/projectors. Type a drawn number and press
Enter — the ball flips, flies to the center of the screen and grows large for a
couple of seconds, then returns to its slot in the grid and stays marked as
"called". The grid doubles as a live record of every number drawn.

- **Range:** 1–90 (UK bingo), rendered as a 9×10 grid.
- **Input:** manual only (type a number, press Enter).
- **Stack:** React + TypeScript + Vite + framer-motion.

## Run

```bash
npm install
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # type-check + production build
npm test         # run the domain unit tests (Vitest)
```

## Architecture

Three layers, dependencies pointing inward (presentation → application → domain):

- `src/domain/` — pure TypeScript game rules, no React. `BingoGame` is immutable
  and fully unit-tested (`bingoGame.test.ts`). Range and grid columns live in
  `bingoConfig.ts`; change that one object to switch to 1–75, 1–100, etc.
- `src/application/useBingoGame.ts` — React hook bridging the domain to the UI.
  Components depend on this interface, not on the domain directly.
- `src/components/` — presentational components. The fly-to-center / fly-back
  motion uses framer-motion shared layout (`layoutId`) between the grid slot and
  the center stage. Animation timing constants live in `src/animation.ts`.
