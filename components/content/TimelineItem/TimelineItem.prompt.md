Readable timeline row for experience or process phases - wrap rows in `<Timeline>` (an `<ol>` with a 2px `--line-strong` top rule). Desktop: period | title + meta | description | status chip. At ≤1024px the row stacks and the status chip moves onto the period line.

```jsx
<Timeline>
  <TimelineItem label="Tydzień 1-2" title="Diagnoza" meta="Warsztat · pomiary" description="Mapa procesu i czas każdego etapu." status="Gotowe" />
  <TimelineItem label="Tydzień 3-8" title="Pilotaż" meta="Jeden zespół" description="Limit wielkości PR i stałe okna na review." status="Teraz" current />
</Timeline>
```

`current` marks one row at most: a short accent segment over the label, an accent label and an inverted status chip. Keep the chip short (a duration or state), it has a fixed 120px column on desktop. Skip `status` when it would only repeat the label ("Tydzień 1-2" + "2 tyg."): with no chips the timeline drops that column.
