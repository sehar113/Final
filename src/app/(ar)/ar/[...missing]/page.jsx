import { notFound } from 'next/navigation';

export const metadata = { title: 'الصفحة غير موجودة | Absolute Solutions', robots: { index: false } };

// Any /ar/... address without a page: shows the Arabic 404 page (../not-found.jsx) with status 404.
export default function MissingArabicPage() {
  notFound();
}
