# LoscoBot MQT docs

The site at https://mqt.loscobot.eu: the format of the MQT link for Discord monitor pings, and the `site=` / `url=` value of each site.

Built with Astro + Starlight into plain static files. No server code, no login, no data kept.

## Editing

- The pages: `src/content/docs/index.md` (Link format) and `src/content/docs/sites.md` (Sites).
- Sidebar and the redirect of an old address: `astro.config.mjs`.

Documented parameters: `site`, `url`, `sizes`, and for Amazon `country`, `offer`.

Edit a file on GitHub (pencil icon) or locally, then commit to `main`.

## Publishing

Every push to `main` runs the "Deploy to GitHub Pages" workflow (`.github/workflows/deploy.yml`): it builds the site and publishes it on GitHub Pages. `public/CNAME` keeps the custom domain `mqt.loscobot.eu`.

## Building locally

Needs Node 18.20 or newer (built with Node 22).

```
npm ci
npm run dev      (local preview)
npm run build    (writes dist/)
```

## Example products

The example links use real products taken on 2026-12-07 (Kith, BSTN, ASOS, FNAC, MediaMarkt, Amazon IT). Products go away: when one does, replace it in `src/content/docs/sites.md`.
