# Elbtonwerk image prompts

The site uses exactly 50 images: 40 photographs and 10 cut-out objects (one ribbon microphone for the home hero and nine floating gear objects). This file has one prompt for each.

No images have been generated from these prompts yet.

## How 50 images cover the whole site

- The site has about 290 picture slots across 43 pages. Each of the 40 photographs fills several slots, at different crops, so a photo you drop in once appears everywhere it belongs.
- The mapping lives in `src/core/photos.ts`. Every grey placeholder on the site now shows the caption of the photo that will fill it, and that caption is the heading of its prompt below.
- Menu previews, client quote cards, team cards, the About timeline, the photo wall and the small round avatars all reuse these 40. Nothing else needs a picture.

## Groups

Related pictures sit next to each other and have neighbouring numbers, so a room or a theme can be made in one go with the same reference image.

- **The Saal, the big live room:** 1 to 6
- **The Kammer, the vocal booth, and its microphones:** 7 to 10
- **The Brücke, the control room:** 11 to 13
- **The Keller, the brick vault:** 14 to 17
- **The Dachboden, the attic studio:** 18 to 21
- **The Verleih, instruments for rent:** 22 to 30
- **People and the building:** 31 to 33
- **The harbour and the water:** 34 to 40
- **Cut-outs:** 41 to 50

## How to use this file

- Each prompt stands alone. Copy the whole grey block into the image generator. It already contains the subject, the composition, the light, the shared house style, the realism rules, the aspect ratio and size, and the list of things to avoid.
- **File names.** Save each result under the file name given above its prompt. The name starts with the prompt number, then a short slug from the caption, for example `1-wide-shot-of-the-saal-at-dusk-warm-lamps-instruments-waiting.jpg`. Numbers run 1 to 50 with no gaps so a missing picture is easy to spot, and related pictures (one room, one theme) have neighbouring numbers.
- **Putting them on the site.** Run the finished files, named as given, through `tools/prepare-originals.py` (removes the Gemini mark, trims white frames, frees the cut-outs) and then `tools/make-photos.py`, which builds the web sizes; the README has the steps. The site matches each file to its slots by the words after the number, so the number can change without breaking anything. Any picture that is not there keeps its tinted placeholder.
- Generate at the stated ratio and the largest size the tool allows, then let the build step downscale. Never upscale a small result.
- For Midjourney add `--style raw` and the matching `--ar` value. For other tools, pick the "photo" or "raw" style and turn any beautify or enhance option off.

## How to get a consistent set

- Make the five rooms first: 1 (the Saal), 11 (the Brücke console), 8 (the Kammer), 16 (the Keller) and 18 (the Dachboden). Use each result as a reference image for the other pictures set in the same room, because text alone will not keep a room the same.
- Use a new seed for every picture so compositions do not repeat.

## How the pictures are cropped

- Every photo is shown in several shapes: a tall tile, a square, a wide strip, sometimes a circle or an arch, and a few as a full-screen background. Each entry lists its tightest crops as a share of the frame.
- The rule in every prompt is the same: the subject sits within the middle half of the frame, slightly off the centre line, and the outer parts are calm background that can be lost.
- Photos 2, 7, 12, 14, 19, 22, 34, 38 also appear as small pill-shaped crops (about 2:1, taken from the middle band) inside the scrolling word bands. Those prompts ask for one bold, simple subject and have no people.
- Four photos are full-screen backgrounds under text: 1 (home hero), 39 (the section that grows from a photo on the home page), 3 (the photo that grows to fill the screen after the opening statement) and 36 (the footer). Their prompts ask for a calm, even area where the text sits.
- The three small colour pills inside the opening sentence on the home page are plain colour and need no photo.

## Rules for the edges

- Every photograph must fill the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, caption or logo, and never a photo of a printed or framed picture. Each prompt says this.
- A generator's own corner watermark cannot be removed by a prompt. If a result has one, regenerate or switch tool, and do not save that file.
- The cut-outs are the one exception: they sit alone on a transparent or pure white background on purpose.
- If a tool keeps adding a plain border, tell me and I will make the photo script trim it.

## People

- 11 of the 40 photographs (28%) include people, always doing something natural: playing, carrying, listening, working. That is above the usual 15% because a recording studio without musicians looks abandoned.
- Nobody faces the camera and no face is visible anywhere. People are seen from behind, from above, as hands or legs only, or cropped at the shoulders. There are no portraits.
- Prompts with people: 3, 4, 5, 6, 8, 15, 17, 20, 26, 32, 33.

## All images

| No. | Caption on the site | Ratio | Size (px) | People |
|---|---|---|---|---|
| 1 | Wide shot of the Saal at dusk, warm lamps, instruments waiting | 16:9 | 5760 x 3240 |  |
| 2 | Iron column in the Saal | 3:2 | 6000 x 4000 |  |
| 3 | Band tracking live in the Saal, wide, from the back | 16:9 | 5760 x 3240 | yes |
| 4 | Folk band in a circle in the Saal, seen from above | 4:5 | 4000 x 5000 | yes |
| 5 | Guitarist on a stool in the Saal, head down | 4:5 | 4000 x 5000 | yes |
| 6 | Engineer moving a microphone stand in the Saal | 1:1 | 4096 x 4096 | yes |
| 7 | Microphone in the Kammer under a warm lamp | 1:1 | 4096 x 4096 |  |
| 8 | Singer in the Kammer, back to camera, warm lamps | 4:5 | 4000 x 5000 | yes |
| 9 | Two ribbon microphones on a stereo bar | 1:1 | 4096 x 4096 |  |
| 10 | Valve condenser mic in a wooden box | 1:1 | 4096 x 4096 |  |
| 11 | Console at dusk with canal light on the faders | 1:1 | 4096 x 4096 |  |
| 12 | Tape reels on the Brücke desk | 3:2 | 6000 x 4000 |  |
| 13 | Tape echo unit with green panel and knobs | 1:1 | 4096 x 4096 |  |
| 14 | Brick vault with one bulb | 3:2 | 6000 x 4000 |  |
| 15 | Drummer in the Keller under the brick vault, seen from behind | 1:1 | 4096 x 4096 | yes |
| 16 | Vintage drum kit with sparkle wrap, low angle | 1:1 | 4096 x 4096 |  |
| 17 | Foley artist stepping in the gravel pit, legs and shoes only | 1:1 | 4096 x 4096 | yes |
| 18 | Attic studio with skylights and roof beams | 4:5 | 4000 x 5000 |  |
| 19 | Synth wall in the Dachboden | 3:2 | 6000 x 4000 |  |
| 20 | Producer at the synth wall, seen from behind | 4:5 | 4000 x 5000 | yes |
| 21 | Modular synth case with patch cables, angled | 1:1 | 4096 x 4096 |  |
| 22 | Guitar wall in the Verleih | 3:2 | 6000 x 4000 |  |
| 23 | Hollow-body guitar on a stand against brick | 1:1 | 4096 x 4096 |  |
| 24 | Double bass scroll close-up | 1:1 | 4096 x 4096 |  |
| 25 | Upright piano with worn keys, side light | 1:1 | 4096 x 4096 |  |
| 26 | Teenager at an upright piano, hands only, afternoon light | 1:1 | 4096 x 4096 | yes |
| 27 | Drawbar organ top with wooden cheeks | 1:1 | 4096 x 4096 |  |
| 28 | Bandoneon half open on a table, folds in light | 1:1 | 4096 x 4096 |  |
| 29 | Brass flugelhorn bell, reflections of windows | 1:1 | 4096 x 4096 |  |
| 30 | Two copper timpani bowls under stage light | 1:1 | 4096 x 4096 |  |
| 31 | Front desk with a bell and a plant | 4:5 | 4000 x 5000 |  |
| 32 | Team on the loading dock, backs to camera, harbour behind | 1:1 | 4096 x 4096 | yes |
| 33 | Choir in rows from behind, warm light | 1:1 | 4096 x 4096 | yes |
| 34 | Canal at dusk from the loading door | 3:2 | 6000 x 4000 |  |
| 35 | Upright piano hanging from a winch above a canal | 1:1 | 4096 x 4096 |  |
| 36 | Elbe at blue hour from the studio roof, cranes and moving water | 16:9 | 5760 x 3240 |  |
| 37 | Harbour ferry passing at sunrise, seen from a window | 1:1 | 4096 x 4096 |  |
| 38 | Fog over the Elbe at Övelgönne | 3:2 | 6000 x 4000 |  |
| 39 | Pilot boat in fog on the Elbe | 3:2 | 6000 x 4000 |  |
| 40 | Lighthouse stair spiral seen from below | 1:1 | 4096 x 4096 |  |
| 41 | Cut-out: vintage ribbon microphone | 2:3 | 4000 x 6000 |  |
| 42 | Cut-out: mic | 1:1 | 2048 x 2048 |  |
| 43 | Cut-out: headphones | 1:1 | 2048 x 2048 |  |
| 44 | Cut-out: cable | 1:1 | 2048 x 2048 |  |
| 45 | Cut-out: knob | 1:1 | 2048 x 2048 |  |
| 46 | Cut-out: vu | 1:1 | 2048 x 2048 |  |
| 47 | Cut-out: reel | 1:1 | 2048 x 2048 |  |
| 48 | Cut-out: synth | 1:1 | 2048 x 2048 |  |
| 49 | Cut-out: guitar | 1:1 | 2048 x 2048 |  |
| 50 | Cut-out: sticks | 1:1 | 2048 x 2048 |  |

# Prompts

## The Saal, the big live room

### 1. Wide shot of the Saal at dusk, warm lamps, instruments waiting

File name: `1-wide-shot-of-the-saal-at-dusk-warm-lamps-instruments-waiting.jpg`. Used on: Home, Services, Rooms, Rental, Stories, Tales, About, and 36 more pages. Generate at 16:9 (5760 x 3240 px).

It is cropped several ways: the narrowest crop keeps the middle 26% of the width. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost. Largest display is about 1613 px wide.

```text
SUBJECT: The Saal, the large live room of the studio: 96 square metres of worn oak floorboards, raw red-brick walls, two rows of black cast-iron columns and a timber-beamed ceiling 6.4 metres up. Instruments wait for a session: an upright piano against the left wall, a drum kit on a faded rug, three guitar stands, a double bass lying on its side, microphone stands with cables trailing across the floor, a few mismatched wooden chairs.

COMPOSITION: Camera at chest height in the back right corner, 24mm lens, looking diagonally across the room so the columns recede unevenly to the left; the instruments are grouped loosely left of centre, the right third is mostly floor and wall. This is a full-screen background behind a very large headline, so keep the whole frame calm with no single bright object in the central band. It is cropped several ways: the narrowest crop keeps the middle 26% of the width. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost.

LIGHT AND COLOUR: Dusk. Deep blue light in the tall arched windows on the far wall, four warm tungsten floor lamps and one desk lamp making uneven pools of amber on the floor, the corners falling into soft shadow. Overall tone runs from about #B28C63 in the upper part of the frame to about #4A3524 in the lower part, so it matches the tinted placeholder it replaces.

STYLE: A real documentary photograph, as taken by a working editorial photographer on a full-frame camera with a prime lens, using only the light that is there. The place is Elbtonwerk, a working recording studio inside a nineteenth-century red-brick warehouse in Hamburg's Speicherstadt harbour district. Colour is warm and slightly muted: oak browns, brick reds, brass, mustard and cream against cool harbour greys and blues, with a true-to-life white balance, gentle contrast and open shadows that still hold detail. Texture is fine natural grain, real optical depth of field with a soft falloff, and honest surfaces: dust on gear, scuffed floorboards, fingerprints on metal, frayed cable ends, slightly uneven light.

REALISM: It must pass as an unretouched photograph with no sign of AI generation. Nothing staged, tidy or showroom-clean. No plastic, waxy or airbrushed surfaces, no glowing edges, no over-sharpening, no HDR, no teal-and-orange grade, no CGI or 3D-render look. Instruments and equipment are physically correct: right numbers of strings, keys, tuners, knobs and fingers, straight strings, cables that start and end somewhere, no melted or fused parts.

COMPOSITION RULE: Asymmetric and off-axis. Never a centred subject, mirrored halves, matching pairs, tidy rows or a straight-on one-point view. Include small real-life imperfections such as a crooked object, an uneven gap or a cable left on the floor.

PEOPLE: No people anywhere in the frame.

EDGE TO EDGE: The photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, caption, watermark, logo or signature, and it is not a photo of a printed or framed picture.

OUTPUT: aspect ratio 16:9, 5760 x 3240 pixels or the largest size available, highest quality setting, photorealistic, sharp where focused, no upscaling artefacts.

AVOID: any readable text, letters, numbers, brand names, logos or signage (objects that would carry text are blank, worn off or turned away); faces looking at the camera, visible faces, blurred-out faces, portraits or headshots; symmetry, centred subjects, mirrored halves, catalogue-perfect arrangement; white or coloured borders and frames; watermarks; oversaturation, HDR, heavy vignette, lens flare added for effect, fake bokeh shapes, tilted horizon unless stated, duplicated objects, extra fingers, warped or impossible instruments, smooth plastic skin or surfaces, illustration, painting or 3D render look.
```

### 2. Iron column in the Saal

File name: `2-iron-column-in-the-saal.jpg`. Used on: Marquee pills, Home, Rooms, Tales, About, Room page "saal", Tale page "jutesaecke", and 29 more pages. Generate at 3:2 (6000 x 4000 px).

It is cropped several ways: the narrowest crop keeps the middle 53% of the width; the widest crop keeps the middle 79% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost. Largest display is about 1325 px wide.

```text
SUBJECT: One fluted black cast-iron column in the Saal rising from worn oak floorboards, chipped paint at its base, a strip of old gaffer tape still on it at hand height; behind it, soft, a brick wall with acoustic panels sewn from old jute coffee sacks, two more panels leaning on the floor, a chair and a coiled cable. This photo is also shown as a tiny pill-shaped crop (about 2:1, the middle band of the frame) inside the scrolling word bands that read Aufnahme, Klangdesign, Feinschliff, Verleih, so the subject must be bold, simple and readable at thumbnail size, sitting in the middle horizontal band.

COMPOSITION: From knee height at 35mm, the column standing in the left third and leaning very slightly in perspective, floorboards running diagonally to the lower right; the board gaps and scuffs are uneven. It is cropped several ways: the narrowest crop keeps the middle 53% of the width; the widest crop keeps the middle 79% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost.

LIGHT AND COLOUR: Low side light from tall windows on the right, a long soft shadow of the column falling across the boards. Overall tone runs from about #B28C63 in the upper part of the frame to about #4A3524 in the lower part, so it matches the tinted placeholder it replaces.

STYLE: A real documentary photograph, as taken by a working editorial photographer on a full-frame camera with a prime lens, using only the light that is there. The place is Elbtonwerk, a working recording studio inside a nineteenth-century red-brick warehouse in Hamburg's Speicherstadt harbour district. Colour is warm and slightly muted: oak browns, brick reds, brass, mustard and cream against cool harbour greys and blues, with a true-to-life white balance, gentle contrast and open shadows that still hold detail. Texture is fine natural grain, real optical depth of field with a soft falloff, and honest surfaces: dust on gear, scuffed floorboards, fingerprints on metal, frayed cable ends, slightly uneven light.

REALISM: It must pass as an unretouched photograph with no sign of AI generation. Nothing staged, tidy or showroom-clean. No plastic, waxy or airbrushed surfaces, no glowing edges, no over-sharpening, no HDR, no teal-and-orange grade, no CGI or 3D-render look. Instruments and equipment are physically correct: right numbers of strings, keys, tuners, knobs and fingers, straight strings, cables that start and end somewhere, no melted or fused parts.

COMPOSITION RULE: Asymmetric and off-axis. Never a centred subject, mirrored halves, matching pairs, tidy rows or a straight-on one-point view. Include small real-life imperfections such as a crooked object, an uneven gap or a cable left on the floor.

PEOPLE: No people anywhere in the frame.

EDGE TO EDGE: The photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, caption, watermark, logo or signature, and it is not a photo of a printed or framed picture.

OUTPUT: aspect ratio 3:2, 6000 x 4000 pixels or the largest size available, highest quality setting, photorealistic, sharp where focused, no upscaling artefacts.

AVOID: any readable text, letters, numbers, brand names, logos or signage (objects that would carry text are blank, worn off or turned away); faces looking at the camera, visible faces, blurred-out faces, portraits or headshots; symmetry, centred subjects, mirrored halves, catalogue-perfect arrangement; white or coloured borders and frames; watermarks; oversaturation, HDR, heavy vignette, lens flare added for effect, fake bokeh shapes, tilted horizon unless stated, duplicated objects, extra fingers, warped or impossible instruments, smooth plastic skin or surfaces, illustration, painting or 3D render look.
```

### 3. Band tracking live in the Saal, wide, from the back

File name: `3-band-tracking-live-in-the-saal-wide-from-the-back.jpg`. Used on: Home, Services, Rooms, Rental, Stories, Tales, About, and 36 more pages. Generate at 16:9 (5760 x 3240 px).

It is cropped several ways: the narrowest crop keeps the middle 36% of the width. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost. Largest display is about 1325 px wide.

```text
SUBJECT: A five-piece band recording live in the Saal: drummer at the back, bassist, two guitarists and a keyboard player in a rough half circle among microphone stands and floor monitors, cables everywhere, jackets thrown over a chair.

COMPOSITION: From the back of the room at 28mm, slightly raised, looking over a foreground amp; the group sits left of centre and unevenly spaced. This photo grows from a small tile to the full screen, so keep the important action in the middle half. It is cropped several ways: the narrowest crop keeps the middle 36% of the width. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost.

LIGHT AND COLOUR: Mixed light: warm floor lamps among the band, cool window light from the right. Overall tone runs from about #A15E4A in the upper part of the frame to about #3B2622 in the lower part, so it matches the tinted placeholder it replaces.

STYLE: A real documentary photograph, as taken by a working editorial photographer on a full-frame camera with a prime lens, using only the light that is there. The place is Elbtonwerk, a working recording studio inside a nineteenth-century red-brick warehouse in Hamburg's Speicherstadt harbour district. Colour is warm and slightly muted: oak browns, brick reds, brass, mustard and cream against cool harbour greys and blues, with a true-to-life white balance, gentle contrast and open shadows that still hold detail. Texture is fine natural grain, real optical depth of field with a soft falloff, and honest surfaces: dust on gear, scuffed floorboards, fingerprints on metal, frayed cable ends, slightly uneven light.

REALISM: It must pass as an unretouched photograph with no sign of AI generation. Nothing staged, tidy or showroom-clean. No plastic, waxy or airbrushed surfaces, no glowing edges, no over-sharpening, no HDR, no teal-and-orange grade, no CGI or 3D-render look. Instruments and equipment are physically correct: right numbers of strings, keys, tuners, knobs and fingers, straight strings, cables that start and end somewhere, no melted or fused parts.

COMPOSITION RULE: Asymmetric and off-axis. Never a centred subject, mirrored halves, matching pairs, tidy rows or a straight-on one-point view. Include small real-life imperfections such as a crooked object, an uneven gap or a cable left on the floor.

PEOPLE: Five people, all seen from behind or bent over their instruments; no faces visible. Natural, unposed, mid-action; nobody looks at the camera.

EDGE TO EDGE: The photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, caption, watermark, logo or signature, and it is not a photo of a printed or framed picture.

OUTPUT: aspect ratio 16:9, 5760 x 3240 pixels or the largest size available, highest quality setting, photorealistic, sharp where focused, no upscaling artefacts.

AVOID: any readable text, letters, numbers, brand names, logos or signage (objects that would carry text are blank, worn off or turned away); faces looking at the camera, visible faces, blurred-out faces, portraits or headshots; symmetry, centred subjects, mirrored halves, catalogue-perfect arrangement; white or coloured borders and frames; watermarks; oversaturation, HDR, heavy vignette, lens flare added for effect, fake bokeh shapes, tilted horizon unless stated, duplicated objects, extra fingers, warped or impossible instruments, smooth plastic skin or surfaces, illustration, painting or 3D render look.
```

### 4. Folk band in a circle in the Saal, seen from above

File name: `4-folk-band-in-a-circle-in-the-saal-seen-from-above.jpg`. Used on: Home, Stories, Service page "aufnahme", Story page "fischmarkt-sessions". Generate at 4:5 (4000 x 5000 px).

It is cropped several ways: the narrowest crop keeps the middle 58% of the width; the widest crop keeps the middle 53% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost. Largest display is about 561 px wide.

