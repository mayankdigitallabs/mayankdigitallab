'use client';

import { useEffect } from 'react';
import mixpanel from 'mixpanel-browser';

export function MixpanelInit() {
  useEffect(() => {
    mixpanel.init('0c2fe2fbf9a452978a34ef30cb5197d6', {
      track_pageview: 'url-with-path',
      persistence: 'localStorage',
      debug: process.env.NODE_ENV === 'development',
    });
    console.log('[Mixpanel] initialized');
  }, []);
  return null;
}
