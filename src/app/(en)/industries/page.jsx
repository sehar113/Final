import { permanentRedirect } from 'next/navigation';

// Industry pages live on raptoreye.net. next.config.mjs already 301-redirects every
// /industries URL; this stub is a fallback. Deleted by `npm run cleanup:old`.
export default function Page() {
  permanentRedirect('https://www.raptoreye.net/');
}
