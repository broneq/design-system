import type { ReactNode } from 'react';
/**
 * State of something right now: square blue dot (ink on .bn-blue) + grey mono text, 16px. Blocks open a section, the dot shows a state.
 */
export interface StatusProps { children?: ReactNode; className?: string }
export declare function Status(props: StatusProps): JSX.Element;