```text
SUBJECT: Six folk musicians sitting in a loose circle on mismatched chairs in the Saal with fiddle, accordion, mandolin, guitar, double bass and bodhran, one ribbon microphone on a stand in the middle, instrument cases open on the oak floor.

COMPOSITION: From a gallery above at 28mm, looking down at an angle rather than straight down; the circle sits left of centre and is uneven, one chair empty and pulled out. It is cropped several ways: the narrowest crop keeps the middle 58% of the width; the widest crop keeps the middle 53% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost.

LIGHT AND COLOUR: Morning window light from one side, long shadows of chairs across the boards. Overall tone runs from about #7F8C95 in the upper part of the frame to about #2C3338 in the lower part, so it matches the tinted placeholder it replaces.

STYLE: A real documentary photograph, as taken by a working editorial photographer on a full-frame camera with a prime lens, using only the light that is there. The place is Elbtonwerk, a working recording studio inside a nineteenth-century red-brick warehouse in Hamburg's Speicherstadt harbour district. Colour is warm and slightly muted: oak browns, brick reds, brass, mustard and cream against cool harbour greys and blues, with a true-to-life white balance, gentle contrast and open shadows that still hold detail. Texture is fine natural grain, real optical depth of field with a soft falloff, and honest surfaces: dust on gear, scuffed floorboards, fingerprints on metal, frayed cable ends, slightly uneven light.

REALISM: It must pass as an unretouched photograph with no sign of AI generation. Nothing staged, tidy or showroom-clean. No plastic, waxy or airbrushed surfaces, no glowing edges, no over-sharpening, no HDR, no teal-and-orange grade, no CGI or 3D-render look. Instruments and equipment are physically correct: right numbers of strings, keys, tuners, knobs and fingers, straight strings, cables that start and end somewhere, no melted or fused parts.

COMPOSITION RULE: Asymmetric and off-axis. Never a centred subject, mirrored halves, matching pairs, tidy rows or a straight-on one-point view. Include small real-life imperfections such as a crooked object, an uneven gap or a cable left on the floor.

PEOPLE: Six people seen from above and behind: tops of heads, shoulders and hands only; no faces visible. Natural, unposed, mid-action; nobody looks at the camera.

EDGE TO EDGE: The photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, caption, watermark, logo or signature, and it is not a photo of a printed or framed picture.

OUTPUT: aspect ratio 4:5, 4000 x 5000 pixels or the largest size available, highest quality setting, photorealistic, sharp where focused, no upscaling artefacts.

AVOID: any readable text, letters, numbers, brand names, logos or signage (objects that would carry text are blank, worn off or turned away); faces looking at the camera, visible faces, blurred-out faces, portraits or headshots; symmetry, centred subjects, mirrored halves, catalogue-perfect arrangement; white or coloured borders and frames; watermarks; oversaturation, HDR, heavy vignette, lens flare added for effect, fake bokeh shapes, tilted horizon unless stated, duplicated objects, extra fingers, warped or impossible instruments, smooth plastic skin or surfaces, illustration, painting or 3D render look.
```

### 5. Guitarist on a stool in the Saal, head down

File name: `5-guitarist-on-a-stool-in-the-saal-head-down.jpg`. Used on: Home. Generate at 4:5 (4000 x 5000 px).

It is cropped several ways: the widest crop keeps the middle 96% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost. Largest display is about 247 px wide.

```text
SUBJECT: A guitarist sitting on a wooden bar stool in the Saal, bent over an old sunburst acoustic guitar, tuning it by ear. Faded denim jacket, dark trousers, scuffed boots hooked on the stool rung; a cable and a capo on the oak floor beside the stool; brick wall and one iron column soft behind.

COMPOSITION: Shot from the side and slightly behind at about 50mm, the figure placed a little right of centre and turned away to the left, the stool leaning out of true, a coiled cable breaking the empty floor on the left. It is cropped several ways: the widest crop keeps the middle 96% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost.

LIGHT AND COLOUR: Late afternoon window light from the left raking across the shoulders and the guitar top, the far side of the figure in shadow. Overall tone runs from about #CDBFA9 in the upper part of the frame to about #6E6152 in the lower part, so it matches the tinted placeholder it replaces.

STYLE: A real documentary photograph, as taken by a working editorial photographer on a full-frame camera with a prime lens, using only the light that is there. The place is Elbtonwerk, a working recording studio inside a nineteenth-century red-brick warehouse in Hamburg's Speicherstadt harbour district. Colour is warm and slightly muted: oak browns, brick reds, brass, mustard and cream against cool harbour greys and blues, with a true-to-life white balance, gentle contrast and open shadows that still hold detail. Texture is fine natural grain, real optical depth of field with a soft falloff, and honest surfaces: dust on gear, scuffed floorboards, fingerprints on metal, frayed cable ends, slightly uneven light.

REALISM: It must pass as an unretouched photograph with no sign of AI generation. Nothing staged, tidy or showroom-clean. No plastic, waxy or airbrushed surfaces, no glowing edges, no over-sharpening, no HDR, no teal-and-orange grade, no CGI or 3D-render look. Instruments and equipment are physically correct: right numbers of strings, keys, tuners, knobs and fingers, straight strings, cables that start and end somewhere, no melted or fused parts.

COMPOSITION RULE: Asymmetric and off-axis. Never a centred subject, mirrored halves, matching pairs, tidy rows or a straight-on one-point view. Include small real-life imperfections such as a crooked object, an uneven gap or a cable left on the floor.

PEOPLE: One person. Head bowed and turned away so only hair, ear and jawline edge show; no visible face. Natural, unposed, mid-action; nobody looks at the camera.

EDGE TO EDGE: The photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, caption, watermark, logo or signature, and it is not a photo of a printed or framed picture.

OUTPUT: aspect ratio 4:5, 4000 x 5000 pixels or the largest size available, highest quality setting, photorealistic, sharp where focused, no upscaling artefacts.

AVOID: any readable text, letters, numbers, brand names, logos or signage (objects that would carry text are blank, worn off or turned away); faces looking at the camera, visible faces, blurred-out faces, portraits or headshots; symmetry, centred subjects, mirrored halves, catalogue-perfect arrangement; white or coloured borders and frames; watermarks; oversaturation, HDR, heavy vignette, lens flare added for effect, fake bokeh shapes, tilted horizon unless stated, duplicated objects, extra fingers, warped or impossible instruments, smooth plastic skin or surfaces, illustration, painting or 3D render look.
```

### 6. Engineer moving a microphone stand in the Saal

File name: `6-engineer-moving-a-microphone-stand-in-the-saal.jpg`. Used on: Home, Services, Rooms, Rental, Stories, Tales, About, and 36 more pages. Generate at 1:1 (4096 x 4096 px).

It is cropped several ways: the narrowest crop keeps the middle 75% of the width; the widest crop keeps the middle 84% of the height; a tiny round avatar is cut from the centre. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost. Largest display is about 471 px wide.

```text
SUBJECT: A sound engineer carrying a tall microphone stand with a ribbon microphone across the Saal, cable looped over one shoulder, chairs and music stands set out for a string session.

COMPOSITION: At 35mm from behind and to the left, figure right of centre mid-stride, columns stepping away unevenly. It is cropped several ways: the narrowest crop keeps the middle 75% of the width; the widest crop keeps the middle 84% of the height; a tiny round avatar is cut from the centre. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost.

LIGHT AND COLOUR: Morning window light from the right. Overall tone runs from about #B28C63 in the upper part of the frame to about #4A3524 in the lower part, so it matches the tinted placeholder it replaces.

STYLE: A real documentary photograph, as taken by a working editorial photographer on a full-frame camera with a prime lens, using only the light that is there. The place is Elbtonwerk, a working recording studio inside a nineteenth-century red-brick warehouse in Hamburg's Speicherstadt harbour district. Colour is warm and slightly muted: oak browns, brick reds, brass, mustard and cream against cool harbour greys and blues, with a true-to-life white balance, gentle contrast and open shadows that still hold detail. Texture is fine natural grain, real optical depth of field with a soft falloff, and honest surfaces: dust on gear, scuffed floorboards, fingerprints on metal, frayed cable ends, slightly uneven light.

REALISM: It must pass as an unretouched photograph with no sign of AI generation. Nothing staged, tidy or showroom-clean. No plastic, waxy or airbrushed surfaces, no glowing edges, no over-sharpening, no HDR, no teal-and-orange grade, no CGI or 3D-render look. Instruments and equipment are physically correct: right numbers of strings, keys, tuners, knobs and fingers, straight strings, cables that start and end somewhere, no melted or fused parts.

COMPOSITION RULE: Asymmetric and off-axis. Never a centred subject, mirrored halves, matching pairs, tidy rows or a straight-on one-point view. Include small real-life imperfections such as a crooked object, an uneven gap or a cable left on the floor.

PEOPLE: One person, seen from behind; no face visible. Natural, unposed, mid-action; nobody looks at the camera.

EDGE TO EDGE: The photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, caption, watermark, logo or signature, and it is not a photo of a printed or framed picture.

OUTPUT: aspect ratio 1:1, 4096 x 4096 pixels or the largest size available, highest quality setting, photorealistic, sharp where focused, no upscaling artefacts.

AVOID: any readable text, letters, numbers, brand names, logos or signage (objects that would carry text are blank, worn off or turned away); faces looking at the camera, visible faces, blurred-out faces, portraits or headshots; symmetry, centred subjects, mirrored halves, catalogue-perfect arrangement; white or coloured borders and frames; watermarks; oversaturation, HDR, heavy vignette, lens flare added for effect, fake bokeh shapes, tilted horizon unless stated, duplicated objects, extra fingers, warped or impossible instruments, smooth plastic skin or surfaces, illustration, painting or 3D render look.
```


## The Kammer, the vocal booth, and its microphones

### 7. Microphone in the Kammer under a warm lamp

File name: `7-microphone-in-the-kammer-under-a-warm-lamp.jpg`. Used on: Marquee pills, Home, Stories, Service page "feinschliff", Service page "musikwerkstatt", Room page "kammer", Story page "hafenfunk", and 27 more pages. Generate at 1:1 (4096 x 4096 px).

It is cropped several ways: the narrowest crop keeps the middle 75% of the width; the widest crop keeps the middle 52% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost. Largest display is about 763 px wide.

```text
SUBJECT: A large valve condenser microphone in a shock mount with a round pop shield, on a boom stand in the small vocal booth, walnut slat walls behind and a lyric stand with blank paper at the edge. This photo is also shown as a tiny pill-shaped crop (about 2:1, the middle band of the frame) inside the scrolling word bands that read Aufnahme, Klangdesign, Feinschliff, Verleih, so the subject must be bold, simple and readable at thumbnail size, sitting in the middle horizontal band.

COMPOSITION: At 85mm from slightly below, the microphone left of centre in the middle band and turned three-quarters away, the stand arm crossing the frame diagonally. It is cropped several ways: the narrowest crop keeps the middle 75% of the width; the widest crop keeps the middle 52% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost.

LIGHT AND COLOUR: One warm shaded lamp from the upper right, the walnut slats glowing unevenly, the far corner dark. Overall tone runs from about #7D5A63 in the upper part of the frame to about #2A1C21 in the lower part, so it matches the tinted placeholder it replaces.

STYLE: A real documentary photograph, as taken by a working editorial photographer on a full-frame camera with a prime lens, using only the light that is there. The place is Elbtonwerk, a working recording studio inside a nineteenth-century red-brick warehouse in Hamburg's Speicherstadt harbour district. Colour is warm and slightly muted: oak browns, brick reds, brass, mustard and cream against cool harbour greys and blues, with a true-to-life white balance, gentle contrast and open shadows that still hold detail. Texture is fine natural grain, real optical depth of field with a soft falloff, and honest surfaces: dust on gear, scuffed floorboards, fingerprints on metal, frayed cable ends, slightly uneven light.

REALISM: It must pass as an unretouched photograph with no sign of AI generation. Nothing staged, tidy or showroom-clean. No plastic, waxy or airbrushed surfaces, no glowing edges, no over-sharpening, no HDR, no teal-and-orange grade, no CGI or 3D-render look. Instruments and equipment are physically correct: right numbers of strings, keys, tuners, knobs and fingers, straight strings, cables that start and end somewhere, no melted or fused parts.

COMPOSITION RULE: Asymmetric and off-axis. Never a centred subject, mirrored halves, matching pairs, tidy rows or a straight-on one-point view. Include small real-life imperfections such as a crooked object, an uneven gap or a cable left on the floor.

PEOPLE: No people anywhere in the frame.

EDGE TO EDGE: The photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, caption, watermark, logo or signature, and it is not a photo of a printed or framed picture.

OUTPUT: aspect ratio 1:1, 4096 x 4096 pixels or the largest size available, highest quality setting, photorealistic, sharp where focused, no upscaling artefacts.

AVOID: any readable text, letters, numbers, brand names, logos or signage (objects that would carry text are blank, worn off or turned away); faces looking at the camera, visible faces, blurred-out faces, portraits or headshots; symmetry, centred subjects, mirrored halves, catalogue-perfect arrangement; white or coloured borders and frames; watermarks; oversaturation, HDR, heavy vignette, lens flare added for effect, fake bokeh shapes, tilted horizon unless stated, duplicated objects, extra fingers, warped or impossible instruments, smooth plastic skin or surfaces, illustration, painting or 3D render look.
```

### 8. Singer in the Kammer, back to camera, warm lamps

File name: `8-singer-in-the-kammer-back-to-camera-warm-lamps.jpg`. Used on: Home, Rooms, Room page "kammer". Generate at 4:5 (4000 x 5000 px).

It is cropped several ways: the narrowest crop keeps the middle 94% of the width; the widest crop keeps the middle 80% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost. Largest display is about 539 px wide.

```text
SUBJECT: A singer standing at a valve microphone in the small walnut-slatted vocal booth, headphones on, one hand on an earcup, lyric sheets on a stand, a glass of water on a stool.

COMPOSITION: From behind and to the left at 50mm, the singer right of centre, the microphone and pop shield just visible past the shoulder, the slat wall running at an angle. It is cropped several ways: the narrowest crop keeps the middle 94% of the width; the widest crop keeps the middle 80% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost.

LIGHT AND COLOUR: Two warm shaded lamps, soft amber light on hair and shoulders, deep shadow in the corners. Overall tone runs from about #7D5A63 in the upper part of the frame to about #2A1C21 in the lower part, so it matches the tinted placeholder it replaces.

STYLE: A real documentary photograph, as taken by a working editorial photographer on a full-frame camera with a prime lens, using only the light that is there. The place is Elbtonwerk, a working recording studio inside a nineteenth-century red-brick warehouse in Hamburg's Speicherstadt harbour district. Colour is warm and slightly muted: oak browns, brick reds, brass, mustard and cream against cool harbour greys and blues, with a true-to-life white balance, gentle contrast and open shadows that still hold detail. Texture is fine natural grain, real optical depth of field with a soft falloff, and honest surfaces: dust on gear, scuffed floorboards, fingerprints on metal, frayed cable ends, slightly uneven light.

REALISM: It must pass as an unretouched photograph with no sign of AI generation. Nothing staged, tidy or showroom-clean. No plastic, waxy or airbrushed surfaces, no glowing edges, no over-sharpening, no HDR, no teal-and-orange grade, no CGI or 3D-render look. Instruments and equipment are physically correct: right numbers of strings, keys, tuners, knobs and fingers, straight strings, cables that start and end somewhere, no melted or fused parts.

COMPOSITION RULE: Asymmetric and off-axis. Never a centred subject, mirrored halves, matching pairs, tidy rows or a straight-on one-point view. Include small real-life imperfections such as a crooked object, an uneven gap or a cable left on the floor.

PEOPLE: One person, seen from behind; no face visible. Natural, unposed, mid-action; nobody looks at the camera.

EDGE TO EDGE: The photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, caption, watermark, logo or signature, and it is not a photo of a printed or framed picture.

OUTPUT: aspect ratio 4:5, 4000 x 5000 pixels or the largest size available, highest quality setting, photorealistic, sharp where focused, no upscaling artefacts.

AVOID: any readable text, letters, numbers, brand names, logos or signage (objects that would carry text are blank, worn off or turned away); faces looking at the camera, visible faces, blurred-out faces, portraits or headshots; symmetry, centred subjects, mirrored halves, catalogue-perfect arrangement; white or coloured borders and frames; watermarks; oversaturation, HDR, heavy vignette, lens flare added for effect, fake bokeh shapes, tilted horizon unless stated, duplicated objects, extra fingers, warped or impossible instruments, smooth plastic skin or surfaces, illustration, painting or 3D render look.
```

### 9. Two ribbon microphones on a stereo bar

File name: `9-two-ribbon-microphones-on-a-stereo-bar.jpg`. Used on: Home, Rental, Stories, Service page "aufnahme", Rental item page "baendchen", Rental item page "roehre". Generate at 1:1 (4096 x 4096 px).

It is cropped several ways: the narrowest crop keeps the middle 83% of the width; the widest crop keeps the middle 67% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost. Largest display is about 763 px wide.

```text
SUBJECT: A matched pair of 1960s ribbon microphones on a stereo bar on one stand, angled apart, with shock mounts and cloth cables.

COMPOSITION: At 85mm from below and to the left so one microphone is nearer and larger and the other partly behind it; the pair sits right of centre. It is cropped several ways: the narrowest crop keeps the middle 83% of the width; the widest crop keeps the middle 67% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost.

LIGHT AND COLOUR: Soft window light from the left, dark brick behind. Overall tone runs from about #A0A7AC in the upper part of the frame to about #454A4F in the lower part, so it matches the tinted placeholder it replaces.

STYLE: A real documentary photograph, as taken by a working editorial photographer on a full-frame camera with a prime lens, using only the light that is there. The place is Elbtonwerk, a working recording studio inside a nineteenth-century red-brick warehouse in Hamburg's Speicherstadt harbour district. Colour is warm and slightly muted: oak browns, brick reds, brass, mustard and cream against cool harbour greys and blues, with a true-to-life white balance, gentle contrast and open shadows that still hold detail. Texture is fine natural grain, real optical depth of field with a soft falloff, and honest surfaces: dust on gear, scuffed floorboards, fingerprints on metal, frayed cable ends, slightly uneven light.

REALISM: It must pass as an unretouched photograph with no sign of AI generation. Nothing staged, tidy or showroom-clean. No plastic, waxy or airbrushed surfaces, no glowing edges, no over-sharpening, no HDR, no teal-and-orange grade, no CGI or 3D-render look. Instruments and equipment are physically correct: right numbers of strings, keys, tuners, knobs and fingers, straight strings, cables that start and end somewhere, no melted or fused parts.

COMPOSITION RULE: Asymmetric and off-axis. Never a centred subject, mirrored halves, matching pairs, tidy rows or a straight-on one-point view. Include small real-life imperfections such as a crooked object, an uneven gap or a cable left on the floor.

PEOPLE: No people anywhere in the frame.

EDGE TO EDGE: The photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, caption, watermark, logo or signature, and it is not a photo of a printed or framed picture.

OUTPUT: aspect ratio 1:1, 4096 x 4096 pixels or the largest size available, highest quality setting, photorealistic, sharp where focused, no upscaling artefacts.

AVOID: any readable text, letters, numbers, brand names, logos or signage (objects that would carry text are blank, worn off or turned away); faces looking at the camera, visible faces, blurred-out faces, portraits or headshots; symmetry, centred subjects, mirrored halves, catalogue-perfect arrangement; white or coloured borders and frames; watermarks; oversaturation, HDR, heavy vignette, lens flare added for effect, fake bokeh shapes, tilted horizon unless stated, duplicated objects, extra fingers, warped or impossible instruments, smooth plastic skin or surfaces, illustration, painting or 3D render look.
```

### 10. Valve condenser mic in a wooden box

File name: `10-valve-condenser-mic-in-a-wooden-box.jpg`. Used on: Rental, Rental item page "baendchen", Rental item page "roehre". Generate at 1:1 (4096 x 4096 px).

It is cropped several ways: the narrowest crop keeps the middle 69% of the width; the widest crop keeps the middle 76% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost. Largest display is about 316 px wide.

```text
SUBJECT: A 1959 valve condenser microphone lying in its felt-lined wooden case with brass catches, its power supply and a coiled cable beside the case on a workbench.

COMPOSITION: From above at an angle at 50mm, the case turned diagonally, lid open towards the upper left, the microphone left of centre. It is cropped several ways: the narrowest crop keeps the middle 69% of the width; the widest crop keeps the middle 76% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost.

LIGHT AND COLOUR: Warm bench lamp from the right, soft shadow inside the lid. Overall tone runs from about #A0A7AC in the upper part of the frame to about #454A4F in the lower part, so it matches the tinted placeholder it replaces.

STYLE: A real documentary photograph, as taken by a working editorial photographer on a full-frame camera with a prime lens, using only the light that is there. The place is Elbtonwerk, a working recording studio inside a nineteenth-century red-brick warehouse in Hamburg's Speicherstadt harbour district. Colour is warm and slightly muted: oak browns, brick reds, brass, mustard and cream against cool harbour greys and blues, with a true-to-life white balance, gentle contrast and open shadows that still hold detail. Texture is fine natural grain, real optical depth of field with a soft falloff, and honest surfaces: dust on gear, scuffed floorboards, fingerprints on metal, frayed cable ends, slightly uneven light.

REALISM: It must pass as an unretouched photograph with no sign of AI generation. Nothing staged, tidy or showroom-clean. No plastic, waxy or airbrushed surfaces, no glowing edges, no over-sharpening, no HDR, no teal-and-orange grade, no CGI or 3D-render look. Instruments and equipment are physically correct: right numbers of strings, keys, tuners, knobs and fingers, straight strings, cables that start and end somewhere, no melted or fused parts.

COMPOSITION RULE: Asymmetric and off-axis. Never a centred subject, mirrored halves, matching pairs, tidy rows or a straight-on one-point view. Include small real-life imperfections such as a crooked object, an uneven gap or a cable left on the floor.

PEOPLE: No people anywhere in the frame.

EDGE TO EDGE: The photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, caption, watermark, logo or signature, and it is not a photo of a printed or framed picture.

OUTPUT: aspect ratio 1:1, 4096 x 4096 pixels or the largest size available, highest quality setting, photorealistic, sharp where focused, no upscaling artefacts.

AVOID: any readable text, letters, numbers, brand names, logos or signage (objects that would carry text are blank, worn off or turned away); faces looking at the camera, visible faces, blurred-out faces, portraits or headshots; symmetry, centred subjects, mirrored halves, catalogue-perfect arrangement; white or coloured borders and frames; watermarks; oversaturation, HDR, heavy vignette, lens flare added for effect, fake bokeh shapes, tilted horizon unless stated, duplicated objects, extra fingers, warped or impossible instruments, smooth plastic skin or surfaces, illustration, painting or 3D render look.
```


