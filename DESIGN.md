# Metadata Remover, Design System, v5f

## v5f: black and luxury blue

User feedback: "add luxury blue as well, so the color is black and blue"

- Colours are now BLACK AND LUXURY BLUE, not black only and not
  violet. Black stays the primary colour: primary buttons, CTA
  panel, footer, headings, and the featured panel are black
  (white buttons in dark mode). Luxury blue is the second accent:
  light mode sapphire #0b2a6b, highlights #1d4ed8 / #2563eb;
  dark mode the same sapphire family brightened for contrast to
  #3b82f6 / #60a5fa, because #0b2a6b is too dark to read on a
  black canvas. Blue is used for links, the serif italic accent
  word in the hero H1 (the last word of the H1 in every locale),
  the progress bar, step dots and checkmarks, the success box,
  the per-field toggles, the shield tiles in the header and
  footer, the cursor ring, the dropzone hover/focus border, and
  focus outlines. The favicon is a black #000000 tile with a blue
  #2563eb shield. No violet, no purple, no iris #5a4bd1 /
  #a79bfa, no forest green, no clay, no warm paper.
- Light mode is the default, always, as in v5e. The init script
  applies only a stored choice before first paint, the system
  dark setting is never followed, and the header toggle persists
  the choice. Unlimited, free, no sign up, no daily limit, no
  size limit shown, as in v5d/v5e.

# Metadata Remover, Design System, v5e (superseded by v5f above)

## v5e: black monochrome colours, light mode default, unlimited free use

User feedback: "and chage the color to black instead of purple"

- Colours are now BLACK MONOCHROME, not violet. The layout,
  spacing, typography, 1px rules, 8px corners, custom cursor,
  and magnetic buttons are kept from v5 (editorial-inspired
  layout only), but every colour value changed. Light: cool
  canvas #f4f6f4, slate navy ink #101828, muted slate #475467,
  accent black #000000, hover #111111, white text on black
  buttons. Dark: deep black canvas #0a0a0a, surface #171717,
  ink #f5f5f5, accent white #ffffff, black text on white
  buttons. The featured panel is black #000000 in both modes.
  The old violet values #5a4bd1 and #a79bfa, the forest
  #0e6b4a, mint #34d399 / #4ade80, pine #0a1f18, warm paper
  #f6f1e9 / #f5f1e8 / #faf7f0, clay #c96442, and warm ink
  #1b1917 are gone from src, dist, the favicon (now a black
  #000000 tile with a white shield), and this file, except
  where this section names them as the removed values. Token
  names in the code (cta, accent, mint, success) are legacy
  names only; their values are now black in light mode and
  white in dark mode. The only red left is the functional GPS
  warning, which is a warning, not an accent.
- Light mode is the default, always. The init script in <head>
  applies the stored choice before first paint so there is no
  flash of the wrong theme, but the system dark setting is
  never followed: only a stored choice under localStorage
  mr-theme from the header moon/sun toggle (and a text toggle
  in the mobile menu) can turn dark on. Tailwind darkMode is
  'class', so the .dark class on <html> drives every dark:
  variant, and the theme-color meta is updated on every
  toggle. All text, cards, dropzone, buttons, toggles, progress
  bar, steps, footer, and cursor were checked readable in both
  modes.
- Unlimited, free, no sign up, no daily limit, no size limit
  shown. See v5d below for the removal details.

# Metadata Remover, Design System, v5d (superseded by v5e above)

## v5d: original violet colours, light mode default, unlimited free use

User feedback: the daily limit line was never the user's idea,
it came from a reference video's counter and was never approved,
so it is gone completely. The site also stays in light mode
by default.

- Colours are now an ORIGINAL iris violet system, not Anthropic
  and not the forest green of v5c, which is superseded here.
  The layout, spacing, typography, 1px rules, 8px corners,
  custom cursor, and magnetic buttons are kept from v5
  (editorial-inspired layout only), but every colour value
  changed. Light: cool slate canvas #f5f6fa, deep violet navy
  ink #171738, muted violet slate #4a4a69, iris violet accent
  #5a4bd1, light violet #a79bfa for highlights only. Dark:
  deep violet canvas #131126, surface #181636, ink #eeeefc,
  iris violet accent #a79bfa. No clay, no coral, no orange,
  no warm paper, no pink, no forest green. The old warm paper
  #f6f1e9 / #f5f1e8 / #faf7f0, clay #c96442, warm ink #1b1917 /
  #111111, forest #0e6b4a, mint #34d399 / #4ade80, and pine
  #0a1f18 are gone from src, dist, the favicon (now a violet
  #5a4bd1 tile with a slate shield), and this file, except
  where this section names them as the removed values.
- Light mode is the default, always. The init script in <head>
  applies the stored choice before first paint so there is no
  flash of the wrong theme, but the system dark setting is
  never followed: only a stored choice under localStorage
  mr-theme from the header moon/sun toggle (and a text toggle
  in the mobile menu) can turn dark on. Tailwind darkMode is
  'class', so the .dark class on <html> drives every dark:
  variant, and the theme-color meta is updated on every
  toggle. All text, cards, dropzone, buttons, toggles, progress
  bar, steps, footer, and cursor were checked readable in both
  modes; the featured panel stays deep violet in both modes
  via its own variables.
