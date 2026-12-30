import React from 'react';
function Choice({ type, label, className, ...rest }) {
  return <label className={['bn-choice', className].filter(Boolean).join(' ')}><input {...rest} type={type} /><span>{label}</span></label>;
}
export function Checkbox(props) { return <Choice {...props} type="checkbox" />; }
export function Radio(props) { return <Choice {...props} type="radio" />; }
export function ChoiceGroup({ legend, hint, error, children, className }) {
  const id = React.useId();
  const note = error || hint;
  return (
    <fieldset className={['bn-choice-group', error && 'is-invalid', className].filter(Boolean).join(' ')} aria-describedby={note ? id : undefined}>
      <legend>{legend}</legend>
      {children}
      {note && <p className={error ? 'error' : 'hint'} id={id}>{note}</p>}
    </fieldset>
  );
}