## The Brücke, the control room

### 11. Console at dusk with canal light on the faders

File name: `11-console-at-dusk-with-canal-light-on-the-faders.jpg`. Used on: Home, Services, Rooms, Rental, Stories, Tales, About, and 36 more pages. Generate at 1:1 (4096 x 4096 px).

It is cropped several ways: the narrowest crop keeps the middle 70% of the width; the widest crop keeps the middle 67% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost. Largest display is about 763 px wide.

```text
SUBJECT: The control room's large analogue mixing console: long rows of worn faders and coloured knob caps, strips of masking tape with pencil marks too small to read, a tape machine sunk into the side, the canal visible through a wide window behind.

COMPOSITION: From the left end of the desk at 35mm, low over the faders so the console runs diagonally into the frame; the window sits upper right, the engineer's empty chair pushed back at an angle. It is cropped several ways: the narrowest crop keeps the middle 70% of the width; the widest crop keeps the middle 67% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost.

LIGHT AND COLOUR: Dusk light off the canal washing cool blue over the faders, small warm meter lamps glowing, the room otherwise dim. Overall tone runs from about #454A5A in the upper part of the frame to about #16171C in the lower part, so it matches the tinted placeholder it replaces.

STYLE: A real documentary photograph, as taken by a working editorial photographer on a full-frame camera with a prime lens, using only the light that is there. The place is Elbtonwerk, a working recording studio inside a nineteenth-century red-brick warehouse in Hamburg's Speicherstadt harbour district. Colour is warm and slightly muted: oak browns, brick reds, brass, mustard and cream against cool harbour greys and blues, with a true-to-life white balance, gentle contrast and open shadows that still hold detail. Texture is fine natural grain, real optical depth of field with a soft falloff, and honest surfaces: dust on gear, scuffed floorboards, fingerprints on metal, frayed cable ends, slightly uneven light.

REALISM: It must pass as an unretouched photograph with no sign of AI generation. Nothing staged, tidy or showroom-clean. No plastic, waxy or airbrushed surfaces, no glowing edges, no over-sharpening, no HDR, no teal-and-orange grade, no CGI or 3D-render look. Instruments and equipment are physically correct: right numbers of strings, keys, tuners, knobs and fingers, straight strings, cables that start and end somewhere, no melted or fused parts.

COMPOSITION RULE: Asymmetric and off-axis. Never a centred subject, mirrored halves, matching pairs, tidy rows or a straight-on one-point view. Include small real-life imperfections such as a crooked object, an uneven gap or a cable left on the floor.

PEOPLE: No people anywhere in the frame.

EDGE TO EDGE: The photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, caption, watermark, logo or signature, and it is not a photo of a printed or framed picture.

OUTPUT: aspect ratio 1:1, 4096 x 4096 pixels or the largest size available, highest quality setting, photorealistic, sharp where focused, no upscaling artefacts.

AVOID: any readable text, letters, numbers, brand names, logos or signage (objects that would carry text are blank, worn off or turned away); faces looking at the camera, visible faces, blurred-out faces, portraits or headshots; symmetry, centred subjects, mirrored halves, catalogue-perfect arrangement; white or coloured borders and frames; watermarks; oversaturation, HDR, heavy vignette, lens flare added for effect, fake bokeh shapes, tilted horizon unless stated, duplicated objects, extra fingers, warped or impossible instruments, smooth plastic skin or surfaces, illustration, painting or 3D render look.
```

### 12. Tape reels on the Brücke desk

File name: `12-tape-reels-on-the-brucke-desk.jpg`. Used on: Marquee pills, Home, Services, Stories, Service page "feinschliff", Room page "bruecke", Contact, and 19 more pages. Generate at 3:2 (6000 x 4000 px).

It is cropped several ways: the narrowest crop keeps the middle 53% of the width; the widest crop keeps the middle 79% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost. Largest display is about 763 px wide.

```text
SUBJECT: Two 10.5-inch metal tape reels on a quarter-inch tape machine sunk into the side of a mixing desk in the control room, tape threaded across the heads, a grease pencil and a roll of splicing tape beside it. This photo is also shown as a tiny pill-shaped crop (about 2:1, the middle band of the frame) inside the scrolling word bands that read Aufnahme, Klangdesign, Feinschliff, Verleih, so the subject must be bold, simple and readable at thumbnail size, sitting in the middle horizontal band.

COMPOSITION: Close, from a low three-quarter angle at 50mm; the nearer reel is large and left of centre, the far reel smaller and partly cut by the frame edge, the desk edge running diagonally. It is cropped several ways: the narrowest crop keeps the middle 53% of the width; the widest crop keeps the middle 79% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost.

LIGHT AND COLOUR: Warm desk-lamp light from the right, cool window light on the left rim of the reels. Overall tone runs from about #CC9C55 in the upper part of the frame to about #4D3418 in the lower part, so it matches the tinted placeholder it replaces.

STYLE: A real documentary photograph, as taken by a working editorial photographer on a full-frame camera with a prime lens, using only the light that is there. The place is Elbtonwerk, a working recording studio inside a nineteenth-century red-brick warehouse in Hamburg's Speicherstadt harbour district. Colour is warm and slightly muted: oak browns, brick reds, brass, mustard and cream against cool harbour greys and blues, with a true-to-life white balance, gentle contrast and open shadows that still hold detail. Texture is fine natural grain, real optical depth of field with a soft falloff, and honest surfaces: dust on gear, scuffed floorboards, fingerprints on metal, frayed cable ends, slightly uneven light.

REALISM: It must pass as an unretouched photograph with no sign of AI generation. Nothing staged, tidy or showroom-clean. No plastic, waxy or airbrushed surfaces, no glowing edges, no over-sharpening, no HDR, no teal-and-orange grade, no CGI or 3D-render look. Instruments and equipment are physically correct: right numbers of strings, keys, tuners, knobs and fingers, straight strings, cables that start and end somewhere, no melted or fused parts.

COMPOSITION RULE: Asymmetric and off-axis. Never a centred subject, mirrored halves, matching pairs, tidy rows or a straight-on one-point view. Include small real-life imperfections such as a crooked object, an uneven gap or a cable left on the floor.

PEOPLE: No people anywhere in the frame.

EDGE TO EDGE: The photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, caption, watermark, logo or signature, and it is not a photo of a printed or framed picture.

OUTPUT: aspect ratio 3:2, 6000 x 4000 pixels or the largest size available, highest quality setting, photorealistic, sharp where focused, no upscaling artefacts.

AVOID: any readable text, letters, numbers, brand names, logos or signage (objects that would carry text are blank, worn off or turned away); faces looking at the camera, visible faces, blurred-out faces, portraits or headshots; symmetry, centred subjects, mirrored halves, catalogue-perfect arrangement; white or coloured borders and frames; watermarks; oversaturation, HDR, heavy vignette, lens flare added for effect, fake bokeh shapes, tilted horizon unless stated, duplicated objects, extra fingers, warped or impossible instruments, smooth plastic skin or surfaces, illustration, painting or 3D render look.
```

### 13. Tape echo unit with green panel and knobs

File name: `13-tape-echo-unit-with-green-panel-and-knobs.jpg`. Used on: Home, Rental, Stories, Rental item page "bandecho", Rental item page "modular". Generate at 1:1 (4096 x 4096 px).

It is cropped several ways: the narrowest crop keeps the middle 80% of the width; the widest crop keeps the middle 76% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost. Largest display is about 306 px wide.

```text
SUBJECT: A 1977 tape echo unit with a green hammertone panel, cream knobs, three playback heads under a clear lid and a loop of tape, on a wooden shelf.

COMPOSITION: At 50mm from above right, the unit set at an angle and left of centre, a cable trailing off the shelf. It is cropped several ways: the narrowest crop keeps the middle 80% of the width; the widest crop keeps the middle 76% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost.

LIGHT AND COLOUR: Warm lamp from the left, a soft sheen on the lid. Overall tone runs from about #68775F in the upper part of the frame to about #232A22 in the lower part, so it matches the tinted placeholder it replaces.

STYLE: A real documentary photograph, as taken by a working editorial photographer on a full-frame camera with a prime lens, using only the light that is there. The place is Elbtonwerk, a working recording studio inside a nineteenth-century red-brick warehouse in Hamburg's Speicherstadt harbour district. Colour is warm and slightly muted: oak browns, brick reds, brass, mustard and cream against cool harbour greys and blues, with a true-to-life white balance, gentle contrast and open shadows that still hold detail. Texture is fine natural grain, real optical depth of field with a soft falloff, and honest surfaces: dust on gear, scuffed floorboards, fingerprints on metal, frayed cable ends, slightly uneven light.

REALISM: It must pass as an unretouched photograph with no sign of AI generation. Nothing staged, tidy or showroom-clean. No plastic, waxy or airbrushed surfaces, no glowing edges, no over-sharpening, no HDR, no teal-and-orange grade, no CGI or 3D-render look. Instruments and equipment are physically correct: right numbers of strings, keys, tuners, knobs and fingers, straight strings, cables that start and end somewhere, no melted or fused parts.

COMPOSITION RULE: Asymmetric and off-axis. Never a centred subject, mirrored halves, matching pairs, tidy rows or a straight-on one-point view. Include small real-life imperfections such as a crooked object, an uneven gap or a cable left on the floor.

PEOPLE: No people anywhere in the frame.

EDGE TO EDGE: The photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, caption, watermark, logo or signature, and it is not a photo of a printed or framed picture.

OUTPUT: aspect ratio 1:1, 4096 x 4096 pixels or the largest size available, highest quality setting, photorealistic, sharp where focused, no upscaling artefacts.

AVOID: any readable text, letters, numbers, brand names, logos or signage (objects that would carry text are blank, worn off or turned away); faces looking at the camera, visible faces, blurred-out faces, portraits or headshots; symmetry, centred subjects, mirrored halves, catalogue-perfect arrangement; white or coloured borders and frames; watermarks; oversaturation, HDR, heavy vignette, lens flare added for effect, fake bokeh shapes, tilted horizon unless stated, duplicated objects, extra fingers, warped or impossible instruments, smooth plastic skin or surfaces, illustration, painting or 3D render look.
```


## The Keller, the brick vault

### 14. Brick vault with one bulb

File name: `14-brick-vault-with-one-bulb.jpg`. Used on: Marquee pills, Home, Rooms, Tales, About, Prices, Room page "keller", and 12 more pages. Generate at 3:2 (6000 x 4000 px).

It is cropped several ways: the narrowest crop keeps the middle 54% of the width; the widest crop keeps the middle 79% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost. Largest display is about 1325 px wide.

```text
SUBJECT: The barrel-vaulted brick ceiling of the basement drum room, old lime-washed brick with damp marks, one bare filament bulb hanging on a cloth cable, a cymbal edge just entering the bottom of the frame, a tide line of old damp low on the wall. This photo is also shown as a tiny pill-shaped crop (about 2:1, the middle band of the frame) inside the scrolling word bands that read Aufnahme, Klangdesign, Feinschliff, Verleih, so the subject must be bold, simple and readable at thumbnail size, sitting in the middle horizontal band.

COMPOSITION: Looking up along the vault at an angle at 28mm, the bulb hanging right of centre in the middle band, the vault lines converging off to the left rather than centrally. It is cropped several ways: the narrowest crop keeps the middle 54% of the width; the widest crop keeps the middle 79% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost.

LIGHT AND COLOUR: Only the bulb: a warm glow on the nearest bricks falling quickly into deep brown shadow. Overall tone runs from about #A15E4A in the upper part of the frame to about #3B2622 in the lower part, so it matches the tinted placeholder it replaces.

STYLE: A real documentary photograph, as taken by a working editorial photographer on a full-frame camera with a prime lens, using only the light that is there. The place is Elbtonwerk, a working recording studio inside a nineteenth-century red-brick warehouse in Hamburg's Speicherstadt harbour district. Colour is warm and slightly muted: oak browns, brick reds, brass, mustard and cream against cool harbour greys and blues, with a true-to-life white balance, gentle contrast and open shadows that still hold detail. Texture is fine natural grain, real optical depth of field with a soft falloff, and honest surfaces: dust on gear, scuffed floorboards, fingerprints on metal, frayed cable ends, slightly uneven light.

REALISM: It must pass as an unretouched photograph with no sign of AI generation. Nothing staged, tidy or showroom-clean. No plastic, waxy or airbrushed surfaces, no glowing edges, no over-sharpening, no HDR, no teal-and-orange grade, no CGI or 3D-render look. Instruments and equipment are physically correct: right numbers of strings, keys, tuners, knobs and fingers, straight strings, cables that start and end somewhere, no melted or fused parts.

COMPOSITION RULE: Asymmetric and off-axis. Never a centred subject, mirrored halves, matching pairs, tidy rows or a straight-on one-point view. Include small real-life imperfections such as a crooked object, an uneven gap or a cable left on the floor.

PEOPLE: No people anywhere in the frame.

EDGE TO EDGE: The photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, caption, watermark, logo or signature, and it is not a photo of a printed or framed picture.

OUTPUT: aspect ratio 3:2, 6000 x 4000 pixels or the largest size available, highest quality setting, photorealistic, sharp where focused, no upscaling artefacts.

AVOID: any readable text, letters, numbers, brand names, logos or signage (objects that would carry text are blank, worn off or turned away); faces looking at the camera, visible faces, blurred-out faces, portraits or headshots; symmetry, centred subjects, mirrored halves, catalogue-perfect arrangement; white or coloured borders and frames; watermarks; oversaturation, HDR, heavy vignette, lens flare added for effect, fake bokeh shapes, tilted horizon unless stated, duplicated objects, extra fingers, warped or impossible instruments, smooth plastic skin or surfaces, illustration, painting or 3D render look.
```

### 15. Drummer in the Keller under the brick vault, seen from behind

File name: `15-drummer-in-the-keller-under-the-brick-vault-seen-from-behind.jpg`. Used on: Home, Services, Service page "aufnahme". Generate at 1:1 (4096 x 4096 px).

It is cropped several ways: the narrowest crop keeps the middle 80% of the width; the widest crop keeps the middle 80% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost. Largest display is about 626 px wide.

```text
SUBJECT: A drummer playing a 1960s kit in the basement drum room under a low brick vault: sticks mid-stroke with slight motion blur, worn rug under the kit, two microphones on stands near the snare, oak pallets against the wall.

COMPOSITION: From behind and to the right at 35mm, slightly below shoulder height, the drummer left of centre, the ride cymbal cutting into the right of the frame, the vault curving overhead off-axis. It is cropped several ways: the narrowest crop keeps the middle 80% of the width; the widest crop keeps the middle 80% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost.

LIGHT AND COLOUR: A single warm work lamp from the front left rim-lighting the shoulders and cymbals, the back wall falling into shadow. Overall tone runs from about #B28C63 in the upper part of the frame to about #4A3524 in the lower part, so it matches the tinted placeholder it replaces.

STYLE: A real documentary photograph, as taken by a working editorial photographer on a full-frame camera with a prime lens, using only the light that is there. The place is Elbtonwerk, a working recording studio inside a nineteenth-century red-brick warehouse in Hamburg's Speicherstadt harbour district. Colour is warm and slightly muted: oak browns, brick reds, brass, mustard and cream against cool harbour greys and blues, with a true-to-life white balance, gentle contrast and open shadows that still hold detail. Texture is fine natural grain, real optical depth of field with a soft falloff, and honest surfaces: dust on gear, scuffed floorboards, fingerprints on metal, frayed cable ends, slightly uneven light.

REALISM: It must pass as an unretouched photograph with no sign of AI generation. Nothing staged, tidy or showroom-clean. No plastic, waxy or airbrushed surfaces, no glowing edges, no over-sharpening, no HDR, no teal-and-orange grade, no CGI or 3D-render look. Instruments and equipment are physically correct: right numbers of strings, keys, tuners, knobs and fingers, straight strings, cables that start and end somewhere, no melted or fused parts.

COMPOSITION RULE: Asymmetric and off-axis. Never a centred subject, mirrored halves, matching pairs, tidy rows or a straight-on one-point view. Include small real-life imperfections such as a crooked object, an uneven gap or a cable left on the floor.

PEOPLE: One person, seen from behind; no face visible. Natural, unposed, mid-action; nobody looks at the camera.

EDGE TO EDGE: The photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, caption, watermark, logo or signature, and it is not a photo of a printed or framed picture.

OUTPUT: aspect ratio 1:1, 4096 x 4096 pixels or the largest size available, highest quality setting, photorealistic, sharp where focused, no upscaling artefacts.

AVOID: any readable text, letters, numbers, brand names, logos or signage (objects that would carry text are blank, worn off or turned away); faces looking at the camera, visible faces, blurred-out faces, portraits or headshots; symmetry, centred subjects, mirrored halves, catalogue-perfect arrangement; white or coloured borders and frames; watermarks; oversaturation, HDR, heavy vignette, lens flare added for effect, fake bokeh shapes, tilted horizon unless stated, duplicated objects, extra fingers, warped or impossible instruments, smooth plastic skin or surfaces, illustration, painting or 3D render look.
```

### 16. Vintage drum kit with sparkle wrap, low angle

File name: `16-vintage-drum-kit-with-sparkle-wrap-low-angle.jpg`. Used on: Home, Rooms, Rental, Room page "keller", Rental item page "hafenklavier", Rental item page "orgel", Rental item page "kesselpauken", Rental item page "backstein-kit". Generate at 1:1 (4096 x 4096 px).

It is cropped several ways: the narrowest crop keeps the middle 76% of the width; the widest crop keeps the middle 76% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost. Largest display is about 651 px wide.

```text
SUBJECT: A 1968 four-piece drum kit in champagne sparkle wrap with aged, slightly yellowed lacquer, original badges turned away, dented hi-hats.

COMPOSITION: From floor level at 28mm off the front right corner, bass drum right of centre, stands at uneven angles. It is cropped several ways: the narrowest crop keeps the middle 76% of the width; the widest crop keeps the middle 76% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost.

LIGHT AND COLOUR: Warm side light from the left, the wrap sparkling in patches. Overall tone runs from about #A15E4A in the upper part of the frame to about #3B2622 in the lower part, so it matches the tinted placeholder it replaces.

STYLE: A real documentary photograph, as taken by a working editorial photographer on a full-frame camera with a prime lens, using only the light that is there. The place is Elbtonwerk, a working recording studio inside a nineteenth-century red-brick warehouse in Hamburg's Speicherstadt harbour district. Colour is warm and slightly muted: oak browns, brick reds, brass, mustard and cream against cool harbour greys and blues, with a true-to-life white balance, gentle contrast and open shadows that still hold detail. Texture is fine natural grain, real optical depth of field with a soft falloff, and honest surfaces: dust on gear, scuffed floorboards, fingerprints on metal, frayed cable ends, slightly uneven light.

REALISM: It must pass as an unretouched photograph with no sign of AI generation. Nothing staged, tidy or showroom-clean. No plastic, waxy or airbrushed surfaces, no glowing edges, no over-sharpening, no HDR, no teal-and-orange grade, no CGI or 3D-render look. Instruments and equipment are physically correct: right numbers of strings, keys, tuners, knobs and fingers, straight strings, cables that start and end somewhere, no melted or fused parts.

COMPOSITION RULE: Asymmetric and off-axis. Never a centred subject, mirrored halves, matching pairs, tidy rows or a straight-on one-point view. Include small real-life imperfections such as a crooked object, an uneven gap or a cable left on the floor.

PEOPLE: No people anywhere in the frame.

EDGE TO EDGE: The photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, caption, watermark, logo or signature, and it is not a photo of a printed or framed picture.

OUTPUT: aspect ratio 1:1, 4096 x 4096 pixels or the largest size available, highest quality setting, photorealistic, sharp where focused, no upscaling artefacts.

AVOID: any readable text, letters, numbers, brand names, logos or signage (objects that would carry text are blank, worn off or turned away); faces looking at the camera, visible faces, blurred-out faces, portraits or headshots; symmetry, centred subjects, mirrored halves, catalogue-perfect arrangement; white or coloured borders and frames; watermarks; oversaturation, HDR, heavy vignette, lens flare added for effect, fake bokeh shapes, tilted horizon unless stated, duplicated objects, extra fingers, warped or impossible instruments, smooth plastic skin or surfaces, illustration, painting or 3D render look.
```

### 17. Foley artist stepping in the gravel pit, legs and shoes only

File name: `17-foley-artist-stepping-in-the-gravel-pit-legs-and-shoes-only.jpg`. Used on: Home, Services, About, Service page "klangdesign", Room page "keller", Story page "nebelhorn". Generate at 1:1 (4096 x 4096 px).

It is cropped several ways: the narrowest crop keeps the middle 73% of the width; the widest crop keeps the middle 67% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost. Largest display is about 763 px wide.

