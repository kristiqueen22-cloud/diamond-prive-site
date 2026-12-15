import type { DetailedHTMLProps, HTMLAttributes } from 'react';

export interface HyperFramesPlayerElement extends HTMLElement {
  src: string;
  autoplay?: boolean;
  loop?: boolean;
  controls?: boolean;
  muted?: boolean;
  play?: () => Promise<void> | void;
  pause?: () => void;
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'hyperframes-player': DetailedHTMLProps<
        HTMLAttributes<HyperFramesPlayerElement> & {
          src?: string;
          autoplay?: boolean | string;
          loop?: boolean | string;
          controls?: boolean | string;
          muted?: boolean | string;
        },
        HyperFramesPlayerElement
      >;
    }
  }
}
