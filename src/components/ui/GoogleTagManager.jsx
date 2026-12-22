import { GTM_ID } from '../../data/site';

/*
 * Google's current Tag Manager install code (gtm.js plus gtag('js')), with the consent default first:
 * cookies stay off until the visitor presses Accept, then CookieConsent.jsx sends the update.
 *
 * The loader is created inside the inline script because React moves a plain <script async src> to the
 * top of <head>, where it could run before the consent default.
 */
const TAG = `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {ad_storage: 'denied', analytics_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', wait_for_update: 500});
gtag('js', new Date());
(function(){var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id=${GTM_ID}';document.head.appendChild(s);})();`;

/** Rendered in the <head> of both root layouts. The container id is GTM_ID in src/data/site.js. */
export default function GoogleTagManager() {
  return <script id="google-tag-manager" dangerouslySetInnerHTML={{ __html: TAG }} />;
}
