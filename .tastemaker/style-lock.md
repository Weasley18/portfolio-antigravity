# Style lock: Harsh Ringsia portfolio, glasses version

Established 2026-12-28, from "5. The glasses" on the design canvas. Harsh asked for it as a second version next to the keyboard one, on its own branch. Harsh wears glasses, so the logo does too.

## The idea
Someone is looking at this with you. One pair of glasses runs through the whole site.

- With nothing to show, there are eyes behind them. They follow the pointer, or the focused element for people using a keyboard, and look around when nobody is there.
- When there is something to show, the lenses show it: 21 and 24 for HireLens, two crosses for SecPipe.
- Each project is a tinted lens. Its colour covers the whole page, on its case study and when it is pointed at on the home page.
- They react to what happens. They watch a broken part of a diagram and smile when it recovers.
- In dark mode the pupils open wide.
- Puns are allowed where they are also true (the small print, the eye chart). Everything else is plain.

## Colour
Tokens are in `src/index.css`, project colours in `src/data/looks.js`. Text pairs were measured at 4.5 or better on every tint, surface and card, in both themes.

- Light: sky #9fd0ff, navy #0e1a3a, white lenses. Dark: #0b1330, with cards and lines mixed from the page colour so they suit each tint.
- `--look` is the colour of the project in view. It is for large text, frames and lens contents.
- Lenses stay pale in dark mode, so what they show always uses the light tint.

## Type
Gabarito for everything, 800 for titles and 400 to 700 for text. IBM Plex Mono only for terminals, code and logs. ₹ comes from IBM Plex Sans, because Gabarito doesn't have it. Page titles top out around 60px, project names around 96px. No labels above headings.

## Shape
- A frame is a thick navy outline: 3px on buttons, 5px on cards. It means the thing can be pressed.
- Things that can't be pressed are plain white or tinted panels.
- Corners are cut like a lens: small at the top, large at the bottom.
- Flat only. No shadows, gradients or 3D.

## Motion
- Eyes move in 160ms and blink every five seconds or so. Lens contents settle in 200ms. The page tint fades in 300ms.
- With reduced motion they still look, but nothing blinks, wanders or eases.
- One listener moves every pair directly (`src/lib/gaze.js`). React does not render when the pointer moves.

## Rules that predate this look
- Every claim traces to `src/data/evidence.js`. Known gaps are shown, not rounded up.
- Anything scripted, simulated or sampled says so next to it.
- No em dashes in shipped copy. No invented numbers.
- No football or Avengers themes outside the football game.
- Icons are lucide. The only photograph is the portrait.
