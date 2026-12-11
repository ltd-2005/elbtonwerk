# Elbtonwerk

Website for Elbtonwerk, a fictional recording studio and instrument rental in Hamburg's Speicherstadt.
Recording (Aufnahme), sound design (Klangdesign), audio tuning (Feinschliff), music-making (Musikwerkstatt)
and instrument rental (Verleih).

Built with Vite, TypeScript, GSAP (ScrollTrigger, SplitText, Flip, Draggable, Inertia, MotionPath, ScrambleText)
and Lenis smooth scroll. Two fonts only, self-hosted: Big Shoulders Display and Hanken Grotesk.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
npm run preview  # serve the build
```

## Publish on GitHub Pages

1. Push this folder to a GitHub repository (branch `main`).
2. In the repository, open Settings > Pages and set Source to **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` builds and deploys on every push to `main`.

The build uses relative paths and hash routing (`#/raeume/saal`), so it works under any repository name
without a 404 fallback.

## Pages

| Route | Page |
| --- | --- |
| `#/` | Home, 18 sections |
| `#/leistungen` and `#/leistungen/:slug` | Services and 4 service pages |
| `#/raeume` and `#/raeume/:slug` | Rooms and 5 room pages |
| `#/verleih` and `#/verleih/:slug` | Rental and 12 instrument pages |
| `#/geschichten` and `#/geschichten/:slug` | Stories and 6 story pages |
| `#/erzaehlungen` and `#/erzaehlungen/:slug` | Tales and 6 tale pages |
| `#/ueber-uns` | About |
| `#/preise` | Prices |
| `#/kontakt` | Contact |

## Where things live

- `src/data.ts` holds every piece of copy, price, chart value and image caption.
- `src/styles.css` holds the colour tokens (light and dark theme) at the top.
- `src/core/` holds the engine: loader, cursor, router, smooth scroll, reveals, charts, map.
- `src/components.ts` holds the shared sections (accordion, room track, stack, cable, form and so on).
- `src/pages/` holds the home page and all nested pages.

## Swapping in real photos

Every picture slot is made by `ph(label, tint, ratio)` in `src/core/ph.ts`. Put the finished images in
`src/assets/photos/`, named as in `docs/image-prompts.md`, and rebuild. Each file replaces its placeholder in every
slot that uses it. Matching ignores the leading prompt number, so `2-iron-column-in-the-saal.jpg` and
`iron-column-in-the-saal.jpg` both work. A picture that is not there yet keeps its tinted placeholder.

## Background textures

The page background and the section textures (`tx-dots`, `tx-weave`, `tx-check`, `tx-rings`) are drawn in code. 

## Forms

All forms (booking, newsletter, instrument reservation) are for show only. They validate and animate but send nothing.

## Motion fallbacks

- Reduced motion: no loader animation (still a 3 second cover), no scroll scenes, everything visible.
- Touch devices: no custom cursor, magnetic buttons or tilt; pinned horizontal sections become swipeable rows.

## Swapping in the gear cut-outs

The floating studio objects (mic, headphones, guitar, synth, cable, reel, vu, sticks, knob) are drawn placeholders.
Put transparent PNGs in `src/assets/photos/` named as in the prompt file (`42-gear-mic.png`, `43-gear-headphones.png` and so on).
Each one found replaces its drawing; the float, pointer drift and glare carry over, and the glare is masked to each PNG's outline.
Positions and sizes live where each `gear(...)` call is placed in `src/pages/home.ts`, `src/pages/inner.ts` and `src/components.ts`.

## Photos

The site uses exactly 50 images: 40 photographs and 10 cut-outs. `src/core/photos.ts` lists the 40 photographs and maps every picture slot on the site onto one of them.
`docs/image-prompts.md` has one generation prompt per image. Related images are grouped and numbered together (one room or theme per group). File names start with the prompt number (`2-iron-column-in-the-saal.jpg`); the site ignores that number when it matches a file to its slots.
