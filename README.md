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

## Photos and how they load

All 50 pictures are in. To replace or add one:

1. Name the generated file as in `docs/image-prompts.md` (the leading number is optional).
2. `python3 tools/prepare-originals.py <generated files> <masters>` removes the Gemini sparkle from photos 1-40,
   trims any white frame, and cuts cut-outs 41-50 free of their white background.
3. `python3 tools/make-photos.py <masters>` writes AVIF and WebP at 480, 800, 1200, 1600 and up to 2048 px into
   `public/photos/`, picks each picture's quality by measurement (SSIM 0.97 against the original), and lists them in
   `src/assets/photos.json`. The cleaned masters used for the current set are in the project files under
   `elbtonwerk/photo-masters/`.

A file dropped straight into `src/assets/photos/` also works, at a single size, until it goes through the script.

Loading (`src/core/imgs.ts`): every photo is sized to its frame (capped at 2x pixel density), the photos on the first
screen load first at high priority, everything within two screens in any direction follows, and after the page has
loaded the rest of the page loads in the background, nearest first. Photos fade in over a tiny blurred preview once
decoded. Slow connections get 1x files first and are sharpened afterwards. A service worker (`public/sw.js`) keeps
photos on the device for repeat visits.

## Background textures

The page background and the section textures (`tx-dots`, `tx-weave`, `tx-check`, `tx-rings`) are drawn in code. 

## Forms

All forms (booking, newsletter, instrument reservation) are for show only. They validate and animate but send nothing.

## Motion fallbacks

- Reduced motion: no loader animation (still a 3 second cover), no scroll scenes, everything visible.
- Touch devices: no custom cursor, magnetic buttons or tilt; pinned horizontal sections become swipeable rows.

## Gear cut-outs

The floating studio objects use cut-outs 42-50 (`public/photos/*-g.webp`, 720 px wide with transparency). A missing
one falls back to its drawn shape. The float, pointer drift and glare work the same, with the glare masked to the outline.
Positions and sizes live where each `gear(...)` call is placed in `src/pages/home.ts`, `src/pages/inner.ts` and `src/components.ts`.

## Photos

The site uses exactly 50 images: 40 photographs and 10 cut-outs. `src/core/photos.ts` lists the 40 photographs and maps every picture slot on the site onto one of them.
`docs/image-prompts.md` has one generation prompt per image. Related images are grouped and numbered together (one room or theme per group). File names start with the prompt number (`2-iron-column-in-the-saal.jpg`); the site ignores that number when it matches a file to its slots.
