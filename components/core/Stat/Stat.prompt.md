Stat - one proof metric. Use only for numbers that carry proof (results, duration, team size), 2-4 per row inside `.bn-cols`. Always say what was measured and, when it matters, the context in `note`.

```jsx
<div className="bn-cols bn-cols--3">
  <Stat value="3 dni" label="Czas do review" note="Mediana, 12 osób" />
  <Stat value="400 linii" label="Średni pull request" note="Ostatnie 90 dni" />
  <Stat value="6-10 tyg." label="Pilotaż" />
</div>
<p className="bn-footnote">Dane przykładowe</p>
```
