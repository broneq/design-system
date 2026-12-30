import React from 'react';
import { Button } from '../../core/Button/Button.jsx';
import { Message } from '../../core/Message/Message.jsx';
import { Field } from '../Field/Field.jsx';
const FIELDS = [
  { id: 'name', label: 'Imię i nazwisko', required: true, autoComplete: 'name' },
  { id: 'company', label: 'Nazwa firmy', required: true, autoComplete: 'organization' },
  { id: 'email', label: 'E-mail', required: true, type: 'email', autoComplete: 'email' },
  { id: 'phone', label: 'Telefon', type: 'tel', autoComplete: 'tel' },
  { id: 'team', label: 'Wielkość zespołu IT', required: true, full: true, placeholder: 'Wybierz…', options: ['do 10 osób', '10-30 osób', '30-80 osób', 'ponad 80 osób'] },
  { id: 'description', label: 'Opis wyzwania', required: true, full: true, multiline: true, rows: 8 },
];
const EMPTY = Object.fromEntries(FIELDS.map((f) => [f.id, '']));
function validate(v) {
  const errs = {};
  FIELDS.forEach((f) => { if (f.required && !v[f.id].trim()) errs[f.id] = 'To pole jest wymagane.'; });
  if (!errs.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) errs.email = 'Wpisz adres w formacie nazwa@firma.pl.';
  return errs;
}
export function ContactForm({ onSubmit, submitLabel = 'Wyślij zapytanie', privacyHref, contactEmail }) {
  const [v, setV] = React.useState(EMPTY);
  const [errs, setErrs] = React.useState({});
  const [tried, setTried] = React.useState(false);
  // idle -> sending -> sent, or failed; from failed the user sends again
  const [status, setStatus] = React.useState('idle');
  const form = React.useRef(null);
  const done = React.useRef(null);
  // After the first submit, errors follow the input so a fixed field clears at once.
  const set = (k) => (e) => { const next = { ...v, [k]: e.target.value }; setV(next); if (tried) setErrs(validate(next)); };
  const submit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    const found = validate(v);
    setTried(true);
    setErrs(found);
    const first = FIELDS.find((f) => found[f.id]);
    if (first) {
      const el = form.current.querySelector('#cf-' + first.id);
      el.focus({ preventScroll: true });
      el.scrollIntoView({ block: 'center' });
      return;
    }
    setStatus('sending');
    try {
      if (onSubmit) await onSubmit(v);
      setStatus('sent');
    } catch (err) {
      console.error(err);
      setStatus('failed');
    }
  };
  // The button was disabled while sending and lost focus, so each result puts focus back where the user continues.
  React.useEffect(() => {
    if (status === 'sent') { done.current.focus({ preventScroll: true }); done.current.scrollIntoView({ block: 'center' }); }
    if (status === 'failed') form.current.querySelector('[type=submit]').focus({ preventScroll: true });
  }, [status]);
  if (status === 'sent') {
    return (
      <div className="bn-form-done" ref={done} tabIndex={-1} role="status">
        <p className="title">Dzięki, wiadomość dotarła.</p>
        <p className="text">Odezwę się w ciągu jednego dnia roboczego z propozycją terminu rozmowy.</p>
        <Button as="button" variant="link" onClick={() => { setV(EMPTY); setErrs({}); setTried(false); setStatus('idle'); }}>Wyślij kolejne zapytanie</Button>
      </div>
    );
  }
  const count = Object.keys(errs).length;
  const sending = status === 'sending';
  const failed = status === 'failed';
  return (
    <form className="bn-form" noValidate onSubmit={submit} ref={form}>
      <p className="bn-sr-only" role="status" aria-live="polite">{sending ? 'Wysyłam wiadomość.' : count ? (count === 1 ? 'Popraw jedno pole.' : 'Popraw ' + count + (count < 5 ? ' pola.' : ' pól.')) : ''}</p>
      <div className="bn-field-grid">
        {FIELDS.map(({ id, ...f }) => <Field key={id} {...f} id={'cf-' + id} value={v[id]} onChange={set(id)} error={errs[id]} />)}
      </div>
      <div className="actions">
        {failed && (
          <Message tone="error" title="Nie udało się wysłać wiadomości.">
            Tekst został w formularzu. Spróbuj ponownie{contactEmail ? <> albo napisz na <a href={'mailto:' + contactEmail}>{contactEmail}</a></> : ' za chwilę'}.
          </Message>
        )}
        <Button as="button" type="submit" arrow={!sending} disabled={sending}>{sending ? 'Wysyłam…' : failed ? 'Wyślij ponownie' : submitLabel}</Button>
        <p className="note">Dane z formularza wykorzystam tylko do odpowiedzi na zapytanie.{privacyHref && <> <a href={privacyHref}>Polityka prywatności</a></>}</p>
      </div>
    </form>
  );
}
