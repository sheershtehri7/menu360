import React from 'react';

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'model-viewer': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        src?: string;
        alt?: string;
        'auto-rotate'?: boolean | string;
        'rotation-per-second'?: string;
        'camera-controls'?: boolean | string;
        'disable-zoom'?: boolean | string;
        'min-camera-orbit'?: string;
        'max-camera-orbit'?: string;
        'touch-action'?: string;
        'interaction-prompt'?: string;
        ar?: boolean | string;
        'ar-modes'?: string;
        'shadow-intensity'?: string;
        exposure?: string;
        'environment-image'?: string;
        class?: string;
      };
    }
  }
}
