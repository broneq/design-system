/**
 * Lead form built from Field, Button and Message: name, company, email, phone, team size, challenge.
 * Validation runs on submit, then live on every change; focus moves to the first invalid field and a polite live region announces the count.
 * While `onSubmit` runs the button is disabled and reads "Wysyłam…". Only when it resolves is the form replaced by a focused confirmation;
 * when it rejects, an error message appears above the button and the text stays in the form.
 */
export interface ContactFormProps {
  /** Return a promise that rejects when sending fails. fetch does not reject on 4xx and 5xx, so check response.ok and throw */
  onSubmit?: (values: { name: string; company: string; email: string; phone: string; team: string; description: string }) => void | Promise<unknown>;
  submitLabel?: string;
  /** Adds a "Polityka prywatności" link to the privacy note under the submit button. */
  privacyHref?: string;
  /** Address offered when sending fails: "Spróbuj ponownie albo napisz na ..." */
  contactEmail?: string;
}
export declare function ContactForm(props: ContactFormProps): JSX.Element;
