import { notFound } from 'next/navigation';

// Retired: industry pages live under /solutions (301 redirects in redirects.mjs).
// Deleted by `npm run cleanup:old`.
export const dynamicParams = false;

export function generateStaticParams() {
  return [];
}

export default function Page() {
  notFound();
}
