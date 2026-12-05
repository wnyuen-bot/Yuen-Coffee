# Yuen Company — Coffee makes you fresh

A production-ready single-page brand site built with **React 18**, **Vite** and **Tailwind CSS 3**.
"Calm mornings" — an editorial night-sky aesthetic inspired by premium wellness
landing pages: deep navy (`#0A1226`), roast-gold (`#F0C244`), warm cream (`#F2EFE9`),
a giant moon sphere and a star field. Playfair Display (italic serif) for display type,
Inter for headings/UI, Manrope for body — no custom CSS beyond the Tailwind directives.

## Quick start

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # serve the production build locally
```

## Testing

Functional checks run the production preview through Playwright at
375 / 768 / 1280 px (36 checks: rendering, reveals, counters, nav, form,
fonts, SEO, a11y basics). Locally they drive system Edge/Chrome; in CI
they use bundled Chromium.

```bash
npm test          # functional checks (server must be running on :4173)
npm run test:visual   # + full-page screenshot diffs vs scripts/screenshots/
```

Visual baselines are Windows-rendered PNGs, committed in
`scripts/screenshots/`. Pixel diffs over 0.1% fail and write a
`*-diff.png`. After an intentional design change, regenerate them:

```bash
rm -r scripts/screenshots && npm run test:visual
```

CI (`.github/workflows/ci.yml`) installs Chromium, builds, serves the
production bundle and runs the functional suite on every push/PR.

## Deploying

Pushes to `main` automatically deploy to **GitHub Pages** after checks
pass — built with `--base=/Yuen-Coffee/` and published at:

```
https://wnyuen-bot.github.io/Yuen-Coffee/
```

The Pages source must be set to "GitHub Actions" (the workflow enables
this on first run; if it fails, set it manually under repo
*Settings → Pages*).

## Structure

```
index.html                 Meta, fonts, favicon
src/
  main.jsx                 Entry point
  App.jsx                  Section composition + skip link
  index.css                Tailwind directives only
  hooks/
    useCounter.js          Animated counter (IntersectionObserver + rAF)
  components/
    Container.jsx          Max-width page container
    Reveal.jsx             Scroll-reveal wrapper (respects prefers-reduced-motion)
    SectionHeading.jsx     Eyebrow + heading + lead, consistent across sections
    BrandMark.jsx          Logo mark (inline SVG)
    Navbar.jsx             Fixed nav, blur-on-scroll, mobile menu
    Hero.jsx               Above-the-fold headline, CTAs, ambient glow
    Story.jsx              Brand story + beliefs
    Stats.jsx              Animated counters
    Services.jsx           6-service grid with hover micro-interactions
    Culture.jsx            Three sourcing principles
    Testimonials.jsx       Social proof
    CtaBanner.jsx          Mid-page conversion banner
    Contact.jsx            Contact form (validated, simulated submit) + details
    Footer.jsx             Footer nav, repeated CTA, socials
```

## Notes

- The contact form is front-end only; wire `handleSubmit` in `Contact.jsx`
  to your API or a form service.
- All motion is gated behind `prefers-reduced-motion`.
