Every text input, select and textarea. The label is always visible; a placeholder does not replace it.

```jsx
<div className="bn-field-grid">
  <Field label="Nazwa projektu" hint="Widoczna w raporcie." required />
  <Field label="E-mail" type="email" autoComplete="email" error="Wpisz adres w formacie nazwa@firma.pl." />
  <Field label="Wielkość zespołu" options={['do 10 osób', '10-30 osób']} placeholder="Wybierz…" />
  <Field label="Repozytorium" disabled defaultValue="Podłączymy po rozmowie" />
  <Field label="Opis" multiline full />
</div>
```

- An error says how to fix the value, not only that it is wrong.
- Show errors after the first submit, then update them while the user types (see `ContactForm`).
- Checkboxes and radios are in `Choice`.
