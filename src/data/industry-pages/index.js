// Industry pages: /solutions/[slug], listed under Solutions > By Industry. One file per page in this folder.

import smallBusiness from './small-business';
import federalGovernment from './federal-government';
import departmentOfWar from './department-of-war';
import stateLocal from './state-local-government';
import financialServices from './financial-services';
import healthcare from './healthcare';
import electionSecurity from './election-security';
import education from './education';
import retail from './retail';
import manufacturing from './manufacturing';
import energyUtilities from './energy-utilities';
import telecommunications from './telecommunications';
import technologySaas from './technology-saas';

export const INDUSTRY_PAGES = [smallBusiness, federalGovernment, departmentOfWar, stateLocal, financialServices, healthcare, electionSecurity, education, retail, manufacturing, energyUtilities, telecommunications, technologySaas];
export const INDUSTRY_BY_SLUG = Object.fromEntries(INDUSTRY_PAGES.map((p) => [p.slug, p]));
