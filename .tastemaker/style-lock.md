# Style lock: Harsh Ringsia portfolio

Established 2026-12-28. Harsh picked "10. The keyboard" from thirteen directions on a design canvas, after asking for something "cooler and simpler, more like a personal developer portfolio". It replaces the technical blue and rose look of 2026-12-01.

## The idea
The site is a keyboard. The home page is one, with a screen above it. Every other page is a key seen up close. If something can be pressed, it is a keycap and it goes down.

- One press shows a project or page, a second press opens it. `/` turns the screen into a terminal.
- Each project owns a letter and a colour (`src/data/keys.js`). The colour follows it: key, card, case study, link preview, previous/next arrows.
- On a case study, the numbers jump to sections, the arrows move between projects, and Escape goes back to the keyboard.
- Dark mode is the same keyboard with the lights off: dark plastic, glowing letters.
- The gimmick stops at the copy. Text is plain and says what is true.

## Colour
Tokens are in `src/index.css`. All text pairs below were measured at 4.5 or better on page, surface and card.

| | Light (desk) | Dark (lights off) |
|---|---|---|
| Page / surface / card | #cbd2db / #dce1e8 / #f5f6f8 | #0f1114 / #171a1e / #22262c |
| Text / muted | #17191d / #454d59 | #eef0f3 / #a7afba |
| Link / accent | #124f9c / #9a2c10 | #8cc2ff / #ff9478 |
| OK / warn | #0a5c3b / #6b4700 | #4fd39a / #ffc83d |
| Case (always dark) | #25282e | #1a1d21 |

Keys: HireLens #ff7452, Vaani #2cc7a6, The Docket #b08cff, SecPipe #ffc83d, Unmaad #5fb0ff, FinSaathi #a4d94a, Para Football #ff9fc6. Text on a key is always #17191d, never white. Key colours are fills. Don't use them for text on the light page, where they are too pale.

## Type
- Display: Sofia Sans Extra Condensed 900, very large and tight (line height 0.8 to 0.95). Page titles, section titles, project names, big numbers. Nothing smaller than about 30px.
- Everything else: Sofia Sans, 17px base. Small headings are weight 800 in the normal width.
- Mono: IBM Plex Mono, only for terminals, code and logs. Not for labels, dates or eyebrows.
- ₹ comes from IBM Plex Sans, because Sofia Sans doesn't have it.
- No eyebrow labels above headings.

## Shape
- `.cap` is a key: a flat face on a darker side wall. 5px deep for buttons, 9px for `.cap-lg` cards. Hover goes down a third, press goes all the way. `.cap-solid` is the main action, `.cap-mod` the grey keys, `.cap-key` a project colour.
- Things that can't be pressed have no side wall (`.flat-key`, `bg-card`).
- Radius: 10px buttons, 16 to 20px panels and cards, 24px for the case and the plates.
- No blurred shadows, gradients or 3D scenes. Depth comes from the side wall alone.

## Layout
- Container 82rem. The nav scrolls away, so the keyboard fits on a laptop screen.
- On phones the keyboard becomes a grid of only the keys that do something, at least 64px tall.
- Text beside text, not half-empty rows. An earlier version was rejected as too airy.

## Letter shortcuts
- They work only on the home page while the keyboard is in view, and never while someone is typing, holding Ctrl or Cmd, or has a dialog open. Space still scrolls further down the page.
- They can be switched off under the keyboard (WCAG 2.1.4). The choice is kept.
- Key sounds are off until asked for.

## Rules that predate this look
- Every claim traces to `src/data/evidence.js`. Known gaps are shown, not rounded up.
- Anything scripted, simulated or sampled says so next to it.
- No em dashes in shipped copy. No invented numbers.
- No football or Avengers themes outside the football game.
- Icons are lucide. The only photograph is the portrait.

## Motion
Key travel is 90ms. Content rises 12px over 400ms, once. With reduced motion, keys still change state but nothing moves.
