# Broniszewski. - design system v2

Personal brand system for **Przemysław Broniszewski**, software architect with 20+ years in IT: technology audits, process repair and bringing AI into the way teams build software.

The system has three layers:

1. **Core** - logo, colour, type, motifs, voice. Applies everywhere. `tokens/`, `assets/`, `guidelines/`.
2. **Materials** - LinkedIn posts, carousels and banner, slide decks, PDF offer. `templates/`, rendered by the `linkedin-graphics` and `presentations` skills.
3. **Interfaces** - React components and `bn-` classes for websites and apps. `components/`.

All three layers follow the 2026-12 audit.

## Brand in one paragraph
A heavy **Archivo 800** headline that ends with a **square blue period**, under a label opened by two **slanted blocks**. One blue, `#2D5BFF`, on ink, white or as a full background. Geist for reading, JetBrains Mono for labels and code. A portrait on blue and technical drawings instead of stock photos. Everything is left-aligned.

## Voice
- **Language:** Polish by default. First person singular ("Pomagam", "Zaczynam"), the reader is "Ty" or "Wasz zespół". Never "we".
- **English terms** stay in English when the team says them that way: review, pull request, pipeline, lead time, deploy. Everything else is Polish. Do not translate a term halfway.
- **Say what happened:** to whom, what changed, what it gave. "Review czekało trzy dni, teraz czeka cztery godziny" beats any claim about transformation.
- **No fixed tagline.** Do not write one, and do not close with an aphorism built on contrast ("X robi agent, Y robi człowiek"). The banner has its own line, "Wchodzę, gdy sprint trwa kwartał."; it is not used elsewhere.
- **No hype words, exclamation marks or emoji.** No em dashes.
- **Numbers** only with a source and sample size you can give when asked. Sample data is labelled "Dane przykładowe" and never published as a result.
- **Role line:** "Architekt oprogramowania".
- **Casing:** sentence case. Labels and button texts become uppercase through CSS, so write them in sentence case.

The tone changes with the situation:

| Where | Tone | Example |
|---|---|---|
| LinkedIn post | one observation from work, an opinion is welcome | "Zapytałem, ile trwa ich review. Nikt nie wiedział." |
| Slide | shorter than speech, the speaker adds the rest | "Trzy wąskie gardła." |
| Audit, offer | facts first, then the consequence and a proposal; no opinions about people | "PR czeka średnio 2 dni. Proponuję limit 400 linii." |
| Interface | what will happen after the click | "Umów rozmowę" |

## Logo
- "Broniszewski." in Archivo 800 with a square period. Files with outlined letters are in `assets/logo/` (`wordmark-*`, SVG, PDF and PNG). In code use the `Logo` component.
- `on-light` and `on-dark` have a blue period. On blue and on photos the whole logo is white. `black` is for one-colour print.
- Clear space: the height of the letter B on every side. Smallest size: 16px text. Below that use the short mark "B." (`mark-*`, `assets/favicon/`).
- Never put blocks, a tagline or an address next to it, and never change its colours or proportions. Examples are on the Logo card in `guidelines/`.

## Colour
- **One blue:** `--bn-blue-600` `#2D5BFF` for the blocks, the period, backgrounds, buttons and the current step. There is no second accent.
- `--bn-blue-400` `#6A8DFF` only for small elements and links on ink. `700` and `800` are hover and press.
- Blue marks **one thing** in a view: the current step, the important row or the better value.
- On a blue background the headline period and the current step are ink, text and the whole logo are white. In code `.bn-blue` does all of it.
- The ink scale 950 to 50 does everything else. No gradients except the fade at the edge of the portrait.
- In code use semantic names: `--accent` for marks, `--accent-fill` for surfaces that carry text, `--accent-text` for links and small text. `.bn-dark` and `.bn-blue` flip them. Green and red exist only for messages and field errors.

## Type
- **Archivo 800** headlines: letter-spacing -0.032em, word-spacing 0.04em, line-height 0.95 (`--ls-heading`, `--ws-heading`, `--lh-heading`). Archivo 700 for H3 and H4.
- **Geist** for text, 17px at 1.6 in interfaces. **JetBrains Mono** 400 for labels and code.
- Break headlines by sense, 2-3 lines. No single-letter word ("i", "w", "z", "o") at the end of a line.
- LinkedIn, 1080px wide: headlines 82-132px, small text only 40, 34, 32 and 28px, labels 32px. Nothing below 28px.
- Slides, 1920px wide: text at least 36px, labels at least 28px.

## Motifs
- **Slanted blocks** (`.bn-blocks`) open the main label. Once per graphic, on every slide of a carousel or a deck, and above every section of a website or an app. Post layouts without a main label (05 Przed i po, 16 Notatka tekstowa) have none. Not in the footer, not in lists, not as an icon. The label names the kind of content ("Case study", "Ćwiczenie 01") and does not repeat the headline.
- **Bar** (`.bn-bar`) only above a headline that has no label with blocks above it, aligned left. Today that is LinkedIn post 01 and the email signature. Its thickness is 1/15 of the headline size. Never next to the blocks, never recoloured.
- **Period** closes the logo and headlines. The same square marks the one highlighted row in a list or a table, and in front of a text it shows a state (`Status`). No round dots; other bullets are grey.
- **Progress bar** only where there is a sequence: carousel, deck, timeline, process.
- **Grid** (`.bn-grid`) under a drawing, a process or type alone. Never over a photo.
- **Numbers 01, 02** only for a real sequence.