```text
SUBJECT: A Foley artist's legs from the knee down stepping through a shallow wooden pit of grey gravel set into a basement floor; old leather brogues, rolled trouser hems, a shotgun microphone on a low stand pointing at the feet, neighbouring pits of sand and dry leaves at the edge.

COMPOSITION: From a low angle at 50mm, the feet right of centre mid-step with a little gravel in motion, the microphone entering from the left edge, pit boards running diagonally. It is cropped several ways: the narrowest crop keeps the middle 73% of the width; the widest crop keeps the middle 67% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost.

LIGHT AND COLOUR: One cool work light from the right, long shadows of the shoes over the gravel, dark background. Overall tone runs from about #454A5A in the upper part of the frame to about #16171C in the lower part, so it matches the tinted placeholder it replaces.

STYLE: A real documentary photograph, as taken by a working editorial photographer on a full-frame camera with a prime lens, using only the light that is there. The place is Elbtonwerk, a working recording studio inside a nineteenth-century red-brick warehouse in Hamburg's Speicherstadt harbour district. Colour is warm and slightly muted: oak browns, brick reds, brass, mustard and cream against cool harbour greys and blues, with a true-to-life white balance, gentle contrast and open shadows that still hold detail. Texture is fine natural grain, real optical depth of field with a soft falloff, and honest surfaces: dust on gear, scuffed floorboards, fingerprints on metal, frayed cable ends, slightly uneven light.

REALISM: It must pass as an unretouched photograph with no sign of AI generation. Nothing staged, tidy or showroom-clean. No plastic, waxy or airbrushed surfaces, no glowing edges, no over-sharpening, no HDR, no teal-and-orange grade, no CGI or 3D-render look. Instruments and equipment are physically correct: right numbers of strings, keys, tuners, knobs and fingers, straight strings, cables that start and end somewhere, no melted or fused parts.

COMPOSITION RULE: Asymmetric and off-axis. Never a centred subject, mirrored halves, matching pairs, tidy rows or a straight-on one-point view. Include small real-life imperfections such as a crooked object, an uneven gap or a cable left on the floor.

PEOPLE: One person, legs and shoes only; nothing above the knee in frame. Natural, unposed, mid-action; nobody looks at the camera.

EDGE TO EDGE: The photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, caption, watermark, logo or signature, and it is not a photo of a printed or framed picture.

OUTPUT: aspect ratio 1:1, 4096 x 4096 pixels or the largest size available, highest quality setting, photorealistic, sharp where focused, no upscaling artefacts.

AVOID: any readable text, letters, numbers, brand names, logos or signage (objects that would carry text are blank, worn off or turned away); faces looking at the camera, visible faces, blurred-out faces, portraits or headshots; symmetry, centred subjects, mirrored halves, catalogue-perfect arrangement; white or coloured borders and frames; watermarks; oversaturation, HDR, heavy vignette, lens flare added for effect, fake bokeh shapes, tilted horizon unless stated, duplicated objects, extra fingers, warped or impossible instruments, smooth plastic skin or surfaces, illustration, painting or 3D render look.
```


## The Dachboden, the attic studio

### 18. Attic studio with skylights and roof beams

File name: `18-attic-studio-with-skylights-and-roof-beams.jpg`. Used on: Home, Rooms, Stories, Room page "dachboden", Story page "tidewater", Story page "lotsenlieder". Generate at 4:5 (4000 x 5000 px).

It is cropped several ways: the narrowest crop keeps the middle 94% of the width; the widest crop keeps the middle 80% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost. Largest display is about 539 px wide.

```text
SUBJECT: The attic production suite under the roof: heavy timber beams, two skylights, an upright piano under one skylight with a notebook on its lid, a desk with monitors and a small keyboard, a sofa with a blanket, synths on shelves along the knee wall.

COMPOSITION: From the stair head at 24mm, looking along the roof slope so the beams run diagonally; the desk is right of centre, the sofa cut by the left edge. It is cropped several ways: the narrowest crop keeps the middle 94% of the width; the widest crop keeps the middle 80% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost.

LIGHT AND COLOUR: Bright overcast daylight from the skylights making two uneven soft patches, the eaves in shade. Overall tone runs from about #8FA9C4 in the upper part of the frame to about #34465A in the lower part, so it matches the tinted placeholder it replaces.

STYLE: A real documentary photograph, as taken by a working editorial photographer on a full-frame camera with a prime lens, using only the light that is there. The place is Elbtonwerk, a working recording studio inside a nineteenth-century red-brick warehouse in Hamburg's Speicherstadt harbour district. Colour is warm and slightly muted: oak browns, brick reds, brass, mustard and cream against cool harbour greys and blues, with a true-to-life white balance, gentle contrast and open shadows that still hold detail. Texture is fine natural grain, real optical depth of field with a soft falloff, and honest surfaces: dust on gear, scuffed floorboards, fingerprints on metal, frayed cable ends, slightly uneven light.

REALISM: It must pass as an unretouched photograph with no sign of AI generation. Nothing staged, tidy or showroom-clean. No plastic, waxy or airbrushed surfaces, no glowing edges, no over-sharpening, no HDR, no teal-and-orange grade, no CGI or 3D-render look. Instruments and equipment are physically correct: right numbers of strings, keys, tuners, knobs and fingers, straight strings, cables that start and end somewhere, no melted or fused parts.

COMPOSITION RULE: Asymmetric and off-axis. Never a centred subject, mirrored halves, matching pairs, tidy rows or a straight-on one-point view. Include small real-life imperfections such as a crooked object, an uneven gap or a cable left on the floor.

PEOPLE: No people anywhere in the frame.

EDGE TO EDGE: The photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, caption, watermark, logo or signature, and it is not a photo of a printed or framed picture.

OUTPUT: aspect ratio 4:5, 4000 x 5000 pixels or the largest size available, highest quality setting, photorealistic, sharp where focused, no upscaling artefacts.

AVOID: any readable text, letters, numbers, brand names, logos or signage (objects that would carry text are blank, worn off or turned away); faces looking at the camera, visible faces, blurred-out faces, portraits or headshots; symmetry, centred subjects, mirrored halves, catalogue-perfect arrangement; white or coloured borders and frames; watermarks; oversaturation, HDR, heavy vignette, lens flare added for effect, fake bokeh shapes, tilted horizon unless stated, duplicated objects, extra fingers, warped or impossible instruments, smooth plastic skin or surfaces, illustration, painting or 3D render look.
```

### 19. Synth wall in the Dachboden

File name: `19-synth-wall-in-the-dachboden.jpg`. Used on: Marquee pills, Home, Service page "musikwerkstatt", Room page "dachboden", Services, About, Service page "aufnahme", and 2 more pages. Generate at 3:2 (6000 x 4000 px).

It is cropped several ways: the narrowest crop keeps the middle 80% of the width; the widest crop keeps the middle 79% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost. Largest display is about 763 px wide.

```text
SUBJECT: The synthesizer wall in the attic production room: keyboards from four decades on three uneven wooden shelves, patch cables hanging in loose loops, a small modular case, labels worn off. This photo is also shown as a tiny pill-shaped crop (about 2:1, the middle band of the frame) inside the scrolling word bands that read Aufnahme, Klangdesign, Feinschliff, Verleih, so the subject must be bold, simple and readable at thumbnail size, sitting in the middle horizontal band.

COMPOSITION: Seen at a clear angle from the right at 35mm so the shelves run away into the frame; the largest keyboard sits left of centre in the middle band, one synth is pulled forward and crooked. It is cropped several ways: the narrowest crop keeps the middle 80% of the width; the widest crop keeps the middle 79% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost.

LIGHT AND COLOUR: Afternoon sun from a skylight laying a slanted bright patch across the middle shelf, dust visible in the beam, the rest in soft shade. Overall tone runs from about #68775F in the upper part of the frame to about #232A22 in the lower part, so it matches the tinted placeholder it replaces.

STYLE: A real documentary photograph, as taken by a working editorial photographer on a full-frame camera with a prime lens, using only the light that is there. The place is Elbtonwerk, a working recording studio inside a nineteenth-century red-brick warehouse in Hamburg's Speicherstadt harbour district. Colour is warm and slightly muted: oak browns, brick reds, brass, mustard and cream against cool harbour greys and blues, with a true-to-life white balance, gentle contrast and open shadows that still hold detail. Texture is fine natural grain, real optical depth of field with a soft falloff, and honest surfaces: dust on gear, scuffed floorboards, fingerprints on metal, frayed cable ends, slightly uneven light.

REALISM: It must pass as an unretouched photograph with no sign of AI generation. Nothing staged, tidy or showroom-clean. No plastic, waxy or airbrushed surfaces, no glowing edges, no over-sharpening, no HDR, no teal-and-orange grade, no CGI or 3D-render look. Instruments and equipment are physically correct: right numbers of strings, keys, tuners, knobs and fingers, straight strings, cables that start and end somewhere, no melted or fused parts.

COMPOSITION RULE: Asymmetric and off-axis. Never a centred subject, mirrored halves, matching pairs, tidy rows or a straight-on one-point view. Include small real-life imperfections such as a crooked object, an uneven gap or a cable left on the floor.

PEOPLE: No people anywhere in the frame.

EDGE TO EDGE: The photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, caption, watermark, logo or signature, and it is not a photo of a printed or framed picture.

OUTPUT: aspect ratio 3:2, 6000 x 4000 pixels or the largest size available, highest quality setting, photorealistic, sharp where focused, no upscaling artefacts.

AVOID: any readable text, letters, numbers, brand names, logos or signage (objects that would carry text are blank, worn off or turned away); faces looking at the camera, visible faces, blurred-out faces, portraits or headshots; symmetry, centred subjects, mirrored halves, catalogue-perfect arrangement; white or coloured borders and frames; watermarks; oversaturation, HDR, heavy vignette, lens flare added for effect, fake bokeh shapes, tilted horizon unless stated, duplicated objects, extra fingers, warped or impossible instruments, smooth plastic skin or surfaces, illustration, painting or 3D render look.
```

### 20. Producer at the synth wall, seen from behind

File name: `20-producer-at-the-synth-wall-seen-from-behind.jpg`. Used on: Home, About. Generate at 4:5 (4000 x 5000 px).

It is cropped several ways: the narrowest crop keeps the middle 83% of the width; the widest crop keeps the middle 97% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost. Largest display is about 219 px wide.

```text
SUBJECT: A producer standing at the wall of synthesizers in the attic production room, one hand on a keyboard, the other reaching up to turn a knob on a rack above. Wool jumper with pushed-up sleeves, headphones round the neck; three tiers of keyboards and patch cables, a mug and a notebook on the lower shelf.

COMPOSITION: Seen from behind and to the left at 35mm, the figure standing right of centre, the synth shelves running away at an angle rather than square on; the stacks are of different heights and one keyboard sits crooked. It is cropped several ways: the narrowest crop keeps the middle 83% of the width; the widest crop keeps the middle 97% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost.

LIGHT AND COLOUR: Cool daylight from a skylight above left, small coloured panel lights glowing softly, the far end of the wall dimmer. Overall tone runs from about #C4C7C5 in the upper part of the frame to about #6F7574 in the lower part, so it matches the tinted placeholder it replaces.

STYLE: A real documentary photograph, as taken by a working editorial photographer on a full-frame camera with a prime lens, using only the light that is there. The place is Elbtonwerk, a working recording studio inside a nineteenth-century red-brick warehouse in Hamburg's Speicherstadt harbour district. Colour is warm and slightly muted: oak browns, brick reds, brass, mustard and cream against cool harbour greys and blues, with a true-to-life white balance, gentle contrast and open shadows that still hold detail. Texture is fine natural grain, real optical depth of field with a soft falloff, and honest surfaces: dust on gear, scuffed floorboards, fingerprints on metal, frayed cable ends, slightly uneven light.

REALISM: It must pass as an unretouched photograph with no sign of AI generation. Nothing staged, tidy or showroom-clean. No plastic, waxy or airbrushed surfaces, no glowing edges, no over-sharpening, no HDR, no teal-and-orange grade, no CGI or 3D-render look. Instruments and equipment are physically correct: right numbers of strings, keys, tuners, knobs and fingers, straight strings, cables that start and end somewhere, no melted or fused parts.

COMPOSITION RULE: Asymmetric and off-axis. Never a centred subject, mirrored halves, matching pairs, tidy rows or a straight-on one-point view. Include small real-life imperfections such as a crooked object, an uneven gap or a cable left on the floor.

PEOPLE: One person, seen fully from behind; no face visible. Natural, unposed, mid-action; nobody looks at the camera.

EDGE TO EDGE: The photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, caption, watermark, logo or signature, and it is not a photo of a printed or framed picture.

OUTPUT: aspect ratio 4:5, 4000 x 5000 pixels or the largest size available, highest quality setting, photorealistic, sharp where focused, no upscaling artefacts.

AVOID: any readable text, letters, numbers, brand names, logos or signage (objects that would carry text are blank, worn off or turned away); faces looking at the camera, visible faces, blurred-out faces, portraits or headshots; symmetry, centred subjects, mirrored halves, catalogue-perfect arrangement; white or coloured borders and frames; watermarks; oversaturation, HDR, heavy vignette, lens flare added for effect, fake bokeh shapes, tilted horizon unless stated, duplicated objects, extra fingers, warped or impossible instruments, smooth plastic skin or surfaces, illustration, painting or 3D render look.
```

### 21. Modular synth case with patch cables, angled

File name: `21-modular-synth-case-with-patch-cables-angled.jpg`. Used on: Home, Rental, Rental item page "bandecho", Rental item page "modular". Generate at 1:1 (4096 x 4096 px).

It is cropped several ways: the narrowest crop keeps the middle 81% of the width; the widest crop keeps the middle 76% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost. Largest display is about 306 px wide.

```text
SUBJECT: An open modular synthesizer case full of modules with small knobs and jacks, a tangle of coloured patch cables, a few tiny lit LEDs; no readable lettering.

COMPOSITION: At 35mm from the lower left, the case tilted on its stand and running diagonally, the densest cables right of centre. It is cropped several ways: the narrowest crop keeps the middle 81% of the width; the widest crop keeps the middle 76% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost.

LIGHT AND COLOUR: Dim room, cool window light from the right plus the glow of the LEDs. Overall tone runs from about #454A5A in the upper part of the frame to about #16171C in the lower part, so it matches the tinted placeholder it replaces.

STYLE: A real documentary photograph, as taken by a working editorial photographer on a full-frame camera with a prime lens, using only the light that is there. The place is Elbtonwerk, a working recording studio inside a nineteenth-century red-brick warehouse in Hamburg's Speicherstadt harbour district. Colour is warm and slightly muted: oak browns, brick reds, brass, mustard and cream against cool harbour greys and blues, with a true-to-life white balance, gentle contrast and open shadows that still hold detail. Texture is fine natural grain, real optical depth of field with a soft falloff, and honest surfaces: dust on gear, scuffed floorboards, fingerprints on metal, frayed cable ends, slightly uneven light.

REALISM: It must pass as an unretouched photograph with no sign of AI generation. Nothing staged, tidy or showroom-clean. No plastic, waxy or airbrushed surfaces, no glowing edges, no over-sharpening, no HDR, no teal-and-orange grade, no CGI or 3D-render look. Instruments and equipment are physically correct: right numbers of strings, keys, tuners, knobs and fingers, straight strings, cables that start and end somewhere, no melted or fused parts.

COMPOSITION RULE: Asymmetric and off-axis. Never a centred subject, mirrored halves, matching pairs, tidy rows or a straight-on one-point view. Include small real-life imperfections such as a crooked object, an uneven gap or a cable left on the floor.

PEOPLE: No people anywhere in the frame.

EDGE TO EDGE: The photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, caption, watermark, logo or signature, and it is not a photo of a printed or framed picture.

OUTPUT: aspect ratio 1:1, 4096 x 4096 pixels or the largest size available, highest quality setting, photorealistic, sharp where focused, no upscaling artefacts.

AVOID: any readable text, letters, numbers, brand names, logos or signage (objects that would carry text are blank, worn off or turned away); faces looking at the camera, visible faces, blurred-out faces, portraits or headshots; symmetry, centred subjects, mirrored halves, catalogue-perfect arrangement; white or coloured borders and frames; watermarks; oversaturation, HDR, heavy vignette, lens flare added for effect, fake bokeh shapes, tilted horizon unless stated, duplicated objects, extra fingers, warped or impossible instruments, smooth plastic skin or surfaces, illustration, painting or 3D render look.
```


## The Verleih, instruments for rent

### 22. Guitar wall in the Verleih

File name: `22-guitar-wall-in-the-verleih.jpg`. Used on: Home, Marquee pills, Services, Rooms, Rental, Stories, Tales, and 37 more pages. Generate at 3:2 (6000 x 4000 px).

It is cropped several ways: the narrowest crop keeps the middle 53% of the width; the widest crop keeps the middle 79% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost. Largest display is about 1325 px wide.

```text
SUBJECT: The guitar wall in the instrument rental room: about a dozen electric and acoustic guitars hanging on a raw brick wall at slightly different heights, different shapes and worn finishes, one hook empty. This photo is also shown as a tiny pill-shaped crop (about 2:1, the middle band of the frame) inside the scrolling word bands that read Aufnahme, Klangdesign, Feinschliff, Verleih, so the subject must be bold, simple and readable at thumbnail size, sitting in the middle horizontal band.

COMPOSITION: From the left end of the wall at 50mm with shallow focus, the third guitar sharp and left of centre, the others falling out of focus towards the right; spacing between the guitars is uneven. It is cropped several ways: the narrowest crop keeps the middle 53% of the width; the widest crop keeps the middle 79% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost.

LIGHT AND COLOUR: Warm overhead spots making soft highlights on the varnish, the wall darker between pools of light. Overall tone runs from about #CC9C55 in the upper part of the frame to about #4D3418 in the lower part, so it matches the tinted placeholder it replaces.

STYLE: A real documentary photograph, as taken by a working editorial photographer on a full-frame camera with a prime lens, using only the light that is there. The place is Elbtonwerk, a working recording studio inside a nineteenth-century red-brick warehouse in Hamburg's Speicherstadt harbour district. Colour is warm and slightly muted: oak browns, brick reds, brass, mustard and cream against cool harbour greys and blues, with a true-to-life white balance, gentle contrast and open shadows that still hold detail. Texture is fine natural grain, real optical depth of field with a soft falloff, and honest surfaces: dust on gear, scuffed floorboards, fingerprints on metal, frayed cable ends, slightly uneven light.

REALISM: It must pass as an unretouched photograph with no sign of AI generation. Nothing staged, tidy or showroom-clean. No plastic, waxy or airbrushed surfaces, no glowing edges, no over-sharpening, no HDR, no teal-and-orange grade, no CGI or 3D-render look. Instruments and equipment are physically correct: right numbers of strings, keys, tuners, knobs and fingers, straight strings, cables that start and end somewhere, no melted or fused parts.

COMPOSITION RULE: Asymmetric and off-axis. Never a centred subject, mirrored halves, matching pairs, tidy rows or a straight-on one-point view. Include small real-life imperfections such as a crooked object, an uneven gap or a cable left on the floor.

PEOPLE: No people anywhere in the frame.

EDGE TO EDGE: The photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, caption, watermark, logo or signature, and it is not a photo of a printed or framed picture.

OUTPUT: aspect ratio 3:2, 6000 x 4000 pixels or the largest size available, highest quality setting, photorealistic, sharp where focused, no upscaling artefacts.

AVOID: any readable text, letters, numbers, brand names, logos or signage (objects that would carry text are blank, worn off or turned away); faces looking at the camera, visible faces, blurred-out faces, portraits or headshots; symmetry, centred subjects, mirrored halves, catalogue-perfect arrangement; white or coloured borders and frames; watermarks; oversaturation, HDR, heavy vignette, lens flare added for effect, fake bokeh shapes, tilted horizon unless stated, duplicated objects, extra fingers, warped or impossible instruments, smooth plastic skin or surfaces, illustration, painting or 3D render look.
```

### 23. Hollow-body guitar on a stand against brick

File name: `23-hollow-body-guitar-on-a-stand-against-brick.jpg`. Used on: Home, Rental, About, Contact, Rental item page "hafenklavier", Rental item page "orgel", Rental item page "kesselpauken", and 3 more pages. Generate at 1:1 (4096 x 4096 px).

It is cropped several ways: the narrowest crop keeps the middle 67% of the width; the widest crop keeps the middle 76% of the height; a tiny round avatar is cut from the centre. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost. Largest display is about 310 px wide.

