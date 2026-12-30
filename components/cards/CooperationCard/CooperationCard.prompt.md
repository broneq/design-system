Engagement format (workshop, diagnosis, pilot) in a `.bn-cols--3` row. Order them as a ladder from the smallest commitment to the biggest and mark the main offer `featured` (one card at most). Give every card a link: its details when there are any, otherwise the contact ("Zapytaj").

```jsx
<div className="bn-cols bn-cols--3">
  <CooperationCard duration="2 tygodnie" title="Diagnoza" ideal="..." scope={['Warsztat i pomiary', 'Raport z priorytetami']} link="#kontakt" linkLabel="Zapytaj" />
  <CooperationCard featured duration="6-10 tygodni" title="Pilotaż" ideal="..." scope={['Pomiar przed i po']} link="#pilotaz" />
</div>
```

Keep scope items short and don't repeat the process steps shown elsewhere on the page.
