import CompanyPage, { companyMeta } from '../../../components/company/CompanyPage';
import { COMPANY_HISTORY } from '../../../data/company';

export const metadata = companyMeta(COMPANY_HISTORY);

export default function Page() {
  return <CompanyPage page={COMPANY_HISTORY} />;
}