```text
SUBJECT: A 1974 hollow-body electric guitar in faded sunburst with f-holes, worn frets and a cloth-covered cable hanging from the jack, on a stand against a brick wall.

COMPOSITION: At 50mm from the left, guitar standing right of centre and leaning with the stand, six strings and six tuners clearly correct. It is cropped several ways: the narrowest crop keeps the middle 67% of the width; the widest crop keeps the middle 76% of the height; a tiny round avatar is cut from the centre. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost.

LIGHT AND COLOUR: Soft daylight from the left, a warm highlight along the body edge. Overall tone runs from about #CC9C55 in the upper part of the frame to about #4D3418 in the lower part, so it matches the tinted placeholder it replaces.

STYLE: A real documentary photograph, as taken by a working editorial photographer on a full-frame camera with a prime lens, using only the light that is there. The place is Elbtonwerk, a working recording studio inside a nineteenth-century red-brick warehouse in Hamburg's Speicherstadt harbour district. Colour is warm and slightly muted: oak browns, brick reds, brass, mustard and cream against cool harbour greys and blues, with a true-to-life white balance, gentle contrast and open shadows that still hold detail. Texture is fine natural grain, real optical depth of field with a soft falloff, and honest surfaces: dust on gear, scuffed floorboards, fingerprints on metal, frayed cable ends, slightly uneven light.

REALISM: It must pass as an unretouched photograph with no sign of AI generation. Nothing staged, tidy or showroom-clean. No plastic, waxy or airbrushed surfaces, no glowing edges, no over-sharpening, no HDR, no teal-and-orange grade, no CGI or 3D-render look. Instruments and equipment are physically correct: right numbers of strings, keys, tuners, knobs and fingers, straight strings, cables that start and end somewhere, no melted or fused parts.

COMPOSITION RULE: Asymmetric and off-axis. Never a centred subject, mirrored halves, matching pairs, tidy rows or a straight-on one-point view. Include small real-life imperfections such as a crooked object, an uneven gap or a cable left on the floor.

PEOPLE: No people anywhere in the frame.

EDGE TO EDGE: The photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, caption, watermark, logo or signature, and it is not a photo of a printed or framed picture.

OUTPUT: aspect ratio 1:1, 4096 x 4096 pixels or the largest size available, highest quality setting, photorealistic, sharp where focused, no upscaling artefacts.

AVOID: any readable text, letters, numbers, brand names, logos or signage (objects that would carry text are blank, worn off or turned away); faces looking at the camera, visible faces, blurred-out faces, portraits or headshots; symmetry, centred subjects, mirrored halves, catalogue-perfect arrangement; white or coloured borders and frames; watermarks; oversaturation, HDR, heavy vignette, lens flare added for effect, fake bokeh shapes, tilted horizon unless stated, duplicated objects, extra fingers, warped or impossible instruments, smooth plastic skin or surfaces, illustration, painting or 3D render look.
```

### 24. Double bass scroll close-up

File name: `24-double-bass-scroll-close-up.jpg`. Used on: Home, Rental, Rental item page "hohlkoerper", Rental item page "kontrabass". Generate at 1:1 (4096 x 4096 px).

It is cropped several ways: the narrowest crop keeps the middle 68% of the width; the widest crop keeps the middle 65% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost. Largest display is about 505 px wide.

```text
SUBJECT: The scroll and pegbox of a 1952 double bass: dark worn varnish, four brass tuning machines, rosin dust on the strings.

COMPOSITION: Close at 85mm from below left, the scroll in the upper left of the middle band, the neck leaving the frame lower right. It is cropped several ways: the narrowest crop keeps the middle 68% of the width; the widest crop keeps the middle 65% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost.

LIGHT AND COLOUR: Window light from the right, shallow focus. Overall tone runs from about #B28C63 in the upper part of the frame to about #4A3524 in the lower part, so it matches the tinted placeholder it replaces.

STYLE: A real documentary photograph, as taken by a working editorial photographer on a full-frame camera with a prime lens, using only the light that is there. The place is Elbtonwerk, a working recording studio inside a nineteenth-century red-brick warehouse in Hamburg's Speicherstadt harbour district. Colour is warm and slightly muted: oak browns, brick reds, brass, mustard and cream against cool harbour greys and blues, with a true-to-life white balance, gentle contrast and open shadows that still hold detail. Texture is fine natural grain, real optical depth of field with a soft falloff, and honest surfaces: dust on gear, scuffed floorboards, fingerprints on metal, frayed cable ends, slightly uneven light.

REALISM: It must pass as an unretouched photograph with no sign of AI generation. Nothing staged, tidy or showroom-clean. No plastic, waxy or airbrushed surfaces, no glowing edges, no over-sharpening, no HDR, no teal-and-orange grade, no CGI or 3D-render look. Instruments and equipment are physically correct: right numbers of strings, keys, tuners, knobs and fingers, straight strings, cables that start and end somewhere, no melted or fused parts.

COMPOSITION RULE: Asymmetric and off-axis. Never a centred subject, mirrored halves, matching pairs, tidy rows or a straight-on one-point view. Include small real-life imperfections such as a crooked object, an uneven gap or a cable left on the floor.

PEOPLE: No people anywhere in the frame.

EDGE TO EDGE: The photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, caption, watermark, logo or signature, and it is not a photo of a printed or framed picture.

OUTPUT: aspect ratio 1:1, 4096 x 4096 pixels or the largest size available, highest quality setting, photorealistic, sharp where focused, no upscaling artefacts.

AVOID: any readable text, letters, numbers, brand names, logos or signage (objects that would carry text are blank, worn off or turned away); faces looking at the camera, visible faces, blurred-out faces, portraits or headshots; symmetry, centred subjects, mirrored halves, catalogue-perfect arrangement; white or coloured borders and frames; watermarks; oversaturation, HDR, heavy vignette, lens flare added for effect, fake bokeh shapes, tilted horizon unless stated, duplicated objects, extra fingers, warped or impossible instruments, smooth plastic skin or surfaces, illustration, painting or 3D render look.
```

### 25. Upright piano with worn keys, side light

File name: `25-upright-piano-with-worn-keys-side-light.jpg`. Used on: Home, Rental, Rental item page "hafenklavier", Rental item page "orgel", Rental item page "kesselpauken", Rental item page "backstein-kit", Rental item page "hohlkoerper", and 9 more pages. Generate at 1:1 (4096 x 4096 px).

It is cropped several ways: the narrowest crop keeps the middle 76% of the width; the widest crop keeps the middle 67% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost. Largest display is about 490 px wide.

```text
SUBJECT: A 1961 upright piano in walnut veneer with yellowed keys of uneven height, lid open showing hammers, brass pedals worn bright, a tuning lever on the top.

COMPOSITION: From the bass end at 35mm, three-quarter view, the piano left of centre against brick, a stool pulled out crooked. It is cropped several ways: the narrowest crop keeps the middle 76% of the width; the widest crop keeps the middle 67% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost.

LIGHT AND COLOUR: Window light from the right raking across the key fronts. Overall tone runs from about #B28C63 in the upper part of the frame to about #4A3524 in the lower part, so it matches the tinted placeholder it replaces.

STYLE: A real documentary photograph, as taken by a working editorial photographer on a full-frame camera with a prime lens, using only the light that is there. The place is Elbtonwerk, a working recording studio inside a nineteenth-century red-brick warehouse in Hamburg's Speicherstadt harbour district. Colour is warm and slightly muted: oak browns, brick reds, brass, mustard and cream against cool harbour greys and blues, with a true-to-life white balance, gentle contrast and open shadows that still hold detail. Texture is fine natural grain, real optical depth of field with a soft falloff, and honest surfaces: dust on gear, scuffed floorboards, fingerprints on metal, frayed cable ends, slightly uneven light.

REALISM: It must pass as an unretouched photograph with no sign of AI generation. Nothing staged, tidy or showroom-clean. No plastic, waxy or airbrushed surfaces, no glowing edges, no over-sharpening, no HDR, no teal-and-orange grade, no CGI or 3D-render look. Instruments and equipment are physically correct: right numbers of strings, keys, tuners, knobs and fingers, straight strings, cables that start and end somewhere, no melted or fused parts.

COMPOSITION RULE: Asymmetric and off-axis. Never a centred subject, mirrored halves, matching pairs, tidy rows or a straight-on one-point view. Include small real-life imperfections such as a crooked object, an uneven gap or a cable left on the floor.

PEOPLE: No people anywhere in the frame.

EDGE TO EDGE: The photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, caption, watermark, logo or signature, and it is not a photo of a printed or framed picture.

OUTPUT: aspect ratio 1:1, 4096 x 4096 pixels or the largest size available, highest quality setting, photorealistic, sharp where focused, no upscaling artefacts.

AVOID: any readable text, letters, numbers, brand names, logos or signage (objects that would carry text are blank, worn off or turned away); faces looking at the camera, visible faces, blurred-out faces, portraits or headshots; symmetry, centred subjects, mirrored halves, catalogue-perfect arrangement; white or coloured borders and frames; watermarks; oversaturation, HDR, heavy vignette, lens flare added for effect, fake bokeh shapes, tilted horizon unless stated, duplicated objects, extra fingers, warped or impossible instruments, smooth plastic skin or surfaces, illustration, painting or 3D render look.
```

### 26. Teenager at an upright piano, hands only, afternoon light

File name: `26-teenager-at-an-upright-piano-hands-only-afternoon-light.jpg`. Used on: Home, Services, Stories, About, Service page "musikwerkstatt". Generate at 1:1 (4096 x 4096 px).

It is cropped several ways: the narrowest crop keeps the middle 80% of the width; the widest crop keeps the middle 67% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost. Largest display is about 626 px wide.

```text
SUBJECT: A teenager's hands on the keys of an old upright piano with yellowed, slightly uneven ivory keys; hoodie sleeves, a friendship bracelet, a phone lying face down on the piano top next to a pencil.

COMPOSITION: From the player's left side at 50mm, looking along the keyboard so it runs diagonally; the hands sit right of centre, the keyboard has the correct repeating pattern of two and three black keys. It is cropped several ways: the narrowest crop keeps the middle 80% of the width; the widest crop keeps the middle 67% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost.

LIGHT AND COLOUR: Afternoon sun through a window behind, warm rim light on the fingers, dust in the air. Overall tone runs from about #A15E4A in the upper part of the frame to about #3B2622 in the lower part, so it matches the tinted placeholder it replaces.

STYLE: A real documentary photograph, as taken by a working editorial photographer on a full-frame camera with a prime lens, using only the light that is there. The place is Elbtonwerk, a working recording studio inside a nineteenth-century red-brick warehouse in Hamburg's Speicherstadt harbour district. Colour is warm and slightly muted: oak browns, brick reds, brass, mustard and cream against cool harbour greys and blues, with a true-to-life white balance, gentle contrast and open shadows that still hold detail. Texture is fine natural grain, real optical depth of field with a soft falloff, and honest surfaces: dust on gear, scuffed floorboards, fingerprints on metal, frayed cable ends, slightly uneven light.

REALISM: It must pass as an unretouched photograph with no sign of AI generation. Nothing staged, tidy or showroom-clean. No plastic, waxy or airbrushed surfaces, no glowing edges, no over-sharpening, no HDR, no teal-and-orange grade, no CGI or 3D-render look. Instruments and equipment are physically correct: right numbers of strings, keys, tuners, knobs and fingers, straight strings, cables that start and end somewhere, no melted or fused parts.

COMPOSITION RULE: Asymmetric and off-axis. Never a centred subject, mirrored halves, matching pairs, tidy rows or a straight-on one-point view. Include small real-life imperfections such as a crooked object, an uneven gap or a cable left on the floor.

PEOPLE: One person, hands and forearms only. Natural, unposed, mid-action; nobody looks at the camera.

EDGE TO EDGE: The photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, caption, watermark, logo or signature, and it is not a photo of a printed or framed picture.

OUTPUT: aspect ratio 1:1, 4096 x 4096 pixels or the largest size available, highest quality setting, photorealistic, sharp where focused, no upscaling artefacts.

AVOID: any readable text, letters, numbers, brand names, logos or signage (objects that would carry text are blank, worn off or turned away); faces looking at the camera, visible faces, blurred-out faces, portraits or headshots; symmetry, centred subjects, mirrored halves, catalogue-perfect arrangement; white or coloured borders and frames; watermarks; oversaturation, HDR, heavy vignette, lens flare added for effect, fake bokeh shapes, tilted horizon unless stated, duplicated objects, extra fingers, warped or impossible instruments, smooth plastic skin or surfaces, illustration, painting or 3D render look.
```

### 27. Drawbar organ top with wooden cheeks

File name: `27-drawbar-organ-top-with-wooden-cheeks.jpg`. Used on: Home, Rental, Rental item page "hafenklavier", Rental item page "orgel", Rental item page "kesselpauken", Rental item page "backstein-kit", Rental item page "hohlkoerper", and 7 more pages. Generate at 1:1 (4096 x 4096 px).

It is cropped several ways: the narrowest crop keeps the middle 75% of the width; the widest crop keeps the middle 76% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost. Largest display is about 306 px wide.

```text
SUBJECT: The top of a 1970s drawbar organ: two manuals, rows of coloured drawbars pulled to different lengths, rocker tabs, walnut cheek blocks with dents.

COMPOSITION: From above the player's right shoulder at 50mm, the manuals running diagonally, drawbars left of centre. It is cropped several ways: the narrowest crop keeps the middle 75% of the width; the widest crop keeps the middle 76% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost.

LIGHT AND COLOUR: Warm lamp from the left, soft reflections on the key tops. Overall tone runs from about #CC9C55 in the upper part of the frame to about #4D3418 in the lower part, so it matches the tinted placeholder it replaces.

STYLE: A real documentary photograph, as taken by a working editorial photographer on a full-frame camera with a prime lens, using only the light that is there. The place is Elbtonwerk, a working recording studio inside a nineteenth-century red-brick warehouse in Hamburg's Speicherstadt harbour district. Colour is warm and slightly muted: oak browns, brick reds, brass, mustard and cream against cool harbour greys and blues, with a true-to-life white balance, gentle contrast and open shadows that still hold detail. Texture is fine natural grain, real optical depth of field with a soft falloff, and honest surfaces: dust on gear, scuffed floorboards, fingerprints on metal, frayed cable ends, slightly uneven light.

REALISM: It must pass as an unretouched photograph with no sign of AI generation. Nothing staged, tidy or showroom-clean. No plastic, waxy or airbrushed surfaces, no glowing edges, no over-sharpening, no HDR, no teal-and-orange grade, no CGI or 3D-render look. Instruments and equipment are physically correct: right numbers of strings, keys, tuners, knobs and fingers, straight strings, cables that start and end somewhere, no melted or fused parts.

COMPOSITION RULE: Asymmetric and off-axis. Never a centred subject, mirrored halves, matching pairs, tidy rows or a straight-on one-point view. Include small real-life imperfections such as a crooked object, an uneven gap or a cable left on the floor.

PEOPLE: No people anywhere in the frame.

EDGE TO EDGE: The photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, caption, watermark, logo or signature, and it is not a photo of a printed or framed picture.

OUTPUT: aspect ratio 1:1, 4096 x 4096 pixels or the largest size available, highest quality setting, photorealistic, sharp where focused, no upscaling artefacts.

AVOID: any readable text, letters, numbers, brand names, logos or signage (objects that would carry text are blank, worn off or turned away); faces looking at the camera, visible faces, blurred-out faces, portraits or headshots; symmetry, centred subjects, mirrored halves, catalogue-perfect arrangement; white or coloured borders and frames; watermarks; oversaturation, HDR, heavy vignette, lens flare added for effect, fake bokeh shapes, tilted horizon unless stated, duplicated objects, extra fingers, warped or impossible instruments, smooth plastic skin or surfaces, illustration, painting or 3D render look.
```

### 28. Bandoneon half open on a table, folds in light

File name: `28-bandoneon-half-open-on-a-table-folds-in-light.jpg`. Used on: Home, Rental, Rental item page "bandoneon", Rental item page "fluegelhorn", Story page "fischmarkt-sessions". Generate at 1:1 (4096 x 4096 px).

It is cropped several ways: the narrowest crop keeps the middle 83% of the width; the widest crop keeps the middle 76% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost. Largest display is about 374 px wide.

```text
SUBJECT: A 1938 bandoneon lying half open on a scarred wooden table, black bellows folds with paper edging, mother-of-pearl buttons, worn leather straps.

COMPOSITION: At 50mm from a raised three-quarter angle, the instrument diagonal across the frame, its nearer end left of centre. It is cropped several ways: the narrowest crop keeps the middle 83% of the width; the widest crop keeps the middle 76% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost.

LIGHT AND COLOUR: Low side light from a window on the left picking out each fold. Overall tone runs from about #7D5A63 in the upper part of the frame to about #2A1C21 in the lower part, so it matches the tinted placeholder it replaces.

STYLE: A real documentary photograph, as taken by a working editorial photographer on a full-frame camera with a prime lens, using only the light that is there. The place is Elbtonwerk, a working recording studio inside a nineteenth-century red-brick warehouse in Hamburg's Speicherstadt harbour district. Colour is warm and slightly muted: oak browns, brick reds, brass, mustard and cream against cool harbour greys and blues, with a true-to-life white balance, gentle contrast and open shadows that still hold detail. Texture is fine natural grain, real optical depth of field with a soft falloff, and honest surfaces: dust on gear, scuffed floorboards, fingerprints on metal, frayed cable ends, slightly uneven light.

REALISM: It must pass as an unretouched photograph with no sign of AI generation. Nothing staged, tidy or showroom-clean. No plastic, waxy or airbrushed surfaces, no glowing edges, no over-sharpening, no HDR, no teal-and-orange grade, no CGI or 3D-render look. Instruments and equipment are physically correct: right numbers of strings, keys, tuners, knobs and fingers, straight strings, cables that start and end somewhere, no melted or fused parts.

COMPOSITION RULE: Asymmetric and off-axis. Never a centred subject, mirrored halves, matching pairs, tidy rows or a straight-on one-point view. Include small real-life imperfections such as a crooked object, an uneven gap or a cable left on the floor.

PEOPLE: No people anywhere in the frame.

EDGE TO EDGE: The photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, caption, watermark, logo or signature, and it is not a photo of a printed or framed picture.

OUTPUT: aspect ratio 1:1, 4096 x 4096 pixels or the largest size available, highest quality setting, photorealistic, sharp where focused, no upscaling artefacts.

AVOID: any readable text, letters, numbers, brand names, logos or signage (objects that would carry text are blank, worn off or turned away); faces looking at the camera, visible faces, blurred-out faces, portraits or headshots; symmetry, centred subjects, mirrored halves, catalogue-perfect arrangement; white or coloured borders and frames; watermarks; oversaturation, HDR, heavy vignette, lens flare added for effect, fake bokeh shapes, tilted horizon unless stated, duplicated objects, extra fingers, warped or impossible instruments, smooth plastic skin or surfaces, illustration, painting or 3D render look.
```

### 29. Brass flugelhorn bell, reflections of windows

File name: `29-brass-flugelhorn-bell-reflections-of-windows.jpg`. Used on: Home, Rental, Rental item page "bandoneon", Rental item page "fluegelhorn". Generate at 1:1 (4096 x 4096 px).

It is cropped several ways: the narrowest crop keeps the middle 67% of the width; the widest crop keeps the middle 76% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost. Largest display is about 311 px wide.

```text
SUBJECT: The bell and valves of a brass flugelhorn with small scratches and a patch of worn lacquer, resting on a dark cloth.

COMPOSITION: Close at 85mm, the bell left of centre and turned away from the camera at an angle, tubing leaving frame to the right. It is cropped several ways: the narrowest crop keeps the middle 67% of the width; the widest crop keeps the middle 76% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost.

LIGHT AND COLOUR: Soft daylight; the bell reflects two tall windows as warped bright shapes. Overall tone runs from about #CC9C55 in the upper part of the frame to about #4D3418 in the lower part, so it matches the tinted placeholder it replaces.

STYLE: A real documentary photograph, as taken by a working editorial photographer on a full-frame camera with a prime lens, using only the light that is there. The place is Elbtonwerk, a working recording studio inside a nineteenth-century red-brick warehouse in Hamburg's Speicherstadt harbour district. Colour is warm and slightly muted: oak browns, brick reds, brass, mustard and cream against cool harbour greys and blues, with a true-to-life white balance, gentle contrast and open shadows that still hold detail. Texture is fine natural grain, real optical depth of field with a soft falloff, and honest surfaces: dust on gear, scuffed floorboards, fingerprints on metal, frayed cable ends, slightly uneven light.

REALISM: It must pass as an unretouched photograph with no sign of AI generation. Nothing staged, tidy or showroom-clean. No plastic, waxy or airbrushed surfaces, no glowing edges, no over-sharpening, no HDR, no teal-and-orange grade, no CGI or 3D-render look. Instruments and equipment are physically correct: right numbers of strings, keys, tuners, knobs and fingers, straight strings, cables that start and end somewhere, no melted or fused parts.

COMPOSITION RULE: Asymmetric and off-axis. Never a centred subject, mirrored halves, matching pairs, tidy rows or a straight-on one-point view. Include small real-life imperfections such as a crooked object, an uneven gap or a cable left on the floor.

PEOPLE: No people anywhere in the frame.

EDGE TO EDGE: The photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, caption, watermark, logo or signature, and it is not a photo of a printed or framed picture.

OUTPUT: aspect ratio 1:1, 4096 x 4096 pixels or the largest size available, highest quality setting, photorealistic, sharp where focused, no upscaling artefacts.

AVOID: any readable text, letters, numbers, brand names, logos or signage (objects that would carry text are blank, worn off or turned away); faces looking at the camera, visible faces, blurred-out faces, portraits or headshots; symmetry, centred subjects, mirrored halves, catalogue-perfect arrangement; white or coloured borders and frames; watermarks; oversaturation, HDR, heavy vignette, lens flare added for effect, fake bokeh shapes, tilted horizon unless stated, duplicated objects, extra fingers, warped or impossible instruments, smooth plastic skin or surfaces, illustration, painting or 3D render look.
```

### 30. Two copper timpani bowls under stage light

File name: `30-two-copper-timpani-bowls-under-stage-light.jpg`. Used on: Home, Rental, Rental item page "hafenklavier", Rental item page "orgel", Rental item page "kesselpauken", Rental item page "backstein-kit", Rental item page "hohlkoerper", and 7 more pages. Generate at 1:1 (4096 x 4096 px).

