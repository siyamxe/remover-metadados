# Metadata Remover, Design System, v5u

## v5u: top nav pill bar shadow decreased again, almost flat

User: "still needs decrese". The v5t softening was not enough, the pill
container shadow still looked too popped up. Nothing else changed:
black and light blue #0B4FE3, light mode default, header with only
three tools centred and no black CTA pill, hero right-side text
raised, tool heroes just the tool name, 52 pages.

- Before (v5t): `0 1px 2px rgb(var(--ink) / .04), 0 6px 16px -10px
  rgb(var(--ink) / .16)`.
- After (v5u), one rule in Layout.astro `.top-tools`: the large
  shadow is removed entirely, only a faint `0 1px 2px
  rgb(var(--ink) / .03)` remains plus the hairline border, so the
  bar sits on the page instead of floating above it. Measured in
  headless Chromium: computed container shadow is exactly
  `rgba(10, 10, 12, 0.03) 0px 1px 2px 0px`. The black active pill
  keeps its own blue glow shadow, hover lift is unchanged.
- Verification: build 52 pages, zero errors; headless Chromium ALL
  CHECKS PASSED, 0 page errors, en 1440 light, pt/de 1280, dark
  mode, mobile 390, nav centred (offset 0), no overlap, zero
  horizontal overflow, clicking View moves the active black pill,
  hero becomes "View Metadata", scrollY stays 0.

## v5r: step tabs, Download text clear of the track edge

User, with a red circled screenshot of the desktop "How to remove
metadata?" step tabs: "there is a small issue to fix, the Download
text got hit with the edge". On desktop the Download text ended
5px from the track edge (French "Télécharger" 2px, and its text
even overflowed its button box). Nothing else changed: black and
light blue #0B4FE3, light mode default, header with only three
tools centred and no black CTA pill, hero right-side text raised,
tool heroes just the tool name, 52 pages.

- Cause: the v5q mobile one-line fix made every tab `flex: 1 1 0`
  with `min-width: 0` at all widths. That forces all four buttons
  to equal width, and the `inline-flex` track shrink-to-fits to a
  width smaller than the sum of the buttons' natural widths, so
  the longest label's text (white-space: nowrap) overflowed its
  too-narrow button and ended flush against the track's 4px
  padding. Mobile was borderline too: French "Télécharger" sat
  8px from the edge.
- Fix, one rule in Layout.astro: desktop buttons are now
  `flex: 0 0 auto`, so each button sizes to its own label plus
  its full 1.05rem padding and the track shrink-to-fits to the
  true sum. Mobile (max-width 639px) keeps `flex: 1 1 0` and the
  full-width track so all four tabs stay on one line at 390px,
  but with a slightly smaller .75rem font, .25rem side padding
  and .375rem track padding. Measured last-tab text gap to the
  track edge, headless Chromium: en desktop 5px to 22px, fr
  desktop 2px to 22px, en mobile 15px to 18px, fr mobile 8px to
  13px, pt/de mobile 27px to 29px/30px. All four tabs still on
  one line in every locale, zero horizontal overflow.

## v5p: legal-page back button, empty blue rectangle removed

User, with a red circled screenshot of the live Terms page at
/en/terms/: "there is a problem, here with 2 pages". At the bottom
of both legal pages, above the footer, a solid blue rectangle with
no text sat directly left of the black "Back to the tools →"
button, looking like a second, empty blue button. Nothing else
changed: black and light blue #0B4FE3, light mode default, header
with only three tools centred and no black CTA pill, hero
right-side text raised, tool heroes just the tool name, 42 pages.

