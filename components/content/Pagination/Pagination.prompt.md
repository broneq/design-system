Numbered pagination for a list or a table.

```jsx
<Pagination current={page} total={12} onChange={setPage} />
```

Pass the full number of pages; the component shortens the list. `prevLabel` and `nextLabel` are words only ("Poprzednia", "Następna"): the arrows are added, and "strona" completes the name for screen readers.
