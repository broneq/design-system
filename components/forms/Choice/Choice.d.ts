import type { InputHTMLAttributes, ReactNode } from 'react';
/** Native checkbox or radio, 22px, blue when selected, with its label. Every other prop goes to the input. */
export interface ChoiceProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> { label: ReactNode }
/** Square box: several can be selected, or one on/off answer. */
export declare function Checkbox(props: ChoiceProps): JSX.Element;
/** Round button, the one round shape in the system, because people recognise it: exactly one of a group. Give the group one `name`. */
export declare function Radio(props: ChoiceProps): JSX.Element;
/** Fieldset with a mono legend and an optional hint or error. Required around radios. */
export interface ChoiceGroupProps { legend: string; hint?: string; error?: string; children?: ReactNode; className?: string }
export declare function ChoiceGroup(props: ChoiceGroupProps): JSX.Element;
