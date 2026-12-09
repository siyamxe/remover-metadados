# Metadata Remover, Design System, v4

Suno plus Miro only, from the two design files the user re-uploaded:
DESIGN__3.md (Suno) and DESIGN__1.md (Miro). Original layout, invented
from those two systems. This file supersedes the v3 design doc.

## v4 polish (v4p): premium, visibly working, super clean

User feedback: the tool looked underdeveloped, with no visible sign it
was working. So the tool flow is now one straight line, and every
stage is visible: drop a file, see a short scanning shimmer with a
"Reading file" state, press one Process button, watch an animated
progress bar with a live percentage and a 5 step checklist that lights
up in order (Reading file, Finding metadata, Stripping fields,
Verifying clean copy, Ready to download), watch the Before count
animate down to After 0, see the file card turn green with a success
pop, and the Download button fades and slides in. The bar only
reaches 100% when the last step is done. Calm, premium, no loud
colours, reduced motion respected.

Removed in v4p: the header search pill and its script, the header
Upload a file button (desktop and mobile menu), Quick presets, the
Output format selector and canvas conversion, the Customize Filename
input and live preview, share buttons and the 5 star feedback box
(those two lived only in the Space preview, never in this repo).
Cleaning is now always byte level, pixels untouched, download name is
always the original name plus _clean with the same extension. Kept:
dropzone, file name and size, What's in your file, per field toggles
EXIF / XMP / IPTC / ICC, Preserve original quality, one Process
button, Download, Metadata Backup as JSON, 0/3 daily counter.

## What came from Suno

- Dark mode: canvas #0a0a0a, surface #171717, elevated #1f1f1f, ink
  white, muted #a3a3a3, pink #ec4899 scarce, only for badges and the
  featured border, success #22c55e, border #262626.
- Editorial serif headlines weight 300. Pp Editorial New and Pp Neue
  Montreal are licensed, so they are NOT used: Fraunces (free,
  bundled locally via @fontsource/fraunces) is the serif substitute,
  Inter Variable (bundled locally via @fontsource-variable/inter) is
  the body face. No Google Fonts, no CDN font requests.
- White pill primary button with dark text in dark mode, dark pill
  secondary. Cards 1rem radius, generous padding, no drop shadows,
  no pure black.
- Centred serif hero with a pink badge and generous vertical space.
  No atmospheric gradient wash: the hero is flat canvas.
- Steps as centred pill tabs, in the Suno toggle-control spirit.

## What came from Miro

- Light mode: white canvas #ffffff, surface #f7f8fa, ink #1c1c1e,
  black pill primary CTA #1c1c1e with white text, yellow #ffd02f
  ONLY for the shield wordmark and yellow tag pills, never as a
  standard CTA, brand blue #4262ff only for inline links and
  selection borders, pastel feature cards rose #ffd8f4, teal light
  #c3faf5, coral light #ffc6c6, yellow #fff4c4, all 28px radius,
  hairline borders #e0e2e8, other cards 16px radius, Inter as the
  Roobert PRO fallback, pill buttons 9999px.
- Top nav: yellow shield wordmark left, search pill in the middle,
  links, black pill CTA right.
- Miro comparison table of what each file type carries.
- FAQ accordion, dark CTA banner (rounded 32px, #1c1c1e, white pill
  button), massive dark footer #1c1c1e with multi-column links.

## The v4 layout, original

- Miro top nav, then a Suno hero (serif headline, pink badge), then
  the tool in a Miro card base with a dashed dropzone and a black
  pill Select button (white pill in dark mode), then a row of three
  pastel feature cards (rose, teal, yellow) saying what goes out,
  what stays, and where it stays, then steps as centred pill tabs,
  then the comparison table, then About, then FAQ, then the dark
  CTA banner, then the massive dark footer.
- Theme toggle in the header, saved to localStorage, system
  preference as the default. Light is Miro, dark is Suno, same
  layout in both.

## What was deleted from v3

- Layout, Header, Footer, HomePage, ToolPage, HowTo, Benefits:
  all rewritten from scratch. Faq kept its structure, restyled to
  serif headings.
- The whole TryWebKits copy: centred blue hero with the last word
  in blue, blue numbered step circles, the 6-card Why grid, the
  2 by 2 Unique Features grid, the Data Security lavender card, the
  See It In Action browser-frame mock, You May Also Like with its
  SMART PICKS pill, both carousels, the blue top bar with Categories,
  Resources, and Extensions dropdowns, and the light blue accent
  #2563eb as the primary colour.
- The v2 leftovers that v3 had already removed stay removed: no
  dark teal app nav, no split workspace with file table plus right
  sidebar, no teal banner, no warm cream background, no Resize PNG
  centred white tool card, no black-and-red lab layout from the
  Space repair.
- Google Fonts links removed from Layout. Fonts are bundled locally.

## What was kept from v3

- The tool engine in src/components/MetadataTool.astro, untouched
  except for UI class names: byte level JPEG, PNG, and WebP EXIF,
  XMP, IPTC, GPS strip, PDF via pdf-lib bundled from npm (no CDN,
  no runtime fetch), tested JPEG 10 fields to 0, PDF 8 fields to 0,
  pixels identical. Per field toggles, Quick presets (Remove all,
  Sensitive only, Keep ICC profile), Metadata Backup as JSON,
  Preserve original quality, Output format, Customize Filename,
  Success box with Before and After counts, 0/3 daily counter.
  Toggle polarity: ON means that segment is removed.
- 25 pages, 5 locales pt lead then en, es, fr, de, per locale
  homepage, tools hub, Remove Metadata from Image, Remove PDF
  Metadata, View Metadata (video view only, no clean claim), 404
  and 500, hreflang reciprocal, multilingual sitemap, GTM
  GTM-MN4R7SQD, contact hello@removermetadadosonline.com only,
  never the personal Gmail, zero long dashes in visible copy in
  any language, no video removal.
- The favicon was already a yellow shield on a yellow tile, which
  now matches the Miro wordmark exactly, so it was kept as is.

## Honest limits, built into the design

- The dropzone formats line lists only formats the tool actually
  accepts: JPEG, PNG, WebP on the image tool, PDF on the PDF tool.
  HEIC, AVIF, TIFF, GIF, MP4, and MOV are not accepted in Phase 1,
  so they are not listed.
- The size line says up to 25 MB, the real engine limit.
- The only external request on a page is the required GTM snippet.
  Fonts are local, the tool engine is local, there is no CDN
  pdf-lib, no Google Fonts, no web font fetch of any kind.
- Preset meanings: Remove all strips every segment. Sensitive only
  strips EXIF, XMP, and IPTC and keeps the ICC profile, since colour
  is not sensitive. Keep ICC profile strips EXIF only and keeps XMP,
  IPTC, and the ICC profile.
- Per format toggle availability: PDF has no ICC profile, so its ICC
  toggle is disabled; WebP has no IPTC segment, so its IPTC toggle
  is disabled. For PDF, EXIF covers the creation and modification
  dates, IPTC covers the Info dict author fields, and XMP covers the
  metadata stream.
- The footer social icons are decorative only. There are no social
  profiles to link to yet.
- The header search filters the three real tools only. It never
  invents results.

## Why this look

The user rejected the v3 TryWebKits copy as a 100 percent copy, and
rejected the black-and-red lab layout that replaced it, then
re-uploaded the Suno and Miro design files and said to use those.
So v4 is exactly those two systems, combined, with an original
layout that belongs to neither reference tool site. The engine did
not change, only the skin and the layout.
