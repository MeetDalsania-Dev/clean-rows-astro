// The two list hubs (/lists/by-job-title and /lists/by-industry): one card per list
// page, with one line on who is in the list. Every list page links back to its hub
// through the breadcrumb (see hubCrumb).
export type HubCard = [href: string, title: string, line: string];

export const JOB_TITLE_HUB: [string, string] = ["/lists/by-job-title", "Lists by job title"];
export const INDUSTRY_HUB: [string, string] = ["/lists/by-industry", "Lists by industry"];

export const jobTitleLists: HubCard[] = [
  ["/lists/ceo-email-list", "CEO email list", "CEOs, founders, presidents and owners."],
  ["/lists/cfo-email-list", "CFO email list", "CFOs, VPs of finance and finance directors."],
  ["/lists/coo-email-list", "COO email list", "COOs, VPs of operations and operations directors."],
  ["/lists/cmo-email-list", "CMO email list", "CMOs, VPs of marketing and heads of marketing."],
  ["/lists/cto-email-list", "CTO email list", "CTOs, VPs of engineering and heads of engineering."],
  ["/lists/cio-email-list", "CIO email list", "CIOs, VPs of IT and IT directors."],
  ["/lists/c-level-executives-email-list", "C level executives email list", "CEO, CFO, COO, CMO, CTO and CIO in one file."],
  ["/lists/vp-of-sales-email-list", "VP of Sales email list", "VPs of sales, heads of sales and CROs."],
  ["/lists/vp-of-operations-email-list", "VP of Operations email list", "VPs of operations, heads of operations and directors of operations."],
  ["/lists/marketing-director-email-list", "Marketing directors email list", "Marketing directors, heads of marketing and CMOs."],
  ["/lists/hr-director-email-list", "HR directors email list", "HR directors, heads of people and CHROs."],
  ["/lists/it-decision-makers-email-list", "IT decision makers email list", "CIOs, CTOs, IT directors and security heads."],
  ["/lists/general-managers-email-list", "General managers email list", "General managers and operations directors."],
  ["/lists/recruiters-email-list", "Recruiters email list", "Agency recruiters, search partners and talent teams."],
  ["/lists/software-engineers-email-list", "Software engineers email list", "Engineers and engineering managers by specialty."],
  ["/lists/ai-machine-learning-professionals-email-list", "AI and machine learning email list", "AI and ML engineers, consultants and AI leaders."],
  ["/lists/business-owners-email-list", "Small business email list", "Owners and founders of small companies."],
  ["/lists/hospital-ceo-email-list", "Hospital CEO email list", "Hospital CEOs, presidents and administrators."],
  ["/lists/pharmaceutical-sales-reps-email-list", "Pharmaceutical sales representatives email list", "Pharma and biotech reps, territory and district managers."],
  ["/lists/healthcare-executives-email-list", "Healthcare executives email list", "Hospital and health system executives across the C suite."],
  ["/lists/chief-medical-officer-email-list", "Chief medical officer email list", "Chief medical officers, VPs of medical affairs and medical directors."],
  ["/lists/cso-email-list", "CSO email list", "Chief sales officers or chief security officers, you pick which."],
  ["/lists/cdo-email-list", "CDO email list", "Chief data officers or chief digital officers, you pick which."],
  ["/lists/hospital-cfo-email-list", "Hospital CFO email list", "Hospital CFOs, VPs of finance and revenue cycle leaders."],
  ["/lists/medical-office-managers-email-list", "Medical office managers email list", "Office managers, practice managers, practice administrators and billing leads."],
];

