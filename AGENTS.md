<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Project Instructions — `juegogeografia`

Interactive geography quiz game ("Concellos de Galicia") built with Next.js App Router where players locate all **313** municipalities (*concellos*) of Galicia on a pan/zoom SVG map.

> Note: `CLAUDE.md` imports `@AGENTS.md`, so keep all shared agent instructions here outside the `nextjs-agent-rules` markers.

## Context & Token Efficiency (Read This First)

Several SVG and geometry data files are ~550 KB because they embed full Galicia municipality vector paths:

- **NEVER read [app/data/concellos.ts](app/data/concellos.ts) in full** (~547 KB, 313 municipality `id` + `d` paths). Use targeted search (`Select-String`) to inspect or locate specific `id` entries instead.
- **Avoid reading** [app/provinceBorders.ts](app/provinceBorders.ts) or [app/icon.svg](app/icon.svg) (~556 KB) unless editing vector assets directly.

## Tech Stack & Environment

- **Package manager**: `npm` (`package-lock.json` is committed).
- **Framework**: Next.js `16.2.4` (App Router, Turbopack default), React `19.2.4`, TypeScript `5` (`strict: true`, `@/*` -> `./*`).
- **Styling**: Tailwind CSS `4` via `@tailwindcss/postcss` (`@import "tailwindcss";` and `@theme inline` in [app/globals.css](app/globals.css); there is no `tailwind.config.*`).
- **Map interaction**: `react-zoom-pan-pinch` (`^4.0.3`).
- **Linting**: ESLint `9` flat config ([eslint.config.mjs](eslint.config.mjs)) with `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript`.
- **OS / Line endings**: Windows workspace. [app/MapaConcellos.tsx](app/MapaConcellos.tsx) uses CRLF (`\r\n`) — match existing line endings when editing.

## Commands & Verification Baseline

- `npm run dev` — Start local dev server (`http://localhost:3000`).
- `npm run build` — Production build (`next build`, runs Turbopack + TypeScript; does **not** run ESLint).
- `npm run lint` — Run ESLint directly (`eslint`).
- `npx tsc --noEmit` — Run standalone TypeScript typecheck.

**Current baseline** (no test runner is configured in `package.json`):
- `npx tsc --noEmit`, `npm run build`, and `npm run lint` all pass cleanly with zero errors or warnings. Always run all three after code changes and do not introduce lint errors or warnings.

## File Map

- [app/layout.tsx](app/layout.tsx) — Root layout, `Geist` / `Geist_Mono` fonts (`next/font/google`), `<html lang="es">`, and Spanish SEO `metadata`.
- [app/page.tsx](app/page.tsx) — Server Component entry rendering `<JuegoGeografia />`.
- [app/JuegoGeografia.tsx](app/JuegoGeografia.tsx) — Client Component page shell (`header` + `main` + `footer`, `#0c2151` navy / `#FCCE10` gold palette) managing `provinceMode` and `mapMode` selectors and rendering `<MapaConcellos key={provinceMode} ... />`.
- [app/MapaConcellos.tsx](app/MapaConcellos.tsx) — Client Component containing all game state, province/map mode support, zoom/pan container, final summary view, and the SVG map rendered from `app/data/concellos.ts`.
- [app/hooks/useGameAudio.ts](app/hooks/useGameAudio.ts) — Client hook managing `AudioContext`, fetching/decoding `/correct.mp3` and `/incorrect.mp3`, and playing feedback SFX (`playCorrect`, `playIncorrect`).
- [app/hooks/useMapZoom.ts](app/hooks/useMapZoom.ts) — Client hook managing `mapContainerRef`, `transformRef`, the capture-phase mouse-wheel zoom listener, and `--zoom-scale` calculation from `window.visualViewport`.
- [app/data/concellos.ts](app/data/concellos.ts) — Typed data module containing the 313 concello IDs and SVG `d` paths.
- [app/provinceBorders.ts](app/provinceBorders.ts) — Interprovincial border SVG path (`PROVINCE_BORDERS_PATH`) rendered over the map.
- [app/globals.css](app/globals.css) — Tailwind v4 entry point and `@theme inline` font/color tokens.
- [app/icon.svg](app/icon.svg) — Next.js App Router file-convention favicon (Galicia map SVG).
- [public/correct.mp3](public/correct.mp3), [public/incorrect.mp3](public/incorrect.mp3) — Feedback audio fetched at runtime.
- [public/googlee5855438b8c6d35c.html](public/googlee5855438b8c6d35c.html) — Google Search Console verification file. **Do not remove or alter.**

