// The state pages of the free lists: one record per page. All numbers come from the
// JSON file that scripts/directories/states.mjs writes. What a record adds by hand is
// the part that only fits this state: the license, the state office and the questions.
// A state page is worth building only when these parts have something to say.
import { directory, type Directory } from "./directories";
import nursingTexas from "./directories/states/nursing_homes_texas.json";

type Pair = [string, string];
type StateData = { total: number; bytes: number; fileColumns: string[]; columns: string[]; rows: string[][]; counties: string[][]; chains: string[][]; compare: string[][]; facts: any };
export type StateList = {
  national: Directory;
  data: StateData;
  state: string;
  slug: string;
  path: string;
  file: string;
  title: string;
  meta: string;
  h1: string;
  label: string;
  intro: string;
  countyText: string;
  chainText: string;
  compareHeading: string;
  compareText: string;
  compareNote: string;
  license: { heading: string; intro: string; points: Pair[] };
  people: { heading: string; text: string };
  faqs: Pair[];
};

const names = (rows: string[][], count: number) => rows.slice(0, count).map(([a, b]) => `${a} with ${b}`).join(", ").replace(/, ([^,]*)$/, " and $1");
const nursing = directory("/directories/list-of-nursing-homes");
const t = nursingTexas.facts as any;

export const stateLists: StateList[] = [
  {
    national: nursing,
    data: nursingTexas as StateData,
    state: "Texas",
    slug: "texas",
    path: "/directories/list-of-nursing-homes/texas",
    file: "/directories/files/list_of_nursing_homes_texas_clean_rows.csv",
    title: `List of Nursing Homes in Texas: ${t.total}, Free Download`,
    meta: `Free list of nursing homes in Texas: ${t.total} homes with city, county, beds, residents, chain and phone. Search on the page or take the CSV file.`,
    h1: "List of nursing homes in Texas",
    label: "Nursing homes in Texas",
    intro: `There are ${t.total} nursing homes in Texas with a Medicare or Medicaid certification (CMS file of ${nursing.source.date}). This page names all of them with city, county, beds, residents, chain and phone. They have ${t.beds} certified beds and ${t.use} are in use. The file is free and needs no signup.`,
    countyText: `The homes stand in ${t.counties} counties and ${t.cities} cities. ${names(t.topCounties, 3)} lead. ${t.oneHome} counties have one home only.`,
    chainText: `${t.chainShare} of the homes belong to a chain. The five largest run ${t.topFive} homes, which is ${t.topFiveShare} of the state.`,
    compareHeading: "How Texas differs from the rest of the country",
    compareText: `Two things stand out. Many beds are empty and many homes belong to a hospital district, which is a public body.`,
    compareNote: `${t.district} homes in Texas belong to a hospital district. All other states together have ${t.districtElse}. ${t.districtChain} of the ${t.district} also have a chain in the file, so ask who decides before you call.`,
    license: {
      heading: "Who licenses nursing homes in Texas?",
      intro: "The Texas Health and Human Services Commission does. Medicare has its own certification on top.",
      points: [
        ["The license", "Texas calls these homes nursing facilities. They need a state license under [chapter 242 of the Health and Safety Code](https://texas.public.law/statutes/tex._health_and_safety_code_section_242.033). A license is renewed every three years. An owner who never held a Texas license starts with a probationary one for a year."],
        ["The inspection", "The state [surveys nursing facilities every year](https://hhs.texas.gov/node/2858). The visit comes [without notice](https://ltco.texas.gov/sites/default/files/documents/regulatingltcfacilities.pdf)."],
        ["The list of the state", "The commission has [its own Excel directory](https://www.hhs.texas.gov/providers/long-term-care-providers/nursing-facilities-nf) of licensed facilities and a list of closures. Use it to check a license. Use our file for chain, ownership, beds and residents from Medicare."],
      ],
    },
    people: { heading: "Need the people who run these homes?", text: "This file has the front desk. We research the administrator, the director of nursing and the operator to your brief after you order. Every business email is verified before delivery and 10,000 contacts cost $199, paid once." },
    faqs: [
      ["How many nursing homes are in Texas?", `${t.total} homes are certified by Medicare or Medicaid in the CMS file of December 2026. No other state has more. Texas has ${t.beds} certified beds and ${t.residents} residents on an average day.`],
      ["What is the largest nursing home in Texas?", `By certified beds it is ${t.largest[0]} in ${t.largest[1]} with ${t.largest[2]}. The list on this page starts with the largest homes.`],
      ["Which company runs the most nursing homes in Texas?", `${t.topChains[0][0]} with ${t.topChains[0][1]} homes. ${names(t.topChains.slice(1), 3)} follow. The grouping is the one CMS uses.`],
      ["Why are so many nursing home beds empty in Texas?", `The file shows the gap and not the reason. ${t.use.charAt(0).toUpperCase() + t.use.slice(1)} of the beds are in use, against ${t.useUS} in the whole country. Compare the counties in the table before you plan a territory.`],
      ["Are assisted living facilities in this list?", "No. Texas licenses them in another way and Medicare does not certify them. See the [assisted living list](/lists/assisted-living-facilities-email-list) if they are your market."],
      ["Can I download only one county?", "Yes. Pick the county above the list and press the download button. The file then has only those rows with all columns."],
    ],
  },
];

export const stateList = (path: string) => {
  const found = stateLists.find((x) => x.path === path);
  if (!found) throw new Error(`No state list for ${path}`);
  return found;
};
/** The page of one state inside one national list, if there is one. */
export const statePath = (national: string, state: string) => stateLists.find((x) => x.national.path === national && x.state === state)?.path;
