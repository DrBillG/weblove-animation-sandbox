# Weblove Animation Sandbox

Vite + React + TypeScript + React Router. Course home for levels 1–7.

## Commands

- `npm install`
- `npm run dev` → http://localhost:5188
- `npm run build`
- `npm run preview`
- `npm run lint`

## Structure

- `/` — homepage with links to every level
- `/level-1` … `/level-7` — one route per quest; put that level’s main output in the quest stage
- Level metadata lives in `src/data/levels.ts`

## Performance budget

- LCP < 2.5s, INP < 200ms, CLS < 0.1
- JS bundle < 250KB gzipped
- Prefer CSS `transform` / `opacity` for motion; respect `prefers-reduced-motion`
- No secrets in the repo