It is cropped several ways: the narrowest crop keeps the middle 83% of the width; the widest crop keeps the middle 75% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost. Largest display is about 408 px wide.

```text
SUBJECT: A pair of timpani with hammered copper bowls of different sizes, calfskin-coloured heads, a pair of felt mallets resting on the larger drum.

COMPOSITION: From a low side angle at 35mm, the larger drum near and left of centre, the smaller one behind and partly cut by the right edge. It is cropped several ways: the narrowest crop keeps the middle 83% of the width; the widest crop keeps the middle 75% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost.

LIGHT AND COLOUR: A single warm spot from above right, copper glowing unevenly, dark surroundings. Overall tone runs from about #B86A40 in the upper part of the frame to about #4A2413 in the lower part, so it matches the tinted placeholder it replaces.

STYLE: A real documentary photograph, as taken by a working editorial photographer on a full-frame camera with a prime lens, using only the light that is there. The place is Elbtonwerk, a working recording studio inside a nineteenth-century red-brick warehouse in Hamburg's Speicherstadt harbour district. Colour is warm and slightly muted: oak browns, brick reds, brass, mustard and cream against cool harbour greys and blues, with a true-to-life white balance, gentle contrast and open shadows that still hold detail. Texture is fine natural grain, real optical depth of field with a soft falloff, and honest surfaces: dust on gear, scuffed floorboards, fingerprints on metal, frayed cable ends, slightly uneven light.

REALISM: It must pass as an unretouched photograph with no sign of AI generation. Nothing staged, tidy or showroom-clean. No plastic, waxy or airbrushed surfaces, no glowing edges, no over-sharpening, no HDR, no teal-and-orange grade, no CGI or 3D-render look. Instruments and equipment are physically correct: right numbers of strings, keys, tuners, knobs and fingers, straight strings, cables that start and end somewhere, no melted or fused parts.

COMPOSITION RULE: Asymmetric and off-axis. Never a centred subject, mirrored halves, matching pairs, tidy rows or a straight-on one-point view. Include small real-life imperfections such as a crooked object, an uneven gap or a cable left on the floor.

PEOPLE: No people anywhere in the frame.

EDGE TO EDGE: The photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, caption, watermark, logo or signature, and it is not a photo of a printed or framed picture.

OUTPUT: aspect ratio 1:1, 4096 x 4096 pixels or the largest size available, highest quality setting, photorealistic, sharp where focused, no upscaling artefacts.

AVOID: any readable text, letters, numbers, brand names, logos or signage (objects that would carry text are blank, worn off or turned away); faces looking at the camera, visible faces, blurred-out faces, portraits or headshots; symmetry, centred subjects, mirrored halves, catalogue-perfect arrangement; white or coloured borders and frames; watermarks; oversaturation, HDR, heavy vignette, lens flare added for effect, fake bokeh shapes, tilted horizon unless stated, duplicated objects, extra fingers, warped or impossible instruments, smooth plastic skin or surfaces, illustration, painting or 3D render look.
```


## People and the building

### 31. Front desk with a bell and a plant

File name: `31-front-desk-with-a-bell-and-a-plant.jpg`. Used on: Home, Services, Rooms, Rental, Stories, Tales, About, and 36 more pages. Generate at 4:5 (4000 x 5000 px).

It is cropped several ways: the narrowest crop keeps the middle 91% of the width; the widest crop keeps the middle 80% of the height; a tiny round avatar is cut from the centre. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost. Largest display is about 440 px wide.

```text
SUBJECT: The studio's small front desk: an old oak counter, a brass desk bell, a trailing pothos in a clay pot, a ledger, a bowl of plectrums and a ferry timetable with unreadable print.

COMPOSITION: At 35mm from the visitor's left, counter running diagonally, the bell left of centre. It is cropped several ways: the narrowest crop keeps the middle 91% of the width; the widest crop keeps the middle 80% of the height; a tiny round avatar is cut from the centre. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost.

LIGHT AND COLOUR: Daylight from the door on the right. Overall tone runs from about #68775F in the upper part of the frame to about #232A22 in the lower part, so it matches the tinted placeholder it replaces.

STYLE: A real documentary photograph, as taken by a working editorial photographer on a full-frame camera with a prime lens, using only the light that is there. The place is Elbtonwerk, a working recording studio inside a nineteenth-century red-brick warehouse in Hamburg's Speicherstadt harbour district. Colour is warm and slightly muted: oak browns, brick reds, brass, mustard and cream against cool harbour greys and blues, with a true-to-life white balance, gentle contrast and open shadows that still hold detail. Texture is fine natural grain, real optical depth of field with a soft falloff, and honest surfaces: dust on gear, scuffed floorboards, fingerprints on metal, frayed cable ends, slightly uneven light.

REALISM: It must pass as an unretouched photograph with no sign of AI generation. Nothing staged, tidy or showroom-clean. No plastic, waxy or airbrushed surfaces, no glowing edges, no over-sharpening, no HDR, no teal-and-orange grade, no CGI or 3D-render look. Instruments and equipment are physically correct: right numbers of strings, keys, tuners, knobs and fingers, straight strings, cables that start and end somewhere, no melted or fused parts.

COMPOSITION RULE: Asymmetric and off-axis. Never a centred subject, mirrored halves, matching pairs, tidy rows or a straight-on one-point view. Include small real-life imperfections such as a crooked object, an uneven gap or a cable left on the floor.

PEOPLE: No people anywhere in the frame.

EDGE TO EDGE: The photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, caption, watermark, logo or signature, and it is not a photo of a printed or framed picture.

OUTPUT: aspect ratio 4:5, 4000 x 5000 pixels or the largest size available, highest quality setting, photorealistic, sharp where focused, no upscaling artefacts.

AVOID: any readable text, letters, numbers, brand names, logos or signage (objects that would carry text are blank, worn off or turned away); faces looking at the camera, visible faces, blurred-out faces, portraits or headshots; symmetry, centred subjects, mirrored halves, catalogue-perfect arrangement; white or coloured borders and frames; watermarks; oversaturation, HDR, heavy vignette, lens flare added for effect, fake bokeh shapes, tilted horizon unless stated, duplicated objects, extra fingers, warped or impossible instruments, smooth plastic skin or surfaces, illustration, painting or 3D render look.
```

### 32. Team on the loading dock, backs to camera, harbour behind

File name: `32-team-on-the-loading-dock-backs-to-camera-harbour-behind.jpg`. Used on: Home, Services, Rooms, Rental, Stories, Tales, About, and 36 more pages. Generate at 1:1 (4096 x 4096 px).

It is cropped several ways: the narrowest crop keeps the middle 83% of the width; the widest crop keeps the middle 83% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost. Largest display is about 481 px wide.

```text
SUBJECT: Six colleagues sitting and standing on the edge of the warehouse loading dock with coffee cups, legs hanging over the canal, cranes and river beyond.

COMPOSITION: At 35mm from inside the doorway and to the left, the group right of centre and unevenly spaced, two standing, four sitting. It is cropped several ways: the narrowest crop keeps the middle 83% of the width; the widest crop keeps the middle 83% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost.

LIGHT AND COLOUR: Late afternoon sun from the left, long shadows on the dock. Overall tone runs from about #7F8C95 in the upper part of the frame to about #2C3338 in the lower part, so it matches the tinted placeholder it replaces.

STYLE: A real documentary photograph, as taken by a working editorial photographer on a full-frame camera with a prime lens, using only the light that is there. The place is Elbtonwerk, a working recording studio inside a nineteenth-century red-brick warehouse in Hamburg's Speicherstadt harbour district. Colour is warm and slightly muted: oak browns, brick reds, brass, mustard and cream against cool harbour greys and blues, with a true-to-life white balance, gentle contrast and open shadows that still hold detail. Texture is fine natural grain, real optical depth of field with a soft falloff, and honest surfaces: dust on gear, scuffed floorboards, fingerprints on metal, frayed cable ends, slightly uneven light.

REALISM: It must pass as an unretouched photograph with no sign of AI generation. Nothing staged, tidy or showroom-clean. No plastic, waxy or airbrushed surfaces, no glowing edges, no over-sharpening, no HDR, no teal-and-orange grade, no CGI or 3D-render look. Instruments and equipment are physically correct: right numbers of strings, keys, tuners, knobs and fingers, straight strings, cables that start and end somewhere, no melted or fused parts.

COMPOSITION RULE: Asymmetric and off-axis. Never a centred subject, mirrored halves, matching pairs, tidy rows or a straight-on one-point view. Include small real-life imperfections such as a crooked object, an uneven gap or a cable left on the floor.

PEOPLE: Six people, all seen from behind; no face visible. Natural, unposed, mid-action; nobody looks at the camera.

EDGE TO EDGE: The photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, caption, watermark, logo or signature, and it is not a photo of a printed or framed picture.

OUTPUT: aspect ratio 1:1, 4096 x 4096 pixels or the largest size available, highest quality setting, photorealistic, sharp where focused, no upscaling artefacts.

AVOID: any readable text, letters, numbers, brand names, logos or signage (objects that would carry text are blank, worn off or turned away); faces looking at the camera, visible faces, blurred-out faces, portraits or headshots; symmetry, centred subjects, mirrored halves, catalogue-perfect arrangement; white or coloured borders and frames; watermarks; oversaturation, HDR, heavy vignette, lens flare added for effect, fake bokeh shapes, tilted horizon unless stated, duplicated objects, extra fingers, warped or impossible instruments, smooth plastic skin or surfaces, illustration, painting or 3D render look.
```

### 33. Choir in rows from behind, warm light

File name: `33-choir-in-rows-from-behind-warm-light.jpg`. Used on: Home, Stories, Service page "klangdesign", Service page "feinschliff", Story page "kiezchor". Generate at 1:1 (4096 x 4096 px).

It is cropped several ways: the narrowest crop keeps the middle 75% of the width; the widest crop keeps the middle 67% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost. Largest display is about 561 px wide.

```text
SUBJECT: A community choir of about thirty adults standing in three loose rows in the Saal holding black folders, coats and scarves on chairs behind them, two microphones on tall stands in front.

COMPOSITION: From behind the back row at 35mm, slightly to the right, the rows running diagonally; heads at uneven heights, a gap where someone is missing. It is cropped several ways: the narrowest crop keeps the middle 75% of the width; the widest crop keeps the middle 67% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost.

LIGHT AND COLOUR: Warm floor lamps in front of the choir rim-lighting hair and shoulders, the foreground in shade. Overall tone runs from about #A15E4A in the upper part of the frame to about #3B2622 in the lower part, so it matches the tinted placeholder it replaces.

STYLE: A real documentary photograph, as taken by a working editorial photographer on a full-frame camera with a prime lens, using only the light that is there. The place is Elbtonwerk, a working recording studio inside a nineteenth-century red-brick warehouse in Hamburg's Speicherstadt harbour district. Colour is warm and slightly muted: oak browns, brick reds, brass, mustard and cream against cool harbour greys and blues, with a true-to-life white balance, gentle contrast and open shadows that still hold detail. Texture is fine natural grain, real optical depth of field with a soft falloff, and honest surfaces: dust on gear, scuffed floorboards, fingerprints on metal, frayed cable ends, slightly uneven light.

REALISM: It must pass as an unretouched photograph with no sign of AI generation. Nothing staged, tidy or showroom-clean. No plastic, waxy or airbrushed surfaces, no glowing edges, no over-sharpening, no HDR, no teal-and-orange grade, no CGI or 3D-render look. Instruments and equipment are physically correct: right numbers of strings, keys, tuners, knobs and fingers, straight strings, cables that start and end somewhere, no melted or fused parts.

COMPOSITION RULE: Asymmetric and off-axis. Never a centred subject, mirrored halves, matching pairs, tidy rows or a straight-on one-point view. Include small real-life imperfections such as a crooked object, an uneven gap or a cable left on the floor.

PEOPLE: About thirty people, all seen from behind; no faces visible. Natural, unposed, mid-action; nobody looks at the camera.

EDGE TO EDGE: The photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, caption, watermark, logo or signature, and it is not a photo of a printed or framed picture.

OUTPUT: aspect ratio 1:1, 4096 x 4096 pixels or the largest size available, highest quality setting, photorealistic, sharp where focused, no upscaling artefacts.

AVOID: any readable text, letters, numbers, brand names, logos or signage (objects that would carry text are blank, worn off or turned away); faces looking at the camera, visible faces, blurred-out faces, portraits or headshots; symmetry, centred subjects, mirrored halves, catalogue-perfect arrangement; white or coloured borders and frames; watermarks; oversaturation, HDR, heavy vignette, lens flare added for effect, fake bokeh shapes, tilted horizon unless stated, duplicated objects, extra fingers, warped or impossible instruments, smooth plastic skin or surfaces, illustration, painting or 3D render look.
```


## The harbour and the water

### 34. Canal at dusk from the loading door

File name: `34-canal-at-dusk-from-the-loading-door.jpg`. Used on: Marquee pills, Home, Rental, Tales, Contact, Services, Rooms, and 32 more pages. Generate at 3:2 (6000 x 4000 px).

It is cropped several ways: the narrowest crop keeps the middle 53% of the width; the widest crop keeps the middle 79% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost. Largest display is about 477 px wide.

```text
SUBJECT: The Kehrwiederfleet canal seen from the open loading door of the warehouse: dark green water, the red-brick warehouse wall opposite with copper-green hoist gables, one small barge moored, the door frame and an iron hoist hook in the near foreground. This photo is also shown as a tiny pill-shaped crop (about 2:1, the middle band of the frame) inside the scrolling word bands that read Aufnahme, Klangdesign, Feinschliff, Verleih, so the subject must be bold, simple and readable at thumbnail size, sitting in the middle horizontal band.

COMPOSITION: Looking out and down the canal at an angle at 28mm, the near door frame cutting the left edge, the barge left of centre in the middle band, the canal bending away to the right. It is cropped several ways: the narrowest crop keeps the middle 53% of the width; the widest crop keeps the middle 79% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost.

LIGHT AND COLOUR: Dusk, deep blue sky, a few warm window lights on the far wall reflected as broken streaks on the water. Overall tone runs from about #454A5A in the upper part of the frame to about #16171C in the lower part, so it matches the tinted placeholder it replaces.

STYLE: A real documentary photograph, as taken by a working editorial photographer on a full-frame camera with a prime lens, using only the light that is there. The place is Elbtonwerk, a working recording studio inside a nineteenth-century red-brick warehouse in Hamburg's Speicherstadt harbour district. Colour is warm and slightly muted: oak browns, brick reds, brass, mustard and cream against cool harbour greys and blues, with a true-to-life white balance, gentle contrast and open shadows that still hold detail. Texture is fine natural grain, real optical depth of field with a soft falloff, and honest surfaces: dust on gear, scuffed floorboards, fingerprints on metal, frayed cable ends, slightly uneven light.

REALISM: It must pass as an unretouched photograph with no sign of AI generation. Nothing staged, tidy or showroom-clean. No plastic, waxy or airbrushed surfaces, no glowing edges, no over-sharpening, no HDR, no teal-and-orange grade, no CGI or 3D-render look. Instruments and equipment are physically correct: right numbers of strings, keys, tuners, knobs and fingers, straight strings, cables that start and end somewhere, no melted or fused parts.

COMPOSITION RULE: Asymmetric and off-axis. Never a centred subject, mirrored halves, matching pairs, tidy rows or a straight-on one-point view. Include small real-life imperfections such as a crooked object, an uneven gap or a cable left on the floor.

PEOPLE: No people anywhere in the frame.

EDGE TO EDGE: The photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, caption, watermark, logo or signature, and it is not a photo of a printed or framed picture.

OUTPUT: aspect ratio 3:2, 6000 x 4000 pixels or the largest size available, highest quality setting, photorealistic, sharp where focused, no upscaling artefacts.

AVOID: any readable text, letters, numbers, brand names, logos or signage (objects that would carry text are blank, worn off or turned away); faces looking at the camera, visible faces, blurred-out faces, portraits or headshots; symmetry, centred subjects, mirrored halves, catalogue-perfect arrangement; white or coloured borders and frames; watermarks; oversaturation, HDR, heavy vignette, lens flare added for effect, fake bokeh shapes, tilted horizon unless stated, duplicated objects, extra fingers, warped or impossible instruments, smooth plastic skin or surfaces, illustration, painting or 3D render look.
```

### 35. Upright piano hanging from a winch above a canal

File name: `35-upright-piano-hanging-from-a-winch-above-a-canal.jpg`. Used on: Home, Tales, About, Tale page "klavier-per-schute". Generate at 1:1 (4096 x 4096 px).

It is cropped several ways: the narrowest crop keeps the middle 80% of the width; the widest crop keeps the middle 56% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost. Largest display is about 1325 px wide.

```text
SUBJECT: An upright piano wrapped in grey moving blankets and straps hanging from the iron hoist of a Speicherstadt warehouse gable, three floors above a canal, a flat barge moored below with two ropes.

COMPOSITION: From the opposite quay at 35mm looking up at an angle, the piano right of centre against the brick, the gable and hoist beam running off to the upper left, the barge low at the left edge. It is cropped several ways: the narrowest crop keeps the middle 80% of the width; the widest crop keeps the middle 56% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost.

LIGHT AND COLOUR: Overcast bright morning, soft light on brick, pale reflections in the water. Overall tone runs from about #B28C63 in the upper part of the frame to about #4A3524 in the lower part, so it matches the tinted placeholder it replaces.

STYLE: A real documentary photograph, as taken by a working editorial photographer on a full-frame camera with a prime lens, using only the light that is there. The place is Elbtonwerk, a working recording studio inside a nineteenth-century red-brick warehouse in Hamburg's Speicherstadt harbour district. Colour is warm and slightly muted: oak browns, brick reds, brass, mustard and cream against cool harbour greys and blues, with a true-to-life white balance, gentle contrast and open shadows that still hold detail. Texture is fine natural grain, real optical depth of field with a soft falloff, and honest surfaces: dust on gear, scuffed floorboards, fingerprints on metal, frayed cable ends, slightly uneven light.

REALISM: It must pass as an unretouched photograph with no sign of AI generation. Nothing staged, tidy or showroom-clean. No plastic, waxy or airbrushed surfaces, no glowing edges, no over-sharpening, no HDR, no teal-and-orange grade, no CGI or 3D-render look. Instruments and equipment are physically correct: right numbers of strings, keys, tuners, knobs and fingers, straight strings, cables that start and end somewhere, no melted or fused parts.

COMPOSITION RULE: Asymmetric and off-axis. Never a centred subject, mirrored halves, matching pairs, tidy rows or a straight-on one-point view. Include small real-life imperfections such as a crooked object, an uneven gap or a cable left on the floor.

PEOPLE: No people anywhere in the frame.

EDGE TO EDGE: The photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, caption, watermark, logo or signature, and it is not a photo of a printed or framed picture.

OUTPUT: aspect ratio 1:1, 4096 x 4096 pixels or the largest size available, highest quality setting, photorealistic, sharp where focused, no upscaling artefacts.

AVOID: any readable text, letters, numbers, brand names, logos or signage (objects that would carry text are blank, worn off or turned away); faces looking at the camera, visible faces, blurred-out faces, portraits or headshots; symmetry, centred subjects, mirrored halves, catalogue-perfect arrangement; white or coloured borders and frames; watermarks; oversaturation, HDR, heavy vignette, lens flare added for effect, fake bokeh shapes, tilted horizon unless stated, duplicated objects, extra fingers, warped or impossible instruments, smooth plastic skin or surfaces, illustration, painting or 3D render look.
```

### 36. Elbe at blue hour from the studio roof, cranes and moving water

File name: `36-elbe-at-blue-hour-from-the-studio-roof-cranes-and-moving-wat.jpg`. Used on: Footer background on every page, Story page "hafenfunk", Story page "lotsenlieder". Generate at 16:9 (5760 x 3240 px).

It is cropped several ways: the narrowest crop keeps the middle 20% of the width. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost. Largest display is about 1440 px wide.

