import type { ReactNode, MouseEventHandler } from 'react';
/**
 * Mono uppercase CTA (JetBrains Mono 13px, 0.12em), 2px radius, 16×24 padding. Works on light, .bn-dark and .bn-blue. `sm` grows to 44px on touch screens.
 */
export interface ButtonProps {
  /** primary = blue fill; secondary = hairline border; inverse = white fill (on .bn-blue or a photo); link = text only. Legacy 'outline'/'white-outline' map to secondary/inverse. */
  variant?: 'primary' | 'secondary' | 'inverse' | 'link' | 'outline' | 'white-outline';
  size?: 'md' | 'sm';
  /** true = "→", or pass a glyph such as "↗" */
  arrow?: boolean | string;
  as?: 'a' | 'button';
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  target?: string;
  rel?: string;
  block?: boolean;
  /** Flat grey, no hover. Always renders a <button>, because a link cannot be disabled */
  disabled?: boolean;
  className?: string;
  onClick?: MouseEventHandler;
  children?: ReactNode;
}
export declare function Button(props: ButtonProps): JSX.Element;
