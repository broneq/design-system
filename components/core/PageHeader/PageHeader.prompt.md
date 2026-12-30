Top of a page. Dark grid by default, left-aligned: label with blocks, H1, lead, optional tags and actions. No bar between the label and the headline.

```jsx
<PageHeader eyebrow="Usługi" title="Audyt procesu." subtitle="Dwa tygodnie pomiarów i rozmów z zespołem." actions={<Button href="#rozmowa" arrow>Umów rozmowę</Button>} />
<PageHeader size="md" eyebrow="Case study" title="Od arkuszy do systemu TMS." subtitle="..." tags={['TMS', 'Automatyzacja']} />
```

- Keep titles short, in sentence case, and end them with a period: it renders blue.
- `size="md"` when the title runs past about 6 words.
- `actions` holds the main action of the page, so nobody has to scroll to find it.
- Don't repeat the subtitle in `tags`.
