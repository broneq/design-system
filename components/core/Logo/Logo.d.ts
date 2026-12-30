/** Wordmark "Broniszewski" + square period (Archivo 800), linked to the home page. Blue period on light and .bn-dark; all white on .bn-blue. */
export interface LogoProps {
  /** Default "/" */
  href?: string;
  /** Accessible name of the link */
  label?: string;
  /** All-white logo for a photo; .bn-blue does it by itself */
  white?: boolean;
  onClick?: (e: any) => void;
}
export declare function Logo(props: LogoProps): JSX.Element;