- Cause: `.btn-pill` in Layout.astro had `position: relative;
  overflow: hidden` and a `::before` sweep-fill layer in
  `--accent-hex` (#0B4FE3) parked at `translateX(-101%)`, but the
  class set no `display`, so the legal-page anchor stayed
  `display: inline`. Overflow is ignored on non-replaced inline
  elements, so the blue sweep layer rendered fully visible
  immediately left of the black button, same height, no text.
  LegalPage.astro was the only bare `btn-pill` use; every other
  use already adds `inline-flex` (MetadataTool, tools hub, 404,
  500), which is why the bug only showed on Privacy and Terms.
- Fix: one line in Layout.astro, `.btn-pill` now has
  `display: inline-flex`. Overflow now clips the `::before`
  layer, so it is invisible until hover, when it sweeps in over
  the black background and under the text, as designed. No markup
  change on either legal page; still exactly one back button per
  page, "Back to the tools →" / "Voltar às ferramentas →", linking
  to the tools hub in the page locale.
- Verified: build 42 pages, zero errors, zero long dashes in dist.
  All 10 legal pages (Privacy and Terms, pt/en/es/fr/de) have
  exactly 1 `btn-pill` in the built HTML. Headless Chromium, all
  checks passed, 0 page errors: one back button with visible
  text, linking to /tools/ in the page locale, `display:
  inline-flex`, zero horizontal overflow, no element left of the
  button, en and pt Terms and Privacy, desktop 1440px and mobile
  390px. Screenshots checked by eye: single black back button,
  no blue rectangle, on both pages.

## v5o: header CTA pill removed, hero right-side text raised

User report, 2026-12-10, screenshot of the live en View Metadata
page with the black pill circled in red: "i meant this one".
A follow-up, same page, arrows pointing up from the right-side
hero text: "and aslo place this two options a little higher to
look good" (the "Free · No sign up · No upload" line and the
serif intro under it).

- Header CTA pill removed. The black "Remove metadata →" pill
  (desktop, 2xl only) and its mobile-menu copy are deleted from
  Header.astro, and the now unused `cta` strings are removed
  from navCopy in all 5 locales. The tool's own buttons inside
  the tool card (Select a file / Process / Download) are
  untouched, as are the btn-pill styles, still used by the tool,
  hub, legal and 404/500 pages. Header is now: brand left, only
  the three tools absolutely centred, language picker and theme
  toggle right, no black pill, no empty gap. The earlier
  DESIGN.md note that the pill "does nothing" on hub/404/500
  is now moot, it no longer exists anywhere.
- Hero right-side text raised. In Layout.astro, `.hero .sub`
  gets `margin-top: -.75rem` below 900px (stacked, pulls it
  12px closer to the title) and `margin-bottom: 1.5rem` at
  900px and up (end-aligned grid cell, lifts the block 24px
  so its bottom sits above the h1 bottom instead of flush
  with it). One CSS rule in the shared layout, so it applies
  to the homepage and all tool pages in all 5 locales. The
  hero-grid min-height and the h1 reserves are unchanged, so
  the tool below never moves and no scroll jump returns.
  Measured in headless Chromium, en home 1440px: sub bottom
  394 vs h1 bottom 418 (was flush), tool top 446 before and
  after a View switch, scrollY 0. Mobile 390px: tool top 483
  before and after the switch, no horizontal overflow either
  width, no page errors.

## v5n: tool hero suffix removed ("from Image" / "from PDF")

User report, 2026-12-10, screenshot of the live en image tool page:
"why is there 'From Image' remove it". The visible hero on
/tools/remove-image-metadata/ read "Remove Metadata from Image",
with "from Image" in blue serif italic on the second line, while
the homepage hero (and the Space preview) reads just
"Remove Metadata".

