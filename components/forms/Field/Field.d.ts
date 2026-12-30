import type { InputHTMLAttributes } from 'react';
/**
 * One form field: mono label, 52px control with a 3:1 border, then a hint or an error. Text input by default, `options` makes it a select, `multiline` a textarea.
 * Every other prop goes to the control. Lay fields out in `.bn-field-grid` (2 columns, 1 at ≤768px).
 */
export interface FieldProps extends Omit<InputHTMLAttributes<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>, 'placeholder'> {
  label: string;
  /** Help shown under the control; the error replaces it */
  hint?: string;
  /** Message under the control; also sets the red border and aria-invalid */
  error?: string;
  /** Choices: renders a select */
  options?: string[];
  /** An example of the format, or the empty choice of a select ("Wybierz…"). Never the only label */
  placeholder?: string;
  multiline?: boolean;
  /** Rows of a textarea, default 5 */
  rows?: number;
  /** Full row in .bn-field-grid */
  full?: boolean;
}
export declare function Field(props: FieldProps): JSX.Element;
