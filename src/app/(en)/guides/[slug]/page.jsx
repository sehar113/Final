import { notFound } from 'next/navigation';

// Retired in the final website structure (Dec 2026). Every URL here is 301-redirected in redirects.mjs,
// so this route is never reached. Delete the folder with `npm run cleanup:old`.
export const dynamicParams = false;

export function generateStaticParams() {
  return [];
}

export default function Retired() {
  notFound();
}
