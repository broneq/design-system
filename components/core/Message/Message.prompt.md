The result of an action or a state of the whole view. The title says what happened, the text says what to do next. Place it next to the control that caused it.

```jsx
<Message tone="error" title="Nie udało się zapisać.">Sprawdź połączenie i spróbuj ponownie.</Message>
<Message tone="success" title="Zapisano zmiany.">Raport odświeży się za chwilę.</Message>
<Message title="Pomiar trwa do piątku.">Do tego czasu wyniki są niepełne.</Message>
```

An error in one field belongs under that field (`error` on `Field`), not here. Screen readers read a message when it appears, so render it after the event, not hidden from the start.
