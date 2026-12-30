Opens every content section: label with slanted blocks, Archivo 800 title ending in a blue period, optional grey second line (`titleMuted`) that finishes the thought, optional lead (`subtitle`). Left-aligned by default.

```jsx
<SectionHeader eyebrow="Proces" title="Cztery kroki." titleMuted="Od diagnozy do nowych zasad." />
<SectionHeader eyebrow="Co dostajesz" title="Trzy rezultaty." subtitle="Zostają w zespole po zakończeniu pilotażu." />
<SectionHeader eyebrow="Proces" eyebrowPrefix="01 /" title="Cztery kroki." />
```

- Sentence case, 2-5 words per line, never Title Case.
- Every section with a label gets the blocks. The rule "once per graphic" is for posts and slides, not for pages.
- `eyebrowPrefix="01 /"` replaces the blocks only when the sections are steps of one sequence.
- With an action beside it, wrap the header and the action in `.bn-section-row`.
- `align="center"` only for a standalone centred block; page sections stay left-aligned.
