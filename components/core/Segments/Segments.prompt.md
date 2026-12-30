Segments - progress through a real sequence (process steps, a multi-step form). The current segment is blue. Counter - "07 / 24".

```jsx
<Segments current={1} label="Etapy pilotażu" labels={['Diagnoza', 'Architektura', 'Wdrożenie', 'Utrwalenie']} />
<Counter current={2} total={4} />
```

- `current` counts from 0. `label` names the bar for screen readers.
- On phones the labels under the bars are replaced by one line: "Krok 2 z 4: Architektura". Without `labels` only the bars show.
