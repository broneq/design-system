import type { ButtonHTMLAttributes } from 'react';
/**
 * Icon in a 44px hairline box, ink. Only the five icons that do something: menu, close, search, download, external link.
 */
export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: 'menu' | 'close' | 'search' | 'download' | 'external';
  /** Accessible name and tooltip, verb first: "Otwórz menu" */
  label: string;
  /** Renders a link instead of a button */
  href?: string;
}
export declare function IconButton(props: IconButtonProps): JSX.Element;
