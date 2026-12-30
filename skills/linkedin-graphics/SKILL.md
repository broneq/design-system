---
name: linkedin-graphics
description: Creates on-brand LinkedIn graphics for Przemysław Broniszewski (Broniszewski.) from the design system templates - single posts 4:5 and 1:1, carousels (PNG slides plus the PDF LinkedIn takes) and the profile banner - rendered to files with headless Chrome. Use when asked for a graphic, image, visual, carousel or banner for a LinkedIn post, or to turn a post draft into slides.
---

# LinkedIn graphics

Slides are plain HTML that reuses a template's markup and CSS. You copy a layout, change its text, and render it. Do not write new CSS or new layouts: the templates already carry the brand.

The renderer needs Node 18+ and Google Chrome (or `CHROME_PATH`). Run it as:

```sh
R="${CLAUDE_PLUGIN_ROOT}/skills/linkedin-graphics/scripts/render.mjs"
node "$R" layouts <template>          # numbered list of layouts
node "$R" layout <template> <n>       # markup of layout n
node "$R" render <template> <slides.html> [--out <base>] [--pdf|--no-pdf]
```

| Template | Size | Use |
|---|---|---|
| `linkedin-post` | 1080x1350 | Default for a single-image post (4:5 takes the most feed space) |
| `linkedin-post-square` | 1080x1080 | Same 17 layouts, 1:1 |
| `linkedin-carousel` | 1080x1350 | Document post; writes a PDF next to the PNGs |
| `linkedin-banner` | 1584x396 | Profile banner |

## Workflow

1. Read the post draft. Write the graphic's text before touching markup: one idea, a headline of 2-5 words per line and at most 3 lines, and it must add something the post text does not already say.
2. Choose a layout by content (post layouts; the carousel has its own list, check `layouts`):
   - thesis or opinion: 01 Manifest, 16 Notatka tekstowa (short story), 12 Mit i fakt
   - about me or a personal take: 02 Portret na błękicie
   - quote: 03 Cytat
   - one number or result: 04 Jedna liczba, 09 Case study
   - before and after: 05 Przed i po
   - prompt or code: 06 Terminal
   - process or steps: 07 Mapa procesu, 14 Oś czasu, 08 Checklista
   - architecture: 10 Rysunek techniczny
   - poll: 11 Ankieta; event: 13 Wydarzenie; definition: 15 Słownik; data: 17 Wykres
3. Print the layout with `layout` and save it in the user's project, next to the post (for example `posts/<slug>/graphic.html`). A carousel file holds one slide element per slide, in order.
4. Edit only text, the inline `--h` / `--t` sizes, list items and image `src`. Keep every class. Keep the footer wordmark `Broniszewski<span class="lp-pd">.</span>`. The other side may hold one short note (`lp-lbl` or `lp-src`: "Link w komentarzu", a source, the reading time); delete that `<span>` when there is nothing to say. No address, no tagline. A logo left alone moves to the left edge, as in the other layouts.
5. Render, then look at every PNG with the Read tool. Fix and re-render until it is clean. Exit code 2 plus a `warning:` line means text sticks out of the frame: shorten the text or lower `--h` / `--t`. The check does not catch text that fits but looks cramped, so still look.
6. Report the output paths. For a carousel, the PDF is the file to upload.

## Brand rules that apply to the text

The full rules are in `${CLAUDE_PLUGIN_ROOT}/README.md` (Voice, Motifs). The short version:

- Polish, first person singular ("Pomagam", "Zaczynam"), reader as "Ty" or "Wasz zespół". Never "my".
- Layout 16 has no headline. It needs 4-5 short paragraphs, one of them in `<mark>`; with less text choose 01.
- Missing facts (end time, seats, sign-up address, a source) are never invented. Ask, or delete the row and tell the user. An event in another year gets the year in the date line.
- Headlines end with the blue period `<span class="lp-pd">.</span>` (or `?` in the same span). Sentence case, no exclamation marks, no emoji, no hype words.
- The texts in the templates are examples. Replace all of them: labels, numbers, names, dates and sources.
- The blocks (`<span class="lp-sl"></span>`) open the main label, once per graphic and on every carousel slide. Layouts 05 and 16 have no main label, so no blocks. Not in the footer, on right-hand labels or in lists. Never type `//` instead.
- Numbers only when they carry proof, with the source and sample size. Invented numbers are labelled "Dane przykładowe" and are not published.
- Blue is the only accent. Mark one thing per graphic with it (`lp-on`): the current step, the row that matters, the better value. The small square `lp-dot` goes with that one row. No round dots.
- No slogans built on a contrast with a punchline ("X robi agent, Y robi człowiek"). Say what happened, to whom, with what result.

## Details that are easy to get wrong

- **Headline size.** `--h` is the headline size at 4:5, 82-132 for most texts. Longer text needs a smaller value; the square template scales it by 0.8 on its own.
- **Line breaks.** Break by sense. Use `<br>` when the automatic break splits a phrase, and `&nbsp;` after one-letter words ("w&nbsp;zespole") and between a number and its unit.
- **Small text.** Only 40, 34, 32 and 28 px. Nothing below 28 px: the feed shows the graphic at about a third of its size.
- **Chart (17).** Write the values, not the heights: `--v` on each bar and `--max` on the list. Layout 04 bars take `width` in percent of the larger value.
- **Carousel progress.** Every slide repeats the counter (`<b>03</b> / 08`), the segment bar (`--n:8` and one `<i>` per slide: `lp-done` before, `lp-on` for the current one, empty after) and the label. Update all three when the slide count changes. The first slide is a cover (layout 1 or its portrait variant), the last one is the CTA.
- **Images.** A relative `src` resolves against the slides file first, then the template folder, so `img/profile.jpg` (the portrait) keeps working. The portrait has the brand blue as its background; do not cut it out. For a case study draw the process (layout 09 cover) or use a photo from that project (`<div class="lp-cover"><img ...>`). No stock photos, no grid over photos.
- **Banner.** Text starts at x = 724 px, because LinkedIn covers the left side with the profile photo. Headline at least 80 px, two lines.