```text
SUBJECT: The Elbe and the port of Hamburg at blue hour from a warehouse roof: copper roofs and brick gables in the foreground, the wide river, container cranes with working lights on the far bank, one ship moving.

COMPOSITION: At 35mm, horizon in the upper third and tilted roofs filling the lower left, the cranes grouped right of centre; the lower half is mostly dark water. This is a full-screen footer background under light text, so keep the upper two thirds dark and even. It is cropped several ways: the narrowest crop keeps the middle 20% of the width. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost.

LIGHT AND COLOUR: Twenty minutes after sunset, deep blue sky, small warm lights and their broken reflections on the water. Overall tone runs from about #454A5A in the upper part of the frame to about #16171C in the lower part, so it matches the tinted placeholder it replaces.

STYLE: A real documentary photograph, as taken by a working editorial photographer on a full-frame camera with a prime lens, using only the light that is there. The place is Elbtonwerk, a working recording studio inside a nineteenth-century red-brick warehouse in Hamburg's Speicherstadt harbour district. Colour is warm and slightly muted: oak browns, brick reds, brass, mustard and cream against cool harbour greys and blues, with a true-to-life white balance, gentle contrast and open shadows that still hold detail. Texture is fine natural grain, real optical depth of field with a soft falloff, and honest surfaces: dust on gear, scuffed floorboards, fingerprints on metal, frayed cable ends, slightly uneven light.

REALISM: It must pass as an unretouched photograph with no sign of AI generation. Nothing staged, tidy or showroom-clean. No plastic, waxy or airbrushed surfaces, no glowing edges, no over-sharpening, no HDR, no teal-and-orange grade, no CGI or 3D-render look. Instruments and equipment are physically correct: right numbers of strings, keys, tuners, knobs and fingers, straight strings, cables that start and end somewhere, no melted or fused parts.

COMPOSITION RULE: Asymmetric and off-axis. Never a centred subject, mirrored halves, matching pairs, tidy rows or a straight-on one-point view. Include small real-life imperfections such as a crooked object, an uneven gap or a cable left on the floor.

PEOPLE: No people anywhere in the frame.

EDGE TO EDGE: The photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, caption, watermark, logo or signature, and it is not a photo of a printed or framed picture.

OUTPUT: aspect ratio 16:9, 5760 x 3240 pixels or the largest size available, highest quality setting, photorealistic, sharp where focused, no upscaling artefacts.

AVOID: any readable text, letters, numbers, brand names, logos or signage (objects that would carry text are blank, worn off or turned away); faces looking at the camera, visible faces, blurred-out faces, portraits or headshots; symmetry, centred subjects, mirrored halves, catalogue-perfect arrangement; white or coloured borders and frames; watermarks; oversaturation, HDR, heavy vignette, lens flare added for effect, fake bokeh shapes, tilted horizon unless stated, duplicated objects, extra fingers, warped or impossible instruments, smooth plastic skin or surfaces, illustration, painting or 3D render look.
```

### 37. Harbour ferry passing at sunrise, seen from a window

File name: `37-harbour-ferry-passing-at-sunrise-seen-from-a-window.jpg`. Used on: Home, Services, Rooms, Rental, Stories, Tales, About, and 36 more pages. Generate at 1:1 (4096 x 4096 px).

It is cropped several ways: the narrowest crop keeps the middle 80% of the width; the widest crop keeps the middle 56% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost. Largest display is about 1325 px wide.

```text
SUBJECT: A white and green harbour ferry crossing the Elbe at sunrise, seen through an old steel-framed warehouse window with a chipped sill, a pair of drumsticks and a coffee cup on the sill.

COMPOSITION: At 35mm from inside and to the right of the window so the frame bars sit off-centre, the ferry small and left of centre. It is cropped several ways: the narrowest crop keeps the middle 80% of the width; the widest crop keeps the middle 56% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost.

LIGHT AND COLOUR: Low orange sun from the right flaring softly on the dusty glass, the room interior dark. Overall tone runs from about #8FA9C4 in the upper part of the frame to about #34465A in the lower part, so it matches the tinted placeholder it replaces.

STYLE: A real documentary photograph, as taken by a working editorial photographer on a full-frame camera with a prime lens, using only the light that is there. The place is Elbtonwerk, a working recording studio inside a nineteenth-century red-brick warehouse in Hamburg's Speicherstadt harbour district. Colour is warm and slightly muted: oak browns, brick reds, brass, mustard and cream against cool harbour greys and blues, with a true-to-life white balance, gentle contrast and open shadows that still hold detail. Texture is fine natural grain, real optical depth of field with a soft falloff, and honest surfaces: dust on gear, scuffed floorboards, fingerprints on metal, frayed cable ends, slightly uneven light.

REALISM: It must pass as an unretouched photograph with no sign of AI generation. Nothing staged, tidy or showroom-clean. No plastic, waxy or airbrushed surfaces, no glowing edges, no over-sharpening, no HDR, no teal-and-orange grade, no CGI or 3D-render look. Instruments and equipment are physically correct: right numbers of strings, keys, tuners, knobs and fingers, straight strings, cables that start and end somewhere, no melted or fused parts.

COMPOSITION RULE: Asymmetric and off-axis. Never a centred subject, mirrored halves, matching pairs, tidy rows or a straight-on one-point view. Include small real-life imperfections such as a crooked object, an uneven gap or a cable left on the floor.

PEOPLE: No people anywhere in the frame.

EDGE TO EDGE: The photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, caption, watermark, logo or signature, and it is not a photo of a printed or framed picture.

OUTPUT: aspect ratio 1:1, 4096 x 4096 pixels or the largest size available, highest quality setting, photorealistic, sharp where focused, no upscaling artefacts.

AVOID: any readable text, letters, numbers, brand names, logos or signage (objects that would carry text are blank, worn off or turned away); faces looking at the camera, visible faces, blurred-out faces, portraits or headshots; symmetry, centred subjects, mirrored halves, catalogue-perfect arrangement; white or coloured borders and frames; watermarks; oversaturation, HDR, heavy vignette, lens flare added for effect, fake bokeh shapes, tilted horizon unless stated, duplicated objects, extra fingers, warped or impossible instruments, smooth plastic skin or surfaces, illustration, painting or 3D render look.
```

### 38. Fog over the Elbe at Övelgönne

File name: `38-fog-over-the-elbe-at-ovelgonne.jpg`. Used on: Marquee pills, Home, Tales, Not found page, Tale page "nachtschicht", Services, Rooms, and 20 more pages. Generate at 3:2 (6000 x 4000 px).

It is cropped several ways: the narrowest crop keeps the middle 54% of the width; the widest crop keeps the middle 79% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost. Largest display is about 1325 px wide.

```text
SUBJECT: The river Elbe at Övelgönne in thick morning fog: grey-green water with slow ripples, a red channel buoy leaning in the current, the faint shape of a wooden jetty post, the far bank lost in white. This photo is also shown as a tiny pill-shaped crop (about 2:1, the middle band of the frame) inside the scrolling word bands that read Aufnahme, Klangdesign, Feinschliff, Verleih, so the subject must be bold, simple and readable at thumbnail size, sitting in the middle horizontal band.

COMPOSITION: From a low bank at 85mm, the buoy set left of centre in the middle band, the jetty post off to the right edge, nothing on the centre line. It is cropped several ways: the narrowest crop keeps the middle 54% of the width; the widest crop keeps the middle 79% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost.

LIGHT AND COLOUR: Flat, soft, cold dawn light, the fog glowing slightly brighter on the right where the sun is hidden. Overall tone runs from about #C4C7C5 in the upper part of the frame to about #6F7574 in the lower part, so it matches the tinted placeholder it replaces.

STYLE: A real documentary photograph, as taken by a working editorial photographer on a full-frame camera with a prime lens, using only the light that is there. The place is Elbtonwerk, a working recording studio inside a nineteenth-century red-brick warehouse in Hamburg's Speicherstadt harbour district. Colour is warm and slightly muted: oak browns, brick reds, brass, mustard and cream against cool harbour greys and blues, with a true-to-life white balance, gentle contrast and open shadows that still hold detail. Texture is fine natural grain, real optical depth of field with a soft falloff, and honest surfaces: dust on gear, scuffed floorboards, fingerprints on metal, frayed cable ends, slightly uneven light.

REALISM: It must pass as an unretouched photograph with no sign of AI generation. Nothing staged, tidy or showroom-clean. No plastic, waxy or airbrushed surfaces, no glowing edges, no over-sharpening, no HDR, no teal-and-orange grade, no CGI or 3D-render look. Instruments and equipment are physically correct: right numbers of strings, keys, tuners, knobs and fingers, straight strings, cables that start and end somewhere, no melted or fused parts.

COMPOSITION RULE: Asymmetric and off-axis. Never a centred subject, mirrored halves, matching pairs, tidy rows or a straight-on one-point view. Include small real-life imperfections such as a crooked object, an uneven gap or a cable left on the floor.

PEOPLE: No people anywhere in the frame.

EDGE TO EDGE: The photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, caption, watermark, logo or signature, and it is not a photo of a printed or framed picture.

OUTPUT: aspect ratio 3:2, 6000 x 4000 pixels or the largest size available, highest quality setting, photorealistic, sharp where focused, no upscaling artefacts.

AVOID: any readable text, letters, numbers, brand names, logos or signage (objects that would carry text are blank, worn off or turned away); faces looking at the camera, visible faces, blurred-out faces, portraits or headshots; symmetry, centred subjects, mirrored halves, catalogue-perfect arrangement; white or coloured borders and frames; watermarks; oversaturation, HDR, heavy vignette, lens flare added for effect, fake bokeh shapes, tilted horizon unless stated, duplicated objects, extra fingers, warped or impossible instruments, smooth plastic skin or surfaces, illustration, painting or 3D render look.
```

### 39. Pilot boat in fog on the Elbe

File name: `39-pilot-boat-in-fog-on-the-elbe.jpg`. Used on: Home, Stories, Not found page, Service page "aufnahme", Service page "klangdesign", Story page "nebelhorn". Generate at 3:2 (6000 x 4000 px).

It is cropped several ways: the narrowest crop keeps the middle 50% of the width; the widest crop keeps the middle 94% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost. Largest display is about 1440 px wide.

```text
SUBJECT: A small orange-and-black pilot boat pushing through thick fog on the Elbe, a low wake, one deck lamp lit, the dim outline of a channel marker far behind.

COMPOSITION: From a low quay at 85mm, the boat left of centre and heading out of frame to the left, a large calm area of fog and water on the right. This photo also fills the whole screen behind a heading, so keep the right half quiet and even. It is cropped several ways: the narrowest crop keeps the middle 50% of the width; the widest crop keeps the middle 94% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost.

LIGHT AND COLOUR: Cold pre-dawn light, the fog faintly lit from the right, the deck lamp a small warm point. Overall tone runs from about #454A5A in the upper part of the frame to about #16171C in the lower part, so it matches the tinted placeholder it replaces.

STYLE: A real documentary photograph, as taken by a working editorial photographer on a full-frame camera with a prime lens, using only the light that is there. The place is Elbtonwerk, a working recording studio inside a nineteenth-century red-brick warehouse in Hamburg's Speicherstadt harbour district. Colour is warm and slightly muted: oak browns, brick reds, brass, mustard and cream against cool harbour greys and blues, with a true-to-life white balance, gentle contrast and open shadows that still hold detail. Texture is fine natural grain, real optical depth of field with a soft falloff, and honest surfaces: dust on gear, scuffed floorboards, fingerprints on metal, frayed cable ends, slightly uneven light.

REALISM: It must pass as an unretouched photograph with no sign of AI generation. Nothing staged, tidy or showroom-clean. No plastic, waxy or airbrushed surfaces, no glowing edges, no over-sharpening, no HDR, no teal-and-orange grade, no CGI or 3D-render look. Instruments and equipment are physically correct: right numbers of strings, keys, tuners, knobs and fingers, straight strings, cables that start and end somewhere, no melted or fused parts.

COMPOSITION RULE: Asymmetric and off-axis. Never a centred subject, mirrored halves, matching pairs, tidy rows or a straight-on one-point view. Include small real-life imperfections such as a crooked object, an uneven gap or a cable left on the floor.

PEOPLE: No people anywhere in the frame.

EDGE TO EDGE: The photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, caption, watermark, logo or signature, and it is not a photo of a printed or framed picture.

OUTPUT: aspect ratio 3:2, 6000 x 4000 pixels or the largest size available, highest quality setting, photorealistic, sharp where focused, no upscaling artefacts.

AVOID: any readable text, letters, numbers, brand names, logos or signage (objects that would carry text are blank, worn off or turned away); faces looking at the camera, visible faces, blurred-out faces, portraits or headshots; symmetry, centred subjects, mirrored halves, catalogue-perfect arrangement; white or coloured borders and frames; watermarks; oversaturation, HDR, heavy vignette, lens flare added for effect, fake bokeh shapes, tilted horizon unless stated, duplicated objects, extra fingers, warped or impossible instruments, smooth plastic skin or surfaces, illustration, painting or 3D render look.
```

### 40. Lighthouse stair spiral seen from below

File name: `40-lighthouse-stair-spiral-seen-from-below.jpg`. Used on: Home, Stories, Service page "musikwerkstatt", Story page "tidewater". Generate at 1:1 (4096 x 4096 px).

It is cropped several ways: the narrowest crop keeps the middle 75% of the width; the widest crop keeps the middle 67% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost. Largest display is about 490 px wide.

```text
SUBJECT: The inside of an old North Sea lighthouse looking up an iron spiral staircase with worn treads and flaking white paint on the brick, a rope handrail, a small window part-way up.

COMPOSITION: From the bottom at 24mm, looking up but off the axis so the spiral centre sits upper left, the nearest steps large at lower right. It is cropped several ways: the narrowest crop keeps the middle 75% of the width; the widest crop keeps the middle 67% of the height. Keep the subject and anything important inside the middle half of the frame, slightly off centre, and let the outer parts be calm background that can be lost.

LIGHT AND COLOUR: Cold daylight falling from the lantern room above and from the one window, the lower wall dim. Overall tone runs from about #68775F in the upper part of the frame to about #232A22 in the lower part, so it matches the tinted placeholder it replaces.

STYLE: A real documentary photograph, as taken by a working editorial photographer on a full-frame camera with a prime lens, using only the light that is there. The place is Elbtonwerk, a working recording studio inside a nineteenth-century red-brick warehouse in Hamburg's Speicherstadt harbour district. Colour is warm and slightly muted: oak browns, brick reds, brass, mustard and cream against cool harbour greys and blues, with a true-to-life white balance, gentle contrast and open shadows that still hold detail. Texture is fine natural grain, real optical depth of field with a soft falloff, and honest surfaces: dust on gear, scuffed floorboards, fingerprints on metal, frayed cable ends, slightly uneven light.

REALISM: It must pass as an unretouched photograph with no sign of AI generation. Nothing staged, tidy or showroom-clean. No plastic, waxy or airbrushed surfaces, no glowing edges, no over-sharpening, no HDR, no teal-and-orange grade, no CGI or 3D-render look. Instruments and equipment are physically correct: right numbers of strings, keys, tuners, knobs and fingers, straight strings, cables that start and end somewhere, no melted or fused parts.

COMPOSITION RULE: Asymmetric and off-axis. Never a centred subject, mirrored halves, matching pairs, tidy rows or a straight-on one-point view. Include small real-life imperfections such as a crooked object, an uneven gap or a cable left on the floor.

PEOPLE: No people anywhere in the frame.

EDGE TO EDGE: The photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, caption, watermark, logo or signature, and it is not a photo of a printed or framed picture.

OUTPUT: aspect ratio 1:1, 4096 x 4096 pixels or the largest size available, highest quality setting, photorealistic, sharp where focused, no upscaling artefacts.

AVOID: any readable text, letters, numbers, brand names, logos or signage (objects that would carry text are blank, worn off or turned away); faces looking at the camera, visible faces, blurred-out faces, portraits or headshots; symmetry, centred subjects, mirrored halves, catalogue-perfect arrangement; white or coloured borders and frames; watermarks; oversaturation, HDR, heavy vignette, lens flare added for effect, fake bokeh shapes, tilted horizon unless stated, duplicated objects, extra fingers, warped or impossible instruments, smooth plastic skin or surfaces, illustration, painting or 3D render look.
```


## Cut-outs

### 41. Cut-out: vintage ribbon microphone

File name: `41-cut-out-vintage-ribbon-microphone.png`. Used on: Home. Generate at 2:3 (4000 x 6000 px).

Shown whole on its white background, never cropped.

```text
SUBJECT: A single vintage ribbon microphone from the 1950s, tall rounded pill-shaped body with a perforated chrome grille, worn satin-nickel finish with fine scratches and a small dent, on its yoke mount with a short length of stand thread. No cable.

COMPOSITION: Product cut-out: the microphone alone, upright but turned about 20 degrees to the left and tilted very slightly, filling about 85% of the frame height, on a pure white seamless background with no floor line so it can be cut out. This image is the one exception to the edge-to-edge rule: the white background is intended. 

LIGHT AND COLOUR: Soft daylight from the upper left with a gentle highlight down the grille and a faint natural shadow side; no hard studio speculars.

STYLE: A real documentary photograph, as taken by a working editorial photographer on a full-frame camera with a prime lens, using only the light that is there. The place is Elbtonwerk, a working recording studio inside a nineteenth-century red-brick warehouse in Hamburg's Speicherstadt harbour district. Colour is warm and slightly muted: oak browns, brick reds, brass, mustard and cream against cool harbour greys and blues, with a true-to-life white balance, gentle contrast and open shadows that still hold detail. Texture is fine natural grain, real optical depth of field with a soft falloff, and honest surfaces: dust on gear, scuffed floorboards, fingerprints on metal, frayed cable ends, slightly uneven light.

REALISM: It must pass as an unretouched photograph with no sign of AI generation. Nothing staged, tidy or showroom-clean. No plastic, waxy or airbrushed surfaces, no glowing edges, no over-sharpening, no HDR, no teal-and-orange grade, no CGI or 3D-render look. Instruments and equipment are physically correct: right numbers of strings, keys, tuners, knobs and fingers, straight strings, cables that start and end somewhere, no melted or fused parts.

PEOPLE: No people anywhere in the frame.

BACKGROUND: Only the object on a transparent or pure white seamless background, with no border, frame, caption, watermark, logo or signature, no props and no surface.

OUTPUT: aspect ratio 2:3, 4000 x 6000 pixels or the largest size available, highest quality setting, photorealistic, sharp where focused, no upscaling artefacts.

AVOID: any readable text, letters, numbers, brand names, logos or signage (objects that would carry text are blank, worn off or turned away); faces looking at the camera, visible faces, blurred-out faces, portraits or headshots; symmetry, centred subjects, mirrored halves, catalogue-perfect arrangement; white or coloured borders and frames; watermarks; oversaturation, HDR, heavy vignette, lens flare added for effect, fake bokeh shapes, tilted horizon unless stated, duplicated objects, extra fingers, warped or impossible instruments, smooth plastic skin or surfaces, illustration, painting or 3D render look.
```

### 42. Cut-out: mic

File name: `42-gear-mic.png`. Used on: floating object in the home hero, inner page heroes, call-to-action bands and several sections. Generate at 1:1 (2048 x 2048 px).

Shown whole, never cropped, at up to about 230 px wide.

```text
SUBJECT: Product cut-out for a floating object: a large-diaphragm studio condenser microphone with a mesh grille, matte dark body and a brass badge without lettering, in its shock mount, no stand. Real, used, with small scratches and dust; nothing else in the picture.

COMPOSITION: The object alone, seen from a three-quarter angle and rotated about 15 to 25 degrees so it is not square to the camera, filling about 85% of the frame, on a transparent background (or pure white seamless with no floor line if transparency is not available). This image is an exception to the edge-to-edge rule: the empty background is intended. 

LIGHT AND COLOUR: Soft daylight from the upper left, one gentle highlight, a natural shadow side on the object itself and no cast shadow on the background.

STYLE: A real documentary photograph, as taken by a working editorial photographer on a full-frame camera with a prime lens, using only the light that is there. The place is Elbtonwerk, a working recording studio inside a nineteenth-century red-brick warehouse in Hamburg's Speicherstadt harbour district. Colour is warm and slightly muted: oak browns, brick reds, brass, mustard and cream against cool harbour greys and blues, with a true-to-life white balance, gentle contrast and open shadows that still hold detail. Texture is fine natural grain, real optical depth of field with a soft falloff, and honest surfaces: dust on gear, scuffed floorboards, fingerprints on metal, frayed cable ends, slightly uneven light.

REALISM: It must pass as an unretouched photograph with no sign of AI generation. Nothing staged, tidy or showroom-clean. No plastic, waxy or airbrushed surfaces, no glowing edges, no over-sharpening, no HDR, no teal-and-orange grade, no CGI or 3D-render look. Instruments and equipment are physically correct: right numbers of strings, keys, tuners, knobs and fingers, straight strings, cables that start and end somewhere, no melted or fused parts.

PEOPLE: No people anywhere in the frame.

BACKGROUND: Only the object on a transparent or pure white seamless background, with no border, frame, caption, watermark, logo or signature, no props and no surface.

OUTPUT: aspect ratio 1:1, 2048 x 2048 pixels or the largest size available, highest quality setting, photorealistic, sharp where focused, PNG with transparency.

AVOID: any readable text, letters, numbers, brand names, logos or signage (objects that would carry text are blank, worn off or turned away); faces looking at the camera, visible faces, blurred-out faces, portraits or headshots; symmetry, centred subjects, mirrored halves, catalogue-perfect arrangement; white or coloured borders and frames; watermarks; oversaturation, HDR, heavy vignette, lens flare added for effect, fake bokeh shapes, tilted horizon unless stated, duplicated objects, extra fingers, warped or impossible instruments, smooth plastic skin or surfaces, illustration, painting or 3D render look.
```

### 43. Cut-out: headphones

File name: `43-gear-headphones.png`. Used on: floating object in the home hero, inner page heroes, call-to-action bands and several sections. Generate at 1:1 (2048 x 2048 px).

Shown whole, never cropped, at up to about 230 px wide.

