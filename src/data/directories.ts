// The free company directories: one record per page. Every number comes from the
// JSON files that scripts/directories/build.py writes, so text and table never differ.
import banks from "./directories/banks.json";
import creditUnions from "./directories/credit_unions.json";
import hospitals from "./directories/hospitals.json";
import nursingHomes from "./directories/nursing_homes.json";
import surgeryCenters from "./directories/surgery_centers.json";
import homeHealth from "./directories/home_health_agencies.json";
import hospices from "./directories/hospices.json";
import dialysis from "./directories/dialysis_centers.json";
import healthCenters from "./directories/community_health_centers.json";
import colleges from "./directories/colleges.json";

type Data = { slug: string; total: number; columns: string[]; show: number[]; top: string[][]; stateNames: string[][]; states: string[][]; facts: any; bytes: { csv: number; xlsx: number } };
type Pair = [string, string];
type Card = [href: string, title: string, text: string];
export type Directory = {
  data: Data;
  path: string;
  name: string; // "List of banks"
  one: string;
  many: string;
  title: string;
  meta: string;
  h1: string;
  intro: string;
  order: string; // how the table is sorted
  tableHeading: string;
  tableIntro: string;
  source: { name: string; short: string; url: string; date: string; label: string };
  stateHeading: string;
  stateIntro: string;
  stateColumns: string[];
  stateNote: string;
  facts: Pair[];
  about: Pair[];
  use: Pair[];
  list: { href: string; label: string; who: string; heading: string; text: string };
  faqs: Pair[];
  related: Card[];
  card: string;
};

export const HUB: [string, string] = ["/directories", "Free directories"];
export const CHECKED = "27 December 2026";
export const CHECKED_ISO = "2026-12-27";
const b = banks.facts, c = creditUnions.facts, h = hospitals.facts, n = nursingHomes.facts, s = surgeryCenters.facts, a = homeHealth.facts, o = hospices.facts, d = dialysis.facts, k = healthCenters.facts, u = colleges.facts;
const longDay = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const cityList = (rows: string[][], count: number) => rows.slice(0, count).map((r) => `${r[0].split(",")[0]} with ${r[1]}`).join(", ").replace(/, ([^,]*)$/, " and $1");

