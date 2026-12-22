'use client';

import { useEffect } from 'react';

/** Pushes GA4 Content Group & region context into window.dataLayer on navigation. */
export default function AnalyticsRegion({
  contentGroup = 'general',
  marketRegion = 'global',
  serviceCategory = 'general',
  pageLanguage = 'en',
}) {
  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'region_context',
      content_group: contentGroup,
      market_region: marketRegion,
      service_category: serviceCategory,
      page_language: pageLanguage,
    });
  }, [contentGroup, marketRegion, serviceCategory, pageLanguage]);

  return null;
}