```text
SUBJECT: Product cut-out for a floating object: a pair of closed-back studio headphones with a worn leather headband, dark earcups and a short coiled cable. Real, used, with small scratches and dust; nothing else in the picture.

COMPOSITION: The object alone, seen from a three-quarter angle and rotated about 15 to 25 degrees so it is not square to the camera, filling about 85% of the frame, on a transparent background (or pure white seamless with no floor line if transparency is not available). This image is an exception to the edge-to-edge rule: the empty background is intended. 

LIGHT AND COLOUR: Soft daylight from the upper left, one gentle highlight, a natural shadow side on the object itself and no cast shadow on the background.

STYLE: A real documentary photograph, as taken by a working editorial photographer on a full-frame camera with a prime lens, using only the light that is there. The place is Elbtonwerk, a working recording studio inside a nineteenth-century red-brick warehouse in Hamburg's Speicherstadt harbour district. Colour is warm and slightly muted: oak browns, brick reds, brass, mustard and cream against cool harbour greys and blues, with a true-to-life white balance, gentle contrast and open shadows that still hold detail. Texture is fine natural grain, real optical depth of field with a soft falloff, and honest surfaces: dust on gear, scuffed floorboards, fingerprints on metal, frayed cable ends, slightly uneven light.

REALISM: It must pass as an unretouched photograph with no sign of AI generation. Nothing staged, tidy or showroom-clean. No plastic, waxy or airbrushed surfaces, no glowing edges, no over-sharpening, no HDR, no teal-and-orange grade, no CGI or 3D-render look. Instruments and equipment are physically correct: right numbers of strings, keys, tuners, knobs and fingers, straight strings, cables that start and end somewhere, no melted or fused parts.

PEOPLE: No people anywhere in the frame.

BACKGROUND: Only the object on a transparent or pure white seamless background, with no border, frame, caption, watermark, logo or signature, no props and no surface.

OUTPUT: aspect ratio 1:1, 2048 x 2048 pixels or the largest size available, highest quality setting, photorealistic, sharp where focused, PNG with transparency.

AVOID: any readable text, letters, numbers, brand names, logos or signage (objects that would carry text are blank, worn off or turned away); faces looking at the camera, visible faces, blurred-out faces, portraits or headshots; symmetry, centred subjects, mirrored halves, catalogue-perfect arrangement; white or coloured borders and frames; watermarks; oversaturation, HDR, heavy vignette, lens flare added for effect, fake bokeh shapes, tilted horizon unless stated, duplicated objects, extra fingers, warped or impossible instruments, smooth plastic skin or surfaces, illustration, painting or 3D render look.
```

### 44. Cut-out: cable

File name: `44-gear-cable.png`. Used on: floating object in the home hero, inner page heroes, call-to-action bands and several sections. Generate at 1:1 (2048 x 2048 px).

Shown whole, never cropped, at up to about 230 px wide.

```text
SUBJECT: Product cut-out for a floating object: a loosely coiled instrument cable with two straight quarter-inch jack plugs, one loop slipping out. Real, used, with small scratches and dust; nothing else in the picture.

COMPOSITION: The object alone, seen from a three-quarter angle and rotated about 15 to 25 degrees so it is not square to the camera, filling about 85% of the frame, on a transparent background (or pure white seamless with no floor line if transparency is not available). This image is an exception to the edge-to-edge rule: the empty background is intended. 

LIGHT AND COLOUR: Soft daylight from the upper left, one gentle highlight, a natural shadow side on the object itself and no cast shadow on the background.

STYLE: A real documentary photograph, as taken by a working editorial photographer on a full-frame camera with a prime lens, using only the light that is there. The place is Elbtonwerk, a working recording studio inside a nineteenth-century red-brick warehouse in Hamburg's Speicherstadt harbour district. Colour is warm and slightly muted: oak browns, brick reds, brass, mustard and cream against cool harbour greys and blues, with a true-to-life white balance, gentle contrast and open shadows that still hold detail. Texture is fine natural grain, real optical depth of field with a soft falloff, and honest surfaces: dust on gear, scuffed floorboards, fingerprints on metal, frayed cable ends, slightly uneven light.

REALISM: It must pass as an unretouched photograph with no sign of AI generation. Nothing staged, tidy or showroom-clean. No plastic, waxy or airbrushed surfaces, no glowing edges, no over-sharpening, no HDR, no teal-and-orange grade, no CGI or 3D-render look. Instruments and equipment are physically correct: right numbers of strings, keys, tuners, knobs and fingers, straight strings, cables that start and end somewhere, no melted or fused parts.

PEOPLE: No people anywhere in the frame.

BACKGROUND: Only the object on a transparent or pure white seamless background, with no border, frame, caption, watermark, logo or signature, no props and no surface.

OUTPUT: aspect ratio 1:1, 2048 x 2048 pixels or the largest size available, highest quality setting, photorealistic, sharp where focused, PNG with transparency.

AVOID: any readable text, letters, numbers, brand names, logos or signage (objects that would carry text are blank, worn off or turned away); faces looking at the camera, visible faces, blurred-out faces, portraits or headshots; symmetry, centred subjects, mirrored halves, catalogue-perfect arrangement; white or coloured borders and frames; watermarks; oversaturation, HDR, heavy vignette, lens flare added for effect, fake bokeh shapes, tilted horizon unless stated, duplicated objects, extra fingers, warped or impossible instruments, smooth plastic skin or surfaces, illustration, painting or 3D render look.
```

### 45. Cut-out: knob

File name: `45-gear-knob.png`. Used on: floating object in the home hero, inner page heroes, call-to-action bands and several sections. Generate at 1:1 (2048 x 2048 px).

Shown whole, never cropped, at up to about 230 px wide.

```text
SUBJECT: Product cut-out for a floating object: a single large black bakelite rotary knob with a metal skirt, an indicator line and a short shaft. Real, used, with small scratches and dust; nothing else in the picture.

COMPOSITION: The object alone, seen from a three-quarter angle and rotated about 15 to 25 degrees so it is not square to the camera, filling about 85% of the frame, on a transparent background (or pure white seamless with no floor line if transparency is not available). This image is an exception to the edge-to-edge rule: the empty background is intended. 

LIGHT AND COLOUR: Soft daylight from the upper left, one gentle highlight, a natural shadow side on the object itself and no cast shadow on the background.

STYLE: A real documentary photograph, as taken by a working editorial photographer on a full-frame camera with a prime lens, using only the light that is there. The place is Elbtonwerk, a working recording studio inside a nineteenth-century red-brick warehouse in Hamburg's Speicherstadt harbour district. Colour is warm and slightly muted: oak browns, brick reds, brass, mustard and cream against cool harbour greys and blues, with a true-to-life white balance, gentle contrast and open shadows that still hold detail. Texture is fine natural grain, real optical depth of field with a soft falloff, and honest surfaces: dust on gear, scuffed floorboards, fingerprints on metal, frayed cable ends, slightly uneven light.

REALISM: It must pass as an unretouched photograph with no sign of AI generation. Nothing staged, tidy or showroom-clean. No plastic, waxy or airbrushed surfaces, no glowing edges, no over-sharpening, no HDR, no teal-and-orange grade, no CGI or 3D-render look. Instruments and equipment are physically correct: right numbers of strings, keys, tuners, knobs and fingers, straight strings, cables that start and end somewhere, no melted or fused parts.

PEOPLE: No people anywhere in the frame.

BACKGROUND: Only the object on a transparent or pure white seamless background, with no border, frame, caption, watermark, logo or signature, no props and no surface.

OUTPUT: aspect ratio 1:1, 2048 x 2048 pixels or the largest size available, highest quality setting, photorealistic, sharp where focused, PNG with transparency.

AVOID: any readable text, letters, numbers, brand names, logos or signage (objects that would carry text are blank, worn off or turned away); faces looking at the camera, visible faces, blurred-out faces, portraits or headshots; symmetry, centred subjects, mirrored halves, catalogue-perfect arrangement; white or coloured borders and frames; watermarks; oversaturation, HDR, heavy vignette, lens flare added for effect, fake bokeh shapes, tilted horizon unless stated, duplicated objects, extra fingers, warped or impossible instruments, smooth plastic skin or surfaces, illustration, painting or 3D render look.
```

### 46. Cut-out: vu

File name: `46-gear-vu.png`. Used on: floating object in the home hero, inner page heroes, call-to-action bands and several sections. Generate at 1:1 (2048 x 2048 px).

Shown whole, never cropped, at up to about 230 px wide.

```text
SUBJECT: Product cut-out for a floating object: a rectangular analogue VU meter in a black housing with a cream dial, a needle near the red zone and no brand name. Real, used, with small scratches and dust; nothing else in the picture.

COMPOSITION: The object alone, seen from a three-quarter angle and rotated about 15 to 25 degrees so it is not square to the camera, filling about 85% of the frame, on a transparent background (or pure white seamless with no floor line if transparency is not available). This image is an exception to the edge-to-edge rule: the empty background is intended. 

LIGHT AND COLOUR: Soft daylight from the upper left, one gentle highlight, a natural shadow side on the object itself and no cast shadow on the background.

STYLE: A real documentary photograph, as taken by a working editorial photographer on a full-frame camera with a prime lens, using only the light that is there. The place is Elbtonwerk, a working recording studio inside a nineteenth-century red-brick warehouse in Hamburg's Speicherstadt harbour district. Colour is warm and slightly muted: oak browns, brick reds, brass, mustard and cream against cool harbour greys and blues, with a true-to-life white balance, gentle contrast and open shadows that still hold detail. Texture is fine natural grain, real optical depth of field with a soft falloff, and honest surfaces: dust on gear, scuffed floorboards, fingerprints on metal, frayed cable ends, slightly uneven light.

REALISM: It must pass as an unretouched photograph with no sign of AI generation. Nothing staged, tidy or showroom-clean. No plastic, waxy or airbrushed surfaces, no glowing edges, no over-sharpening, no HDR, no teal-and-orange grade, no CGI or 3D-render look. Instruments and equipment are physically correct: right numbers of strings, keys, tuners, knobs and fingers, straight strings, cables that start and end somewhere, no melted or fused parts.

PEOPLE: No people anywhere in the frame.

BACKGROUND: Only the object on a transparent or pure white seamless background, with no border, frame, caption, watermark, logo or signature, no props and no surface.

OUTPUT: aspect ratio 1:1, 2048 x 2048 pixels or the largest size available, highest quality setting, photorealistic, sharp where focused, PNG with transparency.

AVOID: any readable text, letters, numbers, brand names, logos or signage (objects that would carry text are blank, worn off or turned away); faces looking at the camera, visible faces, blurred-out faces, portraits or headshots; symmetry, centred subjects, mirrored halves, catalogue-perfect arrangement; white or coloured borders and frames; watermarks; oversaturation, HDR, heavy vignette, lens flare added for effect, fake bokeh shapes, tilted horizon unless stated, duplicated objects, extra fingers, warped or impossible instruments, smooth plastic skin or surfaces, illustration, painting or 3D render look.
```

### 47. Cut-out: reel

File name: `47-gear-reel.png`. Used on: floating object in the home hero, inner page heroes, call-to-action bands and several sections. Generate at 1:1 (2048 x 2048 px).

Shown whole, never cropped, at up to about 230 px wide.

```text
SUBJECT: Product cut-out for a floating object: a 10.5-inch metal tape reel with three cut-outs, wound two-thirds full of brown tape, a tail of tape hanging free. Real, used, with small scratches and dust; nothing else in the picture.

COMPOSITION: The object alone, seen from a three-quarter angle and rotated about 15 to 25 degrees so it is not square to the camera, filling about 85% of the frame, on a transparent background (or pure white seamless with no floor line if transparency is not available). This image is an exception to the edge-to-edge rule: the empty background is intended. 

LIGHT AND COLOUR: Soft daylight from the upper left, one gentle highlight, a natural shadow side on the object itself and no cast shadow on the background.

STYLE: A real documentary photograph, as taken by a working editorial photographer on a full-frame camera with a prime lens, using only the light that is there. The place is Elbtonwerk, a working recording studio inside a nineteenth-century red-brick warehouse in Hamburg's Speicherstadt harbour district. Colour is warm and slightly muted: oak browns, brick reds, brass, mustard and cream against cool harbour greys and blues, with a true-to-life white balance, gentle contrast and open shadows that still hold detail. Texture is fine natural grain, real optical depth of field with a soft falloff, and honest surfaces: dust on gear, scuffed floorboards, fingerprints on metal, frayed cable ends, slightly uneven light.

REALISM: It must pass as an unretouched photograph with no sign of AI generation. Nothing staged, tidy or showroom-clean. No plastic, waxy or airbrushed surfaces, no glowing edges, no over-sharpening, no HDR, no teal-and-orange grade, no CGI or 3D-render look. Instruments and equipment are physically correct: right numbers of strings, keys, tuners, knobs and fingers, straight strings, cables that start and end somewhere, no melted or fused parts.

PEOPLE: No people anywhere in the frame.

BACKGROUND: Only the object on a transparent or pure white seamless background, with no border, frame, caption, watermark, logo or signature, no props and no surface.

OUTPUT: aspect ratio 1:1, 2048 x 2048 pixels or the largest size available, highest quality setting, photorealistic, sharp where focused, PNG with transparency.

AVOID: any readable text, letters, numbers, brand names, logos or signage (objects that would carry text are blank, worn off or turned away); faces looking at the camera, visible faces, blurred-out faces, portraits or headshots; symmetry, centred subjects, mirrored halves, catalogue-perfect arrangement; white or coloured borders and frames; watermarks; oversaturation, HDR, heavy vignette, lens flare added for effect, fake bokeh shapes, tilted horizon unless stated, duplicated objects, extra fingers, warped or impossible instruments, smooth plastic skin or surfaces, illustration, painting or 3D render look.
```

### 48. Cut-out: synth

File name: `48-gear-synth.png`. Used on: floating object in the home hero, inner page heroes, call-to-action bands and several sections. Generate at 1:1 (2048 x 2048 px).

Shown whole, never cropped, at up to about 230 px wide.

```text
SUBJECT: Product cut-out for a floating object: a small 1980s analogue synthesizer with a three-octave keyboard and a panel of knobs and sliders, no readable lettering. Real, used, with small scratches and dust; nothing else in the picture.

COMPOSITION: The object alone, seen from a three-quarter angle and rotated about 15 to 25 degrees so it is not square to the camera, filling about 85% of the frame, on a transparent background (or pure white seamless with no floor line if transparency is not available). This image is an exception to the edge-to-edge rule: the empty background is intended. 

LIGHT AND COLOUR: Soft daylight from the upper left, one gentle highlight, a natural shadow side on the object itself and no cast shadow on the background.

STYLE: A real documentary photograph, as taken by a working editorial photographer on a full-frame camera with a prime lens, using only the light that is there. The place is Elbtonwerk, a working recording studio inside a nineteenth-century red-brick warehouse in Hamburg's Speicherstadt harbour district. Colour is warm and slightly muted: oak browns, brick reds, brass, mustard and cream against cool harbour greys and blues, with a true-to-life white balance, gentle contrast and open shadows that still hold detail. Texture is fine natural grain, real optical depth of field with a soft falloff, and honest surfaces: dust on gear, scuffed floorboards, fingerprints on metal, frayed cable ends, slightly uneven light.

REALISM: It must pass as an unretouched photograph with no sign of AI generation. Nothing staged, tidy or showroom-clean. No plastic, waxy or airbrushed surfaces, no glowing edges, no over-sharpening, no HDR, no teal-and-orange grade, no CGI or 3D-render look. Instruments and equipment are physically correct: right numbers of strings, keys, tuners, knobs and fingers, straight strings, cables that start and end somewhere, no melted or fused parts.

PEOPLE: No people anywhere in the frame.

BACKGROUND: Only the object on a transparent or pure white seamless background, with no border, frame, caption, watermark, logo or signature, no props and no surface.

OUTPUT: aspect ratio 1:1, 2048 x 2048 pixels or the largest size available, highest quality setting, photorealistic, sharp where focused, PNG with transparency.

AVOID: any readable text, letters, numbers, brand names, logos or signage (objects that would carry text are blank, worn off or turned away); faces looking at the camera, visible faces, blurred-out faces, portraits or headshots; symmetry, centred subjects, mirrored halves, catalogue-perfect arrangement; white or coloured borders and frames; watermarks; oversaturation, HDR, heavy vignette, lens flare added for effect, fake bokeh shapes, tilted horizon unless stated, duplicated objects, extra fingers, warped or impossible instruments, smooth plastic skin or surfaces, illustration, painting or 3D render look.
```

### 49. Cut-out: guitar

File name: `49-gear-guitar.png`. Used on: floating object in the home hero, inner page heroes, call-to-action bands and several sections. Generate at 1:1 (2048 x 2048 px).

Shown whole, never cropped, at up to about 230 px wide.

```text
SUBJECT: Product cut-out for a floating object: a hollow-body electric guitar in faded sunburst with f-holes, six strings and six tuners. Real, used, with small scratches and dust; nothing else in the picture.

COMPOSITION: The object alone, seen from a three-quarter angle and rotated about 15 to 25 degrees so it is not square to the camera, filling about 85% of the frame, on a transparent background (or pure white seamless with no floor line if transparency is not available). This image is an exception to the edge-to-edge rule: the empty background is intended. 

LIGHT AND COLOUR: Soft daylight from the upper left, one gentle highlight, a natural shadow side on the object itself and no cast shadow on the background.

STYLE: A real documentary photograph, as taken by a working editorial photographer on a full-frame camera with a prime lens, using only the light that is there. The place is Elbtonwerk, a working recording studio inside a nineteenth-century red-brick warehouse in Hamburg's Speicherstadt harbour district. Colour is warm and slightly muted: oak browns, brick reds, brass, mustard and cream against cool harbour greys and blues, with a true-to-life white balance, gentle contrast and open shadows that still hold detail. Texture is fine natural grain, real optical depth of field with a soft falloff, and honest surfaces: dust on gear, scuffed floorboards, fingerprints on metal, frayed cable ends, slightly uneven light.

REALISM: It must pass as an unretouched photograph with no sign of AI generation. Nothing staged, tidy or showroom-clean. No plastic, waxy or airbrushed surfaces, no glowing edges, no over-sharpening, no HDR, no teal-and-orange grade, no CGI or 3D-render look. Instruments and equipment are physically correct: right numbers of strings, keys, tuners, knobs and fingers, straight strings, cables that start and end somewhere, no melted or fused parts.

PEOPLE: No people anywhere in the frame.

BACKGROUND: Only the object on a transparent or pure white seamless background, with no border, frame, caption, watermark, logo or signature, no props and no surface.

OUTPUT: aspect ratio 1:1, 2048 x 2048 pixels or the largest size available, highest quality setting, photorealistic, sharp where focused, PNG with transparency.

AVOID: any readable text, letters, numbers, brand names, logos or signage (objects that would carry text are blank, worn off or turned away); faces looking at the camera, visible faces, blurred-out faces, portraits or headshots; symmetry, centred subjects, mirrored halves, catalogue-perfect arrangement; white or coloured borders and frames; watermarks; oversaturation, HDR, heavy vignette, lens flare added for effect, fake bokeh shapes, tilted horizon unless stated, duplicated objects, extra fingers, warped or impossible instruments, smooth plastic skin or surfaces, illustration, painting or 3D render look.
```

### 50. Cut-out: sticks

File name: `50-gear-sticks.png`. Used on: floating object in the home hero, inner page heroes, call-to-action bands and several sections. Generate at 1:1 (2048 x 2048 px).

Shown whole, never cropped, at up to about 230 px wide.

```text
SUBJECT: Product cut-out for a floating object: a pair of used hickory drumsticks with chewed tips, lying crossed unevenly. Real, used, with small scratches and dust; nothing else in the picture.

COMPOSITION: The object alone, seen from a three-quarter angle and rotated about 15 to 25 degrees so it is not square to the camera, filling about 85% of the frame, on a transparent background (or pure white seamless with no floor line if transparency is not available). This image is an exception to the edge-to-edge rule: the empty background is intended. 

LIGHT AND COLOUR: Soft daylight from the upper left, one gentle highlight, a natural shadow side on the object itself and no cast shadow on the background.

STYLE: A real documentary photograph, as taken by a working editorial photographer on a full-frame camera with a prime lens, using only the light that is there. The place is Elbtonwerk, a working recording studio inside a nineteenth-century red-brick warehouse in Hamburg's Speicherstadt harbour district. Colour is warm and slightly muted: oak browns, brick reds, brass, mustard and cream against cool harbour greys and blues, with a true-to-life white balance, gentle contrast and open shadows that still hold detail. Texture is fine natural grain, real optical depth of field with a soft falloff, and honest surfaces: dust on gear, scuffed floorboards, fingerprints on metal, frayed cable ends, slightly uneven light.

REALISM: It must pass as an unretouched photograph with no sign of AI generation. Nothing staged, tidy or showroom-clean. No plastic, waxy or airbrushed surfaces, no glowing edges, no over-sharpening, no HDR, no teal-and-orange grade, no CGI or 3D-render look. Instruments and equipment are physically correct: right numbers of strings, keys, tuners, knobs and fingers, straight strings, cables that start and end somewhere, no melted or fused parts.

PEOPLE: No people anywhere in the frame.

BACKGROUND: Only the object on a transparent or pure white seamless background, with no border, frame, caption, watermark, logo or signature, no props and no surface.

OUTPUT: aspect ratio 1:1, 2048 x 2048 pixels or the largest size available, highest quality setting, photorealistic, sharp where focused, PNG with transparency.

AVOID: any readable text, letters, numbers, brand names, logos or signage (objects that would carry text are blank, worn off or turned away); faces looking at the camera, visible faces, blurred-out faces, portraits or headshots; symmetry, centred subjects, mirrored halves, catalogue-perfect arrangement; white or coloured borders and frames; watermarks; oversaturation, HDR, heavy vignette, lens flare added for effect, fake bokeh shapes, tilted horizon unless stated, duplicated objects, extra fingers, warped or impossible instruments, smooth plastic skin or surfaces, illustration, painting or 3D render look.
```
