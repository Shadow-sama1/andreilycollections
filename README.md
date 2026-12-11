# Andreily Collections

A refined, single-page fashion storefront built with Astro, TypeScript, and plain CSS. The main order path is WhatsApp; the optional enquiry form forwards to a webhook when configured.

## Setup

```powershell
npm install
Copy-Item .env.example .env
npm run dev
```

Set `SITE_URL` to the canonical production origin. To receive enquiries, configure `ENQUIRY_WEBHOOK_URL` as an HTTPS endpoint that accepts a JSON `POST` with `name`, `contact`, and `message`. When no webhook is set, the form explains that visitors should use WhatsApp instead.

## Brand assets and contact details

- Replace `public/logo.svg` with the supplied wordmark, keeping the file path or updating its references.
- Replace `public/preloader.svg` with a small logo mark; it appears on every page load. The file is preloaded.
- The palette lives in `src/styles/tokens.css`. Swap `--accent: #b08d57` for `--accent-alt: #b5654a` to use terracotta.
- Update the WhatsApp number and default greeting in `src/config/site.ts`. The current number (`2348000000000`) is a placeholder and must be replaced before launch.
- Update `instagramUrl` and `areaServed` in that same config with the brand's real profile and service area.
- Replace the clearly named sample campaign photos in `src/assets/images/` (Unsplash samples) with brand-owned or licensed photographs, retaining their filenames or updating the imports in `src/pages/index.astro`. Recommended source sizes: hero 2200×1600px, collection images 1200×1500px, statement 2000×1100px. Replace `public/images/andreily-social.jpg` with a 1200×630px social-sharing image.
- Replace `public/favicon.svg`, `public/favicon-32.png`, and `public/apple-touch-icon.png` when providing final brand artwork.

The self-hosted Cormorant Garamond and Jost fonts are installed from Fontsource. The responsive campaign `<Picture />` elements generate AVIF/WebP variants through Astro's Vercel image service.

## Build and deploy

```sh
npm run check
npm run build
```

Deploy the project to Vercel with the repository's root as the project root. Add `SITE_URL` and (optionally) `ENQUIRY_WEBHOOK_URL` to the Vercel environment variables for the required deployment environments. The Vercel adapter serves the enquiry endpoint and optimized images; the sitemap integration generates `sitemap-index.xml`.
