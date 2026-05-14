'use client';

import { useEffect } from 'react';

export function AmplitudeInit() {
  useEffect(() => {
    const init = () => {
      import('@amplitude/unified').then(({ initAll }) => {
        initAll('13bc99dd567c6cf22391496448bb1a3d', {
          analytics: { autocapture: true },
          sessionReplay: { sampleRate: 0.1 },
        });
      });
    };

    if ('requestIdleCallback' in window) {
      const id = requestIdleCallback(init, { timeout: 6000 });
      return () => cancelIdleCallback(id);
    }
    const id = setTimeout(init, 4000);
    return () => clearTimeout(id);
  }, []);
  return null;
}
