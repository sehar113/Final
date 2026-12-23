import { Urbanist } from 'next/font/google';
import SmoothScroll from '../components/ui/SmoothScroll';
import GoogleTagManager from '../components/ui/GoogleTagManager';
import CookieConsent from '../components/ui/CookieConsent';
import WhatsAppFloat from '../components/ui/WhatsAppFloat';
import NotFoundPage from '../components/ui/NotFoundPage';
import './globals.css';

// 404 page for every address that matches no route. It replaces the root layout, so it loads its own
// font and styles. Wrong addresses inside a section (/services/...) use src/app/(en)/not-found.jsx, and
// Arabic ones (/ar/...) use src/app/(ar)/ar/not-found.jsx.
const urbanist = Urbanist({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-urbanist',
  display: 'swap',
});

export const metadata = {
  title: 'Page not found | Absolute Solutions',
  description: 'The page you are looking for does not exist or has moved.',
  icons: { icon: '/favicon.svg' },
};

export default function GlobalNotFound() {
  return (
    <html lang="en" dir="ltr" className={urbanist.variable} suppressHydrationWarning>
      <head>
        <GoogleTagManager />
      </head>
      <body className="font-sans antialiased bg-ink text-white overflow-x-hidden" suppressHydrationWarning>
        <SmoothScroll />
        <NotFoundPage />
        <WhatsAppFloat lang="en" />
        <CookieConsent />
      </body>
    </html>
  );
}
