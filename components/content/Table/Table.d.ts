import type { ReactNode } from 'react';
/**
 * Data table: mono column names over a 2px line, hairlines between rows, no boxes and no stripes. Numbers align right.
 * One row can be highlighted with a blue square and ink text. Scrolls sideways inside itself when it does not fit.
 */
export interface TableColumn {
  label: string;
  /** Right-aligned, tabular figures */
  numeric?: boolean;
}
export interface TableProps {
  /** What the table shows; read by screen readers, not visible */
  caption: string;
  columns: (string | TableColumn)[];
  /** The first cell of each row names the row */
  rows: ReactNode[][];
  /** 0-based index of the one row that matters most */
  highlight?: number;
}
export declare function Table(props: TableProps): JSX.Element;
