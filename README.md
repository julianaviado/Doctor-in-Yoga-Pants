# Doctor in Yoga Pants

Marketing site for [doctorinyogapants.com](https://doctorinyogapants.com/), rebuilt from the original Framer export into hand-maintained static files.

## Structure

| File | Purpose |
| --- | --- |
| `index.html` | Semantic, single-page markup for every section (hero → footer) |
| `styles.css` | Design tokens, layout, components, responsive breakpoints, reduced-motion support |
| `script.js` | Mobile nav, marquee tickers, patient-story carousel, intake-form validation, scroll-reveal |

Images, video, and the PP Neue Montreal fonts are served from the original Framer CDN (`framerusercontent.com`); Inter is loaded from Google Fonts. No build step — open `index.html` or serve the folder with any static server:

```sh
python3 -m http.server 8000
```

## Notes

- The intake form validates client-side but is not wired to a backend yet — see the `TODO` in `script.js` to connect it to your form service.
- Accessibility: skip link, landmark regions, labeled form controls, keyboard-operable carousel and accordion, `prefers-reduced-motion` support throughout.
