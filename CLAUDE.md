# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

- `npm run dev` — dev server at http://localhost:3000
- `npm run build` — production build (also type-checks)
- `npm run lint` — ESLint (flat config, `eslint-config-next` core-web-vitals + typescript)

No test framework is configured.

## Stack notes

- Next.js 16.5 / React 19.3, App Router. APIs differ from older Next.js — check `node_modules/next/dist/docs/` before using any Next.js API (see AGENTS.md).
- `next.config.ts` enables `cacheComponents` and `partialPrefetching`. Tailwind v4 runs through the `@tailwindcss/turbopack` loader on `*.css` rather than PostCSS.
- Uses Next 16 globally typed route helpers, e.g. `LayoutProps<"/">` in `app/layout.tsx`, and `next/image`'s `preload` prop.
- Path alias `@/*` → repo root.

## Architecture

Ma La Won is a single-page marketing site for a trading educator.

- `app/page.tsx` (client component) is the whole page: a header/nav, a hero, and one native `<dialog>`. All nav items open that same dialog. Its content comes from the `sections` object, keyed by section name. To add a section, add a key to `sections`; the `Section` type is derived from it. Items render as checkboxes for "Trading Tools" and as bullets otherwise.
- `app/market.tsx` (`MarketGallery`) is the rotating 3D photo arc behind the hero. It has no `"use client"` of its own because it is only imported from the client page. Each card uses `backgroundPosition` to show one cell of a 3×2 sprite sheet, `public/gallery.webp`, which is set in CSS. The 6 photos are doubled into 12 cards, and 12 cards × 12° fill the 144° `reel` keyframe loop, so keep the card count at 12 or change the keyframe range and delays with it. Hovering a card slows the reel (via `playbackRate`) and brightens that card. The play/pause button toggles a `paused` class.
- Load sequence: `page.tsx` sets `.home.ready` when the portrait image loads (or fails to load). The CSS starts the portrait, card and intro animations off that class, and `MarketGallery` (via its `start` prop) speeds up the `reel` animation with `playbackRate`, then eases it back to normal.
- `app/globals.css` holds nearly all styling: plain semantic class names (`.home`, `.bar`, `.hero`, `.gallery`, `.portrait`, …) and CSS variables (`--ink`, `--paper`, `--gold`, `--edge`). Tailwind is imported, but components do not use utility classes; follow the existing plain-CSS approach. Animations are gated behind `prefers-reduced-motion` and `scripting: enabled` media queries. Responsive breakpoints are at 980px, 680px and 360px.
- Accessibility patterns to keep: focus returns to the menu toggle on Escape or close, `aria-expanded` and `aria-controls` on the toggle, the decorative gallery is `aria-hidden`, and `:focus-visible` uses a gold outline.
