---
name: testing-portfolio-hero
description: Run browser and production checks for the Next.js portfolio collage hero.
---

## Environment
- Repo is Carlosmehta/bhaskar-dev; the local checkout may be named bhaskar.dev.
- Activate Node before npm: `export NVM_DIR="$HOME/.nvm" && . "$NVM_DIR/nvm.sh"`.
- Run `npm run dev` on port 3000; check for an existing server before starting another.
- No backend, authentication, environment configuration, or secrets are required.
- For production parity, stop dev, run `npm run build && npm run start`, then reload the browser. A dev page left open during server shutdown can log expected HMR connection errors; distinguish these from errors on the fresh production load.

## Browser checks
- `/` mounts Hero, Navbar, CustomCursor, and SVG paper filters.
- Check 1440, 1024, 768, and 375 CSS-pixel widths; notes appear at 1024+, cursor at 768+.
- Validate all 12 letter scraps visually and compare document scrollWidth with innerWidth.
- Validate real font use with CDP CSS.getPlatformFontsForNode (Anton for scraps, Caveat for notes), not only computed font-family.
- Hover a scrap and a link separately: scraps lift/rotate, links enlarge the cursor ring.
- The logo's #home target should scroll to top. Other section anchors may be placeholders; inspect current section IDs before expecting navigation.
- Instrument entrance animation before a browser reload if screenshots alone miss transient states. CDP Page.addScriptToEvaluateOnNewDocument requires Page.enable and a retained connection.

## Devin Secrets Needed
None.