## Images
- The portrait (`assets/images/profile.png`) has the brand blue as its background. Put it on blue and do not cut it out.
- A case study gets a drawing of its process (`assets/images/rysunek-techniczny.png` is an example) or a photo from that project. No stock photos, no illustrated avatar.
- Icons only do something: menu, close, search, download, external link (`IconButton`). They never decorate cards or headlines, and materials do not use them.

## Materials
- **LinkedIn post** 1080x1350, or 1080x1080 for posts with several images: 17 layouts. The footer holds the logo and at most one short note: where the link is, a source or the reading time. No address, no tagline.
- **Carousel** 1080x1350, 6-10 slides, exported to PDF. `broniszewski.net` appears on the last slide only.
- **Banner** 1584x396: the text starts at x = 724px, because the profile photo covers the left side. Headline at least 80px.
- **Slides** 1920x1080, 11 slides, sent as a PDF. Dark slides open, divide and show code; light ones carry content; blue is for the exercise, "O mnie" and the closing.
- **PDF offer** A4.
- **Email signature** `assets/email/signature.html`: Arial, blue bar, name, role and two links. No image and no tagline.
- Texts in the templates are examples. Replace all of them.

## Interfaces
- **Themes:** light by default, `.bn-dark` and `.bn-blue`. The same semantic tokens flip. One blue band per page; its main button is `inverse`. There is no ready site header, hero, closing section or footer: each project builds its own from the core and sets `--header-h` to the height of its sticky header (`0px` without one).
- **Layout:** 1312px container, 20-64px fluid side padding, fluid section rhythm (`--section-y` 72→120px, `--section-y-tight` 48→72px, `--section-head-gap` 40→64px between 390px and 1200px), left-aligned. Multi-column content uses `.bn-cols` (`--2`/`--3`/`--4`/`--split`, gap via `--cols-gap`): `--3`/`--4` drop to 2 columns ≤1024px (an odd last `--3` item spans the full row), everything is 1 column ≤768px - never hand-written `grid-template-columns`. `.bn-cols--fixed` keeps a `--3`/`--4` count at 769-1024px for short items (stats, plain cards). `.bn-cols--mobile-reverse` puts the last column first on mobile (e.g. the contact form before the "what happens next" steps). Breakpoints are only 1024px and 768px. A section header with an action beside it goes in `.bn-section-row`; process steps are `Steps` with `Step`, blue only on the current one; form fields go in `.bn-field-grid`; prev/next links at the end of an article use `nav.bn-post-nav` inside a `.container.bn-article-grid`, so they line up with the prose column (`a.prev`/`a.next` with `.dir` + `.title`). Direct contact links under a column go in `.bn-contact-direct` (Eyebrow, 44px-tall links, Status). Text only for screen readers uses `.bn-sr-only`. A source line under stats or a table is `p.bn-footnote`. Grids use hairlines (1px `--line-default`, 2px `--line-strong` for table tops) rather than shadows.
- **Radii:** 2px buttons, tags, inputs and messages, 4px cards and images. There are no others.
- **Shadows:** none, except `--shadow-pop` for popovers.
- **Motion:** 150-250ms ease-out, fade-in-up 16px on enter. Respect reduced motion.

## Accessibility
- Text pairs meet WCAG AA 4.5:1 in both themes; UI boundaries (input borders `--line-input`, focus) meet 3:1.
- Focus: every `:focus-visible` gets a 2px solid `--focus-color` outline with 2px offset (white on the blue band). Never replace it with a translucent shadow.
- Every page starts with a "Przejdź do treści" link to `#main` (`.bn-skip-link`); `scroll-padding-top` keeps focused/anchored content clear of the sticky header.
- Touch targets are at least 44×44px on coarse pointers.
- `prefers-reduced-motion` disables animation, transitions and smooth scroll.

## Components
Core: Logo, Button, IconButton, Eyebrow, SectionHeader, PageHeader (`size` lg / md), Tag, TagList, CheckList, Stat, Segments, Counter, Status, Message.
Cards: CooperationCard (engagement formats as a ladder, one `featured`), Steps, Step, CaseStudyCard.
Content: Timeline, TimelineItem, Table, ArticleHeader, ArticleLayout (with `toc`: sticky ArticleToc beside the prose), ArticleToc, ArticleImage, PullQuote, ChallengeBlock, Pagination, Faq.
Forms: Field, Checkbox, Radio, ChoiceGroup, ContactForm.
Not there yet: tabs, dialog, dropdown menu, empty and loading states. They come with the first app that needs them.

## Files
- `styles.css` → `tokens/` (fonts, colors, typography, spacing, effects, base, components)
- `components/<group>/<Name>/` - one folder per component: `.jsx`, `.d.ts`, `.prompt.md`, `.card.html` (groups: core, cards, content, forms)
- `guidelines/` - foundation cards (colors, type, spacing, brand)
- `assets/logo/` - wordmark and the short mark "B." as SVG, PDF and PNG; `assets/images/` - portrait and a sample technical drawing
- `assets/favicon/` - favicon set ("B." on an ink tile): `favicon.svg` snapped to the 32 px grid (retina tabs, mark centred), `favicon.ico` snapped to the 16 px grid (1x), `apple-touch-icon.png`, maskable `icon-192/512.png`, `site.webmanifest`. Head tags on the Favicon card in `guidelines/`.
- `templates/` - slides (11), LinkedIn post (17 layouts, 4:5 and 1:1), carousel (10 slides), banner, PDF offer
- `skills/` - Claude Code skills: `design-system`, `linkedin-graphics`, `presentations`

## Caveats
- Fonts load from Google Fonts (Archivo, Geist, JetBrains Mono); self-host for production.
- Print is out of scope: there are no approved CMYK values yet.
