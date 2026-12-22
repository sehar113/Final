import { Noto_Kufi_Arabic } from 'next/font/google';
import Script from 'next/script';
import SmoothScroll from '../../components/ui/SmoothScroll';
import CookieConsent from '../../components/ui/CookieConsent';
import WhatsAppFloat from '../../components/ui/WhatsAppFloat';
import { SITE_URL, MAIN_PHONE } from '../../data/site';
import '../globals.css';

const notoKufi = Noto_Kufi_Arabic({
  subsets: ['arabic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-noto-kufi',
  display: 'swap',
});

const GTM_ID = 'GTM-TMXDB42W';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'شركة أمن سيبراني في الرياض | Absolute Solutions',
  description:
    'شركة Absolute Solutions في الرياض منذ 2003: تقييم واختبار الأمن (VAPT)، وخدمات مركز العمليات الأمنية (SOC)، والحوكمة والامتثال للأمن السيبراني في السعودية.',
  applicationName: 'Absolute Solutions',
  icons: { icon: '/favicon.svg' },
  robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  openGraph: {
    siteName: 'Absolute Solutions',
    locale: 'ar_SA',
    type: 'website',
    images: [{ url: '/images/og/og-sa.jpg', width: 1200, height: 630, alt: 'Absolute Solutions | السعودية' }],
  },
  twitter: { card: 'summary_large_image', images: ['/images/og/og-sa.jpg'] },
};

const AR_ORG_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'Absolute Solutions',
      url: SITE_URL,
      logo: `${SITE_URL}/images/Logo.png`,
      foundingDate: '2003',
      telephone: MAIN_PHONE,
      email: 'salesksa@ab-sol.net',
      areaServed: ['SA'],
      hasCredential: ['ISO/IEC 27001:2022', 'ISO 9001:2015'],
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
      '@id': `${SITE_URL}/ar#website`,
      url: `${SITE_URL}/ar`,
      name: 'Absolute Solutions | السعودية',
      inLanguage: 'ar-SA',
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
  ],
};

export default function ArabicRootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl" className={notoKufi.variable} suppressHydrationWarning>
      <body className="font-[family-name:var(--font-arabic)] antialiased bg-ink text-white overflow-x-hidden" suppressHydrationWarning>
        <Script id="consent-default-ar" strategy="beforeInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('consent','default',{ad_storage:'denied',analytics_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',wait_for_update:500});`}
        </Script>
        <Script id="gtm-ar" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
        <Script id="tiktok-pixel-ar" strategy="afterInteractive">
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
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(AR_ORG_LD) }} />
        <SmoothScroll />
        {children}
        <WhatsAppFloat lang="ar" />
        <CookieConsent />
      </body>
    </html>
  );
}