export const directories: Directory[] = [
  {
    data: banks,
    path: "/directories/list-of-banks",
    name: "List of banks",
    one: "bank",
    many: "banks",
    title: `List of Banks in the US: ${b.total}, Free CSV and Excel`,
    meta: `Free list of banks in the US with ${b.total} rows from the FDIC: name, address, website, total assets, branches and founding year. Excel or CSV file.`,
    h1: "List of banks in the US",
    intro: `This list of banks in the US has all ${b.total} active institutions with FDIC insurance. Each row shows the main office, website, total assets, number of branches and the year it was established. Together they hold ${b.assets} and run ${b.branches} branches. Download the file as Excel or CSV. It is free and needs no signup.`,
    order: "largest by total assets first",
    tableHeading: "All banks, largest first",
    tableIntro: "Search for a bank or a city. You can also pick a state. The table then shows only those rows and you can download just them.",
    source: { name: "FDIC BankFind", short: "FDIC", url: "https://banks.data.fdic.gov/bankfind-suite/bankfind", date: "25 December 2026", label: "Federal Deposit Insurance Corporation" },
    stateHeading: "How many banks are in each state?",
    stateIntro: "A bank counts in the state of its main office. Assets are for the whole bank, so South Dakota and Ohio stand high because Citibank, Wells Fargo Bank and JPMorgan Chase Bank have their main offices there.",
    stateColumns: ["State", "Banks", "Total assets", "Branches of these banks", "Largest bank"],
    stateNote: "The branches belong to banks with their main office in the state. Many of those branches are in other states.",
    facts: [
      [`${b.s[0][0]} has the most banks with ${b.s[0][1]}.`, `${b.s[1][0]} follows with ${b.s[1][1]} and ${b.s[2][0]} with ${b.s[2][1]}.`],
      [`Four banks hold ${b.top4} of all assets.`, "They are JPMorgan Chase Bank, Bank of America, Citibank and Wells Fargo Bank."],
      [`${b.under1b} banks have less than $1 billion in assets.`, `That is ${b.under1bShare} of the list. The bank in the middle of the list has ${b.median}.`],
      [`${b.over10b} banks hold $10 billion or more.`, `${b.over100b} of them hold $100 billion or more.`],
      [`${b.pre1900} banks date from before 1900.`, `The oldest record is ${b.oldest[0]} from ${b.oldest[1]}.`],
      [`${b.since2026} banks were established in 2026.`, `${b.new5} have opened since the start of 2022 and are still active.`],
    ],
    about: [
      ["What counts as a bank here", `Every active institution with FDIC insurance: national banks, state banks, savings banks and savings associations. ${b.foreign} insured branches of foreign banks are in it too.`],
      ["What is left out", "Credit unions are insured by another agency, so they have [their own list](/directories/list-of-credit-unions). Banks that closed or merged are not in the file."],
      ["What the numbers mean", "Total assets come from the bank's last report to the regulator, in most rows for 30 September 2026. Branches are domestic offices including the main office."],
      ["What we changed", `We put addresses and websites into one format and added the type in plain words. ${b.noweb} banks have no website in the FDIC record, so that field is blank.`],
    ],
    use: [
      ["Cut by size first", "A bank with $300 million in assets buys in another way than one with $30 billion. Sort the file by total assets and keep the band that fits your product."],
      ["Look at the holding company", "One holding company can own several banks. If the parent decides, write to the parent once and not to every bank."],
      ["Check the type", "State banks and national banks answer to different regulators. That matters if you sell compliance software or audits."],
    ],
    list: { href: "/lists/banking-email-list", label: "banking industry email list", who: "bank presidents, chief lending officers, compliance leaders and branch managers", heading: "Need the people inside these banks?", text: "The FDIC file names the bank and not the person who buys. A Clean Rows list adds the decision makers." },
    faqs: [
      ["How many banks are there in the US?", `The FDIC listed ${b.total} active insured institutions on 25 December 2026. Its quarterly report gave 4,205 for the end of September 2026. The two counts are three months apart.`],
      ["What are the largest banks in the US?", `By total assets the first four are JPMorgan Chase Bank, Bank of America, Citibank and Wells Fargo Bank. JPMorgan Chase Bank has ${b.first[2]}. These are figures for the bank itself and not for the whole group.`],
      ["Does the list have phone numbers or emails?", `No. The FDIC record has an address and a website but no phone number, email or name of a person. ${b.web} rows have a website, so start there.`],
      ["Why is Citibank listed in South Dakota?", "The FDIC lists each bank at its main office on paper. For Citibank that is Sioux Falls, even though the group is run from New York. Use the holding company column when you want to group banks by owner."],
      ["Can I use the file for my own work?", "Yes. The records come from a public register of a US agency and our file is free. If you publish figures from it, please name the FDIC as the source and link to this page."],
    ],
    related: [
      ["/directories/list-of-credit-unions", "List of credit unions", `${c.total} credit unions with assets, members and phone.`],
      ["/lists/bank-tellers-email-list", "Bank teller email list", "Tellers, head tellers and branch service managers."],
      ["/lists/financial-services-email-list", "Financial services email list", "Wealth, lending, insurance and advisory firms."],
    ],
    card: "Assets, branches, website and year established for every insured bank.",
  },
  {
    data: creditUnions,
    path: "/directories/list-of-credit-unions",
    name: "List of credit unions",
    one: "credit union",
    many: "credit unions",
    title: `List of Credit Unions in the US: ${c.total}, Free Download`,
    meta: `Free list of credit unions in the US: all ${c.total} insured credit unions with address, phone, total assets, members and staff. Excel or CSV, no signup.`,
    h1: "List of credit unions in the US",
    intro: `This list of credit unions in the US has all ${c.total} federally insured credit unions. Each row shows the main office, phone, total assets, members and full time staff at the end of September 2026. They serve ${c.membersM} members and hold ${c.assets}. Download the file as Excel or CSV. It is free and needs no signup.`,
    order: "largest by total assets first",
    tableHeading: "All credit unions, largest first",
    tableIntro: "Search for a name or a city. You can also pick a state. The table then shows only those rows and you can download just them.",
    source: { name: "NCUA quarterly call report data", short: "NCUA", url: "https://ncua.gov/analysis/credit-union-corporate-call-report-data/quarterly-data", date: "30 September 2026", label: "National Credit Union Administration" },
    stateHeading: "How many credit unions are in each state?",
    stateIntro: "A credit union counts in the state of its main office. Members can live anywhere. That is why Virginia stands out: Navy Federal alone has more members than all credit unions based in California together.",
    stateColumns: ["State", "Credit unions", "Total assets", "Members", "Largest credit union"],
    stateNote: "Members are counted once for each credit union they belong to. A person with two memberships counts twice.",
    facts: [
      [`${c.s[0][0]} has the most credit unions with ${c.s[0][1]}.`, `${c.s[1][0]} follows with ${c.s[1][1]} and ${c.s[2][0]} with ${c.s[2][1]}.`],
      [`${c.first[0]} is the largest by far.`, `It has ${c.first[2]} in assets and ${c.first[3]} members. The second, ${c.second[0]}, has ${c.second[1]}.`],
      [`${c.under100m} credit unions have less than $100 million in assets.`, `That is ${c.under100mShare} of the list.`],
      [`${c.over1b} credit unions hold $1 billion or more.`, `Together they have ${c.over1bShare} of all assets.`],
      [`${c.under5staff} credit unions have fewer than five full time employees.`, "One person there often covers lending, compliance and buying."],
      [`${c.lowinc} have a low income designation.`, "The NCUA gives it to credit unions where most members have a low income."],
    ],
    about: [
      ["What counts as a credit union here", `Every credit union that filed a call report for September 2026 and has federal insurance: ${c.federal} with a federal charter and ${c.state} with a state charter.`],
      ["What is left out", "A small number of state chartered credit unions with private insurance only are not in the file. Banks have [their own list](/directories/list-of-banks)."],
      ["How names are written", "The NCUA file stores short names in capitals. We changed them to normal case and added Federal Credit Union or Credit Union. A trade name has its own column."],
      ["Where the phone comes from", `The phone and the address belong to the main office in the NCUA branch file. ${c.phone} rows have a phone number.`],
    ],
    use: [
      ["Set a floor for assets", "Core systems, cards and loan software are priced by size. Many sellers start at $100 million or at $500 million, so filter the asset column first."],
      ["Use members for consumer products", "If your price depends on members, sort by that column. Two credit unions with equal assets can have very different member counts."],
      ["Read the staff column", "A credit union with four employees has no head of marketing. Write to the chief executive or manager there."],
    ],
    list: { href: "/lists/credit-unions-email-list", label: "credit union email list", who: "chief executives, lending, member services, IT and branch leaders", heading: "Need the people inside these credit unions?", text: "The NCUA file lists the institution and its main phone. A Clean Rows list adds the people who decide." },
    faqs: [
      ["How many credit unions are there in the US?", `There were ${c.total} federally insured credit unions at the end of September 2026. ${c.federal} have a federal charter and ${c.state} have a state charter. Together they reported ${c.members} members.`],
      ["What is the largest credit union in the US?", `${c.first[0]} is the largest with ${c.first[2]} in assets and ${c.first[3]} members. Its main office is in ${c.first[1]}, Virginia. ${c.second[0]} in North Carolina is second with ${c.second[1]}.`],
      ["Does the list include email addresses?", "No. The NCUA file has the address and phone of the main office. It has no emails and we leave out the names of people. For named contacts see the [credit union email list](/lists/credit-unions-email-list)."],
      ["Are federal and state credit unions both in it?", "Yes. The charter column tells them apart. Both kinds are insured by the National Credit Union Share Insurance Fund."],
      ["When does the data change?", "Credit unions file a call report every quarter and the NCUA publishes the file some weeks later. This page uses the file for September 2026. The date in the source line tells you which quarter you are looking at."],
    ],
    related: [
      ["/directories/list-of-banks", "List of banks", `${b.total} insured banks with assets, branches and website.`],
      ["/lists/banking-email-list", "Banking industry email list", "Bank and credit union executives and branch leaders."],
      ["/lists/fintech", "Fintech companies email list", "Leaders at fintech companies by subsector."],
    ],
    card: "Assets, members, staff and phone for every insured credit union.",
  },
  {
    data: hospitals,
    path: "/directories/list-of-hospitals",
    name: "List of hospitals",
    one: "hospital",
    many: "hospitals",
    title: `List of Hospitals in the US: ${h.total}, Free CSV and Excel`,
    meta: `Free list of hospitals in the US: ${h.total} hospitals with address, phone, type, ownership and number of beds from Medicare files. Excel or CSV, no signup.`,
    h1: "List of hospitals in the US",
    intro: `This list of hospitals in the US has ${h.total} hospitals registered with Medicare. Each row shows the address, main phone, hospital type, ownership and, where reported, the number of beds. ${h.s[0][0]} has the most with ${h.s[0][1]}, ahead of ${h.s[1][0]} with ${h.s[1][1]}. Download the file as Excel or CSV. It is free and needs no signup.`,
    order: "most beds first",
    tableHeading: "All hospitals, most beds first",
    tableIntro: "Search for a hospital or a city. You can also pick a state. The table then shows only those rows and you can download just them.",
    source: { name: "CMS Hospital General Information", short: "CMS", url: "https://data.cms.gov/provider-data/dataset/xubh-q36u", date: "12 November 2026", label: "Centers for Medicare and Medicaid Services" },
    stateHeading: "How many hospitals are in each state?",
    stateIntro: `Critical access hospitals are small rural hospitals. ${h.cahTop[0][0]} has ${h.cahTop[0][1]}, ${h.cahTop[1][0]} has ${h.cahTop[1][1]} and ${h.cahTop[2][0]} has ${h.cahTop[2][1]}. In ${h.cahMore} states there are more of them than acute care hospitals.`,
    stateColumns: ["State", "Hospitals", "Acute care", "Critical access", "Psychiatric", "Reported beds"],
    stateNote: "The total also has veterans, military, children's, cancer, long term and rural emergency hospitals, so the three type columns do not add up to it.",
    facts: [
      [`${h.acute} are acute care hospitals.`, `${h.cah} are critical access hospitals and ${h.psych} are psychiatric hospitals.`],
      [`${h.nonprofitShare} are nonprofit.`, `That is ${h.nonprofit} hospitals. ${h.forprofit} are run for profit.`],
      [`${h.under50Share} of hospitals with a bed count have fewer than 50 beds.`, `Only ${h.over500} have 500 or more.`],
      [`${h.va} are veterans hospitals and ${h.military} are military hospitals.`, "They buy through federal contracts, so most sellers leave them out."],
      [`${h.reh} are rural emergency hospitals.`, "They keep an emergency room but no inpatient beds."],
      [`${h.er} hospitals offer emergency services.`, `That leaves ${(hospitals.total - Number(h.er.replace(/,/g, ""))).toLocaleString("en-US")} without them in the CMS file.`],
    ],
    about: [
      ["What counts as a hospital here", "A hospital with its own Medicare number. A number can cover several buildings, so AdventHealth Orlando and New York Presbyterian each stand in one row with the beds of all their campuses."],
      ["Where the beds come from", `Bed counts are from the [2024 Medicare cost reports](https://data.cms.gov/provider-compliance/cost-report/hospital-provider-cost-report). ${h.withBeds} hospitals have one. Veterans and military hospitals do not file that report, so the field is blank.`],
      ["What is left out", "Hospitals without a Medicare registration are missing. Most rehabilitation and long term care hospitals stand in other Medicare files, so they are not here either. Surgery centers and nursing homes have [their own lists](/directories)."],
      ["What we changed", "CMS prints names in capitals. We changed them to normal case and wrote the type and the ownership in plain words. The CMS number is unchanged, so you can match each row with other Medicare files."],
    ],
    use: [
      ["Choose the type before the state", "An acute care hospital with 400 beds and a critical access hospital with 20 beds have little in common as buyers. Filter the type column first."],
      ["Use beds as your size filter", "Beds are the simplest sign of budget and staff. Keep the band where your product is already in use."],
      ["Find the system behind the hospital", "Many hospitals buy through the head office of a health system. Check the website of the hospital before you decide who gets your message."],
    ],
    list: { href: "/lists/hospitals-email-list", label: "hospital email list", who: "chief executives, finance, nursing, IT and purchasing leaders", heading: "Need the people inside these hospitals?", text: "The Medicare file ends at the switchboard number. A Clean Rows list adds the leaders behind it." },
    faqs: [
      ["How many hospitals are there in the US?", `The Medicare file of November 2026 has ${h.total} hospitals. The American Hospital Association counts [6,100](https://www.aha.org/statistics/fast-facts-us-hospitals) with its own definition. Always name the source when you quote a number.`],
      ["What is the largest hospital in the US?", `By beds in the 2024 cost reports it is ${h.first[0]} with ${h.first[2]}. ${h.second[0].replace("-", " ")} follows with ${h.second[1]}. Both numbers cover several campuses under one Medicare number.`],
      ["Which state has the most hospitals?", `${h.s[0][0]} has ${h.s[0][1]}. ${h.s[1][0]} has ${h.s[1][1]}, ${h.s[2][0]} ${h.s[2][1]}, ${h.s[3][0]} ${h.s[3][1]} and ${h.s[4][0]} ${h.s[4][1]}.`],
      ["Does the list have hospital emails?", "No. It has the main phone and the address of each hospital but no emails and no names. The [hospital CEO email list](/lists/hospital-ceo-email-list) and the [hospital email list](/lists/hospitals-email-list) show what a contact list holds."],
      ["Can I get only one state or one type?", "Yes. Pick the state above the table and download only those rows. In the Excel file each column has a filter, so you can keep one hospital type there."],
    ],
    related: [
      ["/directories/list-of-ambulatory-surgery-centers", "List of surgery centers", `${s.total} centers with specialties and operating rooms.`],
      ["/directories/list-of-nursing-homes", "List of nursing homes", `${n.total} homes with beds, residents and chain.`],
      ["/lists/hospital-ceo-email-list", "Hospital CEO email list", "Hospital CEOs, presidents and administrators."],
    ],
    card: "Beds, type, ownership and phone for every hospital in the Medicare file.",
  },
  {
    data: nursingHomes,
    path: "/directories/list-of-nursing-homes",
    name: "List of nursing homes",
    one: "nursing home",
    many: "nursing homes",
    title: `List of Nursing Homes in the US: ${n.total}, Free Download`,
    meta: `Free list of nursing homes in the US: ${n.total} homes with address, phone, beds, residents, ownership and chain. Excel or CSV by state, no signup.`,
    h1: "List of nursing homes in the US",
    intro: `This list of nursing homes in the US has all ${n.total} homes certified by Medicare or Medicaid. Each row shows the address, phone, certified beds, average residents per day, ownership and chain. Together they have ${n.beds} beds and ${n.full} are in use. Download the file as Excel or CSV. It is free and needs no signup.`,
    order: "most certified beds first",
    tableHeading: "All nursing homes, most beds first",
    tableIntro: "Search for a home, a chain or a city. You can also pick a state. The table then shows only those rows and you can download just them.",
    source: { name: "CMS nursing home Provider Information", short: "CMS", url: "https://data.cms.gov/provider-data/dataset/4pq5-n9py", date: "2 December 2026", label: "Centers for Medicare and Medicaid Services" },
    stateHeading: "How many nursing homes are in each state?",
    stateIntro: "Beds in use compares the average residents per day with the certified beds. A low figure points to empty beds, a high one to homes that are close to full.",
    stateColumns: ["State", "Nursing homes", "Certified beds", "Residents per day", "Beds in use", "Homes in a chain"],
    stateNote: "Beds in use is our calculation. It leaves out homes without a resident count.",
    facts: [
      [`${n.s[0][0]} has the most nursing homes with ${n.s[0][1]}.`, `${n.s[1][0]} follows with ${n.s[1][1]} and ${n.s[2][0]} with ${n.s[2][1]}.`],
      [`${n.chainShare} of the homes belong to a chain.`, `${n.chains} chains run ${n.chain} homes. ${n.indep} homes have no chain in the file.`],
      [`${n.topChains[0][0]} is the largest chain with ${n.topChains[0][1]} homes.`, `${n.topChains[1][0].replace("Pacs", "PACS")} has ${n.topChains[1][1]} and ${n.topChains[2][0]} has ${n.topChains[2][1]}.`],
      [`${n.forprofitShare} are run for profit.`, `${n.nonprofit} are nonprofit and ${n.gov} belong to a government body.`],
      [`The average home has ${n.avg} beds.`, `${n.under60} homes have fewer than 60 beds and ${n.over200} have 200 or more.`],
      [`${n.residents} people live in these homes on an average day.`, "The figure adds up the resident counts of all homes in the file."],
    ],
    about: [
      ["What counts as a nursing home here", "A home that is certified by Medicare, by Medicaid or by both. CMS keeps the register and updates it every month."],
      ["What is left out", "Assisted living and independent living communities have state licenses and no Medicare certification, so they are not here. See the [assisted living list](/lists/assisted-living-facilities-email-list) if they are your market."],
      ["What the chain column shows", "CMS groups homes under the same ownership or control. The column next to it tells you how many homes the chain has."],
      ["What we left out on purpose", "The CMS file also has star ratings and penalties. They change often and need context, so look them up on the Medicare website for a single home."],
    ],
    use: [
      ["Split chains from single homes", "A chain with 100 homes often buys once for all of them. A single home buys for itself. These are two campaigns with two messages."],
      ["Use residents and not beds for daily supplies", "Food, linen and pharmacy volumes follow the residents. The average per day is closer to real demand than the number of beds."],
      ["Work state by state", "Rules and payment rates for nursing homes differ by state. A message that names the state rule reads better than a general one."],
    ],
    list: { href: "/lists/nursing-homes-email-list", label: "nursing home email list", who: "administrators, directors of nursing, owners and purchasing leads", heading: "Need the people who run these homes?", text: "The Medicare file has the phone of the front desk. A Clean Rows list adds the administrator and the operator." },
    faqs: [
      ["How many nursing homes are there in the US?", `CMS lists ${n.total} certified nursing homes in its file of December 2026. They have ${n.beds} certified beds. Census shows more locations because it counts in its own way.`],
      ["What is the largest nursing home chain?", `${n.topChains[0][0]} has the most homes in the CMS file with ${n.topChains[0][1]}. ${n.topChains[1][0].replace("Pacs", "PACS")} follows with ${n.topChains[1][1]}, then ${n.topChains[2][0]} with ${n.topChains[2][1]} and ${n.topChains[3][0]} with ${n.topChains[3][1]}.`],
      ["Which state has the most nursing homes?", `${n.s[0][0]} has ${n.s[0][1]} homes and ${n.s[1][0]} has ${n.s[1][1]}. ${n.s[2][0]} is third with ${n.s[2][1]}. The table by state also shows beds and residents.`],
      ["Are assisted living facilities in this list?", "No. They are licensed by the states and are not part of the Medicare register. A nursing home gives medical care around the clock and an assisted living community mostly helps with daily life."],
      ["Does the file show who the administrator is?", "No. It has the name, address and phone of the home and the name of the chain. For named administrators see the [nursing home email list](/lists/nursing-homes-email-list)."],
    ],
    related: [
      ["/directories/list-of-home-health-agencies", "List of home health agencies", `${a.total} agencies with services and ownership.`],
      ["/directories/list-of-hospice-companies", "List of hospice companies", `${o.total} hospices with start date and phone.`],
      ["/lists/assisted-living-facilities-email-list", "Assisted living facilities email list", "Directors and owners of senior living communities."],
    ],
    card: "Beds, residents, ownership and chain for every certified nursing home.",
  },
  {
    data: surgeryCenters,
    path: "/directories/list-of-ambulatory-surgery-centers",
    name: "List of ambulatory surgery centers",
    one: "surgery center",
    many: "surgery centers",
    title: `List of Ambulatory Surgery Centers: ${s.total}, Free File`,
    meta: `Free list of ambulatory surgery centers: ${s.total} Medicare certified centers with address, phone, specialties and operating rooms. Excel or CSV, no signup.`,
    h1: "List of ambulatory surgery centers",
    intro: `This list of ambulatory surgery centers in the US has all ${s.total} centers with an active Medicare certification. Each row shows the address, phone, specialties, operating rooms and the date it joined Medicare. ${s.y2025} centers joined since January 2025. Download the file as Excel or CSV. It is free and needs no signup.`,
    order: "newest in Medicare first",
    tableHeading: "All surgery centers, newest first",
    tableIntro: "Search for a center or a city. You can also pick a state. The table then shows only those rows and you can download just them.",
    source: { name: "CMS Provider of Services file", short: "CMS", url: "https://data.cms.gov/provider-characteristics/hospitals-and-other-facilities/provider-of-services-file-internet-quality-improvement-and-evaluation-system", date: "1 October 2026", label: "Centers for Medicare and Medicaid Services" },
    stateHeading: "How many surgery centers are in each state?",
    stateIntro: `${s.s[0][0]} has the most with ${s.s[0][1]}. The specialty columns count every center that names the specialty, so one center can stand in several columns.`,
    stateColumns: ["State", "Surgery centers", "New since January 2025", "Orthopedics", "Eye surgery", "Endoscopy"],
    stateNote: `${s.withSpec} of the ${s.total} centers name at least one of nine specialties in the CMS file. The others are counted in the first column only.`,
    facts: [
      [`${s.s[0][0]} has ${s.s[0][1]} surgery centers.`, `${s.s[1][0]} has ${s.s[1][1]}, ${s.s[2][0]} ${s.s[2][1]}, ${s.s[3][0]} ${s.s[3][1]} and ${s.s[4][0]} ${s.s[4][1]}.`],
      [`${s.y2025} centers joined Medicare since January 2025.`, `${s.y2026} of them joined in 2026. The table starts with these.`],
      [`${s.spec[0][0]} is the most common specialty with ${s.spec[0][1]} centers.`, `${s.spec[1][0]} has ${s.spec[1][1]}, ${s.spec[2][0].toLowerCase()} ${s.spec[2][1]} and ${s.spec[3][0].toLowerCase()} ${s.spec[3][1]}.`],
      [`${s.single} centers name one specialty only.`, "The rest name two or more or none of the nine."],
      [`${s.upto2.charAt(0).toUpperCase() + s.upto2.slice(1)} have one or two operating rooms.`, `${s.five} centers have five or more.`],
      [`${s.cities[0][0].split(",")[0]} is the city with the most centers.`, `It has ${s.cities[0][1]}. ${cityList(s.cities.slice(1), 3)} follow.`],
    ],
    about: [
      ["What counts as a surgery center here", "A center with its own Medicare certification as an ambulatory surgical center. The status in the CMS file is active on 1 October 2026."],
      ["What is left out", "Centers that take only private pay and never asked for certification are missing. Surgery departments inside a hospital belong to the [list of hospitals](/directories/list-of-hospitals)."],
      ["How specialties are recorded", "Centers name the kinds of surgery they do on their Medicare forms. The file can be older than the current offer, so check the website before you write about one specialty."],
      ["What we corrected", `${s.odd} centers show 30 or more operating rooms, one of them more than 5,000. These look like typing errors, so we left the field blank. Names are in normal case.`],
    ],
    use: [
      ["Start with the specialty", "An endoscopy center and an orthopedic center use different devices, drugs and software. The specialty column is the first filter for almost every seller."],
      ["Work the newest rows first", "The table starts with the newest centers. A new center still has to choose its suppliers, billing, staffing and insurance partners."],
      ["Check who owns it", "Some centers belong to the doctors, some to a hospital and some to a national operator. The owner decides who gets your message."],
    ],
    list: { href: "/lists/ambulatory-surgery-centers-email-list", label: "ambulatory surgery centers email list", who: "administrators, directors of nursing, medical directors and materials managers", heading: "Need the people who run these centers?", text: "The CMS file has the name and phone of the center. A Clean Rows list adds the administrator and the clinical leads." },
    faqs: [
      ["How many ambulatory surgery centers are there in the US?", `${s.total} centers had an active Medicare certification on 1 October 2026. ${s.s[0][0]}, ${s.s[1][0]} and ${s.s[2][0]} have the most. The Medicare Payment Advisory Commission counted [6,436](https://www.medpac.gov/wp-content/uploads/2026/03/Mar26_Ch11_MedPAC_Report_To_Congress_SEC.pdf) for 2024.`],
      ["Which specialties do surgery centers cover?", `Orthopedics, pain management, eye surgery and endoscopy are the four most common. Each stands in about 2,000 records. Plastic surgery, podiatry and ear, nose and throat follow.`],
      ["How do I find new surgery centers?", `Sort by the Medicare start date. ${s.y2026} centers joined in 2026 up to ${longDay(s.latest)}, which is the newest date in the file.`],
      ["Does the list include administrators or emails?", "No. It names the center and gives its address and phone. For people by role see the [ambulatory surgery centers email list](/lists/ambulatory-surgery-centers-email-list)."],
      ["Are hospital outpatient departments in it?", "No. They work under the Medicare number of the hospital. Only centers with their own certification are in this file."],
    ],
    related: [
      ["/directories/list-of-hospitals", "List of hospitals", `${h.total} hospitals with beds, type and phone.`],
      ["/lists/orthopedic-surgeons-email-list", "Orthopedic surgeons email list", "Surgeons and practice leaders in orthopedics."],
      ["/lists/anesthesiologists-email-list", "Anesthesiologists email list", "Anesthesiologists and heads of anesthesia groups."],
    ],
    card: "Specialties, operating rooms, phone and start date for every certified center.",
  },
  {
    data: homeHealth,
    path: "/directories/list-of-home-health-agencies",
    name: "List of home health agencies",
    one: "agency",
    many: "home health agencies",
    title: `List of Home Health Agencies: ${a.total}, Free CSV and Excel`,
    meta: `Free list of home health agencies in the US: ${a.total} Medicare certified agencies with address, phone, ownership, services and start date. No signup.`,
    h1: "List of home health agencies in the US",
    intro: `This list of home health agencies in the US has all ${a.total} agencies in the Medicare file of October 2026. Each row shows the address, phone, ownership, services and the date the agency joined Medicare. ${a.s[0][0]}, ${a.s[1][0]} and ${a.s[2][0]} hold ${a.top3Share} of them. Download the file as Excel or CSV. It is free and needs no signup.`,
    order: "newest in Medicare first",
    tableHeading: "All home health agencies, newest first",
    tableIntro: "Search for an agency or a city. You can also pick a state. The table then shows only those rows and you can download just them.",
    source: { name: "CMS Home Health Care Agencies", short: "CMS", url: "https://data.cms.gov/provider-data/dataset/6jpm-sxkc", date: "21 October 2026", label: "Centers for Medicare and Medicaid Services" },
    stateHeading: "How many home health agencies are in each state?",
    stateIntro: `${a.s[0][0]} alone has ${a.s[0][1]}, which is ${a.topShare} of the list. The last columns show how many agencies joined Medicare since January 2025.`,
    stateColumns: ["State", "Agencies", "For profit", "Nonprofit", "New since January 2025", "Share of new agencies"],
    stateNote: `${a.notstated} agencies have no ownership in the CMS file, so the two ownership columns do not add up to the total.`,
    facts: [
      [`${a.s[0][0]} has ${a.s[0][1]} agencies.`, `${a.s[1][0]} has ${a.s[1][1]}, ${a.s[2][0]} ${a.s[2][1]}, ${a.s[3][0]} ${a.s[3][1]} and ${a.s[4][0]} ${a.s[4][1]}.`],
      [`${a.new} agencies joined Medicare since January 2025.`, `${a.newStates[0][1]} of them are in ${a.newStates[0][0]}, ${a.newStates[1][1]} in ${a.newStates[1][0]} and ${a.newStates[2][1]} in ${a.newStates[2][0]}.`],
      [`${a.forprofitShare} of agencies with a known owner are run for profit.`, `${a.nonprofit} are nonprofit and ${a.gov} belong to a government body.`],
      [`${a.allsixShare} offer all six services.`, "These are nursing, physical, occupational and speech therapy, social work and home health aides."],
      [`${a.fiveShare} of all agencies joined since January 2021.`, `At the other end, ${a.before2000} have been in Medicare since before 2000.`],
      [`${a.cities[0][0].split(",")[0]} has more agencies than any other city.`, `It has ${a.cities[0][1]}. ${cityList(a.cities.slice(1), 3)} follow.`],
    ],
    about: [
      ["What counts as a home health agency here", "An agency certified by Medicare to give skilled care at home. One company with several certified offices has one row for each of them."],
      ["What is left out", "Agencies that offer only personal care or companionship need no Medicare certification. They are not in this file."],
      ["What the start date tells you", `It is the day the agency was certified. The newest date in the file is ${longDay(a.latest)}. Agencies that were certified later will appear in one of the next files.`],
      ["What we changed", "Names and addresses are in normal case and the six service columns became one. Quality scores are left out because they need the notes that CMS prints next to them."],
    ],
    use: [
      ["Call the new agencies early", "An agency in its first two years still picks software, billing, insurance and staffing partners. Sort by start date and begin at the top."],
      ["Group the offices of one company", "Large operators appear many times under one name. Decide if the local office or the head office buys before you write."],
      ["Use services as a filter", "If you sell therapy staffing, keep agencies that offer therapy. The services column makes that one click in Excel."],
    ],
    list: { href: "/lists/healthcare-email-list", label: "healthcare email list", who: "administrators, clinical directors, owners and billing leads at home health agencies", heading: "Need the people who run these agencies?", text: "The Medicare file has the office phone. A Clean Rows list adds the administrator, the clinical director and the owner." },
    faqs: [
      ["How many home health agencies are there in the US?", `The Medicare file of October 2026 lists ${a.total} agencies. Agencies that offer only personal care are not in it. That is why state license lists can be longer.`],
      ["Which state has the most home health agencies?", `${a.s[0][0]} has ${a.s[0][1]}, more than ${a.s[1][0]} with ${a.s[1][1]} and ${a.s[2][0]} with ${a.s[2][1]} together. The table by state shows all 50 states and DC.`],
      ["What is the difference between home health and home care?", "Home health is skilled care such as nursing or therapy that a doctor orders. Home care helps with daily tasks such as cooking or bathing. This list has home health agencies only."],
      ["Can I get only new agencies?", `Yes. The file has the date each agency joined Medicare. ${a.new} joined since January 2025. You can filter the start date column in Excel. The table on this page also starts with the newest.`],
      ["Does the list include emails?", "No. It has the agency name, address and phone. Clean Rows builds contact lists of administrators and owners to your brief, see the [healthcare email list](/lists/healthcare-email-list)."],
    ],
    related: [
      ["/directories/list-of-hospice-companies", "List of hospice companies", `${o.total} hospices with start date and phone.`],
      ["/directories/list-of-nursing-homes", "List of nursing homes", `${n.total} homes with beds, residents and chain.`],
      ["/lists/nurses-email-list", "Nurses email list", "Nurses and nurse managers by setting."],
    ],
    card: "Services, ownership, phone and start date for every certified agency.",
  },
  {
    data: hospices,
    path: "/directories/list-of-hospice-companies",
    name: "List of hospice companies",
    one: "hospice",
    many: "hospices",
    title: `List of Hospice Companies in the US: ${o.total}, Free File`,
    meta: `Free list of hospice companies in the US: ${o.total} Medicare certified hospices with address, county, phone, ownership and start date. Excel or CSV.`,
    h1: "List of hospice companies in the US",
    intro: `This list of hospice companies in the US has all ${o.total} hospices in the Medicare file of November 2026. Each row shows the address, county, phone, ownership and the date the hospice joined Medicare. ${o.fiveShare.charAt(0).toUpperCase() + o.fiveShare.slice(1)} of them joined since January 2021. Download the file as Excel or CSV. It is free and needs no signup.`,
    order: "newest in Medicare first",
    tableHeading: "All hospices, newest first",
    tableIntro: "Search for a hospice or a city. You can also pick a state. The table then shows only those rows and you can download just them.",
    source: { name: "CMS Hospice General Information", short: "CMS", url: "https://data.cms.gov/provider-data/dataset/yc9t-dgbk", date: "20 November 2026", label: "Centers for Medicare and Medicaid Services" },
    stateHeading: "How many hospices are in each state?",
    stateIntro: `${o.s[0][0]} has ${o.s[0][1]} hospices and ${o.s[1][0]} has ${o.s[1][1]}. No other state has more than ${o.s[2][1]}.`,
    stateColumns: ["State", "Hospices", "For profit", "Nonprofit", "New since January 2025", "Share of new hospices"],
    stateNote: `${o.notstated} hospices have no ownership in the CMS file and ${o.other} are listed as other, so the two ownership columns do not add up to the total.`,
    facts: [
      [`${o.s[0][0]} and ${o.s[1][0]} have ${(Number(o.s[0][1].replace(/,/g, "")) + Number(o.s[1][1].replace(/,/g, ""))).toLocaleString("en-US")} hospices together.`, `${o.s[2][0]} is third with ${o.s[2][1]}, then ${o.s[3][0]} with ${o.s[3][1]}.`],
      [`${o.new} hospices joined Medicare since January 2025.`, `${o.newStates[0][0]} added ${o.newStates[0][1]}, ${o.newStates[1][0]} ${o.newStates[1][1]} and ${o.newStates[2][0]} ${o.newStates[2][1]}.`],
      [`${o.forprofitShare} of hospices with a known owner are run for profit.`, `${o.nonprofit} are nonprofit.`],
      [`${o.five} hospices joined since January 2021.`, `That is ${o.fiveShare} of the file.`],
      [`${o.before2000} hospices were in Medicare before 2000.`, "They are the most established names in the file."],
      [`${o.cities[0][0].split(",")[0]} has the most hospices of any city with ${o.cities[0][1]}.`, `${cityList(o.cities.slice(1), 3)} follow.`],
    ],
    about: [
      ["What counts as a hospice here", "A hospice program with its own Medicare certification. Most hospice care is given at the home of the patient, so the address is the office and not a building with beds."],
      ["What is left out", "Hospices that are not certified by Medicare are missing. Palliative care teams inside hospitals belong to the hospital."],
      ["What the county tells you", "The county is the one of the office. A hospice usually serves several counties around it."],
      ["What we changed", "Names and addresses are in normal case. Survey scores are not in our file. You can look them up for a single hospice on the Medicare website."],
    ],
    use: [
      ["Separate young from established", "A hospice from 2025 needs software, a pharmacy partner and staff. One from 1995 has all three and needs a reason to change."],
      ["Look for home health sister companies", "Many owners run both. Search the same name in the [list of home health agencies](/directories/list-of-home-health-agencies) before you write twice."],
      ["Choose your words with care", "Hospice teams work with families in a hard time. Keep the message short, plain and free of sales talk."],
    ],
    list: { href: "/lists/healthcare-executives-email-list", label: "healthcare executives email list", who: "administrators, clinical directors, medical directors and owners of hospices", heading: "Need the people who run these hospices?", text: "The Medicare file has the office phone. A Clean Rows list adds the administrator and the clinical lead." },
    faqs: [
      ["How many hospices are there in the US?", `The Medicare file of November 2026 lists ${o.total} hospices. ${o.forprofit} are run for profit and ${o.nonprofit} are nonprofit. ${o.notstated} have no ownership in the file.`],
      ["Which state has the most hospices?", `${o.s[0][0]} has ${o.s[0][1]} and ${o.s[1][0]} has ${o.s[1][1]}. Together that is more than four in ten of all hospices in the file.`],
      ["Is a hospice the same as a nursing home?", "No. A hospice is a care program for people near the end of life and it mostly works at home. A nursing home is a building where people live. The [list of nursing homes](/directories/list-of-nursing-homes) is separate."],
      ["How do I find newly opened hospices?", `Sort the file by the Medicare start date. The table on this page already starts with the newest. The latest date in this file is ${longDay(o.latest)}.`],
      ["Are there names or emails in the file?", "No. It has the hospice, its address and its phone. Clean Rows researches the people behind it when you order a list to your brief."],
    ],
    related: [
      ["/directories/list-of-home-health-agencies", "List of home health agencies", `${a.total} agencies with services and ownership.`],
      ["/directories/list-of-nursing-homes", "List of nursing homes", `${n.total} homes with beds, residents and chain.`],
      ["/lists/social-workers-email-list", "Social workers email list", "Social workers and care coordinators by setting."],
    ],
    card: "Ownership, county, phone and start date for every certified hospice.",
  },
  {
    data: dialysis,
    path: "/directories/list-of-dialysis-centers",
    name: "List of dialysis centers",
    one: "dialysis center",
    many: "dialysis centers",
    title: `List of Dialysis Centers in the US: ${d.total}, Free Download`,
    meta: `Free list of dialysis centers in the US: ${d.total} centers with chain, address, phone, stations and services from Medicare. Excel or CSV, no signup.`,
    h1: "List of dialysis centers in the US",
    intro: `This list of dialysis centers in the US has all ${d.total} centers in the Medicare file of October 2026. Each row shows the chain, address, phone, number of stations and services. DaVita and Fresenius Medical Care run ${d.twoShare} of them. Download the file as Excel or CSV. It is free and needs no signup.`,
    order: "most stations first",
    tableHeading: "All dialysis centers, most stations first",
    tableIntro: "Search for a center, a chain or a city. You can also pick a state. The table then shows only those rows and you can download just them.",
    source: { name: "CMS Dialysis Facility Listing", short: "CMS", url: "https://data.cms.gov/provider-data/dataset/23ew-n7w9", date: "28 October 2026", label: "Centers for Medicare and Medicaid Services" },
    stateHeading: "How many dialysis centers are in each state?",
    stateIntro: "The last three columns split the centers by operator. In some states two companies run almost everything. In others the independent and smaller groups still matter.",
    stateColumns: ["State", "Centers", "Stations", "DaVita", "Fresenius Medical Care", "All others"],
    stateNote: "A station is one treatment chair or bed with a machine. Centers for home training only can have none.",
    facts: [
      [`Two companies run ${d.twoShare} of all centers.`, `DaVita has ${d.davita} and Fresenius Medical Care has ${d.fresenius}.`],
      [`${d.rest} centers belong to someone else.`, `${d.indep} are independent. ${d.chains[3][0].replace(", Inc.", "")} has ${d.chains[3][1]} and ${d.chains[4][0].replace(", Inc.", "")} has ${d.chains[4][1]}.`],
      [`The centers have ${d.stations} stations.`, `A center has ${d.avg} on average.`],
      [`${d.pdShare} offer peritoneal dialysis.`, `${d.hhdShare} train patients for hemodialysis at home.`],
      [`${d.nonprofitShare} are nonprofit.`, `That is ${d.nonprofit} centers.`],
      [`${d.s[0][0]} has the most centers with ${d.s[0][1]}.`, `${d.s[1][0]} has ${d.s[1][1]}, ${d.s[2][0]} ${d.s[2][1]} and ${d.s[3][0]} ${d.s[3][1]}.`],
    ],
    about: [
      ["What counts as a dialysis center here", "A center certified by Medicare for treatment of kidney failure. This can be a clinic with chairs, a home training site or a unit in a hospital."],
      ["How the chain is recorded", "The chain column is the one from CMS. A center can keep an older name after a sale, so trust the chain column more than the name."],
      ["What is left out", "Survival and hospital figures are in the CMS file but not in ours. They need the ranges and notes that CMS prints with them."],
      ["What we corrected", "One center shows 254 stations while the next largest has 80. That looks like a typing error, so we left the field blank. Names in capitals are in normal case."],
    ],
    use: [
      ["Take the two large groups out first", "Large groups often buy through the head office. If you sell to local decision makers, filter the chain column and keep the other centers."],
      ["Use stations as the size filter", "Water systems, chairs and staff all follow the number of stations. It is the clearest sign of volume in the file."],
      ["Check the home programs", "Centers with peritoneal dialysis or home training need other supplies and other nurses. The services column shows them."],
    ],
    list: { href: "/lists/healthcare-email-list", label: "healthcare email list", who: "clinic managers, nephrologists, regional directors and purchasing leads", heading: "Need the people who run these centers?", text: "The Medicare file has the phone of the clinic. A Clean Rows list adds the clinic manager and the regional lead." },
    faqs: [
      ["How many dialysis centers are there in the US?", `Medicare listed ${d.total} centers in October 2026. They have ${d.stations} stations in total. ${d.s[0][0]} and ${d.s[1][0]} have the most.`],
      ["Who are the largest dialysis companies?", `DaVita has ${d.davita} centers and Fresenius Medical Care has ${d.fresenius}. ${d.chains[3][0].replace(", Inc.", "")} is third with ${d.chains[3][1]}, followed by ${d.chains[4][0].replace(", Inc.", "")} with ${d.chains[4][1]} and ${d.chains[5][0]} with ${d.chains[5][1]}.`],
      ["How many dialysis centers are independent?", `CMS marks ${d.indep} centers as independent. Another group belongs to regional chains and hospitals. All centers outside the two largest companies add up to ${d.rest}.`],
      ["What is a dialysis station?", "It is one place where a patient is treated: a chair or bed with a machine. One station serves several patients a week because each treatment takes a few hours."],
      ["Does the list include nephrologists?", "No. It lists centers and not doctors. Clean Rows builds lists of nephrologists and clinic managers to your brief, see the [physicians email list](/lists/physicians-email-list)."],
    ],
    related: [
      ["/directories/list-of-hospitals", "List of hospitals", `${h.total} hospitals with beds, type and phone.`],
      ["/directories/list-of-community-health-centers", "List of community health centers", `${k.total} organizations with ${k.sites} sites.`],
      ["/lists/clinics-email-list", "Clinics email list", "Owners and managers of medical clinics."],
    ],
    card: "Chain, stations, services and phone for every center in the Medicare file.",
  },
  {
    data: healthCenters,
    path: "/directories/list-of-community-health-centers",
    name: "List of community health centers",
    one: "organization",
    many: "community health centers",
    title: `List of Community Health Centers: ${k.total} FQHCs, Free File`,
    meta: `Free list of community health centers in the US: ${k.total} FQHC and look alike organizations with address, website, phone and number of sites. No signup.`,
    h1: "List of community health centers",
    intro: `This list of community health centers in the US has ${k.total} organizations that run ${k.sites} active sites. Each row shows the head office, website, phone and how many permanent, mobile and school sites it has. All of them are federally qualified health centers (FQHC) or look alikes. Download the file as Excel or CSV. It is free and needs no signup.`,
    order: "most sites first",
    tableHeading: "All health center organizations, most sites first",
    tableIntro: "Search for a name or a city. You can also pick a state. The table then shows only those rows and you can download just them.",
    source: { name: "HRSA Health Center Service Delivery Sites", short: "HRSA", url: "https://data.hrsa.gov/data/download", date: "27 December 2026", label: "Health Resources and Services Administration" },
    stateHeading: "How many community health centers are in each state?",
    stateIntro: "An organization counts in the state of its head office. The sites column counts all its sites, also those across a state line.",
    stateColumns: ["State", "Organizations", "Sites", "School sites", "Mobile sites", "Most sites"],
    stateNote: "Territories includes Puerto Rico, Guam, the US Virgin Islands and the Pacific islands. A school site is a clinic inside a school.",
    facts: [
      [`${k.total} organizations run ${k.sites} sites.`, `That is ${k.avg} sites for each organization on average.`],
      [`${k.s[0][0]} has ${k.s[0][1]} organizations.`, `${k.s[1][0]} has ${k.s[1][1]}, ${k.s[2][0]} ${k.s[2][1]} and ${k.s[3][0]} ${k.s[3][1]}.`],
      [`${k.schoolShare.charAt(0).toUpperCase() + k.schoolShare.slice(1)} of all sites are in schools.`, `That is ${k.school} sites. Another ${k.mobile} are mobile.`],
      [`${k.fiveShare} have five sites or fewer.`, `${k.over50} organizations have 50 or more.`],
      [`${k.first[0].replace(", Inc.", "")} has the most sites with ${k.first[2]}.`, `Its head office is in ${k.first[1]}, North Carolina.`],
      [`${k.look} organizations are look alikes.`, "They meet the same rules but do not get the federal health center grant."],
    ],
    about: [
      ["What counts as a health center here", `An organization with at least one active site in the HRSA file: ${k.fqhc} with FQHC status and ${k.look} look alikes. We grouped the sites by the organization number of HRSA.`],
      ["Why we list organizations and not sites", "The head office signs contracts for all sites. A list of 18,000 sites would send you to school nurses and mobile vans. The number of sites is in its own column."],
      ["Where phone and website come from", `HRSA stores them for each site. We took the phone of the head office address where there is one and the website most sites use. ${k.web} rows have a website.`],
      ["What is left out", "Private clinics, rural health clinics and free clinics without FQHC status are in other registers."],
    ],
    use: [
      ["Use the number of sites as size", "An organization with 40 sites has a chief operating officer and an IT team. One with two sites has a director who does it all."],
      ["Mind the grant year", "Health centers plan around federal grants. Ask when their budget year starts before you push for a date."],
      ["Look for school programs", "School sites need consent forms, scheduling and supplies of their own. Filter that column if you sell to school health."],
    ],
    list: { href: "/lists/clinics-email-list", label: "clinics email list", who: "chief executives, medical directors, operations and IT leaders at health centers", heading: "Need the people who run these centers?", text: "The HRSA file has the site phone. A Clean Rows list adds the chief executive and the leaders under them." },
    faqs: [
      ["How many community health centers are there in the US?", `HRSA listed ${k.sites} active sites on 27 December 2026. They belong to ${k.total} organizations. ${k.fqhc} of these have FQHC status and ${k.look} are look alikes.`],
      ["What does FQHC mean?", "It stands for federally qualified health center. It is a clinic that serves an area with too little care and takes patients whether or not they can pay. In return it gets a federal grant and special payment rates."],
      ["What is a look alike?", "A look alike meets the rules for a federally qualified health center but gets no health center grant. It does get the special payment rates. The type column tells the two apart."],
      ["Which health center has the most sites?", `${k.first[0].replace(", Inc.", "")} in ${k.first[1]}, North Carolina has ${k.first[2]} active sites. Many of them are in schools. ${k.over50} organizations have 50 sites or more.`],
      ["Does the list include emails?", "No. It has the head office, a phone number and the website. For chief executives and medical directors see the [clinics email list](/lists/clinics-email-list)."],
    ],
    related: [
      ["/directories/list-of-dialysis-centers", "List of dialysis centers", `${d.total} centers with chain and stations.`],
      ["/directories/list-of-hospitals", "List of hospitals", `${h.total} hospitals with beds, type and phone.`],
      ["/lists/medical-office-managers-email-list", "Medical office managers email list", "Office and practice managers and billing leads."],
    ],
    card: "Head office, website, phone and number of sites for every FQHC organization.",
  },
  {
    data: colleges,
    path: "/directories/list-of-colleges-and-universities",
    name: "List of colleges and universities",
    one: "college",
    many: "colleges and universities",
    title: `List of Colleges and Universities: ${u.total}, Free Download`,
    meta: `Free list of colleges and universities in the US: ${u.total} schools with address, phone, website, control and student numbers. Excel or CSV, no signup.`,
    h1: "List of colleges and universities in the US",
    intro: `This list of colleges and universities in the US has ${u.total} schools that award degrees. Each row shows the address, phone, website, public or private control and the number of students in a year. Together they taught ${u.studentsM} students in the 2023 to 2024 year. Download the file as Excel or CSV. It is free and needs no signup.`,
    order: "most students first",
    tableHeading: "All colleges and universities, most students first",
    tableIntro: "Search for a school or a city. You can also pick a state. The table then shows only those rows and you can download just them.",
    source: { name: "NCES IPEDS", short: "NCES", url: "https://nces.ed.gov/ipeds/use-the-data", date: "2024 to 2025 school year", label: "National Center for Education Statistics" },
    stateHeading: "How many colleges are in each state?",
    stateIntro: "A school counts in the state of its main address. Utah and New Hampshire have many students for their size because Western Governors University and Southern New Hampshire University teach online across the country.",
    stateColumns: ["State", "Colleges", "Public", "Private nonprofit", "Private for profit", "Students", "Largest school"],
    stateNote: "Students are counted once per school over 12 months, full time and part time. A person at two schools counts twice.",
    facts: [
      [`${u.s[0][0]} has the most colleges with ${u.s[0][1]}.`, `${u.s[1][0]} has ${u.s[1][1]}, ${u.s[2][0]} ${u.s[2][1]} and ${u.s[3][0]} ${u.s[3][1]}.`],
      [`Public schools are ${u.publicShare} of the list and teach ${u.publicStudents} of the students.`, `There are ${u.public} of them.`],
      [`${u.nonprofit} schools are private nonprofit.`, `${u.forprofit} are private for profit.`],
      [`${u.over20k} schools have 20,000 or more students.`, `They teach ${u.over20kStudents} of all students.`],
      [`${u.under1000} schools have fewer than 1,000 students.`, `That is ${u.under1000Share} of the list.`],
      [`${u.hbcu} are historically Black colleges and universities.`, "They have a column of their own in the file."],
    ],
    about: [
      ["What counts as a college here", `An active school that awards degrees and reports to the federal education statistics system. ${u.four} run programs of four years or more and ${u.two} run two year programs.`],
      ["What is left out", "Trade and beauty schools that give certificates but no degree are not here. Head offices of college systems are left out as well, because they teach no students."],
      ["What the student number means", "It is the number of different students over 12 months from July 2023 to June 2024. It is higher than a count on one day in fall."],
      ["What we left out on purpose", "The source file also names the president of each school. We removed names of people from every free file."],
    ],
    use: [
      ["Pick the control first", "Public schools often buy through bids and state contracts. Private schools can decide faster. That changes your message and your timing."],
      ["Use students as the size filter", "Software is often priced per student. A school with 2,000 students and one with 40,000 need different offers."],
      ["Find the department", "A college has many buyers: IT, student services, facilities, admissions and each faculty. Choose one before you ask for contacts."],
    ],
    list: { href: "/lists/schools-email-list", label: "schools email list", who: "IT, student services, facilities, admissions and purchasing leaders", heading: "Need the people inside these colleges?", text: "The federal file has the main phone and the website. A Clean Rows list adds the person in the department you sell to." },
    faqs: [
      ["How many colleges and universities are there in the US?", `${u.total} schools that award degrees are active in the federal file for 2024 to 2025. ${u.public} are public, ${u.nonprofit} are private nonprofit and ${u.forprofit} are private for profit.`],
      ["What is the largest university in the US?", `By students over 12 months it is ${u.first[0]} with ${u.first[2]}. ${u.second[0]} is second with ${u.second[1]}. Both teach mostly online.`],
      ["Is this list the same as IPEDS?", "It is based on it. IPEDS is the federal survey that every school with federal student aid has to answer. We kept the schools that award degrees and joined the directory with the student numbers."],
      ["Does the list include community colleges?", `Yes. ${u.two} schools in the file have two year programs and ${u.twoPublic} of those are public. Most public two year schools are community colleges, so filter the level and the control column to see them.`],
      ["Can I get email addresses for these schools?", "Not in the free file. It has the main phone and the website. Clean Rows researches contacts by role to your brief, see the [schools email list](/lists/schools-email-list)."],
    ],
    related: [
      ["/directories/list-of-hospitals", "List of hospitals", `${h.total} hospitals with beds, type and phone.`],
      ["/lists/facility-managers-email-list", "Facility managers email list", "Facility managers and directors of facilities."],
      ["/lists/it-decision-makers-email-list", "IT decision makers email list", "CIOs, CTOs, IT directors and security heads."],
    ],
    card: "Students, control, level, phone and website for every school that awards degrees.",
  },
];

export const directory = (path: string) => {
  const found = directories.find((x) => x.path === path);
  if (!found) throw new Error(`No directory for ${path}`);
  return found;
};
export const fileBase = (x: Directory) => `/directories/files/list_of_${x.data.slug}_clean_rows`;
export const size = (bytes: number) => (bytes >= 1e6 ? `${(bytes / 1e6).toFixed(1)} MB` : `${Math.round(bytes / 1e3)} KB`);
