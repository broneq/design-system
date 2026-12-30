/**
 * Segmented progress bar (3px bars, 8px gap). Done = full ink, current = blue (ink on .bn-blue), rest = 20%. Optional mono labels under each bar;
 * at ≤768px they give way to one line that names the current step: "Krok 2 z 4: Architektura".
 */
export interface SegmentsProps {
  /** Number of segments (defaults to labels.length) */
  count?: number;
  /** 0-based index of the current (blue) segment */
  current?: number;
  /** Segments before this index render as done; defaults to current */
  done?: number;
  labels?: string[];
  /** Accessible name of the progress bar, default "Postęp". Say what progresses, e.g. "Etapy pilotażu" */
  label?: string;
  /** Word before the number in the phone line and for screen readers, default "Krok" */
  stepPrefix?: string;
  className?: string;
  style?: any;
}
export declare function Segments(props: SegmentsProps): JSX.Element;
/** Mono "01 / 06" counter; current in full ink. */
export interface CounterProps { current?: number; total?: number; className?: string }
export declare function Counter(props: CounterProps): JSX.Element;
