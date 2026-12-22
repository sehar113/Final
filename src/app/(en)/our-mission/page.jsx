import CompanyPage, { companyMeta } from '../../../components/company/CompanyPage';
import { OUR_MISSION } from '../../../data/company';

export const metadata = companyMeta(OUR_MISSION);

export default function Page() {
  return <CompanyPage page={OUR_MISSION} />;
}
