# Style lock: Harsh Ringsia portfolio, swarm version

Established 2026-12-29, from "15. The swarm" on the design canvas. Harsh picked it from five futuristic ideas. It is a third version, next to the keyboard and the glasses, on its own branch.

## The idea
One swarm of dots runs through the whole site. There is only ever one, so it travels.

- It spells his name, and turns into whatever is pointed at or being read.
- It goes along from page to page. Opening a project takes the same dots with it.
- It carries information wherever it can: 24 squares with 3 in pink, a request on its way through a diagram, scales that lean towards whoever is speaking.
- It can be played with. Push through it, or hold to pull it in and let go.
- When it is elsewhere, a paler still picture stays behind. No place is ever empty.

## Colour
Tokens are in `src/index.css`.

- One ink: ultramarine #1a12d8 on #e6e8ff. In dark mode, #dedfff on #0a0733.
- Pink means something is moving, chosen, or worth a look. It is never decoration. #b8005a for text, brighter for dots.
- Dots at the back of a shape are paler. Dots turn violet, then pink, as they speed up.
- Green and amber appear only as status, next to words that say the same.

## Type
Mona Sans, in its widest cut (`font-stretch: 125%`), for titles, project names and numbers. About 54px at most for page titles, 90px for a project's name on its own page. Onest for everything to be read. IBM Plex Mono only for terminals, code and logs. ₹ in text comes from IBM Plex Sans, because Onest doesn't have it. No labels above headings.

## Shape
- Square corners everywhere, because the dots are squares. Only true circles are round.
- Things to press hang from a thick line, or have a 2px outline if they are buttons. They turn pink.
- Flat only. The swarm is the one thing with depth.

## Motion
- The dots do the moving. Everything around them stays quiet: short fades, no hover lifts.
- A flight takes about a second. Shapes that move by themselves stop after six seconds without a visitor.
- Things meant to be counted face the visitor and never tilt.
- With reduced motion the dots are simply where they belong.

## Rules that predate this look
- Every claim traces to `src/data/evidence.js`. Known gaps are shown, not rounded up.
- Anything scripted, simulated or sampled says so next to it.
- No em dashes in shipped copy. No invented numbers.
- No football or Avengers themes outside the football game.
- Icons are lucide. The only photograph is the portrait.
