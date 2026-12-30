---
name: presentations
description: Creates on-brand slide decks and workshop presentations for Przemysław Broniszewski (Broniszewski.) from the design system template - 16:9 slides exported to a PDF to send and PNG previews. Use when asked for a presentation, deck, slides, workshop materials or a single slide, or to turn notes into slides. Not for LinkedIn carousels; use linkedin-graphics for those.
---

# Presentations

A deck is one HTML file with `<section>` elements copied from the template. You copy a slide, change its text, and render. Do not write new CSS or new layouts.

The renderer needs Node 18+ and Google Chrome (or `CHROME_PATH`):

```sh
R="${CLAUDE_PLUGIN_ROOT}/skills/linkedin-graphics/scripts/render.mjs"
node "$R" layouts slides                 # list of slides
node "$R" layout slides <n>              # markup of slide n
node "$R" render slides deck.html        # deck.pdf plus deck-01.png, deck-02.png...
```

## Workflow

1. Write the outline first: one thought per slide, in the order you would say it.
2. Choose a slide by content:

| Slide | Use | Background |
|---|---|---|
| 01 Tytuł | first slide | dark |
| 02 Agenda | plan with times | light |
| 03 O mnie | who is speaking | blue |
| 04 Rozdział | opens a part | dark |
| 05 Treść | 2-3 points with one sentence each | light |
| 06 Ćwiczenie | time and task for the room | blue |
| 07 Prompt | code or prompt, up to 9 lines | dark |
| 08 Przed i po | comparison, 3 rows each | dark and blue |
| 09 Proces | 3-5 steps, one marked `on` | light |
| 10 Teza | one sentence | light |
| 11 Zamknięcie | contact | blue |

3. Copy the slides into one file in the user's project, in order. On every `<section>` set `--i` (slide number) and `--n` (number of slides). The counter and the progress bar follow from them.
4. Replace every text. The template texts are examples, including times, numbers and names. The facts on "O mnie" and the contact details on the closing slide are real; change them only when asked.
5. Render, then look at every PNG and at the PDF with the Read tool. Exit code 2 with a `warning:` line means text sticks out of the slide: shorten it or lower `--h`.
6. Give the user the PDF. A deck is always sent as a PDF, because the fonts are installed only on the author's machine.

To present live, open `${CLAUDE_PLUGIN_ROOT}/templates/slides/Slides.dc.html` as a model: the same sections inside `<x-import ... from="./deck-stage.js">` get keyboard navigation and full screen. The PDF in full screen works as well and needs no network.

## Rules

- The background follows the role in the table, not taste. Two or three light slides in a row are fine; two blue ones are not, except an exercise followed directly by the closing.
- Text at least 36 px, labels at least 28 px (18 and 14 pt). When it does not fit, cut the text or split the slide.
- Headline size is `--h` on the `h1`/`h2`: 104-200 px; the task under the time on slide 06 is 72 px. End it with `<span class="sl-dot">.</span>`. Break by sense with `<br>`, and put `&nbsp;` after one-letter words.
- One main label per slide, opened by `<span class="bn-blocks"></span>`. It says what the slide is, not the headline again.
- Numbers 01, 02 only when the order matters. Slide 05 has a plain list; for steps use slide 09.
- `sl-seg--half` on the progress bar when the full one would run into a photo or a second colour.
- The grid (`sl-grid`) goes on dark and blue slides without a photo.
- `broniszewski.net` only on the last slide.
- Polish, first person singular, the room as "Wy" ("Wasze repo"). Technical terms stay in English. No slogans, no hype, no exclamation marks.
- Every number has a source you can name when asked. Sample data is labelled "Dane przykładowe".
