Ready consultation-request form. Put a SectionHeader above it; the form itself has no heading. For any other form compose `Field`, `Checkbox`, `Radio` and `Button` in the same way.

```jsx
<ContactForm
  privacyHref="#polityka-prywatnosci"
  contactEmail="adres@example.com"
  onSubmit={async (values) => {
    const response = await fetch('/api/kontakt', { method: 'POST', body: JSON.stringify(values) });
    if (!response.ok) throw new Error('HTTP ' + response.status);
  }}
/>
```

- `onSubmit` must return a promise that rejects on failure, otherwise the form thanks for a message that never arrived.
- Success replaces the form in place: "Dzięki, wiadomość dotarła." plus a link that opens an empty form.
- Failure shows a `Message` above the button, keeps the text and changes the button to "Wyślij ponownie". Pass `contactEmail` so the reader has another way.
- Errors sit under each field: "To pole jest wymagane." / "Wpisz adres w formacie nazwa@firma.pl."
