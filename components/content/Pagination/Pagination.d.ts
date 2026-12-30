/**
 * Mono pager: "← Poprzednia", 44px number cells, "Następna →"; the current page is inverted ink. Longer lists shorten with "…".
 * At ≤768px the words disappear and the list keeps at most four numbers, so any number of pages fits a phone. Renders nothing when total ≤ 1.
 */
export interface PaginationProps {
  /** 1-based current page */
  current?: number;
  total?: number;
  onChange?: (page: number) => void;
  /** Without an arrow, the component adds it */
  prevLabel?: string;
  nextLabel?: string;
}
export declare function Pagination(props: PaginationProps): JSX.Element | null;
