# Style lock: Harsh Ringsia portfolio

Established: 2026-12-01. Source: starter scaffolding (tastemaker cold start, no user references). Replaces the Nov 2026 blaugrana / football theme at the user's request to "revamp and professionalise".

## Palette
Generated with `generate_palette.py --mood technical --seed 11`, light and dark from the same seed (triadic, base hue 249, accent hue 9). The steel blue + muted rose keeps a quiet trace of the old blaugrana pair.

Light
- Background: #f8fbff (page)
- Surface: #ebf2f9 (insets, sticky inspector, diagram wells)
- Card: #ffffff (cards)
- Primary: #2e75b5 (solid buttons only)
- Link: #24629a (links, hover, focus ring)
- Accent: #b35568 (section index numbers, one headline phrase, active tab rule; sparingly)
- Text: #141b23 (16.71 vs bg) · Muted: #4f5b68 (6.68 vs bg, 6.14 vs surface)
- OK: #1f7a50 (5.11) · Warn: #8a6100 (5.34)
- Button label: white (4.85 on primary)

Dark
- Background: #0e1317 · Surface: #141a1f · Card: #191e23
- Primary: #3178b9 (button fill; 4.02 vs bg, UI-safe only, never text)
- Link: #8ab8e6 (8.97 vs bg) · Accent: #df7c8e (6.59 vs bg)
- Text: #e9f3fe (16.65) · Muted: #9aa7b4 (7.61 vs bg, 6.84 vs card)
- OK: #3fbf86 (8.01) · Warn: #e3b341 (9.60)
- Button label: white (4.65 on primary)

Dark mode: runtime toggle, both modes ship. Default follows the OS; a saved choice wins (`localStorage.theme`, read before paint in index.html).

Always-dark panels (results log, terminal, sim title strips, code bg #0a0e11) use the dark-mode values in both themes.

## Color contract
- Text-safe (>=4.5), light: text/bg, text/surface, text/card, muted/bg, muted/surface, muted/card, link/bg, link/surface, link/card, accent/bg, accent/card, primary/on-primary, accent/on-primary
- Text-safe (>=4.5), dark: text/bg, text/surface, muted/bg, muted/surface, link/bg, link/surface, accent/bg, accent/surface, primary/on-primary
- UI-safe only (>=3.0): dark primary vs bg/surface (button fill visibility), light primary/accent vs surface
- Decorative (<3.0): border vs bg/surface/card (hairlines only, never the only state signal), text/accent, primary/accent
- Rule: links and hover text use Link, never Primary. Primary is for filled buttons.

## Typography
- Display: Archivo 500-700, sentence case, tracking-tight. No uppercase headings.
- Body: IBM Plex Sans 400-600.
- Mono: IBM Plex Mono, for eyebrows, dates, indices, tags, code and data only. Never body copy.
- Hero h1 ~3.4rem desktop; page h1 3rem; section h2 1.875rem.

## Shape language
- Radius: 4px tags, 6px buttons/inputs, 8px cards and panels.
- Shadow: none, except a 1px hairline shadow on the hero log panel.
- Separation: 1px hairline borders and ruled lists, not shadowed cards.

## Density & spacing
Revised 2026-12-01 after the user rejected the first pass as too airy ("reduce the blank spaces and use space more effectively").
- Base unit 4px.
- Main top offset: 80px mobile / 96px desktop (below the 64px nav).
- Section padding: 56px mobile / 64px desktop (py-14 / md:py-16); case-study sections 40 / 48px; stat strip 32px.
- Section head to content: 24px / 32px.
- Ruled list rows: 16-28px vertical.
- Content card padding: 20-24px; showcase cards 24-32px.
- Width rule: no half-empty rows on desktop. Page headers are two columns (title left, lede right, `PageHeader`); short sections pair up (home experience beside the contact card, About bio beside photo + facts, Contact pitch beside channels, case-study diagram beside its notes, Work archive in two columns).
- Section separation: hairline divider plus whitespace.

## Structure
- Home: Catalogue. Arc: hook (H2 split, results-log visual) -> proof (P4 stat strip) -> work (F6 spec rows) -> how/where (experience ledger) -> close (C2 statement + email).
- Inner pages: Editorial Index (mono eyebrow, h1 statement, ruled lists).
- Case study: numbered sections with a sticky jump bar; architecture as a 2D LayerStack built from `exploded.parts`.
- Shared chrome: Nav N2 (full-width bar, frosts on scroll); Footer Ft2 (one inline line); section heads S4 (stacked eyebrow).

## Reference intelligence
- Reference board: `.tastemaker/reference-board.md` (viewed sources, 2026-12-01)
- Design read: personal portfolio for engineering hiring managers and recruiters, mode Persuade (home) / Read (case studies), technical-editorial lane.
- Dials: variance 5, motion 4, density 5, art direction 6.
- Foundation: existing repo stack (React 19, Tailwind 3, Framer Motion, lucide-react). No new deps; `three` removed.
- Direction contract: Thesis "an engineer who measures his work"; First viewport one sentence + the results log of real numbers; System Archivo/Plex, hairlines, generated technical palette; Risk reads too plain if the numbers are removed.

## Taste memory
- Profile priors used: none (no ~/.tastemaker/profile.md).
- Decision log: `.tastemaker/decisions.log`
- Pending review: the whole direction (drop the football theme and 3D scenes), see decisions.log.

## Mood descriptors
Quiet, exact, technical, credible.

## Assets
- Anchor asset: the RunLog panel (src/components/illustrations/RunLog.jsx).
- Mark: `public/favicon.svg` and `src/components/ui/Mark.jsx`, a prompt chevron + cursor bar on a dark tile, built from primitives. Replaced the blaugrana-stripe "10" mark at the user's revamp request.
- Photography: the existing portrait only. No stock imagery; the proof is the work itself.
- Icons: lucide-react only.

## Motion
- Feel: quick and restrained.
- Curve: cubic-bezier(0.23, 1, 0.32, 1) (`EASE_OUT` in src/lib/motion.js).
- Durations: hover/press 150ms; reveals 400ms, 12px rise; hero beats 450ms staggered 80ms; page change 300ms, 8px.
- Tracks: home hero sequence (eyebrow, headline, subhead + actions, log rows); scroll reveals elsewhere; sims keep their own playback.
- Reduced motion: `usePrefersReducedMotion` at call sites, `MotionConfig reducedMotion="user"`, and a global CSS guard.
- Verified by: audit_motion.py 2026-12-01 (only MEDIUM findings, from the hook pattern the scanner can't see).

## Interactive layer (2026-12-28)
- Direction: the page itself behaves like the systems it describes. It can be queried (terminal, palette), tested (`/fit`), argued with (`/trial`) and broken (architecture).
- Same palette, type, radii and hairlines. No new colours or fonts. Fonts are self-hosted.
- Result states: OK for evidence, Warn for partial, Accent for none. Always with a word and an icon, never colour alone.
- Accent text sits on card or bg, never on surface in light mode (it fails 4.5:1 there).
- Anything scripted or recorded says so on screen.
- Entrance motion plays on in-app navigation only. Prerendered pages arrive complete.
- The penalty game (404 and `/play`) is a small canvas drawing, loaded on click. It is the one place football belongs outside its own case study.

## Do not
- No uppercase condensed display type, kit numbers, stripe rules, or football/Avengers metaphors in copy.
- No 3D tilt on cards, no decorative three.js scenes.
- No em dashes in shipped copy.
- No invented numbers: every figure traces to the résumé or the sim data.
