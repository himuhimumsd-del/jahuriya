# Jahuriya Welcome Page Asset Pack

This package contains supporting artwork and a background for the existing Jahuriya HTML/CSS/JavaScript welcome page. The full logo and tagline are intentionally not duplicated: reuse the approved brand files already in the project.

## Included
- `assets/illustrations/jahuriya-hero-illustration.png` — transparent character illustration extracted from the provided mobile reference image. It preserves the original three-character artwork, but because the screenshot was flattened, fine edge segmentation should be visually checked over the final background.
- `assets/backgrounds/jahuriya-page-background.svg` — background-only scalable vector; no text, logo, buttons or characters.
- `assets/decorations/` — footer wave, sparkle and heart outline.
- `assets/icons/` — verified, lock and games line icons.
- `docs/ANTIGRAVITY-IMPLEMENTATION-PROMPT.md` — copy/paste implementation prompt.
- `docs/background-and-assets.css` — starter design tokens and example background/image rules. Merge carefully into existing CSS after inspecting the project.

## Notes
- The hero PNG uses an alpha channel. Check it on both light and dark temporary backgrounds before final deployment.
- The extracted hero image is taken from the user-provided flattened screenshot; it is a practical cutout, not an original layered source file.
- The SVG background is editable and scales cleanly. For variable page heights, consider applying the gradient layers with CSS rather than stretching the SVG.
- Do not treat sample/fake avatars or member counts in the reference screenshot as production data. Use real data or omit them.
