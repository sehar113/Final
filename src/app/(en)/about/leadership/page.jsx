import { permanentRedirect } from 'next/navigation';

// Team section removed. next.config.mjs already 301-redirects this URL to /about;
// this stub is a fallback. Deleted by `npm run cleanup:old`.
export default function Page() {
  permanentRedirect('/about');
}
