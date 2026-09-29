'use client';

import { useEffect } from 'react';

export function AmplitudeInit() {
  useEffect(() => {
    const init = () => {
      // Lightweight analytics-only SDK (no session replay recorder) - the
      // @amplitude/unified package pulled in a full session-replay recording
      // library that added ~270 KiB, most of it unused, per a Lighthouse audit.
      import('@amplitude/analytics-browser').then(({ init: initAmplitude }) => {
        initAmplitude('13bc99dd567c6cf22391496448bb1a3d', {
          autocapture: true,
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
