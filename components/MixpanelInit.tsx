'use client';

import { useEffect } from 'react';

export function MixpanelInit() {
  useEffect(() => {
    const init = () => {
      import('mixpanel-browser').then((module) => {
        const mp = module.default;
        mp.init('0c2fe2fbf9a452978a34ef30cb5197d6', {
          api_host: 'https://api-eu.mixpanel.com',
          track_pageview: 'url-with-path',
          persistence: 'localStorage',
          debug: process.env.NODE_ENV === 'development',
        });
      });
    };

    if ('requestIdleCallback' in window) {
      const id = requestIdleCallback(init, { timeout: 6000 });
      return () => cancelIdleCallback(id);
    }
    const id = setTimeout(init, 4500);
    return () => clearTimeout(id);
  }, []);
  return null;
}
