# harshringsia.me

My portfolio: React and Vite, prerendered to plain HTML, hosted on GitHub Pages.

Thousands of dots spell my name, and they come along as you move through the site. They turn into whatever you point at, count out the results in squares, and carry a request through each architecture diagram until it breaks. Underneath is a line from the About page: "I like systems that explain themselves when they fail." So the site can also be queried, tested, argued with and broken.

This is the swarm version, on the `swarm` branch. The keyboard version is on `interactive-portfolio` and the glasses version on `glasses`. They share everything except the design.

| Where | What |
|---|---|
| Home | Point at a project, or tab to it, and the dots turn into it. On a phone, tap once to see it and again to open. Push through the dots, or press and hold to pull them in. |
| Home, `/` | The results log is a working terminal. Type `help`, or `spell` and a word. |
| `/fit` | Paste a job description and get evidence for and against me, counted in squares. A lookup, in the browser. |
| `/trial` | A scripted courtroom: two counsel, real exhibits, your vote. |
| `/work/*` | Case studies with a reading-depth switch, architecture you can break while the dots play the request, and simulations. |
| Anywhere | `Ctrl/Cmd+K` searches pages, projects and skills. |
| 404 | Take a penalty. |

## Run it

```sh
npm install
npm run dev        # http://localhost:5173, no prerendering
npm run build      # dist/, prerendered
npm run preview    # serves dist/ the way GitHub Pages does
```

## Check it

```sh
npm run lint
npm test                # unit tests: fit check, terminal, trial, game, and the rules behind the simulations
npm run build && npm run check   # links, #sections, metadata, first-load size
npm run test:e2e        # browser tests and accessibility scans, against dist/
```

Set `CHROME_PATH` to use a browser Playwright didn't install.

## Change it

- **A claim about me:** edit `src/data/evidence.js`. The terminal, fit check, trial and skills page all read from it. Every claim needs a source, and the build check fails if that page or section doesn't exist.
- **A shape for the dots:** `src/lib/swarm/shapes.js`. It is an SVG path, and it draws both the still picture and the live one. To put one on a page, use `<Swarm shape={shapes.name} />`.
- **A number counted out in squares:** `src/data/tallies.js`. The tests compare each one with its case study.
- **A project:** add it to `src/data/projects.js`. For a full page, give it a `slug` and an entry in `src/data/caseStudies.js`. Its page, sitemap entry and palette item follow.
- **The Unmaad simulation:** `src/simulations/unmaad/season.js` was recorded by running that repo's metrics engine for every day of its sample season. If the engine changes, record it again. The tests compare it with the checkpoints in that repo's README.
- **The Vaani simulation:** `src/simulations/vaani/line.js` models the recovery rules in that repo's design notes. If the rules change there, change them here.
- **What breaks in a diagram:** `src/data/failures.js`. Only add behaviour the project really has.
- **Words the fit check understands:** `src/lib/fit/dictionary.js`.
- **The trial script:** `src/data/trial.js`. Tests check that every factual line cites evidence.
- **Link-preview images:** run `npm run og` after changing a tagline, and commit `public/og`.
- **A project video:** add it to `src/data/videos.js`, with a thumbnail in `public/videos/`. To play it from the site instead of Google Drive, put the MP4 next to its thumbnail under the name in `file`.

## How the swarm works

- `src/lib/swarm/engine.js` moves every dot, on one canvas over the page. It loads after the page does, and stops running as soon as nothing moves.
- `src/lib/swarm/places.js` is the list of places the dots can go. A `<Swarm>` element adds itself, and the engine picks the one that was asked for, or else the one nearest the middle of the window.
- Every place has a still picture in the HTML. That is what shows without JavaScript, in print, and wherever the dots are not.
- With reduced motion the dots are placed directly and nothing flies, tilts or follows the pointer.

Design rules are in `.tastemaker/style-lock.md`.

## How it ships

`.github/workflows/ci-cd.yml` runs on every pull request, and deploys from `main`.

1. **ci** lints, tests, builds, checks links and size, and runs the browser tests.
2. **gate** runs [SecPipe](https://github.com/Weasley18/SecPipe) on this repository: Gitleaks over the full history, Semgrep, OSV-Scanner, Checkov and zizmor, then SecPipe's own aggregator and policy.
3. **build** and **deploy** run on `main` only if both pass. The build writes `deploy.json` from the gate's real output, which is the line in the footer. No file, no line.

If the gate blocks, the previous version stays up. To roll back, revert the commit on `main`.

SecPipe's reusable workflow can't be called directly, because it always builds a container and expects Python files. To support a site like this it would need to skip `build-scan`, `publish` and `deploy-dast` when there is no Dockerfile, skip Bandit when there is no Python, and let `sca.sh` read a `package-lock.json`. Until then, `scripts/ci/secpipe-web.sh` covers those last two with SecPipe's own helpers.

In the repository settings, Pages must use "GitHub Actions" as its source. The custom domain comes from `public/CNAME`.
