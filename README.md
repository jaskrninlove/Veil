# VEIL

**VEIL** is a small fictional psychological-horror web experience built around a single ritual-like wish interface and a persistent 24-hour cycle.

> Entertainment only. VEIL does not grant wishes, predict events, cause harm, or affect anything outside the browser.

## Features

- Dark, mobile-first iOS-inspired interface
- Hold-to-submit wish interaction
- Persistent fictional 24-hour cycle using `localStorage`
- Subtle glitch, grain, scanline, vignette, and ritual animations
- Local wish archive
- Responsive layout and reduced-motion support
- No account, backend, camera, microphone, contacts, or location access
- Installable web-app metadata and favicon/app icons

## Project structure

```text
veil/
├─ index.html
├─ manifest.webmanifest
├─ README.md
├─ .gitignore
├─ assets/
│  └─ icons/
│     ├─ favicon.svg
│     ├─ apple-touch-icon.png
│     ├─ icon-192.png
│     └─ icon-512.png
└─ src/
   ├─ css/
   │  └─ styles.css
   └─ js/
      └─ app.js
```

## Run locally

VEIL is a static project. You can open `index.html` directly, or serve the folder with any simple static server.

Example with Python:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080`.

## Deploy

The project can be deployed directly to GitHub Pages, Vercel, Netlify, Cloudflare Pages, or any static hosting provider. No build command is required.

## Privacy

Wish text and cycle state are stored only in the current browser via `localStorage`. The project does not transmit that data anywhere.

## License / usage

This repository contains an original fictional interface concept. Add your preferred license before distributing or accepting outside contributions.
