Checkbox when several answers can be true, Radio when exactly one can. From about six options a `Field` with `options` reads better.

```jsx
<ChoiceGroup legend="Zakres" hint="Możesz wybrać kilka.">
  <Checkbox label="Pomiar przed zmianą" defaultChecked />
  <Checkbox label="Raport po miesiącu" />
</ChoiceGroup>
<ChoiceGroup legend="Zasięg">
  <Radio name="zasieg" value="zespol" label="Jeden zespół" defaultChecked />
  <Radio name="zasieg" value="dzial" label="Cały dział" />
</ChoiceGroup>
```

The label is a statement or an option name, without a question mark. The whole row is clickable.
