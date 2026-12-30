A control whose icon everyone recognises. For anything else use a `Button` with words.

```jsx
<IconButton icon="menu" label="Otwórz menu" aria-expanded={open} aria-controls="menu" onClick={toggle} />
<IconButton icon="download" label="Pobierz raport" href="/raport.pdf" />
```

Icons never decorate a card, a list or a headline. A new icon needs a function first; draw it on the 24px grid with a 1.75px line and square ends.
