Comparison or list of records. Put the unit in the cell ("4 godz.") when it changes between rows, otherwise in the column name.

```jsx
<Table caption="Czas etapów przed i po zmianie" highlight={1}
  columns={['Etap', { label: 'Przed', numeric: true }, { label: 'Po', numeric: true }]}
  rows={[['Kodowanie', '2 dni', '2 dni'], ['Review', '3 dni', '4 godz.'], ['Testy', '1 dzień', '1 dzień']]} />
<p className="bn-footnote">Dane przykładowe</p>
```

Give the source and the sample size in `p.bn-footnote` below. Add `Pagination` under a long list.
