import type { ReactNode } from 'react';
/**
 * Mono uppercase label (JetBrains Mono 16px, 0.06em) opened by two slanted blue blocks. Sits above the headline of a page or a section.
 */
export interface EyebrowProps {
  children?: ReactNode;
  /** Replaces the blocks: "01 /" in a real sequence, or null for a bare label. Never "//" */
  prefix?: string | null;
  /** muted = grey text (default); accent = blue text */
  tone?: 'muted' | 'accent';
  as?: 'p' | 'span' | 'div';
  className?: string;
}
export declare function Eyebrow(props: EyebrowProps): JSX.Element;
