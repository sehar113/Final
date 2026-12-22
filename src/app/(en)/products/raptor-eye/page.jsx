import { permanentRedirect } from 'next/navigation';

// Moved to /services/raptor-eye (Dec 2026). Also 301-redirected in redirects.mjs.
// Delete the folder with `npm run cleanup:old`.
export default function Retired() {
  permanentRedirect('/services/raptor-eye');
}
