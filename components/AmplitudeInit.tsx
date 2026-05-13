'use client';

import { useEffect } from 'react';
import * as amplitude from '@amplitude/unified';

export function AmplitudeInit() {
  useEffect(() => {
    amplitude.initAll('13bc99dd567c6cf22391496448bb1a3d', {
      analytics: { autocapture: true },
      sessionReplay: { sampleRate: 1 },
    });
    console.log('[Amplitude] initialized');
  }, []);
  return null;
}
