import { permanentRedirect } from 'next/navigation';

// Retired in the final website structure (Dec 2026). Also 301-redirected in redirects.mjs.
// Delete the folder with `npm run cleanup:old`.
export default function Retired() {
  permanentRedirect('/vapt');
}