- Unlimited, free, no sign up, no daily limit. Every mention
  of the daily limit, the daily counter UI, and the daily
  counter logic (localStorage mrDaily, the process button lock)
  is deleted from src, i18n in all 5 locales, DESIGN.md, and
  README.md. The closing CTA now reads "Free, no sign up."
  only. The tool page meta line now reads Free, In your
  browser, Unlimited.
- No size limit is shown anywhere. The dropzone size line
  and the over-limit note are deleted, and the engine size cap
  in the tool script is removed with them. Do not reintroduce
  a MB limit without the user asking for one.

# Metadata Remover, Design System, v5 (superseded by v5d above)

Anthropic only, from the design file the user supplied:
DESIGN__2.md (anthropic.com). Original layout, invented from that
system. This file supersedes the v4 design doc. The v5 working tree
was committed locally as 73b59e8 during the rebuild; the small
button-display fix after that commit is uncommitted in the working
tree. Nothing was pushed, deployed, or bought from this task.

## What came from Anthropic (DESIGN__2.md)

DESIGN__2.md publishes measurements but no colour tokens and no
font-family names, so the values below are substitutes, chosen to
reproduce the observed low-chroma relationship, and are labelled as
such. They are not claimed to be Anthropic tokens.

- Character: calm, editorial, unhurried. Warm paper-like field,
  light warm-neutral canvas, near-black text, restrained colour,
  no saturated gradients, no dense SaaS panels, no shadows, flat
  paper-like surfaces.
- Colours (substitutes, superseded by v5d): paper #faf7f0, deep paper #f5f1e8, card
  #fffdf8, ink #111111, muted warm grey #615b4d, dim #8a8271,
  hairline #e6ddc9, border #d5cbb2, strong #b8ab8c, success
  #2e6b3c on #eef3ea. Single light theme only. There is no dark
  mode in v5: the v4 theme toggle, theme script, and all dark:
  classes are gone. That missing toggle is exactly what v5c
  fixed; see the v5d section at the top.
- Typography (measured in DESIGN__2.md): crisp sans-serif display
  and navigation, serif reading voice for long-form copy. Hero
  headline bold 700 at 64px / 70px, section headlines bold 700 at
  52px, editorial headings 36px / 45px, subheadings 25px, article
  body 17px / 26px, small labels 10px / 12px uppercase with wide
  tracking. Inter Variable (bundled locally) is the sans
  substitute, Fraunces (bundled locally) the serif substitute.
  Sans is for UI and display, serif only for reading, captions,
  and editorial moments, never serif for all UI.
- Spacing/layout (measured): 96px major section padding, 64px
  column gaps and horizontal padding, 48px section separation,
  32px article gaps, 16px compact gaps. Large outer breathing
  room, broad editorial frame (max 76rem), narrow reading
  measures nested inside. Home hero split across a large left
  statement and a smaller editorial introduction on the right.
  Featured content becomes one large, high-contrast dark panel,
  not a dense card grid. Engineering-style sections pair a
  category label, display title, thin divider, meta line, and a
  narrow reading column.
- Visual language: 1-pixel rules organise transitions and
  metadata, 8px corners where a rounded treatment is present,
  underlined inline links, thin dividers, sparse diagrammatic
  illustration, no heavy component chrome.
- Header: compact wordmark-led header, text navigation, one dark
  rounded pill control, here "Remover metadados", in the spirit
  of Anthropic's "Try Claude" control. No search bar, no top
  upload button (already removed in v4p, kept removed).

## Whole aesthetic: cursor, buttons, motion

- Custom cursor: a small dot with a trailing ring that follows
  the mouse with lerp smoothing, grows and inverts (difference
  blend) on hover over buttons, links, dropzone, and toggles.
  It is enabled only on fine pointers and never on touch devices
  or when prefers-reduced-motion is set. Both cursor nodes have
  pointer-events none, so native clicking, text selection, and
  keyboard navigation are untouched. Verified in the browser
  test: dot follows the mouse, ring grows on hover, header CTA
  click still navigates.
- Button animations: dark rounded pill buttons with a smooth
  hover lift, slight scale, background shift, and an arrow that
  slides in; secondary links use an underline slide. Focus
  states are visible (2px ink outline, 3px offset).
- Page animations: calm fade-up on scroll for sections,
  staggered by 80ms, generous and unhurried, no bouncy or loud
  motion. The v4p premium processing animations are kept
  untouched: scanning shimmer, progress bar with live
  percentage, 5-step checklist (Reading file, Finding metadata,
  Stripping fields, Verifying clean copy, Ready to download),
  Before count animating down to After 0, success pop, Download
  button fading and sliding in. All animations respect
  prefers-reduced-motion.
- Button display bug found and fixed in testing: the shared
  .btn-pill class set display inline-flex, which overrode
  Tailwind's `hidden` on the mobile header CTA, so the pill
  overflowed the 390px header. The shared classes no longer
  set display; every use site carries its own inline-flex.

