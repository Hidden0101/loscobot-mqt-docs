# LoscoBot MQT docs

The site at https://mqt.loscobot.eu: instructions for people who put LoscoBot MQT links in the restock pings of their Discord monitors.

Built with Astro + Starlight into plain static files. No server code, no login, no data kept.

## Editing a page

- Pages: `src/content/docs/` (Markdown / MDX), one file per page.
- Link builder: `src/components/LinkBuilder.astro`.
- Drawn Discord ping: `src/components/DiscordPing.astro`.
- Sidebar: `astro.config.mjs`.
- Screenshots of the MQT screen: `public/images/app/`.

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

The example links use real product pages (Kith, BSTN, ASOS, FNAC, MediaMarkt). Products go away: when one does, replace it in `src/content/docs/sites.md`, `src/components/LinkBuilder.astro` (`EX`), `src/components/DiscordPing.astro` and the code examples in `src/content/docs/discord.mdx`. The Amazon example has a placeholder ASIN (`B0XXXXXXXX`).