export const industryLists: HubCard[] = [
  ["/lists/law-firms-email-list", "Lawyers email list", "Partners, attorneys and firm administrators."],
  ["/lists/accountants-email-list", "Accountants email list", "CPAs, partners and accounting firm owners."],
  ["/lists/banking-email-list", "Banking industry email list", "Bank and credit union executives and branch leaders."],
  ["/lists/fintech", "Fintech companies email list", "Leaders at fintech companies by subsector."],
  ["/lists/insurance-agents-email-list", "Insurance agents email list", "Independent agents, producers and agency owners."],
  ["/lists/mortgage-brokers-email-list", "Mortgage brokers email list", "Mortgage brokers, loan officers and brokerage owners."],
  ["/lists/real-estate-agents-email-list", "Real estate agents email list", "Agents, brokers, team leads and brokerage owners."],
  ["/lists/notary-signing-agents-email-list", "Notary signing agents email list", "Mobile notaries and loan signing agents."],
  ["/lists/manufacturing-email-list", "Manufacturing industry email list", "Plant, operations and procurement leaders."],
  ["/lists/medical-device-manufacturers-email-list", "Medical device manufacturers email list", "Operations, quality, regulatory and sales leaders."],
  ["/lists/oil-and-gas-email-list", "Oil and gas industry email list", "Operations, procurement, HSE and engineering leaders."],
  ["/lists/construction-companies-email-list", "Construction companies email list", "Owners, project managers and estimators."],
  ["/lists/hvac-contractors-email-list", "HVAC contractors email list", "Owners, general managers, service managers and install managers at HVAC firms."],
  ["/lists/plumbers-email-list", "Plumbers email list", "Owners, general managers, service managers and office managers at plumbing firms."],
  ["/lists/electricians-email-list", "Electricians email list", "Owners, general managers, service managers and project managers at electrical firms."],
  ["/lists/auto-repair-shop-email-list", "Auto repair shop email list", "Shop owners, general managers, service managers and parts managers at repair shops."],
  ["/lists/retail-email-list", "Retail industry email list", "Store, buying and ecommerce leaders."],
  ["/lists/shopify-store-owners-email-list", "Shopify store owners email list", "Owners and ecommerce managers of Shopify stores."],
  ["/lists/hotel-email-list", "Hotel email list", "General managers, sales and revenue leaders at hotels."],
  ["/lists/healthcare-email-list", "Healthcare email list", "Administrators and purchasing leaders at care providers."],
  ["/lists/physicians-email-list", "Physicians email list", "Doctors, practice owners and medical directors."],
  ["/lists/nurses-email-list", "Nurses email list", "Nurse managers, directors of nursing and nurse practitioners."],
  ["/lists/dentists-email-list", "Dentists email list", "Practice owners, office managers and DSO leaders."],
  ["/lists/chiropractors-email-list", "Chiropractor email list", "Clinic owners and chiropractors."],
  ["/lists/nurse-practitioners-email-list", "Nurse practitioners email list", "NPs by focus area and practice type."],
  ["/lists/general-practitioners-email-list", "General practitioners email list", "Family doctors, primary care physicians and practice owners."],
  ["/lists/surgeons-email-list", "Surgeons email list", "Surgeons, chiefs of surgery and surgical practice owners."],
  ["/lists/orthopedic-surgeons-email-list", "Orthopedic surgeons email list", "Surgeons by subspecialty, practice owners and medical directors."],
  ["/lists/plastic-surgeons-email-list", "Plastic surgeons email list", "Plastic and cosmetic surgeons and practice owners."],
  ["/lists/ophthalmologists-email-list", "Ophthalmologist email list", "Eye surgeons, practice owners and medical directors."],
  ["/lists/pharmacists-email-list", "Pharmacist email list", "Pharmacy owners, managers and clinical pharmacists."],
  ["/lists/physical-therapists-email-list", "Physical therapist email list", "PT clinic owners, clinic directors and therapists."],
  ["/lists/ambulatory-surgery-centers-email-list", "Ambulatory surgery centers email list", "ASC administrators, medical directors and owners."],
  ["/lists/oncologists-email-list", "Oncologist email list", "Medical, radiation and surgical oncologists and cancer center leaders."],
  ["/lists/pathologists-email-list", "Pathologist email list", "Anatomic and clinical pathologists and laboratory directors."],
  ["/lists/audiologists-email-list", "Audiologist email list", "Audiologists, hearing clinic owners and hearing care managers."],
  ["/lists/ent-specialists-email-list", "ENT specialist email list", "Ear, nose and throat doctors, head and neck surgeons and practice owners."],
  ["/lists/hospitals-email-list", "Hospitals email list", "Leaders, department heads and buyers at hospitals and health systems."],
  ["/lists/hospital-procurement-email-list", "Hospital procurement email list", "Purchasing, supply chain and materials management leaders at hospitals."],
  ["/lists/dermatologists-email-list", "Dermatologist email list", "Medical and cosmetic dermatologists and practice owners."],
  ["/lists/neurologists-email-list", "Neurologist email list", "General and subspecialty neurologists and neurology leaders."],
  ["/lists/pediatricians-email-list", "Pediatrician email list", "Pediatricians, pediatric subspecialists and children's practice owners."],
  ["/lists/radiologists-email-list", "Radiologist email list", "Diagnostic and interventional radiologists and imaging center leaders."],
  ["/lists/cardiologists-email-list", "Cardiologist email list", "General, interventional and subspecialty cardiologists and heart program leaders."],
  ["/lists/aviation-industry-email-list", "Aviation industry email list", "Leaders at airlines, airports, MRO shops and aviation suppliers."],
  ["/lists/food-and-beverage-email-list", "Food and beverage industry email list", "Leaders at food makers, beverage brands, bottlers and distributors."],
  ["/lists/mining-industry-email-list", "Mining industry email list", "Mine managers, operations, procurement and safety leaders."],
  ["/lists/restaurant-email-list", "Restaurant email list", "Restaurant owners, operators and general managers."],
  ["/lists/travel-and-tourism-email-list", "Travel and tourism email list", "Leaders at travel agencies, tour operators and tourism companies."],
  ["/lists/agriculture-email-list", "Agriculture industry email list", "Leaders at farms, agribusinesses, co ops and ag suppliers."],
  ["/lists/architects-email-list", "Architects email list", "Principals, project architects and specifiers at architecture firms."],
  ["/lists/business-mailing-lists", "Business mailing lists", "Decision makers with verified work emails for email outreach; no postal addresses."],
  ["/lists/mental-health-professionals-email-list", "Mental health professionals email list", "Psychiatrists, psychologists, therapists, counselors and practice owners."],
  ["/lists/nursing-homes-email-list", "Nursing homes email list", "Administrators, directors of nursing and business office managers at nursing homes and assisted living facilities."],
  ["/lists/hospitality-industry-email-list", "Hospitality industry email list", "Owners, general managers and department heads at hotels, restaurants, venues and travel businesses."],
  ["/lists/gynecologists-email-list", "Gynecologists email list", "Gynecologists, practice owners and administrators."],
  ["/lists/anesthesiologists-email-list", "Anesthesiologists email list", "Anesthesiologists, chiefs of anesthesiology and anesthesia group leaders."],
  ["/lists/veterinarians-email-list", "Veterinarians email list", "Veterinarians, practice owners and practice managers at veterinary clinics and animal hospitals."],
  ["/lists/clinics-email-list", "Clinics email list", "Owners, medical directors, clinic managers and operations leaders at urgent care, outpatient and specialty clinics."],
];

/** The hub a list page belongs to, for its breadcrumb. */
export function hubCrumb(href: string): [string, string] | undefined {
  if (jobTitleLists.some(([h]) => h === href)) return JOB_TITLE_HUB;
  if (industryLists.some(([h]) => h === href)) return INDUSTRY_HUB;
  return undefined;
}