## Architecture & Game Invariants

When modifying game logic, map rendering, or adding new maps/modes, preserve these invariants in [app/MapaConcellos.tsx](app/MapaConcellos.tsx):

1. **1:1 Concello ID Coupling & Modes**:
   - `CONCELLOS_GALICIA` (313 items) must match the exact `<path id="...">` attributes inside `<g id="Municipios_-7023933172321596289">` (313 paths, no duplicates).
   - `CONCELLOS_POR_PROVINCIA` slices `CONCELLOS_GALICIA` into `galicia` (313), `coruna` (93), `lugo` (67), `ourense` (92), and `pontevedra` (61); the UI denominator reflects the active province total.
   - `mapMode` switches between `"proporcional"` (`587/619` aspect ratio) and `"ancho"` (`800/619` via `WIDE_SCALE_X`).
   - Solved and dimmed colors are applied via an `isMounted`-gated `<style>` block using `#${CSS.escape(id)} { fill: ${color} !important; }`.
2. **Scoring & Attempt Rules**:
   - Clicks ignore non-`<path>` targets and drags where pointer movement between `onPointerDown` and `onClick` exceeds `5px`.
   - Wrong clicks on already-solved concellos (`acertados[idPulsado]`) are ignored (`return`).
   - Prior wrong attempts (`intentos`) determine final fill and score on correct click:
     - `0` -> `COLORES.blanco` (`#f4f4f4`), `+1` point
     - `1` -> `COLORES.amarillo` (`#ffd970`), `+1` point
     - `2` -> `COLORES.naranja` (`#e2b22d`), `+1` point
     - `>= 3` -> `COLORES.rojo` (`#bf4140`), `+0` points (`if (intentos <= 2)`)
   - On the 3rd+ miss (`intentos >= 2` before increment), `objetivo` is marked with `COLORES.fallo` (`#702e2eff`) so the player can locate and click it to proceed.
3. **Zoom, Pan & Mobile Viewport Scaling**:
   - `TransformWrapper` disables momentum/zoom animations (`smooth={false}`, `velocityAnimation={{ disabled: true }}`, `zoomAnimation={{ disabled: true }}`, `autoAlignment={{ disabled: true }}`, `doubleClick={{ disabled: true }}`) with `minScale={1}`, `maxScale={8}`.
   - A capture-phase `wheel` listener on `mapContainerRef` intercepts mouse-wheel events (`Math.abs(e.deltaY) >= MOUSE_DELTA_THRESHOLD`, `50`) for damped, cursor-centered `setTransform` zoom (`MOUSE_ZOOM_IN = 0.2`, `MOUSE_ZOOM_OUT = 0.4`), while smaller trackpad deltas fall through to `react-zoom-pan-pinch`.
   - Floating click feedback (`clickInfo`, 750 ms animation) passes `1 / window.visualViewport.scale` into `--zoom-scale` so labels remain readable under mobile pinch-zoom.
4. **Audio Playback**:
   - Audio buffers are fetched and decoded once via `AudioContext`, resumed on user interaction if suspended, and any currently playing `AudioBufferSourceNode` for that buffer type is stopped before starting a new one.

## Conventions & Refactoring Guidance

- **Language**: Keep user-facing UI text and game comments in Spanish, and preserve exact Galician municipality spellings in IDs/prompts.
- **Keep geometry out of TSX files**: Path geometry (`id` + `d`) lives in [app/data/concellos.ts](app/data/concellos.ts). For future map features or new regions, keep geometry in typed data/JSON modules under `app/data/` and render `<path>` elements from data.
- **No external runtime APIs**: Everything currently runs client-side with static Next.js output (`/`, `/_not-found`, `/icon.svg`); avoid unnecessary client state or server dependencies unless requested.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
