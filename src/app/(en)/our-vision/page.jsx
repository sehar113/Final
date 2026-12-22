import CompanyPage, { companyMeta } from '../../../components/company/CompanyPage';
import { OUR_VISION } from '../../../data/company';

export const metadata = companyMeta(OUR_VISION);

export default function Page() {
  return <CompanyPage page={OUR_VISION} />;
}
