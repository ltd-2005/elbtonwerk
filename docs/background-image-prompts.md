# Elbtonwerk background image prompts

Seven images. Six are textures that replace the drawn background patterns, one is the footer photo.
Every prompt stands alone. Headings match the class or caption used in the code, so each file drops into one slot.

**How to get a consistent set**
- Generate the four studio textures (02 to 05) with the same camera paragraph, which is repeated word for word in each prompt.
- Make 01 first and check it tiles: offset it by half its width and height in any editor and look for a seam.
- Generate at 2x, then downscale. Save as WebP (quality 80) and AVIF (quality 58).
- Midjourney: add `--ar 1:1 --style raw --tile --no text, logo, watermark` to the textures and `--ar 16:9 --style raw` to the footer.
- Use a new seed for each image.

| Code | Where | What | Final size |
| --- | --- | --- | --- |
| 01 | Page background, every page | Paper and felt texture, tiling | 1024 x 1024 |
| 02 | `tx-weave` sections (dark stretches) | Speaker grille cloth | 1024 x 1024 |
| 03 | `tx-dots` sections | Perforated acoustic panel | 1024 x 1024 |
| 04 | `tx-check` sections (booking, FAQ, contact) | Kitchen-table check cloth | 1024 x 1024 |
| 05 | `tx-slats` sections | Oak acoustic slats | 1024 x 1024 |
| 06 | `tx-rings` sections | Tape reel surface, concentric | 1024 x 1024 |
| 07 | Footer | Elbe at blue hour from the studio roof | 3840 x 2160 |

Make 01 and 07 first.

---

### 01. Paper and felt texture
Used on: the page background on every page, under the grain. Generate at 1:1.
```text
Seamless tileable texture photograph of warm light-grey wool felt pressed into heavy unbleached paper, seen straight on. Fine short fibres, very soft mottling, no folds, no stains, no pattern. Shot macro, camera parallel to the surface, soft raking window light from the upper left, very low contrast. Colour from about #E6E3DE to #D9D5CE, even across the whole frame so it tiles without a visible seam. Believable as a real photograph, calm documentary look, no HDR, no vignetting. Output: 1:1, 4096 x 4096 pixels, highest quality.
Avoid: text, letters, logos, watermarks, borders, visible repeats, dark spots, vignetting, oversaturation, CGI look, AI artefacts.
```

### 02. Speaker grille cloth
Used on: every section with `tx-weave` (the dark stretches: acoustics, plans, values, map). Generate at 1:1.
```text
Seamless tileable texture photograph of black-brown speaker grille cloth, a tight open weave with tiny gaps where light passes, seen straight on. Shot macro, camera parallel to the surface, soft raking window light from the upper left, low contrast. Colour from about #1F2022 to #2A2B2F with faint warm threads. Even across the frame so it tiles without a seam. Believable as a real photograph, no HDR, no vignetting. Output: 1:1, 4096 x 4096 pixels, highest quality.
Avoid: text, logos, watermarks, borders, moire, visible repeats, CGI look, AI artefacts.
```

### 03. Perforated acoustic panel
Used on: `tx-dots` sections (studio numbers, room availability, item detail, pricing cards). Generate at 1:1.
```text
Seamless tileable texture photograph of a pale grey painted perforated acoustic panel, small round holes in an even grid about 20 holes across the frame, matte paint with slight brush texture. Shot macro, camera parallel to the surface, soft raking window light from the upper left, low contrast. Colour around #DAD6CF with soft shadows inside the holes. Even across the frame so it tiles without a seam. Believable as a real photograph, no HDR, no vignetting. Output: 1:1, 4096 x 4096 pixels, highest quality.
Avoid: text, logos, screws, edges of the panel, visible repeats, CGI look, AI artefacts.
```

### 04. Kitchen-table check cloth
Used on: `tx-check` sections (booking form, Verleih questions, contact). Generate at 1:1.
```text
Seamless tileable texture photograph of a washed cotton tablecloth with a large soft mustard and off-white check, squares about one eighth of the frame wide, slightly faded from use, a few soft creases. Shot from directly above, camera parallel to the surface, soft raking window light from the upper left, low contrast. Colours: mustard around #D5A649 softened toward #E2D3B0, off-white around #E7E3DC. Even across the frame so it tiles without a seam. Believable as a real photograph, no HDR, no vignetting. Output: 1:1, 4096 x 4096 pixels, highest quality.
Avoid: text, logos, plates, crumbs, hard folds, visible repeats, oversaturation, CGI look, AI artefacts.
```

### 05. Oak acoustic slats
Used on: `tx-slats` sections (process line, room gear list, story text). Generate at 1:1.
```text
Seamless tileable texture photograph of vertical light oak acoustic slats on dark felt, slats about 22 mm wide with 8 mm gaps, straight vertical grain, matte oil finish. Shot straight on, camera parallel to the wall, soft raking window light from the left, low contrast. Colour from about #CBB79A on the wood to #3A332C in the gaps. Even across the frame so it tiles without a seam. Believable as a real photograph, no HDR, no vignetting, verticals perfectly straight. Output: 1:1, 4096 x 4096 pixels, highest quality.
Avoid: text, logos, screws, knots, tilted lines, visible repeats, CGI look, AI artefacts.
```

### 06. Tape reel surface
Used on: `tx-rings` sections (before and after mixing, the timeline). Generate at 1:1.
```text
Close photograph of the face of a full reel of brown magnetic recording tape, fine concentric rings filling the frame, the hub out of frame to the upper right so the rings curve gently across the image. Shot macro, camera parallel to the tape surface, soft raking window light from the upper left, low contrast. Colour from about #6B5442 to #3E3027 with a soft satin sheen. Believable as a real photograph, no HDR, no vignetting. Output: 1:1, 4096 x 4096 pixels, highest quality.
Avoid: text, logos, the reel's metal flange, dust, scratches, CGI look, AI artefacts.
```

### 07. Elbe at blue hour from the studio roof, cranes and moving water
Used on: the footer background on every page. Generate at 16:9.
```text
Documentary photograph of the river Elbe in Hamburg at blue hour, seen from a warehouse roof in the Speicherstadt: dark water filling the lower half with long streaks of warm light from the far bank, harbour cranes as small silhouettes on the horizon, a deep blue sky fading to violet. Shot from about 20 metres up with a 35 mm lens, horizon in the upper third, calm and wide. The centre of the frame stays quiet and fairly dark so large white lettering can sit across it. Colour from about #454A5A at the top to #16171C at the bottom, with a few warm #E9C796 reflections. Natural light only, believable as a real photograph, low contrast, fine grain, no HDR, no long-exposure blur on the sky. No people anywhere. Output: 16:9, 5760 x 3240 pixels, highest quality.
Avoid: text, signage, logos, watermarks, the Elbphilharmonie as the main subject, drones, boats in the centre, flare, vignetting, tilted horizon, oversaturation, teal and orange grading, CGI look, AI artefacts.
```
