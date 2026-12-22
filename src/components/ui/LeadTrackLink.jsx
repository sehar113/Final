'use client';

import React from 'react';

/**
 * Click-tracked anchor for WhatsApp, Phone, and Demo CTAs.
 * Fires GA4 `generate_lead` on direct WhatsApp / phone lead clicks.
 */
export default function LeadTrackLink({
  href,
  method = 'whatsapp_click',
  regionId = 'global',
  serviceName = '',
  className = '',
  target,
  rel,
  children,
}) {
  const handleClick = () => {
    if (typeof window === 'undefined') return;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'generate_lead',
      method,
      market_region: regionId,
      service_name: serviceName,
      landing_page: window.location.pathname,
    });
    window.ttq?.track?.('Contact', {
      content_name: serviceName || method,
      content_category: regionId,
    });
  };

  return (
    <a href={href} target={target} rel={rel} onClick={handleClick} className={className}>
      {children}
    </a>
  );
}
