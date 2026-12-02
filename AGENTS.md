<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Project Instructions — `juegogeografia`

Interactive geography quiz game ("Concellos de Galicia") built with Next.js App Router where players locate all **313** municipalities (*concellos*) of Galicia on a pan/zoom SVG map.

> Note: `CLAUDE.md` imports `@AGENTS.md`, so keep all shared agent instructions here outside the `nextjs-agent-rules` markers.

## Context & Token Efficiency (Read This First)

Several SVG and component files are ~550 KB because they embed full Galicia municipality vector paths:

- **NEVER read [app/MapaConcellos.tsx](app/MapaConcellos.tsx) in full** (568 lines, ~573 KB).
  - Read lines **1–246** for all React state, audio, zoom/wheel handling, scoring, styles, and `<TransformWrapper>` setup.
  - Read lines **560–568** for closing JSX tags.
  - Lines **247–559** are 313 single-line `<path d="..." id="..." />` elements. Use targeted search (`rg` / `Select-String`) to inspect or locate specific `id="..."` attributes instead of reading those lines.
- **Avoid reading** [app/MapaConcellos.svg](app/MapaConcellos.svg) (~548 KB), [app/icon.svg](app/icon.svg) (~556 KB), or [app/es.svg](app/es.svg) (~84 KB) unless editing vector assets directly.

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
- `npx tsc --noEmit` and `npm run build` pass cleanly.
- `npm run lint` emits Babel's `>500KB` deoptimization note on [app/MapaConcellos.tsx](app/MapaConcellos.tsx) and currently fails on 6 pre-existing findings in that file (`react-hooks/set-state-in-effect` at lines 44 & 124, `@typescript-eslint/no-explicit-any` at lines 45 & 242, `@typescript-eslint/no-unused-vars` at line 104, `react-hooks/exhaustive-deps` at line 125). Always run `npx tsc --noEmit`, `npm run build`, and `npm run lint` after code changes; do not introduce new lint errors or warnings, and clean up touched code when editing those lines.

## File Map

- [app/layout.tsx](app/layout.tsx) — Root layout, `Geist` / `Geist_Mono` fonts (`next/font/google`), and Spanish SEO `metadata` (note: `<html lang="en">` is currently set).
- [app/page.tsx](app/page.tsx) — Server Component page shell (`header` + `main` + `footer`, `#0c2151` navy / `#FCCE10` gold palette) rendering `<MapaConcellos />`.
- [app/MapaConcellos.tsx](app/MapaConcellos.tsx) — Client Component containing all game state, Web Audio SFX, zoom/pan controls, and the inline SVG map.
- [app/globals.css](app/globals.css) — Tailwind v4 entry point and `@theme inline` font/color tokens.
- [app/icon.svg](app/icon.svg) — Next.js App Router file-convention favicon (Galicia map SVG).
- [app/MapaConcellos.svg](app/MapaConcellos.svg) — Source/reference SVG of the 313 concellos (not imported at runtime).
- [app/es.svg](app/es.svg) — Unused SimpleMaps Spain communities SVG leftover in `app/`.
- [public/correct.mp3](public/correct.mp3), [public/incorrect.mp3](public/incorrect.mp3) — Feedback audio fetched at runtime.
- [public/googlee5855438b8c6d35c.html](public/googlee5855438b8c6d35c.html) — Google Search Console verification file. **Do not remove or alter.**
- `public/{file,globe,next,vercel,window}.svg` — Unused `create-next-app` template SVGs.

## Architecture & Game Invariants

When modifying game logic, map rendering, or adding new maps/modes, preserve these invariants in [app/MapaConcellos.tsx](app/MapaConcellos.tsx):

1. **1:1 Concello ID Coupling**:
   - `CONCELLOS_GALICIA` (313 items) must match the exact `<path id="...">` attributes inside `<g id="Municipios_-7023933172321596289">` (313 paths, no duplicates) and the UI denominator (`{puntos}/313`).
   - Solved colors are applied via an `isMounted`-gated `<style>` block using `#${id.replace(/\s+/g, '\\ ')} { fill: ${color} !important; }`. Note that if future IDs include CSS-special punctuation beyond spaces/hyphens, switch to `CSS.escape(id)`.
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
- **Keep geometry out of large TSX files**: Avoid growing `app/MapaConcellos.tsx` further (>500 KB already triggers Babel deoptimization). For major map features or new regions, prefer extracting path geometry (`id` + `d`) into a typed data/JSON module and rendering `<path>` elements from data.
- **No external runtime APIs**: Everything currently runs client-side with static Next.js output (`/`, `/_not-found`, `/icon.svg`); avoid unnecessary client state or server dependencies unless requested.
