import type { ReactNode } from 'react';
/**
 * Boxed message with a 1px border in the status colour: info (ink), success (green), error (red). Bold title, one or two sentences below.
 * Green and red appear only here and in field errors. An error is announced at once (role="alert"), the others politely (role="status").
 */
export interface MessageProps {
  tone?: 'info' | 'success' | 'error';
  /** What happened, one short sentence */
  title?: string;
  /** What to do next */
  children?: ReactNode;
  className?: string;
}
export declare function Message(props: MessageProps): JSX.Element;
