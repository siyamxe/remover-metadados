# Metadata Remover

Free in browser metadata remover, remove metadata from images (JPG,
PNG, WebP) and PDFs, and view the metadata a file carries, with no
uploads, no sign up, and no watermark. Files never leave the device.
Byte level lossless cleaning for images, Info dict and XMP stripping
for PDFs, and a before and after proof on every tool page.

**Domain:** https://removermetadadosonline.com (not bought yet at the
time of this build; `site` in `astro.config.mjs` already points there)
**Lead locale:** pt (Brazil), then en, es, fr, de.
**Contact:** hello@removermetadadosonline.com (primary), GitHub Issues
(secondary). No personal Gmail anywhere on the site.

## Stack

- [Astro](https://astro.build) 5, static site, real multi-page routing
- [Tailwind CSS](https://tailwindcss.com) 3 via `@astrojs/tailwind`
- `@astrojs/sitemap` for `sitemap-index.xml`, with i18n hreflang
- The tool itself is vanilla client side JS in
  `src/components/MetadataTool.astro`, plus `pdf-lib` for PDF cleaning.
  No server, no upload, ever.
- Dark mode via Tailwind's `class` strategy + a pre-paint inline script.
  Dark first, light mode is warm cream #f5f1ea, see DESIGN.md.
  Teal #0f9aa8 is the primary CTA, yellow only for the wordmark and
  badges, pink scarce, red only for GPS/C2PA warnings.
- GTM container `GTM-MN4R7SQD` in `src/layouts/Layout.astro`, same
  container as Resize PNG, so GA4 works when deployed.
- Free limit: 3 free files a day, no sign up, in every locale.

## Commands

| Command           | Action                                        |
| ----------------- | --------------------------------------------- |
| `npm install`     | Install dependencies                          |
| `npm run dev`     | Start the dev server at `localhost:4321`      |
| `npm run build`   | Build the production site to `dist/`          |
| `npm run preview` | Preview the production build locally          |

## Structure

```
public/            favicon.svg, robots.txt, og.png
src/
  layouts/         Layout.astro (head, meta, GTM, dark-first theme script, Header/Footer)
  components/      Header (AppNav), Footer, MetadataTool (the tool),
                   HomePage, ToolPage, HowTo (4 steps), Benefits (3 cards),
                   Faq (left aligned accordion)
                   AboutTool and ToolAbout were deleted in v2, inlined into
                   HomePage and ToolPage.
  i18n/            dict.ts (locale helpers), toolui.ts (tool UI strings)
  i18n/content/    types.ts + pt.ts, en.ts, es.ts, fr.ts, de.ts
  pages/           index (pt), 404, 500
  pages/en|es|fr|de/  index, tools/index, tools/remove-image-metadata,
                      tools/remove-pdf-metadata, tools/view-metadata
  pages/tools/     index, remove-image-metadata, remove-pdf-metadata,
                   view-metadata (pt, at the root)
```

Phase 1 is 25 money pages (5 pages x 5 locales) plus 404 and 500.
Content pages (Guide, FAQ, About, Formats, Contact, Privacy, Terms)
are Phase 2 and are not in this repo yet. Privacy and Terms appear in
the footer only as plain text marked as coming soon.

V2 rebuild: the chrome and page sections are a hybrid of Metadata2Go
(page skeleton and section order) and AI Metadata Cleaner (tool
workspace flow and warm cream light mode), dark first with teal
#0f9aa8 as the primary CTA. See DESIGN.md.

## Deploy

Do NOT deploy yet. Preview first, user approves next. When approved:
run `npm run build` and publish `dist/` to any static host, or deploy
with `npx wrangler deploy` (see `wrangler.toml`) to Cloudflare at
removermetadadosonline.com. The www to root 301 is a Cloudflare rule,
set it when the domain is bought, not in code. Every page is a real
directory with its own `index.html`, so clean URLs work out of the box.