## The v5 layout, original

- Header (wordmark, text nav, language picker, dark pill CTA,
  mobile menu), then the split hero, then the tool on the flat
  paper field under a 1px rule, then the single dark featured
  panel ("Nada sai do seu aparelho": what goes out, what stays,
  where it stays), then HowTo as an editorial numbered list
  (01-04 with rules, no pill tabs), then the ruled comparison
  table of what each file type carries, then About as a narrow
  serif column, then FAQ with 1px rules, then a ruled closing
  line with a dark pill CTA. Light paper footer with rules and
  columns, no massive dark footer block.
- Tool pages use the engineering-article composition: category
  label, 52px bold sans title, thin divider, meta line (free,
  in browser, Unlimited), serif lede, the tool, numbered
  HowTo, ruled Benefits, narrow serif About, FAQ.
- Tools hub is a ruled editorial list (number, title, serif
  lede, sliding arrow), no dark banner. 404 and 500 are
  editorial (label, 52px title, serif lede, dark pill button).

## What was deleted from v4

- Layout, Header, Footer, HomePage, ToolPage, HowTo, Benefits,
  Faq: all rewritten from scratch. The five locale hub pages
  and 404/500 were rewritten too, in the same aesthetic.
- The whole Suno plus Miro system: dark mode and theme toggle,
  pink #ec4899 badge and accents, yellow #ffd02f shield
  wordmark and tag pills, Miro brand blue #4262ff links and
  selection borders, pastel feature cards (rose, teal, yellow),
  the centred serif hero, steps as pill tabs, the dark CTA
  banner, the massive dark footer, the yellow favicon tile
  (now an ink tile with a paper shield), and the Tailwind
  darkMode class setting with its light/dark variable pairs.
- The v4p removals stay removed: header search bar and header
  Upload button, Quick presets, output format selector,
  filename customising, share and star rating.

## What was kept from v4p

- The tool engine in src/components/MetadataTool.astro,
  untouched except for UI class names and two colour literals
  (drag border, pulse shadow): byte level JPEG, PNG, and WebP
  EXIF, XMP, IPTC, GPS strip, PDF via pdf-lib bundled from npm
  (no CDN, no runtime fetch), tested JPEG 10 fields to 0, PDF
  8 fields to 0, pixels identical. Per field toggles EXIF /
  XMP / IPTC / ICC, Preserve original quality, one Process
  button, Download, Metadata Backup as JSON, dropzone only,
  file name and size, What's in your file, and the premium
  processing animations listed above. The daily counter
  was deleted in v5d; the tool is unlimited now.
- 25 pages, 5 locales pt lead then en, es, fr, de, per locale
  homepage, tools hub, Remove Metadata from Image, Remove PDF
  Metadata, View Metadata (video view only, no clean claim),
  404 and 500, hreflang reciprocal, multilingual sitemap, GTM
  GTM-MN4R7SQD, contact hello@removermetadadosonline.com only,
  never the personal Gmail, zero long dashes in visible copy in
  any language, no video removal.
- Fonts stay bundled locally (Inter Variable, Fraunces). The
  only external request on a page is the required GTM snippet.

## Honest limits, built into the design

- The dropzone formats line lists only formats the tool actually
  accepts: JPEG, PNG, WebP on the image tool, PDF on the PDF
  tool. HEIC, AVIF, TIFF, GIF, MP4, and MOV are not accepted in
  Phase 1, so they are not listed.
- No size limit is shown anywhere (v5d): the old size line
  and the old engine cap are both deleted.
- Toggle polarity: ON means that segment is removed. PDF has no
  ICC profile, so its ICC toggle is disabled; WebP has no IPTC
  segment, so its IPTC toggle is disabled. For PDF, EXIF covers
  the creation and modification dates, IPTC covers the Info dict
  author fields, and XMP covers the metadata stream.
- The footer legal items (Privacy Policy, Terms of Use) are
  plain text, not links: those pages do not exist yet.
- The og.png social image is still the v4 yellow art and does
  not match the v5d violet wordmark. It was left alone in this
  rebuild and should be regenerated in the same pass as any
  future brand-asset refresh. The favicon SVG, by contrast, was
  updated in v5d to a violet tile.
- The header pill CTA links to #tool on the current page. On
  the homepage and tool pages that scrolls to the tool; the
  hub, 404, and 500 pages have no #tool target, so the pill
  does nothing there.
- Fade-up sections start transparent and reveal through an
  IntersectionObserver. Very fast programmatic scrolling can
  outrun the observer in headless Chrome; normal human
  scrolling reveals every section, verified by slow-scroll
  test (10/10 sections visible).

## Why this look

The user supplied Anthropic DESIGN__2.md on 2026-12-09 and asked
for that whole aesthetic: layout, animation, cursor navigation,
button animation, font. So v5 is exactly that system, with an
original layout that belongs to no reference tool site. The
engine did not change, only the skin, the layout, and the
motion layer.
