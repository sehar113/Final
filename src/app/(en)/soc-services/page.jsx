import { permanentRedirect } from 'next/navigation';

// Retired (Dec 2026 restructure). next.config.mjs already 301-redirects this URL;
// this stub is a fallback. Deleted by `npm run cleanup:old`.
export default function Page() {
  permanentRedirect('/soc-management');
}
