import type { ReactNode } from 'react';
/**
 * One step of a process: hairline card with a 3px top edge, mono number, Archivo 700 title, text and an optional checklist.
 * Everything is grey except the `current` step, which gets a blue edge and number.
 */
export interface StepProps {
  /** Renders as 01, 02… */
  number: number;
  title: string;
  description?: string;
  points?: string[];
  /** The step the reader is on, or the one the page is about. One at most */
  current?: boolean;
}
export declare function Step(props: StepProps): JSX.Element;
/** Ordered row of steps on .bn-cols: 2 columns at ≤1024px, 1 at ≤768px. Numbers, titles and texts line up across the row. */
export interface StepsProps { columns?: 2 | 3 | 4; children?: ReactNode }
export declare function Steps(props: StepsProps): JSX.Element;
