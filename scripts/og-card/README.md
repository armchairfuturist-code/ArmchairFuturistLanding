# Open Graph card

`public/og-card.png` is the 1200×630 link preview. `card.html` uses the homepage’s paper, type, and tangle-to-line illustration. It loads the same self-hosted WOFF2 fonts.

Run `npm run og:card` to regenerate. The renderer uses `OG_CHROME`, the Playwright cache, or Chromium on `PATH`, and downsamples with ImageMagick. Commit the PNG. CI does not render it.

`src/app/layout.tsx` names the card in the Open Graph and Twitter metadata. The old `/opengraph-image` path still redirects to it.
