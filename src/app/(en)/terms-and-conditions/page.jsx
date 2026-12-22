import LegalPage, { legalMeta } from '../../../components/legal/LegalPage';
import { TERMS as L } from '../../../data/legal';

export const metadata = legalMeta({ path: L.path, title: L.metaTitle, description: L.metaDescription });

export default function Page() {
  return <LegalPage {...L} />;
}
