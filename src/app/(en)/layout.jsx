import { Urbanist } from 'next/font/google';
import Script from 'next/script';
import SmoothScroll from '../../components/ui/SmoothScroll';
import CookieConsent from '../../components/ui/CookieConsent';
import WhatsAppFloat from '../../components/ui/WhatsAppFloat';
import { SITE_URL, OFFICES, MAIN_PHONE } from '../../data/site';
import { PAGE_SEO } from '../../data/seo';
import '../globals.css';

const urbanist = Urbanist({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-urbanist',
  display: 'swap',
});

const GTM_ID = 'GTM-TMXDB42W';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: PAGE_SEO['/'].metaTitle,
  description: PAGE_SEO['/'].metaDescription,
  applicationName: 'Absolute Solutions',
  icons: { icon: '/favicon.svg' },
  robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  openGraph: {
    siteName: 'Absolute Solutions',
    locale: 'en_US',
    type: 'website',
    images: [{ url: '/images/og/og-global.jpg', width: 1200, height: 630, alt: 'Absolute Solutions' }],
  },
  twitter: { card: 'summary_large_image', images: ['/images/og/og-global.jpg'] },
};

// Global Organization entity (LocalBusiness is emitted ONLY on permanently staffed office pages: Riyadh & Lahore).
const ORG_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'Absolute Solutions',
      alternateName: ['AbSol', 'Absolute Solutions Riyadh', 'Absolute Solutions Cybersecurity'],
      url: SITE_URL,
      logo: `${SITE_URL}/images/Logo.png`,
      foundingDate: '2003',
      description:
        'Absolute Solutions is an ISO 27001:2022 and ISO 9001:2015 certified cybersecurity company founded in Riyadh in 2003, providing security assessment & testing (VAPT), SOC services, cybersecurity services and solutions, and the Raptor Eye platform.',
      telephone: MAIN_PHONE,
      email: 'salesksa@ab-sol.net',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'King Abdullah Road, Exit 10, P.O. Box 7021',
        postalCode: '12482',
        addressLocality: 'Riyadh',
        addressCountry: 'SA',
      },
      areaServed: ['SA', 'PK', 'US', 'AU', 'GB'],
      hasCredential: ['ISO/IEC 27001:2022', 'ISO 9001:2015'],
      knowsAbout: [
        'Cybersecurity',
        'Security assessment and testing',
        'Vulnerability Assessment and Penetration Testing (VAPT)',
        'Web application, network, cloud, Microsoft 365, mobile and API security testing',
        'Security Operations Center (SOC)',
        'SIEM, XDR and SOAR',
        'Threat detection, threat intelligence and incident management',
        'Compliance evidence for NCA ECC, SAMA CSF, SBP, SECP, PDPL, ISO 27001 and PCI DSS',
        'Raptor Eye cybersecurity platform',
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Absolute Solutions cybersecurity services',
        itemListElement: [
          { '@type': 'OfferCatalog', name: 'VAPT (Vulnerability Assessment & Penetration Testing)', url: `${SITE_URL}/vapt` },
          { '@type': 'OfferCatalog', name: 'SOC Management', url: `${SITE_URL}/soc-management` },
          { '@type': 'OfferCatalog', name: 'Raptor Eye Cybersecurity Platform', url: `${SITE_URL}/products/raptor-eye` },
        ],
      },
      contactPoint: OFFICES.map((o) => ({
        '@type': 'ContactPoint',
        contactType: 'sales',
        telephone: o.phone,
        email: o.email,
        areaServed: o.country,
      })),
      sameAs: [
        'https://www.linkedin.com/company/absolue-solutions/',
        'https://www.facebook.com/absolutesolutions1',
        'https://www.youtube.com/@AbsoluteSolutions1',
        'https://x.com/absoleSolution',
        'https://www.raptoreye.net/',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'Absolute Solutions',
      inLanguage: 'en',
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
  ],
};

export default function EnglishRootLayout({ children }) {
  return (
    <html lang="en" dir="ltr" className={urbanist.variable} suppressHydrationWarning>
      <body className="font-sans antialiased bg-ink text-white overflow-x-hidden" suppressHydrationWarning>
        <Script id="consent-default" strategy="beforeInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('consent','default',{ad_storage:'denied',analytics_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',wait_for_update:500});`}
        </Script>
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
        <Script id="tiktok-pixel" strategy="afterInteractive">
          {`!function(w,d,t){w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie","holdConsent","revokeConsent","grantConsent"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var r="https://analytics.tiktok.com/i18n/pixel/events.js",o=n&&n.partner;ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=r,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};n=document.createElement("script");n.type="text/javascript",n.async=!0,n.src=r+"?sdkid="+e+"&lib="+t;e=document.getElementsByTagName("script")[0];e.parentNode.insertBefore(n,e)};ttq.load('DC7V2RRC77U1013HHTI0');ttq.page();}(window,document,'ttq');`}
        </Script>
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
            title="Google Tag Manager"
          />
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_LD) }} />
        <SmoothScroll />
        {children}
        <WhatsAppFloat lang="en" />
        <CookieConsent />
      </body>
    </html>
  );
}
