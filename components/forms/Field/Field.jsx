import React from 'react';
// Label, control, then the error or the hint. Other props (value, onChange, autoComplete, rows...) go to the control.
export function Field({ label, hint, error, options, placeholder, multiline = false, full = false, required, id, className, ...rest }) {
  const auto = React.useId();
  const fieldId = id || auto;
  const note = error || hint;
  const control = {
    ...rest, id: fieldId, required,
    className: 'bn-input' + (error ? ' is-invalid' : ''),
    'aria-invalid': error ? true : undefined,
    'aria-describedby': note ? fieldId + '-note' : undefined,
  };
  return (
    <div className={['bn-field', full && 'bn-field--full', className].filter(Boolean).join(' ')}>
      <label htmlFor={fieldId}>{label}{required && <span className="req" aria-hidden="true"> *</span>}</label>
      {options ? <select {...control}>{placeholder && <option value="">{placeholder}</option>}{options.map((o) => <option key={o} value={o}>{o}</option>)}</select>
        : multiline ? <textarea rows={5} placeholder={placeholder} {...control} />
        : <input type="text" placeholder={placeholder} {...control} />}
      {note && <p className={error ? 'error' : 'hint'} id={fieldId + '-note'}>{note}</p>}
    </div>
  );
}
