'use client';

import { useEffect } from 'react';

/** Pushes GA4 Content Group & region context into window.dataLayer on navigation. */
export default function AnalyticsRegion({ region = 'global', category = 'general', language = 'en' }) {
  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'region_context',
      content_group: region,
      market_region: region,
      service_category: category,
      page_language: language,
    });
  }, [region, category, language]);

  return null;
}
