import type { ReactNode } from 'react';
/** List with 6px grey square bullets (.list-check). At most one item can be highlighted: blue square, ink text, weight 500. */
export interface CheckListProps {
  items: ReactNode[];
  /** 0-based index of the one item that matters most */
  highlight?: number;
  className?: string;
}
export declare function CheckList(props: CheckListProps): JSX.Element;
