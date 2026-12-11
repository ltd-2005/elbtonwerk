# Loose photos

The built photos live in `public/photos/` and are listed in `src/assets/photos.json` (see the README, "Photos and how
they load"). A file dropped here instead, named as in `docs/image-prompts.md`, is used as is at a single size, and
wins over the built version until it is run through `tools/make-photos.py`. The leading number is optional.
