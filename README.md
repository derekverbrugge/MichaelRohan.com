# MichaelRohan.com

Original, responsive one-page portfolio. No dependencies or build process.

## Live website

[View MichaelRohan.com](https://derekverbrugge.github.io/MichaelRohan.com/)

## Preview
Run `python3 -m http.server 8000` from this folder, then open http://localhost:8000. The page also opens directly from index.html, using static navigation fallbacks when browser security blocks local fragment loading.

## Publishing notes
- Confirm the supplied biographical claims (including revenue, valuation, fundraising and personal roles) and photo publication permissions.
- The unverified global lowest-cost claim is intentionally omitted; add it only with substantiation and a clear comparison basis.
- Header and footer are separate HTML fragments, with in-page fallbacks to keep navigation accessible without JavaScript and during direct file preview. Update both fallbacks and fragments when changing navigation.
- Deploy the contents of this directory to the chosen hosting provider. Canonical and indexing files assume https://michaelrohan.com/. Check domain configuration and HTTPS before making it public.

## Images
- `assets/hero-galaxy.webp` — original AI-generated spiral galaxy hero background, optimized for loading performance.
- `assets/michael-rohan-hero-final.webp` — approved final transparent hero with corrected Royal Canadian Mint silver bar.
- `assets/michael-rohan-hero-final-social.webp` — matching opaque portrait used for social and structured-data previews.
- `assets/michael-rohan-leaning-portrait.webp` — approved transparent experience-section cutout.
- `assets/michael-rohan-community-landscape.webp` — community section photograph.
- `assets/michael-rohan-with-column.webp` — alternate full-body cutout, retained for future layouts.

Original photographs remain in the assets directory. The replacement assets are retouched images supplied in the site revision.