- Only the visible hero changed: tools.removeImage.h1 and
  tools.removePdf.h1 in all 5 locales now equal the homepage
  heroH1 for that locale (pt "Remover Metadados", en "Remove
  Metadata", es "Eliminar Metadatos", fr "Supprimer les
  Métadonnées", de "Metadaten Entfernen"). The View and Edit
  heroes were already just the tool name and are unchanged.
- Unchanged on purpose: metaTitle, metaDesc, schemaName, lede,
  hub labels (labelRemoveImage / labelRemovePdf) and the top
  nav tool names, so SEO, the tools hub and the in-place
  switching keep distinguishing image from PDF. The hero data
  attributes (data-hero-image-h1 / data-hero-pdf-h1) pick the
  new strings up automatically, so switching tools in place
  shows the same short hero.
- The hero's reserved heights are unchanged: the shorter h1
  wraps to fewer lines, exactly as the homepage hero already
  does, so the tool stays in the same place on every switch.

## v5m-tool: Space preview tool behaviour ported into Astro (behaviour only)

Behaviour only, on top of the v5m-layout commit (8e522e0). No layout
change, no push, no deploy, no domain. The preview file
(workspace/your_files/metadata-remover-preview/
metadata-remover-preview.html) is the reference; its setMode /
syncHero / setTopTool are now the Astro site's in-place switcher.

- One tool instance, mutable mode. MetadataTool.astro used to render
  one fixed mode per page (server conditionals chose the button and
  the preserve row). It now renders all three actions (Clean, Save,
  viewer link) and the preserve row in every mode, and the client
  script shows exactly one. `mode` is a `let`, not a `const`.
  Switching calls resetAll, then syncs the formats line, the file
  input accept list, the visible action, the preserve row, the
  progress title and step 2 label (Saving / Writing new fields in
  edit mode), and the results panel sub. The engine itself
  (parsers, cleaners, edit writers, progress, backup JSON) is
  untouched.
- Header nav switches in place. The three desktop and three mobile
  nav links carry data-tool-link (remover / view / edit). The header
  script intercepts the click only when window.__mrSetMode exists,
  which MetadataTool exposes; on pages without the tool (Privacy,
  Terms, tools hub, 404, 500) it is undefined and the link navigates
  normally to the tool page, which loads with that mode active. The
  viewer panel's own link back to the remover is wired the same way
  inside the tool script. The v5k header layout is untouched.
- Hero, title, URL, nav highlight. syncHero reads the h1/sub for
  the new mode from the .hero data attributes, rebuilds the h1 with
  the last word in a serif italic blue em (as the server render
  does), and sets document.title from per-mode meta titles embedded
  as JSON (mrModeMeta: titles, paths, remover href, home path).
  pushState moves the URL to that tool's page in the current locale
  (pt /tools/view-metadata/, en /en/tools/edit-metadata/, and so
  on). popstate switches in place too, including back to the
  homepage, which restores the remover mode and the home hero. The
  active nav link gets .mr-nav-active (ink, semibold, underline)
  and aria-current="page".
- No scroll move. The switcher never scrolls, focuses, or
  re-renders anything above the tool, and it never replays the hero
  load animation. Verified in headless Chromium: scrollY 600
  desktop and 500 mobile is exactly unchanged after each switch,
  and #tool stays at 445.8px at 1440 and 494.8px at 390. The PDF
  remover has no header entry, exactly like the preview's top nav:
  it is only the initial mode of its own page, and the header
  Remover entry always opens the image remover.
- Results wording per tool. The viewer sub now reads as read only
  in all 5 locales (new whatsInFileSubView strings in toolui.ts:
  nothing is removed here), never "processing removes this". The
  editor sub reads as edit the fields below (whatsInFileSubEdit).
  Edit mode still shows the edit form and the success panel shows
  changed fields, not Before / After.
- What differs from the preview, and why. The preview swaps only
  the hero sub and document.title; it never changes the h1 text.
  The task required the h1 to change per tool, so this port swaps
  the h1 too, using the data attributes the layout agent added.
  The preview's whatsInFileSubView / whatsInFileSubEdit keys do not
  exist in its own dictionary (it falls back to the remover text),
  so this port adds real per-mode strings. The preview is a single
  page with legal pages as hidden divs; Astro is 42 real pages, so
  pages without the tool fall back to normal navigation, and
  pushState keeps the URL shareable instead of the preview's
  in-memory mode. The preview's setMode scrolls the tool into view
  from footer links; this port never scrolls, because the task
  requires scrollY to stay exactly the same.
- Bug fixed along the way. The client script referenced the Astro
  prop removerHref, which is not in scope in a client script, so
  the viewer video path would have thrown. It now reads the href
  from the embedded mrModeMeta JSON.
- Kept, re-audited in jsdom on the real dist output: remover JPEG
  10 fields to 0 and PDF 8 fields to 0; Edit Metadata WebP EXIF
  Make preserved, simple WebP VP8X inserted and editable, JPEG
  EXIF description changed, PNG zTXt description deduped to one,
  PDF Producer changed and cleared Title key deleted, download
  names ending _edited, changed fields shown. Build passes, 42
  pages, 5 locales, hreflang, sitemap, Privacy/Terms untouched.

## v5m-layout: Space preview layout ported into Astro (layout only)

Layout only. src/components/MetadataTool.astro internals untouched,
Header.astro untouched, no push, no deploy, no domain. The preview
file (workspace/your_files/metadata-remover-preview/
metadata-remover-preview.html) is the reference; the Astro site now
renders its layout and section order on every page.

- HomePage and ToolPage rebuilt to the same unified layout: Suno
  hero-grid (badge pill, big h1 with the last word in serif italic
  blue, bold sub line plus serif intro), the tool in its card, the
  flat pastel trio, "Como funciona" as pill step tabs with a step
  panel, the comparison table in a card, About, FAQ, CTA banner,
  light gray footer. The v5 editorial layout is gone: no split hero,
  no gray featured panel, no editorial numbered HowTo, no ruled
  table, no ruled closing line.
- Hero: h1 id heroTitle, sub span id heroSub. The h1 splits on the
  last word, which renders in Fraunces italic blue, as in the
  preview. Every hero carries per-mode h1/sub strings as data
  attributes (data-hero-remover/image/pdf/view/edit-h1/sub, current
  locale) so JS can swap the hero in place without a reload. The
  in-place tool switching JS itself is NOT done here; that is the
  behaviour agent's job.
- Tokens in Layout.astro are the preview's exact values, both
  themes: light canvas #f5f6f8, surface #ebedf1, card #ffffff,
  ink #0a0a0c, muted #4f5561, hairline #dde1e8, black CTA, single
  blue #0B4FE3, footer #e7eaef; dark canvas #05070d, card #0a0f1c,
  ink #f2f5fb, footer #1c2434, blue #0B4FE3 / deep #9dbdff.
  Radius 8px everywhere, including buttons (the old pill buttons
  are now 8px with the preview's blue slide-in hover). Light mode
  default, never follows system dark.
- Animations ported: heroIn .7s with .08/.16/.24s stagger
  (badge, h1, sub, tool card), scroll fade-up/reveal .75s ease
  with 20px rise, blink, scanline, shimmer, panelIn, pulse, pop,
  menuIn, plus the preview's dropzone/progress/panel/errorbox/
  warnbox classes for the tool to use. Reduced motion disables
  all animation and shows reveal content immediately.
- Pastel trio (Benefits.astro): the class names are the preview's
  (pastels, pastel rose/teal/yel) and so is the render: flat,
  transparent columns with a 3px top rule (blue on the middle one)
  and mono 01/02/03 numbers, not filled pastel cards. Copy moved
  from HomePage locals into home.pastels so both pages share it.
- Step tabs (HowTo.astro): segmented track, active pill in black
  CTA colour, mono step number plus serif step text below. Clicking
  a pill swaps the panel in place; step 1 is server rendered so the
  panel is never empty without JS. Verified by clicking Limpar on
  the home page: panel becomes 03 with the clean step text.
- Comparison table: the preview's table-card with a surface header
  row, serif second column, and status pills (green Limpa, gray
  Só vê). On mobile it becomes one card per row, as in the preview.
  Copy is home.tableRows (moved from HomePage locals), table intro
  is the existing aboutSections[3] paragraph.
- About keeps the existing copy (home aboutIntro plus the first
  three aboutSections on HomePage; each tool's own aboutTitle and
  aboutParas on ToolPage). FAQ keeps native details rows with the
  preview's hover colour and rotating chevron, plus FAQPage JSON-LD.
  CTA banner is the preview's gray panel with blue radial glows and
  a black button. Footer is the preview's gray footer with the brand
  column, serif tagline, blue "100% NO SEU APARELHO" pill, contact
  line, and Tools / Resources / Legal / Languages columns; the
  preview's footer buttons are real page links here, and its
  decorative social icons were left out (no social accounts exist).
- Copy: the preview file carries only its pt default text in the
  HTML; its I18N dictionary is not in the file (the scripts expect
  a window.I18N that is never defined there). So pt copy comes from
  the preview, and en/es/fr/de reuse the Astro content strings
  that already said the same thing. New content fields, all 5
  locales: heroBadge, heroStrong, pastels, tableKicker, tableCols,
  tableRows, ctaTitle, ctaBtn. The en/es/fr/de heroStrong and CTA
  strings are translations of the preview's pt lines, since the
  preview has no other-locale source for them.
- v5l kept and extended: hero and #tool have no data-reveal, and
  the reserved heights are now h1 min-h 148px below lg and 219px
  at lg and up, sub min-h 124px below lg. The 219px exists because
  the French remover h1s wrap to 3 lines in the desktop hero
  column; without it those two pages sat 71px lower than every
  other tool page. Measured after the change: #tool sits at exactly
  446px at 1440 and 495px at 390, on all 5 tool/home pages in all
  5 locales. Known limit: in the 640-1023px band the 148px reserve
  does not cover a 3-line h1 at the 4.2rem size, so the French
  remover pages can sit up to ~58px lower there; the verified
  sizes (1440, 390) are exact.
- Differences from the preview, deliberate: the preview's "25 MB"
  limit note is NOT ported (the tool is unlimited); the header is
  the v5k Astro header, not the preview header (three tools
  centred, 56px, language picker raised); the preview's in-page
  legal sections are not ported (Privacy/Terms are real Astro
  pages, untouched); footer links are real page links, not
  mode-switch buttons; the tool card wraps the Astro MetadataTool
  instead of the preview's inline tool markup.
- Verification: npm run build passes, 42 pages. dist grep: zero
  long dashes (U+2014/U+2013), zero "25 MB", zero "3 files", zero
  personal Gmail. New screenshots in preview/:
  v5m-layout-pt-home-desktop-1440.png,
  v5m-layout-pt-home-mobile-390.png,
  v5m-layout-pt-view-desktop-1440.png,
  v5m-layout-pt-view-mobile-390.png.
- NOT done here: the in-place tool switching JS (other agent's
  job); the hub page (src/pages/tools/index.astro) still uses the
  old editorial layout and was left alone.

## v5k: header, three tools centred in the middle top

User, with red circled screenshots of the live header: "remove the
options on the top and place the three tools at middle top, and the
drop down option should be a lillte bit higher". Nothing else changed:
black and light blue #0B4FE3, light gray featured panel, no custom
cursor, light mode default, unlimited, 42 pages.

- Removed from the top header, desktop and mobile: How it works,
  FAQ and Contact. They live in the footer only, where they already
  exist and work, and the footer is unchanged.
- The top header nav now holds only the three tools, Metadata
  Remover, View Metadata, Edit Metadata, in all 5 locales. The
  header bar is a 3 column grid, brand left, controls right, and
  the nav is absolutely centred on the viewport (left-1/2,
  -translate-x-1/2), so the three tools sit exactly in the middle
  top, evenly spaced, on one line at desktop widths, whatever the
  brand and controls widths are. The mobile menu lists only the
  three tools plus theme and CTA.
- Raised: the header bar went from h-16 (64px) to h-14 (56px), so
  the nav sits a little higher on the page, with no overlap and no
  clipping. The language picker control is raised a further 3px
  (-translate-y-[3px]), which brings its menu a little higher,
  closer to the header. Honest limit: the picker is a native
  <select>, its popup menu is drawn by the browser/OS, not by the
  page, so the control position is what moves it, there is no
  custom menu to offset. The mobile menu sits directly below the
  header bar with tighter padding (py-2), not far down the page.

## v5j: Edit Metadata finished properly, top 3 audit gaps closed

An independent audit of v5h found Edit Metadata partial and the
user stopped the push: "no edit metadeta should finish properly".
This version closes the top 3 gaps, plus the secondary fixes, and
was re-audited end to end before committing. Nothing else changed:
black and light blue #0B4FE3, light gray featured panel, no custom
cursor, light mode default, unlimited, 42 pages.

- Gap 1, WebP silent EXIF loss and simple WebP dead: the writer
  used to drop the whole EXIF chunk and rebuild a minimal one
  with only tag 0x010E, deleting Camera Make and every other EXIF
  tag, and simple WebP without a VP8X chunk could not be edited
  at all. Now the EXIF TIFF is parsed and only tag 0x010E is
  replaced, every other entry, sub IFD and the IFD chain is
  preserved, and a VP8X chunk is inserted for simple WebP, with
  the canvas size read from the VP8 or VP8L data and the ICC,
  XMP and alpha flags carried over from the chunks present.
  Verified: WebP Make WebPCam survives an edit, and a simple
  WebP edits and opens with the new description.
- Gap 2, JPEG description split: the tool only wrote the COM
  comment, so EXIF ImageDescription 0x010E stayed unchanged and
  viewers that read EXIF saw no change. Now the APP1 EXIF
  segment is rebuilt with tag 0x010E changed, other tags kept,
  and the COM comment is kept in sync with the same value. A
  JPEG with no EXIF segment gets one inserted. The edit field
  is prefilled from EXIF first, COM as fallback. Verified: EXIF
  0x010E and COM both read "New EXIF desc", pixels identical.
- Gap 3, download name and After count: edited files downloaded
  as base_clean, the remover's name, and the success panel read
  Before 9 After 9. Now the download uses the name set on save,
  base_edited with the same extension, and edit mode shows
  changed fields: the After label becomes Changed, the count is
  the number of changed fields, the table lists the changed
  fields with their new values, and the status reads "Saved.
  Your updated file is ready. N fields changed." in all 5
  locales (new strings fieldsChanged and changedLabel).
- Secondary fixes in the same pass: PDF Producer and Creation /
  Modification dates are editable (datetime-local inputs), and
  clearing any PDF field deletes its key from the Info dict
  instead of leaving an empty string. PNG drops any existing
  Description chunk in tEXt, zTXt or iTXt form before writing
  the new one, so the key never duplicates, and a compressed
  Description is shown as empty instead of being prefilled with
  the literal text "Compressed text". Verified: Producer and
  dates change, cleared Title key is gone, pages intact, one
  Description chunk after a zTXt edit.
- Honest limit, still in place: full EXIF editing for camera,
  GPS and dates across photos is out of scope for this pass.
  That needs a general TIFF IFD writer and is a bigger job.
  Edit Metadata edits the photo description and the PDF
  document details, and says so on the page.

# Metadata Remover, Design System, v5h

## v5h: three tool names in the top nav, new Edit Metadata tool

User feedback, with a screenshot of the live header circled: "add three tools name on the top, Metadata Remover/View Metadata/Edit Metadata"

- Top nav now names the three tools first, on desktop (xl and up) and
  in the mobile menu: Metadata Remover, View Metadata, Edit Metadata,
  then How it works, FAQ, Contact. The generic Tools link was dropped
  from the desktop nav because the three tool links are the tools.
  The three links are real links to real tool pages, in every locale.
  Header container widened to 84rem so the six links fit on one line;
  the header CTA pill shows only on 2xl screens so the nav fits.
  The pt nav FAQ label was shortened to FAQ for the same reason.
- Edit Metadata is a NEW tool at /tools/edit-metadata/ in all 5
  locales, with hreflang and sitemap entries. Real functionality,
  in browser only, no upload, no fake claims. Drop a PDF or an
  image, see the editable fields, edit them, press Save and download
  the updated file. PDF: Title, Author, Subject, Keywords and
  Creator go into the Info dict via bundled pdf-lib, pages intact,
  stale XMP stream dropped so it cannot contradict the new values.
  Photos: only the description / comment is editable, JPEG COM
  segment, PNG tEXt Description chunk with CRC32 recomputed, WebP
  EXIF ImageDescription only when the file has a VP8X chunk, and
  the page says so honestly when it does not. Camera, GPS, dates
  and other EXIF fields are never edited here. Same clean flow as
  the other tools: dropzone, file name and size, what is in your
  file, editable fields, one Save button, animated progress bar
  with percentage and 5 step checklist, success state, download
  as name_edited with the same extension. Black primary, light
  blue #0B4FE3 accent, light gray featured panel, no custom
  cursor, light mode default.
- Edit Metadata was also added to the tools hub as the fourth card,
  with honest copy about what it edits, and to the footer Tools
  column. This is the link the v5i note held back: the page now
  exists, so the footer link is live, not dead.
- 42 pages total (37 + 5 new edit pages), build zero errors.
  Verified in jsdom: PDF Title, Author, Subject, Keywords and
  Creator changed and pages intact, JPEG comment written with
  pixels identical, PNG Description written, WebP without VP8X
  shows the honest note and the save button stays disabled,
  remove tool regression still passes 100% with after count 0.

# Metadata Remover, Design System, v5i

## v5i: real Privacy Policy and Terms of Use pages, footer anchor fix

User feedback: "the the Privacy and tems page is not there and not working"

- Privacy Policy and Terms of Use are now real pages in all 5
  locales, at /privacy/ and /terms/ per locale (pt default, no
  prefix). Copy lives in src/i18n/legal.ts, pages use the shared
  src/components/LegalPage.astro editorial layout. Privacy copy:
  files never leave the device, no upload, no storage, no sign
  up, GTM GTM-MN4R7SQD for analytics only, contact
  hello@removermetadadosonline.com, last updated December 2026.
  Terms copy: free tool, use at your own risk, keep a copy of
  the original, you are responsible for your files, no illegal
  use, no warranty, contact same address, last updated
  December 2026. Plain language, no long dashes, in every
  locale. 37 pages total (27 + 10 legal), hreflang and sitemap
  entries for both pages in every locale.
- Footer: Privacy and Terms are now real blue links, not grey
  plain text. All other footer links were checked and already
  worked: Tools (3 tools + hub), How it works, FAQ, About Us
  (homepage anchors), Contact (mailto), Languages. One real
  bug found while checking: localePath() appended a trailing
  slash after #fragments, so footer and header links pointed
  to /#howto/ instead of /#howto, and the browser looked for
  id="howto/" which does not exist, so the links never scrolled.
  Fixed in src/i18n/dict.ts, fragments are now kept intact.
- Edit Metadata footer link added in v5h, now that the page exists.

# Metadata Remover, Design System, v5g

## v5g: black and light blue #0B4FE3, no cursor animation, gray featured panel

User feedback: "remove the curcer animation, and make the blue to light blue #0B4FE3 , and this one section is fully black avoid this black, make it gray and light"

- Cursor animation removed completely: the custom cursor dot and
  trailing ring, all cursor-following JavaScript, all cursor ring
  and glow CSS, and the cursor divs are deleted. The normal system
  cursor is back everywhere, on buttons, links, dropzone and
  toggles. Magnetic button hover / lift / arrow animations and the
  scroll fade-up animations stay, only the cursor animation goes.
- Blue is now LIGHT BLUE #0B4FE3 as the single blue accent in
  light mode, used for links, the serif italic accent word in the
  hero H1, the progress bar, step dots and checkmarks, the success
  box, the per-field toggles, the shield tiles, the dropzone
  hover/focus border, and focus outlines. Dark mode uses a
  readable lighter version of the same blue, #5b8cff / #7aa5ff,
  because #0B4FE3 is too dark to read on a black canvas. Black
  stays the primary colour for primary buttons, headings and
  footer text. No violet, no purple, no deep navy, no sapphire
  #0b2a6b, no #1d4ed8, no #2563eb. The favicon is a black tile
  with a #0b4fe3 shield.
- Featured panel "Nothing leaves your device." is no longer black.
  Light mode: light gray #eef1f4 panel, dark ink text, blue
  accents. Dark mode: medium gray #2a2f36 panel, light ink text.
  Copy, three columns (What goes out / What stays / Where it
  stays), 1px rules and layout are unchanged.
- Light mode is the default, always, as in v5e/v5f. The init
  script applies only a stored choice before first paint, the
  system dark setting is never followed, and the header toggle
  persists the choice. Unlimited, free, no sign up, no daily
  limit, no size limit shown, as in v5d/v5e.

# Metadata Remover, Design System, v5f (superseded by v5g above)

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

## v5q: CompileFuture checklist, About and Contact as real pages, mobile tabs on one line

- Audit of the CompileFuture Website Checklist, done in the repo only. Domain, favicon and any manual user steps were skipped by the user on 2026-12-10 and are not part of this version.
- About Us and Contact Us are now real pages, not anchors: /about/ and /contact/ in all 5 locales, 10 new pages, 42 to 52 pages total. Footer About and Contact links now point to the real pages. New component src/components/InfoPage.astro, same editorial layout as LegalPage, copy in src/i18n/about.ts, paths added to LOCALIZED_PATHS so hreflang and sitemap cover them.
- SEO about copy, 800 to 1200 words about the tool, on the About page in every locale, counted in section paragraphs: pt 1090, en 1086, es 1116, fr 1188, de 1086. Honest, original, no invented claims, no copied competitor text, zero long dashes. Homepage about sections stay as they were.
- Contact page: email hello@removermetadadosonline.com only, mailto button, what to include in a message, what happens next. Never the personal Gmail anywhere in dist.
- FAQ: already present, 8 questions on the homepage plus per tool FAQs in all 5 locales, unchanged.
- Mobile responsive: zero horizontal overflow at 390px on homepage, all tool pages, Privacy, Terms, About, Contact, 404, 500, in pt and en. Headless check note: file:// directory URLs load a directory listing in this Chromium build, so screenshots must use explicit index.html paths.
- Mobile HowTo step tabs: the track was flex-wrap wrap, so Download fell to a second line at 390px. Now flex-wrap nowrap, buttons flex 1 1 0, smaller padding and font below 639px. All four tabs sit on one line in all 5 locales, verified by measured button tops (one unique top per locale) and a French mobile screenshot.
- Error pages: 404 and 500 already existed, render, link back to the tools, unchanged.
- robots.txt: already present in public/, Allow all, Sitemap to removermetadadosonline.com/sitemap-index.xml, unchanged.
- sitemap.xml: sitemap-index.xml plus sitemap-0.xml, 50 URLs (52 pages minus 404 and 500), 250 hreflang links, About and Contact included with all 5 alternates.
- Google Analytics: GTM GTM-MN4R7SQD in Layout on all 52 HTML pages, verified in dist.
- Competitor research: already done before this version (metadata2go.com, privmeta.com, AI Metadata Cleaner, TryWebKits), no action needed.

## v5s: premium pill top nav tools

- The three top nav tools were plain text links with the active one
  only underlined. They are now a segmented premium pill group:
  one soft pill container (card background, hairline border,
  soft shadow), each tool its own pill, lifting 1px with a blue
  accent-soft background on hover, and the active tool a solid
  black pill with white text and a blue glow shadow (light pill
  with dark text in dark mode, via --cta/--oncta). New classes
  .top-tools / .top-tool in src/layouts/Layout.astro; the header
  nav in src/components/Header.astro uses them, the old
  link-slide class is gone from the nav links.
- Mobile menu: the same pills, full width and stacked, active
  tool a solid black pill, other tools white pills with a hairline
  border. New class .top-tool-mobile, menu list uses gap-1.5.
- Bug caught in verification: the first .top-tools rule set
  display:flex unconditionally, which overrode Tailwind's `hidden`
  below xl, so the desktop nav rendered on mobile and blocked the
  menu button. Fixed: .top-tools is display:none by default and
  only display:flex at min-width 1280px, matching the `hidden
  xl:flex` classes on the nav.
- Still centred exactly in the middle top (0px offset at 1440 and
  1280, pt and de), only three tools, no How/FAQ/Contact in the
  header, no black header CTA pill, header 56px, in-place tool
  switching with no scroll jump, hero per tool. The active state
  is driven by the existing .mr-nav-active toggle in
  MetadataTool, so switching updates the pill and the hero
  together; reduced-motion still kills the hover transitions
  through the existing global rule.
- Verified in headless Chromium (shot-v5s.mjs, ALL CHECKS PASSED):
  en 1440 light (container pill, active black bg rgb(10,10,12)
  white text, hover lifts -1px with accent-soft bg, click View
  moves the active pill with no scroll and hero View Metadata),
  pt and de at 1280 (longest labels, no overlap brand/nav/
  controls, centred), dark mode 1440 (active pill light bg
  rgb(242,245,251) dark text), mobile 390 (menu opens, active
  black pill), zero horizontal overflow everywhere, no page
  errors. Zero long dashes in dist HTML.

## v5t: softer top nav pill bar shadow

- The premium pill container shadow was too strong, the bar looked
  too popped up / floating. Only the container shadow changed, in
  src/layouts/Layout.astro `.top-tools`: from `0 1px 2px
  rgb(var(--ink) / .05), 0 10px 28px -14px rgb(var(--ink) / .28)`
  to `0 1px 2px rgb(var(--ink) / .04), 0 6px 16px -10px
  rgb(var(--ink) / .16)`, smaller blur and spread, lower opacity,
  so the bar sits flatter while still reading as a premium pill.
  The active black pill and its blue glow shadow are unchanged
  (`0 6px 16px -6px rgb(var(--accent) / .5), 0 2px 6px
  rgb(var(--ink) / .18)`), as are the hover lift, centring, header
  height and mobile pills.
- Verified in headless Chromium (shot-v5t.mjs, ALL CHECKS PASSED):
  en 1440 light (container shadow is the new softened value,
  active black pill with glow, hover lifts, click View moves the
  active pill with no scroll and hero View Metadata), pt and de at
  1280 (no overlap, centred), dark mode 1440 (active pill light
  bg dark text), mobile 390 (menu opens, active black pill), zero
  horizontal overflow everywhere, no page errors. Zero long dashes
  in dist HTML.
