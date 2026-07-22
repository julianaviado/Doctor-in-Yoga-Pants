# Doctor in Yoga Pants

Marketing site for [doctorinyogapants.com](https://doctorinyogapants.com/), rebuilt from the original Framer export into hand-maintained static files.

## Structure

| File | Purpose |
| --- | --- |
| `index.html` | Semantic, single-page markup for every section (hero → footer) |
| `styles.css` | Design tokens, layout, components, responsive breakpoints, reduced-motion support |
| `script.js` | Mobile nav, marquee tickers, patient-story carousel, intake-form validation, scroll-reveal |
| `assets/` | Site-owned images, video, and fonts (see below) |

## Assets

`index.html` and `styles.css` reference local files under `assets/`:

```
assets/
├── images/   # photos, logos, favicons
├── video/    # hero.mp4
├── fonts/    # PP Neue Montreal (woff2)
├── manifest.tsv        # local path → original Framer CDN URL
└── download-assets.sh  # fetches every asset into place
```

The binaries are **not** committed. Populate them once, from any machine with
network access to `framerusercontent.com`:

```sh
./assets/download-assets.sh
```

That reads `manifest.tsv` and downloads all 32 assets to their local paths.
Inter is still loaded from Google Fonts.

## Running locally

No build step — after downloading assets, serve the folder with any static server:

```sh
python3 -m http.server 8000
```

## Notes

- The intake form validates client-side but is not wired to a backend yet — see the `TODO` in `script.js` to connect it to your form service.
- Accessibility: skip link, landmark regions, labeled form controls, keyboard-operable carousel and accordion, `prefers-reduced-motion` support throughout.
