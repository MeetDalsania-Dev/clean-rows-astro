import { orgRef } from "./entity";
// Role list page content, transcribed verbatim from the approved v3 page docs
// (content/pages/page-01-vp-sales.md through page-07-cto.md). Links are written
// in [anchor](/path) markdown and rendered as inline editorial links by the
// template. sample.rows stays empty until Meet's masked rows are added; the
// sample section renders nothing in the meantime.

import { hubCrumb } from "./list-hubs";

export interface RolePage {
  key: string;
  slug: string;
  meta: {
    title: string;
    description: string;
    label: string;
    serviceName: string;
    audience: string;
  };
  hero: { title: string; accent: string; intro: string; proof: string };
  heroFile: { fileName: string; subline: string; rows: [string, string][]; chips: string[] };
  sample: { heading: string; intro: string; columns: string[]; rows: string[][] };
  fields: {
    heading: string;
    intro: string;
    titleExample: string;
    titleNote: string;
    notIncluded: string;
    /** Optional full field table that replaces the standard rows. */
    rows?: [string, string, string][];
  };
  titleMap: { heading: string; intro: string; rows: [string, string, string][]; closing: string; columns?: [string, string, string] };
  count: { heading: string; p1: string; p2: string };
  filters: { heading: string; rows: [string, string][]; calc?: string; kicker?: string };
  built: { heading: string; steps: [string, string][]; delivery: [string, string][] };
  packages: {
    heading: string;
    lead: string;
    rows: [string, string, string, string, string][];
    note: string;
    cta: string;
  };
  prebuilt: { heading: string; intro: string; rows: [string, string, string][]; close: string };
  useCases: {
    heading: string;
    rows: [string, string][];
    tipsHeading: string;
    tips: string[];
  };
  sources: { heading: string; p1: string; p2: string };
  faqs: [string, string][];
  closing: { heading: string; body: string; crossLink: string };
  /** Optional section for secondary search terms, shown after the count section. */
  extra?: { kicker: string; heading: string; paragraphs: string[] };
  /** Optional additional H2 text blocks rendered in the same layout as extra. */
  extraSections?: { id: string; kicker: string; heading: string; paragraphs: string[] }[];
  /** Optional masked row layout card, shown after the fields section. Rows: initials, masked name, title · industry, masked email. */
  preview?: { heading: string; fileName: string; rows: [string, string, string, string][] };
  /** Optional brief checklist table, shown after the extra section. */
  briefProblems?: { heading: string; intro: string; rows: [string, string][]; close: string };
  /** Optional cost per contact table, shown after the packages section. */
  costPerContact?: { heading: string; lead: string; rows: [string, string, string, string][]; close: string };
  /** Optional where to buy section, shown after the prebuilt comparison. */
  whereToGet?: { heading: string; paragraphs: string[] };
  /** Optional table sections placed after the title map, the extra section or the use cases. */
  tableSections?: {
    at: "afterTitles" | "afterExtra" | "afterUseCases";
    id: string;
    kicker: string;
    heading: string;
    intro?: string;
    subheading?: string;
    columns: string[];
    rows: string[][];
    close?: string[];
  }[];
  /** Optional wider buyer table that replaces the two column use case table. */
  useCasesTable?: { intro: string; columns: string[]; rows: string[][]; notes: string[] };
  serviceSchema: Record<string, unknown>;
  related: [string, string, string][];
  /** Optional link to the full masked sample modal on /samples. */
  sampleLink?: { href: string; text: string };
  /** Breadcrumb hub, filled in from list-hubs.ts. */
  crumb?: [string, string];
}

const site = "https://www.cleanrowsdata.com";

const offerUrl = (slug: string) => `${site}/lists/${slug}#packages`;

const serviceSchema = (name: string, description: string, url: string, firstOffer: string) => {
  const anchor = offerUrl(url.split("/lists/")[1]);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType: "B2B lead list building",
    description,
    url,
    provider: orgRef,
    offers: [
      { "@type": "Offer", name: firstOffer, priceCurrency: "USD", url: anchor, availability: "https://schema.org/InStock", eligibleQuantity: { "@type": "QuantitativeValue", value: 10000, unitText: "contacts" }, price: "199" },
      { "@type": "Offer", name: "Scale: 50,000 contacts", priceCurrency: "USD", url: anchor, availability: "https://schema.org/InStock", eligibleQuantity: { "@type": "QuantitativeValue", value: 50000, unitText: "contacts" }, price: "799" },
      { "@type": "Offer", name: "Starter: 1,000 contacts", priceCurrency: "USD", url: anchor, availability: "https://schema.org/InStock", eligibleQuantity: { "@type": "QuantitativeValue", value: 1000, unitText: "contacts" }, price: "25" },
      { "@type": "Offer", name: "Enterprise: 100,000+ contacts, custom quote", priceCurrency: "USD", url: anchor, availability: "https://schema.org/InStock", eligibleQuantity: { "@type": "QuantitativeValue", value: 100000, unitText: "contacts" } },
    ],
  };
};

// Identical across role pages; only the marked spots swap per role.
const SAMPLE_COLUMNS = ["First name", "Last name", "Job title", "Company", "Domain", "Business email (masked)", "Mobile (masked or Not found)", "Company HQ phone (masked)", "Personal LinkedIn", "Company LinkedIn", "Company size", "Industry", "Location"];

const fieldRows = (titleExample: string, titleNote: string): [string, string, string][] => [
  ["First name and last name", "The name as the person writes it on their professional profile", "Every row"],
  ["Exact job title", `The title they use today, for example ${titleExample}`, titleNote],
  ["Company", "Company name", "Every row"],
  ["Domain", "The company website domain", "Every row, useful for CRM matching"],
  ["Verified business email", "Work email checked with two verification tools", "Every row. No personal emails"],
  ["Mobile number", "Direct mobile where one is found in public sources", "Roughly 50 to 60 percent of rows across our lists, marked per row"],
  ["Company HQ phone", "The main company number", "A second route when no mobile is found"],
  ["Personal LinkedIn URL", "Link to the person's own profile", "Where found in public sources, for research and LinkedIn outreach"],
  ["Company LinkedIn URL", "Link to the company page", "For a quick read on headcount and hiring"],
  ["Company size", "Employee range", "Every row, matched to your brief"],
  ["Industry", "The company's industry", "Every row, matched to your brief"],
  ["Location", "Location for each row", "Every row, filtered to your brief"],
];

const NOT_INCLUDED =
  "Not included: tech stack data, personal emails or consumer data.";

const fieldsIntro =
  "See the [full CSV field specification](/whats-in-the-file) for column formats.";

const PREBUILT_ROWS: [string, string, string][] = [
  ["When is the data gathered?", "Before you buy, on the seller's own refresh schedule", "For your order, after you brief us"],
  ["Who decides which titles count?", "The seller's title rules", "You, set in your brief"],
  ["How many contacts?", "A fixed total for the whole file", "Every list is built fresh to your ICP"],
  ["How do you filter?", "By the seller's categories", "Industry, company size, location, seniority, target accounts and exclusions"],
  ["Is it reviewed by a person?", "Depends on the seller", "Yes, every list before delivery"],
  ["How is it priced?", "Set by each seller", "$199 for 10,000 contacts, one time"],
];

const PACKAGE_ROWS: [string, string, string, string, string][] = [
  ["Starter", "1,000", "$25", "$25.00 per 1,000 contacts", "About 3 hours"],
  ["Growth", "10,000", "$199", "$19.90 per 1,000 contacts", "24 hours"],
  ["Scale", "50,000", "$799", "$15.98 per 1,000 contacts", "48 hours"],
  ["Enterprise", "100,000+", "Custom quote", "Quoted for your brief", "5 to 7 business days"],
];

const DELIVERY_ROWS: [string, string][] = [
  ["1,000 contacts", "About 3 hours"],
  ["10,000 contacts", "24 hours"],
  ["50,000 contacts", "48 hours"],
  ["100,000+ contacts", "5 to 7 business days"],
];

const filterRows = (seniority: string, size: string): [string, string][] => [
  ["Industry", "One or many industries plus any sectors to leave out"],
  ["Company size", `Employee bands, for example ${size}`],
  ["Location", "The locations of the companies or leaders you sell to"],
  ["Seniority", seniority],
  ["Target accounts", "Your own list of company names or domains to build from"],
  ["Exclusions", "Current customers, open deals or any domains to leave out"],
];

const COUNT_P2 =
  "Every list is built fresh to your ICP.";


const builtSteps = (step1: [string, string]): [string, string][] => [
  step1,
  ["Research", "We research every row fresh from [public B2B sources](/data-sources): LinkedIn, company websites, public directories and public filings."],
  ["Email verification", "Each email passes two verification tools."],
  ["Deduplication", "Duplicate people and rows are removed."],
  ["Human review", "A person checks titles, companies and fit against your brief."],
  ["Delivery", "You get a CSV or Google Sheet, ready for your CRM or sequencing tool."],
];

const SOURCES_P1 =
  "We use public B2B sources only: LinkedIn, company websites, public directories and public filings. No consumer data and no personal emails. If someone asks to be removed, we remove them. Read [where our B2B data comes from](/data-sources) and [how we handle GDPR and data rights](/gdpr).";
const SOURCES_P2 =
  "Before you buy any list, run through our [checklist for buying a B2B email list](/blog/buy-b2b-email-list).";

export const rolePages: RolePage[] = [];
export const rolePage = (key: string): RolePage =>
  rolePages.find((r) => r.key === key);

// ---------------------------------------------------------------------------
// 01 VP of Sales
// ---------------------------------------------------------------------------
rolePages.push({
  key: "vp-of-sales",
  slug: "vp-of-sales-email-list",
  meta: {
    title: "VP of Sales Email List: 10,000 for $199 | Clean Rows",
    description:
      "Buy a VP of Sales email list built to your ICP: sales VPs, CROs and chief sales officers. 10,000 contacts for $199, one time, CSV in 24 hours.",
    label: "VP of Sales email list",
    serviceName: "VP of Sales email list",
    audience: "B2B teams selling to sales leadership",
  },
  hero: {
    title: "VP of Sales email list",
    accent: "built fresh to your ICP",
    intro:
      "A VP of Sales email list is a file of sales leaders with their exact job titles, verified business emails, phone numbers and company details, ready to load into your outreach tool. Clean Rows builds yours fresh to your ICP and delivers it as a CSV or Google Sheet in 24 hours.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "vp_of_sales_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["VS", "VP of Sales, SVP Sales, EVP Sales"],
      ["HS", "Head of Sales"],
      ["CR", "Chief Revenue Officer (CRO)"],
    ],
    chips: ["Verified emails", "LinkedIn where found"],
  },
  sample: { heading: "Sample rows from a VP of Sales email list", intro: "Real rows with emails and phone numbers masked. Every VP of Sales email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every VP of Sales contact list",
    intro: fieldsIntro,
    titleExample: "SVP, Global Sales",
    titleNote: "Every row, checked against your title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which sales leadership titles a VP of Sales list can cover",
    intro:
      "Sales leadership titles vary more than almost any other function. A Head of Sales at a 60 person company often owns the same number as a VP of Sales at a company ten times its size. So you choose the titles and we match the titles to your brief before research starts.",
    rows: [
      ["VP of Sales, SVP Sales, EVP Sales", "The leader who owns the sales number and the sales team", "Always, unless you only want a narrower slice"],
      ["Head of Sales", "The top sales role at many smaller and fast growing companies", "You sell to companies under a few hundred staff"],
      ["Chief Revenue Officer (CRO)", "Owns sales, often marketing and customer success too", "You sell something that touches the whole revenue team"],
      ["Chief Sales Officer", "The top sales executive at larger companies", "You want a chief sales officer email list alongside VPs"],
      ["Sales Director", "Runs a team or region, often reports to the VP", "Smaller companies or when you sell to frontline sales leaders"],
      ["VP Business Development", "Owns new partnerships or new market deals", "Your product helps open new accounts or partners"],
    ],
    closing:
      "Tell us which rows of this table you want and whether regional leaders count. We also leave out the titles you do not want, such as Sales Managers, Account Executives and SDRs. A head of sales email list for startups and a VP list for large companies can be the same order with two title rules.",
  },
  count: {
    heading: "How many VP of Sales contacts can you get?",
    p1: "We do not sell a fixed file, so there is no standard size. The number of VP of Sales contacts depends on how wide your ICP is: your titles, industries, company size and locations set the count.",
    p2: COUNT_P2,
  },
  filters: {
    heading: "Company filters you set",
    rows: filterRows("VP and above only or also Directors and Heads of Sales", "50 to 200 or 200 to 1,000"),
  },
  built: {
    heading: "How each VP of Sales list is built",
    steps: builtSteps(["Brief", "You send roles, seniority, industries, company size, locations, target accounts and exclusions. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "VP of Sales email list pricing",
    lead: "The 10,000 contact package costs $199. That is $19.90 per 1,000 contacts, paid once. No seats, no subscription and no credits to use up.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the VP of Sales email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a VP of Sales list",
  },
  prebuilt: {
    heading: "Prebuilt list or a list built to your ICP",
    intro:
      "There are two ways to buy a VP of Sales email database. Here is how they differ, so you can pick the one that fits your campaign.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt file can be quicker when your ICP matches the seller's categories exactly. If you sell to a specific slice, such as sales leaders at software companies with 200 to 1,000 staff, a list built to your brief means fewer wasted sends. Weighing a seat based data tool instead? See [per list vs per seat pricing compared](/compare/b2b-data-subscriptions).",
  },
  useCases: {
    heading: "Who uses a VP of Sales contact list",
    rows: [
      ["Agencies running outbound for clients", "One list per client whose product sells to sales teams. See [B2B lead lists for agencies](/for/agencies)."],
      ["SaaS sales teams", "Reach the leaders who buy CRM, sales engagement, call recording, enablement or commission software. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Recruiters placing sales leaders", "Pitch VPs and CROs who hire Sales Directors and Account Executives. Or approach the leaders themselves as candidates."],
    ],
    tipsHeading: "How to get replies from VPs of Sales",
    tips: [
      "Lead with their number. VPs of Sales are judged on pipeline and quota, so open with a result that moves one of those.",
      "Write to their territory. The title often shows the region or segment they run. Mention it.",
      "Keep the first email under 100 words: one problem, one proof point and one easy question.",
      "Call where a mobile is found. A short follow up call two or three days after the first email gives you a second channel.",
      "Add Sales Operations for tool purchases. VPs of Sales often hand the evaluation to Sales or Revenue Operations.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a VP of Sales email list?", "A VP of Sales email list is a file of sales leaders with names, exact titles, verified business emails and company details. Sales teams and agencies use it for cold email, calls and LinkedIn outreach to the people who own the sales number. Clean Rows builds each VP of Sales email list fresh to the buyer's ICP."],
    ["How much does a VP of Sales email list cost?", "At Clean Rows, the 10,000 contact package costs $199, one time, which is $19.90 per 1,000. The 50,000 package is $799 and anything from 100,000 up is quoted. Nothing renews and nothing is billed per seat."],
    ["Is it legal to buy a VP of Sales email list?", "Buying business contact data from public B2B sources is legal in most places; the rules cover how you email people. US rules require honest sender details and subject lines, a postal address and a working opt out. In the UK and EU, GDPR also applies and B2B outreach usually relies on legitimate interest with a clear opt out. This is general information, not legal advice."],
    ["How many VPs of Sales will my list have?", "That depends on your ICP. We build every VP of Sales email list fresh rather than selling one fixed file."],
    ["How do you verify the emails?", "Every email is checked with two separate verification tools, then a person reviews the whole list before delivery. Duplicates are removed before the file reaches you."],
    ["Should I contact the VP of Sales or the VP of Sales Operations?", "Contact the VP of Sales when you sell an outcome they own, such as more pipeline, better win rates or faster hiring. Contact Sales or Revenue Operations when you sell a tool they would run day to day, like a CRM add on. You can include both in one brief."],
    ["Who reports to the VP of Sales?", "Usually regional sales directors and sales managers, with account executives and SDRs below them. In many companies Sales Operations and Sales Enablement report to the VP of Sales too. That makes the VP the right first contact for anything that changes how the whole team sells."],
    ["How do I find a VP of Sales email address?", "For one or two people, check the company website, their LinkedIn profile and the company's email pattern, then verify the address before you send. For hundreds or thousands of sales leaders, a list built to your ICP saves days of research. Clean Rows delivers the 10,000 contact package in 24 hours."],
    ["What is a VP email list?", "A VP email list is a file of vice presidents in one or more functions, such as sales, marketing or finance, with verified business emails and company details. We build it to your brief, so you choose the functions, seniority and company filters. Sales tool vendors usually start with VPs of Sales because they own the number."],
    ["Can you include chief sales officers?", "Yes. Chief sales officers, Chief Revenue Officers and SVPs of Sales can sit in the same file as VPs of Sales. You choose the titles in the brief and we match the titles to your brief before research starts."],
    ["What is the difference between a chief sales officer and a VP of Sales?", "A chief sales officer is usually the top sales executive, while a VP of Sales leads the sales team or a large part of it. Where a company has no chief sales officer or CRO, the VP of Sales is often the senior sales leader. Include both titles if you want to cover the most senior sales roles."],
    ["Can I get a sales director email list?", "Yes. Put Sales Director in your title map, either alone or alongside VPs and Heads of Sales. Say whether regional and segment directors count, because the title can mean a team lead or a department head."],
    ["Which channel works for reaching a VP of Sales?", "Email is a practical first channel, with LinkedIn and a phone call as follow ups. Your list has fields for business email, company phone and LinkedIn. A mobile appears on roughly 50 to 60 percent of rows across our lists and each one is marked. Test your channel order on a small batch before you contact everyone."],
  ],
  closing: {
    heading: "Get a VP of Sales sample built to your brief",
    body: "Tell us the titles, industries, company size and locations you want. We send a free sample within 24 hours. No card, no call and no signup.",
    crossLink: "Selling to the top of the company instead? See our [CEO and founder email lists](/lists/ceo-email-list). Selling to operations leaders too? See the [VP of Operations email list](/lists/vp-of-operations-email-list). Any other role is built as a [custom lead list to your brief](/services/custom-lists).",
  },  extra: {
    "kicker": "VP EMAIL LIST",
    "heading": "VP email list or chief sales officer email list",
    "paragraphs": [
      "A VP email list can cover any function, so start with the one that owns your buyer's budget. For sales tools and services that is the VP of Sales. At larger companies the chief sales officer or Chief Revenue Officer sits above them.",
      "Tell us the titles you want in the brief. A [chief sales officer email list](/lists/cso-email-list) for enterprise accounts and a VP of Sales list for mid market software companies can come from the same brief with different title maps. If your buyer sits elsewhere in the company, see the [CEO email list](/lists/ceo-email-list) or the [CFO email list](/lists/cfo-email-list).",
      "Package prices are on the [B2B lead list pricing page](/pricing). Or start with a free sample built to your brief."
    ]
  },
  extraSections: [
    {
      id: "role-vp-functions",
      kicker: "VP EMAIL LIST",
      heading: "VP email list for sales, operations and marketing",
      paragraphs: [
        "A broader VP email list often spans revenue, operations and demand teams. If you sell across departments, pair this file with our [VP of Operations email list](/lists/vp-of-operations-email-list) for delivery and process leaders or our [marketing directors email list](/lists/marketing-director-email-list) for Heads of Marketing and VPs of Marketing. Each brief is researched fresh to the titles, industries and company sizes you choose."
      ]
    }
  ],

  preview: {
    "heading": "How a VP of Sales list row is laid out",
    "fileName": "vp_of_sales_email_list.csv",
    "rows": [
      [
        "HV",
        "H•••• V•••••",
        "VP of Sales · Software",
        "h•••••@••••••.com"
      ],
      [
        "CA",
        "C•••• A•••••",
        "Head of Sales · Logistics",
        "c•••••@••••••.com"
      ],
      [
        "BF",
        "B•••• F•••••",
        "Chief Revenue Officer · Financial services",
        "b•••••@••••••.com"
      ],
      [
        "YM",
        "Y•••• M•••••",
        "SVP Sales · Industrial machinery",
        "y•••••@••••••.com"
      ],
      [
        "GO",
        "G•••• O•••••",
        "Chief Sales Officer · Healthcare services",
        "g•••••@••••••.com"
      ]
    ]
  },
  tableSections: [
    {
      "at": "afterUseCases",
      "id": "role-signals",
      "kicker": "BUYING SIGNALS",
      "heading": "Buying signals to check before you email a VP of Sales",
      "intro": "A recent public change can give your first line a clear reason. Check these before you send.",
      "columns": [
        "Signal",
        "Where to check",
        "Question to open with"
      ],
      "rows": [
        [
          "A new sales leader",
          "LinkedIn or the company news page",
          "What are they changing first?"
        ],
        [
          "Open sales roles",
          "The careers page",
          "How will new reps get up to speed?"
        ],
        [
          "Funding or expansion news",
          "Press releases or the company news page",
          "What pipeline target comes with the growth?"
        ],
        [
          "A new product or market",
          "The company website",
          "How will the team build pipeline for it?"
        ]
      ],
      "close": [
        "The file has no signal column. Use these signals to order your sends or to pick target accounts, which you can send us in your brief."
      ]
    }
  ],
  serviceSchema: serviceSchema(
    "VP of Sales email list",
    "VP of Sales email lists built fresh to the buyer's ICP from public B2B sources. Emails checked with two verification tools and every VP of Sales email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/vp-of-sales-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/ceo-email-list", "The top of the company", "CEO and founder title rules."],
    ["/lists/cto-email-list", "Technology leaders", "CTO and CIO title map."],
    ["/lists/cmo-email-list", "CMOs", "CMOs, VPs and heads of marketing."],
  ],
});

// ---------------------------------------------------------------------------
// 03 CEO
// ---------------------------------------------------------------------------
rolePages.push({
  key: "ceo",
  slug: "ceo-email-list",
  meta: {
    title: "CEO Email List: 10,000 Contacts for $199 | Clean Rows",
    description:
      "Buy a CEO email list built to your ICP: CEOs, founders and owners with verified emails. A CEO email database option: 10,000 contacts for $199, one time.",
    label: "CEO email list",
    serviceName: "CEO email list",
    audience: "B2B teams selling to company leaders",
  },
  hero: {
    title: "CEO email list",
    accent: "CEOs, founders and owners",
    intro:
      "A CEO email list is a file of company leaders, such as CEOs, founders, managing directors and owners, with verified business emails, phone numbers and company details, ready to load into your outreach tool. Clean Rows builds your CEO email list fresh to your ICP by company size, industry and location and delivers it as a CSV or Google Sheet in 24 hours. 10,000 contacts cost $199, paid once.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "ceo_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["CE", "CEO, Chief Executive Officer"],
      ["FO", "Founder, Cofounder"],
      ["MD", "Managing Director"],
    ],
    chips: ["Verified emails", "LinkedIn where found"],
  },
  sample: { heading: "Sample rows from a CEO email list", intro: "Real rows with emails and phone numbers masked. Every CEO email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every CEO contact list",
    intro: fieldsIntro,
    titleExample: "Founder and CEO",
    titleNote: "Every row, checked against your title rules",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which titles count in a CEO email list",
    intro:
      "The person running a company might call themselves CEO, Founder, Managing Director, Owner or President. Size and sector change which title is used, so you choose the titles and we match the titles to your brief before research starts.",
    rows: [
      ["CEO, Chief Executive Officer", "The most senior executive running the company", "Always"],
      ["Founder, Cofounder", "Started the business; may or may not still run it", "You want founders still in an operating role"],
      ["Managing Director", "Runs the company in many markets; at large groups it can mean a country or division head", "You want company wide MDs or country MDs as well"],
      ["Owner, President", "Common at small and family owned businesses", "You sell to smaller companies"],
      ["Former, fractional, interim, advisor", "Not currently running the target company", "Left out unless you ask for them"],
    ],
    closing:
      "Many startups have two or three cofounders. Choose whether you want only the most senior leader at each company or every founder still in the business. One leader per company keeps outreach clean; every founder gives you a second route in when the first one does not reply.",
  },
  count: {
    heading: "How many CEO contacts can you get?",
    p1: "Most companies have one CEO, so the count follows the number of companies that match your filters. Adding founders, owners and managing directors raises it. Your titles, industries, company size and locations set the final number.",
    p2: COUNT_P2,
  },
  filters: {
    heading: "Company filters you set",
    rows: filterRows("CEO only or also founders, owners and managing directors", "10 to 50 or 50 to 200"),
  },
  built: {
    heading: "How each CEO list is built",
    steps: builtSteps(["Brief", "You send titles, leaders per company, industries, company size, locations, target accounts and exclusions. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "CEO email list pricing",
    lead: "The 10,000 contact package works out to $19.90 per 1,000 contacts, paid once. No seats, no subscription and no credits to use up.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the CEO email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a CEO list",
  },
  prebuilt: {
    heading: "Prebuilt CEO database or a list built to your ICP",
    intro: "There are two ways to buy a CEO database. Here is how they differ, so you can pick the one that fits your campaign.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt file can be quicker when your ICP matches the seller's categories exactly. If you sell to a specific slice, such as founders of B2B software companies with 10 to 50 staff, a list built to your brief means fewer wasted sends. Weighing a seat based data tool instead? See [per list vs per seat pricing compared](/compare/b2b-data-subscriptions).",
  },
  useCases: {
    heading: "Who uses CEO lists",
    rows: [
      ["Agencies running outbound for clients", "One list per client that sells to founder led companies. See [B2B lead lists for agencies](/for/agencies)."],
      ["SaaS teams selling to smaller companies", "Where the CEO still signs off on tools. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Service firms", "Accountants, consultants, developers and agencies whose buyer is the owner."],
      ["Executive recruiters", "Pitch CEOs who hire senior leaders. Or approach leaders themselves as candidates."],
    ],
    tipsHeading: "How to get replies from CEOs",
    tips: [
      "Lead with an outcome they own: revenue, cost, time or risk. Skip the feature list.",
      "Keep it under 80 words with one clear question they can answer in a line.",
      "Write like a peer. No flattery and no fake familiarity.",
      "At larger companies a department head often owns the budget. Add them to the brief, for example with a [VP of Sales email list](/lists/vp-of-sales-email-list).",
      "Expect forwards. A CEO who passes your email to the right person has still helped you.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a CEO email list?", "A CEO email list is a file of company leaders, such as CEOs, founders and managing directors, with verified business emails, titles and company details. Sales teams and agencies use it to reach the person who runs each company they sell to. Clean Rows builds each CEO email list fresh to the buyer's ICP."],
    ["How do I find a CEO's email address?", "For one company, check the website, press releases and the CEO's LinkedIn profile, then work out the address from the company's email pattern and verify it before you send. For thousands of CEOs, a list built to your ICP saves days of research. Clean Rows delivers the 10,000 contact package in 24 hours."],
    ["How much does a CEO email list cost?", "At Clean Rows, the 10,000 contact package costs $199, one time, which is $19.90 per 1,000. The 50,000 package is $799 and anything from 100,000 up is quoted. Nothing renews and nothing is billed per seat."],
    ["Should I target CEOs, founders or owners?", "Target the title the leader actually uses at the companies you sell to. Startups often use Founder or Cofounder, small and family businesses often use Owner or President and larger companies use CEO. You choose the titles and whether you want one leader or every founder per company."],
    ["Can I filter a CEO email list by company size?", "Yes. Company size is part of every brief, set by employee band such as 10 to 50 or 200 to 1,000. At small companies we include owners and founders who run the business if you ask for them. At larger companies we can add other C level leaders as separate title rules."],
    ["How many CEOs will my list have?", "That depends on your ICP. Most companies have one CEO, so the count follows the number of matching companies plus any founders you add."],
    ["Can I get more than one leader per company?", "Yes. Choose the most senior leader only or every founder still in the business. The rule is set in your brief, not assumed."],
    ["Can I get a free list of CEO email addresses?", "Free sources such as company websites, LinkedIn and the free tiers of email finders work for a few names but take time at scale. Clean Rows offers a free sample built to your own brief within 24 hours, with no card, no call and no signup."],
    ["How can I contact the CEO of a company?", "Email works when you have a verified business address and a short, specific reason to write. LinkedIn and the company's main phone line are second routes. If you have a customer complaint, use the company's support channels first; our lists are for B2B outreach."],
    ["What format do CEO email addresses use?", "Most business addresses follow the company's pattern, such as first name at domain or first name dot last name at domain. Small companies often use the first name only. Always verify a guessed address before you send to protect your sender reputation."],
    ["Can former or fractional CEOs be left out?", "Yes. Former, fractional, interim and advisory titles are left out unless you ask for them. The human review checks that the rule held before delivery."],
    ["Can I get a CEO email list as a PDF?", "We deliver a CSV or Google Sheet, not a PDF. Both import straight into a CRM or outreach tool, which a PDF cannot do."],
    ["How fresh is the data?", "Each list is researched for your order after you send the brief, not exported from a stored database. Every email is checked with two verification tools before the file is delivered."],
    ["Can I get chief executive officer emails for one industry only?", "Yes. Industry is part of the brief, along with company size and locations."],
    ["How do I find out who the CEO of a company is?", "Check the company’s own website first, usually the about, leadership or press page. Public company filings and the leader’s LinkedIn profile can also show who holds the role today. At small companies the title may be Founder, Owner or Managing Director instead of CEO, so include those titles in your brief."],
    ["What subject line works for emailing a CEO?", "A short subject line that names one concrete topic from the CEO’s own business works well. Refer to something real, such as a new market, a hiring push or a product launch. Avoid hype and fake reply prefixes. Test two versions on a small batch before you send to everyone."],
    ["Can I import a CEO email list into my CRM?", "Yes. Your list arrives as a CSV or Google Sheet file with names, titles, emails and company details in columns. A CSV imports into most CRMs and outreach tools, so map each column to the matching field before you upload."],
  ],

  closing: {
    heading: "Get a CEO sample built to your brief",
    body: "Tell us the titles, industries, company size and locations you want. We send a free sample within 24 hours. No card, no call and no signup.",
    crossLink: "Selling to the whole leadership team? See the [C level executives email list](/lists/c-level-executives-email-list). Browse every list [by job title](/lists/by-job-title) or [by industry](/lists/by-industry).",
  },  extra: {
    "kicker": "CEO EMAIL DATABASE",
    "heading": "CEO email database, CEO mailing list or a list built to your brief",
    "paragraphs": [
      "A CEO email database is a platform you search and export yourself, usually on a subscription. A CEO mailing list from a list seller is a fixed file that someone else defined. Clean Rows does neither: we research chief executive officer email addresses for your brief and deliver the finished file.",
      "The CEOs, founders and managing directors in your file match your industries, company size and locations. Every address is checked with two verification tools. If the CEO is not your buyer, the [VP of Sales email list](/lists/vp-of-sales-email-list) and the [CFO email list](/lists/cfo-email-list) cover the leaders who often own the budget.",
      "Want the CEO plus the CFO, COO and CTO at each company? The [C level executives email list](/lists/c-level-executives-email-list) covers the whole leadership team. Browse other roles in [lists by job title](/lists/by-job-title) and sectors in [lists by industry](/lists/by-industry).",
      "Package prices are on the [B2B lead list pricing page](/pricing). Or start with a free sample built to your brief."
    ]
  },

  preview: {
    heading: "How a CEO list row is laid out",
    fileName: "ceo_email_list.csv",
    rows: [
      ["RK", "R•••• K•••••", "Chief Executive Officer · Software", "r•••••@••••••.com"],
      ["SL", "S•••• L•••••", "Founder and CEO · Logistics", "s•••••@••••••.com"],
      ["MT", "M•••• T•••••", "Managing Director · Industrial machinery", "m•••••@••••••.com"],
      ["PD", "P•••• D•••••", "Owner · Marketing services", "p•••••@••••••.com"],
      ["NB", "N•••• B•••••", "Cofounder and CEO · Healthcare services", "n•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterTitles",
      id: "ceo-size",
      kicker: "BY COMPANY SIZE",
      heading: "CEO email lists by company size",
      intro: "The title the top leader uses changes with company size, so set size and titles together in your brief. Use this as a starting point and adjust it to your offer.",
      columns: ["Company size", "Titles to include", "What to say in your brief"],
      rows: [
        ["1 to 10 employees", "Owner, Founder, President", "Whether sole owners count"],
        ["10 to 50 employees", "Founder and CEO, Owner, Managing Director", "One leader or every founder"],
        ["50 to 200 employees", "CEO, Founder, President", "Whether cofounders still in the business count"],
        ["200 to 1,000 employees", "CEO, President, Managing Director", "Whether division heads count"],
        ["1,000+ employees", "CEO, President", "Whether to add other C level leaders"],
      ],
      close: ["At larger companies the CEO rarely owns a single purchase, so many teams add the budget holder as a second title rule. The [C level executives email list](/lists/c-level-executives-email-list) covers the whole leadership team in one order."],
    },
    {
      at: "afterExtra",
      id: "ceo-founder-owner",
      kicker: "WHO TO TARGET",
      heading: "CEO vs founder vs owner targeting",
      intro: "CEO, founder and owner can describe the same person or three different people. Pick the title rule that matches who decides at the companies you sell to.",
      columns: ["Title rule", "Who it reaches", "When to pick it"],
      rows: [
        ["CEO only", "The person running the company today", "You sell to companies of any size and want one leader each"],
        ["Founder and cofounder", "People who started the company and still work there", "You sell to startups and founder led companies"],
        ["Owner and President", "Leaders of small and family owned businesses", "You sell services to local and small companies"],
        ["All three, one per company", "The most senior leader at each company", "You want clean coverage with one contact per account"],
        ["All three, every leader", "Every founder or owner still in the business", "You want a second route in when the first does not reply"],
      ],
      close: ["Former, fractional, interim and advisory titles are left out unless you ask for them. A person reviews the list to check the rule held before delivery."],
    },
  ],
  serviceSchema: serviceSchema(
    "CEO email list",
    "CEO and founder email lists built fresh to the buyer's ICP from public B2B sources. Emails checked with two verification tools and every CEO email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/ceo-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/cmo-email-list", "CMOs", "CMOs, VPs and heads of marketing."],
    ["/lists/c-level-executives-email-list", "C level executives", "CEO, CFO, COO, CMO, CTO and CIO in one list."],
    ["/lists/hospital-ceo-email-list", "Hospital CEOs", "Hospital CEOs, presidents and administrators."],
  ],
});

// ---------------------------------------------------------------------------
// 04 HR Director
// ---------------------------------------------------------------------------
rolePages.push({
  key: "hr-director",
  slug: "hr-director-email-list",
  meta: {
    title: "HR Directors Email List: 10,000 for $199 | Clean Rows",
    description:
      "Buy an HR directors email list built to your ICP: HR Directors, Heads of People and CHROs. An HR email database alternative: 10,000 contacts for $199.",
    label: "HR Director email list",
    serviceName: "HR Director email list",
    audience: "B2B teams selling to HR and people leaders",
  },
  hero: {
    title: "HR directors email list",
    accent: "built fresh to your ICP",
    intro:
      "An HR directors email list is a file of HR leaders, such as HR Directors, Heads of People and CHROs, with verified business emails, phone numbers and company details, ready to load into your outreach tool. Clean Rows builds yours fresh to your ICP and delivers it as a CSV or Google Sheet in 24 hours.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "hr_director_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["CH", "CHRO, Chief People Officer"],
      ["VP", "VP of HR, VP People"],
      ["HR", "HR Director, Director of People"],
    ],
    chips: ["Verified emails", "LinkedIn where found"],
  },
  sample: { heading: "Sample rows from an HR Director email list", intro: "Real rows with emails and phone numbers masked. Every HR Director email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every HR contact list",
    intro: fieldsIntro,
    titleExample: "Director of People and Culture",
    titleNote: "Every row, checked against your title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which HR leadership titles an HR Director list can cover",
    intro:
      "HR leaders go by many titles: HR Director, Head of People, VP People or Chief People Officer. Company size changes who owns the decision, so you choose the titles and we match the titles to your brief before research starts.",
    rows: [
      ["CHRO, Chief People Officer", "The most senior HR executive at larger companies", "You sell something the whole people function signs off on"],
      ["VP of HR, VP People", "Runs HR across the company or a large division", "Always, unless you only want a narrower slice"],
      ["HR Director, Director of People", "Owns HR policy, people programs and the HR team", "Always"],
      ["Head of HR, Head of People", "The top HR role at many smaller and fast growing companies", "You sell to companies under a few hundred staff"],
      ["Head of Talent Acquisition, TA Director", "Owns hiring and recruiter teams", "You sell recruitment services or hiring tools"],
      ["HR Manager, HR Business Partner", "Runs HR day to day, often reports to the HR Director", "Smaller companies or when you sell to frontline HR teams"],
    ],
    closing:
      "Tell us which rows you want. We leave out the titles you do not want, such as HR Coordinators, HR Assistants, recruiters and payroll clerks. A Head of People list for startups and a CHRO list for large companies can be the same order with two title rules.",
  },
  count: {
    heading: "How many HR Director contacts can you get?",
    p1: "For the HR Director email list, we do not sell a fixed file, so there is no standard size. Most companies with a dedicated HR team have one senior HR leader, so the count follows the number of matching companies plus any Talent Acquisition or HR Manager titles you add.",
    p2: COUNT_P2,
  },
  filters: {
    heading: "Company filters you set",
    rows: filterRows("Director and above only or also HR Managers and HR Business Partners", "50 to 200 or 200 to 1,000"),
  },
  built: {
    heading: "How each HR Director list is built",
    steps: builtSteps(["Brief", "You send roles, seniority, industries, company size, locations, target accounts and exclusions. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "HR Director email list pricing",
    lead: "The 10,000 contact package costs $199. That is $19.90 per 1,000 contacts, paid once. No seats, no subscription and no credits to use up.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the HR Director email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order an HR Director list",
  },
  prebuilt: {
    heading: "Prebuilt HR directors mailing list or a list built to your ICP",
    intro: "There are two ways to buy an HR Director email list. Here is how they differ, so you can pick the one that fits your campaign.",
    rows: PREBUILT_ROWS,
    close: "For the HR Director email list, a prebuilt file can be quicker when your ICP matches the seller's categories exactly. If you sell to a specific slice, such as HR leaders at manufacturers with 200 to 1,000 staff, a list built to your brief means fewer wasted sends. Weighing a seat based data tool instead? See [per list vs per seat pricing compared](/compare/b2b-data-subscriptions).",
  },
  useCases: {
    heading: "Who uses HR Director email lists",
    rows: [
      ["Recruitment agencies", "Win new clients by pitching the HR and talent leaders who sign off on agency spend. See [HR contact lists for recruiters](/for/recruitment)."],
      ["HR tech SaaS teams", "Reach the leaders who buy HRIS, payroll, benefits, learning and engagement software. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Benefits, training and wellbeing providers", "Reach the HR leader who owns the budget for your program."],
      ["Agencies running outbound for clients", "One list per client whose buyer is the HR team."],
    ],
    tipsHeading: "How to get replies from HR Directors",
    tips: [
      "Lead with a people outcome they own: time to hire, retention, compliance or employee experience.",
      "Use a public signal, such as open roles on their careers page, to show why you are writing now.",
      "Keep the first email under 100 words with one clear question.",
      "Name the problem or role family you solve. Generic partnership pitches are easy to ignore.",
      "For HR software, add Talent Acquisition or HR Operations to your brief. They often run the evaluation.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is an HR Director email list?", "An HR Director email list is a file of HR leaders, such as HR Directors, Heads of People and CHROs, with verified business emails, titles and company details. Recruiters, HR tech companies and agencies use it to reach the people who own hiring and people budgets. Clean Rows builds each HR Director email list fresh to the buyer's ICP."],
    ["How much does an HR Director email list cost?", "At Clean Rows, the 10,000 contact package costs $199, one time, which is $19.90 per 1,000. Larger orders are $799 for 50,000 contacts, with a custom quote from 100,000. You never pay for seats or a subscription."],
    ["How many HR Directors will my list have?", "That depends on your ICP. We build every HR Director email list fresh rather than selling one fixed file."],
    ["Does every contact include a mobile number?", "No. We find mobile numbers for roughly 50 to 60 percent of rows across our lists and mark clearly which rows have one. The company HQ phone field gives you a second route."],
    ["Should I contact the HR Director or Talent Acquisition?", "Contact Talent Acquisition when you sell recruiting services or hiring tools, since they own the hiring process. Contact the HR Director for HR software, benefits, training or policy work. You can include both in one brief."],
    ["Who reports to the HR Director?", "Usually HR Managers and HR Business Partners, plus teams for Talent Acquisition, Learning and Development, Payroll and Benefits. At larger companies the HR Director reports to a CHRO or Chief People Officer. That makes the HR Director the right first contact for anything that changes how the whole HR team works."],
    ["How do I find an HR Director's email address?", "For one company, check the website, the careers page and the person's LinkedIn profile, then guess the address from the company's email pattern and verify it before you send. For hundreds or thousands of HR leaders, a list built to your ICP saves days of research. Clean Rows delivers the 10,000 contact package in 24 hours."],
    ["Where can I find an HR email list?", "You can buy an HR email list from a list seller or a data platform. You can also have one built to your ICP by a list building service like Clean Rows."],
    ["How do I contact HR through email?", "Write to a named HR leader with a short subject line that says why you are writing and one clear ask. If you are a job seeker or an employee, use the company's careers page or internal HR channels instead; our lists are for B2B outreach to HR teams as buyers."],
    ["Can I get a list of companies with HR contact details?", "Yes. Every row pairs the company, domain and HQ phone with the HR leader's verified business email, exact job title and LinkedIn profile where found. Mobile numbers are added where found on roughly 50 to 60 percent of rows across our lists and marked per row."],
    ["Do you include tech stack data?", "No. We leave out tech stack data because its accuracy is not good enough to sell. Every row has the standard contact and company fields listed above."],
    ["Can I get a CHRO email list?", "Yes. Add CHRO, Chief People Officer and VP of HR to the titles in your brief. We can deliver them on their own or alongside HR Directors."],
    ["What is in an HR email database from Clean Rows?", "Each row has the name, exact job title, company, domain, verified business email, company HQ phone, LinkedIn URLs where found, company size, industry and location. Mobiles are found for roughly 50 to 60 percent of rows across our lists and marked."],
  ],
  closing: {
    heading: "Get an HR Director sample built to your brief",
    body: "Tell us the titles, industries, company size and locations you want. We send a free sample within 24 hours. No card, no call and no signup.",
    crossLink: "Selling to sales or company leaders too? See our [VP of Sales email list](/lists/vp-of-sales-email-list). Need another role? We build it as a [custom lead list to your brief](/services/custom-lists).",
  },  extra: {
    "kicker": "CHRO AND HR EXECUTIVES",
    "heading": "CHRO email list and HR executives email list",
    "paragraphs": [
      "At larger companies the Chief Human Resources Officer (CHRO) owns people strategy and the budget for HR software, benefits and training. A CHRO email list reaches that person directly. HR Directors and Heads of People run the work day to day.",
      "Most briefs combine both levels into one human resources email list: CHROs and VPs of HR for enterprise accounts, HR Directors and Heads of People for mid market companies. An HR executives email list is the same file with the senior titles only. Your brief sets the titles and we match each one before research starts.",
      "Use the file as your HR email database for outreach and CRM import. Selling to other leaders as well? See the [marketing directors email list](/lists/marketing-director-email-list) and the [CFO email list](/lists/cfo-email-list).",
      "Package prices are on the [B2B lead list pricing page](/pricing). Or start with a free sample built to your brief."
    ]
  },

  serviceSchema: serviceSchema(
    "HR Director email list",
    "HR Director email lists built fresh to the buyer's ICP from public B2B sources. Emails checked with two verification tools and every HR Director email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/hr-director-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/recruiters-email-list", "Recruiters", "Agency, search and in house talent teams."],
    ["/lists/dentists-email-list", "Dentists", "Practice owners, office managers and DSO leaders."],
    ["/lists/nurses-email-list", "Nurses", "Nurse managers and nurse practitioners."],
  ],
});

// ---------------------------------------------------------------------------
// 05 Marketing Director
// ---------------------------------------------------------------------------
rolePages.push({
  key: "marketing-director",
  slug: "marketing-director-email-list",
  meta: {
    title: "Marketing Directors Email List: 10,000 Leads | Clean Rows",
    description:
      "A marketing directors email list built to your ICP: Marketing Directors, Heads of Marketing and Heads of Growth. 10,000 verified contacts for $199.",
    label: "Marketing Director email list",
    serviceName: "Marketing Director email list",
    audience: "B2B teams selling to marketing leaders",
  },
  hero: {
    title: "Marketing directors email list",
    accent: "built fresh to your ICP",
    intro:
      "A marketing directors email list, also called a Marketing Director email list, is a file of marketing leaders, such as Marketing Directors, Heads of Marketing and VPs of Marketing, with verified business emails, phone numbers and company details, ready to load into your outreach tool. Clean Rows builds yours fresh to your ICP and delivers it as a CSV or Google Sheet in 24 hours.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "marketing_director_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["CM", "CMO, Chief Marketing Officer"],
      ["VM", "VP of Marketing"],
      ["MK", "Marketing Director"],
    ],
    chips: ["Verified emails", "LinkedIn where found"],
  },
  sample: { heading: "Sample rows from a Marketing Director email list", intro: "Real rows with emails and phone numbers masked. Every Marketing Director email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every Marketing Director contact list",
    intro: fieldsIntro,
    titleExample: "VP, Demand Generation",
    titleNote: "Every row, checked against your title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which marketing titles a Marketing Director list can cover",
    intro:
      "Marketing leaders use more titles than most functions: CMO, VP Marketing, Head of Growth or Director of Demand Generation. Company size changes who owns the budget, so you choose the titles and we match the titles to your brief before research starts.",
    rows: [
      ["CMO, Chief Marketing Officer", "The most senior marketing executive; owns brand, demand and the marketing budget", "You sell agency retainers, brand work or anything the whole marketing team uses"],
      ["VP of Marketing", "Runs marketing across the company or a large division", "Always, unless you only want a narrower slice"],
      ["Marketing Director, Director of Marketing", "Owns campaigns, channels and the marketing team", "Always"],
      ["Head of Marketing", "The top marketing role at many smaller and fast growing companies", "You sell to companies under a few hundred staff"],
      ["Head of Growth, Director of Demand Generation", "Owns pipeline targets and paid, email or outbound programs", "You sell tools or services measured on pipeline"],
      ["Marketing Manager", "Runs channels day to day, often reports to the Marketing Director", "Smaller companies or when you sell channel tools"],
    ],
    closing:
      "Tell us which rows you want. We leave out the titles you do not want, such as Marketing Coordinators, Marketing Assistants and specialists. A Head of Marketing list for startups and a CMO list for large companies can be the same order with two title rules.",
  },
  count: {
    heading: "How many Marketing Director contacts can you get?",
    p1: "For the Marketing Director email list, we do not sell a fixed file, so there is no standard size. Most companies with a marketing team have one senior marketing leader, so the count follows the number of matching companies plus any Growth, Demand Generation or Marketing Manager titles you add.",
    p2: COUNT_P2,
  },
  filters: {
    heading: "Company filters you set",
    rows: filterRows("Director and above only or also Heads of Growth and Marketing Managers", "50 to 200 or 200 to 1,000"),
  },
  built: {
    heading: "How each Marketing Director list is built",
    steps: builtSteps(["Brief", "You send roles, seniority, industries, company size, locations, target accounts and exclusions. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Marketing Director email list pricing",
    lead: "The 10,000 contact package costs $199. That is $19.90 per 1,000 contacts, paid once. No seats, no subscription and no credits to use up.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the Marketing Director email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a Marketing Director list",
  },
  prebuilt: {
    heading: "Prebuilt marketing email list or a list built to your ICP",
    intro: "There are two ways to buy a Marketing Director email list. Here is how they differ, so you can pick the one that fits your campaign.",
    rows: PREBUILT_ROWS,
    close: "For the Marketing Director email list, a prebuilt file can be quicker when your ICP matches the seller's categories exactly. If you sell to a specific slice, such as marketing leaders at B2B software companies with 50 to 500 staff, a list built to your brief means fewer wasted sends. Weighing a seat based data tool instead? See [per list vs per seat pricing compared](/compare/b2b-data-subscriptions).",
  },
  useCases: {
    heading: "Who uses Marketing Director email lists",
    rows: [
      ["Marketing and creative agencies", "Pitch the marketing leader who signs off on agency spend. See [B2B lead lists for agencies](/for/agencies)."],
      ["Martech SaaS teams", "Reach the leaders who buy marketing automation, analytics, ABM, content and SEO tools. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Media, events and sponsorship sellers", "Reach the leader who owns the events and paid media budget."],
      ["Recruiters placing marketing talent", "Pitch marketing leaders who are hiring. Or approach them as candidates."],
    ],
    tipsHeading: "How to get replies from Marketing Directors",
    tips: [
      "Lead with pipeline or revenue impact, not activity metrics such as clicks or impressions.",
      "Reference something public: a recent campaign, a product launch or open marketing roles.",
      "Keep the first email under 100 words with one clear question.",
      "Show the result for a similar type of company and say how you measured it.",
      "For martech, add Marketing Operations to your brief. They often run the evaluation and the setup.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a Marketing Director email list?", "A Marketing Director email list is a file of marketing leaders, such as CMOs, VPs of Marketing and Marketing Directors, with verified business emails, titles and company details. Agencies, martech companies and media sellers use it to reach the people who own marketing budgets. Clean Rows builds each Marketing Director email list fresh to the buyer's ICP."],
    ["How much does a Marketing Director email list cost?", "At Clean Rows, the 10,000 contact package costs $199, one time, which is $19.90 per 1,000. For the Marketing Director email list, the 50,000 package is $799 and anything from 100,000 up is quoted. Nothing renews and nothing is billed per seat."],
    ["How many Marketing Directors will my list have?", "That depends on your ICP. We build every Marketing Director email list fresh rather than selling one fixed file."],
    ["What if the list misses my brief?", "We rebuild it free or refund you. The brief you send before payment is the standard we check against, so titles, industries, company size and locations must match it."],
    ["Should I contact the CMO or the Marketing Director?", "Contact the CMO when you sell something strategic, such as a brand project or an agency retainer at a larger company. Contact the Marketing Director or Head of Marketing for campaigns, channels and tools. Add Marketing Operations when you sell martech."],
    ["Who reports to the Marketing Director?", "Usually managers for demand generation, content, brand, product marketing and marketing operations. At larger companies the Marketing Director reports to a VP of Marketing or CMO. That makes the Marketing Director the right first contact for anything that changes how campaigns run."],
    ["How do I find a Marketing Director's email address?", "For one company, check the website, press pages and the person's LinkedIn profile, then guess the address from the company's email pattern and verify it before you send. For hundreds or thousands of marketing leaders, a list built to your ICP saves days of research. Clean Rows delivers the 10,000 contact package in 24 hours."],
    ["Can I include Marketing Managers?", "Yes. Add Marketing Managers to your title map and we include them alongside directors and above. You can ask for them in a separate file to run a different sequence."],
    ["Is a CMO email list the same as a Marketing Director list?", "Not quite. Our dedicated [CMO email list](/lists/cmo-email-list) focuses on chief marketing officers who sit mostly at larger companies. A Marketing Director list centers on Marketing Directors, Heads of Marketing and VPs of Marketing across mid market and growing teams."],
    ["Is there a marketing director email database I can search myself?", "Not with Clean Rows. We do not sell database access; we research a marketing directors list to your brief and deliver the finished file."],
    ["Can one list mix CMOs, Marketing Directors and Marketing Managers?", "Yes. You choose which titles count in the brief and we match the titles to your brief before research starts. Each row shows the exact job title, so you can split the file by level in your outreach tool."],
    ["Can I filter a marketing directors email list by industry and company size?", "Yes. Set industries, employee bands, locations and marketing titles in your brief, along with any companies to leave out. The list is researched to those filters."],
    ["Does the list include marketing agencies?", "That is your choice. Tell us in the brief whether you sell to in house marketing teams, to marketing agencies or to both. Name the agency industries to include or leave out. The list is researched to that rule."],
    ["How do I use a marketing directors email list?", "Import it into your CRM or outreach tool, then split it by title and company type before you send. Give CMOs, Directors and Managers their own message if they sit in the same file. Start with a small batch and watch bounces and replies. Remove anyone who opts out."],
  ],
  closing: {
    heading: "Get a Marketing Director sample built to your brief",
    body: "Tell us the titles, industries, company size and locations you want. We send a free sample within 24 hours. No card, no call and no signup.",
    crossLink: "Selling to sales leaders as well? See our [VP of Sales email list](/lists/vp-of-sales-email-list). Need another role? We build it as a [custom lead list to your brief](/services/custom-lists). Selling to hotels? See the [hotel email list](/lists/hotel-email-list).",
  },  extra: {
    "kicker": "MANAGERS AND DIRECTORS",
    "heading": "Marketing directors email list and marketing managers",
    "paragraphs": [
      "Marketing Directors usually run the team and the campaign budget while Heads of Growth and Marketing Managers own channels such as email, events or paid search. The level you need depends on who signs off on what you sell.",
      "One brief can cover Marketing Directors for mid market companies and a marketing managers email list for teams that buy channel tools. If your campaign targets Chief Marketing Officers at enterprise accounts instead, see our [CMO email list](/lists/cmo-email-list).",
      "Need other leaders too? See the [HR directors email list](/lists/hr-director-email-list) and the [VP of Sales email list](/lists/vp-of-sales-email-list).",
      "Package prices are on the [B2B lead list pricing page](/pricing). Or start with a free sample built to your brief."
    ]
  },

  preview: {
    heading: "How a marketing director list row is laid out",
    fileName: "marketing_director_email_list.csv",
    rows: [
      ["HV", "H•••• V•••••", "Chief Marketing Officer · Software", "h•••••@••••••.com"],
      ["CA", "C•••• A•••••", "VP of Marketing · Financial services", "c•••••@••••••.com"],
      ["BF", "B•••• F•••••", "Marketing Director · Healthcare services", "b•••••@••••••.com"],
      ["YM", "Y•••• M•••••", "Head of Growth · Retail", "y•••••@••••••.com"],
      ["GO", "G•••• O•••••", "Director of Demand Generation · IT services", "g•••••@••••••.com"],
    ],
  },
  costPerContact: {
    heading: "What a marketing directors email list costs per contact",
    lead: "The 10,000 contact package works out to about 2 cents a contact. The 50,000 package costs less per contact.",
    rows: [
      ["10,000 contacts", "$199", "$19.90", "About 2 cents"],
      ["50,000 contacts", "$799", "$15.98", "About 1.6 cents"],
      ["100,000 or more", "Custom quote", "Quoted", "Quoted"],
    ],
    close: "There are no seats and no credits. To weigh this against a plan, see [per list vs per seat pricing compared](/compare/b2b-data-subscriptions).",
  },
  serviceSchema: serviceSchema(
    "Marketing Director email list",
    "Marketing Director email lists built fresh to the buyer's ICP from public B2B sources. Emails checked with two verification tools and every Marketing Director email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/marketing-director-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/vp-of-sales-email-list", "Selling to sales leaders", "VP of Sales and CRO title map."],
    ["/lists/cto-email-list", "Selling to tech leaders", "CTO, CIO and VP of Engineering titles."],
    ["/lists/cmo-email-list", "CMOs", "CMOs, VPs and heads of marketing."],
  ],
});

// ---------------------------------------------------------------------------
// 06 CFO
// ---------------------------------------------------------------------------
rolePages.push({
  key: "cfo",
  slug: "cfo-email-list",
  meta: {
    title: "CFO Email List: 10,000 Contacts for $199 | Clean Rows",
    description:
      "Buy a CFO email list built to your ICP: CFOs, VPs of Finance and finance directors. A chief financial officer email list at $199 per 10,000, paid once.",
    label: "CFO email list",
    serviceName: "CFO email list",
    audience: "B2B teams selling to finance leaders",
  },
  hero: {
    title: "CFO email list",
    accent: "built fresh to your ICP",
    intro:
      "A CFO email list is a file of finance leaders, such as CFOs, VPs of Finance and Finance Directors, with verified business emails, phone numbers and company details, ready to load into your outreach tool. Clean Rows builds yours fresh to your ICP and delivers it as a CSV or Google Sheet in 24 hours.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "cfo_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["CF", "CFO, Chief Financial Officer"],
      ["VF", "VP of Finance"],
      ["FD", "Finance Director"],
    ],
    chips: ["Verified emails", "LinkedIn where found"],
  },
  sample: { heading: "Sample rows from a CFO email list", intro: "Real rows with emails and phone numbers masked. Every CFO email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every CFO contact list",
    intro: fieldsIntro,
    titleExample: "Chief Financial Officer and Treasurer",
    titleNote: "Every row, checked against your title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which finance leadership titles a CFO list can cover",
    intro:
      "The top finance job changes title with company size: CFO at larger companies, Finance Director or Head of Finance at smaller ones. So you choose the titles and we match the titles to your brief before research starts.",
    rows: [
      ["CFO, Chief Financial Officer", "The most senior finance executive; owns budgets, reporting and funding", "Always"],
      ["VP of Finance", "Runs finance across the company or a large division, often reports to the CFO", "You sell to larger companies where the VP runs the evaluation"],
      ["Finance Director, Director of Finance", "The top finance role at many mid sized companies", "Always, unless you only want chief officers"],
      ["Head of Finance", "The top finance role at many smaller and fast growing companies", "You sell to companies under a few hundred staff"],
      ["Financial Controller, Controller", "Owns accounting, the monthly close and controls", "You sell accounting, close or audit tools"],
      ["Head of FP&A, Treasurer", "Owns planning and cash", "You sell planning, forecasting or treasury tools"],
    ],
    closing:
      "Tell us which rows you want. We leave out the titles you do not want, such as accountants, analysts, bookkeepers and payables clerks. A Head of Finance list for startups and a CFO list for large companies can be the same order with two title rules.",
  },
  count: {
    heading: "How many CFO contacts can you get?",
    p1: "For the CFO email list, we do not sell a fixed file, so there is no standard size. Most companies have one top finance leader, so the count follows the number of matching companies plus any VP of Finance, Controller or FP&A titles you add.",
    p2: COUNT_P2,
  },
  filters: {
    heading: "Company filters you set",
    rows: filterRows("CFO only or also VPs of Finance, Finance Directors and Controllers", "50 to 200 or 200 to 1,000"),
  },
  built: {
    heading: "How each CFO list is built",
    steps: builtSteps(["Brief", "You send roles, seniority, industries, company size, locations, target accounts and exclusions. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "CFO email list pricing",
    lead: "The 10,000 contact package costs $199. That is $19.90 per 1,000 contacts, paid once. No seats, no subscription and no credits to use up.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the CFO email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a CFO list",
  },
  prebuilt: {
    heading: "Prebuilt CFO database or a list built to your ICP",
    intro: "There are two ways to buy a CFO database. Here is how they differ, so you can pick the one that fits your campaign.",
    rows: PREBUILT_ROWS,
    close: "For the CFO email list, a prebuilt file can be quicker when your ICP matches the seller's categories exactly. If you sell to a specific slice, such as finance leaders at logistics companies with 200 to 1,000 staff, a list built to your brief means fewer wasted sends. Weighing a seat based data tool instead? See [per list vs per seat pricing compared](/compare/b2b-data-subscriptions).",
  },
  useCases: {
    heading: "Who uses CFO email lists",
    rows: [
      ["Finance software teams", "Reach the leaders who buy spend management, payables automation, planning and billing tools. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Agencies running outbound for clients", "One list per client whose buyer is the finance team. See [B2B lead lists for agencies](/for/agencies)."],
      ["Accounting, audit and advisory firms", "Reach the finance leader who appoints outside advisers."],
      ["Lenders and fintechs selling business credit", "Reach the person who owns funding and cash decisions."],
    ],
    tipsHeading: "How to get replies from CFOs",
    tips: [
      "Lead with a number: cost saved, cash freed or days cut from the monthly close.",
      "Be precise and show how you measured it. Finance leaders discount vague claims.",
      "Keep the first email under 100 words with one clear question.",
      "Expect the Controller or FP&A lead to run the evaluation. Add them to your brief.",
      "Avoid the busiest weeks of month end and quarter end when you can.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a CFO email list?", "A CFO email list is a file of finance leaders, such as CFOs, VPs of Finance and Finance Directors, with verified business emails, titles and company details. Finance software companies, advisers and agencies use it to reach the people who own budgets and spending decisions. Clean Rows builds each CFO email list fresh to the buyer's ICP."],
    ["How much does a CFO email list cost?", "At Clean Rows, the 10,000 contact package costs $199, one time, which is $19.90 per 1,000. 50,000 contacts cost $799 and 100,000 or more get a custom quote. There are no seats or subscriptions."],
    ["How many CFOs will my list have?", "That depends on your ICP. We build every CFO email list fresh rather than selling one fixed file."],
    ["Should I contact the CFO or the Controller?", "Contact the CFO when you sell something that changes cost, cash or risk across the company. Contact the Controller for accounting, close and audit tools, since they run that work day to day. You can include both in one brief."],
    ["Who reports to the CFO?", "Usually the Controller, the head of FP&A, the Treasurer and the heads of tax and accounting. At smaller companies a Finance Director or Head of Finance may cover several of these jobs. The CFO reports to the CEO and often works closely with the board."],
    ["How do I find a CFO's email address?", "For one company, check the website, investor or press pages and the CFO's LinkedIn profile, then guess the address from the company's email pattern and verify it before you send. For hundreds or thousands of finance leaders, a list built to your ICP saves days of research. Clean Rows delivers the 10,000 contact package in 24 hours."],
    ["What is the difference between a CFO and a Finance Director?", "A CFO is the chief finance executive and usually sits on the leadership team of a larger company. A Finance Director often runs finance at a mid sized company or reports to the CFO at a larger one. Include both titles to cover every company size."],
    ["How fast will I get my list?", "10,000 contacts arrive within 24 hours and 50,000 within 48 hours. A 1,000 contact list takes about 3 hours and 100,000 or more takes 5 to 7 business days. Files come as a CSV or Google Sheet."],
    ["Can I get a hospital CFO email list?", "Yes. Add hospitals or health systems to your brief, along with company size and location. We build the CFO email list to those filters. The free sample shows rows built to your brief."],
    ["Is a CFO email database different from a CFO email list?", "A database is a platform you search yourself, usually on a subscription with seats. Our chief financial officer email list is a finished file built to your brief and paid once: 10,000 contacts for $199."],
    ["Do private companies have CFOs?", "Many do, but not all. At smaller private companies a Finance Director, Head of Finance or Controller may hold the top finance job. Sometimes the owner handles finance. List every title that counts for you in the brief so those companies are not missed."],
    ["What information should a CFO email list include?", "It should include first and last name, exact job title, company and a verified business email. Clean Rows fields also cover company domain, company phone, personal and company LinkedIn URLs where found, company size, industry and location. For the CFO email list, a mobile appears on roughly 50 to 60 percent of rows across our lists and each one is marked."],
    ["Is a bought CFO email list ready for outreach?", "That depends on how the list was built, so check a sample before you send. See whether the titles and companies match your brief and ask how the emails were checked. Clean Rows checks business emails with two verification tools, a person reviews each list and duplicates are removed. Your campaign still needs honest sender details and a working opt out."],
  ],
  closing: {
    heading: "Get a CFO sample built to your brief",
    body: "Tell us the titles, industries, company size and locations you want. We send a free sample within 24 hours. No card, no call and no signup.",
    crossLink: "Selling to the person who runs the company too? See our [CEO and founder email lists](/lists/ceo-email-list). Selling to hospital finance teams? See the [hospital CFO email list](/lists/hospital-cfo-email-list). Need another role? We build it as a [custom lead list to your brief](/services/custom-lists).",
  },  extra: {
    "kicker": "HOSPITAL AND HEALTHCARE CFOS",
    "heading": "Hospital CFO email list and healthcare finance leaders",
    "paragraphs": [
      "A hospital CFO email list follows the same brief as any other CFO list, with healthcare filters on top. You can ask for hospitals, health systems, clinics and other healthcare providers by company size and location.",
      "Finance titles in healthcare vary. Alongside the CFO, a brief often includes the VP of Finance, the Controller and the director who runs revenue cycle. Tell us which titles count and we match the titles to your brief before research starts.",
      "The same file works as a CFO email database for your CRM: verified business emails, company HQ phones and LinkedIn URLs where found, with mobiles marked where we find them. Selling to other leaders too? See the [CEO email list](/lists/ceo-email-list) and the [HR directors email list](/lists/hr-director-email-list).",
      "Package prices are on the [B2B lead list pricing page](/pricing). Or start with a free sample built to your brief."
    ]
  },

  preview: {
    heading: "How a CFO list row is laid out",
    fileName: "cfo_email_list.csv",
    rows: [
      ["JM", "J•••• M•••••", "Chief Financial Officer · Software", "j•••••@••••••.com"],
      ["AR", "A•••• R•••••", "VP of Finance · Logistics", "a•••••@••••••.com"],
      ["KS", "K•••• S•••••", "Finance Director · Industrial machinery", "k•••••@••••••.com"],
      ["TN", "T•••• N•••••", "Head of Finance · Marketing services", "t•••••@••••••.com"],
      ["LP", "L•••• P•••••", "Financial Controller · Building products", "l•••••@••••••.com"],
    ],
  },
  whereToGet: {
    heading: "Where to get a CFO email list",
    paragraphs: [
      "You can get a CFO email list as a finished file built to your brief or from a data platform. Clean Rows builds the file for you: 10,000 contacts for $199, paid once.",
      "Credits and finished lists are different products, so compare what you receive as well as the price.",
    ],
  },
  serviceSchema: serviceSchema(
    "CFO email list",
    "CFO email lists built fresh to the buyer's ICP from public B2B sources. Emails checked with two verification tools and every CFO email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/cfo-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/hospital-cfo-email-list", "Hospital CFOs", "Hospital CFOs, VPs of finance and revenue cycle leaders."],
    ["/lists/coo-email-list", "COOs", "COOs, VPs and directors of operations."],
    ["/lists/c-level-executives-email-list", "C level executives", "CEO, CFO, COO, CMO, CTO and CIO in one list."],
  ],
});

// ---------------------------------------------------------------------------
// 07 CTO
// ---------------------------------------------------------------------------
rolePages.push({
  key: "cto",
  slug: "cto-email-list",
  meta: {
    title: "CTO Email List: 10,000 Contacts for $199 | Clean Rows",
    description:
      "Buy a CTO email list built fresh to your ICP: CTOs, VPs of Engineering and IT Directors. 10,000 contacts for $199, one time, CSV in 24 hours.",
    label: "CTO email list",
    serviceName: "CTO email list",
    audience: "B2B teams selling to technology leaders",
  },
  hero: {
    title: "CTO email list",
    accent: "built fresh to your ICP",
    intro:
      "A CTO email list is a file of technology leaders, such as CTOs, VPs of Engineering and IT Directors, with verified business emails, phone numbers and company details, ready to load into your outreach tool. Clean Rows builds yours fresh to your ICP and delivers it as a CSV or Google Sheet in 24 hours.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "cto_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["CT", "CTO, Chief Technology Officer"],
      ["VE", "VP of Engineering"],
      ["HE", "Head of Engineering"],
    ],
    chips: ["Verified emails", "LinkedIn where found"],
  },
  sample: { heading: "Sample rows from a CTO email list", intro: "Real rows with emails and phone numbers masked. Every CTO email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every CTO contact list",
    intro: fieldsIntro,
    titleExample: "Cofounder and CTO",
    titleNote: "Every row, checked against your title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which technology leadership titles a CTO list can cover",
    intro:
      "Technology leadership splits two ways. Software companies have a CTO and VPs of Engineering who build the product; other companies have a CIO or IT Director who runs internal systems. You pick the titles; we match them to your brief before any research.",
    rows: [
      ["CTO, Chief Technology Officer", "Owns technology and engineering, often a cofounder at startups", "Always"],
      ["VP of Engineering", "Runs the engineering team and delivery, often reports to the CTO", "You sell developer tools or engineering services"],
      ["Head of Engineering, Engineering Director", "The top engineering role at many smaller companies", "You sell to companies under a few hundred staff"],
      ["CIO, Chief Information Officer", "Owns internal IT and systems, common outside software companies", "You sell infrastructure, IT services or business systems"],
      ["IT Director, Head of IT", "Runs IT operations and vendors", "You sell to mid sized companies outside tech"],
      ["CISO, Head of Security", "Owns security and risk", "You sell security products or audits"],
    ],
    closing:
      "Tell us which rows you want. We leave out the titles you do not want, such as developers, engineers, IT support staff and team leads. A Head of Engineering list for startups and a CIO list for large companies can be the same order with two title rules.",
  },
  count: {
    heading: "How many CTO contacts can you get?",
    p1: "We do not sell a fixed file, so there is no standard size. Software companies usually have a CTO while many other companies have a CIO or IT Director instead, so your title choices change the count more than for most roles.",
    p2: COUNT_P2,
  },
  filters: {
    heading: "Company filters you set",
    rows: filterRows("CTO only or also VPs of Engineering, CIOs and IT Directors", "50 to 200 or 200 to 1,000"),
  },
  built: {
    heading: "How each CTO mailing list is built",
    steps: builtSteps(["Brief", "For the CTO email list, you send roles, seniority, industries, company size, locations, target accounts and exclusions. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "CTO email list pricing",
    lead: "The 10,000 contact package costs $199. That is $19.90 per 1,000 contacts, paid once. No seats, no subscription and no credits to use up.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the CTO email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a CTO list",
  },
  prebuilt: {
    heading: "Prebuilt CTO email database or a list built to your ICP",
    intro: "There are two ways to buy a CTO database. Here is how they differ, so you can pick the one that fits your campaign.",
    rows: PREBUILT_ROWS,
    close: "For the CTO email list, a prebuilt file can be quicker when your ICP matches the seller's categories exactly. If you sell to a specific slice, such as technology leaders at fintech companies with 50 to 500 staff, a list built to your brief means fewer wasted sends. Weighing a seat based data tool instead? See [per list vs per seat pricing compared](/compare/b2b-data-subscriptions).",
  },
  useCases: {
    heading: "Who uses CTO email lists",
    rows: [
      ["Developer tool, cloud and security SaaS teams", "Reach the leaders who buy and approve technical tools. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Software development and IT services firms", "Pitch the CTO or IT Director who decides what to build in house and what to outsource."],
      ["Agencies running outbound for clients", "One list per client whose buyer is the technology team. See [B2B lead lists for agencies](/for/agencies)."],
      ["Tech recruiters", "Pitch technology leaders who are hiring engineers. Or approach them as candidates."],
    ],
    tipsHeading: "How to get replies from CTOs",
    tips: [
      "Lead with an engineering outcome: time saved, incidents avoided or infrastructure cost cut.",
      "Be technical and specific. Skip marketing language.",
      "For the CTO email list, keep the first email under 100 words with one clear question.",
      "At larger companies VPs of Engineering and engineering managers run evaluations. Add them to your brief.",
      "Do not guess their stack in your first line. Use what they publish, such as an engineering blog or job posts.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a CTO email list?", "A CTO email list is a file of technology leaders, such as CTOs, VPs of Engineering and IT Directors, with verified business emails, titles and company details. Developer tool companies, IT services firms and agencies use it to reach the people who approve technical spend. Clean Rows builds each CTO email list fresh to the buyer's ICP."],
    ["Where can I buy a CTO email list?", "You can buy one from list sellers, data platforms or a list building service like Clean Rows. With Clean Rows, every list is built fresh to your ICP. A 10,000 contact list arrives within 24 hours."],
    ["How much does a CTO email list cost?", "At Clean Rows, the 10,000 contact package costs $199, one time, which is $19.90 per 1,000. For bigger campaigns, 50,000 contacts are $799 and 100,000 or more are quoted for your brief. No seat or subscription fees apply."],
    ["How many CTOs will my list have?", "That depends on your ICP. We build every CTO email list fresh rather than selling one fixed file."],
    ["Should I contact the CTO or the CIO?", "Contact the CTO at software companies, where the CTO owns the product and engineering team. Contact the CIO or IT Director at other companies, where they own internal systems and IT vendors. You can include both and let the company type decide."],
    ["Who reports to the CTO?", "Usually the VP of Engineering, engineering managers, architects and the heads of DevOps, data and security. At startups the CTO may still write code and lead a small team directly. The CTO reports to the CEO."],
    ["How do I find a CTO's email address?", "For one company, check the website, the engineering blog and the CTO's LinkedIn or GitHub profile, then guess the address from the company's email pattern and verify it before you send. For hundreds or thousands of technology leaders, a list built to your ICP saves days of research. Clean Rows delivers the 10,000 contact package in 24 hours."],
    ["Can I get CTOs at startups only?", "Yes. Set company size bands in your brief, for example 10 to 50 staff. Then choose whether cofounders who hold the CTO title count."],
    ["Should I email the CTO or the VP of Engineering?", "Email the VP of Engineering when your offer changes how the engineering team works day to day. Email the CTO for decisions on architecture, security or large budgets. At a small company the CTO may also run the team, so you can put both titles in one brief."],
    ["What is the difference between a CTO email list and an IT decision makers email list?", "A CTO email list centers on technology and engineering leaders, while an IT decision makers list covers the wider group that buys IT. That group includes roles such as CIOs, IT Directors, IT Managers and heads of infrastructure. Choose the CTO list for developer tools or engineering services and the wider list when several IT roles shape the purchase."],
    ["How often should I verify a CTO email list?", "Verify it again if time has passed between delivery and your send, because people change jobs. Run the addresses through a verification tool before a large campaign and remove the ones that fail. Clean Rows checks every business email with two verification tools before delivery."],
  ],
  closing: {
    heading: "Get a CTO sample built to your brief",
    body: "Tell us the titles, industries, company size and locations you want. We send a free sample within 24 hours. No card, no call and no signup.",
    crossLink: "Selling to the whole IT buying group? See the [IT decision makers email list](/lists/it-decision-makers-email-list). Selling to data and analytics leaders too? See the [CDO email list](/lists/cdo-email-list). Selling to the engineers on their team? See the [software engineers email list](/lists/software-engineers-email-list). Selling to the person who runs the company too? See our [CEO and founder email lists](/lists/ceo-email-list). Need another role? We build it as a [custom lead list to your brief](/services/custom-lists).",
  },
  preview: {
    "heading": "How a CTO list row is laid out",
    "fileName": "cto_email_list.csv",
    "rows": [
      [
        "JM",
        "J•••• M•••••",
        "Chief Technology Officer · Software",
        "j•••••@••••••.com"
      ],
      [
        "AR",
        "A•••• R•••••",
        "Cofounder and CTO · Financial technology",
        "a•••••@••••••.com"
      ],
      [
        "KS",
        "K•••• S•••••",
        "VP of Engineering · Healthcare software",
        "k•••••@••••••.com"
      ],
      [
        "TN",
        "T•••• N•••••",
        "Head of Engineering · Logistics software",
        "t•••••@••••••.com"
      ],
      [
        "LP",
        "L•••• P•••••",
        "Engineering Director · Marketing software",
        "l•••••@••••••.com"
      ]
    ]
  },
  tableSections: [
    {
      "at": "afterTitles",
      "id": "role-cto-cio",
      "kicker": "CTO OR CIO",
      "heading": "CTO vs CIO: which to put on your list",
      "intro": "Pick the CTO if you sell to the people who build a product and the CIO if you sell to the people who run internal IT. Titles vary by company, so check the role as well as the title.",
      "columns": [
        "Question",
        "CTO",
        "CIO"
      ],
      "rows": [
        [
          "Main focus",
          "Product technology and engineering",
          "Internal systems and IT"
        ],
        [
          "Often found at",
          "Software and technology companies",
          "Companies where technology supports the wider business"
        ],
        [
          "Typical purchases",
          "Developer tools, cloud or engineering services",
          "Business systems, infrastructure or IT services"
        ],
        [
          "Nearby titles",
          "VP of Engineering, Head of Engineering",
          "VP of IT, IT Director"
        ]
      ],
      "close": [
        "Selling to both? Put both titles in one brief and split the file by title. See the [CIO email list](/lists/cio-email-list) or the [IT decision makers email list](/lists/it-decision-makers-email-list)."
      ]
    }
  ],
  serviceSchema: serviceSchema(
    "CTO email list",
    "CTO email lists built fresh to the buyer's ICP from public B2B sources. Emails checked with two verification tools and every CTO email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/cto-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/ceo-email-list", "The top of the company", "CEO and founder title rules."],
    ["/lists/cio-email-list", "IT leaders", "CIO, VP of IT and IT Director titles."],
    ["/buy-b2b-leads", "Browse all lists", "Every role and industry list."],
  ],
});

// ---------------------------------------------------------------------------
// 08 CIO
// ---------------------------------------------------------------------------
rolePages.push({
  key: "cio",
  slug: "cio-email-list",
  meta: {
    title: "CIO Email List: 10,000 for $199 | Clean Rows",
    description:
      "A CIO email list built to your ICP: CIOs, VPs of IT, IT Directors and Heads of IT with verified emails. 10,000 contacts for $199, paid once.",
    label: "CIO email list",
    serviceName: "CIO email list",
    audience: "B2B teams selling infrastructure, security and software to IT buyers",
  },
  hero: {
    title: "CIO email list",
    accent: "for the people who buy IT",
    intro:
      "A CIO email list from Clean Rows gives you the CIOs, VPs of IT, IT Directors and Heads of IT at the companies you target, with exact titles, verified business emails, phone numbers and company details. We research it fresh to your brief and deliver 10,000 contacts as a CSV or Google Sheet in 24 hours.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "cio_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["CI", "CIO, Chief Information Officer"],
      ["VI", "VP of IT"],
      ["ID", "IT Director, Head of IT"],
    ],
    chips: ["Verified emails", "LinkedIn where found"],
  },
  sample: { heading: "Sample rows from a CIO email list", intro: "Real rows with emails and phone numbers masked. Every CIO email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every CIO contact list",
    intro: fieldsIntro,
    titleExample: "VP, Information Technology",
    titleNote: "Every row, checked against your IT title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which IT leadership titles a CIO list can cover",
    intro:
      "A CIO buys for the business, not for a product team. CIOs and IT Directors choose the infrastructure, security tools, business software and IT services the whole company runs on. That makes them a different buyer from the CTO, who leads engineering at software companies. You pick the IT titles and we match the titles to your brief before research starts.",
    rows: [
      ["CIO, Chief Information Officer", "Owns IT strategy, budget and vendors for the whole company", "Always"],
      ["VP of IT, VP Information Technology", "Runs IT operations and often signs vendor contracts", "You sell to larger companies where the CIO delegates buying"],
      ["IT Director", "Manages systems, support and suppliers day to day", "You sell to mid sized companies or need a hands on buyer"],
      ["Head of IT, IT Manager at smaller firms", "The most senior IT person at companies without a CIO", "You sell to companies under a few hundred staff"],
      ["Head of Infrastructure, Director of IT Operations", "Owns networks, cloud, data centers and uptime", "You sell infrastructure, cloud or managed services"],
      ["CISO, Director of IT Security", "Owns security tools, risk and audits", "You sell security software or security services"],
    ],
    closing:
      "Tell us which rows you want and whether IT Managers count at smaller firms. We leave out help desk staff, engineers and technicians unless you ask for them. A Head of IT list for growing companies and a CIO list for large enterprises can sit in one order with two title rules.",
  },
  count: {
    heading: "How many CIO contacts can you get?",
    p1: "There is no standard file size because we research each list to your brief. Large companies often have a CIO, while smaller ones give the same job to an IT Director or Head of IT. So the titles you include change your count as much as your industries and company size.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "IT BUYERS",
    heading: "A CIO email list or the wider IT buying group",
    paragraphs: [
      "An [IT decision makers email list](/lists/it-decision-makers-email-list) covers everyone who can approve or shape an IT purchase: the CIO, the VP of IT and the IT Director, plus security and infrastructure heads where you need them. An IT directors email list is a narrower order that stays with the people who run IT day to day.",
      "Both come from the same brief. Choose the titles, then set industry, company size and location so the file only holds companies that buy what you sell. If your buyer leads engineering at a software company instead, see the [CTO email list](/lists/cto-email-list). If finance signs off the budget, add the [CFO email list](/lists/cfo-email-list).",
      "Prices are on the [B2B lead list pricing page](/pricing). Or start with a free sample built to your IT brief.",
    ],
  },
  filters: {
    heading: "IT buyer filters you set",
    rows: [
      ["Industry", "The sectors you sell into, such as healthcare, manufacturing, retail or financial services, plus any to leave out"],
      ["Company size", "Employee bands, for example 200 to 1,000 or 1,000 to 5,000"],
      ["Location", "The locations of the companies or IT leaders you sell to"],
      ["IT seniority", "CIO and VP of IT only or also IT Directors and Heads of IT"],
      ["Function within IT", "General IT leadership, infrastructure, security or business systems"],
      ["Exclusions", "Current customers, open deals or any domains to leave out"],
    ],
  },
  built: {
    heading: "How each CIO list is built",
    steps: builtSteps(["Brief", "You send the IT titles, industries, company size, locations and exclusions. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "CIO email list pricing",
    lead: "The 10,000 contact package costs $199. That works out at $19.90 per 1,000, paid once, with no seats and no credits to use up.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the CIO email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a CIO list",
  },
  prebuilt: {
    heading: "Prebuilt CIO database or a list built to your brief",
    intro: "You can buy IT leader contacts as a prebuilt CIO database or as a list researched for your order. This is how the two compare.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt file can work when its industry and size categories match your market exactly. If you sell something specific, such as backup software to IT Directors at hospitals and clinics, a list built to your brief keeps the wrong companies out. Comparing this with a seat based data platform? Our page on [subscription or pay per list](/compare/b2b-data-subscriptions) sets out the trade offs.",
  },
  useCases: {
    heading: "Who uses a CIO email list",
    rows: [
      ["Managed IT and cloud service providers", "Reach the IT leaders who choose outside partners for support, hosting and migration."],
      ["Security software and security services firms", "Pitch CIOs and CISOs who own risk, audits and security budgets."],
      ["Business software vendors", "Reach the IT Directors who approve and roll out systems such as ERP, HR or finance software. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Agencies running IT outbound for clients", "Build one CIO list per client. See [B2B lead lists for agencies](/for/agencies)."],
    ],
    tipsHeading: "How to get replies from CIOs",
    tips: [
      "Talk about the business result. CIOs answer to the board for uptime, risk and cost, so lead with one of those.",
      "Send the technical detail to the IT Director. The CIO sets direction while the IT Director often runs the evaluation.",
      "Name the trigger you saw, such as a new office, a merger or a job post for an infrastructure role.",
      "Keep the first email short and offer one clear next step, such as a short call or a two page summary.",
      "Expect a longer cycle. IT purchases often need security review and finance approval before a contract.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a CIO email list?", "A CIO email list is a file of Chief Information Officers and other IT leaders with names, exact titles, verified business emails and company details. Vendors of infrastructure, security and business software use it to reach the people who approve IT spend. Clean Rows researches each list fresh to the buyer's brief."],
    ["What is the difference between a CIO list and a CTO list?", "A CIO runs internal IT for the whole company, so they buy infrastructure, security tools and business systems. A CTO usually leads engineering at a software company and buys tools for the product team. If you sell to IT departments, start with the CIO list; if you sell to developers, see the CTO list."],
    ["Can a CIO email list include other IT leaders?", "Yes. Add VPs of IT, IT Directors, Heads of IT and security or infrastructure heads to the same brief. We match the titles to your brief before research, so the file only holds the IT roles you want."],
    ["How much does a CIO email list cost?", "The 10,000 contact package costs $199 at Clean Rows, paid once. The 50,000 package is $799 and anything from 100,000 up is quoted. Nothing renews and nothing is billed per seat."],
    ["Can you target IT Directors at mid sized companies only?", "Yes. Set employee bands in the brief (for example 200 to 1,000) and choose IT Director as the title."],
    ["Do you include CISOs?", "Only if you ask for them. Security leaders can sit in the same file as CIOs and IT Directors. They can also go in a separate order if you run a security campaign."],
    ["How do you verify CIO emails?", "Every business email is checked with two separate verification tools. A person then reviews titles and companies against your brief before the file is delivered."],
    ["Can I see a sample of the CIO list first?", "Yes. Send your IT brief and we deliver a free sample built to it within 24 hours. No card, no call and no signup."],
    ["Is it legal to email CIOs?", "Emailing business contacts from public B2B sources is allowed in most places when you follow the outreach rules. Use honest sender details, include a working opt out and honor every removal request; in the UK and EU, GDPR also applies. This is general information, not legal advice."],
    ["Do CIO contacts include phone numbers?", "Yes. The fields include the company phone, plus a mobile where we find one. Expect a mobile on roughly 50 to 60 percent of rows across our lists, with each one marked."],
    ["Can I get a hospital CIO email list?", "Yes. Add hospitals or health systems to your brief with the IT titles, company size and locations you want. We build the CIO email list to those filters. Use the free sample to check the titles first."],
    ["Why not buy a general C suite list?", "You can, but a general C suite list also holds leaders who may have no say in IT purchases. A CIO list stays with the IT titles you choose, such as CIO, VP of IT, IT Director and Head of IT. That keeps your IT message with people whose job it fits."],
  ],
  closing: {
    heading: "Get a CIO sample built to your brief",
    body: "Send the IT titles, industries, company size and locations you want. We deliver a free sample within 24 hours. No card, no call and no signup.",
    crossLink: "Selling to engineering leaders as well? See the [CTO email list](/lists/cto-email-list). Need security or data leaders too? See the [CSO email list](/lists/cso-email-list) or the [CDO email list](/lists/cdo-email-list). Need finance sign off too? See the [CFO email list](/lists/cfo-email-list).",
  },
  preview: {
    heading: "How a CIO list row is laid out",
    fileName: "cio_email_list.csv",
    rows: [
      ["DH", "D•••• H•••••", "Chief Information Officer · Healthcare services", "d•••••@••••••.com"],
      ["MC", "M•••• C•••••", "VP of IT · Financial services", "m•••••@••••••.com"],
      ["SW", "S•••• W•••••", "IT Director · Food and beverage", "s•••••@••••••.com"],
      ["RG", "R•••• G•••••", "Head of IT · Retail", "r•••••@••••••.com"],
      ["EJ", "E•••• J•••••", "Director of IT Operations · Logistics", "e•••••@••••••.com"],
    ],
  },
  costPerContact: {
    heading: "What a CIO email list costs per contact",
    lead: "The 10,000 contact package works out to about 2 cents a contact. The 50,000 package costs less per contact.",
    rows: [
      ["10,000 contacts", "$199", "$19.90", "About 2 cents"],
      ["50,000 contacts", "$799", "$15.98", "About 1.6 cents"],
      ["100,000 or more", "Custom quote", "Quoted", "Quoted"],
    ],
    close: "There are no seats and no credits. To weigh this against a plan, see [B2B data subscription or pay per list](/compare/b2b-data-subscriptions).",
  },
  serviceSchema: serviceSchema(
    "CIO email list",
    "CIO and IT leader email lists built fresh to the buyer's brief from public B2B sources. Emails checked with two verification tools and every CIO email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/cio-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/cto-email-list", "Engineering leaders", "CTO and VP of Engineering titles."],
    ["/lists/cfo-email-list", "Finance sign off", "CFO and finance title map."],
    ["/lists/c-level-executives-email-list", "C level executives", "CEO, CFO, COO, CMO, CTO and CIO in one list."],
  ],
});

// ---------------------------------------------------------------------------
// 09 Lawyers and law firms
// ---------------------------------------------------------------------------
rolePages.push({
  key: "law-firms",
  slug: "law-firms-email-list",
  sampleLink: {
    href: "/samples#law-firm-leaders",
    text: "See masked law firm sample rows",
  },
  meta: {
    title: "Lawyers Email List: 10,000 for $199 | Clean Rows",
    description:
      "A lawyers email list built to your brief: partners, attorneys and firm administrators by practice area, firm size and location. 10,000 for $199, paid once.",
    label: "Lawyers email list",
    serviceName: "Lawyers email list",
    audience: "B2B teams selling services and software to law firms",
  },
  hero: {
    title: "Lawyers email list",
    accent: "by practice area and firm size",
    intro:
      "A lawyers email list from Clean Rows gives you the managing partners, partners, attorneys and firm administrators at the law firms you choose, with verified business emails, phone numbers and firm details. We build it to your practice areas and firm sizes and deliver 10,000 contacts as a CSV or Google Sheet in 24 hours.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "lawyers_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["MP", "Managing Partner"],
      ["AT", "Partner, Attorney, Associate"],
      ["FA", "Firm Administrator"],
    ],
    chips: ["Verified emails", "Practice areas"],
  },
  sample: { heading: "Sample rows from a lawyers email list", intro: "Real rows with emails and phone numbers masked. Every lawyers email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every law firm contact list",
    intro: fieldsIntro,
    titleExample: "Managing Partner",
    titleNote: "Every row, checked against your legal title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which law firm roles a lawyers email list can cover",
    intro:
      "Who buys at a law firm depends on what you sell. Partners decide on anything that touches clients or fees, while firm administrators and legal operations staff run software, billing and suppliers. At a small firm the founding attorney often does all of it. Name the roles you want and we match the titles to your brief before research starts.",
    rows: [
      ["Managing Partner, Founding Partner", "Runs the firm and signs off spend", "Always, for anything that changes how the firm runs"],
      ["Partner, Equity Partner", "Owns a practice group and its clients", "You sell to a practice area, such as marketing for personal injury firms"],
      ["Attorney, Associate, Of Counsel", "Does the legal work and often refers suppliers", "You sell research tools, expert services or legal training"],
      ["Solo practitioner, Principal Attorney", "Owns a one person or very small firm", "You sell to small firms where the lawyer is the buyer"],
      ["Firm Administrator, Office Manager", "Runs operations, staff and suppliers", "You sell software, IT, office services or payroll"],
      ["Director of Legal Operations, COO", "Owns systems and process at larger firms", "You sell practice management, billing or document software"],
    ],
    closing:
      "Tell us which rows you want and whether paralegals or in house counsel count. We leave them out by default, since in house legal teams belong to companies rather than law firms. A list of personal injury partners and a list of firm administrators at mid sized firms can come from one order with two title rules.",
  },
  count: {
    heading: "How many lawyer contacts can you get?",
    p1: "We do not sell a fixed file of attorneys, so there is no standard size. Practice area changes the count most: a brief for one narrow specialty in a few locations is far smaller than one for every civil litigation firm in a large region.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "ATTORNEY LISTS",
    heading: "Attorney email list, law firms email list or personal injury lawyers",
    paragraphs: [
      "You can start from the people or from the firms. Tell us which matters more and we build around it: every partner at the firms you name or one decision maker per firm across a whole practice area.",
      "A personal injury lawyers email list is the most common practice area brief, because legal marketing, case funding, medical record and expert witness services all sell to these firms. Family, immigration, estate planning, employment and criminal defense firms work the same way. Pick the areas and we check each firm's own website for them.",
      "Many buyers call the same file an attorney mailing list. Every row carries the firm name, domain, HQ phone and location next to the verified email, so you can run email and phone outreach from one file. Package prices sit on the [B2B lead list pricing page](/pricing). The free sample comes first.",
    ],
  },
  filters: {
    heading: "Law firm filters you set",
    rows: [
      ["Practice area", "Personal injury, family, immigration, estate planning, employment, criminal defense, corporate or any area the firm lists"],
      ["Firm size", "Solo and small firms, mid sized firms or large firms, set by employee band"],
      ["Location", "The locations of the firms or offices you sell to"],
      ["Role", "Managing partners only, all partners or also attorneys and firm administrators"],
      ["Target firms", "Your own list of firm names or domains to build from"],
      ["Exclusions", "Current clients, open deals or any firms to leave out"],
    ],
  },
  built: {
    heading: "How each law firm list is built",
    steps: builtSteps(["Brief", "You send practice areas, firm sizes, locations, the roles you want and any firms to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Lawyers email list pricing",
    lead: "The 10,000 contact package costs $199, which is $19.90 per 1,000. You pay once. You avoid seat fees, subscriptions and credit packs.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the lawyers email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a law firm list",
  },
  prebuilt: {
    heading: "Prebuilt attorney database or a list built to your brief",
    intro: "Law firm contacts are sold as prebuilt attorney databases and as lists researched for one order. Here is how the two differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can be enough when you want every firm in a broad category. When your offer only suits one practice area or firm size, such as intake software for personal injury firms with 10 to 50 staff, a list built to your brief keeps every row relevant. Weighing a data platform instead? Compare the two in [B2B data subscription or pay per list](/compare/b2b-data-subscriptions).",
  },
  useCases: {
    heading: "Who uses a lawyers email list",
    rows: [
      ["Legal marketing and lead generation agencies", "Reach managing partners at firms in the practice areas you serve. See [B2B lead lists for agencies](/for/agencies)."],
      ["Legal software companies", "Pitch practice management, billing, intake and document tools to firm administrators and legal operations leaders. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Expert witness, court reporting and record retrieval firms", "Reach the litigation partners and attorneys who hire outside experts and services."],
      ["Legal recruiters", "Pitch partners who are hiring associates or approach attorneys as candidates. See [B2B lead lists for recruiters](/for/recruitment)."],
    ],
    tipsHeading: "How to get replies from law firm partners",
    tips: [
      "Write to their practice. A personal injury partner and an estate planning partner have very different problems.",
      "Lead with time or cases. Partners bill by the hour or work on contingency, so show what your offer saves or wins.",
      "Keep it formal and short. Lawyers read carefully, so skip slang and make one clear ask.",
      "Copy the firm administrator for software and services. They often run the evaluation for the partners.",
      "Leave out claims you could not back up. Lawyers notice them at once.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a lawyers email list?", "A lawyers email list is a file of attorneys and law firm decision makers with names, titles, verified business emails and firm details. Legal marketing agencies, legal software companies and litigation service firms use it for outreach. Clean Rows builds each list fresh to the practice areas and firm sizes you choose."],
    ["Can I get a personal injury lawyers email list?", "Yes. Choose personal injury as the practice area and we only include firms whose own website lists that work. You can add firm size, location and roles to narrow it further."],
    ["Is an attorney email list different from a law firms email list?", "Only in focus. An attorney list can include several lawyers at each firm, while a law firms list usually holds one or two decision makers per firm. Tell us which you need and we set the brief that way."],
    ["Do you include in house counsel?", "Not by default, because in house lawyers work at companies rather than law firms. If you sell to legal departments, ask for General Counsel and in house legal titles and we build that as a separate brief."],
    ["How much does a lawyers email list cost?", "A lawyers email list of 10,000 contacts costs $199, paid once. For bigger campaigns, 50,000 contacts are $799 and 100,000 or more are quoted for your brief. No seat or subscription fees apply."],
    ["Can I use the list as an attorney mailing list?", "Yes, for email campaigns. Every row has a verified business email plus the firm name, domain, HQ phone and location. Postal addresses are not part of the standard fields."],
    ["How do you check the emails?", "Each business email is checked with two separate verification tools. A person then reviews firm names, practice areas and titles against your brief before delivery."],
    ["Can I get a free sample of a law firm list?", "Yes. Send your practice areas, firm size and locations and we deliver a free sample within 24 hours. No card, no call and no signup."],
    ["Is it legal to send cold emails to lawyers?", "Business outreach to lawyers at their work address is allowed in most places when you follow the email rules. Use honest sender details, include a working opt out and remove anyone who asks; in the UK and EU, GDPR also applies. This is general information, not legal advice."],
    ["Where can I buy a lawyers email list?", "You can buy a lawyers email list from Clean Rows, a list building service, as well as from list sellers and data platforms. Clean Rows builds yours to your practice areas, firm sizes, locations and roles. You can check a free sample built to your brief before you pay."],
    ["What data is included in a lawyers email list?", "Each list has fields for first and last name, exact job title, firm name, domain and verified business email. They also cover company phone, personal and firm LinkedIn URLs where found, firm size, industry and location. A mobile appears on roughly 50 to 60 percent of rows across our lists and each one is marked. Tech stack data is not included."],
    ["How can I check the quality of a lawyer email list before I buy?", "Check a free sample built to your own brief. Open some firm websites to see whether the practice areas, titles and firm sizes match, then ask how the emails were checked. Clean Rows checks every business email with two verification tools and a person reviews the list before delivery."],
  ],
  closing: {
    heading: "Get a lawyers email list sample built to your brief",
    body: "Send the practice areas, firm sizes, locations and roles you want. Your free sample arrives within 24 hours, with no card, no call and no signup.",
    crossLink: "Selling to accounting firms too? See the [accountants email list](/lists/accountants-email-list). Selling to the owners of small firms in any field? See the [small business email list](/lists/business-owners-email-list).",
  },
  preview: {
    "heading": "How a law firm list row is laid out",
    "fileName": "lawyers_email_list.csv",
    "rows": [
      [
        "RK",
        "R•••• K•••••",
        "Managing Partner · Personal injury",
        "r•••••@••••••.com"
      ],
      [
        "SL",
        "S•••• L•••••",
        "Litigation Partner · Litigation",
        "s•••••@••••••.com"
      ],
      [
        "MT",
        "M•••• T•••••",
        "Founding Attorney · Estate planning",
        "m•••••@••••••.com"
      ],
      [
        "PD",
        "P•••• D•••••",
        "Firm Administrator · Family law",
        "p•••••@••••••.com"
      ],
      [
        "NB",
        "N•••• B•••••",
        "Director of Legal Operations · Real estate law",
        "n•••••@••••••.com"
      ]
    ]
  },
  tableSections: [
    {
      "at": "afterTitles",
      "id": "role-firm-size",
      "kicker": "BY FIRM SIZE",
      "heading": "Which roles to ask for by law firm size",
      "intro": "Match the role to the size of the firm, because the person who decides can change as a firm grows. Use this as a starting title map and adjust it to your offer.",
      "columns": [
        "Firm size",
        "Roles to start with"
      ],
      "rows": [
        [
          "Solo and small firms",
          "Solo practitioners, Principal Attorneys and Founding Partners"
        ],
        [
          "Mid sized firms",
          "Managing Partners and Firm Administrators"
        ],
        [
          "Large firms",
          "Partners who lead a practice group and Directors of Legal Operations"
        ]
      ]
    },
    {
      "at": "afterExtra",
      "id": "role-practice-areas",
      "kicker": "BY PRACTICE AREA",
      "heading": "Lawyers email lists by practice area",
      "intro": "Clean Rows builds lawyers email lists by practice area, including personal injury, litigation, estate planning, family law, real estate and bankruptcy. We check each firm’s own website for the areas you name.",
      "subheading": "Legal practice areas you can brief",
      "columns": [
        "Practice area",
        "What these firms handle",
        "What to say in your brief"
      ],
      "rows": [
        [
          "Personal injury",
          "Claims for people hurt by accidents or negligence",
          "Whether you want only firms that act for injured people"
        ],
        [
          "Litigation",
          "Disputes that go to court or settle before trial",
          "The type, such as commercial or employment litigation"
        ],
        [
          "Estate planning",
          "Wills, trusts and plans for passing on assets",
          "Whether probate firms count"
        ],
        [
          "Family law",
          "Divorce, child custody and support matters",
          "Whether divorce work is your focus"
        ],
        [
          "Real estate",
          "Property sales, leases, title and closing work",
          "Whether you want transaction firms, dispute firms or both"
        ],
        [
          "Bankruptcy",
          "Insolvency and debt relief work for people or businesses",
          "Whether the firms should act for debtors, creditors or both"
        ]
      ],
      "close": [
        "One firm can list several areas, so tell us how to treat those firms. You can add firm size, location and roles to any area."
      ]
    }
  ],
  useCasesTable: {
    "intro": "Legal tech companies, legal process outsourcing providers, law firm marketing agencies and legal recruiters can all brief the same kind of list with different roles and filters.",
    "columns": [
      "Buyer type",
      "What you offer law firms",
      "Roles to put in your brief",
      "Filters that matter"
    ],
    "rows": [
      [
        "Legal tech companies",
        "Practice management, billing, intake or document software",
        "Managing partners, firm administrators and legal operations leaders",
        "Firm size and practice area"
      ],
      [
        "Legal process outsourcing providers",
        "Document review, research, drafting or back office support",
        "Managing partners, litigation partners and legal operations leaders",
        "The practice areas whose work you take on, plus firm size"
      ],
      [
        "Law firm marketing and lead generation agencies",
        "Websites, search, ads, intake or lead generation",
        "Managing partners, founding attorneys and marketing leads where a firm has one",
        "Practice area, location and current clients to leave out"
      ],
      [
        "Legal recruiters",
        "Hiring help for firms or career moves for attorneys",
        "Hiring partners and managing partners, plus attorneys if you approach them as candidates",
        "Practice area, firm size and location"
      ],
      [
        "Expert witness, court reporting and record retrieval firms",
        "Outside experts and case services",
        "Litigation partners and attorneys",
        "Practice area and location"
      ]
    ],
    "notes": [
      "Recruiters who approach attorneys as candidates should note that outreach goes to business emails. The lawyers email list holds no personal emails.",
      "See [B2B lead lists for agencies](/for/agencies), [lead lists for SaaS sales teams](/for/saas) or [B2B lead lists for recruiters](/for/recruitment)."
    ]
  },
  serviceSchema: serviceSchema(
    "Lawyers email list",
    "Lawyer and law firm email lists built fresh to the buyer's brief by practice area, firm size and location from public B2B sources. Emails checked with two verification tools and every lawyers email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/law-firms-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/accountants-email-list", "Accounting firms", "CPAs, partners and firm owners."],
    ["/lists/recruiters-email-list", "Recruiters", "Agency, search and in house talent teams."],
    ["/lists/notary-signing-agents-email-list", "Notary signing agents", "Mobile notaries and loan signing agents."],
  ],
});

// ---------------------------------------------------------------------------
// 09b Recruiters (same structure as 09 Lawyers and law firms)
// ---------------------------------------------------------------------------
rolePages.push({
  key: "recruiters",
  slug: "recruiters-email-list",
  meta: {
    title: "Recruiters Email List with Verified Emails | Clean Rows",
    description:
      "A recruiters email list built to your brief: agency recruiters, staffing owners, search partners and talent teams by role and focus. 10,000 for $199.",
    label: "Recruiters email list",
    serviceName: "Recruiters email list",
    audience: "HR tech, job board, staffing service and freelance platform companies selling to recruiters",
  },
  hero: {
    title: "Recruiters email list",
    accent: "agency, search and in house talent teams",
    intro:
      "A recruiters email list from Clean Rows gives you agency recruiters, recruitment consultants, staffing firm owners, executive search partners and in house talent acquisition leaders at the companies you choose, with verified business emails and company details, plus LinkedIn URLs where found. We build it to the roles, seniority, staffing focus and company sizes you set and deliver the file as a CSV or Google Sheet, with 10,000 contacts for $199 in 24 hours.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "recruiters_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["RC", "Recruitment Consultant"],
      ["SD", "Staffing Firm Director"],
      ["TA", "Head of Talent Acquisition"],
    ],
    chips: ["Verified emails", "Staffing focus"],
  },
  sample: { heading: "Sample rows from a recruiters email list", intro: "Real rows with emails and phone numbers masked. Every recruiters email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every recruiter contact list",
    intro: fieldsIntro,
    titleExample: "Senior Recruitment Consultant",
    titleNote: "Every row, checked against your recruiter title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which recruiter roles a recruiters email list can cover",
    intro:
      "Who buys depends on where the recruiter works and what you sell. Agency owners sign off tools and services for the whole firm, while consultants and in house recruiters pick the tools they use every day. Name the roles you want and we match the titles to your brief before research starts.",
    rows: [
      ["Recruiter, Recruitment Consultant, Senior Consultant", "Fills roles for clients at an agency", "You sell sourcing tools, job ads or candidate search tools"],
      ["Staffing Firm Owner, Managing Director, Branch Director", "Runs the agency and signs off spend", "You sell an ATS, payroll, back office services or contractor funding"],
      ["Executive Search Partner, Principal", "Leads senior searches for clients", "You sell research, assessment or background check services"],
      ["Head of Talent, Talent Acquisition Manager", "Runs hiring inside a company", "You sell job boards, assessments or HR tech to employers"],
      ["Technical Recruiter, Talent Sourcer", "Hires engineers and specialists in house or at an agency", "You sell sourcing, coding test or developer job board tools"],
      ["Recruitment Operations Manager, RPO Lead", "Owns recruiting systems and process", "You sell ATS, CRM or automation for recruiting teams"],
    ],
    closing:
      "Tell us which rows you want and whether you need agency recruiters, in house talent teams or both. HR generalists and HR directors are left out unless you ask, since they own the wider people function. An agency owner list and an in house talent list can come from one order with two title rules.",
  },
  count: {
    heading: "How many recruiter contacts can you get?",
    p1: "We do not sell a fixed file of recruiters, so there is no standard size. Role and staffing focus change the count most: executive search partners in one niche return far fewer rows than all agency recruiters at staffing firms of every size.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "RECRUITER LISTS",
    heading: "A recruiters email list for agencies, search firms and in house teams",
    paragraphs: [
      "Recruiters work in three kinds of team and each needs its own brief. Agency recruiters and staffing firm owners fill roles for clients. Executive search partners run senior searches. In house talent acquisition managers, heads of talent and technical recruiters hire for their own company. Tell us which group you sell to and we build the title map around it.",
      "Companies that sell ATS and sourcing tools, job boards, background checks, payroll and EOR services use the list to reach the recruiters who run hiring day to day. Freelance and contractor platforms use it for partnership outreach to staffing and search firms.",
      "Selling to the HR leader who owns the people budget? See the [HR director email list](/lists/hr-director-email-list). Run a staffing agency? Read [how to find leads for a staffing agency](/blog/how-to-find-leads-for-staffing-agency). Prices sit in the [package cards](#packages) below, with more detail on [pricing](/pricing). The free sample comes first.",
    ],
  },
  filters: {
    heading: "Recruiter filters you set",
    rows: [
      ["Role", "Agency recruiters, staffing firm owners and directors, executive search partners or in house talent acquisition"],
      ["Seniority", "Recruiters and consultants, team leads and managers or owners, directors and heads of talent"],
      ["Staffing or industry focus", "The sectors a staffing firm recruits for (such as IT, healthcare or light industrial) or the industry of an in house team"],
      ["Company size", "Employee bands, for example 1 to 10, 11 to 50 or 51 to 200"],
      ["Location", "The locations of the recruiters or firms you sell to"],
      ["Exclusions", "Current customers, open deals or any firms to leave out"],
    ],
  },
  built: {
    heading: "How each recruiters list is built",
    steps: builtSteps(["Brief", "You send the roles, seniority, staffing or industry focus, company sizes, locations and any firms to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Recruiters email list pricing",
    lead: "The 10,000 contact package costs $199, which is $19.90 per 1,000. You pay once. You avoid seat fees, subscriptions and credit packs.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the recruiters email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a recruiter list",
  },
  prebuilt: {
    heading: "Prebuilt recruiter database or a list built to your brief",
    intro: "Recruiter contacts are sold as prebuilt databases and as lists researched for one order. Here is how the two differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can be enough when you want every recruiter in a broad category. When your offer only suits one kind of team, such as payroll for contract staffing firms with 10 to 50 staff, a list built to your brief keeps every row relevant. Weighing a data platform instead? Compare the two in [B2B data subscription or pay per list](/compare/b2b-data-subscriptions).",
  },
  useCases: {
    heading: "Who uses a recruiters email list",
    rows: [
      ["ATS and sourcing tool companies", "Reach staffing firm owners and recruitment operations managers. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Job boards", "Reach agency recruiters and talent acquisition managers who post roles."],
      ["Background check, payroll and EOR providers", "Reach staffing firm owners and heads of talent who buy these services."],
      ["Freelance and contractor platforms", "Reach staffing and search firms for partnership outreach."],
    ],
    tipsHeading: "How to get replies from recruiters",
    tips: [
      "Talk about placements and time to hire. Recruiters judge tools by what they do for open roles.",
      "Write to agency and in house recruiters differently. Agencies sell to clients, while in house teams hire for one employer.",
      "Keep it short and make one clear ask.",
      "Show the product in one image or a short clip instead of a long description.",
      "One follow up is a safe start; test more with your recruiters audience.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["Can I target agency recruiters only?", "Yes. Ask for agency recruiters and we only include people at staffing firms, recruitment agencies and search firms. In house talent teams are left out unless you add them. You can narrow further by role, seniority and staffing focus."],
    ["Do you include in house talent teams?", "Yes, when you ask for them. We add talent acquisition managers, heads of talent and technical recruiters who hire for their own company. You can order them alone or with agency recruiters, using two title rules in one order."],
    ["How fresh is the data?", "Rows are gathered for your order, not copied from a database. Every business email passes two verification tools and a person reviews the recruiters email list before delivery. Recruiters change jobs, so plan to use the list soon after it arrives."],
    ["Is a recruiters email list GDPR friendly?", "We build lists from public B2B sources only, with work contact details and no personal emails. We honor removal requests. Under GDPR, B2B outreach usually relies on legitimate interest, so include a clear opt out and remove anyone who asks. This is general information, not legal advice."],
    ["Can I get mobile numbers for recruiters?", "Yes, when public sources show one. Mobiles appear on roughly 50 to 60 percent of rows across our lists and each one is marked. Every row also has the company HQ phone as a second route."],
    ["How much does a recruiters email list cost?", "A recruiters email list of 10,000 contacts costs $199, paid once. For bigger campaigns, 50,000 contacts are $799 and 100,000 or more are quoted for your brief. No seat or subscription fees apply."],
  ],
  closing: {
    heading: "Get a recruiters email list sample built to your brief",
    body: "Send the roles, staffing or industry focus, company sizes and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.",
    crossLink: "Selling to HR leaders too? See the [HR director email list](/lists/hr-director-email-list). Selling to the owners of small firms in any field? See the [small business email list](/lists/business-owners-email-list).",
  },
  preview: {
    heading: "How a recruiters list row is laid out",
    fileName: "recruiters_email_list.csv",
    rows: [
      ["JM", "J•••• M•••••", "Senior Recruitment Consultant · IT staffing", "j•••••@••••••.com"],
      ["AR", "A•••• R•••••", "Staffing Director · Light industrial staffing", "a•••••@••••••.com"],
      ["DW", "D•••• W•••••", "Executive Search Partner · Executive search", "d•••••@••••••.com"],
      ["SP", "S•••• P•••••", "Head of Talent Acquisition · In house talent team", "s•••••@••••••.com"],
      ["KT", "K•••• T•••••", "Technical Recruiter · Engineering staffing", "k•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterTitles",
      id: "role-team-type",
      kicker: "BY TEAM TYPE",
      heading: "Which roles to ask for by recruiting team type",
      intro: "Match the role to the kind of recruiting team, because the person who buys changes with it. Use this as a starting title map and adjust it to your offer.",
      columns: ["Team type", "Roles to start with"],
      rows: [
        ["Small agencies", "Owners, Managing Directors and Senior Recruitment Consultants"],
        ["Larger staffing firms", "Branch Directors, Recruitment Operations Managers and Team Leads"],
        ["Executive search firms", "Partners and Principals"],
        ["In house talent teams", "Heads of Talent, Talent Acquisition Managers and Technical Recruiters"],
      ],
    },
    {
      at: "afterExtra",
      id: "role-staffing-focus",
      kicker: "BY STAFFING FOCUS",
      heading: "Recruiter email lists by staffing focus",
      intro: "Clean Rows builds recruiter email lists by staffing focus, including IT, healthcare, finance and accounting, light industrial, executive search and contract staffing. We check each firm’s own website for the focus you name.",
      subheading: "Staffing focus areas you can brief",
      columns: ["Staffing focus", "What these firms place", "What to say in your brief"],
      rows: [
        ["IT and technical", "Developers, engineers and IT specialists", "Whether contract or permanent placement matters"],
        ["Healthcare", "Nurses, allied health and care staff", "Whether travel and locum staffing firms count"],
        ["Finance and accounting", "Accountants, analysts and finance leaders", "Interim roles, permanent roles or both"],
        ["Light industrial", "Warehouse, logistics and production workers", "High volume temp staffing or skilled trades"],
        ["Executive search", "Senior leaders and board members", "Retained search only or contingency firms too"],
        ["Contract and temp staffing", "Short term and project workers in any field", "The sectors you want covered"],
      ],
      close: ["One firm can recruit in several areas, so tell us how to treat those firms. You can add company size, location and roles to any focus."],
    },
  ],
  useCasesTable: {
    intro: "HR tech companies, job boards, background check and payroll providers and freelance platforms can all brief the same kind of list with different roles and filters.",
    columns: ["Buyer type", "What you offer recruiters", "Roles to put in your brief", "Filters that matter"],
    rows: [
      ["ATS and sourcing tool companies", "Applicant tracking, sourcing, CRM or interview software", "Staffing firm owners, recruitment operations managers and heads of talent", "Role, company size and agency or in house"],
      ["Job boards", "Job ads, featured listings or candidate search access", "Agency recruiters, talent acquisition managers and technical recruiters", "Staffing or industry focus and location"],
      ["Background check and assessment providers", "Screening, reference checks or skills tests", "Talent acquisition managers, executive search partners and agency owners", "Company size and industry focus"],
      ["Payroll and EOR providers", "Contractor payroll, employer of record or back office services", "Staffing firm owners and directors", "Staffing focus, company size and location"],
      ["Freelance and contractor platforms", "Partnerships for contractor supply or referrals", "Staffing firm owners, directors and executive search partners", "Staffing focus and location"],
    ],
    notes: [
      "Every row is a recruiter at their work address. The list holds no personal emails and no candidate profiles.",
      "See [lead lists for SaaS sales teams](/for/saas) or [B2B lead lists for agencies](/for/agencies). Recruiting yourself? See [B2B lead lists for recruiters](/for/recruitment).",
    ],
  },
  serviceSchema: serviceSchema(
    "Recruiters email list",
    "Recruiter, staffing firm, executive search and talent acquisition email lists built fresh to the buyer's brief by role, seniority, staffing focus, company size and location from public B2B sources. Emails checked with two verification tools and every recruiters email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/recruiters-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/hr-director-email-list", "HR directors", "HR Directors and CHROs, for HR tech, benefits and hiring services."],
    ["/lists/nurses-email-list", "Nurses", "Nurse managers and nurse practitioners."],
    ["/lists/pharmaceutical-sales-reps-email-list", "Pharmaceutical sales reps", "Pharma and biotech sales teams."],
  ],
});

// ---------------------------------------------------------------------------
// 09c Notary signing agents (recruiters template)
// ---------------------------------------------------------------------------
rolePages.push({
  key: "notary-signing-agents",
  slug: "notary-signing-agents-email-list",
  sampleLink: {
    href: "/samples#notaries-signing-agents",
    text: "See masked notary sample rows",
  },
  meta: {
    title: "Notary Signing Agents Email List to Your Brief | Clean Rows",
    description:
      "A notary signing agents email list built to your brief: mobile notaries, loan signing agents and notary business owners by focus and area. 10,000 for $199.",
    label: "Notary signing agents email list",
    serviceName: "Notary signing agents email list",
    audience: "Title companies, signing services, lenders and notary training and software sellers",
  },
  hero: {
    title: "Notary signing agents email list",
    accent: "mobile notaries and loan signing agents",
    intro:
      "A notary signing agents email list from Clean Rows gives you mobile notaries, loan signing agents and the owners of notary and apostille businesses, with verified business emails and business details, plus LinkedIn URLs where found. We build it to the roles, signing focus, business size and locations you set and deliver the file as a CSV or Google Sheet, with 10,000 contacts for $199 in 24 hours.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "notary_signing_agents_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["LS", "Loan Signing Agent"],
      ["MN", "Mobile Notary"],
      ["NO", "Notary Business Owner"],
    ],
    chips: ["Verified emails", "Signing focus"],
  },
  sample: { heading: "Sample rows from a notary signing agents email list", intro: "Real rows with emails and phone numbers masked. Every notary signing agents email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every notary contact list",
    intro: fieldsIntro,
    titleExample: "Certified Loan Signing Agent",
    titleNote: "Every row, checked against your notary title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which notary roles a notary signing agents email list can cover",
    intro:
      "Most notaries work alone or run a small business, so the person you email is usually the person who decides. What changes is the work they do: loan signings, general mobile work or apostille and document services. You pick the roles; we match the titles to your brief before any research.",
    rows: [
      ["Loan Signing Agent, Certified Signing Agent", "Handles mortgage and refinance signings for title and escrow", "You sell signing assignments, training or signing software"],
      ["Mobile Notary, Traveling Notary", "Meets clients on site for general notary work", "You sell scheduling, payment or marketing tools"],
      ["Notary Business Owner, Founder", "Runs a notary business with one or more notaries", "You sell insurance, software or business services"],
      ["Apostille Agent, Document Services Owner", "Handles apostilles and document authentication", "You sell courier, translation or document services"],
      ["Remote Online Notary", "Notarizes documents online", "You sell online notarization platforms or training"],
      ["Signing Service Coordinator", "Assigns signings to notaries for a signing service", "You recruit notaries or partner with signing services"],
    ],
    closing:
      "Tell us which rows you want and whether general notaries without signing work count. Many notaries hold more than one of these titles, so we match on the title and the services each business lists. A loan signing agent list and an apostille business list can come from one order with two title rules.",
  },
  count: {
    heading: "How many notary contacts can you get?",
    p1: "We do not sell a fixed file of notaries, so there is no standard size. Signing focus and location change the count most: loan signing agents in a few nearby areas return far fewer rows than all mobile notaries across a large region.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "NOTARY LISTS",
    heading: "A notary signing agents email list for title companies, signing services and lenders",
    paragraphs: [
      "Title and escrow companies use the list to grow their pool of signing agents in the areas where they close loans. Signing services use it to recruit notaries and to reach notary business owners who take overflow work. Lenders use it to find agents for their own closings.",
      "Notary training providers, insurance sellers and software companies use the same list to reach notaries who run their own business. Each row carries the business name, domain and location next to the verified email, so you can sort by area before you send.",
      "Selling to law firms that use notaries? See the [lawyers email list](/lists/law-firms-email-list). Selling to the agents at the other side of the closing? See the [real estate agents email list](/lists/real-estate-agents-email-list). Compare sizes in the [packages section](#packages) or on our [pricing page](/pricing).",
    ],
  },
  filters: {
    heading: "Notary filters you set",
    rows: [
      ["Role", "Loan signing agents, mobile notaries, notary business owners, apostille agents or remote online notaries"],
      ["Signing focus", "Loan and refinance signings, general mobile work or apostille and document services"],
      ["Business size", "Solo notaries or notary businesses with staff, set by employee band"],
      ["Location", "The areas the notaries live in or serve"],
      ["Target businesses", "Your own list of business names or domains to build from"],
      ["Exclusions", "Notaries already on your roster or any businesses to leave out"],
    ],
  },
  built: {
    heading: "How each notary list is built",
    steps: builtSteps(["Brief", "You send the roles, signing focus, business sizes, locations and any notaries to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Notary signing agents email list pricing",
    lead: "The 10,000 contact package costs $199, which is $19.90 per 1,000. You pay once. Nothing is billed per seat, per month or per credit.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the notary signing agents email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a notary list",
  },
  prebuilt: {
    heading: "Prebuilt notary database or a list built to your brief",
    intro: "Notary contacts are sold as prebuilt databases and as lists researched for one order. Here is how the two differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can be enough when you want every notary in a broad area. When your offer only suits loan signing agents in the places you close loans, a list built to your brief keeps every row relevant. Weighing a data platform instead? Compare the two in [B2B data subscription or pay per list](/compare/b2b-data-subscriptions).",
  },
  useCases: {
    heading: "Who uses a notary signing agents email list",
    rows: [
      ["Title and escrow companies", "Add signing agents in the areas where you close loans."],
      ["Signing services", "Recruit notaries and reach notary business owners for overflow work."],
      ["Lenders", "Find signing agents for your own closings."],
      ["Notary training, insurance and software sellers", "Reach notaries who run their own business. See [lead lists for SaaS sales teams](/for/saas)."],
    ],
    tipsHeading: "How to get replies from notaries",
    tips: [
      "Name the area and the type of signing in the first line.",
      "State the fee or the offer plainly. Notaries compare offers quickly.",
      "Keep it short and make one clear ask, such as joining your signer list.",
      "Send from a real person with a phone number they can call back.",
      "One follow up is a safe start; test more with your notary signing agents audience.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a notary signing agents email list?", "A notary signing agents email list is a file of mobile notaries, loan signing agents and notary business owners with names, titles, verified business emails and business details. Title companies, signing services and notary software sellers use it for outreach. Clean Rows builds each notary signing agents email list fresh to the roles and areas you choose."],
    ["Can I target loan signing agents only?", "Yes. Ask for loan signing agents and we only include notaries whose title or business lists loan or mortgage signings. General notaries are left out unless you add them."],
    ["Can I choose the areas the notaries serve?", "Yes. Set the locations you need and we match each notary by where they live or the area their business lists. You can add business size and role to narrow it further."],
    ["Do you include phone numbers?", "Yes, when public sources show one. Mobiles appear on roughly 50 to 60 percent of rows across our lists and each one is marked. Every row also has the business phone where one is listed."],
    ["How fresh is the data?", "We research the notary signing agents email list after you order instead of exporting an old file. Every business email passes two verification tools and a person reviews the notary signing agents email list before delivery."],
    ["How much does a notary signing agents email list cost?", "A notary signing agents email list of 10,000 contacts costs $199, paid once. For bigger campaigns, 50,000 contacts are $799 and 100,000 or more are quoted for your brief. No seat or subscription fees apply."],
  ],
  closing: {
    heading: "Get a notary signing agents email list sample built to your brief",
    body: "Send the roles, signing focus and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.",
    crossLink: "Selling to law firms too? See the [lawyers email list](/lists/law-firms-email-list). Selling to agents and brokers? See the [real estate agents email list](/lists/real-estate-agents-email-list).",
  },
  preview: {
    heading: "How a notary list row is laid out",
    fileName: "notary_signing_agents_email_list.csv",
    rows: [
      ["DL", "D•••• L•••••", "Loan Signing Agent · Refinance signings", "d•••••@••••••.com"],
      ["MR", "M•••• R•••••", "Mobile Notary · General notary work", "m•••••@••••••.com"],
      ["KB", "K•••• B•••••", "Notary Business Owner · Signing services", "k•••••@••••••.com"],
      ["TS", "T•••• S•••••", "Apostille Agent · Document authentication", "t•••••@••••••.com"],
      ["JA", "J•••• A•••••", "Remote Online Notary · Online notarization", "j•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterTitles",
      id: "role-notary-type",
      kicker: "BY NOTARY TYPE",
      heading: "Which roles to ask for by what you sell",
      intro: "Match the role to your offer, because notaries who do different work buy different things. Use this as a starting title map and adjust it to your brief.",
      columns: ["What you sell", "Roles to start with"],
      rows: [
        ["Signing assignments", "Loan Signing Agents and Certified Signing Agents"],
        ["Training and certification", "Mobile Notaries and new Loan Signing Agents"],
        ["Software and insurance", "Notary Business Owners and Mobile Notaries"],
        ["Document and courier services", "Apostille Agents and Document Services Owners"],
      ],
    },
    {
      at: "afterExtra",
      id: "role-signing-focus",
      kicker: "BY SIGNING FOCUS",
      heading: "Notary email lists by signing focus",
      intro: "Clean Rows builds notary email lists by signing focus, including loan signings, general mobile work, apostilles and remote online notarization. We check each business's own website for the services you name.",
      subheading: "Signing focus areas you can brief",
      columns: ["Signing focus", "What these notaries do", "What to say in your brief"],
      rows: [
        ["Loan signings", "Mortgage, refinance and home equity signings", "Whether certified signing agents only"],
        ["General mobile work", "Affidavits, powers of attorney and other documents on site", "Whether solo notaries count"],
        ["Apostille services", "Apostilles and document authentication", "Whether courier or translation work matters"],
        ["Remote online notarization", "Notarizing documents online", "Whether they must also offer in person work"],
      ],
      close: ["One notary can offer several of these, so tell us how to treat them. You can add business size, location and role to any focus."],
    },
  ],
  useCasesTable: {
    intro: "Title companies, signing services, lenders and notary training and software sellers can all brief the same kind of list with different roles and filters.",
    columns: ["Buyer type", "What you offer notaries", "Roles to put in your brief", "Filters that matter"],
    rows: [
      ["Title and escrow companies", "Signing assignments in your closing areas", "Loan Signing Agents and Certified Signing Agents", "Location and signing focus"],
      ["Signing services", "Overflow work and a place on your roster", "Loan Signing Agents and Notary Business Owners", "Location and business size"],
      ["Lenders", "Closings for your own loans", "Loan Signing Agents", "Location"],
      ["Notary training and software sellers", "Courses, scheduling or journal software", "Mobile Notaries and Notary Business Owners", "Signing focus and business size"],
    ],
    notes: [
      "Every row is a notary at their business address. The notary signing agents email list holds no personal emails.",
      "See [lead lists for SaaS sales teams](/for/saas) or [B2B lead lists for agencies](/for/agencies).",
    ],
  },
  serviceSchema: serviceSchema(
    "Notary signing agents email list",
    "Notary signing agent, mobile notary and notary business email lists built fresh to the buyer's brief by role, signing focus, business size and location from public B2B sources. Emails checked with two verification tools and every notary signing agents email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/notary-signing-agents-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/law-firms-email-list", "Law firms", "Partners, attorneys and firm administrators."],
    ["/lists/real-estate-agents-email-list", "Real estate agents", "Agents, brokers and brokerage owners."],
    ["/lists/banking-email-list", "Banks and lenders", "Bank and credit union decision makers."],
  ],
});

// ---------------------------------------------------------------------------
// 09d Real estate agents (recruiters template)
// ---------------------------------------------------------------------------
rolePages.push({
  key: "real-estate-agents",
  slug: "real-estate-agents-email-list",
  meta: {
    title: "Real Estate Agents Email List: 10,000 for $199 | Clean Rows",
    description:
      "A real estate agents email list built to your brief: agents, brokers, team leads and brokerage owners by market, focus and brokerage size. 10,000 for $199.",
    label: "Real estate agents email list",
    serviceName: "Real estate agents email list",
    audience: "Proptech, mortgage, title, insurance and marketing companies selling to real estate agents",
  },
  hero: {
    title: "Real estate agents email list",
    accent: "agents, brokers and brokerage owners",
    intro:
      "A real estate agents email list from Clean Rows gives you agents, brokers, team leads and brokerage owners at the brokerages you choose, with verified business emails and brokerage details, plus LinkedIn URLs where found. We build it to the roles, residential or commercial focus, brokerage size and locations you set and deliver the file as a CSV or Google Sheet, with 10,000 contacts for $199 in 24 hours.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "real_estate_agents_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["RA", "Real Estate Agent"],
      ["BR", "Managing Broker"],
      ["TL", "Team Lead"],
    ],
    chips: ["Verified emails", "Brokerage details"],
  },
  sample: { heading: "Sample rows from a real estate agents email list", intro: "Real rows with emails and phone numbers masked. Every real estate agents email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every real estate agent contact list",
    intro: fieldsIntro,
    titleExample: "Managing Broker",
    titleNote: "Every row, checked against your real estate title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which real estate roles a real estate agents email list can cover",
    intro:
      "Who buys depends on what you sell. Agents pick their own tools and services, team leads buy for a small group and brokers and brokerage owners sign off anything the whole office uses. You pick the roles; we match the titles to your brief before any research.",
    rows: [
      ["Real Estate Agent, Realtor, Sales Associate", "Lists and sells homes for clients", "You sell lead generation, marketing or transaction tools"],
      ["Team Lead, Team Owner", "Runs a team of agents inside a brokerage", "You sell CRM, coaching or tools bought for a team"],
      ["Managing Broker, Principal Broker", "Supervises agents and runs the office", "You sell compliance, training or office software"],
      ["Brokerage Owner, Founder", "Owns the brokerage and signs off spend", "You sell recruiting, franchise or back office services"],
      ["Commercial Real Estate Broker", "Leases and sells commercial property", "You sell commercial data, marketing or financing services"],
      ["Property Manager, Leasing Agent", "Manages rentals for owners", "You sell property management or tenant screening tools"],
    ],
    closing:
      "Tell us which rows you want and whether new agents or property managers count. A brokerage owner list and an agent list can come from one order with two title rules.",
  },
  count: {
    heading: "How many real estate agent contacts can you get?",
    p1: "We do not sell a fixed file of agents, so there is no standard size. Role and market change the count most: brokerage owners in a few cities return far fewer rows than every agent across a large region.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "REAL ESTATE LISTS",
    heading: "A real estate agents email list for proptech, mortgage and title companies",
    paragraphs: [
      "Proptech and CRM companies use the list to reach agents who pick their own tools and the brokers who buy for a whole office. Mortgage lenders and title companies use it to build referral relationships with agents in the markets they serve.",
      "Insurance, home warranty and moving companies use the same list for partnership outreach. Marketing agencies use it to find agents and teams that want more listings. Each row carries the brokerage name, domain and location next to the verified email.",
      "Selling to the notaries at the closing table? See the [notary signing agents email list](/lists/notary-signing-agents-email-list). Selling insurance products alongside agents? See the [insurance agents email list](/lists/insurance-agents-email-list). Prices sit in the [package cards](#packages) below, with more detail on [pricing](/pricing).",
    ],
  },
  filters: {
    heading: "Real estate filters you set",
    rows: [
      ["Role", "Agents, team leads, managing brokers, brokerage owners or property managers"],
      ["Focus", "Residential sales, commercial property, rentals or new construction"],
      ["Brokerage size", "Small independent brokerages or larger offices, set by employee band"],
      ["Location", "The markets the agents and brokerages serve"],
      ["Target brokerages", "Your own list of brokerage names or domains to build from"],
      ["Exclusions", "Current customers, open deals or any brokerages to leave out"],
    ],
  },
  built: {
    heading: "How each real estate agents list is built",
    steps: builtSteps(["Brief", "You send the roles, focus, brokerage sizes, markets and any brokerages to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Real estate agents email list pricing",
    lead: "The 10,000 contact package costs $199, which is $19.90 per 1,000. You pay once. You avoid seat fees, subscriptions and credit packs.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the real estate agents email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a real estate list",
  },
  prebuilt: {
    heading: "Prebuilt realtor database or a list built to your brief",
    intro: "Real estate agent contacts are sold as prebuilt databases and as lists researched for one order. Here is how the two differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can be enough when you want every agent in a broad region. When your offer only suits brokerage owners or commercial brokers in certain markets, a list built to your brief keeps every row relevant. Weighing a data platform instead? Compare the two in [B2B data subscription or pay per list](/compare/b2b-data-subscriptions).",
  },
  useCases: {
    heading: "Who uses a real estate agents email list",
    rows: [
      ["Proptech and CRM companies", "Reach agents and the brokers who buy for an office. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Mortgage lenders and title companies", "Build referral relationships with agents in your markets."],
      ["Insurance and home warranty companies", "Set up partnerships with agents who advise buyers."],
      ["Marketing agencies", "Find agents and teams that want more listings. See [B2B lead lists for agencies](/for/agencies)."],
    ],
    tipsHeading: "How to get replies from real estate agents",
    tips: [
      "Name the market and the kind of deals they do in the first line.",
      "Lead with listings, closings or time saved.",
      "Write to brokers about the office and to agents about their own business.",
      "Keep it short and make one clear ask.",
      "One follow up is a safe start; test more with your real estate agents audience.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a real estate agents email list?", "A real estate agents email list is a file of agents, brokers, team leads and brokerage owners with names, titles, verified business emails and brokerage details. Proptech, mortgage and title companies use it for outreach. Clean Rows builds each list fresh to the roles and markets you choose."],
    ["Can I target brokers and brokerage owners only?", "Yes. Ask for managing brokers and brokerage owners and we leave individual agents out. You can narrow further by brokerage size and market."],
    ["Can I get commercial real estate brokers?", "Yes. Choose commercial as the focus and we only include brokers whose title or brokerage lists commercial property. Residential agents are left out unless you add them."],
    ["Do you include mobile numbers?", "Yes, when public sources show one. Mobiles appear on roughly 50 to 60 percent of rows across our lists and each one is marked. Every row also has the brokerage phone where one is listed."],
    ["How fresh is the data?", "Rows are gathered for your order, not copied from a database. Every business email passes two verification tools and a person reviews the real estate agents email list before delivery. Agents move between brokerages, so plan to use the list soon after it arrives."],
    ["How much does a real estate agents email list cost?", "A real estate agents email list of 10,000 contacts costs $199, paid once. For bigger campaigns, 50,000 contacts are $799 and 100,000 or more are quoted for your brief. No seat or subscription fees apply."],
  ],
  closing: {
    heading: "Get a real estate agents email list sample built to your brief",
    body: "Send the roles, focus, brokerage sizes and markets you want. Your free sample arrives within 24 hours, with no card, no call and no signup.",
    crossLink: "Selling to the notaries who handle closings? See the [notary signing agents email list](/lists/notary-signing-agents-email-list). Selling insurance products? See the [insurance agents email list](/lists/insurance-agents-email-list).",
  },
  preview: {
    heading: "How a real estate list row is laid out",
    fileName: "real_estate_agents_email_list.csv",
    rows: [
      ["AH", "A•••• H•••••", "Real Estate Agent · Residential sales", "a•••••@••••••.com"],
      ["CM", "C•••• M•••••", "Managing Broker · Residential brokerage", "c•••••@••••••.com"],
      ["RP", "R•••• P•••••", "Team Lead · Luxury homes", "r•••••@••••••.com"],
      ["SN", "S•••• N•••••", "Commercial Broker · Office and retail leasing", "s•••••@••••••.com"],
      ["EV", "E•••• V•••••", "Brokerage Owner · New construction sales", "e•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterTitles",
      id: "role-brokerage-size",
      kicker: "BY BROKERAGE SIZE",
      heading: "Which roles to ask for by brokerage size",
      intro: "Match the role to the size of the brokerage, because the person who buys changes as a brokerage grows. For the real estate agents email list, use this as a starting title map and adjust it to your offer.",
      columns: ["Brokerage size", "Roles to start with"],
      rows: [
        ["Solo agents and small teams", "Agents, Team Leads and Team Owners"],
        ["Independent brokerages", "Brokerage Owners and Managing Brokers"],
        ["Larger brokerages", "Managing Brokers and office operations leaders"],
      ],
    },
    {
      at: "afterExtra",
      id: "role-real-estate-focus",
      kicker: "BY FOCUS",
      heading: "Real estate agent email lists by focus",
      intro: "Clean Rows builds real estate agent email lists by focus, including residential sales, luxury homes, commercial property, rentals and new construction. We check each brokerage's own website for the focus you name.",
      subheading: "Real estate focus areas you can brief",
      columns: ["Focus", "What these agents handle", "What to say in your brief"],
      rows: [
        ["Residential sales", "Homes bought and sold by families", "Whether buyer agents, listing agents or both"],
        ["Luxury homes", "High value homes", "The price band you mean"],
        ["Commercial property", "Office, retail and industrial space", "Leasing, sales or both"],
        ["Rentals and property management", "Rental homes and apartments", "Whether property managers count"],
        ["New construction", "New homes sold for builders", "Whether builder sales staff count"],
      ],
      close: ["One brokerage can cover several of these, so tell us how to treat those offices. You can add brokerage size, location and roles to any focus."],
    },
  ],
  useCasesTable: {
    intro: "Proptech companies, lenders, title companies, insurers and marketing agencies can all brief the same kind of list with different roles and filters.",
    columns: ["Buyer type", "What you offer agents", "Roles to put in your brief", "Filters that matter"],
    rows: [
      ["Proptech and CRM companies", "CRM, showing, transaction or marketing software", "Agents, Team Leads and Managing Brokers", "Brokerage size and focus"],
      ["Mortgage lenders", "Referral partnerships for buyers", "Agents and Team Leads", "Market and focus"],
      ["Title and escrow companies", "Closing services", "Agents, Managing Brokers and Brokerage Owners", "Market"],
      ["Insurance and home warranty companies", "Partnerships for buyer referrals", "Agents and Team Leads", "Market and focus"],
      ["Marketing agencies", "Listing marketing, ads or websites", "Team Leads and Brokerage Owners", "Market and brokerage size"],
    ],
    notes: [
      "Every row is an agent or broker at their work address. The real estate agents email list holds no personal emails.",
      "See [lead lists for SaaS sales teams](/for/saas), [B2B lead lists for agencies](/for/agencies) or the [architects email list](/lists/architects-email-list).",
    ],
  },
  serviceSchema: serviceSchema(
    "Real estate agents email list",
    "Real estate agent, broker and brokerage owner email lists built fresh to the buyer's brief by role, focus, brokerage size and location from public B2B sources. Emails checked with two verification tools and every real estate agents email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/real-estate-agents-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/notary-signing-agents-email-list", "Notary signing agents", "Mobile notaries and loan signing agents."],
    ["/lists/insurance-agents-email-list", "Insurance agents", "Independent agents, producers and agency owners."],
    ["/lists/mortgage-brokers-email-list", "Mortgage brokers", "Brokers, loan officers and brokerage owners."],
  ],
});

// ---------------------------------------------------------------------------
// 09e Insurance agents (recruiters template)
// ---------------------------------------------------------------------------
rolePages.push({
  key: "insurance-agents",
  slug: "insurance-agents-email-list",
  meta: {
    title: "Insurance Agents Email List: 10,000 for $199 | Clean Rows",
    description:
      "An insurance agents email list built to your brief: independent agents, agency owners and producers by line of business and agency size. 10,000 for $199.",
    label: "Insurance agents email list",
    serviceName: "Insurance agents email list",
    audience: "Carriers, wholesalers, insurtech and marketing companies selling to insurance agents",
  },
  hero: {
    title: "Insurance agents email list",
    accent: "independent agents, producers and agency owners",
    intro:
      "An insurance agents email list from Clean Rows gives you independent agents, agency owners, principals and producers at the agencies you choose, with verified business emails and agency details, plus LinkedIn URLs where found. We build it to the roles, lines of business, agency size and locations you set and deliver 10,000 contacts for $199 as a CSV or Google Sheet in 24 hours.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "insurance_agents_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["IA", "Independent Insurance Agent"],
      ["AO", "Agency Owner"],
      ["PR", "Commercial Lines Producer"],
    ],
    chips: ["Verified emails", "Lines of business"],
  },
  sample: { heading: "Sample rows from an insurance agents email list", intro: "Real rows with emails and phone numbers masked. Every insurance agents email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every insurance agent contact list",
    intro: fieldsIntro,
    titleExample: "Commercial Lines Producer",
    titleNote: "Every row, checked against your insurance title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which insurance roles an insurance agents email list can cover",
    intro:
      "Who buys depends on the size of the agency and what you sell. At a small agency the owner decides everything, while larger agencies have producers who sell and managers who run systems and carrier relationships. For the insurance agents email list, your brief sets the roles and we match the titles before research starts.",
    rows: [
      ["Independent Insurance Agent", "Sells policies from several carriers", "You offer carrier appointments, quoting tools or leads"],
      ["Agency Owner, Principal, President", "Owns the agency and signs off spend", "You sell agency software, marketing or acquisition services"],
      ["Producer, Account Executive", "Brings in new business for the agency", "You sell prospecting, quoting or sales tools"],
      ["Commercial Lines Producer", "Sells business insurance", "You offer commercial markets or risk services"],
      ["Personal Lines Agent", "Sells home, auto and personal policies", "You offer personal lines markets or leads"],
      ["Agency Operations Manager, Office Manager", "Runs systems, staff and carrier paperwork", "You sell agency management or service tools"],
    ],
    closing:
      "Tell us which rows you want and whether captive agents count. We include independent agencies by default and add captive agents when you ask. An agency owner list and a producer list can come from one order with two title rules.",
  },
  count: {
    heading: "How many insurance agent contacts can you get?",
    p1: "We do not sell a fixed file of agents, so there is no standard size. Line of business and agency size change the count most: commercial lines agency owners in a few areas return far fewer rows than every personal lines agent across a large region.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "INSURANCE LISTS",
    heading: "An insurance agents email list for carriers, wholesalers and insurtech",
    paragraphs: [
      "Carriers and wholesalers use the list to recruit independent agencies and to reach producers in the lines they write. Insurtech companies use it to reach agency owners who choose software and the operations managers who run it.",
      "Marketing agencies and lead sellers use the same list to find agencies that want more clients. Acquirers use it to reach owners of agencies in the areas they buy in. Each row carries the agency name, domain and location next to the verified email.",
      "Selling to the agents who refer home buyers? See the [real estate agents email list](/lists/real-estate-agents-email-list). Selling to other financial firms? See the [accountants email list](/lists/accountants-email-list). Compare sizes in the [packages section](#packages) or on our [pricing page](/pricing).",
    ],
  },
  filters: {
    heading: "Insurance agency filters you set",
    rows: [
      ["Role", "Independent agents, agency owners, producers or operations managers"],
      ["Lines of business", "Commercial lines, personal lines, life and health or benefits"],
      ["Agency type", "Independent agencies, with captive agents added on request"],
      ["Agency size", "Solo agents or agencies with staff, set by employee band"],
      ["Location", "The areas the agencies serve"],
      ["Exclusions", "Current customers, appointed agencies or any agencies to leave out"],
    ],
  },
  built: {
    heading: "How each insurance agents list is built",
    steps: builtSteps(["Brief", "You send the roles, lines of business, agency type and size, locations and any agencies to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Insurance agents email list pricing",
    lead: "For the insurance agents email list, the 10,000 contact package costs $199, which is $19.90 per 1,000. You pay once. Nothing is billed per seat, per month or per credit.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the insurance agents email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order an insurance agent list",
  },
  prebuilt: {
    heading: "Prebuilt insurance agent database or a list built to your brief",
    intro: "Insurance agent contacts are sold as prebuilt databases and as lists researched for one order. Here is how the two differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can be enough when you want every agent in a broad region. When your offer only suits commercial lines agencies of a certain size, a list built to your brief keeps every row relevant. Thinking about a data platform instead? See [B2B data subscription or pay per list](/compare/b2b-data-subscriptions).",
  },
  useCases: {
    heading: "Who uses an insurance agents email list",
    rows: [
      ["Carriers and wholesalers", "Recruit independent agencies in the lines you write."],
      ["Insurtech and agency software companies", "Reach agency owners and operations managers. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Marketing agencies and lead sellers", "Find agencies that want more clients. See [B2B lead lists for agencies](/for/agencies)."],
      ["Agency acquirers", "Reach owners of agencies in the areas you buy in."],
    ],
    tipsHeading: "How to get replies from insurance agents",
    tips: [
      "Name the line of business in the first line.",
      "Lead with commission, new markets or time saved on quoting.",
      "Write to owners about the agency and to producers about their book.",
      "Keep it short and make one clear ask.",
      "Try one follow up, then test further steps on your own insurance agents contacts.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is an insurance agents email list?", "An insurance agents email list is a file of independent agents, agency owners and producers with names, titles, verified business emails and agency details. Carriers, wholesalers and insurtech companies use it for outreach. Clean Rows builds each list fresh to the roles and lines of business you choose."],
    ["Can I target independent agents only?", "Yes. We include independent agencies by default and leave captive agents out unless you ask for them. You can narrow further by line of business and agency size."],
    ["Can I filter by line of business?", "Yes. Choose commercial lines, personal lines, life and health or benefits and we check each agency's own website for that work. Agencies that write several lines can be included or left out."],
    ["Do you include mobile numbers?", "Yes, where one is found in public sources. Mobiles appear on roughly 50 to 60 percent of rows across our lists and each one is marked. Every row also has the agency phone where one is listed."],
    ["How fresh is the data?", "We research the insurance agents email list after you order instead of exporting an old file. Each address is verified twice and the insurance agents email list gets a human review before delivery."],
    ["How much does an insurance agents email list cost?", "10,000 contacts on your insurance agents email list cost $199, paid once. Larger orders are $799 for 50,000 contacts, with a custom quote from 100,000. You never pay for seats or a subscription."],
  ],
  closing: {
    heading: "Get an insurance agents email list sample built to your brief",
    body: "Send the roles, lines of business, agency sizes and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.",
    crossLink: "Selling to real estate agents too? See the [real estate agents email list](/lists/real-estate-agents-email-list). Selling to accounting firms? See the [accountants email list](/lists/accountants-email-list).",
  },
  preview: {
    heading: "How an insurance list row is laid out",
    fileName: "insurance_agents_email_list.csv",
    rows: [
      ["GW", "G•••• W•••••", "Agency Owner · Commercial lines", "g•••••@••••••.com"],
      ["LF", "L•••• F•••••", "Independent Insurance Agent · Personal lines", "l•••••@••••••.com"],
      ["BK", "B•••• K•••••", "Producer · Employee benefits", "b•••••@••••••.com"],
      ["NC", "N•••• C•••••", "Principal · Life and health", "n•••••@••••••.com"],
      ["OT", "O•••• T•••••", "Agency Operations Manager · Commercial and personal lines", "o•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterTitles",
      id: "role-agency-size",
      kicker: "BY AGENCY SIZE",
      heading: "Which roles to ask for by agency size",
      intro: "Match the role to the size of the agency, because the person who buys changes as an agency grows. Treat it as a first draft of your title rules and change it to suit what you sell.",
      columns: ["Agency size", "Roles to start with"],
      rows: [
        ["Solo agents", "Independent Insurance Agents"],
        ["Small agencies", "Agency Owners, Principals and Producers"],
        ["Larger agencies", "Principals, Producers and Agency Operations Managers"],
      ],
    },
    {
      at: "afterExtra",
      id: "role-insurance-lines",
      kicker: "BY LINE OF BUSINESS",
      heading: "Insurance agent email lists by line of business",
      intro: "Clean Rows builds insurance agent email lists by line of business, including commercial lines, personal lines, life and health and employee benefits. We check each agency's own website for the lines you name.",
      subheading: "Lines of business you can brief",
      columns: ["Line of business", "What these agents sell", "What to say in your brief"],
      rows: [
        ["Commercial lines", "Property, liability and other business policies", "Any industries the agency should serve"],
        ["Personal lines", "Home, auto and personal policies", "Whether solo agents count"],
        ["Life and health", "Life, health and Medicare policies", "Whether brokers who only sell health count"],
        ["Employee benefits", "Group health and benefits for employers", "The size of employer clients you mean"],
      ],
      close: ["One agency can write several lines, so tell us how to treat those agencies. You can add agency size, location and roles to any line."],
    },
  ],
  useCasesTable: {
    intro: "Carriers, wholesalers, insurtech companies, marketing agencies and acquirers can all brief the same kind of list with different roles and filters.",
    columns: ["Buyer type", "What you offer agents", "Roles to put in your brief", "Filters that matter"],
    rows: [
      ["Carriers and wholesalers", "Appointments and markets for the lines you write", "Agency Owners and Producers", "Line of business and location"],
      ["Insurtech companies", "Agency management, quoting or service software", "Agency Owners and Agency Operations Managers", "Agency size"],
      ["Marketing agencies and lead sellers", "Websites, ads or leads", "Agency Owners and Producers", "Line of business and location"],
      ["Agency acquirers", "Acquisition or partnership offers", "Agency Owners and Principals", "Agency size and location"],
    ],
    notes: [
      "Every row is an agent at their work address. The insurance agents email list holds no personal emails.",
      "See [lead lists for SaaS sales teams](/for/saas) or [B2B lead lists for agencies](/for/agencies).",
    ],
  },
  serviceSchema: serviceSchema(
    "Insurance agents email list",
    "Insurance agent, producer and agency owner email lists built fresh to the buyer's brief by role, line of business, agency size and location from public B2B sources. Emails checked with two verification tools and every insurance agents email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/insurance-agents-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/real-estate-agents-email-list", "Real estate agents", "Agents, brokers and brokerage owners."],
    ["/lists/chiropractors-email-list", "Chiropractors", "Clinic owners and chiropractors."],
    ["/lists/mortgage-brokers-email-list", "Mortgage brokers", "Brokers, loan officers and brokerage owners."],
  ],
});

// ---------------------------------------------------------------------------
// 09f Dentists (recruiters template)
// ---------------------------------------------------------------------------
rolePages.push({
  key: "dentists",
  slug: "dentists-email-list",
  meta: {
    title: "Dentists Email List with Verified Emails | Clean Rows",
    description:
      "A dentists email list built to your brief: practice owners, dentists, office managers and DSO leaders by specialty and practice size. 10,000 for $199.",
    label: "Dentists email list",
    serviceName: "Dentists email list",
    audience: "Dental suppliers, software, marketing and financing companies selling to dental practices",
  },
  hero: {
    title: "Dentists email list",
    accent: "practice owners, office managers and DSO leaders",
    intro:
      "A dentists email list from Clean Rows gives you practice owners, dentists, office managers and DSO leaders at the dental practices you choose, with verified business emails and practice details, plus LinkedIn URLs where found. We build it to the roles, specialties, practice size and locations you set and deliver the file as a CSV or Google Sheet, with 10,000 contacts for $199 in 24 hours.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "dentists_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["PO", "Practice Owner, Dentist"],
      ["OM", "Dental Office Manager"],
      ["DS", "DSO Operations Director"],
    ],
    chips: ["Verified emails", "Specialties"],
  },
  sample: { heading: "Sample rows from a dentists email list", intro: "Real rows with emails and phone numbers masked. Every dentists email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every dental practice contact list",
    intro: fieldsIntro,
    titleExample: "Practice Owner",
    titleNote: "Every row, checked against your dental title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which dental roles a dentists email list can cover",
    intro:
      "Who buys at a dental practice depends on what you sell. Owners decide on equipment, financing and anything clinical, while office managers run software, billing and suppliers. At a DSO, regional and operations leaders buy for many offices. You pick the roles; we match the titles to your brief before any research.",
    rows: [
      ["Practice Owner, Owner Dentist", "Owns the practice and signs off spend", "You sell equipment, financing or practice services"],
      ["Dentist, Associate Dentist", "Treats patients and often influences purchases", "You sell clinical products, training or continuing education"],
      ["Dental Office Manager, Practice Manager", "Runs the front office, billing and suppliers", "You sell practice software, billing or supplies"],
      ["Specialist, such as Orthodontist or Oral Surgeon", "Runs a specialty practice", "You sell to one specialty"],
      ["DSO Regional Director, Operations Director", "Runs many offices for a dental support organization", "You sell to groups that buy for many offices"],
      ["DSO Procurement, Clinical Director", "Chooses suppliers and clinical standards across offices", "You sell supplies or clinical programs at scale"],
    ],
    closing:
      "Tell us which rows you want and whether hygienists or front desk staff count. We leave them out by default. An owner list for equipment and an office manager list for software can come from one order with two title rules.",
  },
  count: {
    heading: "How many dental practice contacts can you get?",
    p1: "We do not sell a fixed file of dentists, so there is no standard size. Specialty and location change the count most: orthodontists in a few cities return far fewer rows than every general dentistry practice across a large region.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "DENTAL LISTS",
    heading: "A dentists email list for dental suppliers, software and marketing companies",
    paragraphs: [
      "Dental suppliers and equipment companies use the list to reach practice owners who approve purchases. Practice software and billing companies use it to reach office managers who run the systems every day. They also reach DSO leaders who buy for many offices.",
      "Dental marketing agencies, financing companies and continuing education providers use the same list to reach owners and dentists in the specialties they serve. Each row carries the practice name, domain and location next to the verified email.",
      "Selling to the owners of small businesses in any field? See the [small business email list](/lists/business-owners-email-list). Selling to the accountants who advise practices? See the [accountants email list](/lists/accountants-email-list). Prices sit in the [package cards](#packages) below, with more detail on [pricing](/pricing).",
    ],
  },
  filters: {
    heading: "Dental practice filters you set",
    rows: [
      ["Role", "Practice owners, dentists, office managers or DSO leaders"],
      ["Specialty", "General dentistry, orthodontics, pediatric dentistry, oral surgery, periodontics or endodontics"],
      ["Practice type", "Independent practices, group practices or DSO offices"],
      ["Practice size", "Single dentist offices or larger practices, set by employee band"],
      ["Location", "The areas the practices serve"],
      ["Exclusions", "Current customers, open deals or any practices to leave out"],
    ],
  },
  built: {
    heading: "How each dentists list is built",
    steps: builtSteps(["Brief", "You send the roles, specialties, practice type and size, locations and any practices to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Dentists email list pricing",
    lead: "For the dentists email list, the 10,000 contact package costs $199, which is $19.90 per 1,000. You pay once. You avoid seat fees, subscriptions and credit packs.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the dentists email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a dental list",
  },
  prebuilt: {
    heading: "Prebuilt dentist database or a list built to your brief",
    intro: "Dental practice contacts are sold as prebuilt databases and as lists researched for one order. Here is how the two differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can be enough when you want every practice in a broad region. When your offer only suits one specialty or practice size, a list built to your brief keeps every row relevant. Weighing a data platform instead? Compare the two in [B2B data subscription or pay per list](/compare/b2b-data-subscriptions).",
  },
  useCases: {
    heading: "Who uses a dentists email list",
    rows: [
      ["Dental suppliers and equipment companies", "Reach practice owners who approve purchases."],
      ["Practice software and billing companies", "Reach office managers and DSO leaders. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Dental marketing agencies", "Find practices that want more patients. See [B2B lead lists for agencies](/for/agencies)."],
      ["Financing and continuing education providers", "Reach owners and dentists in the specialties you serve."],
    ],
    tipsHeading: "How to get replies from dental practices",
    tips: [
      "Name the specialty or the practice size in the first line.",
      "Write to owners about the practice and to office managers about the daily work.",
      "Lead with chair time, patient numbers or hours saved.",
      "Keep it short and make one clear ask.",
      "One follow up is a safe start; test more with your dentists audience.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a dentists email list?", "A dentists email list is a file of practice owners, dentists, office managers and DSO leaders with names, titles, verified business emails and practice details. Dental suppliers, software and marketing companies use it for outreach. Clean Rows builds each dentists email list fresh to the roles and specialties you choose."],
    ["Can I target practice owners only?", "Yes. Ask for practice owners and we only include the owner dentist at each practice. Associate dentists and office managers are left out unless you add them."],
    ["Do you include DSO leaders?", "Yes, when you ask for them. We add regional, operations and procurement leaders at dental support organizations as a separate title rule."],
    ["Can I filter by specialty?", "Yes. Choose general dentistry, orthodontics, pediatric dentistry, oral surgery, periodontics or endodontics and we check each practice's own website for that work."],
    ["How fresh is the data?", "Rows are gathered for your order, not copied from a database. Every business email passes two verification tools and a person reviews the dentists email list before delivery."],
    ["How much does a dentists email list cost?", "A dentists email list of 10,000 contacts costs $199, paid once. For bigger campaigns, 50,000 contacts are $799 and 100,000 or more are quoted for your brief. No seat or subscription fees apply."],
  ],
  closing: {
    heading: "Get a dentists email list sample built to your brief",
    body: "Send the roles, specialties, practice sizes and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.",
    crossLink: "Selling to small business owners too? See the [small business email list](/lists/business-owners-email-list). Selling to the people who hire for practices? See the [HR director email list](/lists/hr-director-email-list).",
  },
  preview: {
    heading: "How a dental list row is laid out",
    fileName: "dentists_email_list.csv",
    rows: [
      ["PJ", "P•••• J•••••", "Practice Owner · General dentistry", "p•••••@••••••.com"],
      ["WG", "W•••• G•••••", "Office Manager · Family dentistry", "w•••••@••••••.com"],
      ["HL", "H•••• L•••••", "Orthodontist · Orthodontics", "h•••••@••••••.com"],
      ["IR", "I•••• R•••••", "DSO Regional Director · Multi office group", "i•••••@••••••.com"],
      ["EK", "E•••• K•••••", "Associate Dentist · Pediatric dentistry", "e•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterTitles",
      id: "role-practice-type",
      kicker: "BY PRACTICE TYPE",
      heading: "Which roles to ask for by practice type",
      intro: "Match the role to the type of practice, because the person who buys changes with it. For the dentists email list, use this as a starting title map and adjust it to your offer.",
      columns: ["Practice type", "Roles to start with"],
      rows: [
        ["Single dentist practices", "Practice Owners"],
        ["Group practices", "Practice Owners and Office Managers"],
        ["Dental support organizations", "Regional Directors, Operations Directors and Procurement leaders"],
      ],
    },
    {
      at: "afterExtra",
      id: "role-dental-specialty",
      kicker: "BY SPECIALTY",
      heading: "Dentist email lists by specialty",
      intro: "Clean Rows builds dentist email lists by specialty, including general dentistry, orthodontics, pediatric dentistry, oral surgery, periodontics and endodontics. We check each practice's own website for the specialties you name.",
      subheading: "Dental specialties you can brief",
      columns: ["Specialty", "What these practices do", "What to say in your brief"],
      rows: [
        ["General dentistry", "Checkups, fillings and everyday care", "Whether family practices count"],
        ["Orthodontics", "Braces and aligners", "Whether general dentists who offer aligners count"],
        ["Pediatric dentistry", "Care for children", "Whether family practices count"],
        ["Oral surgery", "Extractions, implants and surgery", "Whether implant focused general practices count"],
        ["Periodontics and endodontics", "Gum care and root canal work", "One or both"],
      ],
      close: ["One practice can offer several specialties, so tell us how to treat those practices. You can add practice size, location and roles to any specialty."],
    },
  ],
  useCasesTable: {
    intro: "Dental suppliers, software companies, marketing agencies and financing providers can all brief the same kind of list with different roles and filters.",
    columns: ["Buyer type", "What you offer practices", "Roles to put in your brief", "Filters that matter"],
    rows: [
      ["Dental suppliers and equipment companies", "Supplies, imaging or chairs", "Practice Owners and DSO Procurement", "Specialty and practice size"],
      ["Practice software and billing companies", "Scheduling, billing or patient communication software", "Office Managers and Practice Owners", "Practice type and size"],
      ["Dental marketing agencies", "Websites, ads or patient growth", "Practice Owners", "Specialty and location"],
      ["Financing and continuing education providers", "Patient financing or courses", "Practice Owners and Dentists", "Specialty"],
    ],
    notes: [
      "Every row is a practice contact at their work address. The list holds no personal emails and no patient data.",
      "See [lead lists for SaaS sales teams](/for/saas) or [B2B lead lists for agencies](/for/agencies).",
    ],
  },
  serviceSchema: serviceSchema(
    "Dentists email list",
    "Dentist, dental practice owner, office manager and DSO leader email lists built fresh to the buyer's brief by role, specialty, practice size and location from public B2B sources. Emails checked with two verification tools and every dentists email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/dentists-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/healthcare-email-list", "Healthcare providers", "Administrators and purchasing leaders at care providers."],
    ["/lists/nurses-email-list", "Nurses", "Nurse managers and nurse practitioners."],
    ["/lists/physicians-email-list", "Physicians", "Doctors, practice owners and medical directors."],
  ],
});

// ---------------------------------------------------------------------------
// 09g Construction companies (recruiters template)
// ---------------------------------------------------------------------------
rolePages.push({
  key: "construction-companies",
  slug: "construction-companies-email-list",
  sampleLink: {
    href: "/samples#plumbing-company-owners",
    text: "See masked plumbing and trades sample rows",
  },
  meta: {
    title: "Construction Companies Email List to Your Brief | Clean Rows",
    description:
      "A construction companies email list built to your brief: owners, project managers, estimators and operations leaders at contractors. 10,000 for $199.",
    label: "Construction companies email list",
    serviceName: "Construction companies email list",
    audience: "Construction software, equipment, materials and services companies selling to contractors",
  },
  hero: {
    title: "Construction companies email list",
    accent: "owners, project managers and estimators",
    intro:
      "A construction companies email list from Clean Rows gives you owners, project managers, estimators and operations leaders at the contractors you choose, with verified business emails and company details, plus LinkedIn URLs where found. We build it to the roles, trades, company size and locations you set and the 10,000 contact package ($199) arrives as a CSV or Google Sheet in 24 hours.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "construction_companies_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["OW", "Owner, General Contractor"],
      ["PM", "Project Manager"],
      ["ES", "Chief Estimator"],
    ],
    chips: ["Verified emails", "Trades"],
  },
  sample: { heading: "Sample rows from a construction companies email list", intro: "Real rows with emails and phone numbers masked. Every construction companies email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every construction company contact list",
    intro: fieldsIntro,
    titleExample: "Senior Project Manager",
    titleNote: "Every row, checked against your construction title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which construction roles a construction companies email list can cover",
    intro:
      "Who buys at a contractor depends on what you sell. Owners sign off large purchases, estimators choose suppliers at bid time, project managers run the job and operations leaders own equipment, safety and systems. The roles come from you and we match the titles to your brief before research begins.",
    rows: [
      ["Owner, President, Principal", "Owns the company and signs off spend", "Always, for anything that changes how the company runs"],
      ["Project Manager, Senior Project Manager", "Runs jobs from start to handover", "You sell project software, materials or site services"],
      ["Estimator, Chief Estimator", "Prices bids and picks suppliers at bid time", "You sell materials, takeoff or estimating tools"],
      ["Operations Manager, VP of Operations", "Owns equipment, crews and systems", "You sell equipment, fleet or operations software"],
      ["Superintendent, Site Manager", "Runs the site day to day", "You sell site tools, safety gear or rentals"],
      ["Safety Manager, Procurement Manager", "Owns safety programs or buying", "You sell safety training, PPE or supply contracts"],
    ],
    closing:
      "Tell us which rows you want and whether field roles such as foremen count. We leave them out by default. An owner list and an estimator list can come from one order with two title rules.",
  },
  count: {
    heading: "How many construction company contacts can you get?",
    p1: "We do not sell a fixed file of contractors, so there is no standard size. Trade and company size change the count most: commercial general contractors with 50 to 200 staff in a few areas return far fewer rows than every residential trade contractor across a large region.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "CONSTRUCTION LISTS",
    heading: "A construction companies email list for software, equipment and materials sellers",
    paragraphs: [
      "Construction software companies use the list to reach the project managers and operations leaders who run jobs and the owners who sign off. Equipment dealers and rental companies use it to reach operations managers and superintendents.",
      "Materials suppliers use the same list to reach estimators at bid time. Insurance, staffing and financing companies use it to reach owners. Each row carries the company name, domain and location next to the verified email.",
      "Selling to manufacturers too? See the [manufacturing email list](/lists/manufacturing-email-list). Selling to the agents who sell new homes? See the [real estate agents email list](/lists/real-estate-agents-email-list). See the [packages](#packages) further down or the full [pricing page](/pricing).",
    ],
  },
  filters: {
    heading: "Construction company filters you set",
    rows: [
      ["Role", "Owners, project managers, estimators, operations leaders or superintendents"],
      ["Trade", "General contractors, electrical, plumbing, HVAC, roofing, concrete or any trade the company lists"],
      ["Sector", "Residential, commercial, industrial or civil work"],
      ["Company size", "Small contractors or larger firms, set by employee band"],
      ["Location", "The areas the contractors work in"],
      ["Exclusions", "Current customers, open deals or any contractors to leave out"],
    ],
  },
  built: {
    heading: "How each construction companies list is built",
    steps: builtSteps(["Brief", "You send the roles, trades, sectors, company sizes, locations and any contractors to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Construction companies email list pricing",
    lead: "The 10,000 contact package costs $199, which is $19.90 per 1,000. You pay once. There are no seats, no subscription and no credits.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the construction companies email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a construction list",
  },
  prebuilt: {
    heading: "Prebuilt contractor database or a list built to your brief",
    intro: "Construction company contacts are sold as prebuilt databases and as lists researched for one order. Here is how the two differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can be enough when you want every contractor in a broad region. When your offer only suits one trade or company size, such as estimating software for commercial electrical contractors, a list built to your brief keeps every row relevant. Not sure a list suits you better than a platform? Our page on [subscription or pay per list](/compare/b2b-data-subscriptions) sets out the trade offs.",
  },
  useCases: {
    heading: "Who uses a construction companies email list",
    rows: [
      ["Construction software companies", "Reach project managers, operations leaders and owners. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Equipment dealers and rental companies", "Reach operations managers and superintendents."],
      ["Materials suppliers", "Reach estimators and procurement managers at bid time."],
      ["Insurance, staffing and financing companies", "Reach owners who buy these services."],
    ],
    tipsHeading: "How to get replies from contractors",
    tips: [
      "Name the trade and the type of work in the first line.",
      "Lead with time on site, bid wins or cost per job.",
      "Write to estimators before bids and to project managers during jobs.",
      "Keep it short and make one clear ask.",
      "Send one follow up first and test more with your own construction companies contacts.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a construction companies email list?", "A construction companies email list is a file of owners, project managers, estimators and operations leaders at contractors with names, titles, verified business emails and company details. Construction software, equipment and materials sellers use it for outreach. Clean Rows builds each list fresh to the roles and trades you choose."],
    ["Can I target one trade?", "Yes. Choose the trade (such as electrical, plumbing, HVAC or roofing) and we check each company's own website for that work. You can add sector, company size and location to narrow it further."],
    ["Can I target estimators only?", "Yes. Ask for estimators and chief estimators and we leave other roles out. Many buyers add project managers as a second title rule in the same order."],
    ["Do you include mobile numbers?", "Yes, if one appears in public sources. Mobiles appear on roughly 50 to 60 percent of rows across our lists and each one is marked. Every row also has the company HQ phone as a second route."],
    ["How fresh is the data?", "Each construction companies email list is researched when you order, not pulled from a stored file. Two verification tools check each email and a person reads the construction companies email list before it ships."],
    ["How much does a construction companies email list cost?", "The 10,000 contact package costs $199 at Clean Rows, paid once. The 50,000 package is $799 and anything from 100,000 up is quoted. Nothing renews and nothing is billed per seat."],
  ],
  closing: {
    heading: "Get a construction companies email list sample built to your brief",
    body: "Send the roles, trades, company sizes and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.",
    crossLink: "Selling to manufacturers too? See the [manufacturing email list](/lists/manufacturing-email-list). Selling to design firms? See the [architects email list](/lists/architects-email-list). Selling to real estate agents? See the [real estate agents email list](/lists/real-estate-agents-email-list).",
  },
  preview: {
    heading: "How a construction list row is laid out",
    fileName: "construction_companies_email_list.csv",
    rows: [
      ["TB", "T•••• B•••••", "Owner · Commercial general contractor", "t•••••@••••••.com"],
      ["MV", "M•••• V•••••", "Senior Project Manager · Commercial interiors", "m•••••@••••••.com"],
      ["RO", "R•••• O•••••", "Chief Estimator · Electrical contractor", "r•••••@••••••.com"],
      ["AD", "A•••• D•••••", "Operations Manager · Civil and site work", "a•••••@••••••.com"],
      ["JC", "J•••• C•••••", "Superintendent · Residential builder", "j•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterTitles",
      id: "role-company-size",
      kicker: "BY COMPANY SIZE",
      heading: "Which roles to ask for by contractor size",
      intro: "Match the role to the size of the contractor, because the person who buys changes as a company grows. Adjust the rows to fit your offer before you send the brief.",
      columns: ["Contractor size", "Roles to start with"],
      rows: [
        ["Small contractors", "Owners and Presidents"],
        ["Mid sized contractors", "Owners, Project Managers and Estimators"],
        ["Larger contractors", "Operations leaders, Chief Estimators and Procurement Managers"],
      ],
    },
    {
      at: "afterExtra",
      id: "role-construction-trades",
      kicker: "BY TRADE",
      heading: "Construction company email lists by trade",
      intro: "Clean Rows builds construction company email lists by trade, including general contractors, electrical, plumbing, HVAC, roofing and concrete. We check each company's own website for the trades you name.",
      subheading: "Construction trades you can brief",
      columns: ["Trade", "What these contractors do", "What to say in your brief"],
      rows: [
        ["General contractors", "Run whole projects and hire trade contractors", "Residential, commercial or both"],
        ["Electrical", "Wiring, power and lighting work", "Whether low voltage firms count"],
        ["Plumbing", "Water, drainage and gas work", "Service work, new build or both"],
        ["HVAC", "Heating, cooling and ventilation", "Service work, new build or both"],
        ["Roofing", "New roofs and repairs", "Residential, commercial or both"],
        ["Concrete and site work", "Foundations, paving and earthworks", "Whether civil contractors count"],
      ],
      close: ["One contractor can list several trades, so tell us how to treat those companies. You can add sector, company size, location and roles to any trade."],
    },
  ],
  useCasesTable: {
    intro: "Construction software companies, equipment dealers, materials suppliers and service providers can all brief the same kind of list with different roles and filters.",
    columns: ["Buyer type", "What you offer contractors", "Roles to put in your brief", "Filters that matter"],
    rows: [
      ["Construction software companies", "Project, estimating or field software", "Project Managers, Operations leaders and Owners", "Trade and company size"],
      ["Equipment dealers and rental companies", "Machines, tools and rentals", "Operations Managers and Superintendents", "Sector and location"],
      ["Materials suppliers", "Materials and supply contracts", "Estimators and Procurement Managers", "Trade and location"],
      ["Insurance, staffing and financing companies", "Policies, crews or equipment finance", "Owners and Presidents", "Company size and location"],
    ],
    notes: [
      "Every row is a contractor contact at their work address. The construction companies email list holds no personal emails.",
      "See [lead lists for SaaS sales teams](/for/saas) or [B2B lead lists for agencies](/for/agencies).",
    ],
  },
  serviceSchema: serviceSchema(
    "Construction companies email list",
    "Construction company owner, project manager, estimator and operations leader email lists built fresh to the buyer's brief by role, trade, company size and location from public B2B sources. Emails checked with two verification tools and every construction companies email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/construction-companies-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/manufacturing-email-list", "Manufacturing", "Plant, operations and procurement leaders."],
    ["/lists/real-estate-agents-email-list", "Real estate agents", "Agents, brokers and brokerage owners."],
    ["/lists/oil-and-gas-email-list", "Oil and gas", "Operations, procurement, HSE and engineering leaders."],
  ],
});

// ---------------------------------------------------------------------------
// 09h Healthcare (recruiters template)
// ---------------------------------------------------------------------------
rolePages.push({
  key: "healthcare",
  slug: "healthcare-email-list",
  meta: {
    title: "Healthcare Email List: 10,000 Contacts for $199 | Clean Rows",
    description:
      "A healthcare email list built to your brief: practice owners, administrators, operations and purchasing leaders at clinics and hospitals. 10,000 for $199.",
    label: "Healthcare email list",
    serviceName: "Healthcare email list",
    audience: "Medical suppliers, health software, staffing and services companies selling to care providers",
  },
  hero: {
    title: "Healthcare email list",
    accent: "clinics, hospitals and care providers",
    intro:
      "A healthcare email list from Clean Rows gives you practice owners, administrators and operations and purchasing leaders at the clinics, hospitals and care providers you choose, with verified business emails and organization details, plus LinkedIn URLs where found. We build it to the roles, care settings, organization size and locations you set and deliver 10,000 contacts for $199 as a CSV or Google Sheet in 24 hours.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "healthcare_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["PA", "Practice Administrator"],
      ["DO", "Director of Operations"],
      ["PM", "Purchasing Manager"],
    ],
    chips: ["Verified emails", "Care settings"],
  },
  sample: { heading: "Sample rows from a healthcare email list", intro: "Real rows with emails and phone numbers masked. Every healthcare email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every healthcare contact list",
    intro: fieldsIntro,
    titleExample: "Practice Administrator",
    titleNote: "Every row, checked against your healthcare title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which healthcare roles a healthcare email list can cover",
    intro:
      "Who buys at a care provider depends on what you sell and how large the organization is. Owners decide at small practices, while administrators, operations leaders and purchasing teams run software, supplies and services at larger groups and hospitals. The roles come from you and we match the titles to your brief before research begins.",
    rows: [
      ["Practice Owner, Managing Partner", "Owns a clinic or group practice and signs off spend", "You sell to independent practices"],
      ["Practice Administrator, Practice Manager", "Runs staff, billing and suppliers", "You sell practice software, billing or supplies"],
      ["Director of Operations, COO", "Runs operations across sites", "You sell operations, scheduling or facility services"],
      ["Purchasing Manager, Supply Chain Director", "Chooses suppliers and contracts", "You sell medical supplies or equipment"],
      ["Hospital Administrator, Department Director", "Runs a hospital or a department", "You sell to hospitals and departments"],
      ["Clinical Director, Medical Director", "Leads clinical standards and care programs", "You sell clinical programs or training"],
    ],
    closing:
      "Tell us which rows you want and which care settings count. Clinicians can be added as a separate rule; see the physicians and nurses lists for those roles. An administrator list and a purchasing list can come from one order with two title rules.",
  },
  count: {
    heading: "How many healthcare contacts can you get?",
    p1: "We do not sell a fixed file of healthcare contacts, so there is no standard size. Care setting and role change the count most: purchasing leaders at hospitals in a few areas return far fewer rows than all practice administrators at outpatient clinics across a large region.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "HEALTHCARE LISTS",
    heading: "A healthcare email list for medical suppliers, health software and staffing companies",
    paragraphs: [
      "Medical supply and equipment companies use the list to reach purchasing leaders and practice owners. Health software and billing companies use it to reach administrators and operations leaders who run the systems every day.",
      "Healthcare staffing firms, facility services companies and training providers use the same list to reach the leaders who hire and buy for care sites. The healthcare email list holds business contact data from public B2B sources only. It holds no patient data and we honor removal requests.",
      "Selling to the doctors inside these organizations? See the [physicians email list](/lists/physicians-email-list). Selling to nursing leaders? See the [nurses email list](/lists/nurses-email-list). Selling to one profession? See the [pharmacist](/lists/pharmacists-email-list), [physical therapist](/lists/physical-therapists-email-list), [nurse practitioners](/lists/nurse-practitioners-email-list) and [surgeons](/lists/surgeons-email-list) email lists. Compare sizes in the [packages section](#packages) or on our [pricing page](/pricing).",
    ],
  },
  filters: {
    heading: "Healthcare filters you set",
    rows: [
      ["Role", "Practice owners, administrators, operations leaders, purchasing leaders or department directors"],
      ["Care setting", "Clinics, group practices, hospitals, home care, senior care or outpatient centers"],
      ["Organization size", "Single site practices or larger groups, set by employee band"],
      ["Location", "The areas the organizations serve"],
      ["Target organizations", "Your own list of organization names or domains to build from"],
      ["Exclusions", "Current customers, open deals or any organizations to leave out"],
    ],
  },
  built: {
    heading: "How each healthcare list is built",
    steps: builtSteps(["Brief", "You send the roles, care settings, organization sizes, locations and any organizations to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Healthcare email list pricing",
    lead: "The 10,000 contact package costs $199, which is $19.90 per 1,000. You pay once. Nothing is billed per seat, per month or per credit.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the healthcare email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a healthcare list",
  },
  prebuilt: {
    heading: "Prebuilt healthcare database or a list built to your brief",
    intro: "Healthcare contacts are sold as prebuilt databases and as lists researched for one order. Here is how the two differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can be enough when you want every provider in a broad category. When your offer only suits one care setting or role, such as supply contracts for outpatient centers, a list built to your brief keeps every row relevant. Thinking about a data platform instead? See [B2B data subscription or pay per list](/compare/b2b-data-subscriptions).",
  },
  useCases: {
    heading: "Who uses a healthcare email list",
    rows: [
      ["Medical supply and equipment companies", "Reach purchasing leaders and practice owners."],
      ["Health software and billing companies", "Reach administrators and operations leaders. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Healthcare staffing firms", "Reach the leaders who hire for care sites. See [B2B lead lists for recruiters](/for/recruitment)."],
      ["Facility services and training providers", "Reach operations and department leaders."],
    ],
    tipsHeading: "How to get replies from healthcare leaders",
    tips: [
      "Name the care setting and the problem in the first line.",
      "Lead with staff time, supply costs or patient flow.",
      "Write to purchasing about contracts and to administrators about daily work.",
      "Keep it short and make one clear ask.",
      "Try one follow up, then test further steps on your own healthcare contacts.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a healthcare email list?", "A healthcare email list is a file of practice owners, administrators and operations and purchasing leaders at care providers with names, titles, verified business emails and organization details. Medical suppliers, health software and staffing companies use it for outreach. Clean Rows builds each healthcare email list fresh to the roles and care settings you choose."],
    ["Which care settings can I choose?", "You can choose clinics, group practices, hospitals, home care, senior care or outpatient centers. We check each organization's own website for the settings you name."],
    ["Does the healthcare email list include patient data?", "No. The list holds business contact data from public B2B sources only, such as names, titles, work emails and organization details. It never includes patient data or personal emails."],
    ["Do you verify medical licenses?", "No. We match each person by the title and organization they list in public sources. We do not check medical licenses or credentials."],
    ["Can someone ask to be removed?", "Yes. We honor every removal request and leave that person out of future lists. Your outreach should also include a clear opt out."],
    ["How much does a healthcare email list cost?", "10,000 contacts on your healthcare email list cost $199, paid once. Larger orders are $799 for 50,000 contacts, with a custom quote from 100,000. You never pay for seats or a subscription."],
  ],
  closing: {
    heading: "Get a healthcare email list sample built to your brief",
    body: "Send the roles, care settings, organization sizes and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.",
    crossLink: "Selling to doctors? See the [physicians email list](/lists/physicians-email-list). Selling to nursing leaders? See the [nurses email list](/lists/nurses-email-list).",
  },
  preview: {
    heading: "How a healthcare list row is laid out",
    fileName: "healthcare_email_list.csv",
    rows: [
      ["RA", "R•••• A•••••", "Practice Administrator · Outpatient clinic", "r•••••@••••••.com"],
      ["DM", "D•••• M•••••", "Director of Operations · Group practice", "d•••••@••••••.com"],
      ["LP", "L•••• P•••••", "Purchasing Manager · Hospital", "l•••••@••••••.com"],
      ["SC", "S•••• C•••••", "Practice Owner · Physical therapy", "s•••••@••••••.com"],
      ["GH", "G•••• H•••••", "Administrator · Senior care", "g•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterTitles",
      id: "role-health-size",
      kicker: "BY ORGANIZATION SIZE",
      heading: "Which roles to ask for by organization size",
      intro: "Match the role to the size of the organization, because the person who buys changes as it grows. Treat it as a first draft of your title rules and change it to suit what you sell.",
      columns: ["Organization size", "Roles to start with"],
      rows: [
        ["Single site practices", "Practice Owners and Practice Managers"],
        ["Group practices", "Practice Administrators and Directors of Operations"],
        ["Hospitals and health systems", "Department Directors, Purchasing and Supply Chain leaders"],
      ],
    },
    {
      at: "afterExtra",
      id: "role-care-setting",
      kicker: "BY CARE SETTING",
      heading: "Healthcare email lists by care setting",
      intro: "Clean Rows builds healthcare email lists by care setting, including clinics, group practices, hospitals, home care, senior care and outpatient centers. We check each organization's own website for the settings you name.",
      subheading: "Care settings you can brief",
      columns: ["Care setting", "What these providers do", "What to say in your brief"],
      rows: [
        ["Clinics and group practices", "Outpatient visits and everyday care", "The specialties that count"],
        ["Hospitals", "Inpatient and emergency care", "The departments you sell to"],
        ["Home care", "Care in the patient's home", "Whether hospice providers count"],
        ["Senior care", "Assisted living and nursing homes", "Which types of facility count"],
        ["Outpatient centers", "Surgery, imaging or urgent care", "The center types you mean"],
      ],
      close: ["One organization can run several settings, so tell us how to treat it. You can add organization size, location and roles to any setting."],
    },
  ],
  useCasesTable: {
    intro: "Medical suppliers, health software companies, staffing firms and service providers can all brief the same kind of list with different roles and filters.",
    columns: ["Buyer type", "What you offer providers", "Roles to put in your brief", "Filters that matter"],
    rows: [
      ["Medical supply and equipment companies", "Supplies, devices or equipment", "Purchasing Managers and Practice Owners", "Care setting and size"],
      ["Health software and billing companies", "Scheduling, billing or records software", "Practice Administrators and Directors of Operations", "Care setting and size"],
      ["Healthcare staffing firms", "Clinical and admin staffing", "Administrators and Department Directors", "Care setting and location"],
      ["Facility services and training providers", "Cleaning, maintenance or staff training", "Directors of Operations", "Organization size and location"],
    ],
    notes: [
      "The healthcare email list holds business contact data from public B2B sources only. It never includes patient data or personal emails.",
      "See [lead lists for SaaS sales teams](/for/saas) or [B2B lead lists for recruiters](/for/recruitment).",
    ],
  },
  serviceSchema: serviceSchema(
    "Healthcare email list",
    "Healthcare email lists of practice owners, administrators and operations and purchasing leaders at care providers, built fresh to the buyer's brief by role, care setting, organization size and location from public B2B sources. Business contact data only. Emails checked with two verification tools and every healthcare email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/healthcare-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/physicians-email-list", "Physicians", "Doctors, practice owners and medical directors."],
    ["/lists/hospital-ceo-email-list", "Hospital CEOs", "Hospital CEOs, presidents and administrators."],
    ["/lists/ambulatory-surgery-centers-email-list", "Surgery centers", "ASC administrators, medical directors and owners."],
  ],
});

// ---------------------------------------------------------------------------
// 09i Chiropractors (recruiters template)
// ---------------------------------------------------------------------------
rolePages.push({
  key: "chiropractors",
  slug: "chiropractors-email-list",
  meta: {
    title: "Chiropractor Email List: 10,000 for $199 | Clean Rows",
    description:
      "A chiropractor email list built to your brief: clinic owners and chiropractors by care focus, clinic size and area, with verified emails. 10,000 for $199.",
    label: "Chiropractor email list",
    serviceName: "Chiropractor email list",
    audience: "Clinic software, equipment, marketing and billing companies selling to chiropractic clinics",
  },
  hero: {
    title: "Chiropractor email list",
    accent: "clinic owners and chiropractors",
    intro:
      "A chiropractor email list from Clean Rows gives you chiropractic clinic owners, chiropractors and clinic managers at the clinics you choose, with verified business emails and clinic details, plus LinkedIn URLs where found. We build it to the roles, clinic size, care focus and locations you set and the 10,000 contact package ($199) arrives as a CSV or Google Sheet in 24 hours.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "chiropractor_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["CO", "Clinic Owner, Chiropractor"],
      ["DC", "Associate Chiropractor"],
      ["CM", "Clinic Manager"],
    ],
    chips: ["Verified emails", "Clinic details"],
  },
  sample: { heading: "Sample rows from a chiropractor email list", intro: "Real rows with emails and phone numbers masked. Every chiropractor email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every chiropractic clinic contact list",
    intro: fieldsIntro,
    titleExample: "Clinic Owner",
    titleNote: "Every row, checked against your chiropractic title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which chiropractic roles a chiropractor email list can cover",
    intro:
      "Most chiropractic clinics are small, so the owner is usually the buyer. Larger clinics and groups add clinic managers who run billing, scheduling and suppliers. Your brief sets the roles and we match the titles before research starts.",
    rows: [
      ["Clinic Owner, Owner Chiropractor", "Owns the clinic and signs off spend", "Always, for anything that changes how the clinic runs"],
      ["Chiropractor, Associate Chiropractor", "Treats patients and often influences purchases", "You sell equipment, products or continuing education"],
      ["Clinic Manager, Office Manager", "Runs billing, scheduling and suppliers", "You sell clinic software, billing or supplies"],
      ["Multi Clinic Owner, Group Director", "Runs several clinics", "You sell to groups that buy for many sites"],
      ["Sports Chiropractor", "Focuses on athletes and sports injuries", "You sell sports care products or programs"],
      ["Chiropractic Marketing Lead", "Runs patient growth at larger clinics", "You sell marketing or patient communication tools"],
    ],
    closing:
      "Tell us which rows you want and whether associate chiropractors count. We match each clinic by its own website. An owner list and a clinic manager list can come from one order with two title rules.",
  },
  count: {
    heading: "How many chiropractor contacts can you get?",
    p1: "We do not sell a fixed file of chiropractors, so there is no standard size. Location and clinic size change the count most: multi clinic owners in a few cities return far fewer rows than all clinic owners across a large region.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "CHIROPRACTOR LISTS",
    heading: "A chiropractor email list for clinic software, equipment and marketing companies",
    paragraphs: [
      "Clinic software and billing companies use the list to reach clinic owners and the managers who run the front office. Equipment and supplement companies use it to reach owners and chiropractors who choose the products they use with patients.",
      "Marketing agencies, continuing education providers and practice coaches use the same list to reach owners who want to grow a clinic. It contains business contact data from public B2B sources only; removal requests are always honored.",
      "Selling to medical practices too? See the [physicians email list](/lists/physicians-email-list). Selling to other care providers? See the [healthcare email list](/lists/healthcare-email-list). See the [packages](#packages) further down or the full [pricing page](/pricing).",
    ],
  },
  filters: {
    heading: "Chiropractic clinic filters you set",
    rows: [
      ["Role", "Clinic owners, chiropractors, clinic managers or group directors"],
      ["Care focus", "Family care, sports care, rehabilitation or wellness, as each clinic lists it"],
      ["Clinic size", "Single chiropractor clinics or larger clinics, set by employee band"],
      ["Clinic type", "Independent clinics or multi clinic groups"],
      ["Location", "The areas the clinics serve"],
      ["Exclusions", "Current customers, open deals or any clinics to leave out"],
    ],
  },
  built: {
    heading: "How each chiropractor list is built",
    steps: builtSteps(["Brief", "You send the roles, care focus, clinic sizes, locations and any clinics to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Chiropractor email list pricing",
    lead: "The 10,000 contact package costs $199, which is $19.90 per 1,000. You pay once. There are no seats, no subscription and no credits.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the chiropractor email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a chiropractic list",
  },
  prebuilt: {
    heading: "Prebuilt chiropractor database or a list built to your brief",
    intro: "Chiropractic clinic contacts are sold as prebuilt databases and as lists researched for one order. Here is how the two differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can be enough when you want every clinic in a broad region. When your offer only suits multi clinic groups or one care focus, a list built to your brief keeps every row relevant. Not sure a list suits you better than a platform? Our page on [subscription or pay per list](/compare/b2b-data-subscriptions) sets out the trade offs.",
  },
  useCases: {
    heading: "Who uses a chiropractor email list",
    rows: [
      ["Clinic software and billing companies", "Reach clinic owners and managers. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Equipment and supplement companies", "Reach owners and chiropractors who choose products."],
      ["Marketing agencies and practice coaches", "Find clinics that want more patients. See [B2B lead lists for agencies](/for/agencies)."],
      ["Continuing education providers", "Reach chiropractors by care focus."],
    ],
    tipsHeading: "How to get replies from chiropractors",
    tips: [
      "Name the care focus or the clinic size in the first line.",
      "Lead with patient visits, time saved or simpler billing.",
      "Write to owners about the clinic and to managers about the front office.",
      "Keep it short and make one clear ask.",
      "Send one follow up first and test more with your own chiropractor contacts.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a chiropractor email list?", "A chiropractor email list is a file of clinic owners, chiropractors and clinic managers with names, titles, verified business emails and clinic details. Clinic software, equipment and marketing companies use it for outreach. Clean Rows builds each list fresh to the roles and locations you choose."],
    ["Can I target clinic owners only?", "Yes. Ask for clinic owners and we only include the owner at each clinic. Associate chiropractors and managers are left out unless you add them."],
    ["Can I filter by care focus?", "Yes. Choose family care, sports care, rehabilitation or wellness and we check each clinic's own website for that focus. Clinics that list several can be included or left out."],
    ["Does the chiropractor email list include patient data?", "No. The chiropractor email list holds business contact data from public B2B sources only. It never includes patient data or personal emails. We do not verify licenses."],
    ["How fresh is the data?", "Each chiropractor email list is researched when you order, not pulled from a stored file. Two verification tools check each email and a person reads the chiropractor email list before it ships."],
    ["How much does a chiropractor email list cost?", "The 10,000 contact package costs $199 at Clean Rows, paid once. The 50,000 package is $799 and anything from 100,000 up is quoted. Nothing renews and nothing is billed per seat."],
  ],
  closing: {
    heading: "Get a chiropractor email list sample built to your brief",
    body: "Send the roles, care focus, clinic sizes and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.",
    crossLink: "Selling to physical therapy clinics too? See the [physical therapist email list](/lists/physical-therapists-email-list). Selling to other care providers? See the [healthcare email list](/lists/healthcare-email-list).",
  },
  preview: {
    heading: "How a chiropractor list row is laid out",
    fileName: "chiropractor_email_list.csv",
    rows: [
      ["BF", "B•••• F•••••", "Clinic Owner · Family chiropractic", "b•••••@••••••.com"],
      ["NW", "N•••• W•••••", "Chiropractor · Sports care", "n•••••@••••••.com"],
      ["AT", "A•••• T•••••", "Clinic Manager · Rehabilitation clinic", "a•••••@••••••.com"],
      ["KO", "K•••• O•••••", "Multi Clinic Owner · Wellness clinics", "k•••••@••••••.com"],
      ["MS", "M•••• S•••••", "Associate Chiropractor · Family chiropractic", "m•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterTitles",
      id: "role-clinic-size",
      kicker: "BY CLINIC SIZE",
      heading: "Which roles to ask for by clinic size",
      intro: "Match the role to the size of the clinic, because the person who buys changes as a clinic grows. Adjust the rows to fit your offer before you send the brief.",
      columns: ["Clinic size", "Roles to start with"],
      rows: [
        ["Single chiropractor clinics", "Clinic Owners"],
        ["Larger clinics", "Clinic Owners and Clinic Managers"],
        ["Multi clinic groups", "Group Directors and Multi Clinic Owners"],
      ],
    },
    {
      at: "afterExtra",
      id: "role-chiro-focus",
      kicker: "BY CARE FOCUS",
      heading: "Chiropractor email lists by care focus",
      intro: "Clean Rows builds chiropractor email lists by care focus, including family care, sports care, rehabilitation and wellness. We check each clinic's own website for the focus you name.",
      subheading: "Care focus areas you can brief",
      columns: ["Care focus", "What these clinics do", "What to say in your brief"],
      rows: [
        ["Family care", "Everyday care for all ages", "Whether pediatric care matters"],
        ["Sports care", "Care for athletes and sports injuries", "Whether team or event work counts"],
        ["Rehabilitation", "Recovery after injury or surgery", "Whether clinics with physical therapy count"],
        ["Wellness", "Ongoing care and prevention", "Whether clinics that sell memberships count"],
      ],
      close: ["One clinic can list several of these, so tell us how to treat it. You can add clinic size, location and roles to any focus."],
    },
  ],
  useCasesTable: {
    intro: "Clinic software companies, equipment sellers, marketing agencies and education providers can all brief the same kind of list with different roles and filters.",
    columns: ["Buyer type", "What you offer clinics", "Roles to put in your brief", "Filters that matter"],
    rows: [
      ["Clinic software and billing companies", "Scheduling, notes or billing software", "Clinic Owners and Clinic Managers", "Clinic size"],
      ["Equipment and supplement companies", "Tables, devices or supplements", "Clinic Owners and Chiropractors", "Care focus"],
      ["Marketing agencies and practice coaches", "Patient growth and clinic coaching", "Clinic Owners", "Location and clinic size"],
      ["Continuing education providers", "Courses and seminars", "Chiropractors and Clinic Owners", "Care focus"],
    ],
    notes: [
      "The chiropractor email list holds business contact data from public B2B sources only. It never includes patient data or personal emails.",
      "See [lead lists for SaaS sales teams](/for/saas) or [B2B lead lists for agencies](/for/agencies).",
    ],
  },
  serviceSchema: serviceSchema(
    "Chiropractor email list",
    "Chiropractor and chiropractic clinic owner email lists built fresh to the buyer's brief by role, care focus, clinic size and location from public B2B sources. Business contact data only. Emails checked with two verification tools and every chiropractor email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/chiropractors-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/physical-therapists-email-list", "Physical therapists", "Clinic owners, clinic directors and physical therapists."],
    ["/lists/physicians-email-list", "Physicians", "Doctors, practice owners and medical directors."],
    ["/lists/healthcare-email-list", "Healthcare providers", "Administrators and purchasing leaders at care providers."],
  ],
});

// ---------------------------------------------------------------------------
// 09j Nurses (recruiters template)
// ---------------------------------------------------------------------------
rolePages.push({
  key: "nurses",
  slug: "nurses-email-list",
  meta: {
    title: "Nurses Email List with Verified Business Emails | Clean Rows",
    description:
      "Nurses email list built to your brief: nurse managers, directors of nursing, nurse practitioners and charge nurses. Business emails only. 10,000 for $199.",
    label: "Nurses email list",
    serviceName: "Nurses email list",
    audience: "Healthcare staffing, education, software and supply companies selling to nursing leaders",
  },
  hero: {
    title: "Nurses email list",
    accent: "nursing leaders and nurse practitioners",
    intro:
      "A nurses email list from Clean Rows gives you nurse managers, directors of nursing, nurse practitioners and charge nurses at the hospitals, clinics and care providers you choose, with verified business emails and employer details, plus LinkedIn URLs where found. We build it to the roles, care settings, organization size and locations you set and send 10,000 contacts for $199 as a CSV or Google Sheet within 24 hours.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "nurses_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["DN", "Director of Nursing"],
      ["NM", "Nurse Manager"],
      ["NP", "Nurse Practitioner"],
    ],
    chips: ["Business emails only", "Care settings"],
  },
  sample: { heading: "Sample rows from a nurses email list", intro: "Real rows with emails and phone numbers masked. Every nurses email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every nursing contact list",
    intro: fieldsIntro,
    titleExample: "Director of Nursing",
    titleNote: "Every row, checked against your nursing title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which nursing roles a nurses email list can cover",
    intro:
      "Nursing leaders run units, staff schedules and the products their teams use every day. Directors of nursing buy for a whole site, nurse managers for a unit and nurse practitioners often run their own patient panels. Name the roles you want and we match the titles to your brief before research starts.",
    rows: [
      ["Chief Nursing Officer, Director of Nursing", "Leads nursing across a site", "You sell staffing, training or nursing programs"],
      ["Nurse Manager, Unit Manager", "Runs a unit and its staff", "You sell scheduling, supplies or unit tools"],
      ["Nurse Practitioner", "Diagnoses and treats patients, often with prescribing rights", "You sell clinical products, education or practice services"],
      ["Charge Nurse, Clinical Nurse Lead", "Leads a shift on a unit", "You sell training or workflow tools for nursing teams"],
      ["Nurse Educator", "Trains and onboards nursing staff", "You sell courses, simulation or certification programs"],
      ["Home Health or Senior Care Nursing Director", "Leads nursing at home care or senior care providers", "You sell to home and senior care"],
    ],
    closing:
      "Tell us which rows you want and which care settings count. Every contact is reached at a business email; we never include personal emails. A director list and a nurse practitioner list can come from one order with two title rules.",
  },
  count: {
    heading: "How many nursing contacts can you get?",
    p1: "We do not sell a fixed file of nurses, so there is no standard size. Business emails are found for fewer clinical staff than for managers, so role and care setting change the count most. Directors of nursing in a few areas return far fewer rows than nurse managers across a large region.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "NURSING LISTS",
    heading: "A nurses email list for healthcare staffing, education and software companies",
    paragraphs: [
      "Healthcare staffing firms use the list to reach directors of nursing and nurse managers who need to fill shifts. Nursing education and certification providers use it to reach educators and nurse leaders who choose training for their teams.",
      "Software and supply companies use the same list to reach nurse managers who run units. Practice services firms use it to reach nurse practitioners. The [nurse practitioners email list](/lists/nurse-practitioners-email-list) covers NPs by focus area. The nurses email list is business contact data from public B2B sources and anyone can ask to be removed.",
      "Selling to the wider care provider? See the [healthcare email list](/lists/healthcare-email-list). Selling to doctors? See the [physicians email list](/lists/physicians-email-list). Packages are in the [pricing section](#packages) below and on the [B2B lead list pricing page](/pricing).",
    ],
  },
  filters: {
    heading: "Nursing filters you set",
    rows: [
      ["Role", "Chief nursing officers, directors of nursing, nurse managers, nurse practitioners, charge nurses or nurse educators"],
      ["Care setting", "Hospitals, clinics, home care, senior care or outpatient centers"],
      ["Specialty", "Units or specialties people list in their title, such as ICU, pediatrics or oncology"],
      ["Organization size", "Small clinics or larger hospitals, set by employee band"],
      ["Location", "The areas the employers serve"],
      ["Exclusions", "Current customers, open deals or any organizations to leave out"],
    ],
  },
  built: {
    heading: "How each nurses list is built",
    steps: builtSteps(["Brief", "You send the roles, care settings, specialties, organization sizes, locations and any organizations to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Nurses email list pricing",
    lead: "The 10,000 contact package costs $199, which is $19.90 per 1,000. You pay once. No seats, subscriptions or credits are involved.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the nurses email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a nursing list",
  },
  prebuilt: {
    heading: "Prebuilt nurse database or a list built to your brief",
    intro: "Nursing contacts are sold as prebuilt databases and as lists researched for one order. Here is how the two differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can be enough when you want every nurse in a broad category. When your offer only suits nursing leaders in one care setting, a list built to your brief keeps every row relevant. Comparing this with a data platform? Read [B2B data subscription or pay per list](/compare/b2b-data-subscriptions) for the comparison.",
  },
  useCases: {
    heading: "Who uses a nurses email list",
    rows: [
      ["Healthcare staffing firms", "Reach directors of nursing and nurse managers. See [B2B lead lists for recruiters](/for/recruitment)."],
      ["Nursing education providers", "Reach nurse educators and nursing leaders."],
      ["Software and supply companies", "Reach nurse managers who run units. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Practice services firms", "Reach nurse practitioners."],
    ],
    tipsHeading: "How to get replies from nursing leaders",
    tips: [
      "Name the unit or care setting in the first line.",
      "Lead with staff time, shift coverage or patient care.",
      "Keep it short.",
      "Make one clear ask.",
      "Start with one follow up and test more on your own audience.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a nurses email list?", "A nurses email list is a file of nurse managers, directors of nursing, nurse practitioners and charge nurses with names, titles, verified business emails and employer details. Healthcare staffing, education and software companies use it for outreach. Clean Rows builds each nurses email list fresh to the roles and care settings you choose."],
    ["Do you include nurse practitioners?", "Yes. Ask for nurse practitioners and we include people who list that title at a clinic, hospital or practice. You can order them alone or with nursing leaders, using two title rules in one order."],
    ["Do you include personal emails?", "No. Every contact is reached at a business email from public B2B sources. We never include personal emails, so some clinical staff without a public business email are not on the list."],
    ["Can I filter by specialty?", "Yes, where people name it in their title, such as ICU, pediatrics or oncology. You can also filter by care setting and organization size."],
    ["Do you verify nursing licenses?", "No. We match each person by the title and employer they list in public sources. Licenses and credentials are not checked and every removal request is honored."],
    ["How much does a nurses email list cost?", "Your nurses email list at 10,000 contacts is $199, paid once. 50,000 contacts cost $799 and 100,000 or more get a custom quote. There are no seats or subscriptions."],
  ],
  closing: {
    heading: "Get a nurses email list sample built to your brief",
    body: "Send the roles, care settings and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.",
    crossLink: "Selling to nurse practitioners? See the [nurse practitioners email list](/lists/nurse-practitioners-email-list). Selling to doctors? See the [physicians email list](/lists/physicians-email-list).",
  },
  preview: {
    heading: "How a nursing list row is laid out",
    fileName: "nurses_email_list.csv",
    rows: [
      ["CJ", "C•••• J•••••", "Director of Nursing · Senior care", "c•••••@••••••.com"],
      ["RE", "R•••• E•••••", "Nurse Manager · ICU", "r•••••@••••••.com"],
      ["AM", "A•••• M•••••", "Nurse Practitioner · Family practice", "a•••••@••••••.com"],
      ["TK", "T•••• K•••••", "Charge Nurse · Emergency department", "t•••••@••••••.com"],
      ["PL", "P•••• L•••••", "Nurse Educator · Hospital", "p•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterTitles",
      id: "role-nursing-setting",
      kicker: "BY CARE SETTING",
      heading: "Which nursing roles to ask for by care setting",
      intro: "Match the role to the care setting, because the person who decides changes with it. Start from these rows and edit them to match your offer.",
      columns: ["Care setting", "Roles to start with"],
      rows: [
        ["Hospitals", "Chief Nursing Officers, Directors of Nursing and Nurse Managers"],
        ["Clinics and practices", "Nurse Practitioners and Nurse Managers"],
        ["Home care and senior care", "Directors of Nursing"],
      ],
    },
    {
      at: "afterExtra",
      id: "role-nursing-roles",
      kicker: "BY ROLE",
      heading: "Nurses email lists by role",
      intro: "Clean Rows builds nurses email lists by role, including directors of nursing, nurse managers, nurse practitioners, charge nurses and nurse educators. We match each person by the title they list.",
      subheading: "Nursing roles you can brief",
      columns: ["Role", "What they do", "What to say in your brief"],
      rows: [
        ["Directors of nursing", "Lead nursing across a site", "The care settings that count"],
        ["Nurse managers", "Run a unit and its staff", "The units or specialties you want"],
        ["Nurse practitioners", "Treat patients, often with prescribing rights", "The practice types you want"],
        ["Charge nurses", "Lead a shift on a unit", "Whether clinical nurse leads count"],
        ["Nurse educators", "Train and onboard staff", "Whether clinical educators count"],
      ],
      close: ["People can hold more than one of these titles, so tell us how to treat them. You can add care setting, location and organization size to any role."],
    },
  ],
  useCasesTable: {
    intro: "Staffing firms, education providers, software companies and practice services firms can all brief the same kind of list with different roles and filters.",
    columns: ["Buyer type", "What you offer nurses", "Roles to put in your brief", "Filters that matter"],
    rows: [
      ["Healthcare staffing firms", "Shift and contract staffing", "Directors of Nursing and Nurse Managers", "Care setting and location"],
      ["Nursing education providers", "Courses and certifications", "Nurse Educators and Directors of Nursing", "Care setting"],
      ["Software and supply companies", "Unit tools, scheduling or supplies", "Nurse Managers", "Specialty and organization size"],
      ["Practice services firms", "Billing, marketing or practice support", "Nurse Practitioners", "Practice type and location"],
    ],
    notes: [
      "Every contact is reached at a business email from public B2B sources. The nurses email list holds no personal emails and no patient data.",
      "See [B2B lead lists for recruiters](/for/recruitment) or [lead lists for SaaS sales teams](/for/saas).",
    ],
  },
  serviceSchema: serviceSchema(
    "Nurses email list",
    "Nurse manager, director of nursing, nurse practitioner and charge nurse email lists built fresh to the buyer's brief by role, care setting, organization size and location from public B2B sources. Business emails only. Emails checked with two verification tools and every nurses email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/nurses-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/nurse-practitioners-email-list", "Nurse practitioners", "NPs by focus area and practice type."],
    ["/lists/healthcare-email-list", "Healthcare providers", "Administrators and purchasing leaders at care providers."],
    ["/lists/hospital-ceo-email-list", "Hospital CEOs", "Hospital CEOs, presidents and administrators."],
  ],
});

// ---------------------------------------------------------------------------
// 09k Physicians (recruiters template)
// ---------------------------------------------------------------------------
rolePages.push({
  key: "physicians",
  slug: "physicians-email-list",
  meta: {
    title: "Physicians Email List: Doctors by Specialty | Clean Rows",
    description:
      "A physicians email list built to your brief: doctors, practice owners and medical directors by specialty, practice size and location. 10,000 for $199.",
    label: "Physicians email list",
    serviceName: "Physicians email list",
    audience: "Medical device, health software, pharma and practice services companies selling to doctors",
  },
  hero: {
    title: "Physicians email list",
    accent: "doctors, practice owners and medical directors",
    intro:
      "A physicians email list from Clean Rows gives you doctors, physician practice owners and medical directors at the practices, clinics and hospitals you choose, with verified business emails and practice details, plus LinkedIn URLs where found. We build it to the specialties, roles, practice size and locations you set and deliver 10,000 contacts for $199 as a CSV or Google Sheet in 24 hours.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "physicians_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["PO", "Physician Practice Owner"],
      ["MD", "Medical Director"],
      ["FP", "Family Physician"],
    ],
    chips: ["Verified emails", "Specialties"],
  },
  sample: { heading: "Sample rows from a physicians email list", intro: "Real rows with emails and phone numbers masked. Every physicians email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every physician contact list",
    intro: fieldsIntro,
    titleExample: "Medical Director",
    titleNote: "Every row, checked against your physician title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which physician roles a physicians email list can cover",
    intro:
      "Who buys depends on where the doctor works. Practice owners decide at independent practices, medical directors set clinical programs at groups and facilities and employed physicians often influence the products their teams use. You choose the roles and we match the titles to your brief before research starts.",
    rows: [
      ["Physician Practice Owner, Managing Partner", "Owns the practice and signs off spend", "You sell practice services, software or equipment"],
      ["Medical Director, Chief Medical Officer", "Leads clinical programs for a group or facility", "You sell clinical programs, devices or services"],
      ["Physician, Doctor", "Treats patients in a practice or hospital", "You sell clinical products, education or research"],
      ["Specialist, such as Cardiologist or Dermatologist", "Treats patients in one specialty", "You sell to one specialty"],
      ["Department Chair, Section Chief", "Leads a department at a hospital", "You sell to hospital departments"],
      ["Hospitalist, Urgent Care Physician", "Works in hospital or urgent care settings", "You sell to acute care settings"],
    ],
    closing:
      "Tell us which rows you want and which specialties count. A practice owner list and a medical director list can come from one order with two title rules.",
  },
  count: {
    heading: "How many physician contacts can you get?",
    p1: "We do not sell a fixed file of doctors, so there is no standard size. Specialty and role change the count most: practice owners in one specialty in a few areas return far fewer rows than all employed physicians across a large region.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "DOCTOR LISTS",
    heading: "A physicians email list and doctors email list for device, software and pharma companies",
    paragraphs: [
      "Medical device companies use it to reach the specialists who use their products. Health software companies use it to reach practice owners and medical directors who choose systems.",
      "Pharma and biotech teams use the same list for medical education outreach. Practice services firms use it to reach owners of independent practices. Only business contact data from public B2B sources goes in the physicians email list and removal requests are honored.",
      "Selling to one specialty? See the [general practitioners](/lists/general-practitioners-email-list), [surgeons](/lists/surgeons-email-list), [orthopedic surgeons](/lists/orthopedic-surgeons-email-list), [plastic surgeons](/lists/plastic-surgeons-email-list) and [ophthalmologist](/lists/ophthalmologists-email-list) email lists. Selling to nursing leaders? See the [nurses email list](/lists/nurses-email-list). Compare sizes in the [packages section](#packages) or on our [pricing page](/pricing).",
    ],
  },
  filters: {
    heading: "Physician filters you set",
    rows: [
      ["Specialty", "Family medicine, internal medicine, cardiology, dermatology, orthopedics, pediatrics or any specialty the doctor lists"],
      ["Role", "Practice owners, medical directors, physicians or department chairs"],
      ["Practice type", "Independent practices, group practices or hospitals"],
      ["Practice size", "Solo practices or larger groups, set by employee band"],
      ["Location", "The areas the practices serve"],
      ["Exclusions", "Current customers, open deals or any practices to leave out"],
    ],
  },
  built: {
    heading: "How each physicians list is built",
    steps: builtSteps(["Brief", "You send the specialties, roles, practice types and sizes, locations and any practices to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Physicians email list pricing",
    lead: "The 10,000 contact package costs $199, which is $19.90 per 1,000. You pay once. Nothing is billed per seat, per month or per credit.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the physicians email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a physician list",
  },
  prebuilt: {
    heading: "Prebuilt doctor database or a list built to your brief",
    intro: "Physician contacts are sold as prebuilt databases and as lists researched for one order. Here is how the two differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can be enough when you want every doctor in a broad category. When your offer only suits one specialty or practice owners, a list built to your brief keeps every row relevant. Thinking about a data platform instead? See [B2B data subscription or pay per list](/compare/b2b-data-subscriptions).",
  },
  useCases: {
    heading: "Who uses a physicians email list",
    rows: [
      ["Medical device companies", "Reach the specialists who use your products."],
      ["Health software companies", "Reach practice owners and medical directors. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Pharma and biotech teams", "Reach doctors for medical education outreach."],
      ["Practice services firms", "Reach owners of independent practices."],
    ],
    tipsHeading: "How to get replies from physicians",
    tips: [
      "Name the specialty in the first line.",
      "Lead with patient outcomes, time saved or simpler work.",
      "Write to owners about the practice and to medical directors about programs.",
      "Keep it short and make one clear ask.",
      "Try one follow up, then test further steps on your own physicians contacts.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a physicians email list?", "A physicians email list is a file of doctors, practice owners and medical directors with names, titles, verified business emails and practice details. Medical device, health software and pharma teams use it for outreach. Clean Rows builds each physicians email list fresh to the specialties and roles you choose."],
    ["Can I filter by specialty?", "Yes. Choose any specialty the doctor lists (such as family medicine, cardiology or dermatology) and we check each practice's own website or the doctor's title. You can add role, practice size and location."],
    ["Do you verify medical licenses?", "No. We match each doctor by the title and practice they list in public sources. We do not check licenses or credentials and the list holds business contact data only."],
    ["How fresh is the data?", "We research the physicians email list after you order instead of exporting an old file. Each address is verified twice and the physicians email list gets a human review before delivery."],
    ["How much does a physicians email list cost?", "10,000 contacts on your physicians email list cost $199, paid once. Larger orders are $799 for 50,000 contacts, with a custom quote from 100,000. You never pay for seats or a subscription."],
  ],
  closing: {
    heading: "Get a physicians email list sample built to your brief",
    body: "Send the specialties, roles, practice sizes and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.",
    crossLink: "Selling to primary care doctors? See the [general practitioners email list](/lists/general-practitioners-email-list). Selling to neurology practices? See the [neurologist email list](/lists/neurologists-email-list). Selling to surgeons? See the [surgeons email list](/lists/surgeons-email-list).",
  },
  preview: {
    heading: "How a physician list row is laid out",
    fileName: "physicians_email_list.csv",
    rows: [
      ["EB", "E•••• B•••••", "Physician Practice Owner · Family medicine", "e•••••@••••••.com"],
      ["HR", "H•••• R•••••", "Medical Director · Urgent care", "h•••••@••••••.com"],
      ["VS", "V•••• S•••••", "Cardiologist · Cardiology group", "v•••••@••••••.com"],
      ["OD", "O•••• D•••••", "Dermatologist · Independent practice", "o•••••@••••••.com"],
      ["WN", "W•••• N•••••", "Department Chair · Orthopedics", "w•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterTitles",
      id: "role-practice-setting",
      kicker: "BY PRACTICE TYPE",
      heading: "Which physician roles to ask for by practice type",
      intro: "Match the role to the type of practice, because the person who decides changes with it. Treat it as a first draft of your title rules and change it to suit what you sell.",
      columns: ["Practice type", "Roles to start with"],
      rows: [
        ["Independent practices", "Physician Practice Owners"],
        ["Group practices", "Managing Partners and Medical Directors"],
        ["Hospitals", "Department Chairs and Medical Directors"],
      ],
    },
    {
      at: "afterExtra",
      id: "role-physician-specialty",
      kicker: "BY SPECIALTY",
      heading: "Physician email lists by specialty",
      intro: "Clean Rows builds physician email lists by specialty, including family medicine, internal medicine, cardiology, dermatology, orthopedics and pediatrics. We check each practice's own website or the doctor's title for the specialties you name.",
      subheading: "Specialties you can brief",
      columns: ["Specialty", "What these doctors treat", "What to say in your brief"],
      rows: [
        ["Family and internal medicine", "Everyday care for adults and families", "Whether urgent care doctors count"],
        ["Cardiology", "Heart conditions", "Whether hospital based doctors count"],
        ["Dermatology", "Skin conditions", "Whether cosmetic practices count"],
        ["Orthopedics", "Bones, joints and injuries", "Whether sports medicine counts"],
        ["Pediatrics", "Care for children", "Whether group practices only"],
      ],
      close: ["A practice can list several specialties, so tell us how to treat it. You can add role, practice size and location to any specialty."],
    },
  ],
  useCasesTable: {
    intro: "Device makers, software companies, pharma teams and practice services firms can all brief the same kind of list with different roles and filters.",
    columns: ["Buyer type", "What you offer doctors", "Roles to put in your brief", "Filters that matter"],
    rows: [
      ["Medical device companies", "Devices and equipment", "Specialists and Department Chairs", "Specialty"],
      ["Health software companies", "Records, scheduling or billing software", "Practice Owners and Medical Directors", "Practice type and size"],
      ["Pharma and biotech teams", "Medical education programs", "Physicians and Specialists", "Specialty and location"],
      ["Practice services firms", "Billing, marketing or practice support", "Physician Practice Owners", "Practice size and location"],
    ],
    notes: [
      "The physicians email list holds business contact data from public B2B sources only. It never includes patient data or personal emails.",
      "See [lead lists for SaaS sales teams](/for/saas) or [B2B lead lists for agencies](/for/agencies).",
    ],
  },
  serviceSchema: serviceSchema(
    "Physicians email list",
    "Physician, doctor, practice owner and medical director email lists built fresh to the buyer's brief by specialty, role, practice size and location from public B2B sources. Business contact data only. Emails checked with two verification tools and every physicians email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/physicians-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/general-practitioners-email-list", "General practitioners", "Family and primary care doctors and practice owners."],
    ["/lists/surgeons-email-list", "Surgeons", "Surgeons, chiefs of surgery and surgical practice owners."],
    ["/lists/nurse-practitioners-email-list", "Nurse practitioners", "NPs by focus area and practice type."],
  ],
});

// ---------------------------------------------------------------------------
// 09l Pharmaceutical sales representatives (recruiters template)
// ---------------------------------------------------------------------------
rolePages.push({
  key: "pharmaceutical-sales-reps",
  slug: "pharmaceutical-sales-reps-email-list",
  meta: {
    title: "Pharmaceutical Sales Representatives Email List | Clean Rows",
    description:
      "A pharmaceutical sales representatives email list built to your brief: pharma and biotech reps, territory and district managers. 10,000 for $199, one time.",
    label: "Pharmaceutical sales representatives email list",
    serviceName: "Pharmaceutical sales representatives email list",
    audience: "Sales training, recruiting, CRM and sales enablement companies selling to pharma sales teams",
  },
  hero: {
    title: "Pharmaceutical sales representatives email list",
    accent: "pharma and biotech sales teams",
    intro:
      "A pharmaceutical sales representatives email list from Clean Rows gives you pharma and biotech sales reps, territory managers and district managers at the companies you choose, with verified business emails and company details, plus LinkedIn URLs where found. We build it to the roles, therapy areas, company size and locations you set and the 10,000 contact package ($199) arrives as a CSV or Google Sheet in 24 hours.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "pharma_sales_reps_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["PS", "Pharma Sales Representative"],
      ["TM", "Territory Manager"],
      ["DM", "District Sales Manager"],
    ],
    chips: ["Verified emails", "Therapy areas"],
  },
  sample: { heading: "Sample rows from a pharmaceutical sales representatives email list", intro: "Real rows with emails and phone numbers masked. Every pharmaceutical sales representatives email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every pharma sales contact list",
    intro: fieldsIntro,
    titleExample: "Oncology Territory Manager",
    titleNote: "Every row, checked against your pharma sales title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which pharma sales roles a pharmaceutical sales representatives email list can cover",
    intro:
      "Pharma sales teams have clear levels. Reps and territory managers sell in the field, district and regional managers lead those reps and sales training and operations leaders choose the tools and programs. You choose the roles and we match the titles to your brief before research starts.",
    rows: [
      ["Pharmaceutical Sales Representative, Specialty Sales Rep", "Calls on doctors and clinics in a territory", "You sell field tools, training or recruiting services"],
      ["Territory Manager, Account Manager", "Owns a territory or key accounts", "You sell account planning or field tools"],
      ["District Sales Manager, Regional Sales Manager", "Leads a team of reps", "You sell coaching, training or team tools"],
      ["Sales Training Manager", "Trains and certifies the field team", "You sell training programs or learning tools"],
      ["Sales Operations Manager, Commercial Operations", "Runs CRM, data and territory planning", "You sell CRM, data or analytics"],
      ["Biotech Sales Representative", "Sells specialty or biotech products", "You sell to biotech field teams"],
    ],
    closing:
      "Tell us which rows you want and which therapy areas count. Medical science liaisons can be added as a separate rule. A rep list and a district manager list can come from one order with two title rules.",
  },
  count: {
    heading: "How many pharma sales contacts can you get?",
    p1: "We do not sell a fixed file of pharma reps, so there is no standard size. Role and therapy area change the count most: district managers in one therapy area return far fewer rows than all field reps across a large region.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "PHARMA SALES LISTS",
    heading: "A pharmaceutical sales representatives email list for training, recruiting and CRM companies",
    paragraphs: [
      "Sales training and coaching companies use the list to reach district managers and training leaders who choose programs for the field team. Recruiters use it to approach reps and managers at their work address about a new role.",
      "CRM, data and sales enablement companies use the same list to reach sales operations leaders and the managers who run territories. Every contact is reached at a business email from public B2B sources and we honor removal requests.",
      "Selling to the doctors these reps call on? See the [physicians email list](/lists/physicians-email-list). Selling to sales leaders in other industries? See the [VP of Sales email list](/lists/vp-of-sales-email-list). See the [packages](#packages) further down or the full [pricing page](/pricing).",
    ],
  },
  filters: {
    heading: "Pharma sales filters you set",
    rows: [
      ["Role", "Sales reps, territory managers, district and regional managers, sales training or sales operations"],
      ["Therapy area", "Oncology, cardiology, neurology, immunology or any area people list in their title"],
      ["Company type", "Pharma, biotech or medical device companies"],
      ["Company size", "Small biotechs or larger companies, set by employee band"],
      ["Location", "The territories or regions people cover"],
      ["Exclusions", "Current customers, open deals or any companies to leave out"],
    ],
  },
  built: {
    heading: "How each pharma sales list is built",
    steps: builtSteps(["Brief", "You send the roles, therapy areas, company types and sizes, locations and any companies to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Pharmaceutical sales representatives email list pricing",
    lead: "The 10,000 contact package costs $199, which is $19.90 per 1,000. You pay once. There are no seats, no subscription and no credits.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the pharmaceutical sales representatives email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a pharma sales list",
  },
  prebuilt: {
    heading: "Prebuilt pharma rep database or a list built to your brief",
    intro: "Pharma sales contacts are sold as prebuilt databases and as lists researched for one order. Here is how the two differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can be enough when you want every rep in a broad category. When your offer only suits district managers in one therapy area, a list built to your brief keeps every row relevant. Not sure a list suits you better than a platform? Our page on [subscription or pay per list](/compare/b2b-data-subscriptions) sets out the trade offs.",
  },
  useCases: {
    heading: "Who uses a pharmaceutical sales representatives email list",
    rows: [
      ["Sales training and coaching companies", "Reach district managers and training leaders."],
      ["Recruiters", "Approach reps and managers about new roles. See [B2B lead lists for recruiters](/for/recruitment)."],
      ["CRM and sales enablement companies", "Reach sales operations leaders. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Data and analytics providers", "Reach commercial operations teams."],
    ],
    tipsHeading: "How to get replies from pharma sales teams",
    tips: [
      "Name the therapy area or territory in the first line.",
      "Lead with time in the field, call quality or quota.",
      "Write to managers about the team and to reps about their own territory.",
      "Keep it short and make one clear ask.",
      "Send one follow up first and test more with your own pharmaceutical sales representatives contacts.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a pharmaceutical sales representatives email list?", "A pharmaceutical sales representatives email list is a file of pharma and biotech sales reps, territory managers and district managers with names, titles, verified business emails and company details. Sales training, recruiting and CRM companies use it for outreach. Clean Rows builds each list fresh to the roles and therapy areas you choose."],
    ["Can I target district managers only?", "Yes. Ask for district and regional sales managers and we leave reps out. You can narrow further by therapy area and company size."],
    ["Can I filter by therapy area?", "Yes, where people name it in their title, such as oncology or neurology. You can also filter by company type and size."],
    ["Do you include biotech and medical device reps?", "Yes, when you ask for them. We add biotech and medical device sales titles as a separate rule in the same order."],
    ["How fresh is the data?", "Each pharmaceutical sales representatives email list is researched when you order, not pulled from a stored file. Two verification tools check each email and a person reads the pharmaceutical sales representatives email list before it ships. Reps move between companies, so plan to use the list soon after it arrives."],
    ["How much does a pharmaceutical sales representatives email list cost?", "The 10,000 contact package costs $199 at Clean Rows, paid once. The 50,000 package is $799 and anything from 100,000 up is quoted. Nothing renews and nothing is billed per seat."],
  ],
  closing: {
    heading: "Get a pharmaceutical sales representatives email list sample built to your brief",
    body: "Send the roles, therapy areas, company sizes and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.",
    crossLink: "Selling to the doctors these reps call on? See the [physicians email list](/lists/physicians-email-list). Selling to the pharmacists who dispense? See the [pharmacist email list](/lists/pharmacists-email-list).",
  },
  preview: {
    heading: "How a pharma sales list row is laid out",
    fileName: "pharma_sales_reps_email_list.csv",
    rows: [
      ["JR", "J•••• R•••••", "Pharmaceutical Sales Representative · Primary care", "j•••••@••••••.com"],
      ["ML", "M•••• L•••••", "Territory Manager · Oncology", "m•••••@••••••.com"],
      ["SG", "S•••• G•••••", "District Sales Manager · Cardiology", "s•••••@••••••.com"],
      ["DH", "D•••• H•••••", "Specialty Sales Rep · Neurology", "d•••••@••••••.com"],
      ["AY", "A•••• Y•••••", "Sales Training Manager · Biotech", "a•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterTitles",
      id: "role-pharma-level",
      kicker: "BY WHAT YOU SELL",
      heading: "Which pharma sales roles to ask for by what you sell",
      intro: "Match the role to your offer, because reps, managers and operations teams buy different things. Use this as a starting title map and adjust it to your brief.",
      columns: ["What you sell", "Roles to start with"],
      rows: [
        ["Field tools and apps", "Sales Representatives and Territory Managers"],
        ["Training and coaching", "District Sales Managers and Sales Training Managers"],
        ["CRM, data and analytics", "Sales Operations and Commercial Operations leaders"],
      ],
    },
    {
      at: "afterExtra",
      id: "role-therapy-area",
      kicker: "BY THERAPY AREA",
      heading: "Pharma sales email lists by therapy area",
      intro: "Clean Rows builds pharma sales email lists by therapy area, including oncology, cardiology, neurology, immunology and primary care. We match each person by the title they list.",
      subheading: "Therapy areas you can brief",
      columns: ["Therapy area", "What these reps sell", "What to say in your brief"],
      rows: [
        ["Oncology", "Cancer treatments", "Whether specialty reps only"],
        ["Cardiology", "Heart and vascular treatments", "Whether device reps count"],
        ["Neurology", "Brain and nerve treatments", "Whether psychiatry counts"],
        ["Immunology", "Immune system treatments", "Whether dermatology counts"],
        ["Primary care", "Everyday prescription treatments", "Whether vaccine reps count"],
      ],
      close: ["Some people cover several areas, so tell us how to treat them. You can add role, company type and location to any area."],
    },
  ],
  useCasesTable: {
    intro: "Training companies, recruiters, CRM companies and data providers can all brief the same kind of list with different roles and filters.",
    columns: ["Buyer type", "What you offer pharma sales teams", "Roles to put in your brief", "Filters that matter"],
    rows: [
      ["Sales training and coaching companies", "Field training and certification", "District Sales Managers and Sales Training Managers", "Therapy area and company size"],
      ["Recruiters", "New roles for reps and managers", "Sales Representatives and District Sales Managers", "Therapy area and location"],
      ["CRM and sales enablement companies", "CRM, content or call planning tools", "Sales Operations Managers", "Company size"],
      ["Data and analytics providers", "Prescriber and territory data", "Commercial Operations leaders", "Company type and size"],
    ],
    notes: [
      "Each row carries a work email found in public B2B sources. The pharmaceutical sales representatives email list holds no personal emails.",
      "See [B2B lead lists for recruiters](/for/recruitment) or [lead lists for SaaS sales teams](/for/saas).",
    ],
  },
  serviceSchema: serviceSchema(
    "Pharmaceutical sales representatives email list",
    "Pharmaceutical and biotech sales rep, territory manager and district manager email lists built fresh to the buyer's brief by role, therapy area, company size and location from public B2B sources. Emails checked with two verification tools and every pharmaceutical sales representatives email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/pharmaceutical-sales-reps-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/pharmacists-email-list", "Pharmacists", "Pharmacy owners, managers and clinical pharmacists."],
    ["/lists/physicians-email-list", "Physicians", "Doctors, practice owners and medical directors."],
    ["/lists/medical-device-manufacturers-email-list", "Medical device makers", "Operations, quality, regulatory and sales leaders."],
  ],
});

// ---------------------------------------------------------------------------
// 09m CMO (recruiters template)
// ---------------------------------------------------------------------------
rolePages.push({
  key: "cmo",
  slug: "cmo-email-list",
  meta: {
    title: "CMO Email List: CMOs and VPs of Marketing | Clean Rows",
    description:
      "A CMO email list built to your brief: CMOs, VPs of marketing and heads of marketing by industry, company size and location. 10,000 contacts for $199.",
    label: "CMO email list",
    serviceName: "CMO email list",
    audience: "Martech, agency, media and data companies selling to marketing leaders",
  },
  hero: {
    title: "CMO email list",
    accent: "CMOs, VPs and heads of marketing",
    intro:
      "A CMO email list from Clean Rows gives you chief marketing officers, VPs of marketing and heads of marketing at the companies you choose, with verified business emails and company details, plus LinkedIn URLs where found. We build it to the titles, industries, company size and locations you set and the 10,000 contact package ($199) arrives as a CSV or Google Sheet in 24 hours.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "cmo_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["CM", "Chief Marketing Officer"],
      ["VM", "VP of Marketing"],
      ["HM", "Head of Marketing"],
    ],
    chips: ["Verified emails", "LinkedIn where found"],
  },
  sample: { heading: "Sample rows from a CMO email list", intro: "Real rows with emails and phone numbers masked. Every CMO email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every CMO contact list",
    intro: fieldsIntro,
    titleExample: "Chief Marketing Officer",
    titleNote: "Every row, checked against your marketing title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which marketing leader titles a CMO email list can cover",
    intro:
      "The top marketing title changes with company size. Large companies have a CMO, mid sized ones a VP of marketing and smaller ones a head of marketing who owns the whole budget. You choose the titles and we match them to your brief before research starts.",
    rows: [
      ["Chief Marketing Officer, CMO", "Owns marketing strategy and the budget", "You sell platforms, agencies or programs the whole team uses"],
      ["VP of Marketing, SVP of Marketing", "Runs the marketing team day to day", "You sell tools and services that need budget sign off"],
      ["Head of Marketing, Marketing Director", "Owns marketing at a smaller company", "You sell to mid sized and smaller companies"],
      ["VP of Demand Generation, Head of Growth", "Owns pipeline and paid channels", "You sell ads, intent data or lead generation"],
      ["VP of Brand, Head of Communications", "Owns brand, PR and content", "You sell PR, creative or content services"],
      ["Chief Growth Officer, Chief Revenue Officer", "Owns growth across marketing and sales", "You sell revenue tools or growth programs"],
    ],
    closing:
      "Pick the rows that fit and set how senior each title should be. Marketing managers are left out unless you ask. A CMO list for large companies and a head of marketing list for smaller ones can come from one order with two title rules.",
  },
  count: {
    heading: "How many CMO contacts can you get?",
    p1: "We do not sell a fixed file of marketing leaders, so there is no standard size. Company size changes the count most: CMOs at large companies in one industry return far fewer rows than heads of marketing at small companies across a large region.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "MARKETING LEADER LISTS",
    heading: "A CMO email list for martech, agencies and media sellers",
    paragraphs: [
      "Martech and data companies use the list to reach the marketing leaders who sign off platforms. Agencies use it to reach CMOs and heads of marketing who hire outside help. Media sellers use it to reach the leaders who own the budget.",
      "Event organizers and research firms use the same list to invite senior marketers. Company name, domain, size and location sit next to each verified email.",
      "Selling to the next level down? See the [marketing directors email list](/lists/marketing-director-email-list). Need every chief at once? Try the [C level executives email list](/lists/c-level-executives-email-list). See the [packages](#packages) further down or the full [pricing page](/pricing).",
    ],
  },
  filters: {
    heading: "Marketing leader filters you set",
    rows: [
      ["Title", "CMOs, VPs of marketing, heads of marketing, demand generation or brand leaders"],
      ["Industry", "One or many industries plus any sectors to leave out"],
      ["Company size", "Employee bands, for example 50 to 200 or 1,000 and above"],
      ["Location", "The locations of the companies or leaders you sell to"],
      ["Target accounts", "Your own list of company names or domains to build from"],
      ["Exclusions", "Current customers, open deals or any domains to leave out"],
    ],
  },
  built: {
    heading: "How each CMO list is built",
    steps: builtSteps(["Brief", "You send the titles, industries, company sizes, locations and any companies to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "CMO email list pricing",
    lead: "The 10,000 contact package costs $199, which is $19.90 per 1,000. You pay once. There are no seats, no subscription and no credits.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the CMO email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a marketing leader list",
  },
  prebuilt: {
    heading: "Prebuilt CMO database or a list built to your brief",
    intro: "Marketing leader contacts are sold as prebuilt databases and as lists researched for one order. Here is how the two differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can be enough when you want every CMO in a broad category. For an offer that suits one slice of the market, a list built to your brief avoids paying for rows outside it. Not sure a list suits you better than a platform? Our page on [subscription or pay per list](/compare/b2b-data-subscriptions) sets out the trade offs.",
  },
  useCases: {
    heading: "Who uses a CMO email list",
    rows: [
      ["Martech and data companies", "Reach the leaders who sign off platforms. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Marketing agencies", "Reach CMOs who hire outside help. See [B2B lead lists for agencies](/for/agencies)."],
      ["Media sellers", "Reach the leaders who own the budget."],
      ["Event organizers and research firms", "Invite senior marketers."],
    ],
    tipsHeading: "How to get replies from CMOs",
    tips: [
      "Name the channel or the result in the first line.",
      "Lead with pipeline, cost per lead or team time.",
      "Show proof you can share, such as a short case or a sample.",
      "Keep it short and make one clear ask.",
      "Send one follow up first and test more with your own CMO contacts.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a CMO email list?", "A CMO email list is a file of chief marketing officers, VPs of marketing and heads of marketing with names, titles, verified business emails and company details. Martech companies, agencies and media sellers use it for outreach. Clean Rows builds each CMO email list fresh to the titles and industries you choose."],
    ["Do you include VPs and heads of marketing?", "Yes. Most companies below enterprise size have no CMO, so we add VPs of marketing and heads of marketing unless you ask for CMOs only. You set the titles in your brief."],
    ["Can I filter by industry and company size?", "Yes. Set the industries and employee bands in your brief and every company is checked against them. You can add locations and a list of target accounts."],
    ["Do you include mobile numbers?", "Yes, if one appears in public sources. Mobiles appear on roughly 50 to 60 percent of rows across our lists and each one is marked. You also get the company HQ phone on every row."],
    ["How fresh is the data?", "Each CMO email list is researched when you order, not pulled from a stored file. Two verification tools check each email and a person reads the CMO email list before it ships."],
    ["How much does a CMO email list cost?", "The 10,000 contact package costs $199 at Clean Rows, paid once. The 50,000 package is $799 and anything from 100,000 up is quoted. Nothing renews and nothing is billed per seat."],
  ],
  closing: {
    heading: "Get a CMO email list sample built to your brief",
    body: "Send the titles, industries, company sizes and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.",
    crossLink: "Selling to marketing directors too? See the [marketing directors email list](/lists/marketing-director-email-list). Selling to the whole leadership team? See the [C level executives email list](/lists/c-level-executives-email-list).",
  },
  preview: {
    heading: "How a CMO list row is laid out",
    fileName: "cmo_email_list.csv",
    rows: [
      ["LH", "L•••• H•••••", "Chief Marketing Officer · B2B software", "l•••••@••••••.com"],
      ["RB", "R•••• B•••••", "VP of Marketing · Healthcare services", "r•••••@••••••.com"],
      ["NA", "N•••• A•••••", "Head of Marketing · Ecommerce", "n•••••@••••••.com"],
      ["TG", "T•••• G•••••", "VP of Demand Generation · Fintech", "t•••••@••••••.com"],
      ["ES", "E•••• S•••••", "Chief Growth Officer · Consumer brands", "e•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterTitles",
      id: "role-cmo-size",
      kicker: "BY COMPANY SIZE",
      heading: "Which marketing titles to ask for by company size",
      intro: "Match the title to the size of the company, because the top marketing title changes as a company grows. Adjust the rows to fit your offer before you send the brief.",
      columns: ["Company size", "Titles to start with"],
      rows: [
        ["Small companies", "Heads of Marketing and Marketing Directors"],
        ["Mid sized companies", "VPs of Marketing and Heads of Demand Generation"],
        ["Large companies", "CMOs, VPs of Marketing and VPs of Brand"],
      ],
    },
    {
      at: "afterExtra",
      id: "role-cmo-function",
      kicker: "BY MARKETING FUNCTION",
      heading: "CMO email lists by marketing function",
      intro: "Clean Rows builds CMO email lists by function, including demand generation, brand, product marketing and growth. Each person is matched by the title shown in public sources.",
      subheading: "Marketing functions you can brief",
      columns: ["Function", "What these leaders own", "What to say in your brief"],
      rows: [
        ["Demand generation", "Pipeline, paid media and campaigns", "Whether growth titles count"],
        ["Brand and communications", "Brand, PR and content", "Whether communications titles count"],
        ["Product marketing", "Positioning and launches", "Whether VP level only"],
        ["Growth", "Growth across channels", "Whether revenue titles count"],
      ],
      close: ["People can own several functions, so tell us how to treat them. You can add industry, company size and location to any function."],
    },
  ],
  useCasesTable: {
    intro: "Martech companies, agencies, media sellers and event organizers can all brief the same kind of list with different titles and filters.",
    columns: ["Buyer type", "What you offer marketing leaders", "Titles to put in your brief", "Filters that matter"],
    rows: [
      ["Martech and data companies", "Platforms, data or analytics", "CMOs and VPs of Marketing", "Industry and company size"],
      ["Marketing agencies", "Campaigns, creative or outsourced teams", "Heads of Marketing and VPs of Marketing", "Company size and location"],
      ["Media sellers", "Ads and sponsorships", "CMOs and VPs of Brand", "Industry"],
      ["Event organizers and research firms", "Events, panels and research", "CMOs", "Industry and company size"],
    ],
    notes: [
      "Every row is a marketing leader at their work address. The CMO email list holds no personal emails.",
      "See [lead lists for SaaS sales teams](/for/saas) or [B2B lead lists for agencies](/for/agencies).",
    ],
  },
  serviceSchema: serviceSchema(
    "CMO email list",
    "CMO, VP of marketing and head of marketing email lists built fresh to the buyer's brief by title, industry, company size and location from public B2B sources. Emails checked with two verification tools and every CMO email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/cmo-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/marketing-director-email-list", "Marketing directors", "CMO, VP and Head of Marketing titles."],
    ["/lists/c-level-executives-email-list", "C level executives", "CEO, CFO, COO, CMO, CTO and CIO in one list."],
    ["/lists/vp-of-sales-email-list", "Sales leaders", "VP of Sales and CRO title map."],
  ],
});

// ---------------------------------------------------------------------------
// 09n COO (recruiters template)
// ---------------------------------------------------------------------------
rolePages.push({
  key: "coo",
  slug: "coo-email-list",
  meta: {
    title: "COO Email List: COOs and Operations Leaders | Clean Rows",
    description:
      "A COO email list built to your brief: COOs, VPs of operations and operations directors by industry, company size and location. 10,000 contacts for $199.",
    label: "COO email list",
    serviceName: "COO email list",
    audience: "Operations software, consulting, logistics and services companies selling to operations leaders",
  },
  hero: {
    title: "COO email list",
    accent: "COOs, VPs and directors of operations",
    intro:
      "A COO email list from Clean Rows gives you chief operating officers, VPs of operations and operations directors at the companies you choose, with verified business emails and company details, plus LinkedIn URLs where found. We build it to the titles, industries, company size and locations you set and deliver 10,000 contacts for $199 as a CSV or Google Sheet in 24 hours.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "coo_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["CO", "Chief Operating Officer"],
      ["VO", "VP of Operations"],
      ["OD", "Director of Operations"],
    ],
    chips: ["Verified emails", "LinkedIn where found"],
  },
  sample: { heading: "Sample rows from a COO email list", intro: "Real rows with emails and phone numbers masked. Every COO email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every COO contact list",
    intro: fieldsIntro,
    titleExample: "Chief Operating Officer",
    titleNote: "Every row, checked against your operations title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which operations titles a COO email list can cover",
    intro:
      "Operations leadership looks different by company size and industry. Larger companies have a COO, mid sized ones a VP of operations and smaller ones an operations director who runs the day to day. The titles come from you and we match them to your brief before research begins.",
    rows: [
      ["Chief Operating Officer, COO", "Runs operations across the company", "You sell anything that changes how the company runs"],
      ["VP of Operations, SVP of Operations", "Leads operations teams", "You sell process, logistics or workforce tools"],
      ["Director of Operations, Head of Operations", "Runs operations at a smaller company or a division", "You sell to mid sized and smaller companies"],
      ["VP of Supply Chain, Head of Logistics", "Owns supply chain and delivery", "You sell logistics, freight or planning software"],
      ["Business Operations Director", "Owns internal process and systems", "You sell automation or operations software"],
      ["Plant or Site Operations Director", "Runs a site or facility", "You sell equipment, maintenance or site services"],
    ],
    closing:
      "Tell us which rows you want and how senior the titles should be. Operations managers are left out unless you ask. A COO list and a director of operations list can come from one order with two title rules.",
  },
  count: {
    heading: "How many COO contacts can you get?",
    p1: "We do not sell a fixed file of operations leaders, so there is no standard size. Company size and industry change the count most: COOs at large manufacturers return far fewer rows than operations directors at small companies across a large region.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "OPERATIONS LEADER LISTS",
    heading: "A COO email list for operations software, consulting and logistics sellers",
    paragraphs: [
      "Operations software companies use the list to reach the leaders who run process and systems. Consulting firms use it to reach COOs and VPs of operations who hire outside help. Logistics companies use it to reach supply chain leaders.",
      "Workforce, facilities and outsourcing providers use the same list to reach the operations leaders who buy these services. Beside every verified email you get the company name, domain, size and location.",
      "Selling to the whole leadership team? See the [C level executives email list](/lists/c-level-executives-email-list). Selling to the people who run sites day to day? See the [general managers email list](/lists/general-managers-email-list). Compare sizes in the [packages section](#packages) or on our [pricing page](/pricing).",
    ],
  },
  filters: {
    heading: "Operations leader filters you set",
    rows: [
      ["Title", "COOs, VPs of operations, operations directors or supply chain leaders"],
      ["Industry", "One or many industries plus any sectors to leave out"],
      ["Company size", "Employee bands, for example 50 to 200 or 1,000 and above"],
      ["Location", "The locations of the companies or leaders you sell to"],
      ["Target accounts", "Your own list of company names or domains to build from"],
      ["Exclusions", "Current customers, open deals or any domains to leave out"],
    ],
  },
  built: {
    heading: "How each COO list is built",
    steps: builtSteps(["Brief", "You send the titles, industries, company sizes, locations and any companies to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "COO email list pricing",
    lead: "The 10,000 contact package costs $199, which is $19.90 per 1,000. You pay once. Nothing is billed per seat, per month or per credit.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the COO email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order an operations list",
  },
  prebuilt: {
    heading: "Prebuilt COO database or a list built to your brief",
    intro: "Operations leader contacts are sold as prebuilt databases and as lists researched for one order. Here is how the two differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can be enough when you want every COO in a broad category. If your offer fits one industry or size band, a list built to your brief keeps out the rows you cannot use. Thinking about a data platform instead? See [B2B data subscription or pay per list](/compare/b2b-data-subscriptions).",
  },
  useCases: {
    heading: "Who uses a COO email list",
    rows: [
      ["Operations software companies", "Reach the leaders who run process and systems. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Consulting firms", "Reach COOs who hire outside help."],
      ["Logistics companies", "Reach supply chain and operations leaders."],
      ["Workforce and facilities providers", "Reach the leaders who buy these services."],
    ],
    tipsHeading: "How to get replies from COOs",
    tips: [
      "Name the process or the cost in the first line.",
      "Lead with time, cost or error rates.",
      "Keep numbers plain and easy to check.",
      "Keep it short and make one clear ask.",
      "Try one follow up, then test further steps on your own COO contacts.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a COO email list?", "A COO email list is a file of chief operating officers, VPs of operations and operations directors with names, titles, verified business emails and company details. Operations software, consulting and logistics companies use it for outreach. Clean Rows builds each COO email list fresh to the titles and industries you choose."],
    ["Do you include VPs and directors of operations?", "Yes. Many companies have no COO, so we add VPs of operations and operations directors unless you ask for COOs only. You set the titles in your brief."],
    ["Can I filter by industry?", "Yes. Choose the industries and employee bands you sell to and we match each company before research starts. You can add locations and target accounts."],
    ["Do you include mobile numbers?", "Yes, where one is found in public sources. Mobiles appear on roughly 50 to 60 percent of rows across our lists and each one is marked. The company HQ phone is on every row as well."],
    ["How fresh is the data?", "We research the COO email list after you order instead of exporting an old file. Each address is verified twice and the COO email list gets a human review before delivery."],
    ["How much does a COO email list cost?", "10,000 contacts on your COO email list cost $199, paid once. Larger orders are $799 for 50,000 contacts, with a custom quote from 100,000. You never pay for seats or a subscription."],
  ],
  closing: {
    heading: "Get a COO email list sample built to your brief",
    body: "Send the titles, industries, company sizes and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.",
    crossLink: "Selling to the whole leadership team? See the [C level executives email list](/lists/c-level-executives-email-list). Selling to finance leaders? See the [CFO email list](/lists/cfo-email-list).",
  },
  preview: {
    heading: "How a COO list row is laid out",
    fileName: "coo_email_list.csv",
    rows: [
      ["MW", "M•••• W•••••", "Chief Operating Officer · Manufacturing", "m•••••@••••••.com"],
      ["KJ", "K•••• J•••••", "VP of Operations · Logistics", "k•••••@••••••.com"],
      ["PE", "P•••• E•••••", "Director of Operations · Healthcare services", "p•••••@••••••.com"],
      ["SR", "S•••• R•••••", "VP of Supply Chain · Consumer goods", "s•••••@••••••.com"],
      ["DA", "D•••• A•••••", "Business Operations Director · B2B software", "d•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterTitles",
      id: "role-coo-size",
      kicker: "BY COMPANY SIZE",
      heading: "Which operations titles to ask for by company size",
      intro: "Match the title to the size of the company, because the top operations title changes as a company grows. Treat it as a first draft of your title rules and change it to suit what you sell.",
      columns: ["Company size", "Titles to start with"],
      rows: [
        ["Small companies", "Directors of Operations and Heads of Operations"],
        ["Mid sized companies", "VPs of Operations and COOs"],
        ["Large companies", "COOs, VPs of Operations and VPs of Supply Chain"],
      ],
    },
    {
      at: "afterExtra",
      id: "role-coo-function",
      kicker: "BY OPERATIONS AREA",
      heading: "COO email lists by operations area",
      intro: "Clean Rows builds COO email lists by operations area, including company wide operations, supply chain, business operations and site operations. We match each person by the title they list.",
      subheading: "Operations areas you can brief",
      columns: ["Area", "What these leaders own", "What to say in your brief"],
      rows: [
        ["Company wide operations", "Operations across the business", "Whether COOs only"],
        ["Supply chain", "Sourcing, logistics and delivery", "Whether logistics titles count"],
        ["Business operations", "Internal process and systems", "Whether revenue operations counts"],
        ["Site operations", "Plants, warehouses or facilities", "The site types you mean"],
      ],
      close: ["People can own several areas, so tell us how to treat them. You can add industry, company size and location to any area."],
    },
  ],
  useCasesTable: {
    intro: "Operations software companies, consulting firms, logistics companies and service providers can all brief the same kind of list with different titles and filters.",
    columns: ["Buyer type", "What you offer operations leaders", "Titles to put in your brief", "Filters that matter"],
    rows: [
      ["Operations software companies", "Process, planning or automation software", "COOs and Business Operations Directors", "Industry and company size"],
      ["Consulting firms", "Operations and process consulting", "COOs and VPs of Operations", "Company size"],
      ["Logistics companies", "Freight, warehousing or delivery", "VPs of Supply Chain and Heads of Logistics", "Industry and location"],
      ["Workforce and facilities providers", "Staffing, cleaning or maintenance", "Directors of Operations", "Location and company size"],
    ],
    notes: [
      "Every row is an operations leader at their work address. The COO email list holds no personal emails.",
      "See [lead lists for SaaS sales teams](/for/saas) or [B2B lead lists for agencies](/for/agencies).",
    ],
  },
  serviceSchema: serviceSchema(
    "COO email list",
    "COO, VP of operations and operations director email lists built fresh to the buyer's brief by title, industry, company size and location from public B2B sources. Emails checked with two verification tools and every COO email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/coo-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/c-level-executives-email-list", "C level executives", "CEO, CFO, COO, CMO, CTO and CIO in one list."],
    ["/lists/cfo-email-list", "Finance leaders", "CFO, VP and Director of Finance titles."],
    ["/lists/general-managers-email-list", "General managers", "General managers and operations directors."],
  ],
});

// ---------------------------------------------------------------------------
// 09n2 VP of Operations
// ---------------------------------------------------------------------------
rolePages.push({
  key: "vp-of-operations",
  slug: "vp-of-operations-email-list",
  meta: {
    title: "VP of Operations Email List: 10,000 for $199 | Clean Rows",
    description:
      "Buy a VP of Operations email list built to your ICP: VPs of Operations, Heads of Operations and Directors of Operations. 10,000 for $199 in 24 hours.",
    label: "VP of Operations email list",
    serviceName: "VP of Operations email list",
    audience: "B2B teams selling operations software, logistics and services to operations leaders",
  },
  hero: {
    title: "VP of Operations email list",
    accent: "built fresh to your ICP",
    intro:
      "A VP of Operations email list is a file of operations leaders, covering VP of Operations, Head of Operations and Director of Operations roles with exact job titles, verified business emails, phone numbers and company details, ready for outreach. Clean Rows builds yours fresh to your ICP and delivers 10,000 contacts for $199 as a CSV or Google Sheet in 24 hours.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "vp_of_operations_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["VO", "VP of Operations, SVP Operations"],
      ["HO", "Head of Operations"],
      ["DO", "Director of Operations"],
    ],
    chips: ["Verified emails", "LinkedIn where found"],
  },
  sample: { heading: "Sample rows from a VP of Operations email list", intro: "Real rows with emails and phone numbers masked. Every VP of Operations email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every VP of Operations contact list",
    intro: fieldsIntro,
    titleExample: "SVP, Global Operations",
    titleNote: "Every row, checked against your title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which operations titles a VP of Operations email list can cover",
    intro:
      "Operations leadership titles change with company size and sector. A Head of Operations or Director of Operations at a growing company often owns the same workflow and vendor decisions as a VP of Operations at a larger business. You choose the titles and we match them to your brief before research starts.",
    rows: [
      ["VP of Operations, SVP Operations, EVP Operations", "Owns operations delivery, processes, facilities and internal systems", "Always, unless you want a narrower slice"],
      ["Head of Operations", "The top operations role at many mid sized and fast growing companies", "You sell to companies without a formal VP layer"],
      ["Director of Operations", "Runs day to day operations, teams or a major business unit", "You sell operational tools, staffing or regional services"],
      ["VP of Business Operations", "Owns cross functional process, tooling and internal planning", "You sell workflow automation or analytics software"],
      ["VP of Supply Chain, Operations Director", "Runs logistics, warehousing, procurement or plant output", "You sell freight, inventory or industrial solutions"],
      ["Chief Operating Officer (COO)", "The top operating executive at larger organizations", "You want executive coverage alongside VPs of Operations"],
    ],
    closing:
      "Tell us which rows of this table you want and whether site or regional directors count. We leave out titles you do not want, such as coordinators, supervisors and shift leads. A Head of Operations list for growing firms and a VP of Operations list for mid market companies can share one order with two title rules.",
  },
  count: {
    heading: "How many VP of Operations contacts can you get?",
    p1: "We do not sell a fixed file, so there is no standard size. The number of contacts in your VP of Operations email list depends on how broad your ICP is: your title map, industries, company size and locations set the count.",
    p2: COUNT_P2,
  },
  filters: {
    heading: "Company filters you set",
    rows: filterRows("VP and Head of Operations or also Directors of Operations", "50 to 200 or 200 to 1,000"),
  },
  built: {
    heading: "How each VP of Operations list is built",
    steps: builtSteps(["Brief", "You send roles, seniority, industries, company size, locations, target accounts and exclusions. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "VP of Operations email list pricing",
    lead: "The 10,000 contact package costs $199. That is $19.90 per 1,000 contacts, paid once. No seats, no subscription and no credits to use up.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the VP of Operations email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a VP of Operations list",
  },
  prebuilt: {
    heading: "Prebuilt operations list or a list built to your ICP",
    intro: "There are two ways to buy operations leadership contacts. Here is how they differ, so you can pick the one that fits your campaign.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt file can be quicker when your ICP matches broad seller categories. If you sell to a specific slice, such as VPs of Operations and Directors of Operations at manufacturers or logistics companies, a list built to your brief keeps out rows that do not fit. Comparing with a seat based platform? See [per list vs per seat pricing compared](/compare/b2b-data-subscriptions).",
  },
  useCases: {
    heading: "Who uses a VP of Operations email list",
    rows: [
      ["Agencies running outbound for clients", "One list per client whose product sells to operations teams. See [B2B lead lists for agencies](/for/agencies)."],
      ["SaaS sales teams", "Reach VPs, Heads and Directors of Operations who buy workflow, ERP, supply chain and workforce software. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Consulting and staffing firms", "Pitch operations leaders who hire outside advisors or expand site teams. See [HR contact lists for recruiters](/for/recruitment)."],
    ],
    tipsHeading: "How to get replies from VPs of Operations",
    tips: [
      "Lead with an operational metric they own: cycle time, error rate, unit cost or delivery reliability.",
      "Reference their operational footprint, such as warehouses, plants or multi site teams, when visible.",
      "Keep the first email short and concrete: one bottleneck, one proof point and one clear question.",
      "Call where a mobile is found. Operations leaders spend time away from their desk and often respond faster by phone.",
      "Include Directors of Operations when selling site level tools, since they often lead the evaluation.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a VP of Operations email list?", "A VP of Operations email list is a file of senior operations leaders, including VPs of Operations, Heads of Operations and Directors of Operations, with verified business emails and company details. Software vendors, logistics providers, consultants and agencies use it to reach buyers who own internal process and delivery budgets. Clean Rows researches each list fresh to the buyer's ICP."],
    ["How much does a VP of Operations email list cost?", "At Clean Rows, the 10,000 contact package costs $199, paid once, which works out to $19.90 per 1,000 contacts. The 50,000 contact package costs $799 and orders from 100,000 contacts up get a custom quote. No seats or subscriptions apply."],
    ["Is it legal to buy a VP of Operations email list?", "Buying business contact data from public B2B sources is legal in most places, while outreach laws govern how you email people. US rules require honest sender details, honest subjects, a postal address and a working opt out; in the UK and EU, GDPR also applies and outreach usually relies on legitimate interests with an easy opt out. This is general information, not legal advice."],
    ["Should I contact the VP of Operations or the COO?", "Contact the VP of Operations when you sell functional tools, logistics, process consulting or department level services. Contact the COO for company wide transformation or executive strategy; see our [COO email list](/lists/coo-email-list) when your offer sits at the executive suite level. You can include both titles in one brief."],
    ["Can you include Heads of Operations and Directors of Operations?", "Yes. Heads of Operations and Directors of Operations sit cleanly alongside VPs of Operations in one file. You set the title map in your brief so smaller companies without a VP title are still covered by their top operations leader."],
    ["How many VPs of Operations will my list have?", "That depends on your ICP, because we build every list fresh to your brief rather than exporting a fixed database. Narrowing by specific industries, employee bands or locations changes the available count."],
    ["How do you verify the emails?", "Every business email passes two separate verification tools, duplicates are removed and a person reviews the file before delivery. Mobile numbers appear on roughly 50 to 60 percent of rows across our lists and are marked per row, alongside company HQ phone numbers."],
    ["Which channels work for reaching a VP of Operations?", "Email works well as a first touch when you name a concrete operational problem, paired with LinkedIn and phone follow ups. Because each row includes verified email, company HQ phone and LinkedIn URLs where found, you can test channel order on a small batch first."],
  ],
  closing: {
    heading: "Get a VP of Operations email list sample built to your brief",
    body: "Tell us the titles, industries, company size and locations you want. We send a free sample within 24 hours. No card, no call and no signup.",
    crossLink: "Targeting the executive suite or site leaders instead? See our [COO email list](/lists/coo-email-list), [general managers email list](/lists/general-managers-email-list) or [VP of Sales email list](/lists/vp-of-sales-email-list).",
  },
  extra: {
    kicker: "OPERATIONS TITLE SCOPE",
    heading: "VP of Operations vs COO, Head of Operations and Director of Operations",
    paragraphs: [
      "Operations leadership shifts with company headcount. Larger companies often have both a COO and a VP of Operations, mid sized companies rely on a VP of Operations or Head of Operations and smaller firms hand daily operations to a Director of Operations.",
      "You can keep your brief focused on VPs of Operations or combine Heads of Operations and Directors of Operations in the same file. Selling to the executive suite or site level leaders as well? See the [COO email list](/lists/coo-email-list), [general managers email list](/lists/general-managers-email-list) and [VP of Sales email list](/lists/vp-of-sales-email-list).",
      "Package prices are on the [B2B lead list pricing page](/pricing). Or start with a free sample built to your brief.",
    ],
  },
  preview: {
    heading: "How a VP of Operations list row is laid out",
    fileName: "vp_of_operations_email_list.csv",
    rows: [
      ["RM", "R•••• M•••••", "VP of Operations · Manufacturing", "r•••••@••••••.com"],
      ["KT", "K•••• T•••••", "Head of Operations · Logistics", "k•••••@••••••.com"],
      ["DL", "D•••• L•••••", "Director of Operations · Healthcare services", "d•••••@••••••.com"],
      ["SP", "S•••• P•••••", "VP of Business Operations · B2B software", "s•••••@••••••.com"],
      ["NB", "N•••• B•••••", "SVP Operations · Industrial equipment", "n•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterUseCases",
      id: "role-vp-ops-signals",
      kicker: "BUYING SIGNALS",
      heading: "Buying signals to check before you email a VP of Operations",
      intro: "A public operational shift gives your first line context. Check these signals before you build or send.",
      columns: ["Signal", "Where to check", "Question to open with"],
      rows: [
        ["New facility or warehouse opening", "Company news page or press releases", "How are you scaling processes across the new site?"],
        ["Hiring operations or supply chain staff", "The company careers page", "Where are handoffs slowing the team down?"],
        ["A new VP or Head of Operations", "LinkedIn or company announcements", "What operational bottlenecks are first on their list?"],
        ["Expansion into new regions", "Company website or product updates", "How are teams standardizing delivery across locations?"],
      ],
      close: [
        "The file has no signal column. Use these signals to prioritize accounts or send us target companies in your brief.",
      ],
    },
  ],
  serviceSchema: serviceSchema(
    "VP of Operations email list",
    "VP of Operations email lists built fresh to the buyer's ICP from public B2B sources, covering VPs of Operations, Heads of Operations and Directors of Operations. Emails checked with two verification tools and every list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/vp-of-operations-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/coo-email-list", "COO email list", "COOs, VPs and operations directors."],
    ["/lists/vp-of-sales-email-list", "VP of Sales email list", "VPs of Sales, CROs and Heads of Sales."],
    ["/lists/general-managers-email-list", "General managers", "General managers and site operations leaders."],
  ],
});

// ---------------------------------------------------------------------------
// 09o C level executives (recruiters template)
// ---------------------------------------------------------------------------
rolePages.push({
  key: "c-level-executives",
  slug: "c-level-executives-email-list",
  meta: {
    title: "C Level Executives Email List: CEO to CIO | Clean Rows",
    description:
      "A C level executives email list built to your brief: CEOs, CFOs, COOs, CMOs, CTOs and CIOs in one file by industry and company size. 10,000 for $199.",
    label: "C level executives email list",
    serviceName: "C level executives email list",
    audience: "B2B companies selling to the leadership team",
  },
  hero: {
    title: "C level executives email list",
    accent: "CEO, CFO, COO, CMO, CTO and CIO",
    intro:
      "A C level executives email list from Clean Rows gives you CEOs, CFOs, COOs, CMOs, CTOs and CIOs at the companies you choose in one file, with verified business emails and company details, plus LinkedIn URLs where found. We build it to the titles, industries, company size and locations you set and send 10,000 contacts for $199 as a CSV or Google Sheet within 24 hours.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "c_level_executives_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["CE", "Chief Executive Officer"],
      ["CF", "Chief Financial Officer"],
      ["CT", "Chief Technology Officer"],
    ],
    chips: ["Verified emails", "Six C level titles"],
  },
  sample: { heading: "Sample rows from a C level executives email list", intro: "Real rows with emails and phone numbers masked. Every C level executives email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every C level contact list",
    intro: fieldsIntro,
    titleExample: "Chief Financial Officer",
    titleNote: "Every row, checked against your C level title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which titles a C level executives email list can cover",
    intro:
      "A C level list puts the leadership team in one file, so you can reach several people at each target company. You choose which of the six titles to include and we match the titles to your brief before research starts.",
    rows: [
      ["Chief Executive Officer, CEO", "Runs the company and signs off large spend", "Always, for anything company wide"],
      ["Chief Financial Officer, CFO", "Owns finance, budgets and approvals", "You sell finance, risk or spend tools"],
      ["Chief Operating Officer, COO", "Runs operations", "You sell process or operations tools"],
      ["Chief Marketing Officer, CMO", "Owns marketing and the budget", "You sell martech, media or agency services"],
      ["Chief Technology Officer, CTO", "Owns technology and engineering", "You sell dev tools or infrastructure"],
      ["Chief Information Officer, CIO", "Owns internal IT and systems", "You sell IT, security or business software"],
    ],
    closing:
      "Tell us which titles you want and whether one or several people per company. Companies without a given C level title are matched on the next title down only when you ask. One order can hold all six titles with one rule each.",
  },
  count: {
    heading: "How many C level contacts can you get?",
    p1: "We do not sell a fixed file of executives, so there is no standard size. Company size changes the count most: smaller companies often have only a CEO and a CFO, while larger ones carry the full team.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "C SUITE LISTS",
    heading: "A C level executives email list for account based outreach",
    paragraphs: [
      "Account based teams use the list to reach several leaders at each target company with one message per role. Consulting and advisory firms use it to reach the whole leadership team. Event organizers use it to invite executives.",
      "Each title also has its own list: the [CEO email list](/lists/ceo-email-list), [CFO email list](/lists/cfo-email-list), [COO email list](/lists/coo-email-list), [CMO email list](/lists/cmo-email-list), [CTO email list](/lists/cto-email-list) and [CIO email list](/lists/cio-email-list).",
      "Packages are in the [pricing section](#packages) below and on the [B2B lead list pricing page](/pricing). The free sample comes first.",
    ],
  },
  filters: {
    heading: "C level filters you set",
    rows: [
      ["Titles", "Any of CEO, CFO, COO, CMO, CTO and CIO"],
      ["Contacts per company", "One leader per company or the whole team"],
      ["Industry", "One or many industries plus any sectors to leave out"],
      ["Company size", "Employee bands, for example 50 to 200 or 1,000 and above"],
      ["Location", "The locations of the companies you sell to"],
      ["Exclusions", "Current customers, open deals or any domains to leave out"],
    ],
  },
  built: {
    heading: "How each C level list is built",
    steps: builtSteps(["Brief", "You send the titles, contacts per company, industries, company sizes, locations and any companies to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "C level executives email list pricing",
    lead: "The 10,000 contact package costs $199, which is $19.90 per 1,000. You pay once. No seats, subscriptions or credits are involved.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the C level executives email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a C level list",
  },
  prebuilt: {
    heading: "Prebuilt executive database or a list built to your brief",
    intro: "Executive contacts are sold as prebuilt databases and as lists researched for one order. Here is how the two differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can be enough when you want every executive in a broad category. When your offer needs the right mix of titles at a set of target accounts, a list built to your brief keeps every row relevant. Comparing this with a data platform? Read [B2B data subscription or pay per list](/compare/b2b-data-subscriptions) for the comparison.",
  },
  useCases: {
    heading: "Who uses a C level executives email list",
    rows: [
      ["Account based sales teams", "Reach several leaders at each target company. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Consulting and advisory firms", "Reach the whole leadership team."],
      ["Event organizers", "Invite executives to events and dinners."],
      ["Agencies", "Run executive outreach for clients. See [B2B lead lists for agencies](/for/agencies)."],
    ],
    tipsHeading: "How to get replies from C level executives",
    tips: [
      "Write one message per role, not one message for everyone.",
      "Lead with the result each leader owns: revenue, cost, risk or speed.",
      "Keep it to a few lines.",
      "Make one clear ask.",
      "Start with one follow up and test more on your own audience.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a C level executives email list?", "A C level executives email list is a file of CEOs, CFOs, COOs, CMOs, CTOs and CIOs with names, titles, verified business emails and company details. Account based teams, consultancies and event organizers use it for outreach. Clean Rows builds each C level executives email list fresh to the titles and industries you choose."],
    ["Can I choose which C level titles to include?", "Yes. Pick any of the six titles and we build one title rule for each. You can also set one leader per company or the whole team."],
    ["What if a company has no CMO or COO?", "Smaller companies often do not have every C level title. We leave those rows out unless you ask us to use the next title down, such as a VP of marketing."],
    ["Do you include mobile numbers?", "Yes, where public sources list one. Mobiles appear on roughly 50 to 60 percent of rows across our lists and each one is marked. Each row also carries the company HQ phone."],
    ["How fresh is the data?", "Research starts when you order; nothing comes from a stored file. Emails go through two verification tools, then a person reviews the whole list."],
    ["How much does a C level executives email list cost?", "Your C level executives email list at 10,000 contacts is $199, paid once. 50,000 contacts cost $799 and 100,000 or more get a custom quote. There are no seats or subscriptions."],
  ],
  closing: {
    heading: "Get a C level executives email list sample built to your brief",
    body: "Send the titles, industries, company sizes and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.",
    crossLink: "Need one title only? See the [CEO email list](/lists/ceo-email-list) or the [CFO email list](/lists/cfo-email-list).",
  },
  preview: {
    heading: "How a C level list row is laid out",
    fileName: "c_level_executives_email_list.csv",
    rows: [
      ["AK", "A•••• K•••••", "Chief Executive Officer · B2B software", "a•••••@••••••.com"],
      ["BM", "B•••• M•••••", "Chief Financial Officer · Manufacturing", "b•••••@••••••.com"],
      ["CS", "C•••• S•••••", "Chief Operating Officer · Logistics", "c•••••@••••••.com"],
      ["DT", "D•••• T•••••", "Chief Marketing Officer · Retail", "d•••••@••••••.com"],
      ["FR", "F•••• R•••••", "Chief Information Officer · Healthcare services", "f•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterTitles",
      id: "role-clevel-offer",
      kicker: "BY WHAT YOU SELL",
      heading: "Which C level titles to ask for by what you sell",
      intro: "Match the titles to your offer, because each leader owns a different budget. For the C level executives email list, use this as a starting title map and adjust it to your brief.",
      columns: ["What you sell", "Titles to start with"],
      rows: [
        ["Company wide software or services", "CEO, CFO and COO"],
        ["Marketing and sales tools", "CMO and CEO"],
        ["Technology and security", "CTO and CIO"],
        ["Finance and risk tools", "CFO and CEO"],
      ],
    },
    {
      at: "afterExtra",
      id: "role-clevel-titles",
      kicker: "BY TITLE",
      heading: "C level email lists by title",
      intro: "Clean Rows builds C level email lists by title, including CEO, CFO, COO, CMO, CTO and CIO. We match each person by the title they list.",
      subheading: "C level titles you can brief",
      columns: ["Title", "What they own", "What to say in your brief"],
      rows: [
        ["CEO", "The company and its largest decisions", "Whether founders and presidents count"],
        ["CFO", "Finance, budgets and approvals", "Whether finance directors count"],
        ["COO", "Operations", "Whether VPs of operations count"],
        ["CMO", "Marketing", "Whether VPs of marketing count"],
        ["CTO and CIO", "Technology and internal IT", "One or both"],
      ],
      close: ["Some people hold two titles at once, so tell us how to treat them. You can add industry, company size and location to any title."],
    },
  ],
  useCasesTable: {
    intro: "Account based teams, consultancies, event organizers and agencies can all brief the same kind of list with different titles and filters.",
    columns: ["Buyer type", "What you offer executives", "Titles to put in your brief", "Filters that matter"],
    rows: [
      ["Account based sales teams", "Software or services sold to the leadership team", "All six titles", "Target accounts and company size"],
      ["Consulting and advisory firms", "Strategy, finance or operations advice", "CEO, CFO and COO", "Industry and company size"],
      ["Event organizers", "Executive events and dinners", "Any C level title", "Location and industry"],
      ["Agencies", "Executive outreach for clients", "The titles each client sells to", "Client ICP"],
    ],
    notes: [
      "Every row is an executive at their work address. The C level executives email list holds no personal emails.",
      "See [lead lists for SaaS sales teams](/for/saas) or [B2B lead lists for agencies](/for/agencies).",
    ],
  },
  serviceSchema: serviceSchema(
    "C level executives email list",
    "C level executive email lists of CEOs, CFOs, COOs, CMOs, CTOs and CIOs built fresh to the buyer's brief by title, industry, company size and location from public B2B sources. Emails checked with two verification tools and every C level executives email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/c-level-executives-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/ceo-email-list", "CEOs and founders", "CEO, founder and owner title rules."],
    ["/lists/cfo-email-list", "Finance leaders", "CFO, VP and Director of Finance titles."],
    ["/lists/cmo-email-list", "CMOs", "CMOs, VPs and heads of marketing."],
  ],
});

// ---------------------------------------------------------------------------
// 09p Mortgage brokers (recruiters template)
// ---------------------------------------------------------------------------
rolePages.push({
  key: "mortgage-brokers",
  slug: "mortgage-brokers-email-list",
  meta: {
    title: "Mortgage Brokers Email List: 10,000 for $199 | Clean Rows",
    description:
      "A mortgage brokers email list built to your brief: brokers, loan officers and brokerage owners by loan focus, brokerage size and area. 10,000 for $199.",
    label: "Mortgage brokers email list",
    serviceName: "Mortgage brokers email list",
    audience: "Lenders, mortgage software, lead and services companies selling to mortgage brokers",
  },
  hero: {
    title: "Mortgage brokers email list",
    accent: "brokers, loan officers and brokerage owners",
    intro:
      "A mortgage brokers email list from Clean Rows gives you mortgage brokers, loan officers and brokerage owners at the firms you choose, with verified business emails and firm details, plus LinkedIn URLs where found. We build it to the roles, loan focus, brokerage size and locations you set and deliver 10,000 contacts for $199 as a CSV or Google Sheet in 24 hours.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "mortgage_brokers_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["MB", "Mortgage Broker"],
      ["LO", "Loan Officer"],
      ["BO", "Brokerage Owner"],
    ],
    chips: ["Verified emails", "Loan focus"],
  },
  sample: { heading: "Sample rows from a mortgage brokers email list", intro: "Real rows with emails and phone numbers masked. Every mortgage brokers email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every mortgage broker contact list",
    intro: fieldsIntro,
    titleExample: "Senior Loan Officer",
    titleNote: "Every row, checked against your mortgage title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which mortgage roles a mortgage brokers email list can cover",
    intro:
      "Who buys depends on the size of the firm. At a small brokerage the owner decides everything, while larger firms have branch managers and operations leaders who run systems and lender relationships. Your brief sets the roles and we match the titles before research starts.",
    rows: [
      ["Mortgage Broker", "Places loans with several lenders", "You offer wholesale lending, pricing or leads"],
      ["Loan Officer, Senior Loan Officer", "Originates loans for clients", "You sell lead generation, CRM or marketing tools"],
      ["Brokerage Owner, Principal", "Owns the brokerage and signs off spend", "You sell software, compliance or business services"],
      ["Branch Manager", "Runs a branch and its loan officers", "You sell team tools or training"],
      ["Mortgage Operations Manager, Processor Lead", "Runs processing and closing", "You sell processing, document or verification tools"],
      ["Commercial Mortgage Broker", "Places commercial property loans", "You offer commercial lending or data"],
    ],
    closing:
      "Tell us which rows you want and whether loan officers at banks count. We include brokerages and independent mortgage firms by default. An owner list and a loan officer list can come from one order with two title rules.",
  },
  count: {
    heading: "How many mortgage broker contacts can you get?",
    p1: "We do not sell a fixed file of brokers, so there is no standard size. Role and loan focus change the count most: commercial mortgage brokers in a few areas return far fewer rows than all residential loan officers across a large region.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "MORTGAGE LISTS",
    heading: "A mortgage brokers email list for lenders, software and lead companies",
    paragraphs: [
      "Wholesale lenders use the list to reach brokers who place loans with several lenders. Mortgage software and CRM companies use it to reach owners and branch managers who choose systems.",
      "Lead sellers, marketing agencies and title companies use the same list to reach loan officers who want more clients. Each row carries the firm name, domain and location next to the verified email.",
      "Selling to the agents who refer buyers? See the [real estate agents email list](/lists/real-estate-agents-email-list). Selling to banks and credit unions? See the [banking industry email list](/lists/banking-email-list). Compare sizes in the [packages section](#packages) or on our [pricing page](/pricing).",
    ],
  },
  filters: {
    heading: "Mortgage filters you set",
    rows: [
      ["Role", "Mortgage brokers, loan officers, brokerage owners, branch managers or operations managers"],
      ["Loan focus", "Residential purchase, refinance, commercial or reverse mortgages, as each firm lists it"],
      ["Firm type", "Brokerages and independent mortgage firms, with bank loan officers added on request"],
      ["Brokerage size", "Solo brokers or larger firms, set by employee band"],
      ["Location", "The areas the firms serve"],
      ["Exclusions", "Current customers, approved brokers or any firms to leave out"],
    ],
  },
  built: {
    heading: "How each mortgage brokers list is built",
    steps: builtSteps(["Brief", "You send the roles, loan focus, firm type and size, locations and any firms to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Mortgage brokers email list pricing",
    lead: "The 10,000 contact package costs $199, which is $19.90 per 1,000. You pay once. For the mortgage brokers email list, nothing is billed per seat, per month or per credit.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the mortgage brokers email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a mortgage list",
  },
  prebuilt: {
    heading: "Prebuilt mortgage broker database or a list built to your brief",
    intro: "Mortgage broker contacts are sold as prebuilt databases and as lists researched for one order. Here is how the two differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can be enough when you want every broker in a broad region. When your offer only suits one loan focus or firm size, a list built to your brief keeps every row relevant. Thinking about a data platform instead? See [B2B data subscription or pay per list](/compare/b2b-data-subscriptions).",
  },
  useCases: {
    heading: "Who uses a mortgage brokers email list",
    rows: [
      ["Wholesale lenders", "Reach brokers who place loans with several lenders."],
      ["Mortgage software and CRM companies", "Reach owners and branch managers. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Lead sellers and marketing agencies", "Reach loan officers who want more clients. See [B2B lead lists for agencies](/for/agencies)."],
      ["Title and settlement companies", "Build referral relationships with brokers."],
    ],
    tipsHeading: "How to get replies from mortgage brokers",
    tips: [
      "Name the loan focus or the market in the first line.",
      "Lead with pricing, turn times or more closed loans.",
      "Write to owners about the firm and to loan officers about their pipeline.",
      "Keep it short and make one clear ask.",
      "Try one follow up, then test further steps on your own mortgage brokers contacts.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a mortgage brokers email list?", "A mortgage brokers email list is a file of mortgage brokers, loan officers and brokerage owners with names, titles, verified business emails and firm details. Lenders, mortgage software and lead companies use it for outreach. Clean Rows builds each mortgage brokers email list fresh to the roles and areas you choose."],
    ["Do you include loan officers?", "Yes. Loan officers at brokerages and independent mortgage firms are included by default. Loan officers at banks are added only when you ask."],
    ["Can I filter by loan focus?", "Yes. Choose residential purchase, refinance, commercial or reverse mortgages and we check each firm's own website for that work."],
    ["Do you include mobile numbers?", "Yes, where one is found in public sources. Mobiles appear on roughly 50 to 60 percent of rows across our lists and each one is marked. Every row also has the firm phone where one is listed."],
    ["How fresh is the data?", "We research the mortgage brokers email list after you order instead of exporting an old file. Each address is verified twice and the mortgage brokers email list gets a human review before delivery."],
    ["How much does a mortgage brokers email list cost?", "10,000 contacts on your mortgage brokers email list cost $199, paid once. Larger orders are $799 for 50,000 contacts, with a custom quote from 100,000. You never pay for seats or a subscription."],
  ],
  closing: {
    heading: "Get a mortgage brokers email list sample built to your brief",
    body: "Send the roles, loan focus, firm sizes and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.",
    crossLink: "Selling to real estate agents too? See the [real estate agents email list](/lists/real-estate-agents-email-list). Selling to insurance agents? See the [insurance agents email list](/lists/insurance-agents-email-list).",
  },
  preview: {
    heading: "How a mortgage list row is laid out",
    fileName: "mortgage_brokers_email_list.csv",
    rows: [
      ["JD", "J•••• D•••••", "Mortgage Broker · Residential purchase", "j•••••@••••••.com"],
      ["LC", "L•••• C•••••", "Senior Loan Officer · Refinance", "l•••••@••••••.com"],
      ["RN", "R•••• N•••••", "Brokerage Owner · Residential lending", "r•••••@••••••.com"],
      ["SH", "S•••• H•••••", "Branch Manager · Purchase and refinance", "s•••••@••••••.com"],
      ["TW", "T•••• W•••••", "Commercial Mortgage Broker · Commercial property", "t•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterTitles",
      id: "role-mortgage-size",
      kicker: "BY FIRM SIZE",
      heading: "Which mortgage roles to ask for by firm size",
      intro: "Match the role to the size of the firm, because the person who buys changes as a firm grows. Treat it as a first draft of your title rules and change it to suit what you sell.",
      columns: ["Firm size", "Roles to start with"],
      rows: [
        ["Solo brokers", "Mortgage Brokers"],
        ["Small brokerages", "Brokerage Owners and Loan Officers"],
        ["Larger mortgage firms", "Branch Managers and Mortgage Operations Managers"],
      ],
    },
    {
      at: "afterExtra",
      id: "role-loan-focus",
      kicker: "BY LOAN FOCUS",
      heading: "Mortgage broker email lists by loan focus",
      intro: "Clean Rows builds mortgage broker email lists by loan focus, including residential purchase, refinance, commercial and reverse mortgages. We check each firm's own website for the focus you name.",
      subheading: "Loan focus areas you can brief",
      columns: ["Loan focus", "What these brokers place", "What to say in your brief"],
      rows: [
        ["Residential purchase", "Loans for home buyers", "Whether first time buyer programs matter"],
        ["Refinance", "Loans that replace an existing mortgage", "Whether cash out work counts"],
        ["Commercial", "Loans for commercial property", "The property types you mean"],
        ["Reverse mortgages", "Loans for older homeowners", "Whether specialists only"],
      ],
      close: ["One firm can list several of these, so tell us how to treat it. You can add firm size, location and roles to any focus."],
    },
  ],
  useCasesTable: {
    intro: "Lenders, mortgage software companies, lead sellers and title companies can all brief the same kind of list with different roles and filters.",
    columns: ["Buyer type", "What you offer brokers", "Roles to put in your brief", "Filters that matter"],
    rows: [
      ["Wholesale lenders", "Loan programs and pricing", "Mortgage Brokers and Brokerage Owners", "Loan focus and location"],
      ["Mortgage software and CRM companies", "Origination, CRM or pricing software", "Brokerage Owners and Branch Managers", "Firm size"],
      ["Lead sellers and marketing agencies", "Leads, ads or websites", "Loan Officers", "Location and loan focus"],
      ["Title and settlement companies", "Closing services", "Loan Officers and Mortgage Brokers", "Location"],
    ],
    notes: [
      "Every row is a mortgage professional at their work address. The mortgage brokers email list holds no personal emails.",
      "See [lead lists for SaaS sales teams](/for/saas) or [B2B lead lists for agencies](/for/agencies).",
    ],
  },
  serviceSchema: serviceSchema(
    "Mortgage brokers email list",
    "Mortgage broker, loan officer and brokerage owner email lists built fresh to the buyer's brief by role, loan focus, firm size and location from public B2B sources. Emails checked with two verification tools and every mortgage brokers email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/mortgage-brokers-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/real-estate-agents-email-list", "Real estate agents", "Agents, brokers and brokerage owners."],
    ["/lists/banking-email-list", "Banks and lenders", "Bank and credit union decision makers."],
    ["/lists/insurance-agents-email-list", "Insurance agents", "Independent agents, producers and agency owners."],
  ],
});

// ---------------------------------------------------------------------------
// 09q Oil and gas (recruiters template)
// ---------------------------------------------------------------------------
rolePages.push({
  key: "oil-and-gas",
  slug: "oil-and-gas-email-list",
  meta: {
    title: "Oil and Gas Industry Email List to Your Brief | Clean Rows",
    description:
      "Oil and gas industry email list built to your brief: operations, procurement, HSE and engineering leaders at operators and service firms. 10,000 for $199.",
    label: "Oil and gas industry email list",
    serviceName: "Oil and gas industry email list",
    audience: "Equipment, software, safety and services companies selling to oil and gas companies",
  },
  hero: {
    title: "Oil and gas industry email list",
    accent: "operations, procurement, HSE and engineering",
    intro:
      "An oil and gas industry email list from Clean Rows gives you operations, procurement, HSE and engineering leaders at oil and gas companies and service firms, with verified business emails and company details, plus LinkedIn URLs where found. We build it to the roles, sector segment, company size and locations you set and send 10,000 contacts for $199 as a CSV or Google Sheet within 24 hours.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "oil_and_gas_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["OM", "Operations Manager"],
      ["PM", "Procurement Manager"],
      ["HS", "HSE Manager"],
    ],
    chips: ["Verified emails", "Sector segments"],
  },
  sample: { heading: "Sample rows from an oil and gas industry email list", intro: "Real rows with emails and phone numbers masked. Every oil and gas industry email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every oil and gas contact list",
    intro: fieldsIntro,
    titleExample: "Drilling Operations Manager",
    titleNote: "Every row, checked against your oil and gas title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which roles an oil and gas industry email list can cover",
    intro:
      "Oil and gas companies buy through several teams. Operations leaders own the field, procurement runs supplier contracts, HSE owns safety and engineering sets technical standards. Choose which roles count and we match the titles to your brief before research.",
    rows: [
      ["VP of Operations, Operations Manager", "Runs field or plant operations", "You sell equipment, services or field software"],
      ["Procurement Manager, Supply Chain Manager", "Runs supplier contracts", "You sell materials, parts or services on contract"],
      ["HSE Manager, Safety Director", "Owns health, safety and environment programs", "You sell safety training, PPE or compliance tools"],
      ["Engineering Manager, Drilling or Production Engineer", "Sets technical standards", "You sell technical equipment or engineering services"],
      ["Asset Manager, Maintenance Manager", "Keeps equipment running", "You sell maintenance, inspection or monitoring"],
      ["Owner, President", "Runs a service firm or a smaller operator", "You sell to service companies"],
    ],
    closing:
      "Tell us which rows you want and which segment counts. Field crews are left out by default. An HSE list and a procurement list can come from one order with two title rules.",
  },
  count: {
    heading: "How many oil and gas contacts can you get?",
    p1: "We do not sell a fixed file of oil and gas contacts, so there is no standard size. Segment and role change the count most: HSE directors at midstream operators return far fewer rows than operations managers at service firms across a large region.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "OIL AND GAS LISTS",
    heading: "An oil and gas industry email list for equipment, software and safety sellers",
    paragraphs: [
      "Equipment and parts suppliers use the list to reach procurement and operations leaders. Field software and monitoring companies use it to reach engineering and asset managers. Safety companies use it to reach HSE leaders.",
      "Staffing, inspection and environmental services firms use the same list to reach the leaders who buy these services at operators and service companies. Each row carries the company name, domain and location next to the verified email.",
      "Selling to manufacturers too? See the [manufacturing email list](/lists/manufacturing-email-list). Selling to contractors? See the [construction companies email list](/lists/construction-companies-email-list). Packages are in the [pricing section](#packages) below and on the [B2B lead list pricing page](/pricing).",
    ],
  },
  filters: {
    heading: "Oil and gas filters you set",
    rows: [
      ["Role", "Operations, procurement, HSE, engineering or asset leaders"],
      ["Segment", "Upstream, midstream, downstream or oilfield services"],
      ["Company type", "Operators or service firms"],
      ["Company size", "Small service firms or large operators, set by employee band"],
      ["Location", "The areas the companies work in"],
      ["Exclusions", "Current customers, open deals or any companies to leave out"],
    ],
  },
  built: {
    heading: "How each oil and gas list is built",
    steps: builtSteps(["Brief", "You send the roles, segments, company types and sizes, locations and any companies to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Oil and gas industry email list pricing",
    lead: "The 10,000 contact package costs $199, which is $19.90 per 1,000. You pay once. No seats, subscriptions or credits are involved.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the oil and gas industry email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order an oil and gas list",
  },
  prebuilt: {
    heading: "Prebuilt oil and gas database or a list built to your brief",
    intro: "Oil and gas contacts are sold as prebuilt databases and as lists researched for one order. Here is how the two differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can be enough when you want every company in a broad segment. When your offer only suits HSE leaders at midstream operators, a list built to your brief keeps every row relevant. Comparing this with a data platform? Read [B2B data subscription or pay per list](/compare/b2b-data-subscriptions) for the comparison.",
  },
  useCases: {
    heading: "Who uses an oil and gas industry email list",
    rows: [
      ["Equipment and parts suppliers", "Reach procurement and operations leaders."],
      ["Field software and monitoring companies", "Reach engineering and asset managers. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Safety and training companies", "Reach HSE leaders."],
      ["Staffing and inspection firms", "Reach the leaders who buy these services. See [B2B lead lists for recruiters](/for/recruitment)."],
    ],
    tipsHeading: "How to get replies from oil and gas leaders",
    tips: [
      "Name the segment and the site type in the first line.",
      "Lead with uptime, safety or cost per well.",
      "Write to procurement about contracts and to operations about the field.",
      "Keep it short and make one clear ask.",
      "Start with one follow up and test more on your own audience.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is an oil and gas industry email list?", "An oil and gas industry email list is a file of operations, procurement, HSE and engineering leaders at oil and gas companies and service firms with names, titles, verified business emails and company details. Equipment, software and safety companies use it for outreach. Clean Rows builds each list fresh to the roles and segments you choose."],
    ["Can I target one segment?", "Yes. Choose upstream, midstream, downstream or oilfield services and we check each company's own website for that work. You can add role, company size and location."],
    ["Do you include service companies?", "Yes. Oilfield service firms are included unless you ask for operators only. You can split them into two title rules in one order."],
    ["Do you include mobile numbers?", "Yes, where public sources list one. Mobiles appear on roughly 50 to 60 percent of rows across our lists and each one is marked. Each row also carries the company HQ phone."],
    ["How fresh is the data?", "Research starts when you order; nothing comes from a stored file. Emails go through two verification tools, then a person reviews the whole list."],
    ["How much does an oil and gas industry email list cost?", "Your oil and gas industry email list at 10,000 contacts is $199, paid once. 50,000 contacts cost $799 and 100,000 or more get a custom quote. There are no seats or subscriptions."],
  ],
  closing: {
    heading: "Get an oil and gas industry email list sample built to your brief",
    body: "Send the roles, segments, company sizes and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.",
    crossLink: "Selling to manufacturers too? See the [manufacturing email list](/lists/manufacturing-email-list). Selling to mines and quarries? See the [mining industry email list](/lists/mining-industry-email-list). Selling to contractors? See the [construction companies email list](/lists/construction-companies-email-list).",
  },
  preview: {
    heading: "How an oil and gas list row is laid out",
    fileName: "oil_and_gas_email_list.csv",
    rows: [
      ["BC", "B•••• C•••••", "Operations Manager · Upstream production", "b•••••@••••••.com"],
      ["GT", "G•••• T•••••", "Procurement Manager · Oilfield services", "g•••••@••••••.com"],
      ["HV", "H•••• V•••••", "HSE Director · Midstream pipelines", "h•••••@••••••.com"],
      ["KP", "K•••• P•••••", "Drilling Engineer · Upstream drilling", "k•••••@••••••.com"],
      ["MF", "M•••• F•••••", "Maintenance Manager · Refining", "m•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterTitles",
      id: "role-oilgas-offer",
      kicker: "BY WHAT YOU SELL",
      heading: "Which oil and gas roles to ask for by what you sell",
      intro: "Match the role to your offer, because each team buys different things. Use this as a starting title map and adjust it to your brief.",
      columns: ["What you sell", "Roles to start with"],
      rows: [
        ["Equipment and parts", "Procurement Managers and Operations Managers"],
        ["Field software and monitoring", "Engineering Managers and Asset Managers"],
        ["Safety and training", "HSE Managers and Safety Directors"],
        ["Services to service firms", "Owners and Presidents"],
      ],
    },
    {
      at: "afterExtra",
      id: "role-oilgas-segment",
      kicker: "BY SEGMENT",
      heading: "Oil and gas email lists by segment",
      intro: "Clean Rows builds oil and gas email lists by segment, including upstream, midstream, downstream and oilfield services. We check each company's own website for the segments you name.",
      subheading: "Segments you can brief",
      columns: ["Segment", "What these companies do", "What to say in your brief"],
      rows: [
        ["Upstream", "Exploration, drilling and production", "Whether drilling contractors count"],
        ["Midstream", "Pipelines, storage and transport", "Whether gathering companies count"],
        ["Downstream", "Refining and distribution", "Whether fuel distributors count"],
        ["Oilfield services", "Equipment, crews and services for operators", "The service types you mean"],
      ],
      close: ["One company can work in several segments, so tell us how to treat it. You can add role, company size and location to any segment."],
    },
  ],
  useCasesTable: {
    intro: "Equipment suppliers, software companies, safety providers and service firms can all brief the same kind of list with different roles and filters.",
    columns: ["Buyer type", "What you offer oil and gas companies", "Roles to put in your brief", "Filters that matter"],
    rows: [
      ["Equipment and parts suppliers", "Equipment, parts and consumables", "Procurement Managers and Operations Managers", "Segment and location"],
      ["Field software and monitoring companies", "Production, maintenance or monitoring software", "Engineering Managers and Asset Managers", "Segment and company size"],
      ["Safety and training companies", "Training, PPE or compliance tools", "HSE Managers and Safety Directors", "Segment"],
      ["Staffing and inspection firms", "Crews, inspection or environmental services", "Operations Managers and Owners", "Location and company type"],
    ],
    notes: [
      "Every row is a contact at their work address. The oil and gas industry email list holds no personal emails.",
      "See [lead lists for SaaS sales teams](/for/saas) or [B2B lead lists for recruiters](/for/recruitment).",
    ],
  },
  serviceSchema: serviceSchema(
    "Oil and gas industry email list",
    "Oil and gas industry email lists of operations, procurement, HSE and engineering leaders at operators and service firms, built fresh to the buyer's brief by role, segment, company size and location from public B2B sources. Emails checked with two verification tools and every oil and gas industry email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/oil-and-gas-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/manufacturing-email-list", "Manufacturing", "Plant, operations and procurement leaders."],
    ["/lists/construction-companies-email-list", "Construction companies", "Owners, project managers and estimators."],
    ["/lists/coo-email-list", "COOs", "COOs, VPs and directors of operations."],
  ],
});

// ---------------------------------------------------------------------------
// 09r Hospital CEO (recruiters template, healthcare copy rules)
// ---------------------------------------------------------------------------
rolePages.push({
  key: "hospital-ceo",
  slug: "hospital-ceo-email-list",
  meta: {
    title: "Hospital CEO Email List: 10,000 for $199 | Clean Rows",
    description:
      "A hospital CEO email list built to your brief: hospital CEOs, presidents and administrators by hospital type, size and location. 10,000 contacts for $199.",
    label: "Hospital CEO email list",
    serviceName: "Hospital CEO email list",
    audience: "Health software, consulting, staffing and supply companies selling to hospital leaders",
  },
  hero: {
    title: "Hospital CEO email list",
    accent: "CEOs, presidents and administrators",
    intro:
      "A hospital CEO email list from Clean Rows gives you hospital CEOs, presidents and administrators at the hospitals you choose, with verified business emails and hospital details, plus LinkedIn URLs where found. We build it to the roles, hospital type, size and locations you set and send 10,000 contacts for $199 as a CSV or Google Sheet within 24 hours.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "hospital_ceo_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["HC", "Hospital CEO"],
      ["PR", "Hospital President"],
      ["AD", "Hospital Administrator"],
    ],
    chips: ["Business emails only", "Hospital types"],
  },
  sample: { heading: "Sample rows from a hospital CEO email list", intro: "Real rows with emails and phone numbers masked. Every hospital CEO email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every hospital CEO contact list",
    intro: fieldsIntro,
    titleExample: "Chief Executive Officer",
    titleNote: "Every row, checked against your hospital title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which titles a hospital CEO email list can cover",
    intro:
      "The top title at a hospital changes with its size and ownership. Larger hospitals have a CEO or president, smaller and rural hospitals often have an administrator and health systems add regional leaders. Name the titles you want and we match them to your brief before research starts.",
    rows: [
      ["Hospital CEO, Chief Executive Officer", "Runs the hospital", "You sell anything hospital wide"],
      ["Hospital President", "Leads a hospital inside a health system", "You sell to system hospitals"],
      ["Hospital Administrator", "Runs a smaller or rural hospital", "You sell to smaller hospitals"],
      ["Chief Operating Officer", "Runs hospital operations", "You sell operations, staffing or facility services"],
      ["Chief Financial Officer", "Owns hospital finance", "You sell revenue cycle or finance services"],
      ["Health System Regional President", "Leads several hospitals in a system", "You sell to health systems"],
    ],
    closing:
      "Tell us which rows you want and which hospital types count. Clinical leaders are left out unless you ask; see the physicians and nurses lists for those roles. A CEO list and a CFO list can come from one order with two title rules.",
  },
  count: {
    heading: "How many hospital leader contacts can you get?",
    p1: "We do not sell a fixed file of hospital leaders, so there is no standard size. Each hospital has only a few top leaders, so hospital type and location change the count most.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "HOSPITAL LEADER LISTS",
    heading: "A hospital CEO email list for health software, consulting and staffing companies",
    paragraphs: [
      "Health software companies use the list to reach the leaders who sign off hospital wide systems. Consulting firms use it to reach CEOs and COOs. Staffing firms use it to reach the leaders who approve contracts.",
      "Supply and facility services companies use the same list to reach hospital administrators. The hospital CEO email list holds business contact data from public B2B sources only. It holds no patient data and we honor removal requests.",
      "Selling to the wider care provider? See the [healthcare email list](/lists/healthcare-email-list). Selling to surgery centers? See the [ambulatory surgery centers email list](/lists/ambulatory-surgery-centers-email-list). Packages are in the [pricing section](#packages) below and on the [B2B lead list pricing page](/pricing).",
    ],
  },
  filters: {
    heading: "Hospital filters you set",
    rows: [
      ["Title", "CEOs, presidents, administrators, COOs or CFOs"],
      ["Hospital type", "General, critical access, children's, specialty or teaching hospitals"],
      ["Ownership", "Independent hospitals or hospitals in a health system"],
      ["Hospital size", "Small or large hospitals, set by employee band"],
      ["Location", "The areas the hospitals serve"],
      ["Exclusions", "Current customers, open deals or any hospitals to leave out"],
    ],
  },
  built: {
    heading: "How each hospital CEO list is built",
    steps: builtSteps(["Brief", "You send the titles, hospital types, ownership, sizes, locations and any hospitals to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Hospital CEO email list pricing",
    lead: "The 10,000 contact package costs $199, which is $19.90 per 1,000. You pay once. No seats, subscriptions or credits are involved.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the hospital CEO email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a hospital CEO list",
  },
  prebuilt: {
    heading: "Prebuilt hospital database or a list built to your brief",
    intro: "Hospital leader contacts are sold as prebuilt databases and as lists researched for one order. Here is how the two differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can be enough when you want every hospital in a broad region. When your offer only suits one hospital type or size, a list built to your brief keeps every row relevant. Comparing this with a data platform? Read [B2B data subscription or pay per list](/compare/b2b-data-subscriptions) for the comparison.",
  },
  useCases: {
    heading: "Who uses a hospital CEO email list",
    rows: [
      ["Health software companies", "Reach the leaders who sign off hospital wide systems. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Healthcare consulting firms", "Reach CEOs and COOs."],
      ["Healthcare staffing firms", "Reach the leaders who approve contracts. See [B2B lead lists for recruiters](/for/recruitment)."],
      ["Supply and facility services companies", "Reach hospital administrators."],
    ],
    tipsHeading: "How to get replies from hospital leaders",
    tips: [
      "Name the hospital type in the first line.",
      "Lead with staff time, cost or patient flow.",
      "Keep numbers plain and easy to check.",
      "Keep it short and make one clear ask.",
      "Start with one follow up and test more on your own audience.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a hospital CEO email list?", "A hospital CEO email list is a file of hospital CEOs, presidents and administrators with names, titles, verified business emails and hospital details. Health software, consulting and staffing companies use it for outreach. Clean Rows builds each list fresh to the titles and hospital types you choose."],
    ["Do you include hospital administrators?", "Yes. Smaller and rural hospitals often have an administrator instead of a CEO, so we include them unless you ask for CEOs only."],
    ["Can I add other hospital executives?", "Yes. Add COOs, CFOs, CNOs or regional presidents as separate title rules and we build one hospital executives email list in the same order. Every row shows the exact job title, so you can split the file by role."],
    ["Does the hospital CEO email list include patient data?", "No. The hospital CEO email list holds business contact data from public B2B sources only. It never includes patient data or personal emails."],
    ["Do you verify medical licenses?", "No. We match each person by the title and hospital they list in public sources. Licenses and credentials are not checked and every removal request is honored."],
    ["How much does a hospital CEO email list cost?", "Your hospital CEO email list at 10,000 contacts is $199, paid once. 50,000 contacts cost $799 and 100,000 or more get a custom quote. There are no seats or subscriptions."],
  ],
  closing: {
    heading: "Get a hospital CEO email list sample built to your brief",
    body: "Send the titles, hospital types, sizes and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.",
    crossLink: "Selling to the whole leadership team? See the [healthcare executives email list](/lists/healthcare-executives-email-list). Selling to surgery centers? Try the [ambulatory surgery centers email list](/lists/ambulatory-surgery-centers-email-list) instead.",
  },
  preview: {
    heading: "How a hospital CEO list row is laid out",
    fileName: "hospital_ceo_email_list.csv",
    rows: [
      ["RG", "R•••• G•••••", "Chief Executive Officer · General hospital", "r•••••@••••••.com"],
      ["AL", "A•••• L•••••", "Hospital Administrator · Critical access hospital", "a•••••@••••••.com"],
      ["NP", "N•••• P•••••", "Hospital President · Health system hospital", "n•••••@••••••.com"],
      ["CW", "C•••• W•••••", "Chief Operating Officer · Children's hospital", "c•••••@••••••.com"],
      ["JM", "J•••• M•••••", "Chief Financial Officer · Teaching hospital", "j•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterTitles",
      id: "role-hospital-type",
      kicker: "BY HOSPITAL TYPE",
      heading: "Which hospital titles to ask for by hospital type",
      intro: "Match the title to the hospital type, because the top title changes with it. Start from these rows and edit them to match your offer.",
      columns: ["Hospital type", "Titles to start with"],
      rows: [
        ["Small and rural hospitals", "Hospital Administrators and CEOs"],
        ["Independent hospitals", "CEOs, COOs and CFOs"],
        ["Health system hospitals", "Hospital Presidents and Regional Presidents"],
      ],
    },
    {
      at: "afterExtra",
      id: "role-hospital-kinds",
      kicker: "BY HOSPITAL KIND",
      heading: "Hospital CEO email lists by kind of hospital",
      intro: "Clean Rows builds hospital CEO email lists by kind of hospital, including general, critical access, children's, specialty and teaching hospitals. We check each hospital's own website for the kinds you name.",
      subheading: "Kinds of hospital you can brief",
      columns: ["Kind", "What these hospitals do", "What to say in your brief"],
      rows: [
        ["General hospitals", "Broad inpatient and emergency care", "Bed size or employee band"],
        ["Critical access hospitals", "Small rural hospitals", "Whether administrators count"],
        ["Children's hospitals", "Care for children", "Whether units inside general hospitals count"],
        ["Specialty hospitals", "One type of care, such as orthopedics or rehabilitation", "The specialties you mean"],
        ["Teaching hospitals", "Care plus medical training", "Whether academic medical centers count"],
      ],
      close: ["A hospital can fit several of these, so tell us how to treat it. You can add ownership, size and location to any kind."],
    },
  ],
  useCasesTable: {
    intro: "Health software companies, consultancies, staffing firms and supply companies can all brief the same kind of list with different titles and filters.",
    columns: ["Buyer type", "What you offer hospitals", "Titles to put in your brief", "Filters that matter"],
    rows: [
      ["Health software companies", "Hospital wide systems", "CEOs and COOs", "Hospital type and size"],
      ["Healthcare consulting firms", "Strategy, finance or operations advice", "CEOs, COOs and CFOs", "Ownership and size"],
      ["Healthcare staffing firms", "Clinical and admin staffing", "CEOs and Hospital Administrators", "Location and hospital type"],
      ["Supply and facility services companies", "Supplies, cleaning or maintenance", "Hospital Administrators and COOs", "Location and size"],
    ],
    notes: [
      "The hospital CEO email list holds business contact data from public B2B sources only. It never includes patient data or personal emails.",
      "See [lead lists for SaaS sales teams](/for/saas) or [B2B lead lists for recruiters](/for/recruitment).",
    ],
  },
  serviceSchema: serviceSchema(
    "Hospital CEO email list",
    "Hospital CEO, president and administrator email lists built fresh to the buyer's brief by title, hospital type, size and location from public B2B sources. Business contact data only. Emails checked with two verification tools and every hospital CEO email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/hospital-ceo-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/healthcare-email-list", "Healthcare providers", "Administrators and purchasing leaders at care providers."],
    ["/lists/healthcare-executives-email-list", "Healthcare executives", "Hospital and health system executives."],
    ["/lists/ambulatory-surgery-centers-email-list", "Surgery centers", "ASC administrators, medical directors and owners."],
  ],
});

// ---------------------------------------------------------------------------
// 09s Medical device manufacturers (recruiters template)
// ---------------------------------------------------------------------------
rolePages.push({
  key: "medical-device-manufacturers",
  slug: "medical-device-manufacturers-email-list",
  meta: {
    title: "Medical Device Manufacturers Email List | Clean Rows",
    description:
      "A medical device manufacturers email list built to your brief: operations, quality, regulatory and sales leaders at device makers. 10,000 for $199.",
    label: "Medical device manufacturers email list",
    serviceName: "Medical device manufacturers email list",
    audience: "Contract manufacturing, quality, regulatory and software companies selling to device makers",
  },
  hero: {
    title: "Medical device manufacturers email list",
    accent: "operations, quality, regulatory and sales",
    intro:
      "A medical device manufacturers email list from Clean Rows gives you owners and operations, quality, regulatory and sales leaders at device makers, with verified business emails and company details, plus LinkedIn URLs where found. We build it to the roles, device category, company size and locations you set and the 10,000 contact package ($199) arrives as a CSV or Google Sheet in 24 hours.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "medical_device_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["QA", "VP of Quality"],
      ["RA", "Regulatory Affairs Director"],
      ["OP", "Operations Director"],
    ],
    chips: ["Verified emails", "Device categories"],
  },
  sample: { heading: "Sample rows from a medical device manufacturers email list", intro: "Real rows with emails and phone numbers masked. Every medical device manufacturers email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every medical device contact list",
    intro: fieldsIntro,
    titleExample: "Director of Regulatory Affairs",
    titleNote: "Every row, checked against your medical device title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which roles a medical device manufacturers email list can cover",
    intro:
      "Device makers buy through several teams. Owners and executives sign off, operations runs production and suppliers, quality and regulatory own compliance and sales leaders run the commercial team. You choose the roles and we match the titles to your brief before research starts.",
    rows: [
      ["Owner, CEO, President", "Runs the company", "You sell anything company wide"],
      ["VP of Operations, Operations Director", "Runs production and suppliers", "You sell contract manufacturing, parts or equipment"],
      ["VP of Quality, Quality Manager", "Owns the quality system", "You sell quality software, testing or audits"],
      ["Regulatory Affairs Director, Regulatory Manager", "Owns submissions and compliance", "You sell regulatory consulting or software"],
      ["VP of Sales, Commercial Director", "Runs the sales team", "You sell sales tools, distribution or training"],
      ["R&D Director, Engineering Manager", "Leads product design", "You sell design, testing or engineering services"],
    ],
    closing:
      "Tell us which rows you want and which device categories count. Field staff are left out by default. A quality list and a regulatory list can come from one order with two title rules.",
  },
  count: {
    heading: "How many medical device contacts can you get?",
    p1: "We do not sell a fixed file of device makers, so there is no standard size. Device category and role change the count most: regulatory directors at implant makers return far fewer rows than operations leaders across all device makers.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "MEDICAL DEVICE LISTS",
    heading: "A medical device manufacturers email list for contract makers, quality and regulatory sellers",
    paragraphs: [
      "Contract manufacturers and parts suppliers use the list to reach operations leaders. Quality software and testing labs use it to reach quality managers. Regulatory consultancies use it to reach regulatory affairs leaders.",
      "Sales training, distribution and software companies use the same list to reach commercial leaders at device makers. Each medical device manufacturers row carries the company name, domain and location next to the verified email.",
      "Selling to manufacturers in other sectors? See the [manufacturing email list](/lists/manufacturing-email-list). Selling to the doctors who use devices? See the [physicians email list](/lists/physicians-email-list). See the [packages](#packages) further down or the full [pricing page](/pricing).",
    ],
  },
  filters: {
    heading: "Medical device filters you set",
    rows: [
      ["Role", "Owners, operations, quality, regulatory, sales or R&D leaders"],
      ["Device category", "Diagnostics, implants, surgical instruments, monitoring or any category the company lists"],
      ["Company size", "Small device makers or larger companies, set by employee band"],
      ["Location", "The locations of the companies you sell to"],
      ["Target accounts", "Your own list of company names or domains to build from"],
      ["Exclusions", "Current customers, open deals or any companies to leave out"],
    ],
  },
  built: {
    heading: "How each medical device list is built",
    steps: builtSteps(["Brief", "You send the roles, device categories, company sizes, locations and any companies to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Medical device manufacturers email list pricing",
    lead: "The 10,000 contact package costs $199, which is $19.90 per 1,000. You pay once. There are no seats, no subscription and no credits.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the medical device manufacturers email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a device maker list",
  },
  prebuilt: {
    heading: "Prebuilt medical device database or a list built to your brief",
    intro: "Medical device contacts are sold as prebuilt databases and as lists researched for one order. Here is how the two differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can be enough when you want every device maker in a broad category. When your offer only suits regulatory leaders at one kind of device maker, a list built to your brief keeps every row relevant. Not sure a list suits you better than a platform? Our page on [subscription or pay per list](/compare/b2b-data-subscriptions) sets out the trade offs.",
  },
  useCases: {
    heading: "Who uses a medical device manufacturers email list",
    rows: [
      ["Contract manufacturers and parts suppliers", "Reach operations leaders."],
      ["Quality software and testing labs", "Reach quality managers. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Regulatory consultancies", "Reach regulatory affairs leaders."],
      ["Sales and distribution partners", "Reach commercial leaders."],
    ],
    tipsHeading: "How to get replies from device makers",
    tips: [
      "Name the device category in the first line.",
      "Lead with time to market, audit results or cost per unit.",
      "Write to quality and regulatory leaders in plain, precise terms.",
      "Keep it short and make one clear ask.",
      "Send one follow up first and test more with your own medical device manufacturers contacts.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a medical device manufacturers email list?", "A medical device manufacturers email list is a file of owners and operations, quality, regulatory and sales leaders at device makers with names, titles, verified business emails and company details. Contract manufacturers, quality software companies and regulatory consultancies use it for outreach. Clean Rows builds each list fresh to the roles and device categories you choose."],
    ["Can I target quality and regulatory leaders only?", "Yes. Ask for quality and regulatory titles and we leave other roles out. You can split them into two title rules in one order."],
    ["Can I filter by device category?", "Yes. Choose diagnostics, implants, surgical instruments, monitoring or any category the company lists and we check each company's own website for that work."],
    ["Do you include mobile numbers?", "Yes, if one appears in public sources. Mobiles appear on roughly 50 to 60 percent of rows across our lists and each one is marked. You also get the company HQ phone on every row."],
    ["How fresh is the data?", "Each medical device manufacturers email list is researched when you order, not pulled from a stored file. Two verification tools check each email and a person reads the medical device manufacturers email list before it ships."],
    ["How much does a medical device manufacturers email list cost?", "The 10,000 contact package costs $199 at Clean Rows, paid once. The 50,000 package is $799 and anything from 100,000 up is quoted. Nothing renews and nothing is billed per seat."],
  ],
  closing: {
    heading: "Get a medical device manufacturers email list sample built to your brief",
    body: "Send the roles, device categories, company sizes and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.",
    crossLink: "Selling to manufacturers in other sectors? See the [manufacturing email list](/lists/manufacturing-email-list). Selling to pharma sales teams? See the [pharmaceutical sales representatives email list](/lists/pharmaceutical-sales-reps-email-list).",
  },
  preview: {
    heading: "How a medical device list row is laid out",
    fileName: "medical_device_email_list.csv",
    rows: [
      ["QK", "Q•••• K•••••", "VP of Quality · Surgical instruments", "q•••••@••••••.com"],
      ["RS", "R•••• S•••••", "Regulatory Affairs Director · Diagnostics", "r•••••@••••••.com"],
      ["OB", "O•••• B•••••", "Operations Director · Orthopedic implants", "o•••••@••••••.com"],
      ["VT", "V•••• T•••••", "VP of Sales · Patient monitoring", "v•••••@••••••.com"],
      ["EL", "E•••• L•••••", "R&D Director · Cardiovascular devices", "e•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterTitles",
      id: "role-device-offer",
      kicker: "BY WHAT YOU SELL",
      heading: "Which device maker roles to ask for by what you sell",
      intro: "Match the role to your offer, because each team buys different things. Use this as a starting title map and adjust it to your brief.",
      columns: ["What you sell", "Roles to start with"],
      rows: [
        ["Contract manufacturing and parts", "Operations Directors and VPs of Operations"],
        ["Quality software and testing", "VPs of Quality and Quality Managers"],
        ["Regulatory services", "Regulatory Affairs Directors"],
        ["Sales tools and distribution", "VPs of Sales and Commercial Directors"],
      ],
    },
    {
      at: "afterExtra",
      id: "role-device-category",
      kicker: "BY DEVICE CATEGORY",
      heading: "Medical device email lists by device category",
      intro: "Clean Rows builds medical device email lists by category, including diagnostics, implants, surgical instruments and patient monitoring. We check each company's own website for the categories you name.",
      subheading: "Device categories you can brief",
      columns: ["Category", "What these companies make", "What to say in your brief"],
      rows: [
        ["Diagnostics", "Tests, analyzers and imaging", "Whether lab equipment counts"],
        ["Implants", "Orthopedic, cardiovascular or dental implants", "The implant types you mean"],
        ["Surgical instruments", "Instruments and surgical tools", "Whether single use products count"],
        ["Patient monitoring", "Monitors and connected devices", "Whether software only makers count"],
      ],
      close: ["One company can make several categories, so tell us how to treat it. You can add role, company size and location to any category."],
    },
  ],
  useCasesTable: {
    intro: "Contract manufacturers, quality and regulatory providers and sales partners can all brief the same kind of list with different roles and filters.",
    columns: ["Buyer type", "What you offer device makers", "Roles to put in your brief", "Filters that matter"],
    rows: [
      ["Contract manufacturers and parts suppliers", "Production, parts or sterilization", "Operations Directors", "Device category and company size"],
      ["Quality software and testing labs", "Quality systems, testing or audits", "VPs of Quality and Quality Managers", "Company size"],
      ["Regulatory consultancies", "Submissions and compliance support", "Regulatory Affairs Directors", "Device category"],
      ["Sales and distribution partners", "Distribution, training or sales tools", "VPs of Sales", "Device category and location"],
    ],
    notes: [
      "Every row is a contact at their work address. The medical device manufacturers email list holds no personal emails.",
      "See [lead lists for SaaS sales teams](/for/saas) or [B2B lead lists for agencies](/for/agencies).",
    ],
  },
  serviceSchema: serviceSchema(
    "Medical device manufacturers email list",
    "Medical device manufacturer email lists of owners and operations, quality, regulatory and sales leaders built fresh to the buyer's brief by role, device category, company size and location from public B2B sources. Emails checked with two verification tools and every medical device manufacturers email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/medical-device-manufacturers-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/manufacturing-email-list", "Manufacturing", "Plant, operations and procurement leaders."],
    ["/lists/physicians-email-list", "Physicians", "Doctors, practice owners and medical directors."],
    ["/lists/pharmaceutical-sales-reps-email-list", "Pharmaceutical sales reps", "Pharma and biotech sales teams."],
  ],
});

// ---------------------------------------------------------------------------
// 09t Ambulatory surgery centers (recruiters template, healthcare copy rules)
// ---------------------------------------------------------------------------
rolePages.push({
  key: "ambulatory-surgery-centers",
  slug: "ambulatory-surgery-centers-email-list",
  meta: {
    title: "Ambulatory Surgery Centers Email List | Clean Rows",
    description:
      "An ambulatory surgery centers email list built to your brief: ASC administrators, medical directors and owners by specialty and location. 10,000 for $199.",
    label: "Ambulatory surgery centers email list",
    serviceName: "Ambulatory surgery centers email list",
    audience: "Surgical supply, software, staffing and services companies selling to surgery centers",
  },
  hero: {
    title: "Ambulatory surgery centers email list",
    accent: "ASC administrators, medical directors and owners",
    intro:
      "An ambulatory surgery centers email list from Clean Rows gives you ASC administrators, medical directors, owners and clinical directors at the surgery centers you choose, with verified business emails and center details, plus LinkedIn URLs where found. We build it to the roles, specialties, center size and locations you set and the 10,000 contact package ($199) arrives as a CSV or Google Sheet in 24 hours.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "surgery_centers_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["AA", "ASC Administrator"],
      ["MD", "Medical Director"],
      ["CD", "Clinical Director"],
    ],
    chips: ["Business emails only", "Specialties"],
  },
  sample: { heading: "Sample rows from an ambulatory surgery centers email list", intro: "Real rows with emails and phone numbers masked. Every ambulatory surgery centers email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every surgery center contact list",
    intro: fieldsIntro,
    titleExample: "ASC Administrator",
    titleNote: "Every row, checked against your surgery center title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which roles an ambulatory surgery centers email list can cover",
    intro:
      "Surgery centers are run by a small team. The administrator runs the business, the medical director leads clinical work, the clinical director runs nursing and supplies and physician owners sign off large decisions. The roles come from you and we match the titles to your brief before research begins.",
    rows: [
      ["ASC Administrator, Executive Director", "Runs the center day to day", "You sell software, staffing or services"],
      ["Medical Director", "Leads clinical standards", "You sell clinical programs or equipment"],
      ["Clinical Director, Director of Nursing", "Runs nursing, the OR and supplies", "You sell surgical supplies or staffing"],
      ["Physician Owner, Managing Partner", "Owns the center and signs off large spend", "You sell equipment, financing or management services"],
      ["Materials Manager, Purchasing Manager", "Buys supplies and equipment", "You sell surgical supplies"],
      ["Business Office Manager", "Runs billing and scheduling", "You sell billing or revenue cycle services"],
    ],
    closing:
      "Tell us which rows you want and which specialties count. Front desk staff are left out by default. An administrator list and a materials manager list can come from one order with two title rules.",
  },
  count: {
    heading: "How many surgery center contacts can you get?",
    p1: "We do not sell a fixed file of surgery centers, so there is no standard size. Each center has a small leadership team, so specialty and location change the count most.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "SURGERY CENTER LISTS",
    heading: "An ambulatory surgery centers email list for surgical supply, software and staffing companies",
    paragraphs: [
      "Surgical supply and equipment companies use the list to reach materials managers, clinical directors and physician owners. Software and billing companies use it to reach administrators and business office managers.",
      "Staffing firms use the same list to reach clinical directors who fill nursing shifts. The ambulatory surgery centers email list holds business contact data from public B2B sources only. It holds no patient data and we honor removal requests.",
      "Selling to hospitals too? See the [hospital CEO email list](/lists/hospital-ceo-email-list). Selling to the doctors who operate? See the [physicians email list](/lists/physicians-email-list). See the [packages](#packages) further down or the full [pricing page](/pricing).",
    ],
  },
  filters: {
    heading: "Surgery center filters you set",
    rows: [
      ["Role", "Administrators, medical directors, clinical directors, owners or materials managers"],
      ["Specialty", "Orthopedics, ophthalmology, gastroenterology, pain management or multi specialty"],
      ["Ownership", "Physician owned centers or centers in a management group"],
      ["Center size", "Small or larger centers, set by employee band"],
      ["Location", "The areas the centers serve"],
      ["Exclusions", "Current customers, open deals or any centers to leave out"],
    ],
  },
  built: {
    heading: "How each surgery center list is built",
    steps: builtSteps(["Brief", "You send the roles, specialties, ownership, center sizes, locations and any centers to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Ambulatory surgery centers email list pricing",
    lead: "The 10,000 contact package costs $199, which is $19.90 per 1,000. You pay once. There are no seats, no subscription and no credits.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the ambulatory surgery centers email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a surgery center list",
  },
  prebuilt: {
    heading: "Prebuilt surgery center database or a list built to your brief",
    intro: "Surgery center contacts are sold as prebuilt databases and as lists researched for one order. Here is how the two differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can be enough when you want every center in a broad region. When your offer only suits one specialty or role, a list built to your brief keeps every row relevant. Not sure a list suits you better than a platform? Our page on [subscription or pay per list](/compare/b2b-data-subscriptions) sets out the trade offs.",
  },
  useCases: {
    heading: "Who uses an ambulatory surgery centers email list",
    rows: [
      ["Surgical supply and equipment companies", "Reach materials managers, clinical directors and owners."],
      ["Software and billing companies", "Reach administrators and business office managers. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Healthcare staffing firms", "Reach clinical directors. See [B2B lead lists for recruiters](/for/recruitment)."],
      ["Management and financing companies", "Reach physician owners."],
    ],
    tipsHeading: "How to get replies from surgery centers",
    tips: [
      "Name the specialty in the first line.",
      "Lead with case volume, turnover time or supply cost.",
      "Write to administrators about the business and to clinical directors about the OR.",
      "Keep it short and make one clear ask.",
      "Send one follow up first and test more with your own ambulatory surgery centers contacts.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is an ambulatory surgery centers email list?", "An ambulatory surgery centers email list is a file of ASC administrators, medical directors, clinical directors and owners with names, titles, verified business emails and center details. Surgical supply, software and staffing companies use it for outreach. Clean Rows builds each ambulatory surgery centers email list fresh to the roles and specialties you choose."],
    ["Can I filter by specialty?", "Yes. Choose orthopedics, ophthalmology, gastroenterology, pain management or multi specialty and we check each center's own website for that work."],
    ["Do you include physician owners?", "Yes, when you ask for them. We add physician owners and managing partners as a separate title rule."],
    ["Does the ambulatory surgery centers email list include patient data?", "No. The ambulatory surgery centers email list holds business contact data from public B2B sources only. It never includes patient data or personal emails."],
    ["Do you verify medical licenses?", "No. We match each person by the title and center they list in public sources. We do not check licenses or credentials and we honor every removal request."],
    ["How much does an ambulatory surgery centers email list cost?", "The 10,000 contact package costs $199 at Clean Rows, paid once. The 50,000 package is $799 and anything from 100,000 up is quoted. Nothing renews and nothing is billed per seat."],
  ],
  closing: {
    heading: "Get an ambulatory surgery centers email list sample built to your brief",
    body: "Send the roles, specialties, center sizes and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.",
    crossLink: "Selling to hospitals too? See the [hospital CEO email list](/lists/hospital-ceo-email-list). Selling to the doctors who operate? See the [surgeons email list](/lists/surgeons-email-list).",
  },
  preview: {
    heading: "How a surgery center list row is laid out",
    fileName: "surgery_centers_email_list.csv",
    rows: [
      ["AP", "A•••• P•••••", "ASC Administrator · Orthopedics", "a•••••@••••••.com"],
      ["MH", "M•••• H•••••", "Medical Director · Ophthalmology", "m•••••@••••••.com"],
      ["CL", "C•••• L•••••", "Clinical Director · Gastroenterology", "c•••••@••••••.com"],
      ["PO", "P•••• O•••••", "Physician Owner · Multi specialty", "p•••••@••••••.com"],
      ["MM", "M•••• M•••••", "Materials Manager · Pain management", "m•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterTitles",
      id: "role-asc-offer",
      kicker: "BY WHAT YOU SELL",
      heading: "Which surgery center roles to ask for by what you sell",
      intro: "Match the role to your offer, because each person at a center buys different things. Use this as a starting title map and adjust it to your brief.",
      columns: ["What you sell", "Roles to start with"],
      rows: [
        ["Surgical supplies", "Materials Managers and Clinical Directors"],
        ["Software and billing", "ASC Administrators and Business Office Managers"],
        ["Staffing", "Clinical Directors"],
        ["Equipment and financing", "Physician Owners and ASC Administrators"],
      ],
    },
    {
      at: "afterExtra",
      id: "role-asc-specialty",
      kicker: "BY SPECIALTY",
      heading: "Surgery center email lists by specialty",
      intro: "Clean Rows builds surgery center email lists by specialty, including orthopedics, ophthalmology, gastroenterology, pain management and multi specialty centers. We check each center's own website for the specialties you name.",
      subheading: "Specialties you can brief",
      columns: ["Specialty", "What these centers do", "What to say in your brief"],
      rows: [
        ["Orthopedics", "Joint and spine procedures", "Whether spine centers count"],
        ["Ophthalmology", "Eye surgery", "Whether cataract centers only"],
        ["Gastroenterology", "Endoscopy and related procedures", "Whether endoscopy centers count"],
        ["Pain management", "Pain procedures", "Whether interventional centers only"],
        ["Multi specialty", "Several specialties in one center", "Which specialties must be included"],
      ],
      close: ["A center can list several specialties, so tell us how to treat it. You can add ownership, size and location to any specialty."],
    },
  ],
  useCasesTable: {
    intro: "Surgical supply companies, software companies, staffing firms and management companies can all brief the same kind of list with different roles and filters.",
    columns: ["Buyer type", "What you offer surgery centers", "Roles to put in your brief", "Filters that matter"],
    rows: [
      ["Surgical supply and equipment companies", "Supplies, instruments or equipment", "Materials Managers and Clinical Directors", "Specialty"],
      ["Software and billing companies", "Scheduling, billing or records software", "ASC Administrators and Business Office Managers", "Center size"],
      ["Healthcare staffing firms", "Nursing and OR staff", "Clinical Directors", "Location"],
      ["Management and financing companies", "Management services or equipment finance", "Physician Owners", "Ownership and location"],
    ],
    notes: [
      "The ambulatory surgery centers email list holds business contact data from public B2B sources only. It never includes patient data or personal emails.",
      "See [lead lists for SaaS sales teams](/for/saas) or [B2B lead lists for recruiters](/for/recruitment).",
    ],
  },
  serviceSchema: serviceSchema(
    "Ambulatory surgery centers email list",
    "Ambulatory surgery center email lists of ASC administrators, medical directors, clinical directors and owners built fresh to the buyer's brief by role, specialty, center size and location from public B2B sources. Business contact data only. Emails checked with two verification tools and every ambulatory surgery centers email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/ambulatory-surgery-centers-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/surgeons-email-list", "Surgeons", "Surgeons, chiefs of surgery and surgical practice owners."],
    ["/lists/orthopedic-surgeons-email-list", "Orthopedic surgeons", "Surgeons by subspecialty, practice owners and medical directors."],
    ["/lists/hospital-ceo-email-list", "Hospital CEOs", "Hospital CEOs, presidents and administrators."],
  ],
});

// ---------------------------------------------------------------------------
// 10 Manufacturing
// ---------------------------------------------------------------------------
rolePages.push({
  key: "manufacturing",
  slug: "manufacturing-email-list",
  meta: {
    title: "Manufacturing Industry Email List to Your ICP | Clean Rows",
    description:
      "A manufacturing industry email list built to your ICP: plant, operations and procurement leaders and owners by sub sector. 10,000 for $199, paid once.",
    label: "Manufacturing industry email list",
    serviceName: "Manufacturing industry email list",
    audience: "B2B teams selling equipment, supplies, software and services to manufacturers",
  },
  hero: {
    title: "Manufacturing industry email list",
    accent: "plant, operations and procurement leaders",
    intro:
      "A manufacturing industry email list from Clean Rows gives you the plant managers, operations directors, procurement and supply chain heads and owners at the manufacturers you target, with verified business emails, phone numbers and company details. We research it to your sub sectors and company sizes and deliver 10,000 contacts as a CSV or Google Sheet in 24 hours.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "manufacturing_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["PM", "Plant Manager, Site Director"],
      ["OD", "VP Operations, Operations Director"],
      ["PR", "Head of Procurement"],
    ],
    chips: ["Verified emails", "Sub sectors"],
  },
  sample: { heading: "Sample rows from a manufacturing email list", intro: "Real rows with emails and phone numbers masked. Every manufacturing industry email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every manufacturing contact list",
    intro: fieldsIntro,
    titleExample: "Plant Manager",
    titleNote: "Every row, checked against your plant and operations title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which manufacturing roles the list can cover",
    intro:
      "Buying at a manufacturer is split by what you sell. The plant manager decides what runs on the floor, procurement decides who supplies it and the owner or operations head signs off anything large. Pick the roles and we match the titles to your brief before research starts.",
    rows: [
      ["Owner, President, Managing Director", "Runs the company, common at family and privately held manufacturers", "You sell to smaller manufacturers or need final sign off"],
      ["VP Operations, Operations Director, COO", "Owns output, cost and every plant", "You sell anything that changes how production runs"],
      ["Plant Manager, Site Director", "Runs one site, its staff and its equipment", "You sell machinery, maintenance, safety or floor software"],
      ["Head of Procurement, Purchasing Manager", "Chooses suppliers and negotiates contracts", "You sell raw materials, parts, packaging or MRO supplies"],
      ["Supply Chain Director, Logistics Manager", "Owns inbound materials, stock and shipping", "You sell freight, warehousing or planning software"],
      ["Quality Manager, EHS Manager", "Owns quality systems, audits and safety", "You sell testing, certification, training or safety products"],
    ],
    closing:
      "Tell us which rows you want and whether you need one contact per site or several per company. We leave out shift supervisors, line operators and technicians unless you ask for them. A plant manager list for food producers and a procurement list for metal fabricators can come from one order with two title rules.",
  },
  count: {
    heading: "How many manufacturing contacts can you get?",
    p1: "Every manufacturing list is researched to your brief, so there is no fixed file size. Sub sector and company size set the count: a brief for plastics molders with 50 to 200 staff in a few regions is far smaller than one for every food and beverage producer.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "BY SUB SECTOR",
    heading: "A manufacturing email list split by sub sector",
    paragraphs: [
      "Manufacturing covers very different businesses, so a single manufacturing email list for every factory rarely works. A supplier of food grade packaging needs food and beverage producers, while a CNC tooling company needs machine shops and metal fabricators. We build the list around the sub sectors you name.",
      "Common sub sectors in our briefs are food and beverage, industrial machinery, metal fabrication, plastics and rubber, electronics, automotive parts, chemicals, building products and packaging. Name yours, add company size and location and we check each company's own website before it goes in the file.",
      "If the owner signs off every purchase at the companies you target, add the [CEO email list](/lists/ceo-email-list) titles to the same brief. For finance approval, see the [CFO email list](/lists/cfo-email-list). Every package is listed on the [B2B lead list pricing page](/pricing).",
    ],
  },
  filters: {
    heading: "Manufacturer filters you set",
    rows: [
      ["Sub sector", "Food and beverage, machinery, metal fabrication, plastics, electronics, automotive parts, chemicals or any other"],
      ["Company size", "Employee bands, for example 50 to 200 or 500 to 2,000"],
      ["Location", "The locations of the companies or plants you sell to"],
      ["Function", "Plant and operations, procurement and supply chain, quality and safety or ownership"],
      ["Target accounts", "Your own list of manufacturers or domains to build from"],
      ["Exclusions", "Current customers, distributors, open deals or any domains to leave out"],
    ],
  },
  built: {
    heading: "How each manufacturing list is built",
    steps: builtSteps(["Brief", "You send sub sectors, company size, locations, the plant or purchasing roles you want and any exclusions. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Manufacturing industry email list pricing",
    lead: "The 10,000 contact package costs $199. That is $19.90 per 1,000, paid once, with no seats, no subscription and no credits to use up.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the manufacturing industry email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a manufacturing list",
  },
  prebuilt: {
    heading: "Prebuilt manufacturing database or a list built to your brief",
    intro: "Manufacturer contacts come as prebuilt databases or as lists researched for your order. Here is how they compare.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt file can be quicker if its industry codes match your market. Industry codes often lump distributors and resellers in with real producers, so a list built to your brief checks that each company actually makes things in your sub sector. Comparing with a data platform? Compare the two in [B2B data subscription or pay per list](/compare/b2b-data-subscriptions).",
  },
  useCases: {
    heading: "Who uses a manufacturing industry email list",
    rows: [
      ["Industrial equipment and parts suppliers", "Reach plant managers and procurement heads at the producers who use your products."],
      ["Manufacturing software companies", "Pitch ERP, MES, maintenance and quality software to operations leaders. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Logistics and packaging companies", "Reach supply chain directors and purchasing managers who choose carriers and packaging suppliers."],
      ["Industrial recruiters and agencies", "Pitch plant leaders who are hiring or run outbound for industrial clients. See [B2B lead lists for agencies](/for/agencies)."],
    ],
    tipsHeading: "How to get replies from plant and operations leaders",
    tips: [
      "Talk about downtime, scrap, lead times or cost per unit. Those are the numbers plant leaders are judged on.",
      "Name their sub sector. A food producer and a metal fabricator worry about very different audits and machines.",
      "Call where a mobile is found. Plant managers spend much of the day on the floor, away from their inbox.",
      "Send procurement the commercial detail and the plant manager the operational detail. Both often sit on the same decision.",
      "Offer a site visit or a short trial. Manufacturers like to see equipment and services work before they commit.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a manufacturing industry email list?", "A manufacturing industry email list is a file of decision makers at manufacturers, such as plant managers, operations directors, procurement heads and owners, with verified business emails and company details. Equipment suppliers, software vendors and logistics firms use it for outreach. Clean Rows builds each list fresh to the sub sectors and company sizes you choose."],
    ["Can you split a manufacturing email list by sub sector?", "Yes. We recommend it. Name the sub sectors you sell to (such as food and beverage or metal fabrication) and we check each company's website to confirm what it makes. You can also leave out sub sectors you do not serve."],
    ["Do you separate manufacturers from distributors?", "Yes. Industry codes often mix producers with wholesalers and resellers, so a person checks whether each company makes products itself. Tell us if you want distributors included as a separate group."],
    ["Who should I contact at a manufacturer?", "Contact the plant manager for anything used on the production floor and procurement for materials, parts and supplies. Contact the operations director or owner for larger purchases that affect every site. You can include all of them in one brief."],
    ["How much does a manufacturing email list cost?", "A manufacturing industry email list of 10,000 contacts costs $199, paid once. For bigger campaigns, 50,000 contacts are $799 and 100,000 or more are quoted for your brief. No seat or subscription fees apply."],
    ["Can I get contacts for several plants at one company?", "Yes. Ask for one contact per site and we look for the plant manager at each location the company lists."],
    ["How do you verify the emails?", "We run every business email through two separate verification tools. A person then checks titles, companies and sub sectors against your brief before delivery."],
    ["Can I try a manufacturing list before I buy?", "Yes. Send your sub sectors, company size and roles and we deliver a free sample within 24 hours. No card, no call and no signup."],
    ["What information comes with each manufacturing contact?", "The fields are first and last name, exact job title, company, domain and a verified business email. They also include company phone, personal and company LinkedIn URLs where found, company size, industry and location. A mobile appears on roughly 50 to 60 percent of rows across our lists and each one is marked."],
    ["How often is the manufacturing contact data updated?", "Your list is researched to your brief when you order it. Two email verification tools check the business emails. A person then reviews the list and duplicates are removed."],
    ["Is it legal to buy a manufacturing email list?", "Buying business contact data from public B2B sources is legal in most places and the rules cover how you email people. Check the rules where your prospects are, use honest sender details and include a working opt out. We use public B2B sources only and honor removal requests. This is general information, not legal advice."],
  ],
  closing: {
    heading: "Get a manufacturing list sample built to your brief",
    body: "Send the sub sectors, company size, locations and roles you want. A free sample reaches you within 24 hours. No card, no call and no signup.",
    crossLink: "Selling to the owner or the top of the company? See the [CEO email list](/lists/ceo-email-list). Selling into heavy extraction? See the [mining industry email list](/lists/mining-industry-email-list). Need finance approval too? See the [CFO email list](/lists/cfo-email-list).",
  },
  preview: {
    heading: "How a manufacturing list row is laid out",
    fileName: "manufacturing_email_list.csv",
    rows: [
      ["WE", "W•••• E•••••", "Plant Manager · Food and beverage", "w•••••@••••••.com"],
      ["FS", "F•••• S•••••", "VP Operations · Industrial machinery", "f•••••@••••••.com"],
      ["OT", "O•••• T•••••", "Head of Procurement · Metal fabrication", "o•••••@••••••.com"],
      ["VK", "V•••• K•••••", "Supply Chain Director · Plastics and rubber", "v•••••@••••••.com"],
      ["IR", "I•••• R•••••", "Owner · Packaging", "i•••••@••••••.com"],
    ],
  },
  briefProblems: {
    heading: "Manufacturing list problems to solve in your brief",
    intro: "A broad brief can fill a file with the wrong companies or roles. Write these points down so research starts in the right place.",
    rows: [
      ["Distributors mixed in with producers", "Say you want companies that make products themselves and whether distributors go in a separate group"],
      ["Sub sectors that have no use for your product", "The sub sectors to include and any to leave out"],
      ["The wrong function for your offer", "The roles you sell to, such as plant, operations, procurement, supply chain, quality or ownership"],
      ["One contact where several sites matter", "One contact per site or several per company"],
      ["Accounts you already have", "Customers, open deals and domains to exclude"],
    ],
    close: "Send those answers with company size and locations, then check the free sample before you pay. If the delivered list misses the agreed brief, we rebuild it free or refund you.",
  },
  serviceSchema: serviceSchema(
    "Manufacturing industry email list",
    "Manufacturing industry email lists built fresh to the buyer's brief by sub sector, company size and location from public B2B sources. Emails checked with two verification tools and every manufacturing industry email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/manufacturing-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/coo-email-list", "COOs", "COOs, VPs and directors of operations."],
    ["/lists/oil-and-gas-email-list", "Oil and gas", "Operations, procurement, HSE and engineering leaders."],
    ["/lists/medical-device-manufacturers-email-list", "Medical device makers", "Operations, quality, regulatory and sales leaders."],
  ],
});

// ---------------------------------------------------------------------------
// 11 Accountants
// ---------------------------------------------------------------------------
rolePages.push({
  key: "accountants",
  slug: "accountants-email-list",
  meta: {
    title: "Accountants Email List: 10,000 for $199 | Clean Rows",
    description:
      "An accountants email list built to your brief: CPAs, partners and firm owners by firm size, services and location. A CPA email list at $199 per 10,000.",
    label: "Accountants email list",
    serviceName: "Accountants email list",
    audience: "B2B teams selling software and services to accounting firms and finance teams",
  },
  hero: {
    title: "Accountants email list",
    accent: "CPAs, partners and firm owners",
    intro:
      "An accountants email list from Clean Rows gives you the CPAs, partners and owners of the accounting firms you target, plus finance controllers where you need them, with verified business emails, phone numbers and firm details. We build it to your firm sizes, services and locations and deliver 10,000 contacts as a CSV or Google Sheet in 24 hours.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "accountants_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["MP", "Managing Partner, Firm Owner"],
      ["CP", "CPA, Partner, Tax Partner"],
      ["FC", "Financial Controller"],
    ],
    chips: ["Verified emails", "Services offered"],
  },
  sample: { heading: "Sample rows from an accountants email list", intro: "Real rows with emails and phone numbers masked. Every accountants email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every accountant contact list",
    intro: fieldsIntro,
    titleExample: "Tax Partner, CPA",
    titleNote: "Every row, checked against your accounting title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which accounting roles an accountants email list can cover",
    intro:
      "Accounting buyers sit in two places. At accounting firms the partners and owners choose software, staff and suppliers for the practice. Inside other companies the controller runs the books and often picks the tools. You choose which side you sell to and we match the titles to your brief before research starts.",
    rows: [
      ["Managing Partner, Firm Owner", "Runs the accounting firm and signs off spend", "Always, when you sell to firms"],
      ["Partner, Tax Partner, Audit Partner", "Owns a service line and its clients", "You sell to one service, such as tax software or audit tools"],
      ["CPA, Senior Accountant at small firms", "Does client work and often owns the practice at small firms", "You sell to sole practitioners and small firms"],
      ["Practice Manager, Firm Administrator", "Runs operations, staff and systems", "You sell practice management, IT or office services"],
      ["Financial Controller, Controller", "Runs accounting inside a company, not a firm", "You sell finance software or services to company finance teams"],
      ["Bookkeeping Firm Owner", "Owns a bookkeeping or payroll practice", "You sell tools or services built for bookkeepers"],
    ],
    closing:
      "Tell us which rows you want and whether controllers inside companies count. We leave out junior staff, trainees and assistants unless you ask for them. A list of tax partners at small firms and a list of controllers at mid sized companies can come from one order with two title rules.",
  },
  count: {
    heading: "How many accountant contacts can you get?",
    p1: "Each accountants email list is researched to your brief, so there is no standard size. The services you pick and the firm sizes you allow set the count; a brief for audit firms with 20 to 150 staff is much smaller than one for every tax practice in a wide region.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "CPA LISTS",
    heading: "CPA email list, accountants mailing list and accountant email database",
    paragraphs: [
      "A CPA email list keeps to licensed accountants and the firms they own. An accountants mailing list is often wider and also covers bookkeepers, enrolled agents and practice managers. Tell us which you want and we set the title map to match, so every row fits the campaign.",
      "Many buyers search for an accountant email database to filter themselves. Instead, we research the file for your order, filtered by the services each firm offers: tax, audit, bookkeeping, payroll, advisory or outsourced CFO work. We check each firm's own website for those services before it goes in the list.",
      "Selling to finance leaders inside companies instead of firms? See the [CFO email list](/lists/cfo-email-list). Full package prices are on the [B2B lead list pricing page](/pricing). You can start with a free sample.",
    ],
  },
  filters: {
    heading: "Accounting firm filters you set",
    rows: [
      ["Services offered", "Tax, audit, bookkeeping, payroll, advisory or outsourced CFO work"],
      ["Firm size", "Sole practitioners, small firms or larger firms, set by employee band"],
      ["Location", "The locations of the firms or offices you sell to"],
      ["Role", "Partners and owners only or also CPAs, practice managers and controllers"],
      ["Firm or company", "Accounting firms, finance teams inside companies or both"],
      ["Exclusions", "Current clients, open deals or any firms to leave out"],
    ],
  },
  built: {
    heading: "How each accountants list is built",
    steps: builtSteps(["Brief", "You send the services, firm sizes, locations and roles you want, plus any firms to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Accountants email list pricing",
    lead: "The 10,000 contact package costs $199. You pay $19.90 per 1,000 once, with no seats, no subscription and no credits.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the accountants email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order an accountant list",
  },
  prebuilt: {
    heading: "Prebuilt accountant database or a list built to your brief",
    intro: "You can buy accountant contacts as a prebuilt database or as a list researched for your order. Here is how the two compare.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can be enough if you want every accounting firm in a category. When your product fits one service, such as payroll software for small bookkeeping firms, a list built to your brief keeps tax and audit firms that will never buy out of the file. Comparing with a data platform? Our page on [subscription or pay per list](/compare/b2b-data-subscriptions) sets out the trade offs.",
  },
  useCases: {
    heading: "Who uses an accountants email list",
    rows: [
      ["Accounting and tax software companies", "Reach partners and practice managers who choose the firm's software. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Outsourcing and offshore staffing firms", "Pitch firm owners who need extra capacity during tax season."],
      ["Financial service providers", "Reach CPAs who refer clients for lending, insurance or wealth services."],
      ["Agencies and recruiters", "Run outbound for clients that sell to accounting firms or pitch firms that are hiring. See [B2B lead lists for agencies](/for/agencies)."],
    ],
    tipsHeading: "How to get replies from accountants",
    tips: [
      "Time it around their calendar. Firm owners have little time during the busiest weeks of tax season.",
      "Lead with billable hours. Show how your offer saves staff time or lets the firm take on more clients.",
      "Be precise. Accountants trust exact numbers and clear terms more than broad promises.",
      "Name the service you fit. A payroll practice and an audit firm need very different tools.",
      "Copy the practice manager at larger firms. They often run the evaluation for the partners.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is an accountants email list?", "An accountants email list is a file of CPAs, partners and accounting firm owners with names, titles, verified business emails and firm details. Accounting software companies, outsourcing firms and financial service providers use it for outreach. Clean Rows builds each list fresh to the firm sizes, services and locations you choose."],
    ["Is a CPA email list the same as an accountants email list?", "Not quite. A CPA email list keeps to licensed accountants, while an accountants email list can also include bookkeepers, enrolled agents and practice managers. Tell us which titles count and we match the titles to your brief before research starts."],
    ["Can I filter accounting firms by the services they offer?", "Yes. Choose tax, audit, bookkeeping, payroll, advisory or outsourced CFO work and we check each firm's own website for those services. You can also leave out firms that only offer services you do not support."],
    ["Can you include controllers at companies, not just firms?", "Yes. Financial controllers inside companies can sit in the same file or a separate one. For more senior finance leaders, see the CFO email list."],
    ["How much does an accountants email list cost?", "The 10,000 contact package costs $199 at Clean Rows, paid once. The 50,000 package is $799 and anything from 100,000 up is quoted. Nothing renews and nothing is billed per seat."],
    ["When should I email accountants?", "Avoid the weeks right before major tax deadlines, when firm owners have the least time. Plan the campaign for the weeks after the busy season, when firms have room to review software and staffing. Your free sample arrives in 24 hours, so you can plan around those dates."],
    ["How do you verify accountant emails?", "Two separate verification tools check every business email. A person then reviews firm names, services and titles against your brief before delivery."],
    ["Can I get a free sample of an accountants list?", "Yes. Send your firm size, services, locations and roles and we deliver a free sample within 24 hours. No card, no call and no signup."],
  ],
  closing: {
    heading: "Get an accountants email list sample built to your brief",
    body: "Send the firm sizes, services, locations and roles you want. We send a free sample within 24 hours. No card, no call and no signup.",
    crossLink: "Selling to finance leaders inside companies? See the [CFO email list](/lists/cfo-email-list). Selling to other professional firms? See the [lawyers email list](/lists/law-firms-email-list).",
  },
  serviceSchema: serviceSchema(
    "Accountants email list",
    "Accountant and CPA email lists built fresh to the buyer's brief by firm size, services offered and location from public B2B sources. Emails checked with two verification tools and every accountants email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/accountants-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/insurance-agents-email-list", "Insurance agents", "Independent agents, producers and agency owners."],
    ["/lists/dentists-email-list", "Dentists", "Practice owners, office managers and DSO leaders."],
    ["/lists/chiropractors-email-list", "Chiropractors", "Clinic owners and chiropractors."],
  ],
});

// ---------------------------------------------------------------------------
// 12 Small business owners
// ---------------------------------------------------------------------------
rolePages.push({
  key: "business-owners",
  slug: "business-owners-email-list",
  sampleLink: {
    href: "/samples#plumbing-company-owners",
    text: "See masked plumbing company sample rows",
  },
  meta: {
    title: "Small Business Email List: 10,000 for $199 | Clean Rows",
    description:
      "A small business email list built to your brief: owners, founders and presidents of small firms and local service businesses. 10,000 for $199, paid once.",
    label: "Small business email list",
    serviceName: "Small business email list",
    audience: "B2B teams selling to the owners of small companies",
  },
  hero: {
    title: "Small business email list",
    accent: "the owner of every company, by name",
    intro:
      "A small business email list from Clean Rows gives you the owners, founders, presidents and managing directors of the small companies you target, with their names, verified business emails, phone numbers and company details. We build it to your industries, company sizes and locations and deliver 10,000 contacts as a CSV or Google Sheet in 24 hours.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "small_business_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["OW", "Owner, Co Owner"],
      ["FO", "Founder, President"],
      ["MD", "Managing Director"],
    ],
    chips: ["Verified emails", "Owner names"],
  },
  sample: { heading: "Sample rows from a small business email list", intro: "Real rows with emails and phone numbers masked. Every small business email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every small business owner list",
    intro: fieldsIntro,
    titleExample: "Owner and President",
    titleNote: "Every row, checked against your owner title rules",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which owner titles a small business email list can cover",
    intro:
      "Small companies rarely have a buying committee. The owner reads the email, decides and pays. But owners call themselves many things, from Owner to President to Managing Director, so we match the titles to your brief before research starts.",
    rows: [
      ["Owner, Co Owner", "The person who owns the business and makes the decisions", "Always"],
      ["Founder, Cofounder", "Started the company and usually still runs it", "You sell to younger or fast growing small companies"],
      ["President", "A common title for the owner of a small company", "You sell to established small firms"],
      ["Managing Director, General Manager", "Runs the business day to day, sometimes for an owner", "You want the person who runs operations"],
      ["Principal, Managing Partner", "The owner title at small professional practices", "You sell to agencies, studios or consulting firms"],
      ["Operations Manager, Office Manager", "Handles suppliers and admin for the owner", "You sell office services and the owner delegates buying"],
    ],
    closing:
      "Tell us which rows you want and whether one contact per company is enough. Most small business briefs ask for the owner only. We leave out staff roles unless you ask, so you reach the person who can say yes.",
  },
  count: {
    heading: "How many small business contacts can you get?",
    p1: "There is no fixed file of small businesses, because we research each list to your brief. Industry and location set most of the count: a brief for dental practices in a few cities is much smaller than one for every home services company in a large region.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "OWNER CONTACTS",
    heading: "Small business owners email list with the owner's name and email",
    paragraphs: [
      "A small business owners email list is only useful if it reaches the owner, not a general inbox. So every row gives you the company owner name and email, so the owner contact email for each company sits next to the company HQ phone as a second route.",
      "Local service businesses are a common brief: plumbers, electricians, HVAC and roofing companies, landscapers, cleaning companies, dental and medical practices, salons, auto repair shops and restaurants. Name the trades or business types you sell to, then set company size and location for the areas you serve.",
      "For owners and CEOs of larger companies, see the [CEO email list](/lists/ceo-email-list). For small accounting practices, see the [accountants email list](/lists/accountants-email-list). See the [B2B lead list pricing page](/pricing) for every package.",
    ],
  },
  filters: {
    heading: "Small business filters you set",
    rows: [
      ["Business type", "Trades and local services, retail, restaurants, practices, agencies or any type you name"],
      ["Company size", "Employee bands, for example 1 to 10 or 10 to 50"],
      ["Location", "The service areas or locations of the businesses you sell to"],
      ["Owner title", "Owner only or also founders, presidents and managing directors"],
      ["Contacts per company", "One owner per company or several leaders where they exist"],
      ["Exclusions", "Franchise locations, current customers or any domains to leave out"],
    ],
  },
  built: {
    heading: "How each small business list is built",
    steps: builtSteps(["Brief", "You send the business types, company size, locations and owner titles you want, plus any exclusions. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Small business email list pricing",
    lead: "The 10,000 contact package costs $199, which is $19.90 per 1,000. One payment covers the list. No seats, no subscription and no credits.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the small business email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a business owner list",
  },
  prebuilt: {
    heading: "Prebuilt small business database or a list built to your brief",
    intro: "Small business contacts are sold as prebuilt databases and as lists researched for one order. This is how they differ.",
    rows: PREBUILT_ROWS,
    close: "Small businesses open, close and change owners often, so the date the data was gathered matters more here than for most lists. A list built to your brief is researched after you order. A person checks every owner against your brief before delivery. Not sure a list suits you better than a platform? Our page on [subscription or pay per list](/compare/b2b-data-subscriptions) sets out the trade offs.",
  },
  useCases: {
    heading: "Who uses a small business email list",
    rows: [
      ["Marketing and web agencies", "Reach owners who need websites, local search, ads or reviews. See [B2B lead lists for agencies](/for/agencies)."],
      ["Software for small businesses", "Pitch booking, invoicing, payroll and field service tools to the owner who buys them. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Business services and suppliers", "Reach owners who choose insurance, payment processing, equipment leasing or business funding."],
      ["Franchise development teams", "Reach owners of independent businesses who may want to convert or expand."],
    ],
    tipsHeading: "How to get replies from small business owners",
    tips: [
      "Write like a person, not a company. Owners reply to short, plain emails from someone they could call.",
      "Name their trade and area. A message for HVAC companies should talk about HVAC jobs, not small business in general.",
      "Lead with money or time: more jobs booked, fewer hours on admin or a lower monthly bill.",
      "Call where a mobile is found. Many owners work away from a desk and answer the phone first.",
      "Make the next step small, such as a five minute call or a quick reply with one number.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a small business email list?", "A small business email list is a file of owners and founders of small companies with names, titles, verified business emails and company details. Agencies, software companies and business service providers use it to reach the person who makes every buying decision. Clean Rows researches each list to the business types and locations you choose."],
    ["Does the list give me the company owner name and email?", "Yes. Each row names the owner or the most senior leader we can confirm, with their verified business email. You set the owner titles in the brief before research starts."],
    ["Can I target local service businesses?", "Yes. Name the trades or business types (such as plumbers, HVAC companies, dental practices or salons) and set the locations you serve. We check each business's own website before it goes in the list."],
    ["How much does a small business email list cost?", "The 10,000 contact package costs $199 at Clean Rows, paid once. The 50,000 package is $799 and anything from 100,000 up is quoted. Nothing renews and nothing is billed per seat."],
    ["Can I get one owner per company only?", "Yes. Most small business briefs ask for exactly that. We find the owner or most senior leader at each company, so you send one email per business. If a company has two owners, tell us whether you want both."],
    ["Can you leave out franchise locations?", "Yes. Ask for independent businesses only and we leave out franchise locations and chain branches. You can also ask for franchise owners as a separate group."],
    ["How do you keep small business data fresh?", "We research each list after you order, so it reflects who runs each business at that point. Every email passes two verification tools and a person reviews the list before delivery."],
    ["Can I get a free sample of a small business list?", "Yes. Send your business types, company size and locations and we deliver a free sample within 24 hours. No card, no call and no signup."],
  ],
  closing: {
    heading: "Get a small business email list sample built to your brief",
    body: "Send the business types, company size, locations and owner titles you want. You get a free sample within 24 hours. No card, no call and no signup.",
    crossLink: "Selling to the CEOs of larger companies? See the [CEO email list](/lists/ceo-email-list). Selling to the people who run operations? See the [general managers email list](/lists/general-managers-email-list). Selling to online stores? See the [Shopify store owners email list](/lists/shopify-store-owners-email-list). Selling to hotels? See the [hotel email list](/lists/hotel-email-list).",
  },
  serviceSchema: serviceSchema(
    "Small business email list",
    "Small business owner email lists built fresh to the buyer's brief by business type, company size and location from public B2B sources. Emails checked with two verification tools and every small business email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/business-owners-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/recruiters-email-list", "Recruiters", "Agency, search and in house talent teams."],
    ["/lists/real-estate-agents-email-list", "Real estate agents", "Agents, brokers and brokerage owners."],
    ["/lists/chiropractors-email-list", "Chiropractors", "Clinic owners and chiropractors."],
  ],
});

// ---------------------------------------------------------------------------
// 13 Hotels
// ---------------------------------------------------------------------------
rolePages.push({
  key: "hotels",
  slug: "hotel-email-list",
  meta: {
    title: "Hotel Email List: 10,000 Contacts for $199 | Clean Rows",
    description:
      "A hotel email list built to your brief: general managers, directors of sales, revenue managers and owners at independent or chain hotels. $199 per 10,000.",
    label: "Hotel email list",
    serviceName: "Hotel email list",
    audience: "B2B teams selling products, software and services to hotels",
  },
  hero: {
    title: "Hotel email list",
    accent: "independent and chain properties",
    intro:
      "A hotel email list from Clean Rows gives you the general managers, directors of sales, revenue managers, owners and group executives at the hotels you target, with verified business emails, phone numbers and property details. We build it to your property types, sizes and locations and deliver 10,000 contacts as a CSV or Google Sheet in 24 hours.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "hotel_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["GM", "General Manager, Hotel Manager"],
      ["DS", "Director of Sales and Marketing"],
      ["RM", "Revenue Manager"],
    ],
    chips: ["Verified emails", "Independent or chain"],
  },
  sample: { heading: "Sample rows from a hotel email list", intro: "Real rows with emails and phone numbers masked. Every hotel email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every hotel contact list",
    intro: fieldsIntro,
    titleExample: "Director of Sales and Marketing",
    titleNote: "Every row, checked against your hotel title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which hotel roles a hotel email list can cover",
    intro:
      "A hotel buys in two places. The property team runs the building, rooms and guests, while the owner or management group signs off larger spend across several hotels. Which one you need depends on what you sell, so we match the titles to your brief before research starts.",
    rows: [
      ["General Manager, Hotel Manager", "Runs the property and its budget", "Always, for anything used at the hotel"],
      ["Director of Sales, Director of Sales and Marketing", "Owns group, corporate and event bookings", "You sell marketing, booking channels or event services"],
      ["Revenue Manager, Director of Revenue", "Sets room rates and channel strategy", "You sell revenue, pricing or distribution software"],
      ["Owner, Owner Operator", "Owns one or more independent hotels", "You sell to independent hotels where the owner decides"],
      ["Hospitality group executive, VP Operations", "Runs several properties for a group or management company", "You sell across a portfolio of hotels"],
      ["Director of Operations, Rooms Division Manager", "Runs housekeeping, front desk and guest services", "You sell supplies, linen, cleaning or guest technology"],
    ],
    closing:
      "Tell us which rows you want and whether you need one contact per hotel or several. We leave out front desk, kitchen and housekeeping staff unless you ask for them. A general manager list for independent hotels and a group executive list for chains can come from one order with two title rules.",
  },
  count: {
    heading: "How many hotel contacts can you get?",
    p1: "We research every hotel list to your brief, so there is no standard size. Property type sets most of the count: a brief for independent boutique hotels in a few regions is much smaller than one for every chain property across a wide area.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "HOTELS AND HOSPITALITY",
    heading: "An email list of hotels or a hospitality industry email list",
    paragraphs: [
      "An email list of hotels starts with the properties: one or two decision makers at each hotel you target. A hospitality industry email list is wider and can add hospitality groups, management companies, resorts and serviced apartments. Tell us which you need and we set the brief to match.",
      "For a hotels email list split by property, choose independent hotels, chain and franchise properties or both, then set property size and location. Independent hotels usually buy through the owner or general manager, while chain properties often follow decisions made by the brand or the management group.",
      "If you also sell to small hospitality businesses such as guesthouses or restaurants, see the [small business email list](/lists/business-owners-email-list). For hotel marketing leaders at group level, see the [marketing directors email list](/lists/marketing-director-email-list). Prices are on the [B2B lead list pricing page](/pricing).",
    ],
  },
  filters: {
    heading: "Hotel filters you set",
    rows: [
      ["Independent or chain", "Independent hotels, chain and franchise properties or both"],
      ["Property size", "Small, mid sized or large properties, set by employee band"],
      ["Location", "The locations of the hotels or groups you sell to"],
      ["Property type", "City hotels, resorts, boutique hotels, extended stay or serviced apartments"],
      ["Level", "Property team, owner or the management group above several hotels"],
      ["Exclusions", "Current customers, open deals or any brands to leave out"],
    ],
  },
  built: {
    heading: "How each hotel list is built",
    steps: builtSteps(["Brief", "You send property types, independent or chain, property size, locations and the hotel roles you want. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Hotel email list pricing",
    lead: "The 10,000 contact package costs $199. That is $19.90 per 1,000 contacts, paid once. No seats, no subscription and no credits to use up.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the hotel email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a hotel list",
  },
  prebuilt: {
    heading: "Prebuilt hotel database or a list built to your brief",
    intro: "Hotel contacts are sold as prebuilt hospitality databases and as lists researched for your order. Here is how they compare.",
    rows: PREBUILT_ROWS,
    close: "Hotel teams change often, so a general manager in a prebuilt database may have moved on. A list built to your brief is researched after you order, so it reflects the team at each property at that point. Comparing with a data platform? Our page on [subscription or pay per list](/compare/b2b-data-subscriptions) sets out the trade offs.",
  },
  useCases: {
    heading: "Who uses a hotel email list",
    rows: [
      ["Hotel software companies", "Pitch property management, booking engine, revenue and guest messaging tools to general managers and revenue teams. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Hospitality suppliers", "Reach operations and rooms leaders who buy linen, amenities, furniture, cleaning and food service supplies."],
      ["Travel and event companies", "Reach directors of sales who handle group, corporate and event bookings."],
      ["Hospitality agencies and recruiters", "Run outbound for hotel marketing clients or pitch properties that are hiring. See [B2B lead lists for agencies](/for/agencies)."],
    ],
    tipsHeading: "How to get replies from hotel managers",
    tips: [
      "Talk about occupancy, average rate, guest reviews or labor cost. Those are the numbers hotel managers are judged on.",
      "Time it around their seasons. Managers have more time for new suppliers before the busy months, not during them.",
      "Write to the property type. A resort, a city hotel and an extended stay property have different problems.",
      "For chain properties, ask who decides. Many purchases are made by the brand or the management group, not the hotel.",
      "Offer a short demo or a trial at one property before a group wide deal.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a hotel email list?", "A hotel email list is a file of hotel decision makers, such as general managers, directors of sales, revenue managers and owners, with verified business emails and property details. Hotel software companies, hospitality suppliers and event companies use it for outreach. Clean Rows builds each list fresh to the property types and locations you choose."],
    ["Can I target independent hotels only?", "Yes. Choose independent hotels in your brief and we leave out chain and franchise properties. You can add property size, property type and location to narrow it further."],
    ["Who should I contact at a hotel?", "Contact the general manager for anything used at the property and the director of sales for marketing, booking and event services. Contact the revenue manager for pricing and distribution tools. For chain hotels, add the management group, which often makes the decision."],
    ["Is a hospitality industry email list different from a hotel list?", "Yes. A hotel list covers hotel properties, while a hospitality industry email list can also include hospitality groups, management companies, resorts and serviced apartments. Tell us how wide you want it and we match the titles to your brief before research starts."],
    ["How much does a hotel email list cost?", "The 10,000 contact package costs $199 at Clean Rows, paid once. The 50,000 package is $799 and anything from 100,000 up is quoted. Nothing renews and nothing is billed per seat."],
    ["Can I get several contacts at each hotel?", "Yes. Ask for the general manager, director of sales and revenue manager at each property and we look for all three."],
    ["How do you verify hotel emails?", "Every business email passes two separate verification tools. A person then checks titles and properties against your brief before delivery."],
    ["Can I get a free sample of a hotel list?", "Yes. Send your property types, sizes, locations and roles and we deliver a free sample within 24 hours. No card, no call and no signup."],
  ],
  closing: {
    heading: "Get a hotel email list sample built to your brief",
    body: "Send the property types, sizes, locations and hotel roles you want. We build a free sample within 24 hours. No card, no call and no signup.",
    crossLink: "Selling to small hospitality businesses too? See the [small business email list](/lists/business-owners-email-list). Selling to marketing leaders at hotel groups? See the [marketing directors email list](/lists/marketing-director-email-list).",
  },
  serviceSchema: serviceSchema(
    "Hotel email list",
    "Hotel email lists built fresh to the buyer's brief by property type, independent or chain, property size and location from public B2B sources. Emails checked with two verification tools and every hotel email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/hotel-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/business-owners-email-list", "Small business owners", "Owners of small and local businesses."],
    ["/lists/marketing-director-email-list", "Marketing leaders", "CMO, VP and Head of Marketing titles."],
    ["/lists/real-estate-agents-email-list", "Real estate agents", "Agents, brokers and brokerage owners."],
  ],
});

// ---------------------------------------------------------------------------
// 14 Retail
// ---------------------------------------------------------------------------
rolePages.push({
  key: "retail",
  slug: "retail-email-list",
  meta: {
    title: "Retail Industry Email List: 10,000 for $199 | Clean Rows",
    description:
      "A retail industry email list built to your brief: owners, store directors, buyers and ecommerce heads by category and store count. $199 per 10,000.",
    label: "Retail industry email list",
    serviceName: "Retail industry email list",
    audience: "B2B teams selling products, software and services to retailers",
  },
  hero: {
    title: "Retail industry email list",
    accent: "store, buying and ecommerce leaders",
    intro:
      "A retail industry email list from Clean Rows gives you the owners, operations and store directors, merchandising and buying heads and ecommerce leaders at the retailers you target, with verified business emails, phone numbers and company details. We build it to your categories, store counts and locations and deliver 10,000 contacts as a CSV or Google Sheet in 24 hours.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "retail_industry_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["OW", "Owner, President"],
      ["SD", "Director of Stores"],
      ["BU", "Head of Buying"],
    ],
    chips: ["Verified emails", "Store count"],
  },
  sample: { heading: "Sample rows from a retail industry email list", intro: "Real rows with emails and phone numbers masked. Every retail industry email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every retail contact list",
    intro: fieldsIntro,
    titleExample: "Director of Store Operations",
    titleNote: "Every row, checked against your retail title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which retail roles a retail industry email list can cover",
    intro:
      "Retailers buy in three places. Store operations decide what happens on the shop floor, merchandising decides what goes on the shelf and ecommerce runs the website and online orders. At an independent shop the owner covers all three. Pick the retail roles and we match the titles to your brief first.",
    rows: [
      ["Owner, President, CEO", "Runs an independent retailer or a small chain", "You sell to single stores and small chains where the owner decides"],
      ["VP Retail Operations, Director of Stores", "Owns every store, its staff and its standards", "You sell store technology, fixtures, staffing or services"],
      ["Regional Manager, District Manager", "Runs a group of stores in one area", "You sell to larger chains and need the person closest to the stores"],
      ["Head of Merchandising, Buying Director, Category Manager", "Chooses which products the stores carry", "You are a brand or wholesaler selling products into stores"],
      ["Head of Ecommerce, Director of Digital", "Runs the online store and online orders", "You sell ecommerce software, marketing or fulfillment"],
      ["Head of Loss Prevention, Head of Store Development", "Owns shrink, security or new store openings", "You sell security, store design or construction services"],
    ],
    closing:
      "Tell us which rows you want and whether store managers count at large chains. We leave out sales associates and cashiers unless you ask for them. A buyer list for specialty food stores and an operations list for apparel chains can come from one order with two title rules.",
  },
  count: {
    heading: "How many retail contacts can you get?",
    p1: "We research every retail list to your brief, so there is no fixed file size. Category and store count set most of the count: independent bookshops in a few regions return far fewer rows than every apparel retailer with five or more stores.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "RETAIL EMAIL LISTS",
    heading: "Retail email lists by category, channel and store count",
    paragraphs: [
      "Retail email lists work well when they follow how your buyer shops for suppliers. A brand pitching new products needs category buyers, while a point of sale company needs the owner of a single shop or the operations head of a chain. So we split the brief by category, store count and channel before research starts.",
      "Common categories in our retail briefs are apparel and footwear, grocery and specialty food, home and furniture, beauty and personal care, sporting goods, electronics, pet supplies and gift shops. You can ask for store based retailers, online only retailers or both.",
      "Selling to online stores built on Shopify? See the [Shopify store owners email list](/lists/shopify-store-owners-email-list). Selling to small local shops of every kind? See the [small business email list](/lists/business-owners-email-list). Prices for every package sit on the [B2B lead list pricing page](/pricing).",
    ],
  },
  filters: {
    heading: "Retailer filters you set",
    rows: [
      ["Store count", "Single store retailers, small chains or chains with many stores"],
      ["Category", "Apparel, grocery, home, beauty, sporting goods, electronics or any category you name"],
      ["Company size", "Employee bands, for example 10 to 50 or 200 to 1,000"],
      ["Location", "The locations of the retailers or stores you sell to"],
      ["Channel", "Store based, online only or both"],
      ["Exclusions", "Current customers, franchise stores or any domains to leave out"],
    ],
  },
  built: {
    heading: "How each retail list is built",
    steps: builtSteps(["Brief", "You send categories, store counts, channels, locations and the retail roles you want. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Retail industry email list pricing",
    lead: "The 10,000 contact package costs $199. That comes to $19.90 per 1,000, paid once, with no seats, no subscription and no credits.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the retail industry email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a retail list",
  },
  prebuilt: {
    heading: "Prebuilt retail database or a list built to your brief",
    intro: "Retailer contacts are sold as prebuilt databases and as lists researched for one order. Here is how they differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt file can be enough when you want every retailer in a broad category. Store counts and channels change often in retail, so a list built to your brief checks each retailer's current website and stores before it goes in the file. Not sure a list suits you better than a platform? Our page on [subscription or pay per list](/compare/b2b-data-subscriptions) sets out the trade offs.",
  },
  useCases: {
    heading: "Who uses a retail industry email list",
    rows: [
      ["Brands and wholesalers", "Reach the buyers and category managers who decide which products go into stores."],
      ["Retail software companies", "Pitch point of sale, inventory, workforce and ecommerce tools to operations and ecommerce leaders. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Store services and suppliers", "Reach the directors of stores who buy fixtures, security, cleaning, signage and logistics."],
      ["Agencies running retail outbound", "Build one retail list per client. See [B2B lead lists for agencies](/for/agencies)."],
    ],
    tipsHeading: "How to get replies from retail buyers and operators",
    tips: [
      "Talk about sales per square foot, margin, stock levels or staff hours. Those are the numbers retail leaders watch.",
      "Pitch buyers on the product, with price, margin and minimum order in the first email.",
      "Avoid their peak season. Retailers have little time for new suppliers in the weeks before major holidays.",
      "Name their category and channel. A grocery chain and an online beauty store have very different problems.",
      "Offer a trial in one store or one region before a chain wide rollout.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a retail industry email list?", "A retail industry email list is a file of decision makers at retailers, such as owners, directors of stores, buyers and ecommerce heads, with verified business emails and company details. Brands, wholesalers and retail software companies use it for outreach. Clean Rows builds each list fresh to the categories and store counts you choose."],
    ["Can I filter retailers by store count?", "Yes. Choose single store retailers, small chains or larger chains and we check each retailer's store locator or website for the count."],
    ["Can I reach retail buyers for my products?", "Yes. Ask for merchandising heads, buying directors and category managers in your product category. Larger chains usually have a buyer per category, while smaller retailers leave buying to the owner."],
    ["Do you include online only retailers?", "Yes, if you ask for them. Choose store based retailers, online only retailers or both. For stores built on Shopify, see the Shopify store owners email list."],
    ["How much does a retail industry email list cost?", "The 10,000 contact package costs $199 at Clean Rows, paid once. The 50,000 package is $799 and anything from 100,000 up is quoted. Nothing renews and nothing is billed per seat."],
    ["Can you leave out franchise stores?", "Yes. Ask for independent and corporate stores only and we leave franchise locations out. Franchise owners can come as a separate group if you want them."],
    ["How do you verify retail contacts?", "We check every business email with two separate verification tools. A person then reviews titles, categories and store counts against your brief before delivery."],
    ["Can I get a free sample of a retail list?", "Yes. Send your categories, store counts, locations and roles and we deliver a free sample within 24 hours. No card, no call and no signup."],
    ["Who should I contact at a retail business?", "Contact the owner at an independent shop, where one person often covers buying, stores and online sales. At larger chains match the role to your offer: buyers for products, store operations for shop floor services and ecommerce leaders for online tools. You can include several roles in one brief."],
    ["How current is the retail contact data?", "Your list is researched to your brief after you order it. We research every row fresh from public B2B sources. Business emails pass two verification tools and a person reviews the list before delivery."],
    ["Is it legal to send cold email to retailers?", "In most places business email outreach is allowed when you follow the local rules. Check the rules where your recipients are, use honest sender details and include a working opt out. Remove anyone who asks. This is general information, not legal advice."],
  ],
  closing: {
    heading: "Get a retail industry email list sample built to your brief",
    body: "Send the categories, store counts, channels and roles you want. A free sample arrives within 24 hours. No card, no call and no signup.",
    crossLink: "Selling to online stores on Shopify? See the [Shopify store owners email list](/lists/shopify-store-owners-email-list). Selling to local shop owners? See the [small business email list](/lists/business-owners-email-list). Selling to hotels? See the [hotel email list](/lists/hotel-email-list).",
  },
  preview: {
    "heading": "How a retail list row is laid out",
    "fileName": "retail_industry_email_list.csv",
    "rows": [
      [
        "DH",
        "D•••• H•••••",
        "Owner · Specialty food",
        "d•••••@••••••.com"
      ],
      [
        "MC",
        "M•••• C•••••",
        "Director of Stores · Apparel",
        "m•••••@••••••.com"
      ],
      [
        "SW",
        "S•••• W•••••",
        "Head of Buying · Home and furniture",
        "s•••••@••••••.com"
      ],
      [
        "RG",
        "R•••• G•••••",
        "Head of Ecommerce · Beauty",
        "r•••••@••••••.com"
      ],
      [
        "EJ",
        "E•••• J•••••",
        "Regional Manager · Sporting goods",
        "e•••••@••••••.com"
      ]
    ]
  },
  costPerContact: {
    "heading": "What a retail email list costs per contact",
    "lead": "The 10,000 contact package works out to about 2 cents a contact. The 50,000 package costs less per contact.",
    "rows": [
      [
        "10,000 contacts",
        "$199",
        "$19.90",
        "About 2 cents"
      ],
      [
        "50,000 contacts",
        "$799",
        "$15.98",
        "About 1.6 cents"
      ],
      [
        "100,000 or more",
        "Custom quote",
        "Quoted",
        "Quoted"
      ]
    ],
    "close": "There are no seats and no credits. To weigh this against a plan, see [B2B data subscription or pay per list](/compare/b2b-data-subscriptions)."
  },
  serviceSchema: serviceSchema(
    "Retail industry email list",
    "Retail industry email lists built fresh to the buyer's brief by category, store count, channel and location from public B2B sources. Emails checked with two verification tools and every retail industry email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/retail-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/shopify-store-owners-email-list", "Shopify store owners", "Owners and ecommerce managers of Shopify stores."],
    ["/lists/business-owners-email-list", "Small business owners", "Owners of small and local businesses."],
    ["/buy-b2b-leads", "Browse all lists", "Every role and industry list."],
  ],
});

// ---------------------------------------------------------------------------
// 15 Banking
// ---------------------------------------------------------------------------
rolePages.push({
  key: "banking",
  slug: "banking-email-list",
  meta: {
    title: "Banking Industry Email List: 10,000 for $199 | Clean Rows",
    description:
      "A banking industry email list built to your brief: bank and credit union executives, branch managers and compliance, risk and IT leaders. $199 per 10,000.",
    label: "Banking industry email list",
    serviceName: "Banking industry email list",
    audience: "B2B teams selling software, services and advice to banks and credit unions",
  },
  hero: {
    title: "Banking industry email list",
    accent: "banks and credit unions",
    intro:
      "A banking industry email list from Clean Rows gives you the executives, branch and regional managers and compliance, risk and IT leaders at the banks and credit unions you target, with verified business emails, phone numbers and institution details. We build it to your institution types, sizes and locations and deliver 10,000 contacts as a CSV or Google Sheet in 24 hours.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "banking_industry_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["EX", "President, CEO"],
      ["BR", "Branch Manager"],
      ["CO", "Chief Compliance Officer"],
    ],
    chips: ["Verified emails", "Banks and credit unions"],
  },
  sample: { heading: "Sample rows from a banking industry email list", intro: "Real rows with emails and phone numbers masked. Every banking industry email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every banking contact list",
    intro: fieldsIntro,
    titleExample: "SVP, Chief Risk Officer",
    titleNote: "Every row, checked against your banking title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which bank and credit union roles the list can cover",
    intro:
      "Banks buy carefully and several people usually sign off. Executives approve the budget, compliance and risk check every new supplier and IT decides whether a system can connect to the core. Branch leaders run the customer side. Tell us which roles to include and we match the titles to your brief before research starts.",
    rows: [
      ["President, CEO", "Runs the bank or credit union", "You sell strategy, advice or anything the board signs off"],
      ["CFO, Chief Lending Officer, Chief Operating Officer", "Owns finance, lending or operations across the institution", "You sell lending, payments or operations software"],
      ["Branch Manager, Regional Manager", "Runs one branch or a group of branches", "You sell branch services, equipment or customer experience tools"],
      ["Chief Compliance Officer, BSA Officer", "Owns regulatory compliance and anti money laundering checks", "You sell compliance software, audits or training"],
      ["Chief Risk Officer, Head of Risk", "Owns credit, operational and vendor risk", "You sell risk, fraud or vendor management tools"],
      ["CIO, CTO, CISO, IT Director", "Owns core systems, digital banking and security", "You sell software, security or IT services that must connect to the core"],
    ],
    closing:
      "Tell us which rows you want and whether branch staff below manager level count. We leave out tellers and loan officers unless you ask for them. A compliance list for community banks and a branch manager list for credit unions can come from one order with two title rules.",
  },
  count: {
    heading: "How many banking contacts can you get?",
    p1: "There is no fixed banking file, because each list is researched to your brief. Institution type and size set the count: compliance officers at small credit unions return far fewer rows than branch managers at every regional bank in a wide area.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "BANKING EMAIL LIST",
    heading: "A banking email list or a banking and finance industry email list",
    paragraphs: [
      "A banking email list stays with deposit taking institutions: commercial banks, community banks, savings institutions and credit unions. A banking and finance industry email list is wider and can add lenders, payment companies, wealth managers and insurers. Tell us how wide you want it and we set the brief to match.",
      "Selling to the companies that build financial products rather than the banks that use them? The [fintech companies email list](/lists/fintech) splits fintech by subsector before any contacts are added. For finance leaders at companies outside banking, see the [CFO email list](/lists/cfo-email-list).",
      "The [B2B lead list pricing page](/pricing) has every package. Or start with a free sample built to your banking brief.",
    ],
  },
  extraSections: [
    {
      id: "role-bank-branch",
      kicker: "BRANCH ROLES",
      heading: "Bank branch roles: tellers, branch managers and loan officers",
      paragraphs: [
        "Branch teams divide into branch management, lending and front counter roles. Branch managers run local branches, staffing and branch vendor decisions, while loan officers originate mortgage, consumer and commercial credit.",
        "By default our banking briefs focus on executives, compliance officers, branch managers and lending leaders and leave out bank tellers unless you ask for them. If your software, training or branch service targets tellers, loan officers or branch managers specifically, list those roles in your brief and we match public business contacts accordingly. See our [mortgage brokers email list](/lists/mortgage-brokers-email-list) for wider lending coverage.",
      ],
    },
  ],
  filters: {
    heading: "Bank and credit union filters you set",
    rows: [
      ["Institution type", "Commercial banks, community banks, savings institutions or credit unions"],
      ["Institution size", "Employee bands or branch count, for example single branch or 10 to 50 branches"],
      ["Location", "The locations of the institutions or branches you sell to"],
      ["Function", "Executive, branch, compliance and risk or IT and security"],
      ["Target institutions", "Your own list of banks or credit unions to build from"],
      ["Exclusions", "Current customers, open deals or any institutions to leave out"],
    ],
  },
  built: {
    heading: "How each banking list is built",
    steps: builtSteps(["Brief", "You send institution types, sizes, locations and the banking roles you want, plus any institutions to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Banking industry email list pricing",
    lead: "The 10,000 contact package costs $199, which is $19.90 per 1,000. Nothing renews and there are no seats or credits.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the banking industry email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a banking list",
  },
  prebuilt: {
    heading: "Prebuilt banking database or a list built to your brief",
    intro: "Banking contacts come as prebuilt databases or as lists researched for your order. This is how they compare.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can work when you want every bank in a broad category. When your product fits one institution type or function, such as fraud tools for credit union risk teams, a list built to your brief keeps the file to buyers who can say yes. Comparing with a data platform? Compare the two in [B2B data subscription or pay per list](/compare/b2b-data-subscriptions).",
  },
  useCases: {
    heading: "Who uses a banking industry email list",
    rows: [
      ["Banking software vendors", "Pitch digital banking, lending, payments and core related tools to executives and IT leaders. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Compliance and risk firms", "Reach compliance and risk officers who buy audits, training, monitoring and regulatory software."],
      ["Security and IT service providers", "Reach CIOs and CISOs who own security, infrastructure and vendor reviews."],
      ["Consultants and agencies", "Reach executives who buy strategy, marketing or growth programs. See [B2B lead lists for agencies](/for/agencies)."],
    ],
    tipsHeading: "How to get replies from bank and credit union leaders",
    tips: [
      "Lead with risk and regulation. Bankers ask first whether something is safe and compliant, then whether it works.",
      "Name the institution type. A credit union and a commercial bank have different members, rules and priorities.",
      "Mention institutions like theirs only when you can name them with permission.",
      "Expect vendor review. Offer your security and compliance documents early to shorten the cycle.",
      "Write to compliance and IT as well as the executive. They often hold a veto even when they do not sign.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a banking industry email list?", "A banking industry email list is a file of decision makers at banks and credit unions, such as executives, branch managers and compliance, risk and IT leaders, with verified business emails and institution details. Banking software vendors, compliance firms and consultants use it for outreach. Clean Rows researches each list fresh to the institution types and sizes you choose."],
    ["Do you include credit unions?", "Yes. Choose credit unions, banks or both in your brief. Credit unions often have smaller teams, so the CEO or a senior manager may cover several roles."],
    ["Can I target compliance and risk officers only?", "Yes. Ask for Chief Compliance Officers, BSA Officers and Chief Risk Officers and we leave other roles out."],
    ["Is a banking email list the same as a fintech list?", "No. A banking email list covers banks and credit unions that hold deposits, while a fintech list covers technology companies that build financial products. If you sell to both, the fintech companies email list can sit in the same order."],
    ["How much does a banking industry email list cost?", "A banking industry email list of 10,000 contacts costs $199, paid once. For bigger campaigns, 50,000 contacts are $799 and 100,000 or more are quoted for your brief. No seat or subscription fees apply."],
    ["Can I get branch managers for every branch?", "Yes. Ask for one contact per branch and we look for the manager at each branch the institution lists."],
    ["Can you build a bank teller email list?", "Yes, when you ask for bank tellers in your brief. By default a banking industry email list focuses on bank executives, compliance officers, branch managers and lending leaders, so tellers and loan officers are left out unless requested. Name the branch roles, institution types and locations you want and we check public business contact coverage for a free sample first."],
    ["How do you verify banking contacts?", "Each business email passes two separate verification tools. A person then checks titles, institutions and locations against your brief before delivery."],
    ["Can I see a free sample of a banking list?", "Yes. Send your institution types, sizes, locations and roles and we deliver a free sample within 24 hours. No card, no call and no signup."],
    ["Is it legal to email bank executives?", "Emailing bank leaders at their work address is allowed in most places when you follow the outreach rules. Identify yourself honestly, give a working opt out and act on every removal request; GDPR also applies in the UK and EU. This is general information, not legal advice."],
  ],
  closing: {
    heading: "Get a banking industry email list sample built to your brief",
    body: "Send the institution types, sizes, locations and roles you want. We deliver a free sample within 24 hours. No card, no call and no signup.",
    crossLink: "Selling to fintech companies too? See the [fintech companies email list](/lists/fintech). Selling to finance leaders outside banking? See the [CFO email list](/lists/cfo-email-list).",
  },
  serviceSchema: serviceSchema(
    "Banking industry email list",
    "Banking industry email lists built fresh to the buyer's brief by institution type, size and location from public B2B sources. Emails checked with two verification tools and every banking industry email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/banking-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/fintech", "Fintech companies", "Fintech leaders, split by subsector."],
    ["/lists/notary-signing-agents-email-list", "Notary signing agents", "Mobile notaries and loan signing agents."],
    ["/lists/mortgage-brokers-email-list", "Mortgage brokers", "Brokers, loan officers and brokerage owners."],
  ],
});

// ---------------------------------------------------------------------------
// 16 General managers
// ---------------------------------------------------------------------------
rolePages.push({
  key: "general-managers",
  slug: "general-managers-email-list",
  meta: {
    title: "General Managers Email List: 10,000 for $199 | Clean Rows",
    description:
      "A general managers email list built to your brief: general managers, COOs and operations directors who run the business day to day. $199 per 10,000.",
    label: "General managers email list",
    serviceName: "General managers email list",
    audience: "B2B teams selling to the people who run day to day operations",
  },
  hero: {
    title: "General managers email list",
    accent: "the people who run the day to day",
    intro:
      "A general managers email list from Clean Rows gives you the general managers, COOs, operations directors and operations managers at the companies you target, with verified business emails, phone numbers and company details. We research it to your industries, company sizes and sites and deliver 10,000 contacts as a CSV or Google Sheet within 24 hours.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "general_managers_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["GM", "General Manager"],
      ["CO", "COO, VP Operations"],
      ["OD", "Operations Director"],
    ],
    chips: ["Verified emails", "LinkedIn where found"],
  },
  sample: { heading: "Sample rows from a general managers email list", intro: "Real rows with emails and phone numbers masked. Every general managers email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every general manager contact list",
    intro: fieldsIntro,
    titleExample: "General Manager, Western Region",
    titleNote: "Every row, checked against your operations title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which operations titles a general managers email list can cover",
    intro:
      "The general manager is often the person who actually buys. The CEO sets direction, but the GM or operations head chooses the suppliers, tools and services that keep the business running. The title changes with company size and industry, so you choose the titles and we match the titles to your brief before research starts.",
    rows: [
      ["General Manager", "Runs a company, site or business unit with profit responsibility", "Always"],
      ["COO, Chief Operating Officer", "Runs operations across the whole company", "You sell to larger companies where operations has its own executive"],
      ["VP Operations, Operations Director", "Owns processes, teams and suppliers across sites", "You sell anything that changes how the company runs"],
      ["Operations Manager", "Runs daily operations at smaller companies or one site", "You sell to small and mid sized companies or need a hands on buyer"],
      ["Site General Manager, Branch Manager", "Runs one location of a multi site business", "You sell to each location of a chain or group"],
      ["Managing Director", "The top operating role at many private companies", "You sell to private companies where the MD runs the business"],
    ],
    closing:
      "Tell us which rows you want and whether you need one contact per company or one per site. We leave out supervisors and team leads unless you ask for them. A GM list for car dealerships and an operations director list for logistics firms can come from one order with two title rules.",
  },
  count: {
    heading: "How many general manager contacts can you get?",
    p1: "We research every general manager email list to your brief, so there is no standard size. Industry decides how common the GM title is: dealerships, hotels and restaurants use it at every site, while many offices use Operations Director instead. The titles you include change the count a lot.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "OPERATIONS LEADERS",
    heading: "Operations directors email list and operating manager contacts",
    paragraphs: [
      "An operations directors email list is the same brief one level wider: the directors and VPs who own operations across several sites or teams. Many buyers order both, with general managers for each site and operations directors for the company as a whole.",
      "Looking for the company operating manager name and email for a set of accounts? Send your company names or domains and we find the person who runs operations at each one, with their verified business email, title and LinkedIn URL where found.",
      "If the owner or CEO makes the final call, add titles from the [CEO email list](/lists/ceo-email-list). For owners of small companies, see the [small business email list](/lists/business-owners-email-list). The [B2B lead list pricing page](/pricing) lists every package.",
    ],
  },
  filters: {
    heading: "Operations filters you set",
    rows: [
      ["Industry", "Dealerships, logistics, construction, healthcare, hospitality or any industry you name"],
      ["Company size", "Employee bands, for example 50 to 200 or 500 to 2,000"],
      ["Location", "The locations of the companies or sites you sell to"],
      ["Level", "General managers only or also COOs, VPs and operations managers"],
      ["Contacts per company", "One per company or one per site"],
      ["Target accounts and exclusions", "Your own account list to build from, plus customers or domains to leave out"],
    ],
  },
  built: {
    heading: "How each general managers list is built",
    steps: builtSteps(["Brief", "You send industries, company size, locations, operations titles and any accounts to include or leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "General managers email list pricing",
    lead: "The 10,000 contact package costs $199, which works out at $19.90 per 1,000. One payment, no seats, no subscription and no credits.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the general managers email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a general manager list",
  },
  prebuilt: {
    heading: "Prebuilt operations database or a list built to your brief",
    intro: "General manager contacts are sold as prebuilt databases and as lists researched for your order. Here is how the two compare.",
    rows: PREBUILT_ROWS,
    close: "General manager is one of the broadest titles in business, so a prebuilt file often mixes site managers, sales GMs and business unit heads. A list built to your brief sets out exactly which kind of GM you want before research starts. Not sure a list suits you better than a platform? Our page on [subscription or pay per list](/compare/b2b-data-subscriptions) sets out the trade offs.",
  },
  useCases: {
    heading: "Who uses a general managers email list",
    rows: [
      ["Operations software companies", "Pitch scheduling, field service, maintenance and facilities tools to the people who run them. See [lead lists for SaaS sales teams](/for/saas)."],
      ["B2B service providers", "Reach GMs who choose staffing, cleaning, security, waste and logistics suppliers."],
      ["Equipment and supply companies", "Reach operations directors who approve equipment, vehicles and supplies across sites."],
      ["Agencies running outbound for operations focused clients", "Build one list per client. See [B2B lead lists for agencies](/for/agencies)."],
    ],
    tipsHeading: "How to get replies from general managers",
    tips: [
      "Talk about the problem on their desk this week: staff shortages, downtime, cost overruns or slow processes.",
      "Keep it practical. GMs want to know what changes on Monday morning, not a long product story.",
      "Name their site or region when the title shows it.",
      "Call where a mobile is found. Many GMs spend the day on site, away from email.",
      "Copy the operations director when a decision covers several sites.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a general managers email list?", "A general managers email list is a file of general managers, COOs and operations leaders with names, exact titles, verified business emails and company details. Operations software companies and B2B service providers use it to reach the people who run the business day to day. Clean Rows builds each list fresh to the industries and company sizes you choose."],
    ["Should I contact the general manager or the CEO?", "Contact the general manager for anything used in daily operations, such as services, equipment or operations software. Contact the CEO for company wide decisions or when the company is small enough that the CEO runs operations. You can include both in one brief."],
    ["Can I get an operations directors email list too?", "Yes. Add Operations Directors, VPs of Operations and COOs to the same brief and we match the titles to your brief before research starts. Many buyers order both levels together."],
    ["Can I include administration managers in the list?", "Yes. Add Administration Manager, Office Manager or Business Administration Manager to your title map and we include them alongside general managers and operations directors. Specify whether you want headquarters contacts or site level managers so every row matches your brief."],
    ["Can I get the operating manager for each of my target accounts?", "Yes. Send your company names or domains and we find the person who runs operations at each one."],
    ["How much does a general managers email list cost?", "The 10,000 contact package costs $199 at Clean Rows, paid once. The 50,000 package is $799 and anything from 100,000 up is quoted. Nothing renews and nothing is billed per seat."],
    ["Can I get one general manager per site?", "Yes. Ask for one contact per site and we look for the general manager at each location the company lists."],
    ["How do you verify the emails?", "Every business email goes through two separate verification tools. A person then checks titles, companies and sites against your brief before delivery."],
    ["Can I get a free sample first?", "Yes. Send your industries, company size, locations and titles and we deliver a free sample within 24 hours. No card, no call and no signup."],
  ],
  closing: {
    heading: "Get a general managers email list sample built to your brief",
    body: "Send the industries, company size, locations and operations titles you want. Your free sample arrives within 24 hours. No card, no call and no signup.",
    crossLink: "Selling to the CEO as well? See the [CEO email list](/lists/ceo-email-list). Selling to owners of small companies? See the [small business email list](/lists/business-owners-email-list).",
  },
  serviceSchema: serviceSchema(
    "General managers email list",
    "General manager and operations leader email lists built fresh to the buyer's brief by industry, company size and location from public B2B sources. Emails checked with two verification tools and every general managers email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/general-managers-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/business-owners-email-list", "Small business owners", "Owners and founders of small companies."],
    ["/lists/coo-email-list", "COOs", "COOs, VPs and directors of operations."],
    ["/lists/oil-and-gas-email-list", "Oil and gas", "Operations, procurement, HSE and engineering leaders."],
  ],
});

// ---------------------------------------------------------------------------
// 17 Software engineers
// ---------------------------------------------------------------------------
rolePages.push({
  key: "software-engineers",
  slug: "software-engineers-email-list",
  meta: {
    title: "Software Engineers Email List: 10,000 for $199 | Clean Rows",
    description:
      "A software engineers email list built to your brief: senior and staff engineers and engineering managers with verified work emails. $199 per 10,000.",
    label: "Software engineers email list",
    serviceName: "Software engineers email list",
    audience: "Technical recruiters and developer tool companies",
  },
  hero: {
    title: "Software engineers email list",
    accent: "for tech recruiters and developer tools",
    intro:
      "A software engineers email list from Clean Rows gives you software engineers, senior and staff engineers and engineering managers at the companies you target, with exact titles, verified work emails and company details, plus LinkedIn URLs where found. We build it to your specialties, seniority and locations and deliver 10,000 contacts as a CSV or Google Sheet in 24 hours.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "software_engineers_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["SE", "Senior Software Engineer"],
      ["ST", "Staff Engineer"],
      ["EM", "Engineering Manager"],
    ],
    chips: ["Verified work emails", "LinkedIn where found"],
  },
  sample: { heading: "Sample rows from a software engineers email list", intro: "Real rows with emails and phone numbers masked. Every software engineers email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every software engineer contact list",
    intro: fieldsIntro,
    titleExample: "Senior Backend Engineer",
    titleNote: "Every row, checked against your engineering title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which engineering titles a software engineers email list can cover",
    intro:
      "Engineering titles say a lot about the person: their seniority, their specialty and sometimes their main language. Recruiters filling a senior backend role and a developer tool company looking for early users need very different slices. Choose which titles count and we match them to your brief before research.",
    rows: [
      ["Software Engineer, Developer", "Builds and ships product code", "You need a wide base of engineers at your target companies"],
      ["Senior Software Engineer", "Leads features and reviews others' code", "You recruit for senior roles or sell tools engineers pick themselves"],
      ["Staff Engineer, Principal Engineer", "Sets technical direction across teams", "You sell architecture, platform or developer experience tools"],
      ["Engineering Manager", "Runs a team of engineers and hires for it", "You sell team tools or recruit through the hiring manager"],
      ["Backend, Frontend, Full Stack or Mobile Engineer", "Engineers named by specialty in their title", "You need one specialty for a role or a product"],
      ["DevOps, Platform, Data or [Machine Learning Engineer](/lists/ai-machine-learning-professionals-email-list)", "Engineers who run infrastructure, data or models", "You sell infrastructure, data or machine learning tools"],
    ],
    closing:
      "Tell us which rows you want and how senior the engineers should be. We leave out interns, students and non engineering roles unless you ask. A staff engineer list for platform tools and an engineering manager list for recruiters can come from one order with two title rules.",
  },
  count: {
    heading: "How many software engineer contacts can you get?",
    p1: "We do not sell a fixed file of developers, so there is no standard size. Specialty and seniority change the count most: staff level machine learning engineers at mid sized companies return far fewer rows than all software engineers at those companies.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "ENGINEERING EMAIL LIST",
    heading: "An engineering email list for recruiters and developer tool companies",
    paragraphs: [
      "Technical recruiters use an engineering email list in two ways. They reach engineering managers who are hiring and they approach engineers at their work address about a new role. The software engineers email list holds work contacts only: no CVs, no candidate profiles and no personal emails. For lists of employers to win as clients, see [B2B lead lists for recruiters](/for/recruitment).",
      "Developer tool companies use the same list to reach the engineers who will try the product first, then the [CTO email list](/lists/cto-email-list) to reach the person who signs the contract. A staff engineer who likes a tool is often the one who brings it to the CTO.",
      "If your buyer runs internal IT rather than product engineering, see the [CIO email list](/lists/cio-email-list). See every package on the [B2B lead list pricing page](/pricing).",
    ],
  },
  filters: {
    heading: "Engineering filters you set",
    rows: [
      ["Specialty", "Backend, frontend, full stack, mobile, DevOps, data or machine learning"],
      ["Seniority", "Engineers, senior and staff engineers or engineering managers"],
      ["Language in the title", "For example Python, Java or Go, where engineers name it in their job title"],
      ["Company type and size", "Software companies or tech teams inside other industries, by employee band"],
      ["Location", "The locations of the engineers or companies you want"],
      ["Exclusions", "Your clients, current customers or any companies to leave out"],
    ],
  },
  built: {
    heading: "How each software engineers list is built",
    steps: builtSteps(["Brief", "You send specialties, seniority, company types, locations and any companies to leave out, such as your own clients. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Software engineers email list pricing",
    lead: "The 10,000 contact package costs $199. Each 1,000 contacts works out at $19.90, paid once, with no seats and no subscription.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the software engineers email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order an engineer list",
  },
  prebuilt: {
    heading: "Prebuilt developer database or a list built to your brief",
    intro: "Engineer contacts are sold as prebuilt developer databases and as lists researched for one order. Here is how they differ.",
    rows: PREBUILT_ROWS,
    close: "Engineers change jobs often, so the date a file was gathered matters a lot for this list. A list built to your brief is researched after you order, against the specialty and seniority you set. Comparing with a seat based platform? Read [B2B data subscription or pay per list](/compare/b2b-data-subscriptions) for the comparison.",
  },
  useCases: {
    heading: "Who uses a software engineers email list",
    rows: [
      ["Technical recruiters and agencies", "Reach engineering managers who are hiring and engineers who match an open role. See [B2B lead lists for recruiters](/for/recruitment)."],
      ["Developer tool companies", "Reach the engineers who try tools first, then their managers. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Developer events and training providers", "Invite engineers by specialty to events, courses and certification programs."],
      ["Developer relations teams", "Reach engineers at target accounts before a sales conversation starts."],
    ],
    tipsHeading: "How to get replies from software engineers",
    tips: [
      "Be specific. Name the stack, the problem or the role in the first line.",
      "Skip the hype. Engineers reply to plain facts, a short example and a clear ask.",
      "For roles, share the salary range, team and tech up front. Engineers rarely reply to vague openings.",
      "For tools, offer a free tier, docs or a repo link instead of a sales call.",
      "Start with one follow up and test more on your own audience. Engineers notice and dislike long automated sequences.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a software engineers email list?", "A software engineers email list is a file of engineers and engineering managers with names, exact titles, verified work emails, LinkedIn URLs where found and company details. Technical recruiters and developer tool companies use it for outreach. Clean Rows builds each list fresh to the specialties and seniority you choose."],
    ["Is this a candidate database?", "No. The software engineers email list holds work contacts for outreach: names, titles, work emails and company details. It has no CVs, candidate profiles or personal emails."],
    ["Do you include personal or GitHub emails?", "No. We only include verified business emails at the engineer's current company. LinkedIn URLs are included where found in public sources, so you can also reach engineers there."],
    ["Can I filter engineers by programming language?", "Only through the job title. If engineers name a language in their title, such as Senior Python Engineer, we can filter on it. We do not sell tech stack data, so there is no language field beyond the title."],
    ["How much does a software engineers email list cost?", "Your software engineers email list at 10,000 contacts is $199, paid once. 50,000 contacts cost $799 and 100,000 or more get a custom quote. There are no seats or subscriptions."],
    ["Can I leave out my clients' engineers?", "Yes. Send your client and off limits company list and we leave those companies out. Recruiters usually send this list with every brief."],
    ["How do you verify engineer emails?", "Every work email passes two separate verification tools. A person then checks titles, specialties and companies against your brief before delivery."],
    ["Can I get a free sample of an engineering list?", "Yes. Send your specialties, seniority, company types and locations and we deliver a free sample within 24 hours. No card, no call and no signup."],
  ],
  closing: {
    heading: "Get a software engineers email list sample built to your brief",
    body: "Send the specialties, seniority, company types and locations you want. We deliver a free sample in 24 hours. No card, no call and no signup.",
    crossLink: "Selling to the person who signs for engineering tools? See the [CTO email list](/lists/cto-email-list). Recruiting? See [B2B lead lists for recruiters](/for/recruitment).",
  },
  serviceSchema: serviceSchema(
    "Software engineers email list",
    "Software engineer and engineering manager email lists built fresh to the buyer's brief by specialty, seniority and location from public B2B sources. Work emails checked with two verification tools and every list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/software-engineers-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/cto-email-list", "Engineering leaders", "CTO, VP and Head of Engineering titles."],
    ["/lists/cio-email-list", "IT leaders", "CIO and IT Director title map."],
    ["/for/recruitment", "Lists for recruiters", "Employer lists to win new clients."],
  ],
});

// ---------------------------------------------------------------------------
// 17b AI and machine learning professionals (doc 2026-12-02)
// ---------------------------------------------------------------------------
rolePages.push({
  key: "ai-machine-learning-professionals",
  slug: "ai-machine-learning-professionals-email-list",
  sampleLink: {
    href: "/samples#ai-ml-professionals",
    text: "See masked AI and ML sample rows",
  },
  meta: {
    title: "AI and Machine Learning Professionals Email List",
    description:
      "AI and machine learning professionals email list built to your brief: AI and ML engineers, consultants and architects. 10,000 contacts for $199, one time.",
    label: "AI and machine learning email list",
    serviceName: "AI and machine learning email list",
    audience: "AI tool companies, recruiters and AI events",
  },
  hero: {
    title: "AI and machine learning professionals email list",
    accent: "for AI tool companies, recruiters and AI events",
    intro:
      "An AI and machine learning professionals email list from Clean Rows gives you AI engineers, machine learning engineers, AI consultants, generative AI specialists and AI solutions architects at the companies you target, with exact titles, verified work emails and company details, plus LinkedIn URLs where found. We build it fresh to the roles, seniority, company types and locations you set and deliver 10,000 contacts for $199 as a CSV or Google Sheet file.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "ai_machine_learning_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["AE", "AI Engineer"],
      ["ML", "Machine Learning Engineer"],
      ["HA", "Head of AI"],
    ],
    chips: ["Verified work emails", "LinkedIn where found"],
  },
  sample: { heading: "Sample rows from an AI and machine learning email list", intro: "Real rows with emails and phone numbers masked. Every AI and machine learning email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every AI and machine learning contact list",
    intro: "See the [full field specification](/whats-in-the-file) for column formats.",
    titleExample: "Senior Machine Learning Engineer",
    titleNote: "Every row, checked against your AI title map",
    notIncluded: NOT_INCLUDED,
    rows: [
      ["First name and last name", "The name as the person writes it on their professional profile", "Every row"],
      ["Exact job title", "The title they use today, for example Senior Machine Learning Engineer", "Every row, checked against your AI title map"],
      ["Company", "Company name", "Every row"],
      ["Domain", "The company website domain", "Every row, useful for CRM matching"],
      ["Verified business email", "Work email checked with two verification tools", "Every row. No personal emails"],
      ["Mobile number", "Direct mobile where one is found in public sources", "Roughly 50 to 60 percent of rows across our lists, marked per row"],
      ["Company phone", "The main company number", "A second route when no mobile is found"],
      ["Personal LinkedIn URL", "Link to the person’s own profile", "For research and LinkedIn outreach"],
      ["Company LinkedIn URL", "Link to the company page", "For a quick read on the company"],
      ["Company size", "Employee range", "Every row, matched to your brief"],
      ["Industry", "The company’s industry", "Every row, matched to your brief"],
      ["Location", "Location for each row", "Every row, filtered to your brief"],
    ],
  },
  titleMap: {
    heading: "Which AI and machine learning titles the list can cover",
    intro:
      "AI work goes by many titles and the same job can carry several names. A company selling model evaluation tools and a recruiter filling a research role need very different slices. You choose the title families and we match the titles to your brief before research starts.",
    columns: ["Title family", "Who it usually is", "Include when"],
    rows: [
      ["AI Engineer, Applied AI Engineer", "Builds AI features into products, often on models from other providers", "You sell model APIs, evaluation tools or AI developer tools"],
      ["Machine Learning Engineer, MLOps Engineer", "Trains, deploys and runs models in production", "You sell training, serving, monitoring or data tools"],
      ["Generative AI Engineer, LLM Engineer", "Builds applications on large language models", "You sell retrieval, agent, prompt or model tools"],
      ["Applied Scientist, Research Scientist", "Designs and tests new models and methods", "You sell compute or datasets or you recruit for research roles"],
      ["AI Solutions Architect, Machine Learning Architect", "Designs how AI systems fit a company’s stack, in presales or delivery", "You sell platforms that need an architect’s approval or you partner on delivery"],
      ["AI Consultant, AI Strategy Consultant", "Advises clients on AI projects at a consultancy or as an independent", "You want delivery partners, referral partners or event speakers"],
      ["Head of AI, Director of Machine Learning", "Leads the AI team and its budget", "You need the person who approves the purchase"],
    ],
    closing:
      "Tell us which families you want and how senior people should be. We leave out students, interns and people who only list AI as a skill unless you ask. Data scientists and data engineers can be added as a separate rule. An engineer list for a product launch and a leader list for the sales team can come from one order with two title rules.",
  },
  count: {
    heading: "How many AI and machine learning contacts can you get?",
    p1: "There is no standard size, because we do not sell a fixed file. Each list is researched for your order, so the number of rows depends on the titles, seniority, company types and locations you set. Heads of AI at mid sized banks return far fewer rows than all machine learning engineers at software companies. The count is known only after the build runs.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "WHO IT IS FOR",
    heading: "An AI and machine learning professionals email list for tool companies and recruiters",
    paragraphs: [
      "AI tool and infrastructure companies use the list to reach the engineers who try a product first, then the [CTO email list](/lists/cto-email-list) or the Head of AI rows to reach the person who signs. An engineer who likes a tool is often the one who brings it to the budget holder.",
      "Technical recruiters use it to reach AI leaders who are hiring and to approach engineers at their work address about a new role. The AI and machine learning email list holds work contacts only: no CVs, no candidate profiles and no personal emails. For lists of employers to win as clients, see [B2B lead lists for recruiters](/for/recruitment).",
      "Need every engineer and not only AI roles? See the [software engineers email list](/lists/software-engineers-email-list). Selling to the team that runs internal IT? See the [IT decision makers email list](/lists/it-decision-makers-email-list).",
    ],
  },
  filters: {
    heading: "AI and machine learning filters you set",
    kicker: "FILTERS YOU SET",
    rows: [
      ["Title family", "AI engineering, machine learning, generative AI, research, architecture, consulting or AI leadership"],
      ["Seniority", "Engineers, senior and staff level, leads, heads and directors"],
      ["Words in the title", "For example LLM, NLP or computer vision, where people name them in their job title"],
      ["Company type and size", "AI companies, software companies or AI teams inside other industries, by employee band"],
      ["Consulting firms", "AI consultants and AI leads at consultancies, matched by title"],
      ["Location", "The locations of the people or companies you want"],
      ["Exclusions", "Your clients, current customers or any companies to leave out"],
    ],
  },
  built: {
    heading: "How each AI and machine learning list is built",
    steps: [
      ["Brief", "You send title families, seniority, company types, locations and any companies to leave out. A short form or an email to sales@cleanrowsdata.com is enough."],
      ["Research", "We research every row fresh from public B2B sources when you order."],
      ["Email verification", "Each business email passes two verification tools."],
      ["Deduplication", "Duplicate people and rows are removed."],
      ["Human review", "A person checks titles, companies and fit against your brief."],
      ["Delivery", "You get a CSV or Google Sheet file, ready for your CRM or sequencing tool."],
    ],
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "AI and machine learning email list pricing",
    lead: "Every package is paid once, with no seats and no subscription. 50,000 contacts cost $799 and 100,000 or more get a custom quote.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the AI and machine learning email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order an AI and machine learning list",
  },
  prebuilt: {
    heading: "Prebuilt AI contact database or a list built to your brief",
    intro: "AI and machine learning contacts are sold as prebuilt databases and as lists researched for one order. Here is how they differ.",
    rows: [
      ["When is the data gathered?", "Before you buy, on the seller’s own refresh schedule", "For your order, after you brief us"],
      ["Who decides which titles count?", "The seller’s title rules", "You, set in your brief"],
      ["How many contacts?", "A fixed total for the whole file", "Researched for your brief, so the number follows your filters"],
      ["How do you filter?", "By the seller’s categories", "Title family, seniority, company type, company size, location and exclusions"],
      ["Is it reviewed by a person?", "Depends on the seller", "Yes, every list before delivery"],
      ["How is it priced?", "Set by each seller", "$199 for 10,000 contacts, one time"],
    ],
    close: "AI titles are new and people move between them, so the date a file was gathered matters for this list. A list built to your brief is researched after you order, against the titles you set. Comparing with a seat based platform? Read [B2B data subscription or pay per list](/compare/b2b-data-subscriptions) for the comparison.",
  },
  useCases: {
    heading: "Who uses an AI and machine learning contact list",
    rows: [
      ["AI tool and infrastructure companies", "Reach the engineers who try tools first, then the leaders who approve the spend. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Technical recruiters and agencies", "Reach AI leaders who are hiring and engineers who match an open role. See [B2B lead lists for recruiters](/for/recruitment)."],
      ["AI events, courses and certification providers", "Invite engineers and scientists by title family to events, courses and programs."],
      ["Consultancies and systems integrators", "Find AI consultants and architects for delivery partnerships and referrals."],
      ["Developer relations teams", "Reach AI engineers at target accounts before a sales conversation starts."],
    ],
    tipsHeading: "How to get replies from AI and machine learning engineers",
    tips: [
      "Name the model, task or problem in the first line.",
      "Show a short demo, a notebook or the docs instead of claims.",
      "For roles, share the team, the problem and the pay range up front.",
      "Offer a free tier or a repo link before asking for a call.",
      "Start with one follow up and test more on your own audience.",
    ],
  },
  sources: {
    heading: "Data sources and compliance",
    p1: "We use public B2B sources only: professional profiles, company websites, public directories and public filings. No consumer data and no personal emails. If someone asks to be removed, we remove them. Read [where our B2B data comes from](/data-sources) and [how we handle GDPR and data rights](/gdpr).",
    p2: "Before you send, read our guides on [how to verify a B2B email list](/blog/how-to-verify-clean-b2b-email-list) and [whether it is legal to buy a B2B email list](/blog/is-it-legal-to-buy-b2b-email-list).",
  },
  faqs: [
    ["What is an AI and machine learning email list?", "An AI and machine learning email list is a file of AI engineers, machine learning engineers, AI consultants and related roles with names, exact titles, verified work emails, LinkedIn URLs where found and company details. AI tool companies, recruiters and event teams use it for outreach. Clean Rows builds each list fresh to the titles and seniority you choose."],
    ["Which AI and machine learning roles can you include?", "You can include AI engineers, machine learning and MLOps engineers, generative AI and LLM engineers, applied and research scientists, AI solutions architects, AI consultants and AI leaders. We match the titles to your brief before research starts. Data scientists and data engineers can be added as a separate rule."],
    ["Can I filter by model, framework or cloud provider?", "Only where people name it in their job title, such as LLM Engineer or NLP Engineer. We do not sell tech stack data, so there is no field for the models, frameworks or cloud providers a team uses."],
    ["How much does an AI and machine learning email list cost?", "Your AI and machine learning email list at 10,000 contacts is $199, paid once. 50,000 contacts cost $799 and 100,000 or more get a custom quote. There are no seats or subscriptions."],
    ["Is this a candidate database for AI hiring?", "No. The AI and machine learning email list holds work contacts for outreach: names, titles, work emails and company details. It has no CVs, candidate profiles or personal emails."],
    ["Can I get a free sample first?", "Yes. Send the AI titles, seniority, company types and locations you want and we deliver a free sample within 24 hours. No card, no call and no signup."],
  ],
  closing: {
    heading: "Get an AI and machine learning list sample built to your brief",
    body: "Send the titles, seniority, company types and locations you want through the [free sample form](/free-sample). We deliver a free sample within 24 hours. No card, no call and no signup.",
    crossLink: "Selling to the person who signs for AI tools? See the [CTO email list](/lists/cto-email-list). Need every engineer? See the [software engineers email list](/lists/software-engineers-email-list).",
  },
  serviceSchema: (() => {
    const s = serviceSchema(
      "AI and machine learning email list",
      "AI engineers, machine learning engineers, AI consultants, generative AI specialists and AI solutions architects with verified work emails, built to your brief.",
      `${site}/lists/ai-machine-learning-professionals-email-list`,
      "Growth: 10,000 contacts"
    );
    // The doc lists the 10,000 and 50,000 packages only.
    const offers = (s.offers as Record<string, unknown>[]).slice(0, 2);
    offers[1] = { ...offers[1], name: "Scale: 50,000 AI and machine learning contacts" };
    return { ...s, offers };
  })(),
  related: [
    ["/lists/software-engineers-email-list", "Software engineers", "Engineers and engineering managers, for tech recruiters and developer tools."],
    ["/lists/cto-email-list", "Engineering leaders", "CTO, VP and Head of Engineering titles."],
    ["/lists/it-decision-makers-email-list", "IT decision makers", "CIOs, CTOs, IT Directors and security and infrastructure heads in one brief."],
  ],
});

// ---------------------------------------------------------------------------
// 18 Shopify store owners
// ---------------------------------------------------------------------------
rolePages.push({
  key: "shopify-store-owners",
  slug: "shopify-store-owners-email-list",
  meta: {
    title: "Shopify Store Owners Email List: 10,000 Leads | Clean Rows",
    description:
      "A Shopify store owners email list built to your brief: owners, founders and ecommerce managers by category, store size and location. $199 per 10,000.",
    label: "Shopify store owners email list",
    serviceName: "Shopify store owners email list",
    audience: "B2B teams selling apps, services and supplies to Shopify stores",
  },
  hero: {
    title: "Shopify store owners email list",
    accent: "owners and ecommerce managers",
    intro:
      "A Shopify store owners email list from Clean Rows gives you the owners, founders and ecommerce managers of the Shopify stores you target, with verified business emails, phone numbers, store URLs and company details. We build it to your product categories, store sizes and locations and deliver 10,000 contacts as a CSV or Google Sheet in 24 hours.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "shopify_store_owners_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["OW", "Store Owner, Founder"],
      ["EM", "Ecommerce Manager"],
      ["HG", "Head of Growth"],
    ],
    chips: ["Verified emails", "Store URLs"],
  },
  sample: { heading: "Sample rows from a Shopify store owners email list", intro: "Real rows with emails and phone numbers masked. Every shopify store owners email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every Shopify store contact list",
    intro: fieldsIntro + " On this list the domain field is the store URL.",
    titleExample: "Founder and CEO",
    titleNote: "Every row, checked against your store title rules",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which roles a Shopify store owners email list can cover",
    intro:
      "Most Shopify stores are small teams, so the owner or founder decides almost everything. Growing brands add an ecommerce manager or a head of growth who chooses apps, agencies and marketing. You choose the roles and we match the titles to your brief before research starts.",
    rows: [
      ["Owner, Store Owner", "Owns and runs the store", "Always"],
      ["Founder, Cofounder, CEO", "Started the brand and usually still decides on spend", "You sell to brands rather than one person shops"],
      ["Ecommerce Manager, Head of Ecommerce", "Runs the store, apps, orders and fulfillment", "You sell Shopify apps, fulfillment or store services"],
      ["Head of Growth, Marketing Manager", "Owns ads, email, reviews and conversion", "You sell marketing tools or agency services"],
      ["Operations Manager", "Runs stock, suppliers and shipping", "You sell logistics, packaging or inventory tools"],
      ["Brand Manager at larger stores", "Owns the brand and product launches", "You sell creative, content or product services"],
    ],
    closing:
      "Tell us which rows you want and whether one contact per store is enough. Most Shopify briefs ask for the owner or founder only. We leave out customer service and warehouse staff unless you ask for them.",
  },
  count: {
    heading: "How many Shopify store contacts can you get?",
    p1: "We research every Shopify list to your brief, so there is no fixed file size. Product category and store size set the count: pet supply stores with a small team return far fewer rows than every apparel store on the platform.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "SHOPIFY STORES LIST",
    heading: "A Shopify stores list with the owner behind each store",
    paragraphs: [
      "A Shopify stores list on its own gives you storefronts. This list adds the person who runs each one: the owner, founder or ecommerce manager, with a verified business email. The store URL sits in the domain field, so you can open each storefront before you write.",
      "Store platform is part of the brief, not a column in the file: every store is checked during research to confirm it runs on Shopify. Clean Rows is not affiliated with Shopify. The file still has no tech stack data beyond that targeting rule.",
      "Selling to retailers with physical stores too? See the [retail industry email list](/lists/retail-email-list). For owners of local businesses of every kind, see the [small business email list](/lists/business-owners-email-list). You will find every package on the [B2B lead list pricing page](/pricing).",
    ],
  },
  filters: {
    heading: "Shopify store filters you set",
    rows: [
      ["Product category", "Apparel, beauty, home, food and drink, pet, fitness, jewelry or any category you name"],
      ["Store size", "Employee bands, for example 1 to 10 or 10 to 50"],
      ["Location", "The locations of the stores or brands you sell to"],
      ["Role", "Owners and founders only or also ecommerce and growth managers"],
      ["Target stores", "Your own list of store URLs to build from"],
      ["Exclusions", "Current customers, open deals or any store URLs to leave out"],
    ],
  },
  built: {
    heading: "How each Shopify store list is built",
    steps: builtSteps(["Brief", "You send product categories, store sizes, locations and the roles you want, plus any stores to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Shopify store owners email list pricing",
    lead: "The 10,000 contact package costs $199. You pay $19.90 per 1,000 once. No seats, no subscription and no credits.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the shopify store owners email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a Shopify store list",
  },
  prebuilt: {
    heading: "Prebuilt store database or a list built to your brief",
    intro: "Shopify store contacts come as prebuilt store databases or as lists researched for your order. This is how they compare.",
    rows: PREBUILT_ROWS,
    close: "Online stores open, close and change platforms often, so a prebuilt store database ages quickly. A list built to your brief is researched only after you order. Every store is checked against your brief before delivery. Not sure a list suits you better than a platform? Our page on [subscription or pay per list](/compare/b2b-data-subscriptions) sets out the trade offs.",
  },
  useCases: {
    heading: "Who uses a Shopify store owners email list",
    rows: [
      ["Shopify app developers", "Reach owners and ecommerce managers who install apps for reviews, upsells, subscriptions or shipping. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Ecommerce agencies", "Pitch design, ads, email marketing and conversion work to store owners. See [B2B lead lists for agencies](/for/agencies)."],
      ["Fulfillment, packaging and logistics companies", "Reach the operations side of growing stores."],
      ["Suppliers and manufacturers", "Offer products, private label or wholesale terms to stores in your category."],
    ],
    tipsHeading: "How to get replies from Shopify store owners",
    tips: [
      "Visit the store first and mention one real detail, such as a product or a page you would improve.",
      "Lead with revenue: more orders, a higher average order value or fewer abandoned carts.",
      "Keep it short and personal. Store owners get many app and agency pitches every week.",
      "Offer something they can try alone, such as a free trial, a short audit or a sample.",
      "Avoid their busiest weeks, such as the run up to major sale days.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a Shopify store owners email list?", "A Shopify store owners email list is a file of the owners, founders and ecommerce managers of stores built on Shopify, with verified business emails, store URLs and company details. App developers, ecommerce agencies and suppliers use it for outreach. Clean Rows builds each list fresh to the product categories and store sizes you choose."],
    ["How do you know a store runs on Shopify?", "Each store is checked during research before it goes in the list. Platform is a targeting rule in the brief, not a tech stack column in the file."],
    ["Is the store URL included?", "Yes. On this list the domain field is the store URL, so every row links to the storefront. You can open it before you write your first line."],
    ["Can I filter stores by product category?", "Yes. Name the categories you sell to (such as beauty, apparel or pet supplies) and we check each store's products against them. You can also leave out categories you do not serve."],
    ["How much does a Shopify store owners email list cost?", "The 10,000 contact package costs $199 at Clean Rows, paid once. The 50,000 package is $799 and anything from 100,000 up is quoted. Nothing renews and nothing is billed per seat."],
    ["Is Clean Rows connected to Shopify?", "No. Clean Rows is not affiliated with Shopify. We research store owners from public B2B sources such as store websites, LinkedIn and public directories."],
    ["How do you verify store owner emails?", "Each store owner email passes two separate verification tools. A person then checks owners, categories and store URLs against your brief before delivery."],
    ["Can I get a free sample of a Shopify store list?", "Yes. Send your product categories, store sizes, locations and roles and we deliver a free sample within 24 hours. No card, no call and no signup."],
    ["How do I find the email of a specific Shopify store owner?", "Start with the store’s contact and about pages, then look up the founder on LinkedIn. Verify any address before you send, since a general inbox may not reach the owner. If you have many stores, send us the store URLs as target stores in your brief."],
    ["Does a verified email prove the person owns the store?", "No. Email verification checks the address, not who owns the business. That is why a person also checks owners, categories and store URLs against your brief before delivery."],
    ["Is it legal to cold email Shopify store owners?", "In most places business email outreach is allowed when you follow the local rules. Check the rules where your recipients are, use honest sender details and include a working opt out. Remove anyone who asks. This is general information, not legal advice."],
  ],
  closing: {
    heading: "Get a Shopify store owners email list sample built to your brief",
    body: "Send the product categories, store sizes, locations and roles you want. You get a free sample within 24 hours. No card, no call and no signup.",
    crossLink: "Selling to retailers with physical stores? See the [retail industry email list](/lists/retail-email-list). Selling to owners of local businesses? See the [small business email list](/lists/business-owners-email-list).",
  },
  preview: {
    "heading": "How a Shopify store list row is laid out",
    "fileName": "shopify_store_owners_email_list.csv",
    "rows": [
      [
        "WE",
        "W•••• E•••••",
        "Store Owner · Apparel",
        "w•••••@••••••.com"
      ],
      [
        "FS",
        "F•••• S•••••",
        "Founder · Beauty",
        "f•••••@••••••.com"
      ],
      [
        "OT",
        "O•••• T•••••",
        "Ecommerce Manager · Home goods",
        "o•••••@••••••.com"
      ],
      [
        "VK",
        "V•••• K•••••",
        "Head of Growth · Pet supplies",
        "v•••••@••••••.com"
      ],
      [
        "IR",
        "I•••• R•••••",
        "Operations Manager · Fitness",
        "i•••••@••••••.com"
      ]
    ]
  },
  tableSections: [
    {
      "at": "afterExtra",
      "id": "role-find-owners",
      "kicker": "BY HAND OR BUILT",
      "heading": "How to find Shopify store owners",
      "intro": "You can research owners by hand or order a list built to your brief. By hand, follow these steps.",
      "columns": [
        "Step",
        "What to do"
      ],
      "rows": [
        [
          "1. Pick a niche",
          "Choose the product category and the kind of store you sell to"
        ],
        [
          "2. Check the platform",
          "View the source of a store page and look for cdn.shopify.com, a common sign of a Shopify store"
        ],
        [
          "3. Find the person",
          "Look for the owner or founder on the about page, contact page or LinkedIn"
        ],
        [
          "4. Check the email",
          "Test each address with a verification tool before you send"
        ],
        [
          "5. Clean the file",
          "Remove duplicate stores and anyone who has opted out"
        ]
      ],
      "close": [
        "Research by hand suits a short target list. For a campaign, Clean Rows builds the list to your brief: 10,000 contacts for $199, paid once."
      ]
    }
  ],
  serviceSchema: serviceSchema(
    "Shopify store owners email list",
    "Shopify store owner email lists built fresh to the buyer's brief by product category, store size and location from public B2B sources. Emails checked with two verification tools and every shopify store owners email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/shopify-store-owners-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/retail-email-list", "Retailers", "Store, buying and ecommerce leaders."],
    ["/lists/business-owners-email-list", "Small business owners", "Owners of local and small businesses."],
    ["/buy-b2b-leads", "Browse all lists", "Every role and industry list."],
  ],
});

// ---------------------------------------------------------------------------
// 19 IT decision makers
// ---------------------------------------------------------------------------
rolePages.push({
  key: "it-decision-makers",
  slug: "it-decision-makers-email-list",
  meta: {
    title: "IT Decision Makers Email List: 10,000 for $199 | Clean Rows",
    description:
      "An IT decision makers email list built to your ICP: CIOs, CTOs, VPs of IT, IT Directors and heads of infrastructure and security. $199 per 10,000.",
    label: "IT decision makers email list",
    serviceName: "IT decision makers email list",
    audience: "B2B teams selling software, security and IT services to IT buying groups",
  },
  hero: {
    title: "IT decision makers email list",
    accent: "the whole IT buying group",
    intro:
      "An IT decision makers email list from Clean Rows gives you the CIOs, CTOs, VPs of IT, IT Directors, IT Managers and the heads of infrastructure and security at the companies you target, with verified business emails, phone numbers and company details. We research it to your industries, company sizes and locations and deliver 10,000 contacts as a CSV or Google Sheet in 24 hours.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "it_decision_makers_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["CI", "CIO, CTO"],
      ["ID", "IT Director"],
      ["HS", "Head of Security"],
    ],
    chips: ["Verified emails", "LinkedIn where found"],
  },
  sample: { heading: "Sample rows from an IT decision makers email list", intro: "Real rows with emails and phone numbers masked. Every IT decision makers email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every IT decision maker contact list",
    intro: fieldsIntro,
    titleExample: "Director, IT Infrastructure",
    titleNote: "Every row, checked against your IT buying group",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which IT roles an IT decision makers email list can cover",
    intro:
      "An IT purchase rarely has one buyer. The CIO or CTO approves the budget, the VP of IT or IT Director runs the evaluation and the heads of infrastructure and security check that the product fits and is safe. At smaller companies the IT Manager does all of this alone. Choose the roles you need and we fix the title map with you before research begins.",
    rows: [
      ["CIO, Chief Information Officer", "Owns IT strategy, budget and vendors across the company", "You sell to larger companies or need budget sign off"],
      ["CTO, Chief Technology Officer", "Leads technology and engineering, often the top tech buyer at software firms", "You sell to software companies or product led businesses"],
      ["VP of IT", "Runs IT operations and leads vendor evaluations", "Your deal needs an executive sponsor below the CIO"],
      ["IT Director", "Manages systems, support and suppliers day to day", "You sell to mid sized companies or need the person who runs the trial"],
      ["IT Manager", "The senior IT person at many smaller companies", "You sell to companies under a few hundred staff"],
      ["Head of Infrastructure", "Owns networks, cloud, servers and uptime", "You sell cloud, networking, backup or managed services"],
      ["Head of Security, CISO", "Owns security tools, risk and audits", "You sell security software, audits or compliance services"],
    ],
    closing:
      "Tell us which roles to include and how many people per company you want. Help desk staff, developers and technicians stay out unless you ask for them. One brief can ask for the IT Director at mid sized companies and the CIO at larger ones.",
  },
  count: {
    heading: "How many IT decision maker contacts can you get?",
    p1: "We build each list to your brief, so there is no fixed file size. The roles you include change the count most: a list with every role on this page can hold several people per company, while a CIO only list holds one at most.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "BY INDUSTRY",
    heading: "IT decision makers by industry",
    paragraphs: [
      "Common industry choices for an IT brief are healthcare, financial services and insurance, manufacturing, retail and ecommerce, logistics, education and professional services such as law and accounting firms. Name the industries you sell into and leave out the ones you do not.",
      "Industry changes who decides. In healthcare and financial services, security and compliance leaders often hold a veto, so add the Head of Security to the brief. In manufacturing and logistics, infrastructure and operations systems matter more, so the Head of Infrastructure and the IT Director are the usual first contacts.",
      "Selling only to the top IT executive? See the [CIO email list](/lists/cio-email-list). Selling developer tools or engineering services? See the [CTO email list](/lists/cto-email-list). Package details and prices are on the [B2B lead list pricing page](/pricing).",
    ],
  },
  filters: {
    heading: "IT buying group filters you set",
    rows: [
      ["Roles", "CIO, CTO, VP of IT, IT Director, IT Manager, Head of Infrastructure or Head of Security"],
      ["Industry", "Healthcare, financial services, manufacturing, retail, logistics, education or any industry you name"],
      ["Company size", "Employee bands, for example 50 to 500 or 1,000 to 5,000"],
      ["Location", "The locations of the companies or IT leaders you sell to"],
      ["People per company", "One decision maker per company or the whole IT buying group"],
      ["Target accounts and exclusions", "Your own account list to build from, plus customers or domains to leave out"],
    ],
  },
  built: {
    heading: "How each IT decision makers list is built",
    steps: builtSteps(["Brief", "You send the IT roles, industries, company size and locations, plus any accounts to include or leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "IT decision makers email list pricing",
    lead: "The 10,000 contact package costs $199, so you pay $19.90 per 1,000 once. No seats, subscriptions or credits are involved.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the IT decision makers email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order an IT list",
  },
  prebuilt: {
    heading: "Prebuilt IT database or a list built to your brief",
    intro: "IT contacts are sold as prebuilt technology databases and as lists researched for your order. Here is how the two compare.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can be enough when every company in a category is a fit. When your product needs a specific buying group, such as the Head of Security and the IT Director at healthcare companies with 200 to 2,000 staff, a list built to your brief keeps everyone else out. Comparing with a data platform? Read [B2B data subscription or pay per list](/compare/b2b-data-subscriptions) for the comparison.",
  },
  useCases: {
    heading: "Who uses an IT decision makers email list",
    rows: [
      ["Managed service providers and IT consultancies", "Reach the IT Directors and IT Managers who choose outside support, migration and managed services."],
      ["Cybersecurity vendors", "Reach the heads of security and CIOs who own risk, audits and security budgets."],
      ["Cloud, infrastructure and networking companies", "Reach the heads of infrastructure who run servers, networks and cloud spend. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Agencies running IT outbound for clients", "Build one IT buying group list per client. See [B2B lead lists for agencies](/for/agencies)."],
    ],
    tipsHeading: "How to get replies from IT decision makers",
    tips: [
      "Write to each role on its own terms: risk and cost for the CIO, workload for the IT Director, uptime for infrastructure and threats for security.",
      "Send the technical detail to the people who run the evaluation, not only the executive who signs.",
      "Mention a real trigger, such as a new office, a merger or an IT job post, instead of a generic opening.",
      "Offer your security documents early. IT purchases often pass a security review before a contract.",
      "Ask for one small next step in the first email, like a 15 minute demo.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is an IT decision makers email list?", "An IT decision makers email list is a file of the people who approve and shape IT purchases, such as CIOs, CTOs, VPs of IT, IT Directors and heads of infrastructure and security, with verified business emails and company details. Vendors of software, security and IT services use it to reach the whole buying group. Clean Rows builds each list fresh to your brief."],
    ["Which roles count as IT decision makers?", "The roles that approve, evaluate or can block an IT purchase: CIO, CTO, VP of IT, IT Director, IT Manager, Head of Infrastructure and Head of Security. You choose which ones go in your file and we match the titles to your brief before research starts."],
    ["Is this different from the CIO email list?", "Yes. The CIO email list focuses on the top IT executive, while this list covers the whole IT buying group at each company. Use the CIO list for executive outreach and this list when several people take part in the decision."],
    ["Can I target IT decision makers in one industry?", "Yes. Name the industry (such as healthcare or financial services) and we only include companies in it. You can add company size, location and roles to narrow it further."],
    ["How much does an IT decision makers email list cost?", "At Clean Rows, the 10,000 contact package costs $199, one time. Larger lists cost $799 for 50,000; 100,000 or more get a custom quote. You pay once, with no seats and no subscription."],
    ["Can I get a free sample first?", "Yes. Send the roles, industries and company sizes you want and a free sample built to that brief arrives within 24 hours, with no card, call or signup."],
  ],
  closing: {
    heading: "Get an IT decision makers sample built to your brief",
    body: "Send the IT roles, industries, company size and locations you want. A free sample built to that brief arrives within 24 hours. No card, no call and no signup.",
    crossLink: "Need only the most senior IT leader at each company? See the [CIO email list](/lists/cio-email-list). Selling to product and engineering teams? See the [CTO email list](/lists/cto-email-list).",
  },
  serviceSchema: serviceSchema(
    "IT decision makers email list",
    "IT decision maker email lists built fresh to the buyer's brief by role, industry, company size and location from public B2B sources. Emails checked with two verification tools and every IT decision makers email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/it-decision-makers-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/cio-email-list", "CIOs and IT leaders", "The top IT executive at each company."],
    ["/lists/healthcare-email-list", "Healthcare providers", "Administrators and purchasing leaders at care providers."],
    ["/lists/physicians-email-list", "Physicians", "Doctors, practice owners and medical directors."],
  ],
});

// ---------------------------------------------------------------------------
// Nurse practitioners email list (recruiters template, healthcare copy rules)
// ---------------------------------------------------------------------------
rolePages.push({
  key: "nurse-practitioners",
  slug: "nurse-practitioners-email-list",
  meta: {
    title: "Nurse Practitioners Email List: 10,000 for $199 | Clean Rows",
    description:
      "Nurse practitioners email list built to your brief: NPs by specialty, practice type and location, with verified business emails. 10,000 for $199, one time.",
    label: "Nurse practitioners email list",
    serviceName: "Nurse practitioners email list",
    audience: "Pharma, device, software, education and practice services companies selling to nurse practitioners",
  },
  hero: {
    title: "Nurse practitioners email list",
    accent: "NPs by specialty and practice type",
    intro:
      "A nurse practitioners email list from Clean Rows gives you nurse practitioners at the clinics, practices and hospitals you choose, with verified business emails and employer details, plus LinkedIn URLs where found. We build it to the specialties, practice types, organization size and locations you set and the 10,000 contact package ($199) arrives as a CSV or Google Sheet in 24 hours.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "nurse_practitioners_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["FN", "Family Nurse Practitioner"],
      ["AG", "Adult Gerontology NP"],
      ["PN", "Psychiatric NP"],
    ],
    chips: ["Business emails only", "Specialties"],
  },
  sample: { heading: "Sample rows from a nurse practitioners email list", intro: "Real rows with emails and phone numbers masked. Every nurse practitioners email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every nurse practitioner contact list",
    intro: fieldsIntro,
    titleExample: "Family Nurse Practitioner",
    titleNote: "Every row, checked against your NP title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which nurse practitioner titles the list can cover",
    intro:
      "Nurse practitioners diagnose and treat patients and many prescribe. Their title usually names a population focus, such as family, adult gerontology, pediatrics or psychiatric mental health. You choose the focus areas and we match the titles to your brief before research starts.",
    rows: [
      ["Family Nurse Practitioner, FNP", "Treats patients of all ages in primary care", "You sell primary care products or practice services"],
      ["Adult Gerontology Nurse Practitioner", "Treats adults and older adults", "You sell to internal medicine and senior care"],
      ["Pediatric Nurse Practitioner", "Treats children", "You sell pediatric products or programs"],
      ["Psychiatric Mental Health Nurse Practitioner", "Treats mental health conditions", "You sell behavioral health tools or services"],
      ["Women's Health Nurse Practitioner", "Treats women's health needs", "You sell to women's health practices"],
      ["Lead Nurse Practitioner, NP Director", "Leads a group of NPs", "You sell to the person who chooses tools for the team"],
    ],
    closing:
      "Tell us which focus areas count and whether NP leads should be included. Every contact is reached at a business email; we never include personal emails. NPs in different specialties can come from one order with several title rules.",
  },
  count: {
    heading: "How many nurse practitioner contacts can you get?",
    p1: "We do not sell a fixed file of nurse practitioners, so there is no standard size. Specialty, practice type and location change the count most. Psychiatric NPs in a few areas return far fewer rows than family NPs across a large region.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "NP LISTS",
    heading: "A nurse practitioners email list for pharma, device and practice services teams",
    paragraphs: [
      "Pharma and device teams use the list to reach NPs who prescribe or choose products in their specialty. Health software and practice services firms use it to reach NPs who run their own patient panels or lead a clinic.",
      "Education and certification providers use it to reach NPs who need continuing education. It contains business contact data from public B2B sources only; removal requests are always honored.",
      "Selling to nursing leaders too? See the [nurses email list](/lists/nurses-email-list). Selling to doctors in primary care? See the [general practitioners email list](/lists/general-practitioners-email-list). See the [packages](#packages) further down or the full [pricing page](/pricing).",
    ],
  },
  filters: {
    heading: "Nurse practitioner filters you set",
    rows: [
      ["Focus area", "Family, adult gerontology, pediatric, psychiatric mental health, women's health or acute care"],
      ["Practice type", "Independent practices, multi provider clinics, urgent care, hospitals or telehealth providers"],
      ["Role", "Staff NPs, lead NPs or NP owners of a practice"],
      ["Organization size", "Small practices or larger groups, set by employee band"],
      ["Location", "The areas the practices serve"],
      ["Exclusions", "Current customers, open deals or any organizations to leave out"],
    ],
  },
  built: {
    heading: "How each nurse practitioners list is built",
    steps: builtSteps(["Brief", "You send the focus areas, practice types, roles, organization sizes, locations and any organizations to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Nurse practitioners email list pricing",
    lead: "The 10,000 contact package costs $199, which is $19.90 per 1,000. You pay once. There are no seats, no subscription and no credits.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the nurse practitioners email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a nurse practitioner list",
  },
  prebuilt: {
    heading: "Prebuilt NP database or a list built to your brief",
    intro: "Nurse practitioner contacts are sold as prebuilt databases and as lists researched for one order. Here is how the two differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can be enough when you want every NP in a broad category. When your offer only suits NPs in one specialty or practice type, a list built to your brief keeps every row relevant. Not sure a list suits you better than a platform? Our page on [subscription or pay per list](/compare/b2b-data-subscriptions) sets out the trade offs.",
  },
  useCases: {
    heading: "Who uses a nurse practitioners email list",
    rows: [
      ["Pharma and device teams", "Reach NPs in the specialties you sell to."],
      ["Health software companies", "Reach NPs who run patient panels or lead a clinic. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Practice services firms", "Reach NP owners of independent practices."],
      ["Education providers", "Reach NPs who need continuing education."],
    ],
    tipsHeading: "How to get replies from nurse practitioners",
    tips: [
      "Name their specialty or practice type in the first line.",
      "Lead with patient time, workflow or outcomes.",
      "Keep it short.",
      "Make one clear ask.",
      "Send one follow up first and test more with your own nurse practitioners contacts.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a nurse practitioners email list?", "A nurse practitioners email list is a file of NPs with names, titles, verified business emails and employer details. Pharma, device, software and education companies use it for outreach. Clean Rows builds each list fresh to the specialties and practice types you choose."],
    ["Can I filter by NP specialty?", "Yes, where the NP names it in their title, such as family, pediatric or psychiatric mental health. You can also filter by practice type and organization size."],
    ["Do you include NPs who own a practice?", "Yes. Ask for NP owners and we include people who list an owner or founder title at their practice. You can order them alone or with staff NPs in one order."],
    ["Do you verify NP licenses?", "No. We match each nurse practitioner by the title and employer they list in public sources. For the nurse practitioners email list, we do not check licenses or credentials and we honor every removal request."],
    ["Do you include personal emails?", "No. Each row carries a work email found in public B2B sources. We never include personal emails, so some nurse practitioners without a public business email are not on the list."],
    ["How much does a nurse practitioners email list cost?", "The 10,000 contact package costs $199 at Clean Rows, paid once. The 50,000 package is $799 and anything from 100,000 up is quoted. Nothing renews and nothing is billed per seat."],
  ],
  closing: {
    heading: "Get a nurse practitioners email list sample built to your brief",
    body: "Send the NP focus areas, practice types and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.",
    crossLink: "Selling to nursing leaders too? See the [nurses email list](/lists/nurses-email-list). Selling to doctors? See the [physicians email list](/lists/physicians-email-list).",
  },
  preview: {
    heading: "How a nurse practitioner list row is laid out",
    fileName: "nurse_practitioners_email_list.csv",
    rows: [
      ["JB", "J•••• B•••••", "Family Nurse Practitioner · Primary care", "j•••••@••••••.com"],
      ["SK", "S•••• K•••••", "Psychiatric Nurse Practitioner · Behavioral health", "s•••••@••••••.com"],
      ["LM", "L•••• M•••••", "Pediatric Nurse Practitioner · Pediatrics", "l•••••@••••••.com"],
      ["DR", "D•••• R•••••", "Adult Gerontology NP · Internal medicine", "d•••••@••••••.com"],
      ["AW", "A•••• W•••••", "Lead Nurse Practitioner · Urgent care", "a•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterTitles",
      id: "role-np-setting",
      kicker: "BY PRACTICE TYPE",
      heading: "Which NPs to ask for by practice type",
      intro: "Match the NP focus to the practice type, because who you reach changes with it. Adjust the rows to fit your offer before you send the brief.",
      columns: ["Practice type", "NPs to start with"],
      rows: [
        ["Primary care and family practices", "Family Nurse Practitioners"],
        ["Behavioral health practices", "Psychiatric Mental Health Nurse Practitioners"],
        ["Urgent care and retail clinics", "Family Nurse Practitioners and Lead NPs"],
      ],
    },
    {
      at: "afterExtra",
      id: "role-np-focus",
      kicker: "BY FOCUS AREA",
      heading: "Nurse practitioner email lists by focus area",
      intro: "Clean Rows builds nurse practitioner email lists by focus area, including family, adult gerontology, pediatric, psychiatric and women's health NPs. We match each person by the title they list.",
      subheading: "Focus areas you can brief",
      columns: ["Focus area", "Where they work", "What to say in your brief"],
      rows: [
        ["Family", "Primary care, urgent care and clinics", "The practice types that count"],
        ["Adult gerontology", "Internal medicine and senior care", "Whether acute care NPs count"],
        ["Pediatric", "Pediatric practices and hospitals", "The settings you want"],
        ["Psychiatric mental health", "Behavioral health practices", "Whether telehealth providers count"],
        ["Women's health", "Women's health and OB practices", "The services you sell to"],
      ],
      close: ["Some NPs hold more than one focus, so tell us how to treat them. You can add practice type, location and organization size to any focus."],
    },
  ],
  useCasesTable: {
    intro: "Pharma, device, software and education companies can all brief the same kind of list with different focus areas and filters.",
    columns: ["Buyer type", "What you offer NPs", "Roles to put in your brief", "Filters that matter"],
    rows: [
      ["Pharma and device teams", "Products used in their specialty", "NPs in the focus areas you sell to", "Focus area and location"],
      ["Health software companies", "Clinical or practice tools", "Lead NPs and NP owners", "Practice type and size"],
      ["Practice services firms", "Billing, marketing or practice support", "NP owners", "Practice type and location"],
      ["Education providers", "Continuing education and certification", "Staff NPs", "Focus area"],
    ],
    notes: [
      "Each row carries a work email found in public B2B sources. The list holds no personal emails and no patient data.",
      "See [lead lists for SaaS sales teams](/for/saas) or [B2B lead lists for recruiters](/for/recruitment).",
    ],
  },
  serviceSchema: serviceSchema(
    "Nurse practitioners email list",
    "Nurse practitioner email lists built fresh to the buyer's brief by focus area, practice type, organization size and location from public B2B sources. Business emails only. Emails checked with two verification tools and every nurse practitioners email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/nurse-practitioners-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/nurses-email-list", "Nurses", "Nurse managers, directors of nursing and charge nurses."],
    ["/lists/general-practitioners-email-list", "General practitioners", "Family and primary care doctors and practice owners."],
    ["/lists/physicians-email-list", "Physicians", "Doctors, practice owners and medical directors."],
  ],
});

// ---------------------------------------------------------------------------
// Ophthalmologist email list (recruiters template, healthcare copy rules)
// ---------------------------------------------------------------------------
rolePages.push({
  key: "ophthalmologists",
  slug: "ophthalmologists-email-list",
  meta: {
    title: "Ophthalmologist Email List: 10,000 for $199 | Clean Rows",
    description:
      "Ophthalmologist email list built to your brief: eye surgeons, practice owners and medical directors by subspecialty and location. 10,000 for $199.",
    label: "Ophthalmologist email list",
    serviceName: "Ophthalmologist email list",
    audience: "Ophthalmic device, pharma, software and practice services companies selling to eye care leaders",
  },
  hero: {
    title: "Ophthalmologist email list",
    accent: "eye surgeons and practice owners",
    intro:
      "An ophthalmologist email list from Clean Rows gives you ophthalmologists, practice owners and medical directors at the eye care practices, surgery centers and hospitals you choose, with verified business emails and practice details, plus LinkedIn URLs where found. We build it to the subspecialties, practice types, size and locations you set and deliver 10,000 contacts for $199 as a CSV or Google Sheet in 24 hours.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "ophthalmologist_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["OP", "Ophthalmologist"],
      ["RS", "Retina Specialist"],
      ["MD", "Medical Director"],
    ],
    chips: ["Business emails only", "Subspecialties"],
  },
  sample: { heading: "Sample rows from an ophthalmologist email list", intro: "Real rows with emails and phone numbers masked. Every ophthalmologist email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every ophthalmologist contact list",
    intro: fieldsIntro,
    titleExample: "Cataract and Refractive Surgeon",
    titleNote: "Every row, checked against your eye care title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which eye care titles an ophthalmologist email list can cover",
    intro:
      "Ophthalmologists are medical doctors who treat eye disease and perform eye surgery. Many list a subspecialty in their title, such as retina, glaucoma or cornea. Many own or lead their practice too. You choose the titles and we match them to your brief before research starts.",
    rows: [
      ["Ophthalmologist, Comprehensive Ophthalmologist", "Treats a wide range of eye conditions", "You sell general eye care products or services"],
      ["Cataract and Refractive Surgeon", "Performs cataract and vision correction surgery", "You sell surgical devices or lens technology"],
      ["Retina Specialist", "Treats retinal disease", "You sell retina drugs, imaging or devices"],
      ["Glaucoma Specialist", "Treats glaucoma", "You sell glaucoma treatments or monitoring tools"],
      ["Practice Owner, Managing Partner", "Owns or runs an eye care practice", "You sell practice software, billing or marketing"],
      ["Medical Director", "Leads clinical care at a practice or surgery center", "You sell to the person who sets clinical standards"],
    ],
    closing:
      "Tell us which subspecialties count and whether owners and medical directors should be included. Every contact is reached at a business email; we never include personal emails. Surgeons and practice owners can come from one order with two title rules.",
  },
  count: {
    heading: "How many ophthalmologist contacts can you get?",
    p1: "We do not sell a fixed file of ophthalmologists, so there is no standard size. Subspecialty and location change the count most. Glaucoma specialists in a few areas return far fewer rows than comprehensive ophthalmologists across a large region.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "EYE CARE LISTS",
    heading: "An ophthalmologist email list for device, pharma and practice services teams",
    paragraphs: [
      "Ophthalmic device and lens makers use the list to reach surgeons who choose equipment and implants. Pharma teams use it to reach the subspecialists who treat the conditions their products address.",
      "Practice software, billing and marketing firms use it to reach owners and managing partners. Only business contact data from public B2B sources goes in the ophthalmologist email list and removal requests are honored.",
      "Selling to surgeons in other specialties? See the [surgeons email list](/lists/surgeons-email-list). Selling to surgery centers? See the [ambulatory surgery centers email list](/lists/ambulatory-surgery-centers-email-list). Compare sizes in the [packages section](#packages) or on our [pricing page](/pricing).",
    ],
  },
  filters: {
    heading: "Eye care filters you set",
    rows: [
      ["Subspecialty", "Comprehensive, cataract and refractive, retina, glaucoma, cornea, pediatric or oculoplastics"],
      ["Role", "Ophthalmologists, practice owners, managing partners or medical directors"],
      ["Practice type", "Independent practices, multi location groups, surgery centers or hospitals"],
      ["Practice size", "Solo practices or larger groups, set by employee band"],
      ["Location", "The areas the practices serve"],
      ["Exclusions", "Current customers, open deals or any practices to leave out"],
    ],
  },
  built: {
    heading: "How each ophthalmologist list is built",
    steps: builtSteps(["Brief", "You send the subspecialties, roles, practice types, sizes, locations and any practices to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Ophthalmologist email list pricing",
    lead: "The 10,000 contact package costs $199, which is $19.90 per 1,000. You pay once. Nothing is billed per seat, per month or per credit.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the ophthalmologist email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order an ophthalmologist list",
  },
  prebuilt: {
    heading: "Prebuilt ophthalmologist database or a list built to your brief",
    intro: "Ophthalmologist contacts are sold as prebuilt databases and as lists researched for one order. Here is how the two differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can be enough when you want every eye doctor in a broad category. When your offer only suits one subspecialty, a list built to your brief keeps every row relevant. Thinking about a data platform instead? See [B2B data subscription or pay per list](/compare/b2b-data-subscriptions).",
  },
  useCases: {
    heading: "Who uses an ophthalmologist email list",
    rows: [
      ["Ophthalmic device makers", "Reach surgeons who choose equipment and implants."],
      ["Pharma teams", "Reach retina and glaucoma specialists."],
      ["Practice software and billing firms", "Reach practice owners and managing partners. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Marketing agencies", "Reach owners of independent eye care practices."],
    ],
    tipsHeading: "How to get replies from ophthalmologists",
    tips: [
      "Name their subspecialty in the first line.",
      "Lead with surgical outcomes, chair time or practice revenue.",
      "Keep it short.",
      "Make one clear ask.",
      "Try one follow up, then test further steps on your own ophthalmologist contacts.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is an ophthalmologist email list?", "An ophthalmologist email list is a file of eye doctors, practice owners and medical directors with names, titles, verified business emails and practice details. Device, pharma and practice services companies use it for outreach. Clean Rows builds each ophthalmologist email list fresh to the subspecialties and roles you choose."],
    ["Can I filter by subspecialty?", "Yes, where the doctor names it in their title or on the practice website, such as retina, glaucoma or cornea. You can add practice type, size and location."],
    ["Do you include optometrists?", "Only if you ask. Optometrists are a different profession, so we add them as a separate title rule and keep them apart from ophthalmologists in the file."],
    ["Do you verify medical licenses?", "No. We match each ophthalmologist by the title and employer they list in public sources. We make no license or credential checks and remove anyone who asks."],
    ["How fresh is the data?", "We research the ophthalmologist email list after you order instead of exporting an old file. Each address is verified twice and the ophthalmologist email list gets a human review before delivery."],
    ["How much does an ophthalmologist email list cost?", "10,000 contacts on your ophthalmologist email list cost $199, paid once. Larger orders are $799 for 50,000 contacts, with a custom quote from 100,000. You never pay for seats or a subscription."],
  ],
  closing: {
    heading: "Get an ophthalmologist email list sample built to your brief",
    body: "Send the subspecialties, roles and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.",
    crossLink: "Selling to surgeons in other specialties? See the [surgeons email list](/lists/surgeons-email-list). Selling to doctors in general? See the [physicians email list](/lists/physicians-email-list).",
  },
  preview: {
    heading: "How an ophthalmologist list row is laid out",
    fileName: "ophthalmologist_email_list.csv",
    rows: [
      ["RP", "R•••• P•••••", "Ophthalmologist · Comprehensive eye care", "r•••••@••••••.com"],
      ["KT", "K•••• T•••••", "Retina Specialist · Retina practice", "k•••••@••••••.com"],
      ["MH", "M•••• H•••••", "Cataract and Refractive Surgeon · Surgery center", "m•••••@••••••.com"],
      ["EN", "E•••• N•••••", "Glaucoma Specialist · Eye care group", "e•••••@••••••.com"],
      ["GS", "G•••• S•••••", "Managing Partner · Eye care practice", "g•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterTitles",
      id: "role-eye-sell",
      kicker: "BY WHAT YOU SELL",
      heading: "Which eye care roles to ask for by what you sell",
      intro: "Match the role to your offer, because the person who decides changes with it. Treat it as a first draft of your title rules and change it to suit what you sell.",
      columns: ["What you sell", "Roles to start with"],
      rows: [
        ["Surgical devices and lenses", "Cataract and Refractive Surgeons and Medical Directors"],
        ["Drugs and imaging", "Retina and Glaucoma Specialists"],
        ["Practice software and services", "Practice Owners and Managing Partners"],
      ],
    },
    {
      at: "afterExtra",
      id: "role-eye-sub",
      kicker: "BY SUBSPECIALTY",
      heading: "Ophthalmologist email lists by subspecialty",
      intro: "Clean Rows builds ophthalmologist email lists by subspecialty, including comprehensive, cataract and refractive, retina, glaucoma and cornea. We match each doctor by the title they list.",
      subheading: "Subspecialties you can brief",
      columns: ["Subspecialty", "What they treat", "What to say in your brief"],
      rows: [
        ["Comprehensive", "A wide range of eye conditions", "The practice types that count"],
        ["Cataract and refractive", "Cataracts and vision correction", "Whether surgery centers count"],
        ["Retina", "Retinal disease", "Whether medical and surgical retina both count"],
        ["Glaucoma", "Glaucoma", "The practice types you want"],
        ["Cornea", "Corneal disease and transplants", "Whether external disease specialists count"],
      ],
      close: ["Some doctors list more than one subspecialty, so tell us how to treat them. You can add practice type, location and size to any subspecialty."],
    },
  ],
  useCasesTable: {
    intro: "Device makers, pharma teams, software firms and agencies can all brief the same kind of list with different roles and filters.",
    columns: ["Buyer type", "What you offer eye doctors", "Roles to put in your brief", "Filters that matter"],
    rows: [
      ["Ophthalmic device makers", "Surgical equipment and implants", "Cataract and Refractive Surgeons", "Subspecialty and practice type"],
      ["Pharma teams", "Treatments for eye disease", "Retina and Glaucoma Specialists", "Subspecialty and location"],
      ["Practice software firms", "Scheduling, billing and records", "Practice Owners and Managing Partners", "Practice size"],
      ["Marketing agencies", "Patient acquisition", "Practice Owners", "Location and practice type"],
    ],
    notes: [
      "All emails are work addresses from public B2B sources. The ophthalmologist email list holds no personal emails and no patient data.",
      "See [lead lists for SaaS sales teams](/for/saas) or the [medical device manufacturers email list](/lists/medical-device-manufacturers-email-list).",
    ],
  },
  serviceSchema: serviceSchema(
    "Ophthalmologist email list",
    "Ophthalmologist email lists built fresh to the buyer's brief by subspecialty, role, practice type, size and location from public B2B sources. Business emails only. Emails checked with two verification tools and every ophthalmologist email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/ophthalmologists-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/surgeons-email-list", "Surgeons", "Surgeons, chiefs of surgery and surgical practice owners."],
    ["/lists/ambulatory-surgery-centers-email-list", "Surgery centers", "ASC administrators, medical directors and owners."],
    ["/lists/physicians-email-list", "Physicians", "Doctors, practice owners and medical directors."],
  ],
});

// ---------------------------------------------------------------------------
// Orthopedic surgeons email list (recruiters template, healthcare copy rules)
// ---------------------------------------------------------------------------
rolePages.push({
  key: "orthopedic-surgeons",
  slug: "orthopedic-surgeons-email-list",
  meta: {
    title: "Orthopedic Surgeons Email List: 10,000 for $199 | Clean Rows",
    description:
      "Orthopedic surgeons email list built to your brief: surgeons by subspecialty, practice owners and medical directors, with verified emails. 10,000 for $199.",
    label: "Orthopedic surgeons email list",
    serviceName: "Orthopedic surgeons email list",
    audience: "Orthopedic device, implant, software and practice services companies selling to orthopedic surgeons",
  },
  hero: {
    title: "Orthopedic surgeons email list",
    accent: "by subspecialty and practice",
    intro:
      "An orthopedic surgeons email list from Clean Rows gives you orthopedic surgeons, practice owners and medical directors at the practices, surgery centers and hospitals you choose, with verified business emails and practice details, plus LinkedIn URLs where found. We build it to the subspecialties, practice types, size and locations you set and deliver the file as a CSV or Google Sheet, with 10,000 contacts for $199 in 24 hours.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "orthopedic_surgeons_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["OS", "Orthopedic Surgeon"],
      ["SM", "Sports Medicine Surgeon"],
      ["JR", "Joint Replacement Surgeon"],
    ],
    chips: ["Business emails only", "Subspecialties"],
  },
  sample: { heading: "Sample rows from an orthopedic surgeons email list", intro: "Real rows with emails and phone numbers masked. Every orthopedic surgeons email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every orthopedic surgeon contact list",
    intro: fieldsIntro,
    titleExample: "Orthopedic Spine Surgeon",
    titleNote: "Every row, checked against your orthopedic title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which orthopedic titles the list can cover",
    intro:
      "Orthopedic surgeons treat bones, joints, ligaments and the spine. Most list a subspecialty such as sports medicine, joint replacement, spine or hand and many own or lead their practice. You pick the titles; we match them to your brief before any research.",
    rows: [
      ["Orthopedic Surgeon", "Operates on bones and joints", "You sell general orthopedic products"],
      ["Joint Replacement Surgeon", "Replaces hips, knees and shoulders", "You sell implants or surgical navigation"],
      ["Sports Medicine Surgeon", "Treats sports injuries", "You sell arthroscopy devices or rehab programs"],
      ["Orthopedic Spine Surgeon", "Operates on the spine", "You sell spine implants or biologics"],
      ["Hand and Upper Extremity Surgeon", "Treats the hand, wrist and elbow", "You sell small joint devices"],
      ["Practice Owner, Medical Director", "Owns or leads an orthopedic practice", "You sell practice software, billing or imaging"],
    ],
    closing:
      "Tell us which subspecialties count and whether owners and medical directors should be included. Every contact is reached at a business email; we never include personal emails. Surgeons in several subspecialties can come from one order with several title rules.",
  },
  count: {
    heading: "How many orthopedic surgeon contacts can you get?",
    p1: "We do not sell a fixed file of orthopedic surgeons, so there is no standard size. Subspecialty and location change the count most. Hand surgeons in a few areas return far fewer rows than general orthopedic surgeons across a large region.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "ORTHOPEDIC LISTS",
    heading: "An orthopedic surgeons email list for implant, device and practice services teams",
    paragraphs: [
      "Implant and device makers use the list to reach surgeons who choose the products they use in the operating room. Biologics and rehab companies use it to reach sports medicine and spine surgeons.",
      "Practice software, imaging and billing firms use it to reach practice owners and medical directors. The orthopedic surgeons email list holds business contact data from public B2B sources only and we honor removal requests.",
      "Selling to surgeons in every specialty? See the [surgeons email list](/lists/surgeons-email-list). Selling to the therapists who treat patients after surgery? See the [physical therapist email list](/lists/physical-therapists-email-list). Prices sit in the [package cards](#packages) below, with more detail on [pricing](/pricing).",
    ],
  },
  filters: {
    heading: "Orthopedic filters you set",
    rows: [
      ["Subspecialty", "Joint replacement, sports medicine, spine, hand, foot and ankle, trauma or pediatric orthopedics"],
      ["Role", "Surgeons, practice owners, managing partners or medical directors"],
      ["Practice type", "Independent practices, orthopedic groups, surgery centers or hospitals"],
      ["Practice size", "Solo practices or larger groups, set by employee band"],
      ["Location", "The areas the practices serve"],
      ["Exclusions", "Current customers, open deals or any practices to leave out"],
    ],
  },
  built: {
    heading: "How each orthopedic surgeons list is built",
    steps: builtSteps(["Brief", "You send the subspecialties, roles, practice types, sizes, locations and any practices to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Orthopedic surgeons email list pricing",
    lead: "The 10,000 contact package costs $199, which is $19.90 per 1,000. You pay once. You avoid seat fees, subscriptions and credit packs.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the orthopedic surgeons email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order an orthopedic surgeon list",
  },
  prebuilt: {
    heading: "Prebuilt orthopedic database or a list built to your brief",
    intro: "Orthopedic surgeon contacts are sold as prebuilt databases and as lists researched for one order. Here is how the two differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can be enough when you want every orthopedic surgeon in a broad category. When your offer only suits one subspecialty, a list built to your brief keeps every row relevant. Weighing a data platform instead? Compare the two in [B2B data subscription or pay per list](/compare/b2b-data-subscriptions).",
  },
  useCases: {
    heading: "Who uses an orthopedic surgeons email list",
    rows: [
      ["Implant and device makers", "Reach surgeons who choose operating room products. See the [medical device manufacturers email list](/lists/medical-device-manufacturers-email-list)."],
      ["Biologics and rehab companies", "Reach sports medicine and spine surgeons."],
      ["Practice software and imaging firms", "Reach practice owners and medical directors. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Surgery center operators", "Reach surgeons who could bring cases to a new center."],
    ],
    tipsHeading: "How to get replies from orthopedic surgeons",
    tips: [
      "Name their subspecialty in the first line.",
      "Lead with outcomes, operating room time or practice revenue.",
      "Keep it short.",
      "Make one clear ask.",
      "One follow up is a safe start; test more with your orthopedic surgeons audience.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is an orthopedic surgeons email list?", "An orthopedic surgeons email list is a file of orthopedic surgeons, practice owners and medical directors with names, titles, verified business emails and practice details. Implant, device and practice services companies use it for outreach. Clean Rows builds each orthopedic surgeons email list fresh to the subspecialties and roles you choose."],
    ["Can I filter by subspecialty?", "Yes, where the surgeon names it in their title or on the practice website, such as spine, sports medicine or joint replacement. You can add practice type, size and location."],
    ["Do you include surgeons at surgery centers?", "Yes. Ask for surgeons who list an ambulatory surgery center as their employer or practice location and we include them. You can also add the center's administrator as a separate title rule."],
    ["Do you verify medical licenses?", "No. We match each surgeon by the title and employer they list in public sources. No license or credential check is made; removal requests are always honored."],
    ["How fresh is the data?", "Rows are gathered for your order, not copied from a database. Every business email passes two verification tools and a person reviews the orthopedic surgeons email list before delivery."],
    ["How much does an orthopedic surgeons email list cost?", "A orthopedic surgeons email list of 10,000 contacts costs $199, paid once. For bigger campaigns, 50,000 contacts are $799 and 100,000 or more are quoted for your brief. No seat or subscription fees apply."],
  ],
  closing: {
    heading: "Get an orthopedic surgeons email list sample built to your brief",
    body: "Send the subspecialties, roles and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.",
    crossLink: "Selling to surgeons in every specialty? See the [surgeons email list](/lists/surgeons-email-list). Selling to rehab after surgery? See the [physical therapist email list](/lists/physical-therapists-email-list).",
  },
  preview: {
    heading: "How an orthopedic surgeon list row is laid out",
    fileName: "orthopedic_surgeons_email_list.csv",
    rows: [
      ["BC", "B•••• C•••••", "Orthopedic Surgeon · Joint replacement", "b•••••@••••••.com"],
      ["NV", "N•••• V•••••", "Orthopedic Spine Surgeon · Spine center", "n•••••@••••••.com"],
      ["TF", "T•••• F•••••", "Sports Medicine Surgeon · Orthopedic group", "t•••••@••••••.com"],
      ["HL", "H•••• L•••••", "Hand Surgeon · Hand and upper extremity", "h•••••@••••••.com"],
      ["JD", "J•••• D•••••", "Medical Director · Orthopedic practice", "j•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterTitles",
      id: "role-ortho-sell",
      kicker: "BY WHAT YOU SELL",
      heading: "Which orthopedic roles to ask for by what you sell",
      intro: "Match the role to your offer, because the person who decides changes with it. Use this as a starting title map and adjust it to your offer.",
      columns: ["What you sell", "Roles to start with"],
      rows: [
        ["Implants and surgical devices", "Joint Replacement and Spine Surgeons"],
        ["Rehab and biologics", "Sports Medicine Surgeons"],
        ["Practice software and imaging", "Practice Owners and Medical Directors"],
      ],
    },
    {
      at: "afterExtra",
      id: "role-ortho-sub",
      kicker: "BY SUBSPECIALTY",
      heading: "Orthopedic surgeon email lists by subspecialty",
      intro: "Clean Rows builds orthopedic surgeon email lists by subspecialty, including joint replacement, sports medicine, spine, hand and foot and ankle. We match each surgeon by the title they list.",
      subheading: "Subspecialties you can brief",
      columns: ["Subspecialty", "What they treat", "What to say in your brief"],
      rows: [
        ["Joint replacement", "Hips, knees and shoulders", "Which joints count"],
        ["Sports medicine", "Sports injuries and arthroscopy", "Whether nonsurgical sports doctors count"],
        ["Spine", "The spine", "Whether neurosurgeons who operate on the spine count"],
        ["Hand and upper extremity", "Hand, wrist and elbow", "Whether plastic surgeons who do hand surgery count"],
        ["Foot and ankle", "Foot and ankle", "Whether podiatric surgeons count"],
      ],
      close: ["Some surgeons list more than one subspecialty, so tell us how to treat them. You can add practice type, location and size to any subspecialty."],
    },
  ],
  useCasesTable: {
    intro: "Implant makers, rehab companies, software firms and surgery center operators can all brief the same kind of list with different roles and filters.",
    columns: ["Buyer type", "What you offer orthopedic surgeons", "Roles to put in your brief", "Filters that matter"],
    rows: [
      ["Implant and device makers", "Implants and surgical tools", "Joint Replacement and Spine Surgeons", "Subspecialty and location"],
      ["Rehab and biologics companies", "Recovery programs and biologics", "Sports Medicine Surgeons", "Subspecialty"],
      ["Practice software firms", "Scheduling, billing and imaging", "Practice Owners and Medical Directors", "Practice size"],
      ["Surgery center operators", "Operating room time", "Orthopedic Surgeons", "Location and practice type"],
    ],
    notes: [
      "Contacts come with business emails taken from public B2B sources. The orthopedic surgeons email list holds no personal emails and no patient data.",
      "See [lead lists for SaaS sales teams](/for/saas) or the [ambulatory surgery centers email list](/lists/ambulatory-surgery-centers-email-list).",
    ],
  },
  serviceSchema: serviceSchema(
    "Orthopedic surgeons email list",
    "Orthopedic surgeon email lists built fresh to the buyer's brief by subspecialty, role, practice type, size and location from public B2B sources. Business emails only. Emails checked with two verification tools and every orthopedic surgeons email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/orthopedic-surgeons-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/surgeons-email-list", "Surgeons", "Surgeons, chiefs of surgery and surgical practice owners."],
    ["/lists/physical-therapists-email-list", "Physical therapists", "Clinic owners, clinic directors and physical therapists."],
    ["/lists/ambulatory-surgery-centers-email-list", "Surgery centers", "ASC administrators, medical directors and owners."],
  ],
});

// ---------------------------------------------------------------------------
// Pharmacist email list (recruiters template, healthcare copy rules)
// ---------------------------------------------------------------------------
rolePages.push({
  key: "pharmacists",
  slug: "pharmacists-email-list",
  meta: {
    title: "Pharmacist Email List: 10,000 for $199 | Clean Rows",
    description:
      "Pharmacist email list built to your brief: pharmacy owners, pharmacy managers and clinical pharmacists, with verified business emails. 10,000 for $199.",
    label: "Pharmacist email list",
    serviceName: "Pharmacist email list",
    audience: "Pharma, wholesale, software and services companies selling to pharmacists and pharmacy owners",
  },
  hero: {
    title: "Pharmacist email list",
    accent: "owners, managers and clinical pharmacists",
    intro:
      "A pharmacist email list from Clean Rows gives you pharmacy owners, pharmacy managers and clinical pharmacists at the independent pharmacies, hospitals and health systems you choose, with verified business emails and employer details, plus LinkedIn URLs where found. We build it to the roles, pharmacy types, size and locations you set and deliver 10,000 contacts for $199 as a CSV or Google Sheet in 24 hours.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "pharmacist_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["PO", "Pharmacy Owner"],
      ["PM", "Pharmacy Manager"],
      ["CP", "Clinical Pharmacist"],
    ],
    chips: ["Business emails only", "Pharmacy types"],
  },
  sample: { heading: "Sample rows from a pharmacist email list", intro: "Real rows with emails and phone numbers masked. Every pharmacist email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every pharmacist contact list",
    intro: fieldsIntro,
    titleExample: "Director of Pharmacy",
    titleNote: "Every row, checked against your pharmacy title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which pharmacy titles a pharmacists email list can cover",
    intro:
      "Pharmacists work in independent pharmacies, chain stores, hospitals, clinics and specialty pharmacies. The buyer changes with the setting: owners decide at independent pharmacies, while directors of pharmacy decide at hospitals. The roles come from you and we match the titles to your brief before research begins.",
    rows: [
      ["Pharmacy Owner, Pharmacist in Charge", "Owns or runs an independent pharmacy", "You sell software, wholesale or front store services"],
      ["Pharmacy Manager", "Runs a pharmacy location", "You sell workflow tools or staffing"],
      ["Director of Pharmacy", "Leads pharmacy at a hospital or health system", "You sell to hospital pharmacy"],
      ["Clinical Pharmacist", "Works with care teams on medication use", "You sell clinical tools or education"],
      ["Specialty Pharmacist", "Handles complex or specialty drugs", "You sell to specialty pharmacy"],
      ["Consultant Pharmacist", "Advises care homes or clinics on medication", "You sell to long term care"],
    ],
    closing:
      "Tell us which roles and pharmacy types count. Every pharmacist contact is reached at a business email; we never include personal emails. Owners and hospital pharmacy leaders can come from one order with two title rules.",
  },
  count: {
    heading: "How many pharmacist contacts can you get?",
    p1: "We do not sell a fixed file of pharmacists, so there is no standard size. Business emails are found more often for owners and directors than for staff pharmacists at chain stores, so role and pharmacy type change the count most.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "PHARMACY LISTS",
    heading: "A pharmacists email list for pharma, wholesale and pharmacy software teams",
    paragraphs: [
      "Pharmacy software, wholesale and front store suppliers use the list to reach owners of independent pharmacies. Hospital suppliers use it to reach directors of pharmacy and clinical pharmacists.",
      "Pharma and education companies use it to reach clinical and specialty pharmacists. Only business contact data from public B2B sources goes in the pharmacist email list and removal requests are honored.",
      "Selling to the reps who call on pharmacies? See the [pharmaceutical sales representatives email list](/lists/pharmaceutical-sales-reps-email-list). Selling to prescribers? See the [physicians email list](/lists/physicians-email-list). Compare sizes in the [packages section](#packages) or on our [pricing page](/pricing).",
    ],
  },
  filters: {
    heading: "Pharmacy filters you set",
    rows: [
      ["Pharmacy type", "Independent, hospital, health system, specialty, compounding or long term care pharmacies"],
      ["Role", "Owners, pharmacy managers, directors of pharmacy, clinical or specialty pharmacists"],
      ["Organization size", "Single store pharmacies or larger systems, set by employee band"],
      ["Location", "The areas the pharmacies serve"],
      ["Target accounts", "Your own list of pharmacies or health systems to build from"],
      ["Exclusions", "Current customers, open deals or chains to leave out"],
    ],
  },
  built: {
    heading: "How each pharmacist list is built",
    steps: builtSteps(["Brief", "You send the roles, pharmacy types, sizes, locations and any pharmacies to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Pharmacist email list pricing",
    lead: "For the pharmacist email list, the 10,000 contact package costs $199, which is $19.90 per 1,000. You pay once. Nothing is billed per seat, per month or per credit.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the pharmacist email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a pharmacist list",
  },
  prebuilt: {
    heading: "Prebuilt pharmacist database or a list built to your brief",
    intro: "Pharmacist contacts are sold as prebuilt databases and as lists researched for one order. Here is how the two differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can be enough when you want every pharmacist in a broad category. When your offer only suits owners of independent pharmacies or hospital pharmacy leaders, a list built to your brief keeps every row relevant. Thinking about a data platform instead? See [B2B data subscription or pay per list](/compare/b2b-data-subscriptions).",
  },
  useCases: {
    heading: "Who uses a pharmacist email list",
    rows: [
      ["Pharmacy software companies", "Reach owners and pharmacy managers. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Wholesalers and suppliers", "Reach owners of independent pharmacies."],
      ["Hospital suppliers", "Reach directors of pharmacy and clinical pharmacists."],
      ["Pharma and education companies", "Reach clinical and specialty pharmacists."],
    ],
    tipsHeading: "How to get replies from pharmacists",
    tips: [
      "Name their pharmacy type in the first line.",
      "Lead with time at the counter, margins or patient care.",
      "Keep it short.",
      "Make one clear ask.",
      "Try one follow up, then test further steps on your own pharmacist contacts.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a pharmacist email list?", "A pharmacist email list is a file of pharmacy owners, pharmacy managers and clinical pharmacists with names, titles, verified business emails and employer details. Pharmacy software, wholesale and pharma companies use it for outreach. Clean Rows builds each list fresh to the roles and pharmacy types you choose."],
    ["Can I target independent pharmacy owners only?", "Yes. Ask for owners and pharmacists in charge at independent pharmacies and we leave chains out. You can name chains to exclude in your brief."],
    ["Do you verify pharmacist licenses?", "No. We match each pharmacist by the title and employer they list in public sources. For the pharmacist email list, we make no license or credential checks and remove anyone who asks."],
    ["Do you include personal emails?", "No. All emails are work addresses from public B2B sources. We never include personal emails, so some staff pharmacists without a public business email are not on the list."],
    ["How much does a pharmacist email list cost?", "10,000 contacts on your pharmacist email list cost $199, paid once. Larger orders are $799 for 50,000 contacts, with a custom quote from 100,000. You never pay for seats or a subscription."],
  ],
  closing: {
    heading: "Get a pharmacist email list sample built to your brief",
    body: "Send the roles, pharmacy types and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.",
    crossLink: "Selling to prescribers? See the [physicians email list](/lists/physicians-email-list). Selling to pharma field teams? See the [pharmaceutical sales representatives email list](/lists/pharmaceutical-sales-reps-email-list).",
  },
  preview: {
    heading: "How a pharmacist list row is laid out",
    fileName: "pharmacist_email_list.csv",
    rows: [
      ["RA", "R•••• A•••••", "Pharmacy Owner · Independent pharmacy", "r•••••@••••••.com"],
      ["CM", "C•••• M•••••", "Director of Pharmacy · Hospital", "c•••••@••••••.com"],
      ["YP", "Y•••• P•••••", "Clinical Pharmacist · Health system", "y•••••@••••••.com"],
      ["BO", "B•••• O•••••", "Pharmacy Manager · Community pharmacy", "b•••••@••••••.com"],
      ["ST", "S•••• T•••••", "Specialty Pharmacist · Specialty pharmacy", "s•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterTitles",
      id: "role-pharm-setting",
      kicker: "BY PHARMACY TYPE",
      heading: "Which pharmacy roles to ask for by pharmacy type",
      intro: "Match the role to the pharmacy type, because the person who decides changes with it. Treat it as a first draft of your title rules and change it to suit what you sell.",
      columns: ["Pharmacy type", "Roles to start with"],
      rows: [
        ["Independent pharmacies", "Pharmacy Owners and Pharmacists in Charge"],
        ["Hospitals and health systems", "Directors of Pharmacy and Clinical Pharmacists"],
        ["Specialty and long term care", "Specialty and Consultant Pharmacists"],
      ],
    },
    {
      at: "afterExtra",
      id: "role-pharm-roles",
      kicker: "BY ROLE",
      heading: "Pharmacist email lists by role",
      intro: "Clean Rows builds pharmacist email lists by role, including pharmacy owners, pharmacy managers, directors of pharmacy and clinical pharmacists. We match each person by the title they list.",
      subheading: "Pharmacy roles you can brief",
      columns: ["Role", "What they do", "What to say in your brief"],
      rows: [
        ["Pharmacy owners", "Own an independent pharmacy", "Whether pharmacists in charge count"],
        ["Pharmacy managers", "Run a pharmacy location", "Which pharmacy types count"],
        ["Directors of pharmacy", "Lead hospital or system pharmacy", "Whether assistant directors count"],
        ["Clinical pharmacists", "Work with care teams on medication", "The settings you want"],
        ["Specialty pharmacists", "Handle complex drugs", "Whether infusion pharmacies count"],
      ],
      close: ["People can hold more than one of these titles, so tell us how to treat them. You can add pharmacy type, location and size to any role."],
    },
  ],
  useCasesTable: {
    intro: "Software firms, wholesalers, hospital suppliers and pharma companies can all brief the same kind of list with different roles and filters.",
    columns: ["Buyer type", "What you offer pharmacists", "Roles to put in your brief", "Filters that matter"],
    rows: [
      ["Pharmacy software companies", "Dispensing and workflow tools", "Pharmacy Owners and Managers", "Pharmacy type and size"],
      ["Wholesalers and suppliers", "Products and front store services", "Pharmacy Owners", "Independent pharmacies and location"],
      ["Hospital suppliers", "Hospital pharmacy products", "Directors of Pharmacy", "Health system size"],
      ["Pharma and education companies", "Clinical education", "Clinical and Specialty Pharmacists", "Pharmacy type"],
    ],
    notes: [
      "All emails are work addresses from public B2B sources. The list holds no personal emails and no patient data.",
      "See [lead lists for SaaS sales teams](/for/saas) or the [healthcare email list](/lists/healthcare-email-list).",
    ],
  },
  serviceSchema: serviceSchema(
    "Pharmacist email list",
    "Pharmacist email lists built fresh to the buyer's brief by role, pharmacy type, size and location from public B2B sources. Business emails only. Emails checked with two verification tools and every pharmacist email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/pharmacists-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/pharmaceutical-sales-reps-email-list", "Pharmaceutical sales reps", "Pharma and biotech reps, territory and district managers."],
    ["/lists/physicians-email-list", "Physicians", "Doctors, practice owners and medical directors."],
    ["/lists/healthcare-email-list", "Healthcare providers", "Administrators and purchasing leaders at care providers."],
  ],
});

// ---------------------------------------------------------------------------
// Plastic surgeons email list (recruiters template, healthcare copy rules)
// ---------------------------------------------------------------------------
rolePages.push({
  key: "plastic-surgeons",
  slug: "plastic-surgeons-email-list",
  meta: {
    title: "Plastic Surgeons Email List: 10,000 for $199 | Clean Rows",
    description:
      "Plastic surgeons email list built to your brief: plastic and cosmetic surgeons, practice owners and med spa medical directors. 10,000 for $199, one time.",
    label: "Plastic surgeons email list",
    serviceName: "Plastic surgeons email list",
    audience: "Aesthetic device, software, marketing and practice services companies selling to plastic surgeons",
  },
  hero: {
    title: "Plastic surgeons email list",
    accent: "plastic, cosmetic and reconstructive surgeons",
    intro:
      "A plastic surgeons email list from Clean Rows gives you plastic surgeons, cosmetic surgeons, practice owners and medical directors at the practices, surgery centers and hospitals you choose, with verified business emails and practice details, plus LinkedIn URLs where found. We build it to the focus, practice types, size and locations you set and the 10,000 contact package ($199) arrives as a CSV or Google Sheet in 24 hours.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "plastic_surgeons_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["PS", "Plastic Surgeon"],
      ["FP", "Facial Plastic Surgeon"],
      ["MD", "Medical Director, Med Spa"],
    ],
    chips: ["Business emails only", "Practice focus"],
  },
  sample: { heading: "Sample rows from a plastic surgeons email list", intro: "Real rows with emails and phone numbers masked. Every plastic surgeons email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every plastic surgeon contact list",
    intro: fieldsIntro,
    titleExample: "Board Certified Plastic Surgeon",
    titleNote: "Every row, checked against your plastic surgery title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which titles a plastic surgeons email list can cover",
    intro:
      "Plastic surgeons perform cosmetic and reconstructive surgery and many own their practice. Some focus on the face, breast or body and some also run a med spa. Your brief sets the titles and we match each one before research starts.",
    rows: [
      ["Plastic Surgeon", "Performs cosmetic and reconstructive surgery", "You sell surgical products or practice services"],
      ["Cosmetic Surgeon", "Focuses on aesthetic procedures", "You sell aesthetic devices or marketing"],
      ["Facial Plastic Surgeon", "Operates on the face and neck", "You sell facial aesthetics products"],
      ["Reconstructive Surgeon", "Restores form and function after injury or illness", "You sell to hospital based surgeons"],
      ["Practice Owner, Founder", "Owns a plastic surgery practice", "You sell software, financing or marketing"],
      ["Medical Director, Med Spa", "Leads clinical care at a med spa", "You sell injectables, lasers or med spa tools"],
    ],
    closing:
      "Tell us which focus areas count and whether med spa medical directors should be included. Every plastic surgeons contact is reached at a business email; we never include personal emails. Surgeons and practice owners can come from one order with two title rules.",
  },
  count: {
    heading: "How many plastic surgeon contacts can you get?",
    p1: "We do not sell a fixed file of plastic surgeons, so there is no standard size. Focus and location change the count most. Facial plastic surgeons in a few areas return far fewer rows than plastic surgeons across a large region.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "PLASTIC SURGERY LISTS",
    heading: "A plastic surgeons email list for aesthetic device, software and marketing teams",
    paragraphs: [
      "Aesthetic device and implant makers use the list to reach surgeons who choose products. Marketing agencies and patient financing firms use it to reach practice owners who want more consultations.",
      "Practice software companies use it to reach owners and practice managers. The plastic surgeons email list contains business contact data from public B2B sources only; removal requests are always honored.",
      "Selling to surgeons in every specialty? See the [surgeons email list](/lists/surgeons-email-list). Selling to surgery centers? See the [ambulatory surgery centers email list](/lists/ambulatory-surgery-centers-email-list). See the [packages](#packages) further down or the full [pricing page](/pricing).",
    ],
  },
  filters: {
    heading: "Plastic surgery filters you set",
    rows: [
      ["Focus", "Cosmetic, reconstructive, facial, breast, body or hand surgery"],
      ["Role", "Surgeons, practice owners or med spa medical directors"],
      ["Practice type", "Private practices, group practices, surgery centers, med spas or hospitals"],
      ["Practice size", "Solo practices or larger groups, set by employee band"],
      ["Location", "The areas the practices serve"],
      ["Exclusions", "Current customers, open deals or any practices to leave out"],
    ],
  },
  built: {
    heading: "How each plastic surgeons list is built",
    steps: builtSteps(["Brief", "You send the focus areas, roles, practice types, sizes, locations and any practices to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Plastic surgeons email list pricing",
    lead: "The 10,000 contact package costs $199, which is $19.90 per 1,000. You pay once. There are no seats, no subscription and no credits.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the plastic surgeons email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a plastic surgeon list",
  },
  prebuilt: {
    heading: "Prebuilt plastic surgeon database or a list built to your brief",
    intro: "Plastic surgeon contacts are sold as prebuilt databases and as lists researched for one order. Here is how the two differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can be enough when you want every plastic surgeon in a broad category. When your offer only suits cosmetic practices or med spas, a list built to your brief keeps every row relevant. Not sure a list suits you better than a platform? Our page on [subscription or pay per list](/compare/b2b-data-subscriptions) sets out the trade offs.",
  },
  useCases: {
    heading: "Who uses a plastic surgeons email list",
    rows: [
      ["Aesthetic device makers", "Reach surgeons who choose lasers, implants and devices."],
      ["Marketing agencies", "Reach practice owners who want more consultations."],
      ["Practice software companies", "Reach owners and practice managers. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Patient financing firms", "Reach owners of cosmetic practices."],
    ],
    tipsHeading: "How to get replies from plastic surgeons",
    tips: [
      "Name their focus or practice type in the first line.",
      "Lead with consultations, patient experience or outcomes.",
      "Keep it short.",
      "Make one clear ask.",
      "Send one follow up first and test more with your own plastic surgeons contacts.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a plastic surgeons email list?", "A plastic surgeons email list is a file of plastic and cosmetic surgeons, practice owners and med spa medical directors with names, titles, verified business emails and practice details. Aesthetic device, marketing and software companies use it for outreach. Clean Rows builds each list fresh to the focus and roles you choose."],
    ["Do you include cosmetic surgeons?", "Yes. Ask for cosmetic surgeons and we include people who list that title, kept apart from plastic surgeons in the file so you can tell them apart."],
    ["Can I include med spas?", "Yes. Add med spa medical directors and owners as a separate title rule in the same order. We match each person by the title and employer they list."],
    ["Do you verify board certification?", "No. We match each surgeon by the title and employer they list in public sources. We do not check licenses or credentials and we honor every removal request."],
    ["How fresh is the data?", "Each plastic surgeons email list is researched when you order, not pulled from a stored file. Two verification tools check each email and a person reads the plastic surgeons email list before it ships."],
    ["How much does a plastic surgeons email list cost?", "The 10,000 contact package costs $199 at Clean Rows, paid once. The 50,000 package is $799 and anything from 100,000 up is quoted. Nothing renews and nothing is billed per seat."],
  ],
  closing: {
    heading: "Get a plastic surgeons email list sample built to your brief",
    body: "Send the focus areas, roles and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.",
    crossLink: "Selling to surgeons in every specialty? See the [surgeons email list](/lists/surgeons-email-list). Selling to eye surgeons? See the [ophthalmologist email list](/lists/ophthalmologists-email-list).",
  },
  preview: {
    heading: "How a plastic surgeon list row is laid out",
    fileName: "plastic_surgeons_email_list.csv",
    rows: [
      ["AL", "A•••• L•••••", "Plastic Surgeon · Cosmetic practice", "a•••••@••••••.com"],
      ["VG", "V•••• G•••••", "Facial Plastic Surgeon · Facial aesthetics", "v•••••@••••••.com"],
      ["MO", "M•••• O•••••", "Reconstructive Surgeon · Hospital", "m•••••@••••••.com"],
      ["CR", "C•••• R•••••", "Practice Owner · Plastic surgery group", "c•••••@••••••.com"],
      ["ZE", "Z•••• E•••••", "Medical Director · Med spa", "z•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterTitles",
      id: "role-plastic-sell",
      kicker: "BY WHAT YOU SELL",
      heading: "Which plastic surgery roles to ask for by what you sell",
      intro: "Match the role to your offer, because the person who decides changes with it. Adjust the rows to fit your offer before you send the brief.",
      columns: ["What you sell", "Roles to start with"],
      rows: [
        ["Implants and aesthetic devices", "Plastic Surgeons and Cosmetic Surgeons"],
        ["Marketing and patient financing", "Practice Owners"],
        ["Injectables and med spa tools", "Medical Directors at med spas"],
      ],
    },
    {
      at: "afterExtra",
      id: "role-plastic-focus",
      kicker: "BY FOCUS",
      heading: "Plastic surgeon email lists by focus",
      intro: "Clean Rows builds plastic surgeon email lists by focus, including cosmetic, reconstructive, facial, breast and body surgery. We match each surgeon by the title and practice they list.",
      subheading: "Focus areas you can brief",
      columns: ["Focus", "Where they work", "What to say in your brief"],
      rows: [
        ["Cosmetic", "Private practices and med spas", "Whether cosmetic surgeons count"],
        ["Reconstructive", "Hospitals and academic centers", "The hospital types you want"],
        ["Facial", "Facial plastic practices", "Whether ENT facial surgeons count"],
        ["Breast and body", "Private practices and surgery centers", "The procedures you sell to"],
        ["Med spa", "Med spas with a medical director", "Whether owners without a surgical title count"],
      ],
      close: ["Some surgeons list more than one focus, so tell us how to treat them. You can add practice type, location and size to any focus."],
    },
  ],
  useCasesTable: {
    intro: "Device makers, agencies, software firms and financing companies can all brief the same kind of list with different roles and filters.",
    columns: ["Buyer type", "What you offer plastic surgeons", "Roles to put in your brief", "Filters that matter"],
    rows: [
      ["Aesthetic device makers", "Lasers, implants and devices", "Plastic and Cosmetic Surgeons", "Focus and location"],
      ["Marketing agencies", "Patient acquisition", "Practice Owners", "Location and practice type"],
      ["Practice software companies", "Scheduling, photos and records", "Practice Owners and Managers", "Practice size"],
      ["Patient financing firms", "Financing for procedures", "Practice Owners", "Cosmetic practices"],
    ],
    notes: [
      "Each row carries a work email found in public B2B sources. The list holds no personal emails and no patient data.",
      "See [lead lists for SaaS sales teams](/for/saas) or the [medical device manufacturers email list](/lists/medical-device-manufacturers-email-list).",
    ],
  },
  serviceSchema: serviceSchema(
    "Plastic surgeons email list",
    "Plastic surgeon email lists built fresh to the buyer's brief by focus, role, practice type, size and location from public B2B sources. Business emails only. Emails checked with two verification tools and every plastic surgeons email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/plastic-surgeons-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/surgeons-email-list", "Surgeons", "Surgeons, chiefs of surgery and surgical practice owners."],
    ["/lists/ambulatory-surgery-centers-email-list", "Surgery centers", "ASC administrators, medical directors and owners."],
    ["/lists/ophthalmologists-email-list", "Ophthalmologists", "Eye surgeons, practice owners and medical directors."],
  ],
});

// ---------------------------------------------------------------------------
// Surgeons email list (recruiters template, healthcare copy rules)
// ---------------------------------------------------------------------------
rolePages.push({
  key: "surgeons",
  slug: "surgeons-email-list",
  meta: {
    title: "Surgeons Email List: 10,000 for $199 | Clean Rows",
    description:
      "Surgeons email list built to your brief: surgeons by specialty, chiefs of surgery and practice owners, with verified emails. 10,000 for $199, one time.",
    label: "Surgeons email list",
    serviceName: "Surgeons email list",
    audience: "Surgical device, software, staffing and practice services companies selling to surgeons",
  },
  hero: {
    title: "Surgeons email list",
    accent: "by specialty and setting",
    intro:
      "A surgeons email list from Clean Rows gives you surgeons, chiefs of surgery and surgical practice owners at the hospitals, surgery centers and practices you choose, with verified business emails and employer details, plus LinkedIn URLs where found. We build it to the specialties, roles, practice types and locations you set and send 10,000 contacts for $199 as a CSV or Google Sheet within 24 hours.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "surgeons_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["GS", "General Surgeon"],
      ["CS", "Chief of Surgery"],
      ["VS", "Vascular Surgeon"],
    ],
    chips: ["Business emails only", "Specialties"],
  },
  sample: { heading: "Sample rows from a surgeons email list", intro: "Real rows with emails and phone numbers masked. Every surgeons email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every surgeon contact list",
    intro: fieldsIntro,
    titleExample: "General Surgeon",
    titleNote: "Every row, checked against your surgical title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which surgical titles a surgeons email list can cover",
    intro:
      "Surgeons work across many specialties, from general and vascular surgery to orthopedics, plastics and eye surgery. Most list their specialty in their title and the buyer changes with the setting: a surgeon at a practice decides alone, while a chief of surgery speaks for a department. Name the titles you want and we match them to your brief before research starts.",
    rows: [
      ["General Surgeon", "Operates on the abdomen and soft tissue", "You sell general surgical products"],
      ["Vascular Surgeon", "Operates on arteries and veins", "You sell vascular devices"],
      ["Cardiothoracic Surgeon", "Operates on the heart and chest", "You sell cardiac devices"],
      ["Neurosurgeon", "Operates on the brain and spine", "You sell neuro devices or navigation"],
      ["Chief of Surgery, Surgical Department Chair", "Leads a hospital surgery department", "You sell department wide tools or staffing"],
      ["Surgical Practice Owner", "Owns a surgical practice", "You sell practice software, billing or marketing"],
    ],
    closing:
      "Tell us which specialties count and whether chiefs and practice owners should be included. Every surgeons contact is reached at a business email; we never include personal emails. Several specialties can come from one order with several title rules. Orthopedic and plastic surgeons also have their own pages, linked below.",
  },
  count: {
    heading: "How many surgeon contacts can you get?",
    p1: "We do not sell a fixed file of surgeons, so there is no standard size. Specialty and location change the count most. Cardiothoracic surgeons in a few areas return far fewer rows than general surgeons across a large region.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "SURGEON LISTS",
    heading: "A surgeons email list for device, staffing and practice services teams",
    paragraphs: [
      "Surgical device makers use the list to reach the surgeons who choose products in the operating room. Staffing firms use it to reach chiefs of surgery who need locum or permanent surgeons.",
      "Practice software, billing and marketing firms use it to reach surgical practice owners. The surgeons email list is business contact data from public B2B sources and anyone can ask to be removed.",
      "Selling to one specialty? See the [orthopedic surgeons email list](/lists/orthopedic-surgeons-email-list), the [plastic surgeons email list](/lists/plastic-surgeons-email-list) or the [ophthalmologist email list](/lists/ophthalmologists-email-list). Packages are in the [pricing section](#packages) below and on the [B2B lead list pricing page](/pricing).",
    ],
  },
  filters: {
    heading: "Surgical filters you set",
    rows: [
      ["Specialty", "General, vascular, cardiothoracic, neuro, orthopedic, plastic, colorectal, urology or any specialty the surgeon lists"],
      ["Role", "Surgeons, chiefs of surgery, department chairs or practice owners"],
      ["Setting", "Hospitals, academic centers, surgery centers or private practices"],
      ["Organization size", "Small practices or larger hospitals, set by employee band"],
      ["Location", "The areas the employers serve"],
      ["Exclusions", "Current customers, open deals or any organizations to leave out"],
    ],
  },
  built: {
    heading: "How each surgeons list is built",
    steps: builtSteps(["Brief", "You send the specialties, roles, settings, sizes, locations and any organizations to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Surgeons email list pricing",
    lead: "The 10,000 contact package costs $199, which is $19.90 per 1,000. You pay once. No seats, subscriptions or credits are involved.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the surgeons email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a surgeon list",
  },
  prebuilt: {
    heading: "Prebuilt surgeon database or a list built to your brief",
    intro: "Surgeon contacts are sold as prebuilt databases and as lists researched for one order. Here is how the two differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can be enough when you want every surgeon in a broad category. When your offer only suits a few specialties or settings, a list built to your brief keeps every row relevant. Comparing this with a data platform? Read [B2B data subscription or pay per list](/compare/b2b-data-subscriptions) for the comparison.",
  },
  useCases: {
    heading: "Who uses a surgeons email list",
    rows: [
      ["Surgical device makers", "Reach surgeons who choose operating room products. See the [medical device manufacturers email list](/lists/medical-device-manufacturers-email-list)."],
      ["Healthcare staffing firms", "Reach chiefs of surgery. See [B2B lead lists for recruiters](/for/recruitment)."],
      ["Practice software and billing firms", "Reach surgical practice owners. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Surgery center operators", "Reach surgeons who could bring cases to a new center."],
    ],
    tipsHeading: "How to get replies from surgeons",
    tips: [
      "Name their specialty in the first line.",
      "Lead with outcomes, operating room time or practice revenue.",
      "Keep it short.",
      "Make one clear ask.",
      "Start with one follow up and test more on your own audience.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a surgeons email list?", "A surgeons email list is a file of surgeons, chiefs of surgery and surgical practice owners with names, titles, verified business emails and employer details. Device, staffing and practice services companies use it for outreach. Clean Rows builds each surgeons email list fresh to the specialties and roles you choose."],
    ["Can I order one surgical specialty only?", "Yes. Name the specialty and we leave the rest out. We also have pages for the [orthopedic surgeons email list](/lists/orthopedic-surgeons-email-list) and the [plastic surgeons email list](/lists/plastic-surgeons-email-list)."],
    ["Do you include chiefs of surgery?", "Yes. Ask for chiefs of surgery and department chairs and we add them as a separate title rule. You can order them alone or with surgeons in one order."],
    ["Do you verify medical licenses?", "No. We match each surgeon by the title and employer they list in public sources. Licenses and credentials are not checked and every removal request is honored."],
    ["How fresh is the data?", "Research starts when you order; nothing comes from a stored file. Emails go through two verification tools, then a person reviews the whole list."],
    ["How much does a surgeons email list cost?", "Your surgeons email list at 10,000 contacts is $199, paid once. 50,000 contacts cost $799 and 100,000 or more get a custom quote. There are no seats or subscriptions."],
  ],
  closing: {
    heading: "Get a surgeons email list sample built to your brief",
    body: "Send the specialties, roles and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.",
    crossLink: "Selling to one specialty? See the [orthopedic surgeons email list](/lists/orthopedic-surgeons-email-list) or the [plastic surgeons email list](/lists/plastic-surgeons-email-list).",
  },
  preview: {
    heading: "How a surgeon list row is laid out",
    fileName: "surgeons_email_list.csv",
    rows: [
      ["DW", "D•••• W•••••", "General Surgeon · Community hospital", "d•••••@••••••.com"],
      ["PI", "P•••• I•••••", "Vascular Surgeon · Vascular practice", "p•••••@••••••.com"],
      ["EH", "E•••• H•••••", "Chief of Surgery · Academic hospital", "e•••••@••••••.com"],
      ["RK", "R•••• K•••••", "Neurosurgeon · Spine center", "r•••••@••••••.com"],
      ["LB", "L•••• B•••••", "Surgical Practice Owner · Colorectal surgery", "l•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterTitles",
      id: "role-surg-setting",
      kicker: "BY SETTING",
      heading: "Which surgical roles to ask for by setting",
      intro: "Match the role to the setting, because the person who decides changes with it. Start from these rows and edit them to match your offer.",
      columns: ["Setting", "Roles to start with"],
      rows: [
        ["Hospitals and academic centers", "Chiefs of Surgery and Department Chairs"],
        ["Surgery centers", "Surgeons with cases at the center and Medical Directors"],
        ["Private practices", "Surgical Practice Owners"],
      ],
    },
    {
      at: "afterExtra",
      id: "role-surg-spec",
      kicker: "BY SPECIALTY",
      heading: "Surgeon email lists by specialty",
      intro: "Clean Rows builds surgeon email lists by specialty, including general, vascular, cardiothoracic, neuro, orthopedic and plastic surgery. We match each surgeon by the title they list.",
      subheading: "Specialties you can brief",
      columns: ["Specialty", "Where to read more", "What to say in your brief"],
      rows: [
        ["Orthopedic", "[Orthopedic surgeons email list](/lists/orthopedic-surgeons-email-list)", "The subspecialties that count"],
        ["Plastic and cosmetic", "[Plastic surgeons email list](/lists/plastic-surgeons-email-list)", "Whether med spas count"],
        ["Eye surgery", "[Ophthalmologist email list](/lists/ophthalmologists-email-list)", "The subspecialties that count"],
        ["General and vascular", "This page", "The settings you want"],
        ["Cardiothoracic and neuro", "This page", "Whether academic centers count"],
      ],
      close: ["Some surgeons list more than one specialty, so tell us how to treat them. You can add setting, location and size to any specialty."],
    },
  ],
  useCasesTable: {
    intro: "Device makers, staffing firms, software companies and surgery center operators can all brief the same kind of list with different roles and filters.",
    columns: ["Buyer type", "What you offer surgeons", "Roles to put in your brief", "Filters that matter"],
    rows: [
      ["Surgical device makers", "Devices and instruments", "Surgeons in the specialties you sell to", "Specialty and setting"],
      ["Healthcare staffing firms", "Locum and permanent surgeons", "Chiefs of Surgery", "Setting and location"],
      ["Practice software firms", "Scheduling, billing and records", "Surgical Practice Owners", "Practice size"],
      ["Surgery center operators", "Operating room time", "Surgeons", "Specialty and location"],
    ],
    notes: [
      "Every surgeons contact is reached at a business email from public B2B sources. The list holds no personal emails and no patient data.",
      "See [B2B lead lists for recruiters](/for/recruitment) or [lead lists for SaaS sales teams](/for/saas).",
    ],
  },
  serviceSchema: serviceSchema(
    "Surgeons email list",
    "Surgeon email lists built fresh to the buyer's brief by specialty, role, setting, size and location from public B2B sources. Business emails only. Emails checked with two verification tools and every surgeons email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/surgeons-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/orthopedic-surgeons-email-list", "Orthopedic surgeons", "Surgeons by subspecialty, practice owners and medical directors."],
    ["/lists/plastic-surgeons-email-list", "Plastic surgeons", "Plastic and cosmetic surgeons and practice owners."],
    ["/lists/ambulatory-surgery-centers-email-list", "Surgery centers", "ASC administrators, medical directors and owners."],
  ],
});

// ---------------------------------------------------------------------------
// General practitioners email list (recruiters template, healthcare copy rules)
// ---------------------------------------------------------------------------
rolePages.push({
  key: "general-practitioners",
  slug: "general-practitioners-email-list",
  meta: {
    title: "General Practitioners Email List | Clean Rows",
    description:
      "General practitioners email list built to your brief: family doctors, primary care physicians and practice owners. 10,000 contacts for $199, paid once.",
    label: "General practitioners email list",
    serviceName: "General practitioners email list",
    audience: "Pharma, health software, lab and practice services companies selling to primary care doctors",
  },
  hero: {
    title: "General practitioners email list",
    accent: "family and primary care doctors",
    intro:
      "A general practitioners email list from Clean Rows gives you family doctors, primary care physicians and practice owners at the practices, clinics and health systems you choose, with verified business emails and practice details, plus LinkedIn URLs where found. We build it to the roles, practice types, size and locations you set and send 10,000 contacts for $199 as a CSV or Google Sheet within 24 hours.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "general_practitioners_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["FP", "Family Physician"],
      ["PC", "Primary Care Physician"],
      ["PO", "Practice Owner"],
    ],
    chips: ["Business emails only", "Practice types"],
  },
  sample: { heading: "Sample rows from a general practitioners email list", intro: "Real rows with emails and phone numbers masked. Every general practitioners email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every general practitioner contact list",
    intro: fieldsIntro,
    titleExample: "Family Medicine Physician",
    titleNote: "Every row, checked against your primary care title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which primary care titles a general practitioners email list can cover",
    intro:
      "General practitioners are the first doctors most patients see. Many list their title as family physician, primary care physician or internist. Many also own or lead their practice. You pick the titles; we match them to your brief before any research.",
    rows: [
      ["General Practitioner, GP", "Treats a wide range of conditions", "You sell primary care products or services"],
      ["Family Medicine Physician", "Treats patients of all ages", "You sell to family practices"],
      ["Primary Care Physician, Internist", "Treats adults in primary care", "You sell to internal medicine practices"],
      ["Practice Owner, Managing Physician", "Owns or runs a primary care practice", "You sell software, billing or staffing"],
      ["Medical Director, Primary Care", "Leads clinical care at a clinic or group", "You sell to the person who sets clinical standards"],
      ["Concierge or Direct Primary Care Physician", "Runs a membership based practice", "You sell to small independent practices"],
    ],
    closing:
      "Tell us which titles count and whether owners and medical directors should be included. Every general practitioners contact is reached at a business email; we never include personal emails. Doctors and practice owners can come from one order with two title rules.",
  },
  count: {
    heading: "How many general practitioner contacts can you get?",
    p1: "We do not sell a fixed file of general practitioners, so there is no standard size. Role and location change the count most. Practice owners in a few areas return far fewer rows than family physicians across a large region.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "PRIMARY CARE LISTS",
    heading: "A general practitioners email list for pharma, software and lab teams",
    paragraphs: [
      "Pharma and lab companies use the list to reach the primary care doctors who prescribe and order tests. Health software firms use it to reach practice owners who choose records, scheduling and billing tools.",
      "Staffing and practice services firms use it to reach owners and medical directors. The general practitioners email list is business contact data from public B2B sources and anyone can ask to be removed.",
      "Selling to NPs in primary care too? See the [nurse practitioners email list](/lists/nurse-practitioners-email-list). Selling to doctors in every specialty? See the [physicians email list](/lists/physicians-email-list). Packages are in the [pricing section](#packages) below and on the [B2B lead list pricing page](/pricing).",
    ],
  },
  filters: {
    heading: "Primary care filters you set",
    rows: [
      ["Role", "General practitioners, family physicians, internists, practice owners or medical directors"],
      ["Practice type", "Independent practices, multi physician groups, health system clinics or direct primary care"],
      ["Practice size", "Solo practices or larger groups, set by employee band"],
      ["Location", "The areas the practices serve"],
      ["Target accounts", "Your own list of practices or health systems to build from"],
      ["Exclusions", "Current customers, open deals or any practices to leave out"],
    ],
  },
  built: {
    heading: "How each general practitioners list is built",
    steps: builtSteps(["Brief", "You send the roles, practice types, sizes, locations and any practices to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "General practitioners email list pricing",
    lead: "The 10,000 contact package costs $199, which is $19.90 per 1,000. You pay once. No seats, subscriptions or credits are involved.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the general practitioners email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a general practitioner list",
  },
  prebuilt: {
    heading: "Prebuilt GP database or a list built to your brief",
    intro: "General practitioner contacts are sold as prebuilt databases and as lists researched for one order. Here is how the two differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can be enough when you want every primary care doctor in a broad category. When your offer only suits independent practices or owners, a list built to your brief keeps every row relevant. Comparing this with a data platform? Read [B2B data subscription or pay per list](/compare/b2b-data-subscriptions) for the comparison.",
  },
  useCases: {
    heading: "Who uses a general practitioners email list",
    rows: [
      ["Pharma and lab companies", "Reach primary care doctors who prescribe and order tests."],
      ["Health software firms", "Reach practice owners. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Healthcare staffing firms", "Reach owners and medical directors. See [B2B lead lists for recruiters](/for/recruitment)."],
      ["Practice services firms", "Reach owners of independent practices."],
    ],
    tipsHeading: "How to get replies from general practitioners",
    tips: [
      "Name their practice type in the first line.",
      "Lead with patient time, admin work or practice revenue.",
      "Keep it short.",
      "Make one clear ask.",
      "Start with one follow up and test more on your own audience.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a general practitioners email list?", "A general practitioners email list is a file of family doctors, primary care physicians and practice owners with names, titles, verified business emails and practice details. Pharma, software and lab companies use it for outreach. Clean Rows builds each list fresh to the roles and practice types you choose."],
    ["Do you include family physicians and internists?", "Yes. Many general practitioners list their title as family physician, primary care physician or internist, so we include all three unless you ask for one only."],
    ["Can I target independent practices only?", "Yes. Ask for independent practices and we leave health system clinics out. You can also name systems to exclude."],
    ["Do you verify medical licenses?", "No. We match each doctor by the title and employer they list in public sources. Licenses and credentials are not checked and every removal request is honored."],
    ["How fresh is the data?", "Research starts when you order; nothing comes from a stored file. Emails go through two verification tools, then a person reviews the whole list."],
    ["How much does a general practitioners email list cost?", "Your general practitioners email list at 10,000 contacts is $199, paid once. 50,000 contacts cost $799 and 100,000 or more get a custom quote. There are no seats or subscriptions."],
  ],
  closing: {
    heading: "Get a general practitioners email list sample built to your brief",
    body: "Send the roles, practice types and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.",
    crossLink: "Selling to doctors in every specialty? See the [physicians email list](/lists/physicians-email-list). Selling to NPs in primary care? See the [nurse practitioners email list](/lists/nurse-practitioners-email-list).",
  },
  preview: {
    heading: "How a general practitioner list row is laid out",
    fileName: "general_practitioners_email_list.csv",
    rows: [
      ["MN", "M•••• N•••••", "Family Medicine Physician · Family practice", "m•••••@••••••.com"],
      ["OQ", "O•••• Q•••••", "Primary Care Physician · Health system clinic", "o•••••@••••••.com"],
      ["JS", "J•••• S•••••", "Internist · Internal medicine", "j•••••@••••••.com"],
      ["KA", "K•••• A•••••", "Practice Owner · Direct primary care", "k•••••@••••••.com"],
      ["TU", "T•••• U•••••", "Medical Director · Primary care group", "t•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterTitles",
      id: "role-gp-setting",
      kicker: "BY PRACTICE TYPE",
      heading: "Which primary care roles to ask for by practice type",
      intro: "Match the role to the practice type, because the person who decides changes with it. Start from these rows and edit them to match your offer.",
      columns: ["Practice type", "Roles to start with"],
      rows: [
        ["Independent practices", "Practice Owners and Managing Physicians"],
        ["Multi physician groups", "Medical Directors and Family Physicians"],
        ["Health system clinics", "Primary Care Physicians and Medical Directors"],
      ],
    },
    {
      at: "afterExtra",
      id: "role-gp-roles",
      kicker: "BY ROLE",
      heading: "General practitioner email lists by role",
      intro: "Clean Rows builds general practitioner email lists by role, including GPs, family physicians, internists, practice owners and medical directors. We match each doctor by the title they list.",
      subheading: "Primary care roles you can brief",
      columns: ["Role", "What they do", "What to say in your brief"],
      rows: [
        ["General practitioners", "Treat a wide range of conditions", "Whether family physicians count"],
        ["Family physicians", "Treat patients of all ages", "The practice types you want"],
        ["Internists", "Treat adults in primary care", "Whether hospitalists count"],
        ["Practice owners", "Own an independent practice", "Whether managing physicians count"],
        ["Medical directors", "Lead clinical care at a group", "The group sizes you want"],
      ],
      close: ["Doctors can hold more than one of these titles, so tell us how to treat them. You can add practice type, location and size to any role."],
    },
  ],
  useCasesTable: {
    intro: "Pharma companies, labs, software firms and staffing firms can all brief the same kind of list with different roles and filters.",
    columns: ["Buyer type", "What you offer GPs", "Roles to put in your brief", "Filters that matter"],
    rows: [
      ["Pharma and lab companies", "Treatments and diagnostic tests", "Family and Primary Care Physicians", "Practice type and location"],
      ["Health software firms", "Records, scheduling and billing", "Practice Owners", "Practice size"],
      ["Healthcare staffing firms", "Doctors and clinical staff", "Medical Directors and Owners", "Location"],
      ["Practice services firms", "Billing, marketing or compliance support", "Practice Owners", "Independent practices"],
    ],
    notes: [
      "Every contact is reached at a business email from public B2B sources. The list holds no personal emails and no patient data.",
      "See [lead lists for SaaS sales teams](/for/saas) or [B2B lead lists for recruiters](/for/recruitment).",
    ],
  },
  serviceSchema: serviceSchema(
    "General practitioners email list",
    "General practitioner email lists built fresh to the buyer's brief by role, practice type, size and location from public B2B sources. Business emails only. Emails checked with two verification tools and every general practitioners email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/general-practitioners-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/physicians-email-list", "Physicians", "Doctors, practice owners and medical directors."],
    ["/lists/nurse-practitioners-email-list", "Nurse practitioners", "NPs by focus area and practice type."],
    ["/lists/pharmacists-email-list", "Pharmacists", "Pharmacy owners, managers and clinical pharmacists."],
  ],
});

// ---------------------------------------------------------------------------
// Physical therapist email list (recruiters template, healthcare copy rules)
// ---------------------------------------------------------------------------
rolePages.push({
  key: "physical-therapists",
  slug: "physical-therapists-email-list",
  meta: {
    title: "Physical Therapist Email List: 10,000 for $199 | Clean Rows",
    description:
      "Physical therapist email list built to your brief: PT clinic owners, clinic directors and physical therapists by setting and location. 10,000 for $199.",
    label: "Physical therapist email list",
    serviceName: "Physical therapist email list",
    audience: "Rehab equipment, software, staffing and marketing companies selling to physical therapy clinics",
  },
  hero: {
    title: "Physical therapist email list",
    accent: "clinic owners, directors and PTs",
    intro:
      "A physical therapist email list from Clean Rows gives you physical therapy clinic owners, clinic directors and physical therapists at the outpatient clinics, hospitals and rehab providers you choose, with verified business emails and clinic details, plus LinkedIn URLs where found. We build it to the roles, care settings, size and locations you set and deliver 10,000 contacts for $199 as a CSV or Google Sheet in 24 hours.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "physical_therapist_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["CO", "PT Clinic Owner"],
      ["CD", "Clinic Director"],
      ["PT", "Physical Therapist"],
    ],
    chips: ["Business emails only", "Care settings"],
  },
  sample: { heading: "Sample rows from a physical therapist email list", intro: "Real rows with emails and phone numbers masked. Every physical therapist email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every physical therapy contact list",
    intro: fieldsIntro,
    titleExample: "Physical Therapist, DPT",
    titleNote: "Every row, checked against your physical therapy title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which physical therapy titles the list can cover",
    intro:
      "Physical therapists help patients recover movement after injury, surgery or illness. Many own their clinic and larger groups have clinic directors who run each site. You choose the roles and we match the titles to your brief before research starts.",
    rows: [
      ["PT Clinic Owner, Founder", "Owns a physical therapy clinic", "You sell software, marketing or equipment"],
      ["Clinic Director, Site Director", "Runs a clinic in a larger group", "You sell scheduling, staffing or supplies"],
      ["Physical Therapist, DPT", "Treats patients", "You sell education, tools or equipment"],
      ["Director of Rehabilitation", "Leads rehab at a hospital or care home", "You sell to hospital rehab departments"],
      ["Sports Physical Therapist", "Treats athletes and sports injuries", "You sell sports rehab products"],
      ["Regional Director, Rehab Group", "Leads several clinics", "You sell to multi site groups"],
    ],
    closing:
      "Tell us which roles and settings count. Every physical therapist contact is reached at a business email; we never include personal emails. Owners and clinic directors can come from one order with two title rules.",
  },
  count: {
    heading: "How many physical therapy contacts can you get?",
    p1: "We do not sell a fixed file of physical therapists, so there is no standard size. Business emails are found more often for owners and directors than for staff therapists, so role and setting change the count most.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "PHYSICAL THERAPY LISTS",
    heading: "A physical therapist email list for rehab equipment, software and staffing teams",
    paragraphs: [
      "Rehab equipment and supply companies use the list to reach clinic owners and directors who buy for their clinics. Practice software firms use it to reach owners who choose scheduling, documentation and billing tools.",
      "Staffing firms and marketing agencies use it to reach owners and regional directors. Only business contact data from public B2B sources goes in the physical therapist email list and removal requests are honored.",
      "Selling to chiropractors too? See the [chiropractor email list](/lists/chiropractors-email-list). Selling to the surgeons who refer patients? See the [orthopedic surgeons email list](/lists/orthopedic-surgeons-email-list). Compare sizes in the [packages section](#packages) or on our [pricing page](/pricing).",
    ],
  },
  filters: {
    heading: "Physical therapy filters you set",
    rows: [
      ["Role", "Clinic owners, clinic directors, regional directors, directors of rehabilitation or physical therapists"],
      ["Care setting", "Outpatient clinics, hospitals, home health, senior care or sports clinics"],
      ["Specialty", "Orthopedic, sports, neuro, pediatric or pelvic health where people name it"],
      ["Clinic size", "Single clinics or multi site groups, set by employee band"],
      ["Location", "The areas the clinics serve"],
      ["Exclusions", "Current customers, open deals or any clinics to leave out"],
    ],
  },
  built: {
    heading: "How each physical therapist list is built",
    steps: builtSteps(["Brief", "You send the roles, care settings, specialties, clinic sizes, locations and any clinics to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Physical therapist email list pricing",
    lead: "The 10,000 contact package costs $199, which is $19.90 per 1,000. You pay once. Nothing is billed per seat, per month or per credit.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the physical therapist email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a physical therapist list",
  },
  prebuilt: {
    heading: "Prebuilt PT database or a list built to your brief",
    intro: "Physical therapy contacts are sold as prebuilt databases and as lists researched for one order. Here is how the two differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can be enough when you want every physical therapist in a broad category. When your offer only suits clinic owners or one setting, a list built to your brief keeps every row relevant. Thinking about a data platform instead? See [B2B data subscription or pay per list](/compare/b2b-data-subscriptions).",
  },
  useCases: {
    heading: "Who uses a physical therapist email list",
    rows: [
      ["Rehab equipment companies", "Reach clinic owners and directors who buy for their clinics."],
      ["Practice software firms", "Reach clinic owners. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Healthcare staffing firms", "Reach owners and regional directors. See [B2B lead lists for recruiters](/for/recruitment)."],
      ["Marketing agencies", "Reach owners of independent clinics."],
    ],
    tipsHeading: "How to get replies from physical therapists",
    tips: [
      "Name their clinic type or specialty in the first line.",
      "Lead with patient visits, documentation time or clinic revenue.",
      "Keep it short.",
      "Make one clear ask.",
      "Try one follow up, then test further steps on your own physical therapist contacts.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a physical therapist email list?", "A physical therapist email list is a file of PT clinic owners, clinic directors and physical therapists with names, titles, verified business emails and clinic details. Rehab equipment, software and staffing companies use it for outreach. Clean Rows builds each physical therapist email list fresh to the roles and care settings you choose."],
    ["Can I target clinic owners only?", "Yes. Ask for owners and founders and we leave staff therapists out. You can add clinic directors as a second title rule in the same order."],
    ["Can I filter by care setting?", "Yes. Choose outpatient clinics, hospitals, home health or sports clinics and we check each employer's own website. You can add clinic size and location."],
    ["Do you verify PT licenses?", "No. We match each therapist by the title and employer they list in public sources. For the physical therapist email list, we make no license or credential checks and remove anyone who asks."],
    ["Do you include personal emails?", "No. All emails are work addresses from public B2B sources. We never include personal emails, so some staff therapists without a public business email are not on the list."],
    ["How much does a physical therapist email list cost?", "10,000 contacts on your physical therapist email list cost $199, paid once. Larger orders are $799 for 50,000 contacts, with a custom quote from 100,000. You never pay for seats or a subscription."],
  ],
  closing: {
    heading: "Get a physical therapist email list sample built to your brief",
    body: "Send the roles, care settings and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.",
    crossLink: "Selling to chiropractors too? See the [chiropractor email list](/lists/chiropractors-email-list). Selling to orthopedic practices? See the [orthopedic surgeons email list](/lists/orthopedic-surgeons-email-list).",
  },
  preview: {
    heading: "How a physical therapy list row is laid out",
    fileName: "physical_therapist_email_list.csv",
    rows: [
      ["NG", "N•••• G•••••", "PT Clinic Owner · Outpatient clinic", "n•••••@••••••.com"],
      ["FW", "F•••• W•••••", "Clinic Director · Multi site rehab group", "f•••••@••••••.com"],
      ["IB", "I•••• B•••••", "Physical Therapist · Sports clinic", "i•••••@••••••.com"],
      ["UH", "U•••• H•••••", "Director of Rehabilitation · Hospital", "u•••••@••••••.com"],
      ["QS", "Q•••• S•••••", "Regional Director · Rehab group", "q•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterTitles",
      id: "role-pt-setting",
      kicker: "BY CARE SETTING",
      heading: "Which physical therapy roles to ask for by care setting",
      intro: "Match the role to the care setting, because the person who decides changes with it. Treat it as a first draft of your title rules and change it to suit what you sell.",
      columns: ["Care setting", "Roles to start with"],
      rows: [
        ["Independent outpatient clinics", "PT Clinic Owners"],
        ["Multi site rehab groups", "Clinic Directors and Regional Directors"],
        ["Hospitals and senior care", "Directors of Rehabilitation"],
      ],
    },
    {
      at: "afterExtra",
      id: "role-pt-roles",
      kicker: "BY ROLE",
      heading: "Physical therapist email lists by role",
      intro: "Clean Rows builds physical therapist email lists by role, including clinic owners, clinic directors, regional directors, directors of rehabilitation and physical therapists. We match each person by the title they list.",
      subheading: "Physical therapy roles you can brief",
      columns: ["Role", "What they do", "What to say in your brief"],
      rows: [
        ["Clinic owners", "Own a physical therapy clinic", "Whether founders of groups count"],
        ["Clinic directors", "Run a clinic in a group", "The group sizes you want"],
        ["Regional directors", "Lead several clinics", "Whether area managers count"],
        ["Directors of rehabilitation", "Lead hospital rehab", "Whether occupational therapy leads count"],
        ["Physical therapists", "Treat patients", "The specialties you want"],
      ],
      close: ["For the physical therapist email list, people can hold more than one of these titles, so tell us how to treat them. You can add care setting, location and size to any role."],
    },
  ],
  useCasesTable: {
    intro: "Equipment companies, software firms, staffing firms and agencies can all brief the same kind of list with different roles and filters.",
    columns: ["Buyer type", "What you offer PT clinics", "Roles to put in your brief", "Filters that matter"],
    rows: [
      ["Rehab equipment companies", "Equipment and supplies", "Clinic Owners and Clinic Directors", "Care setting and clinic size"],
      ["Practice software firms", "Scheduling, documentation and billing", "Clinic Owners", "Clinic size"],
      ["Healthcare staffing firms", "Therapists and clinical staff", "Owners and Regional Directors", "Location"],
      ["Marketing agencies", "Patient acquisition", "Clinic Owners", "Location and specialty"],
    ],
    notes: [
      "All emails are work addresses from public B2B sources. The list holds no personal emails and no patient data.",
      "See [lead lists for SaaS sales teams](/for/saas) or [B2B lead lists for recruiters](/for/recruitment).",
    ],
  },
  serviceSchema: serviceSchema(
    "Physical therapist email list",
    "Physical therapist email lists built fresh to the buyer's brief by role, care setting, specialty, clinic size and location from public B2B sources. Business emails only. Emails checked with two verification tools and every physical therapist email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/physical-therapists-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/chiropractors-email-list", "Chiropractors", "Clinic owners and chiropractors."],
    ["/lists/orthopedic-surgeons-email-list", "Orthopedic surgeons", "Surgeons by subspecialty, practice owners and medical directors."],
    ["/lists/healthcare-email-list", "Healthcare providers", "Administrators and purchasing leaders at care providers."],
  ],
});

// Every list page links back to its hub in the breadcrumb.
for (const r of rolePages) r.crumb = hubCrumb(`/lists/${r.slug}`);

export const roleKeys = rolePages.map((r) => r.key);

// ---------------------------------------------------------------------------
// Oncologist email list (recruiters template, healthcare copy rules)
// ---------------------------------------------------------------------------
rolePages.push({
  key: "oncologists",
  slug: "oncologists-email-list",
  meta: {
    title: "Oncologist Email List: 10,000 for $199 | Clean Rows",
    description:
      "Oncologist email list built to your brief: medical, radiation and surgical oncologists plus cancer center leaders, with verified business emails.",
    label: "Oncologist email list",
    serviceName: "Oncologist email list",
    audience: "Pharma, device, diagnostics and software companies selling to cancer care teams",
  },
  hero: {
    title: "Oncologist email list",
    accent: "medical, radiation and surgical oncology",
    intro:
      "An oncologist email list from Clean Rows gives you medical oncologists, radiation oncologists, surgical oncologists and cancer center leaders at the practices, hospitals and cancer centers you choose. Each row has a verified business email and employer details, plus LinkedIn URLs where found. We build it to the subspecialties, care settings and locations you set and deliver it as a CSV or Google Sheet.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "oncologists_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["MO", "Medical Oncologist"],
      ["RO", "Radiation Oncologist"],
      ["CD", "Cancer Center Director"],
    ],
    chips: ["Business emails only", "Oncology subspecialties"],
  },
  sample: { heading: "Sample rows from an oncologist email list", intro: "Real rows with emails and phone numbers masked. Every oncologist email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every oncologist contact list",
    intro: fieldsIntro,
    titleExample: "Hematologist Oncologist",
    titleNote: "Every row, checked against your oncology title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which oncology titles an oncologist email list can cover",
    intro:
      "Oncology splits by how cancer is treated: with drugs, with radiation or with surgery. Many doctors also list a focus such as breast, thoracic or pediatric oncology. Buying decisions often sit with a cancer center director or an oncology service line leader rather than with each doctor. You pick the titles; we match them to your brief before any research.",
    rows: [
      ["Medical Oncologist, Hematologist Oncologist", "Treats cancer with drug therapy", "You sell therapies, infusion products or patient support"],
      ["Radiation Oncologist", "Plans and leads radiation treatment", "You sell treatment planning or radiation equipment"],
      ["Surgical Oncologist", "Removes tumors in surgery", "You sell surgical devices or navigation tools"],
      ["Gynecologic or Pediatric Oncologist", "Treats cancer in one patient group", "Your offer suits one patient group"],
      ["Cancer Center Director, Oncology Service Line Director", "Runs a cancer center or program", "You sell software, staffing or services to the program"],
      ["Oncology Practice Administrator", "Runs operations at an oncology practice", "You sell billing, scheduling or supplies"],
    ],
    closing:
      "Tell us which oncology roles count and whether administrators belong in the file. Doctors and program leaders can come from one order with two title rules. We keep them labeled apart.",
  },
  count: {
    heading: "How many oncologist contacts can you get?",
    p1: "We do not sell a fixed file of oncologists, so there is no standard size. Subspecialty and setting change the count most. Radiation oncologists are a smaller group than medical oncologists. Community practices also list staff more openly than some academic centers.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "ONCOLOGY LISTS",
    heading: "An oncology email list for pharma, device and cancer care software teams",
    paragraphs: [
      "Oncology drug and diagnostics teams use the list to reach medical oncologists and hematologist oncologists. Radiation equipment and planning software vendors reach radiation oncologists and radiation oncology department leaders.",
      "Practice software, revenue cycle and staffing firms reach oncology practice administrators and cancer center directors. The oncologist email list holds business contact data from public B2B sources only and we honor removal requests.",
      "Selling to the doctors who read the scans? See the [radiologist email list](/lists/radiologists-email-list). Selling to pathology labs that confirm the diagnosis? See the [pathologist email list](/lists/pathologists-email-list). Packages are in the [pricing section](#packages) below.",
    ],
  },
  filters: {
    heading: "Oncology filters you set",
    rows: [
      ["Subspecialty", "Medical, radiation, surgical, gynecologic or pediatric oncology"],
      ["Care setting", "Private oncology practices, hospital cancer programs or dedicated cancer centers"],
      ["Role", "Oncologists, cancer center directors or practice administrators"],
      ["Organization size", "Single practices or larger networks, set by employee band"],
      ["Location", "The areas the practices and centers serve"],
      ["Exclusions", "Current customers, open deals or systems to leave out"],
    ],
  },
  built: {
    heading: "How each oncologist list is built",
    steps: builtSteps(["Brief", "You send the oncology subspecialties, care settings, roles and locations you want, plus any centers to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Oncologist email list pricing",
    lead: "Per 1,000 contacts, the 10,000 row oncologist email list costs $19.90. Nothing renews and there are no seats or credits.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the oncologist email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order an oncologist list",
  },
  prebuilt: {
    heading: "Prebuilt oncologist database or a list built to your brief",
    intro: "Oncologist contacts are sold as prebuilt databases and as lists researched for one order. Here is how the two differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can work when you want every oncologist in a wide area. When your product only fits radiation oncology or community practices, a list built to your brief keeps the file on target. Comparing data platforms? Compare the two in [B2B data subscription or pay per list](/compare/b2b-data-subscriptions).",
  },
  useCases: {
    heading: "Who uses an oncologist email list",
    rows: [
      ["Oncology pharma and diagnostics teams", "Reach medical oncologists and hematologist oncologists."],
      ["Radiation equipment vendors", "Reach radiation oncologists and department leaders."],
      ["Practice software and billing firms", "Reach practice administrators. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Staffing and services firms", "Reach cancer center directors."],
    ],
    tipsHeading: "How to get replies from oncologists",
    tips: [
      "Name their subspecialty in the first line.",
      "Lead with clinic time, patient flow or a treatment workflow you improve.",
      "Keep it short.",
      "Make one clear ask.",
      "One follow up is a safe start; test more with your oncologist audience.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is an oncologist email list?", "An oncologist email list is a file of cancer doctors and cancer center leaders with names, titles, verified business emails and employer details. Pharma, device and software companies use it for outreach. Clean Rows builds each oncologist email list fresh to the subspecialties and settings you choose."],
    ["Can I order radiation oncologists only?", "Yes. Set radiation oncology as the only subspecialty and we leave medical and surgical oncologists out. You can add care setting and location to narrow it further."],
    ["Do you include cancer center administrators?", "Only if you ask. We add them as a separate title rule, so doctors and administrators stay labeled apart in the file."],
    ["Do you verify medical licenses?", "No. We match each oncologist by the title and employer they list in public sources. No license or credential check is made; removal requests are always honored."],
    ["Do you include personal emails?", "No. Contacts come with business emails taken from public B2B sources. Some oncologists without a public business email are left out for that reason."],
    ["How much does an oncologist email list cost?", "A oncologist email list of 10,000 contacts costs $199, paid once. For bigger campaigns, 50,000 contacts are $799 and 100,000 or more are quoted for your brief. No seat or subscription fees apply."],
  ],
  closing: {
    heading: "Get an oncologist email list sample built to your brief",
    body: "Send the subspecialties, care settings and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.",
    crossLink: "Selling to imaging teams? See the [radiologist email list](/lists/radiologists-email-list). Selling to doctors across specialties? See the [physicians email list](/lists/physicians-email-list).",
  },
  preview: {
    heading: "How an oncologist list row is laid out",
    fileName: "oncologists_email_list.csv",
    rows: [
      ["DV", "D•••• V•••••", "Medical Oncologist · Community practice", "d•••••@••••••.com"],
      ["WW", "W•••• W•••••", "Radiation Oncologist · Cancer center", "w•••••@••••••.com"],
      ["JW", "J•••• W•••••", "Surgical Oncologist · Hospital", "j•••••@••••••.com"],
      ["HN", "H•••• N•••••", "Cancer Center Director · Health system", "h•••••@••••••.com"],
      ["KH", "K•••• H•••••", "Oncology Practice Administrator · Private practice", "k•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterTitles",
      id: "role-onc-setting",
      kicker: "BY CARE SETTING",
      heading: "Which oncology roles to ask for by care setting",
      intro: "The person who signs off on a purchase changes with the setting. Use this as a starting title map and adjust it to your offer.",
      columns: ["Care setting", "Roles to start with"],
      rows: [
        ["Private oncology practices", "Practice owners, Medical Oncologists and Practice Administrators"],
        ["Hospital cancer programs", "Oncology Service Line Directors and department chairs"],
        ["Dedicated cancer centers", "Cancer Center Directors and Radiation Oncologists"],
      ],
    },
    {
      at: "afterExtra",
      id: "role-onc-sub",
      kicker: "BY SUBSPECIALTY",
      heading: "Oncologist email lists by subspecialty",
      intro: "We match each oncologist by the subspecialty in their title or on their employer's website.",
      subheading: "Oncology subspecialties you can brief",
      columns: ["Subspecialty", "What they do", "What to say in your brief"],
      rows: [
        ["Medical oncology", "Drug therapy for cancer", "Whether hematologist oncologists count"],
        ["Radiation oncology", "Radiation treatment", "Whether department heads count"],
        ["Surgical oncology", "Tumor surgery", "Which organ focus you want"],
        ["Gynecologic oncology", "Cancers of the reproductive system", "Practice or hospital setting"],
        ["Pediatric oncology", "Cancer care for children", "Children's hospitals only or all settings"],
      ],
      close: ["Some doctors list two subspecialties, so tell us how to treat them. You can add setting, location and size to any subspecialty."],
    },
  ],
  useCasesTable: {
    intro: "Pharma, device, software and staffing firms can brief the same kind of list with different roles and filters.",
    columns: ["Buyer type", "What you offer oncologists", "Roles to put in your brief", "Filters that matter"],
    rows: [
      ["Oncology pharma and diagnostics", "Therapies and tests", "Medical Oncologists", "Subspecialty and location"],
      ["Radiation equipment vendors", "Planning and delivery systems", "Radiation Oncologists", "Cancer centers"],
      ["Practice software firms", "Scheduling and billing tools", "Practice Administrators", "Practice size"],
      ["Staffing firms", "Locum and nurse staffing", "Cancer Center Directors", "Health system size"],
    ],
    notes: ["Contacts come with business emails taken from public B2B sources. The oncologist email list holds no personal emails and no patient data.", "See [lead lists for SaaS sales teams](/for/saas) or the [healthcare email list](/lists/healthcare-email-list)."],
  },
  serviceSchema: serviceSchema(
    "Oncologist email list",
    "Oncologist email lists built fresh to the buyer's brief by subspecialty, care setting, role and location from public B2B sources. Business emails only. Emails checked with two verification tools and every oncologist email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/oncologists-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/radiologists-email-list", "Radiologists", "Diagnostic and interventional radiologists."],
    ["/lists/pathologists-email-list", "Pathologists", "Anatomic and clinical pathologists and lab directors."],
    ["/lists/physicians-email-list", "Physicians", "Doctors, practice owners and medical directors."],
  ],
});

// ---------------------------------------------------------------------------
// Pathologist email list (recruiters template, healthcare copy rules)
// ---------------------------------------------------------------------------
rolePages.push({
  key: "pathologists",
  slug: "pathologists-email-list",
  meta: {
    title: "Pathologist Email List: 10,000 for $199 | Clean Rows",
    description:
      "Pathologist email list built to your brief: anatomic and clinical pathologists, lab medical directors and lab managers, with verified business emails.",
    label: "Pathologist email list",
    serviceName: "Pathologist email list",
    audience: "Lab equipment, diagnostics, digital pathology and lab services companies selling to pathology teams",
  },
  hero: {
    title: "Pathologist email list",
    accent: "anatomic, clinical and lab leadership",
    intro:
      "A pathologist email list from Clean Rows gives you anatomic pathologists, clinical pathologists, laboratory medical directors and lab managers at the hospital labs, reference labs and pathology groups you choose. Each row has a verified business email and employer details, plus LinkedIn URLs where found. We build it to the roles, lab types and locations you set and deliver it as a CSV or Google Sheet.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "pathologists_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["AP", "Anatomic Pathologist"],
      ["LD", "Laboratory Medical Director"],
      ["LM", "Laboratory Manager"],
    ],
    chips: ["Business emails only", "Lab types"],
  },
  sample: { heading: "Sample rows from a pathologist email list", intro: "Real rows with emails and phone numbers masked. Every pathologist email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every pathologist contact list",
    intro: fieldsIntro,
    titleExample: "Dermatopathologist",
    titleNote: "Every row, checked against your pathology title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which lab titles a pathologist email list can cover",
    intro:
      "Pathologists diagnose disease from tissue, blood and other samples, so they work where the samples go: hospital labs, independent reference labs and pathology groups. Lab equipment and test menus are often chosen by a laboratory medical director or a lab manager, so those roles matter as much as the doctors. The titles come from you and we match them to your brief before research begins.",
    rows: [
      ["Anatomic Pathologist, Surgical Pathologist", "Diagnoses disease from tissue samples", "You sell slide scanners, stains or digital pathology"],
      ["Clinical Pathologist", "Oversees testing of blood and body fluids", "You sell analyzers or test menus"],
      ["Dermatopathologist, Hematopathologist", "Reads samples in one specialty area", "Your offer fits one specialty"],
      ["Laboratory Medical Director", "Holds medical responsibility for a lab", "You sell to the person who signs off on lab changes"],
      ["Laboratory Manager, Lab Director", "Runs lab operations and staff", "You sell supplies, software or service contracts"],
      ["Pathology Group Practice Manager", "Runs a pathology group's business", "You sell billing or practice services"],
    ],
    closing:
      "Tell us whether you want doctors, lab leaders or both. We keep each group labeled so you can write one message for pathologists and another for lab managers.",
  },
  count: {
    heading: "How many pathologist contacts can you get?",
    p1: "We do not sell a fixed file of pathologists, so there is no standard size. Lab type changes the count most. Hospital labs and reference labs name their medical directors more often than small groups name every pathologist.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "PATHOLOGY LISTS",
    heading: "A pathologist email list for lab equipment, diagnostics and digital pathology teams",
    paragraphs: [
      "Digital pathology and slide scanner vendors reach anatomic pathologists and the medical directors who approve a new workflow. Analyzer and reagent suppliers reach clinical pathologists and lab managers.",
      "Lab software, billing and courier services reach pathology group managers and reference lab leaders. It contains business contact data from public B2B sources only; removal requests are always honored.",
      "Selling to the doctors who order the tests? See the [oncologist email list](/lists/oncologists-email-list). Selling to hospital buyers? See the [hospital procurement email list](/lists/hospital-procurement-email-list). Packages are in the [pricing section](#packages) below.",
    ],
  },
  filters: {
    heading: "Pathology filters you set",
    rows: [
      ["Lab type", "Hospital labs, independent reference labs or private pathology groups"],
      ["Role", "Pathologists, laboratory medical directors, lab managers or practice managers"],
      ["Specialty", "Anatomic, clinical, dermatopathology, hematopathology or molecular pathology"],
      ["Organization size", "Small groups or large lab networks, set by employee band"],
      ["Location", "The areas the labs serve"],
      ["Exclusions", "Current customers, open deals or networks to leave out"],
    ],
  },
  built: {
    heading: "How each pathologist list is built",
    steps: builtSteps(["Brief", "You send the roles, lab types, specialties and locations you want, plus any labs to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Pathologist email list pricing",
    lead: "A 10,000 contact pathologist email list comes to $19.90 per 1,000 contacts. It is one payment with no seats, subscription or credits.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the pathologist email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a pathologist list",
  },
  prebuilt: {
    heading: "Prebuilt pathologist database or a list built to your brief",
    intro: "Pathologist contacts are sold as prebuilt databases and as lists researched for one order. Here is how the two differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can be enough when you want every pathologist in a broad area. When your offer only suits reference labs or lab managers, a list built to your brief keeps the file relevant. Not sure a list suits you better than a platform? Our page on [subscription or pay per list](/compare/b2b-data-subscriptions) sets out the trade offs.",
  },
  useCases: {
    heading: "Who uses a pathologist email list",
    rows: [
      ["Digital pathology vendors", "Reach anatomic pathologists and medical directors."],
      ["Analyzer and reagent suppliers", "Reach clinical pathologists and lab managers."],
      ["Lab software and billing firms", "Reach practice and lab managers. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Courier and lab services", "Reach reference lab leaders."],
    ],
    tipsHeading: "How to get replies from pathologists",
    tips: [
      "Name their lab type in the first line.",
      "Lead with turnaround time, case volume or a step you remove from the workflow.",
      "Keep it short.",
      "Make one clear ask.",
      "Send one follow up first and test more with your own pathologist contacts.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a pathologist email list?", "A pathologist email list is a file of pathologists and lab leaders with names, titles, verified business emails and employer details. Lab equipment, diagnostics and software companies use it for outreach. Clean Rows builds each list fresh to the roles and lab types you choose."],
    ["Can I reach lab managers as well as pathologists?", "Yes. Lab managers and laboratory medical directors are separate title rules in the brief. We label each row so you can split the file by role."],
    ["Can I target reference labs only?", "Yes. Set independent reference labs as the lab type and we leave hospital labs and private groups out."],
    ["Do you verify medical licenses?", "No. We match each pathologist by the title and employer they list in public sources. We do not check licenses or credentials and we honor every removal request."],
    ["How much does a pathologist email list cost?", "The 10,000 contact package costs $199 at Clean Rows, paid once. The 50,000 package is $799 and anything from 100,000 up is quoted. Nothing renews and nothing is billed per seat."],
  ],
  closing: {
    heading: "Get a pathologist email list sample built to your brief",
    body: "Send the roles, lab types and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.",
    crossLink: "Selling to cancer care teams? Try the [oncologist email list](/lists/oncologists-email-list) instead. Selling to hospital purchasing? Try the [hospital procurement email list](/lists/hospital-procurement-email-list) instead.",
  },
  preview: {
    heading: "How a pathologist list row is laid out",
    fileName: "pathologists_email_list.csv",
    rows: [
      ["GM", "G•••• M•••••", "Anatomic Pathologist · Hospital lab", "g•••••@••••••.com"],
      ["GM", "G•••• M•••••", "Laboratory Medical Director · Reference lab", "g•••••@••••••.com"],
      ["NL", "N•••• L•••••", "Clinical Pathologist · Health system", "n•••••@••••••.com"],
      ["YB", "Y•••• B•••••", "Laboratory Manager · Hospital lab", "y•••••@••••••.com"],
      ["KS", "K•••• S•••••", "Dermatopathologist · Pathology group", "k•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterTitles",
      id: "role-path-lab",
      kicker: "BY LAB TYPE",
      heading: "Which pathology roles to ask for by lab type",
      intro: "Each lab type has a different decision maker. Start from this map and adjust it to what you sell.",
      columns: ["Lab type", "Roles to start with"],
      rows: [
        ["Hospital labs", "Laboratory Medical Directors and Lab Managers"],
        ["Independent reference labs", "Lab Directors and Clinical Pathologists"],
        ["Pathology groups", "Practice Managers and Anatomic Pathologists"],
      ],
    },
    {
      at: "afterExtra",
      id: "role-path-spec",
      kicker: "BY SPECIALTY",
      heading: "Pathologist email lists by specialty",
      intro: "We match each pathologist by the specialty in their title or on their lab's website.",
      subheading: "Pathology specialties you can brief",
      columns: ["Specialty", "What they read", "What to say in your brief"],
      rows: [
        ["Anatomic pathology", "Tissue and surgical samples", "Whether surgical pathologists count"],
        ["Clinical pathology", "Blood and fluid tests", "Whether lab directors count"],
        ["Dermatopathology", "Skin samples", "Practice or lab setting"],
        ["Hematopathology", "Blood and bone marrow", "Hospital or reference lab"],
        ["Molecular pathology", "Genetic and molecular tests", "Which test areas you want"],
      ],
      close: ["Pathologists often cover more than one area, so tell us how to treat them. You can add lab type, location and size to any specialty."],
    },
  ],
  useCasesTable: {
    intro: "Equipment, reagent, software and services firms can brief the same kind of list with different roles and filters.",
    columns: ["Buyer type", "What you offer pathology teams", "Roles to put in your brief", "Filters that matter"],
    rows: [
      ["Digital pathology vendors", "Slide scanning and viewing", "Anatomic Pathologists and Medical Directors", "Lab type"],
      ["Analyzer and reagent suppliers", "Instruments and consumables", "Lab Managers", "Lab size"],
      ["Lab software firms", "Lab information systems", "Lab Directors", "Lab type and location"],
      ["Courier and services firms", "Sample transport", "Reference lab leaders", "Location"],
    ],
    notes: ["Each row carries a work email found in public B2B sources. The pathologist email list holds no personal emails and no patient data.", "See [lead lists for SaaS sales teams](/for/saas) or the [healthcare email list](/lists/healthcare-email-list)."],
  },
  serviceSchema: serviceSchema(
    "Pathologist email list",
    "Pathologist email lists built fresh to the buyer's brief by role, lab type, specialty and location from public B2B sources. Business emails only. Emails checked with two verification tools and every pathologist email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/pathologists-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/oncologists-email-list", "Oncologists", "Medical, radiation and surgical oncologists."],
    ["/lists/hospital-procurement-email-list", "Hospital procurement", "Purchasing, supply chain and materials leaders."],
    ["/lists/healthcare-email-list", "Healthcare providers", "Administrators and purchasing leaders at care providers."],
  ],
});

// ---------------------------------------------------------------------------
// Audiologist email list (recruiters template, healthcare copy rules)
// ---------------------------------------------------------------------------
rolePages.push({
  key: "audiologists",
  slug: "audiologists-email-list",
  meta: {
    title: "Audiologist Email List: 10,000 for $199 | Clean Rows",
    description:
      "Audiologist email list built to your brief: audiologists, hearing clinic owners and hearing care managers, with verified business emails. Paid once.",
    label: "Audiologist email list",
    serviceName: "Audiologist email list",
    audience: "Hearing aid makers, device distributors, software and marketing companies selling to hearing care clinics",
  },
  hero: {
    title: "Audiologist email list",
    accent: "clinic owners and hearing care teams",
    intro:
      "An audiologist email list from Clean Rows gives you audiologists, hearing clinic owners and hearing care managers at the private clinics, ENT practices and hospital audiology departments you choose. Each row has a verified business email and clinic details, plus LinkedIn URLs where found. We build it to the roles, clinic types and locations you set and deliver it as a CSV or Google Sheet.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "audiologists_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["AU", "Audiologist"],
      ["CO", "Hearing Clinic Owner"],
      ["AM", "Audiology Manager"],
    ],
    chips: ["Business emails only", "Clinic types"],
  },
  sample: { heading: "Sample rows from an audiologist email list", intro: "Real rows with emails and phone numbers masked. Every audiologist email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every audiologist contact list",
    intro: fieldsIntro,
    titleExample: "Doctor of Audiology",
    titleNote: "Every row, checked against your hearing care title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which hearing care titles an audiologist email list can cover",
    intro:
      "Audiologists test hearing and balance and fit hearing devices. Many run their own clinic, while others work inside ENT practices or hospitals. The owner usually decides on equipment, software and marketing at a private clinic, so ownership is often the most useful filter. You choose the titles and we match them to your brief before research starts.",
    rows: [
      ["Audiologist, Doctor of Audiology", "Tests hearing and fits devices", "You sell hearing aids, diagnostics or accessories"],
      ["Hearing Clinic Owner, Practice Owner", "Owns a private hearing clinic", "You sell software, marketing or financing"],
      ["Clinical Director of Audiology", "Leads audiology at a group or hospital", "You sell equipment across several sites"],
      ["Pediatric Audiologist", "Works with children's hearing", "Your offer suits pediatric care"],
      ["Hearing Instrument Specialist", "Fits and services hearing aids", "You sell devices or service tools"],
      ["Audiology Practice Manager", "Runs clinic operations", "You sell scheduling, billing or supplies"],
    ],
    closing:
      "Tell us whether hearing instrument specialists count, because they are a separate role from audiologists. Clinic owners and audiologists can come from one order with two title rules.",
  },
  count: {
    heading: "How many audiologist contacts can you get?",
    p1: "We do not sell a fixed file of audiologists, so there is no standard size. Clinic type changes the count most. Private clinics name their owners openly, while hospital departments may list only a department lead.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "HEARING CARE LISTS",
    heading: "An audiologist email list for hearing aid, diagnostics and clinic software teams",
    paragraphs: [
      "Hearing aid makers and distributors reach audiologists and clinic owners who choose which devices to fit. Diagnostics vendors reach clinical directors at groups and hospital departments.",
      "Clinic software, marketing agencies and patient financing firms reach owners and practice managers. It contains business contact data from public B2B sources only; removal requests are always honored.",
      "Selling to ear, nose and throat doctors as well? See the [ENT specialist email list](/lists/ent-specialists-email-list). See the [packages](#packages) further down or the full [pricing page](/pricing).",
    ],
  },
  filters: {
    heading: "Hearing clinic filters you set",
    rows: [
      ["Clinic type", "Private hearing clinics, ENT practices or hospital audiology departments"],
      ["Role", "Audiologists, clinic owners, clinical directors or practice managers"],
      ["Patient focus", "Adult or pediatric hearing care"],
      ["Organization size", "Single clinics or multi site groups, set by employee band"],
      ["Location", "The areas the clinics serve"],
      ["Exclusions", "Current customers, open deals or groups to leave out"],
    ],
  },
  built: {
    heading: "How each audiologist list is built",
    steps: builtSteps(["Brief", "You send the roles, clinic types, patient focus and locations you want, plus any clinics to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Audiologist email list pricing",
    lead: "A 10,000 contact audiologist email list comes to $19.90 per 1,000 contacts. It is one payment with no seats, subscription or credits.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the audiologist email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order an audiologist list",
  },
  prebuilt: {
    heading: "Prebuilt audiologist database or a list built to your brief",
    intro: "Audiologist contacts are sold as prebuilt databases and as lists researched for one order. Here is how the two differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can be enough when you want every hearing care contact in a broad area. When your offer only fits private clinic owners or pediatric audiology, a list built to your brief keeps every row relevant. Comparing data platforms? Our page on [subscription or pay per list](/compare/b2b-data-subscriptions) sets out the trade offs.",
  },
  useCases: {
    heading: "Who uses an audiologist email list",
    rows: [
      ["Hearing aid makers and distributors", "Reach audiologists and clinic owners."],
      ["Diagnostics vendors", "Reach clinical directors and hospital departments."],
      ["Clinic software firms", "Reach owners and practice managers. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Marketing agencies", "Reach owners of private clinics. See [lead lists for agencies](/for/agencies)."],
    ],
    tipsHeading: "How to get replies from audiologists",
    tips: [
      "Name their clinic type in the first line.",
      "Lead with booked appointments, fitting time or patient follow up.",
      "Keep it short.",
      "Make one clear ask.",
      "Send one follow up first and test more with your own audiologist contacts.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is an audiologist email list?", "An audiologist email list is a file of audiologists, hearing clinic owners and hearing care managers with names, titles, verified business emails and clinic details. Hearing aid, diagnostics and software companies use it for outreach. Clean Rows builds each list fresh to the roles and clinic types you choose."],
    ["Can I target private clinic owners only?", "Yes. Ask for owners of private hearing clinics and we leave hospital departments and ENT practices out. You can add location and clinic size."],
    ["Do you include hearing instrument specialists?", "Only if you ask. They are a different role from audiologists, so we add them as a separate title rule and label them in the file."],
    ["Do you verify audiology licenses?", "No. We match each audiologist by the title and clinic they list in public sources. We do not check licenses or credentials and we honor every removal request."],
    ["How much does an audiologist email list cost?", "The 10,000 contact package costs $199 at Clean Rows, paid once. The 50,000 package is $799 and anything from 100,000 up is quoted. Nothing renews and nothing is billed per seat."],
  ],
  closing: {
    heading: "Get an audiologist email list sample built to your brief",
    body: "Send the roles, clinic types and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.",
    crossLink: "Selling to ear, nose and throat doctors? Try the [ENT specialist email list](/lists/ent-specialists-email-list) instead. Selling to pediatric care? See the [pediatrician email list](/lists/pediatricians-email-list).",
  },
  preview: {
    heading: "How an audiologist list row is laid out",
    fileName: "audiologists_email_list.csv",
    rows: [
      ["VC", "V•••• C•••••", "Audiologist · Private hearing clinic", "v•••••@••••••.com"],
      ["KC", "K•••• C•••••", "Hearing Clinic Owner · Multi site group", "k•••••@••••••.com"],
      ["WA", "W•••• A•••••", "Clinical Director of Audiology · Hospital", "w•••••@••••••.com"],
      ["BE", "B•••• E•••••", "Pediatric Audiologist · Children's hospital", "b•••••@••••••.com"],
      ["LR", "L•••• R•••••", "Audiology Practice Manager · ENT practice", "l•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterTitles",
      id: "role-aud-clinic",
      kicker: "BY CLINIC TYPE",
      heading: "Which hearing care roles to ask for by clinic type",
      intro: "The decision maker depends on who owns the clinic. Adjust the rows to fit your offer before you send the brief.",
      columns: ["Clinic type", "Roles to start with"],
      rows: [
        ["Private hearing clinics", "Clinic Owners and Audiologists"],
        ["ENT practices", "Audiology leads and Practice Managers"],
        ["Hospital departments", "Clinical Directors of Audiology"],
      ],
    },
    {
      at: "afterExtra",
      id: "role-aud-roles",
      kicker: "BY ROLE",
      heading: "Audiologist email lists by role",
      intro: "We match each person by the title they list on their clinic website or profile.",
      subheading: "Hearing care roles you can brief",
      columns: ["Role", "What they do", "What to say in your brief"],
      rows: [
        ["Audiologists", "Test hearing and fit devices", "Adult or pediatric focus"],
        ["Clinic owners", "Own a private clinic", "Whether owners who are not audiologists count"],
        ["Clinical directors", "Lead audiology across sites", "Group or hospital setting"],
        ["Hearing instrument specialists", "Fit and service devices", "Whether to include them"],
        ["Practice managers", "Run clinic operations", "Clinic size"],
      ],
      close: ["Many owners are also practicing audiologists, so tell us how to label them. You can add clinic type, location and size to any role."],
    },
  ],
  useCasesTable: {
    intro: "Device makers, diagnostics vendors, software firms and agencies can brief the same kind of list with different roles and filters.",
    columns: ["Buyer type", "What you offer clinics", "Roles to put in your brief", "Filters that matter"],
    rows: [
      ["Hearing aid makers", "Devices and accessories", "Audiologists and Clinic Owners", "Clinic type"],
      ["Diagnostics vendors", "Hearing and balance testing", "Clinical Directors", "Group size"],
      ["Clinic software firms", "Scheduling and patient records", "Practice Managers", "Clinic size"],
      ["Marketing agencies", "Patient acquisition", "Clinic Owners", "Location"],
    ],
    notes: ["Each row carries a work email found in public B2B sources. The audiologist email list holds no personal emails and no patient data.", "See [lead lists for agencies](/for/agencies) or the [healthcare email list](/lists/healthcare-email-list)."],
  },
  serviceSchema: serviceSchema(
    "Audiologist email list",
    "Audiologist email lists built fresh to the buyer's brief by role, clinic type, patient focus and location from public B2B sources. Business emails only. Emails checked with two verification tools and every audiologist email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/audiologists-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/ent-specialists-email-list", "ENT specialists", "Ear, nose and throat doctors and practice owners."],
    ["/lists/pediatricians-email-list", "Pediatricians", "Pediatricians and children's practice owners."],
    ["/lists/healthcare-email-list", "Healthcare providers", "Administrators and purchasing leaders at care providers."],
  ],
});

// ---------------------------------------------------------------------------
// ENT specialist email list (recruiters template, healthcare copy rules)
// ---------------------------------------------------------------------------
rolePages.push({
  key: "ent-specialists",
  slug: "ent-specialists-email-list",
  meta: {
    title: "ENT Specialist Email List: 10,000 for $199 | Clean Rows",
    description:
      "ENT specialist email list built to your brief: otolaryngologists, head and neck surgeons and ENT practice owners, with verified business emails.",
    label: "ENT specialist email list",
    serviceName: "ENT specialist email list",
    audience: "Device, pharma, hearing care and practice services companies selling to ear, nose and throat practices",
  },
  hero: {
    title: "ENT specialist email list",
    accent: "otolaryngologists and practice owners",
    intro:
      "An ENT specialist email list from Clean Rows gives you otolaryngologists, head and neck surgeons and ENT practice owners at the private practices, hospitals and surgery centers you choose. ENT doctors treat the ear, nose and throat. Each row has a verified business email and employer details, plus LinkedIn URLs where found. We build it to the roles, focus areas and locations you set and deliver it as a CSV or Google Sheet.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "ent_specialists_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["OT", "Otolaryngologist"],
      ["HN", "Head and Neck Surgeon"],
      ["PO", "ENT Practice Owner"],
    ],
    chips: ["Business emails only", "ENT focus areas"],
  },
  sample: { heading: "Sample rows from an eNT specialist email list", intro: "Real rows with emails and phone numbers masked. Every ENT specialist email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every ENT specialist contact list",
    intro: fieldsIntro,
    titleExample: "Rhinologist",
    titleNote: "Every row, checked against your ENT title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which ENT titles an ENT specialist email list can cover",
    intro:
      "Otolaryngology is the formal name for ear, nose and throat medicine. ENT doctors treat sinus, hearing, voice and swallowing problems and many operate. Some focus on one area such as head and neck surgery, facial plastic surgery or sleep surgery. Choose which titles count and we match them to your brief before research.",
    rows: [
      ["Otolaryngologist, ENT Physician", "Treats ear, nose and throat conditions", "You sell devices, drugs or diagnostics for ENT care"],
      ["Head and Neck Surgeon", "Operates on tumors of the head and neck", "You sell surgical devices or navigation"],
      ["Rhinologist, Sinus Surgeon", "Treats sinus disease", "You sell sinus devices or treatments"],
      ["Otologist, Neurotologist", "Treats ear and hearing disorders", "You sell hearing implants or ear devices"],
      ["Pediatric ENT", "Treats children's ear, nose and throat problems", "Your offer suits pediatric care"],
      ["ENT Practice Owner, Practice Administrator", "Owns or runs an ENT practice", "You sell software, billing or marketing"],
    ],
    closing:
      "Tell us which focus areas count and whether practice administrators belong in the file. Surgeons and owners can come from one order with two title rules.",
  },
  count: {
    heading: "How many ENT specialist contacts can you get?",
    p1: "We do not sell a fixed file of ENT specialists, so there is no standard size. Focus area changes the count most. Neurotologists and facial plastic surgeons are small groups, while general otolaryngologists make up most of the field.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "ENT LISTS",
    heading: "An ear, nose and throat doctor list for device, pharma and practice services teams",
    paragraphs: [
      "Sinus device and surgical navigation makers reach rhinologists and head and neck surgeons. Hearing implant makers reach otologists and the audiologists who work beside them.",
      "Allergy and sleep medicine vendors reach general ENT practices. Practice software and billing firms reach owners and administrators. The ENT specialist email list is business contact data from public B2B sources and anyone can ask to be removed.",
      "Selling to hearing clinics too? See the [audiologist email list](/lists/audiologists-email-list). Selling to surgeons across specialties? See the [surgeons email list](/lists/surgeons-email-list). Packages are in the [pricing section](#packages) below.",
    ],
  },
  filters: {
    heading: "ENT practice filters you set",
    rows: [
      ["Focus area", "General ENT, head and neck, rhinology, otology, pediatric, facial plastics or sleep surgery"],
      ["Care setting", "Private practices, hospitals or surgery centers"],
      ["Role", "ENT doctors, practice owners or practice administrators"],
      ["Organization size", "Solo practices or larger groups, set by employee band"],
      ["Location", "The areas the practices serve"],
      ["Exclusions", "Current customers, open deals or groups to leave out"],
    ],
  },
  built: {
    heading: "How each ENT specialist list is built",
    steps: builtSteps(["Brief", "You send the focus areas, care settings, roles and locations you want, plus any practices to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "ENT specialist email list pricing",
    lead: "At 10,000 contacts, a ENT specialist email list works out to $19.90 per 1,000. You pay once, with no seats, no subscription and no credits.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the ENT specialist email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order an ENT specialist list",
  },
  prebuilt: {
    heading: "Prebuilt ENT specialist database or a list built to your brief",
    intro: "ENT specialist contacts are sold as prebuilt databases and as lists researched for one order. Here is how the two differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can work when you want every ENT doctor in a wide area. When your device only fits sinus surgeons or private practices, a list built to your brief keeps the file on target. Comparing this with a data platform? Read [B2B data subscription or pay per list](/compare/b2b-data-subscriptions) for the comparison.",
  },
  useCases: {
    heading: "Who uses an eNT specialist email list",
    rows: [
      ["Sinus and surgical device makers", "Reach rhinologists and head and neck surgeons."],
      ["Hearing implant makers", "Reach otologists and neurotologists."],
      ["Allergy and sleep vendors", "Reach general ENT practices."],
      ["Practice software and billing firms", "Reach owners and administrators. See [lead lists for SaaS sales teams](/for/saas)."],
    ],
    tipsHeading: "How to get replies from ENT doctors",
    tips: [
      "Name their focus area in the first line.",
      "Lead with clinic throughput, operating time or one procedure you support.",
      "Keep it short.",
      "Make one clear ask.",
      "Start with one follow up and test more on your own audience.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is an ENT specialist email list?", "An ENT specialist email list is a file of ear, nose and throat doctors and ENT practice leaders with names, titles, verified business emails and employer details. Device, pharma and practice services companies use it for outreach. Clean Rows builds each ENT specialist email list fresh to the focus areas and roles you choose."],
    ["What does ENT stand for?", "ENT stands for ear, nose and throat. The formal name of the specialty is otolaryngology, so many doctors list the title Otolaryngologist rather than ENT."],
    ["Can I filter by ENT focus area?", "Yes, where the doctor names it in their title or on the practice website, such as rhinology, otology or head and neck surgery. You can add setting and location."],
    ["Do you verify medical licenses?", "No. We match each ENT specialist by the title and employer they list in public sources. Licenses and credentials are not checked and every removal request is honored."],
    ["How much does an eNT specialist email list cost?", "Your ENT specialist email list at 10,000 contacts is $199, paid once. 50,000 contacts cost $799 and 100,000 or more get a custom quote. There are no seats or subscriptions."],
  ],
  closing: {
    heading: "Get an eNT specialist email list sample built to your brief",
    body: "Send the focus areas, roles and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.",
    crossLink: "Selling to hearing care clinics? See the [audiologist email list](/lists/audiologists-email-list). Selling to children's doctors? See the [pediatrician email list](/lists/pediatricians-email-list).",
  },
  preview: {
    heading: "How an ENT specialist list row is laid out",
    fileName: "ent_specialists_email_list.csv",
    rows: [
      ["YG", "Y•••• G•••••", "Otolaryngologist · Private practice", "y•••••@••••••.com"],
      ["EV", "E•••• V•••••", "Head and Neck Surgeon · Hospital", "e•••••@••••••.com"],
      ["WS", "W•••• S•••••", "Rhinologist · Surgery center", "w•••••@••••••.com"],
      ["HD", "H•••• D•••••", "Pediatric ENT · Children's hospital", "h•••••@••••••.com"],
      ["MK", "M•••• K•••••", "ENT Practice Administrator · Group practice", "m•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterTitles",
      id: "role-ent-setting",
      kicker: "BY CARE SETTING",
      heading: "Which ENT roles to ask for by care setting",
      intro: "Who decides changes with the setting. Start from this map and adjust it to what you sell.",
      columns: ["Care setting", "Roles to start with"],
      rows: [
        ["Private ENT practices", "Practice Owners and Otolaryngologists"],
        ["Hospitals", "Head and Neck Surgeons and department chairs"],
        ["Surgery centers", "ENT surgeons and center administrators"],
      ],
    },
    {
      at: "afterExtra",
      id: "role-ent-focus",
      kicker: "BY FOCUS AREA",
      heading: "ENT specialist email lists by focus area",
      intro: "We match each doctor by the focus area in their title or on their practice website.",
      subheading: "ENT focus areas you can brief",
      columns: ["Focus area", "What they treat", "What to say in your brief"],
      rows: [
        ["General ENT", "Common ear, nose and throat problems", "Practice size and location"],
        ["Head and neck", "Tumors of the head and neck", "Hospital or practice setting"],
        ["Rhinology", "Sinus disease", "Whether allergy care counts"],
        ["Otology", "Ear and hearing disorders", "Whether neurotologists count"],
        ["Facial plastics", "Facial plastic and reconstructive surgery", "Cosmetic or reconstructive focus"],
      ],
      close: ["Many ENT doctors cover several areas, so tell us how to treat them. You can add setting, location and size to any focus area."],
    },
  ],
  useCasesTable: {
    intro: "Device makers, implant makers, specialty vendors and software firms can brief the same kind of list with different roles and filters.",
    columns: ["Buyer type", "What you offer ENT practices", "Roles to put in your brief", "Filters that matter"],
    rows: [
      ["Sinus device makers", "Balloon and navigation tools", "Rhinologists", "Care setting"],
      ["Hearing implant makers", "Implants and hearing devices", "Otologists", "Hospital setting"],
      ["Allergy and sleep vendors", "Testing and treatment", "General ENT doctors", "Practice size"],
      ["Practice software firms", "Scheduling and billing", "Practice Administrators", "Group size"],
    ],
    notes: ["Every contact is reached at a business email from public B2B sources. The ENT specialist email list holds no personal emails and no patient data.", "See [lead lists for SaaS sales teams](/for/saas) or the [surgeons email list](/lists/surgeons-email-list)."],
  },
  serviceSchema: serviceSchema(
    "ENT specialist email list",
    "ENT specialist email lists built fresh to the buyer's brief by focus area, care setting, role and location from public B2B sources. Business emails only. Emails checked with two verification tools and every ENT specialist email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/ent-specialists-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/audiologists-email-list", "Audiologists", "Audiologists and hearing clinic owners."],
    ["/lists/surgeons-email-list", "Surgeons", "Surgeons by specialty and setting."],
    ["/lists/physicians-email-list", "Physicians", "Doctors, practice owners and medical directors."],
  ],
});

// ---------------------------------------------------------------------------
// Hospitals email list (recruiters template, healthcare copy rules)
// ---------------------------------------------------------------------------
rolePages.push({
  key: "hospitals",
  slug: "hospitals-email-list",
  meta: {
    title: "Hospitals Email List: 10,000 for $199 | Clean Rows",
    description:
      "Hospitals email list built to your brief: executives, department heads and purchasing leaders at hospitals and health systems, with verified emails.",
    label: "Hospitals email list",
    serviceName: "Hospitals email list",
    audience: "Device, software, staffing, facilities and services companies selling to hospitals and health systems",
  },
  hero: {
    title: "Hospitals email list",
    accent: "executives, department heads and buyers",
    intro:
      "A hospitals email list from Clean Rows gives you the executives, department heads and purchasing leaders at the hospitals and health systems you choose. If you searched for a hospital email list for one department, the brief works the same way: name the roles and we build the file around them. Each row has a verified business email and hospital details, plus LinkedIn URLs where found, delivered as a CSV or Google Sheet.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "hospitals_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["CE", "Hospital CEO"],
      ["DN", "Chief Nursing Officer"],
      ["SC", "Director of Supply Chain"],
    ],
    chips: ["Business emails only", "Hospital types"],
  },
  sample: { heading: "Sample rows from a hospitals email list", intro: "Real rows with emails and phone numbers masked. Every hospitals email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every hospital contact list",
    intro: fieldsIntro,
    titleExample: "Director of Facilities",
    titleNote: "Every row, checked against your hospital title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which departments a hospitals email list can cover",
    intro:
      "A hospital has many buyers. Executives sign off on large contracts, department heads choose what their teams use and supply chain leaders run the purchase. The right roles depend on what you sell, so the title map is the most important part of the brief. You choose the departments and we match the titles to your brief before research starts.",
    rows: [
      ["CEO, President, Administrator", "Runs the hospital", "You sell large contracts or partnerships"],
      ["Chief Nursing Officer, Director of Nursing", "Leads nursing staff", "You sell staffing, education or nursing tools"],
      ["CFO, Director of Revenue Cycle", "Owns finance and billing", "You sell revenue cycle or financial services"],
      ["CIO, Director of IT", "Owns hospital technology", "You sell software or infrastructure"],
      ["Director of Supply Chain, Materials Manager", "Runs purchasing and stock", "You sell products or supplies"],
      ["Director of Facilities, Plant Operations Manager", "Runs buildings and equipment", "You sell maintenance, energy or building services"],
    ],
    closing:
      "Tell us which departments count. One order can hold several departments, each labeled, so you can write one message per department.",
  },
  count: {
    heading: "How many hospital contacts can you get?",
    p1: "We do not sell a fixed file of hospitals, so there is no standard size. The number of departments and the hospital types you choose change the count most. Adding facilities and IT leaders to an executive brief widens the file more than adding locations.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "HOSPITAL LISTS",
    heading: "A hospital email list for device, software, staffing and facilities teams",
    paragraphs: [
      "Device and supply companies reach supply chain and clinical department leaders. Software vendors reach CIOs and the department heads who use the product.",
      "Staffing firms reach chief nursing officers and HR leaders. Facilities and energy firms reach plant operations managers. It contains business contact data from public B2B sources only; removal requests are always honored.",
      "Selling to the top team only? See the [hospital CEO email list](/lists/hospital-ceo-email-list) or the [healthcare executives email list](/lists/healthcare-executives-email-list). Selling to purchasing? See the [hospital procurement email list](/lists/hospital-procurement-email-list).",
    ],
  },
  filters: {
    heading: "Hospital filters you set",
    rows: [
      ["Hospital type", "General, children's, teaching, specialty, critical access or rehabilitation hospitals"],
      ["Department", "Executive, nursing, finance, IT, supply chain, facilities or clinical departments"],
      ["Ownership", "Health systems, independent hospitals or both"],
      ["Hospital size", "Small community hospitals or large systems, set by employee band"],
      ["Location", "The areas the hospitals serve"],
      ["Exclusions", "Current customers, open deals or systems to leave out"],
    ],
  },
  built: {
    heading: "How each hospital list is built",
    steps: builtSteps(["Brief", "You send the departments, roles, hospital types and locations you want, plus any hospitals to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Hospitals email list pricing",
    lead: "A 10,000 contact hospitals email list comes to $19.90 per 1,000 contacts. It is one payment with no seats, subscription or credits.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the hospitals email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a hospital list",
  },
  prebuilt: {
    heading: "Prebuilt hospital database or a list built to your brief",
    intro: "Hospital contacts are sold as prebuilt databases and as lists researched for one order. Here is how the two differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can be enough when you want every hospital contact in a broad category. When your offer only fits supply chain at teaching hospitals, a list built to your brief keeps every row relevant. Comparing data platforms? Our page on [subscription or pay per list](/compare/b2b-data-subscriptions) sets out the trade offs.",
  },
  useCases: {
    heading: "Who uses a hospitals email list",
    rows: [
      ["Device and supply companies", "Reach supply chain and clinical department leaders."],
      ["Software vendors", "Reach CIOs and department heads. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Staffing firms", "Reach nursing and HR leaders. See [recruitment lead lists](/for/recruitment)."],
      ["Facilities and energy firms", "Reach plant operations and facilities managers."],
    ],
    tipsHeading: "How to get replies from hospital leaders",
    tips: [
      "Name their department in the first line.",
      "Lead with one operational result: staff time, cost or patient flow.",
      "Keep it short.",
      "Make one clear ask.",
      "Send one follow up first and test more with your own hospitals contacts.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a hospitals email list?", "A hospitals email list is a file of hospital executives, department heads and buyers with names, titles, verified business emails and hospital details. Device, software and services companies use it for outreach. Clean Rows builds each list fresh to the departments and hospital types you choose."],
    ["Can I order one hospital department only?", "Yes. Name the department, such as nursing or facilities. We build the file around those roles only. You can add hospital type and location."],
    ["Can I target health systems rather than single hospitals?", "Yes. Set ownership to health systems and we focus on system level leaders or on the hospitals inside the systems you name."],
    ["Do you include patient data?", "No. The hospitals email list holds business contact data for staff and leaders, gathered from public B2B sources. It never holds patient data and we honor every removal request."],
    ["How much does a hospitals email list cost?", "The 10,000 contact package costs $199 at Clean Rows, paid once. The 50,000 package is $799 and anything from 100,000 up is quoted. Nothing renews and nothing is billed per seat."],
  ],
  closing: {
    heading: "Get a hospitals email list sample built to your brief",
    body: "Send the departments, hospital types and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.",
    crossLink: "Selling to hospital leadership? See the [healthcare executives email list](/lists/healthcare-executives-email-list). Selling to hospital buyers? Try the [hospital procurement email list](/lists/hospital-procurement-email-list) instead.",
  },
  preview: {
    heading: "How a hospital list row is laid out",
    fileName: "hospitals_email_list.csv",
    rows: [
      ["SH", "S•••• H•••••", "Hospital CEO · Community hospital", "s•••••@••••••.com"],
      ["RA", "R•••• A•••••", "Chief Nursing Officer · Teaching hospital", "r•••••@••••••.com"],
      ["RC", "R•••• C•••••", "Director of Supply Chain · Health system", "r•••••@••••••.com"],
      ["PK", "P•••• K•••••", "Director of Facilities · Children's hospital", "p•••••@••••••.com"],
      ["DA", "D•••• A•••••", "CIO · Regional health system", "d•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterTitles",
      id: "role-hosp-offer",
      kicker: "BY OFFER",
      heading: "Which hospital departments to ask for by what you sell",
      intro: "Match the department to your offer. Use this as a starting title map and adjust it.",
      columns: ["What you sell", "Departments to start with"],
      rows: [
        ["Medical devices and supplies", "Supply chain and the clinical department that uses them"],
        ["Software", "IT plus the department head who owns the workflow"],
        ["Staffing", "Nursing and human resources"],
        ["Building and energy services", "Facilities and plant operations"],
      ],
    },
    {
      at: "afterExtra",
      id: "role-hosp-type",
      kicker: "BY HOSPITAL TYPE",
      heading: "Hospital email lists by hospital type",
      intro: "We check each hospital's own website for its type before adding contacts.",
      subheading: "Hospital types you can brief",
      columns: ["Hospital type", "What sets it apart", "What to say in your brief"],
      rows: [
        ["General hospitals", "Broad acute care", "Size band and location"],
        ["Teaching hospitals", "Train doctors and run research", "Whether academic leaders count"],
        ["Children's hospitals", "Care for children", "Which departments you want"],
        ["Critical access hospitals", "Small rural hospitals", "Whether to include them"],
        ["Specialty hospitals", "Focus on one area of care", "Which specialties count"],
      ],
      close: ["One order can mix hospital types. Tell us how to label each one so you can split the file later."],
    },
  ],
  useCasesTable: {
    intro: "Device makers, software vendors, staffing firms and facilities companies can brief the same kind of list with different departments and filters.",
    columns: ["Buyer type", "What you offer hospitals", "Departments to put in your brief", "Filters that matter"],
    rows: [
      ["Device and supply companies", "Products and consumables", "Supply chain and clinical leads", "Hospital type"],
      ["Software vendors", "Clinical or business software", "IT and department heads", "Hospital size"],
      ["Staffing firms", "Nurses and allied staff", "Nursing and HR", "Location"],
      ["Facilities firms", "Maintenance and energy", "Facilities", "Hospital size"],
    ],
    notes: ["Each row carries a work email found in public B2B sources. The hospitals email list holds no personal emails and no patient data.", "See [lead lists for SaaS sales teams](/for/saas) or the [healthcare email list](/lists/healthcare-email-list)."],
  },
  serviceSchema: serviceSchema(
    "Hospitals email list",
    "Hospitals email lists built fresh to the buyer's brief by department, role, hospital type and location from public B2B sources. Business emails only. Emails checked with two verification tools and every hospitals email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/hospitals-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/healthcare-executives-email-list", "Healthcare executives", "Hospital and health system executives."],
    ["/lists/hospital-procurement-email-list", "Hospital procurement", "Purchasing, supply chain and materials leaders."],
    ["/lists/hospital-ceo-email-list", "Hospital CEOs", "Hospital CEOs, presidents and administrators."],
  ],
});

// ---------------------------------------------------------------------------
// Hospital procurement email list (recruiters template, healthcare copy rules)
// ---------------------------------------------------------------------------
rolePages.push({
  key: "hospital-procurement",
  slug: "hospital-procurement-email-list",
  meta: {
    title: "Hospital Procurement Email List: 10,000 for $199",
    description:
      "Hospital procurement email list built to your brief: purchasing, supply chain and materials management leaders at hospitals, with verified emails.",
    label: "Hospital procurement email list",
    serviceName: "Hospital procurement email list",
    audience: "Medical supply, device, distribution and services companies selling through hospital purchasing",
  },
  hero: {
    title: "Hospital procurement email list",
    accent: "purchasing, supply chain and materials",
    intro:
      "A hospital procurement email list from Clean Rows gives you the purchasing directors, supply chain leaders, materials managers and value analysis leads at the hospitals and health systems you choose. These are the people who run the buying process for products and services. Each row has a verified business email and hospital details, plus LinkedIn URLs where found, delivered as a CSV or Google Sheet.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "hospital_procurement_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["VS", "VP of Supply Chain"],
      ["MM", "Materials Manager"],
      ["PD", "Purchasing Director"],
    ],
    chips: ["Business emails only", "Supply chain roles"],
  },
  sample: { heading: "Sample rows from a hospital procurement email list", intro: "Real rows with emails and phone numbers masked. Every hospital procurement email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every hospital procurement contact list",
    intro: fieldsIntro,
    titleExample: "Value Analysis Coordinator",
    titleNote: "Every row, checked against your procurement title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which purchasing titles a hospital procurement email list can cover",
    intro:
      "Hospital purchasing runs through a few connected roles. Supply chain executives set strategy, purchasing directors manage contracts and materials managers keep stock on the shelves. Many hospitals also run value analysis committees that review new products before purchase. The titles come from you and we match them to your brief before research begins.",
    rows: [
      ["VP of Supply Chain, Chief Supply Chain Officer", "Sets purchasing strategy for a hospital or system", "You sell large contracts or system wide programs"],
      ["Director of Purchasing, Procurement Director", "Manages contracts and suppliers", "You sell products that need a contract"],
      ["Materials Manager, Director of Materials Management", "Keeps supplies stocked and moving", "You sell inventory tools or consumables"],
      ["Value Analysis Coordinator, Value Analysis Manager", "Reviews new products for approval", "You sell a new product that needs review"],
      ["Buyer, Purchasing Agent", "Places orders", "You sell items bought on repeat"],
      ["Contract Manager, Sourcing Manager", "Negotiates and tracks supplier contracts", "You sell services under contract"],
    ],
    closing:
      "Tell us which purchasing levels count. Executives and buyers can come from one order with two title rules. Each row is labeled.",
  },
  count: {
    heading: "How many hospital procurement contacts can you get?",
    p1: "We do not sell a fixed file of hospital buyers, so there is no standard size. The purchasing levels you choose change the count most. Large systems often run purchasing centrally, so one system can hold several supply chain leaders while small hospitals may have one materials manager.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "PROCUREMENT LISTS",
    heading: "A hospital purchasing contact list for supply, device and services sellers",
    paragraphs: [
      "Medical supply and device makers reach materials managers and value analysis leads who review new products. Distributors reach purchasing directors who manage supplier contracts.",
      "Services firms reach contract and sourcing managers. Inventory software vendors reach supply chain executives. Only business contact data from public B2B sources goes in the hospital procurement email list and removal requests are honored.",
      "Selling to the clinical department as well? See the [hospitals email list](/lists/hospitals-email-list). Selling to the finance team who approves budgets? See the [hospital CFO email list](/lists/hospital-cfo-email-list).",
    ],
  },
  filters: {
    heading: "Procurement filters you set",
    rows: [
      ["Purchasing level", "Supply chain executives, purchasing directors, materials managers or buyers"],
      ["Hospital type", "General, teaching, children's, specialty or critical access hospitals"],
      ["Ownership", "Health systems, independent hospitals or both"],
      ["Hospital size", "Small community hospitals or large systems, set by employee band"],
      ["Location", "The areas the hospitals serve"],
      ["Exclusions", "Current customers, open deals or systems to leave out"],
    ],
  },
  built: {
    heading: "How each hospital procurement list is built",
    steps: builtSteps(["Brief", "You send the purchasing roles, hospital types, sizes and locations you want, plus any systems to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Hospital procurement email list pricing",
    lead: "The 10,000 contact package works out to $19.90 per 1,000 contacts. You make one payment and never buy seats, credits or a plan.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the hospital procurement email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a hospital procurement list",
  },
  prebuilt: {
    heading: "Prebuilt hospital procurement database or a list built to your brief",
    intro: "Hospital procurement contacts are sold as prebuilt databases and as lists researched for one order. Here is how the two differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can work when you want every hospital buyer in a broad category. When your product goes through value analysis at teaching hospitals only, a list built to your brief keeps the file on target. Comparing data platforms? See [B2B data subscription or pay per list](/compare/b2b-data-subscriptions).",
  },
  useCases: {
    heading: "Who uses a hospital procurement email list",
    rows: [
      ["Medical supply makers", "Reach materials managers and value analysis leads."],
      ["Device makers", "Reach purchasing directors and value analysis committees."],
      ["Distributors", "Reach purchasing directors and buyers."],
      ["Inventory software vendors", "Reach supply chain executives. See [lead lists for SaaS sales teams](/for/saas)."],
    ],
    tipsHeading: "How to get replies from hospital buyers",
    tips: [
      "Name the product category in the first line.",
      "Lead with cost, supply reliability or a contract they can use.",
      "Keep it short.",
      "Make one clear ask.",
      "Try one follow up, then test further steps on your own hospital procurement contacts.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a hospital procurement email list?", "A hospital procurement email list is a file of hospital purchasing, supply chain and materials management leaders with names, titles, verified business emails and hospital details. Supply, device and services companies use it for outreach. Clean Rows builds each hospital procurement email list fresh to the roles and hospital types you choose."],
    ["Do you include value analysis committee members?", "Yes, where a hospital lists a value analysis role in public sources. Ask for value analysis coordinators and managers as their own title rule."],
    ["Can I reach health system supply chain leaders only?", "Yes. Set ownership to health systems and the level to supply chain executives. We leave single hospital buyers out."],
    ["Do you include patient data?", "No. The hospital procurement email list holds business contact data for staff and leaders, gathered from public B2B sources. It never holds patient data and we honor every removal request."],
    ["How much does a hospital procurement email list cost?", "10,000 contacts on your hospital procurement email list cost $199, paid once. Larger orders are $799 for 50,000 contacts, with a custom quote from 100,000. You never pay for seats or a subscription."],
  ],
  closing: {
    heading: "Get a hospital procurement email list sample built to your brief",
    body: "Send the purchasing roles, hospital types and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.",
    crossLink: "Selling to every hospital department? Try the [hospitals email list](/lists/hospitals-email-list) instead. Selling to finance leaders? Try the [hospital CFO email list](/lists/hospital-cfo-email-list) instead.",
  },
  preview: {
    heading: "How a hospital procurement list row is laid out",
    fileName: "hospital_procurement_email_list.csv",
    rows: [
      ["PD", "P•••• D•••••", "VP of Supply Chain · Health system", "p•••••@••••••.com"],
      ["PM", "P•••• M•••••", "Director of Purchasing · Teaching hospital", "p•••••@••••••.com"],
      ["BJ", "B•••• J•••••", "Materials Manager · Community hospital", "b•••••@••••••.com"],
      ["SW", "S•••• W•••••", "Value Analysis Coordinator · Health system", "s•••••@••••••.com"],
      ["CW", "C•••• W•••••", "Contract Manager · Children's hospital", "c•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterTitles",
      id: "role-proc-offer",
      kicker: "BY OFFER",
      heading: "Which purchasing roles to ask for by what you sell",
      intro: "The right level depends on the size of the sale. Start from this map and adjust it.",
      columns: ["What you sell", "Roles to start with"],
      rows: [
        ["Consumables bought on repeat", "Materials Managers and Buyers"],
        ["New devices or products", "Value Analysis leads and Purchasing Directors"],
        ["System wide contracts", "VPs of Supply Chain"],
        ["Services under contract", "Contract and Sourcing Managers"],
      ],
    },
    {
      at: "afterExtra",
      id: "role-proc-levels",
      kicker: "BY LEVEL",
      heading: "Hospital procurement email lists by purchasing level",
      intro: "We match each person by the title they list and check their hospital's own website.",
      subheading: "Purchasing levels you can brief",
      columns: ["Level", "What they own", "What to say in your brief"],
      rows: [
        ["Supply chain executives", "Purchasing strategy", "System or hospital level"],
        ["Purchasing directors", "Supplier contracts", "Hospital types"],
        ["Materials managers", "Stock and distribution", "Hospital size"],
        ["Value analysis", "New product review", "Whether coordinators count"],
        ["Buyers", "Day to day orders", "Product categories"],
      ],
      close: ["Titles vary between hospitals, so tell us which ones count. You can add hospital type, location and size to any level."],
    },
  ],
  useCasesTable: {
    intro: "Supply makers, device makers, distributors and software firms can brief the same kind of list with different levels and filters.",
    columns: ["Buyer type", "What you offer hospital buyers", "Roles to put in your brief", "Filters that matter"],
    rows: [
      ["Supply makers", "Consumables", "Materials Managers", "Hospital size"],
      ["Device makers", "New devices", "Value Analysis leads", "Hospital type"],
      ["Distributors", "Distribution contracts", "Purchasing Directors", "Ownership"],
      ["Inventory software vendors", "Supply chain tools", "VPs of Supply Chain", "System size"],
    ],
    notes: ["All emails are work addresses from public B2B sources. The hospital procurement email list holds no personal emails and no patient data.", "See [lead lists for SaaS sales teams](/for/saas) or the [hospitals email list](/lists/hospitals-email-list)."],
  },
  serviceSchema: serviceSchema(
    "Hospital procurement email list",
    "Hospital procurement email lists built fresh to the buyer's brief by purchasing level, hospital type, size and location from public B2B sources. Business emails only. Emails checked with two verification tools and every hospital procurement email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/hospital-procurement-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/hospitals-email-list", "Hospitals", "Leaders and department heads at hospitals."],
    ["/lists/hospital-cfo-email-list", "Hospital CFOs", "Finance leaders at hospitals and health systems."],
    ["/lists/medical-device-manufacturers-email-list", "Medical device makers", "Leaders at device manufacturers."],
  ],
});

// ---------------------------------------------------------------------------
// Healthcare executives email list (recruiters template, healthcare copy rules)
// ---------------------------------------------------------------------------
rolePages.push({
  key: "healthcare-executives",
  slug: "healthcare-executives-email-list",
  meta: {
    title: "Healthcare Executives Email List: 10,000 for $199",
    description:
      "Healthcare executives email list built to your brief: CEOs, CFOs, CNOs, CMOs and CIOs at hospitals and health systems, with verified business emails.",
    label: "Healthcare executives email list",
    serviceName: "Healthcare executives email list",
    audience: "Software, consulting, staffing and services companies selling to hospital and health system leadership",
  },
  hero: {
    title: "Healthcare executives email list",
    accent: "the hospital and health system C suite",
    intro:
      "A healthcare executives email list from Clean Rows gives you the CEOs, CFOs, chief nursing officers, chief medical officers and CIOs at the hospitals, health systems and care groups you choose. It also works as a hospital executives email list when you limit the brief to hospitals. Each row has a verified business email and employer details, plus LinkedIn URLs where found, delivered as a CSV or Google Sheet.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "healthcare_executives_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["CE", "Health System CEO"],
      ["CN", "Chief Nursing Officer"],
      ["CI", "Chief Information Officer"],
    ],
    chips: ["Business emails only", "C suite roles"],
  },
  sample: { heading: "Sample rows from a healthcare executives email list", intro: "Real rows with emails and phone numbers masked. Every healthcare executives email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every healthcare executive contact list",
    intro: fieldsIntro,
    titleExample: "Chief Operating Officer",
    titleNote: "Every row, checked against your executive title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which C suite titles a healthcare executives email list can cover",
    intro:
      "Healthcare leadership teams look like other C suites with a few roles of their own. A chief nursing officer leads nursing, a chief medical officer leads the medical staff and many systems now have a chief quality or chief experience officer. The titles come from you and we match them to your brief before research begins.",
    rows: [
      ["CEO, President", "Leads the hospital or system", "You sell partnerships or large programs"],
      ["CFO", "Owns finance and revenue", "You sell financial, revenue cycle or cost programs"],
      ["COO", "Runs operations", "You sell operational services or tools"],
      ["Chief Nursing Officer", "Leads nursing", "You sell staffing, education or nursing tools"],
      ["Chief Medical Officer", "Leads the medical staff", "You sell clinical programs or quality tools"],
      ["CIO, Chief Digital Officer", "Owns technology", "You sell software or infrastructure"],
    ],
    closing:
      "Tell us which executive roles count. Each row is labeled by role, so you can send one message to CFOs and another to chief nursing officers from the same file.",
  },
  count: {
    heading: "How many healthcare executive contacts can you get?",
    p1: "We do not sell a fixed file of healthcare executives, so there is no standard size. The roles and organization types you choose change the count most. Health systems name more executives publicly than small independent hospitals.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "EXECUTIVE LISTS",
    heading: "A hospital executives email list for software, consulting and staffing teams",
    paragraphs: [
      "Software vendors reach CIOs and the executive who owns the workflow. Consulting firms reach CEOs and COOs. Staffing firms reach chief nursing officers.",
      "Revenue cycle and financial services firms reach CFOs. Quality and clinical programs reach chief medical officers. Only business contact data from public B2B sources goes in the healthcare executives email list and removal requests are honored.",
      "Need the CEO only? See the [hospital CEO email list](/lists/hospital-ceo-email-list). Need one role? See the [chief medical officer email list](/lists/chief-medical-officer-email-list) or the [hospital CFO email list](/lists/hospital-cfo-email-list).",
    ],
  },
  filters: {
    heading: "Executive filters you set",
    rows: [
      ["Role", "CEO, CFO, COO, chief nursing officer, chief medical officer, CIO or others you name"],
      ["Organization type", "Hospitals, health systems, physician groups or post acute providers"],
      ["Ownership", "Health systems, independent hospitals or both"],
      ["Organization size", "Small providers or large systems, set by employee band"],
      ["Location", "The areas the organizations serve"],
      ["Exclusions", "Current customers, open deals or systems to leave out"],
    ],
  },
  built: {
    heading: "How each healthcare executive list is built",
    steps: builtSteps(["Brief", "You send the executive roles, organization types, sizes and locations you want, plus any systems to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Healthcare executives email list pricing",
    lead: "The 10,000 contact package works out to $19.90 per 1,000 contacts. You make one payment and never buy seats, credits or a plan.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the healthcare executives email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a healthcare executive list",
  },
  prebuilt: {
    heading: "Prebuilt healthcare executive database or a list built to your brief",
    intro: "Healthcare executive contacts are sold as prebuilt databases and as lists researched for one order. Here is how the two differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can be enough when you want every healthcare executive in a broad category. When your offer only suits chief nursing officers at health systems, a list built to your brief keeps every row relevant. Thinking about a data platform instead? See [B2B data subscription or pay per list](/compare/b2b-data-subscriptions).",
  },
  useCases: {
    heading: "Who uses a healthcare executives email list",
    rows: [
      ["Software vendors", "Reach CIOs and workflow owners. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Consulting firms", "Reach CEOs and COOs."],
      ["Staffing firms", "Reach chief nursing officers. See [recruitment lead lists](/for/recruitment)."],
      ["Revenue cycle firms", "Reach CFOs."],
    ],
    tipsHeading: "How to get replies from healthcare executives",
    tips: [
      "Name their organization type in the first line.",
      "Lead with one board level result: cost, staffing or quality.",
      "Keep it short.",
      "Make one clear ask.",
      "Try one follow up, then test further steps on your own healthcare executives contacts.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a healthcare executives email list?", "A healthcare executives email list is a file of hospital and health system leaders with names, titles, verified business emails and employer details. Software, consulting and staffing companies use it for outreach. Clean Rows builds each healthcare executives email list fresh to the roles and organization types you choose."],
    ["Can I limit the list to hospital executives?", "Yes. Set the organization type to hospitals and we leave physician groups and post acute providers out. You can also pick health systems only."],
    ["Can I mix roles in one order?", "Yes. One order can hold CEOs, CFOs and chief nursing officers. Each row is labeled by role so you can split the file."],
    ["Do you include patient data?", "No. The healthcare executives email list holds business contact data for staff and leaders, gathered from public B2B sources. It never holds patient data and we honor every removal request."],
    ["How much does a healthcare executives email list cost?", "10,000 contacts on your healthcare executives email list cost $199, paid once. Larger orders are $799 for 50,000 contacts, with a custom quote from 100,000. You never pay for seats or a subscription."],
  ],
  closing: {
    heading: "Get a healthcare executives email list sample built to your brief",
    body: "Send the executive roles, organization types and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.",
    crossLink: "Need the top role only? Try the [hospital CEO email list](/lists/hospital-ceo-email-list) instead. Selling to finance? See the [hospital CFO email list](/lists/hospital-cfo-email-list).",
  },
  preview: {
    heading: "How a healthcare executive list row is laid out",
    fileName: "healthcare_executives_email_list.csv",
    rows: [
      ["SJ", "S•••• J•••••", "Health System CEO · Regional health system", "s•••••@••••••.com"],
      ["BE", "B•••• E•••••", "Chief Nursing Officer · Teaching hospital", "b•••••@••••••.com"],
      ["KB", "K•••• B•••••", "CFO · Community hospital", "k•••••@••••••.com"],
      ["HL", "H•••• L•••••", "Chief Medical Officer · Health system", "h•••••@••••••.com"],
      ["VW", "V•••• W•••••", "CIO · Children's hospital", "v•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterTitles",
      id: "role-hcx-offer",
      kicker: "BY OFFER",
      heading: "Which executives to ask for by what you sell",
      intro: "Pick the executive who owns the budget for your offer. Use this as a starting title map.",
      columns: ["What you sell", "Executives to start with"],
      rows: [
        ["Clinical software", "CIO and Chief Medical Officer"],
        ["Nurse staffing", "Chief Nursing Officer"],
        ["Revenue cycle services", "CFO"],
        ["Operations consulting", "CEO and COO"],
      ],
    },
    {
      at: "afterExtra",
      id: "role-hcx-org",
      kicker: "BY ORGANIZATION",
      heading: "Healthcare executives email lists by organization type",
      intro: "We check each organization's own website for its type before adding executives.",
      subheading: "Organization types you can brief",
      columns: ["Organization type", "Who leads it", "What to say in your brief"],
      rows: [
        ["Health systems", "System executives plus hospital presidents", "System or hospital level"],
        ["Independent hospitals", "CEO or administrator", "Size band"],
        ["Physician groups", "CEO and medical leaders", "Group size"],
        ["Post acute providers", "Executive directors", "Which care types count"],
      ],
      close: ["Executives at large systems often hold system and hospital titles at once. Tell us which level you want."],
    },
  ],
  useCasesTable: {
    intro: "Software vendors, consultants, staffing firms and revenue cycle firms can brief the same kind of list with different roles and filters.",
    columns: ["Buyer type", "What you offer executives", "Roles to put in your brief", "Filters that matter"],
    rows: [
      ["Software vendors", "Clinical and business software", "CIO and CMO", "System size"],
      ["Consulting firms", "Strategy and operations", "CEO and COO", "Organization type"],
      ["Staffing firms", "Nurse and allied staffing", "Chief Nursing Officer", "Location"],
      ["Revenue cycle firms", "Billing and collections", "CFO", "Hospital size"],
    ],
    notes: ["All emails are work addresses from public B2B sources. The healthcare executives email list holds no personal emails and no patient data.", "See [lead lists for SaaS sales teams](/for/saas) or the [hospitals email list](/lists/hospitals-email-list)."],
  },
  serviceSchema: serviceSchema(
    "Healthcare executives email list",
    "Healthcare executives email lists built fresh to the buyer's brief by role, organization type, size and location from public B2B sources. Business emails only. Emails checked with two verification tools and every healthcare executives email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/healthcare-executives-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/hospital-ceo-email-list", "Hospital CEOs", "Hospital CEOs, presidents and administrators."],
    ["/lists/chief-medical-officer-email-list", "Chief medical officers", "CMOs and medical directors at providers."],
    ["/lists/hospital-cfo-email-list", "Hospital CFOs", "Finance leaders at hospitals and health systems."],
  ],
});

// ---------------------------------------------------------------------------
// Chief medical officer email list (recruiters template, healthcare copy rules)
// ---------------------------------------------------------------------------
rolePages.push({
  key: "chief-medical-officer",
  slug: "chief-medical-officer-email-list",
  meta: {
    title: "Chief Medical Officer Email List: 10,000 for $199",
    description:
      "Chief medical officer email list built to your brief: CMOs, VPs of medical affairs and medical directors at providers and health companies. Paid once.",
    label: "Chief medical officer email list",
    serviceName: "Chief medical officer email list",
    audience: "Clinical software, quality, staffing and life sciences companies selling to medical leadership",
  },
  hero: {
    title: "Chief medical officer email list",
    accent: "medical leaders at providers and health companies",
    intro:
      "A chief medical officer email list from Clean Rows gives you chief medical officers, VPs of medical affairs and medical directors at the hospitals, health systems, physician groups and health companies you choose. Each row has a verified business email and employer details, plus LinkedIn URLs where found. We build it to the roles, organization types and locations you set and deliver it as a CSV or Google Sheet.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "chief_medical_officer_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["CM", "Chief Medical Officer"],
      ["VM", "VP of Medical Affairs"],
      ["MD", "Medical Director"],
    ],
    chips: ["Business emails only", "Provider and industry"],
  },
  sample: { heading: "Sample rows from a chief medical officer email list", intro: "Real rows with emails and phone numbers masked. Every chief medical officer email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every chief medical officer contact list",
    intro: fieldsIntro,
    titleExample: "Chief Medical Information Officer",
    titleNote: "Every row, checked against your medical leadership title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which medical leadership titles a chief medical officer email list can cover",
    intro:
      "A chief medical officer is a physician executive. At a hospital the CMO leads the medical staff and clinical quality. At a pharma, device or digital health company the CMO leads medical strategy and safety. The two jobs buy different things, so the organization type is the first choice in the brief. Name the titles you want and we match them to your brief before research starts.",
    rows: [
      ["Chief Medical Officer", "Leads medical staff or medical strategy", "You sell clinical quality or medical programs"],
      ["VP of Medical Affairs", "Leads medical affairs at a provider or company", "You sell to the medical affairs function"],
      ["Chief Medical Information Officer", "Links clinicians and technology", "You sell clinical software"],
      ["Chief Quality Officer, VP of Quality", "Leads quality and patient safety", "You sell quality or safety tools"],
      ["Medical Director", "Leads clinical care at a site or program", "You sell to a single site or service line"],
      ["Chief Clinical Officer", "Leads clinical operations", "You sell clinical operations programs"],
    ],
    closing:
      "Tell us which medical leadership roles count and whether you want providers, health companies or both. Each row is labeled by role and organization type.",
  },
  count: {
    heading: "How many chief medical officer contacts can you get?",
    p1: "We do not sell a fixed file of chief medical officers, so there is no standard size. Organization type changes the count most. Every hospital system has medical leaders, while many small health companies do not name a CMO publicly.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "MEDICAL LEADERSHIP LISTS",
    heading: "A CMO contact list for clinical software, quality and life sciences teams",
    paragraphs: [
      "Clinical software vendors reach chief medical information officers and CMOs who sponsor new tools. Quality and patient safety vendors reach chief quality officers.",
      "Life sciences service firms reach CMOs and medical affairs leaders at pharma and device companies. Physician staffing firms reach medical directors. The chief medical officer email list holds business contact data from public B2B sources only and we honor removal requests.",
      "Selling to the rest of the C suite? See the [healthcare executives email list](/lists/healthcare-executives-email-list). Selling to marketing chiefs instead? The [CMO email list](/lists/cmo-email-list) covers chief marketing officers.",
    ],
  },
  filters: {
    heading: "Medical leadership filters you set",
    rows: [
      ["Organization type", "Hospitals, health systems, physician groups, pharma, device or digital health companies"],
      ["Role", "CMOs, VPs of medical affairs, CMIOs, quality leaders or medical directors"],
      ["Specialty", "Medical directors of one service line, where they list it"],
      ["Organization size", "Small providers or large systems and companies, set by employee band"],
      ["Location", "The areas the organizations serve"],
      ["Exclusions", "Current customers, open deals or organizations to leave out"],
    ],
  },
  built: {
    heading: "How each chief medical officer list is built",
    steps: builtSteps(["Brief", "You send the roles, organization types, sizes and locations you want, plus any organizations to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Chief medical officer email list pricing",
    lead: "Per 1,000 contacts, the 10,000 row chief medical officer email list costs $19.90. Nothing renews and there are no seats or credits.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the chief medical officer email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a chief medical officer list",
  },
  prebuilt: {
    heading: "Prebuilt chief medical officer database or a list built to your brief",
    intro: "Chief medical officer contacts are sold as prebuilt databases and as lists researched for one order. Here is how the two differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can work when you want every medical leader in a broad category. When your offer only fits CMIOs at health systems, a list built to your brief keeps the file on target. Comparing data platforms? Compare the two in [B2B data subscription or pay per list](/compare/b2b-data-subscriptions).",
  },
  useCases: {
    heading: "Who uses a chief medical officer email list",
    rows: [
      ["Clinical software vendors", "Reach CMIOs and CMOs. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Quality and safety vendors", "Reach chief quality officers."],
      ["Life sciences service firms", "Reach CMOs at pharma and device companies."],
      ["Physician staffing firms", "Reach medical directors."],
    ],
    tipsHeading: "How to get replies from chief medical officers",
    tips: [
      "Name their organization type in the first line.",
      "Lead with a clinical result such as quality, safety or physician time.",
      "Keep it short.",
      "Make one clear ask.",
      "One follow up is a safe start; test more with your chief medical officer audience.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a chief medical officer email list?", "A chief medical officer email list is a file of physician executives and medical leaders with names, titles, verified business emails and employer details. Clinical software, quality and life sciences firms use it for outreach. Clean Rows builds each chief medical officer email list fresh to the roles and organization types you choose."],
    ["Is this the same audience as a CMO email list for marketing?", "No. CMO can mean chief medical officer or chief marketing officer. This page covers chief medical officers. For marketing chiefs, see the CMO email list for marketing leaders."],
    ["Can I reach CMOs at pharma and device companies?", "Yes. Set the organization type to pharma or device companies and we leave providers out. You can add company size and location."],
    ["Do you include patient data?", "No. The chief medical officer email list holds business contact data for staff and leaders, gathered from public B2B sources. It never holds patient data and we honor every removal request."],
    ["How much does a chief medical officer email list cost?", "A chief medical officer email list of 10,000 contacts costs $199, paid once. For bigger campaigns, 50,000 contacts are $799 and 100,000 or more are quoted for your brief. No seat or subscription fees apply."],
  ],
  closing: {
    heading: "Get a chief medical officer email list sample built to your brief",
    body: "Send the roles, organization types and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.",
    crossLink: "Selling to the whole leadership team? Try the [healthcare executives email list](/lists/healthcare-executives-email-list) instead. Selling to doctors? See the [physicians email list](/lists/physicians-email-list).",
  },
  preview: {
    heading: "How a chief medical officer list row is laid out",
    fileName: "chief_medical_officer_email_list.csv",
    rows: [
      ["PP", "P•••• P•••••", "Chief Medical Officer · Health system", "p•••••@••••••.com"],
      ["WL", "W•••• L•••••", "VP of Medical Affairs · Teaching hospital", "w•••••@••••••.com"],
      ["LC", "L•••• C•••••", "Chief Medical Information Officer · Health system", "l•••••@••••••.com"],
      ["LP", "L•••• P•••••", "Medical Director · Physician group", "l•••••@••••••.com"],
      ["AP", "A•••• P•••••", "Chief Medical Officer · Device company", "a•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterTitles",
      id: "role-cmo-org",
      kicker: "BY ORGANIZATION",
      heading: "Which medical leaders to ask for by organization type",
      intro: "The CMO role differs between providers and companies. Start from this map and adjust it.",
      columns: ["Organization type", "Roles to start with"],
      rows: [
        ["Hospitals and health systems", "Chief Medical Officers and CMIOs"],
        ["Physician groups", "Chief Medical Officers and Medical Directors"],
        ["Pharma and device companies", "Chief Medical Officers and VPs of Medical Affairs"],
        ["Digital health companies", "Chief Medical Officers and Chief Clinical Officers"],
      ],
    },
    {
      at: "afterExtra",
      id: "role-cmo-roles",
      kicker: "BY ROLE",
      heading: "Chief medical officer email lists by role",
      intro: "We match each leader by the title they list and check their employer's own website.",
      subheading: "Medical leadership roles you can brief",
      columns: ["Role", "What they own", "What to say in your brief"],
      rows: [
        ["Chief medical officers", "Medical staff or medical strategy", "Provider or company"],
        ["VPs of medical affairs", "Medical affairs", "Whether directors count"],
        ["CMIOs", "Clinical technology", "System size"],
        ["Quality leaders", "Quality and safety", "Hospital or system level"],
        ["Medical directors", "One site or program", "Which service lines count"],
      ],
      close: ["Some leaders hold two of these titles, so tell us how to label them. You can add organization type, location and size to any role."],
    },
  ],
  useCasesTable: {
    intro: "Software vendors, quality vendors, life sciences firms and staffing firms can brief the same kind of list with different roles and filters.",
    columns: ["Buyer type", "What you offer medical leaders", "Roles to put in your brief", "Filters that matter"],
    rows: [
      ["Clinical software vendors", "Clinical decision and workflow tools", "CMIOs and CMOs", "System size"],
      ["Quality vendors", "Quality and safety programs", "Chief Quality Officers", "Hospital type"],
      ["Life sciences firms", "Medical affairs services", "CMOs and VPs of Medical Affairs", "Company type"],
      ["Staffing firms", "Physician staffing", "Medical Directors", "Location"],
    ],
    notes: ["Contacts come with business emails taken from public B2B sources. The chief medical officer email list holds no personal emails and no patient data.", "See [lead lists for SaaS sales teams](/for/saas) or the [healthcare executives email list](/lists/healthcare-executives-email-list)."],
  },
  serviceSchema: serviceSchema(
    "Chief medical officer email list",
    "Chief medical officer email lists built fresh to the buyer's brief by role, organization type, size and location from public B2B sources. Business emails only. Emails checked with two verification tools and every chief medical officer email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/chief-medical-officer-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/healthcare-executives-email-list", "Healthcare executives", "Hospital and health system executives."],
    ["/lists/hospital-ceo-email-list", "Hospital CEOs", "Hospital CEOs, presidents and administrators."],
    ["/lists/physicians-email-list", "Physicians", "Doctors, practice owners and medical directors."],
  ],
});

// ---------------------------------------------------------------------------
// Dermatologist email list (recruiters template, healthcare copy rules)
// ---------------------------------------------------------------------------
rolePages.push({
  key: "dermatologists",
  slug: "dermatologists-email-list",
  meta: {
    title: "Dermatologist Email List: 10,000 for $199 | Clean Rows",
    description:
      "Dermatologist email list built to your brief: medical, surgical and cosmetic dermatologists plus practice owners, with verified business emails.",
    label: "Dermatologist email list",
    serviceName: "Dermatologist email list",
    audience: "Skincare, aesthetics, device, pharma and practice services companies selling to dermatology practices",
  },
  hero: {
    title: "Dermatologist email list",
    accent: "medical, surgical and cosmetic dermatology",
    intro:
      "A dermatologist email list from Clean Rows gives you medical dermatologists, Mohs surgeons, cosmetic dermatologists and dermatology practice owners at the private practices, groups and hospital clinics you choose. Each row has a verified business email and practice details, plus LinkedIn URLs where found. We build it to the focus areas, roles and locations you set and deliver it as a CSV or Google Sheet.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "dermatologists_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["DE", "Dermatologist"],
      ["MS", "Mohs Surgeon"],
      ["PO", "Dermatology Practice Owner"],
    ],
    chips: ["Business emails only", "Medical or cosmetic"],
  },
  sample: { heading: "Sample rows from a dermatologist email list", intro: "Real rows with emails and phone numbers masked. Every dermatologist email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every dermatologist contact list",
    intro: fieldsIntro,
    titleExample: "Mohs Surgeon",
    titleNote: "Every row, checked against your dermatology title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which dermatology titles a dermatologist email list can cover",
    intro:
      "Dermatology splits into medical care for skin disease, skin cancer surgery and cosmetic work. Many practices do all three, while some focus on aesthetics only. Practice owners and administrators often choose equipment, software and suppliers. You choose the titles and we match them to your brief before research starts.",
    rows: [
      ["Dermatologist, Medical Dermatologist", "Treats skin, hair and nail conditions", "You sell treatments, diagnostics or skincare"],
      ["Mohs Surgeon, Dermatologic Surgeon", "Removes skin cancers in surgery", "You sell surgical tools or lab services"],
      ["Cosmetic Dermatologist", "Performs aesthetic treatments", "You sell lasers, injectables or aesthetic devices"],
      ["Pediatric Dermatologist", "Treats children's skin conditions", "Your offer suits pediatric care"],
      ["Practice Owner, Managing Partner", "Owns or runs a dermatology practice", "You sell software, marketing or financing"],
      ["Practice Administrator", "Runs operations at a practice or group", "You sell scheduling, billing or supplies"],
    ],
    closing:
      "Tell us whether you want medical, surgical or cosmetic focus and whether owners count as their own group. Each row is labeled by role.",
  },
  count: {
    heading: "How many dermatologist contacts can you get?",
    p1: "We do not sell a fixed file of dermatologists, so there is no standard size. Focus area changes the count most. Mohs surgeons and pediatric dermatologists are small groups, while general dermatologists make up most of the field.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "DERMATOLOGY LISTS",
    heading: "A dermatology email list for aesthetics, device and practice services teams",
    paragraphs: [
      "Laser and aesthetic device makers reach cosmetic dermatologists and the owners who approve equipment. Skincare and pharma teams reach medical dermatologists.",
      "Practice software, marketing agencies and patient financing firms reach owners and administrators. Only business contact data from public B2B sources goes in the dermatologist email list and removal requests are honored.",
      "Selling to cosmetic surgeons as well? See the [plastic surgeons email list](/lists/plastic-surgeons-email-list). Compare sizes in the [packages section](#packages) or on our [pricing page](/pricing).",
    ],
  },
  filters: {
    heading: "Dermatology filters you set",
    rows: [
      ["Focus", "Medical, surgical, cosmetic or pediatric dermatology"],
      ["Practice type", "Solo practices, dermatology groups or hospital clinics"],
      ["Role", "Dermatologists, Mohs surgeons, practice owners or administrators"],
      ["Organization size", "Single offices or multi site groups, set by employee band"],
      ["Location", "The areas the practices serve"],
      ["Exclusions", "Current customers, open deals or groups to leave out"],
    ],
  },
  built: {
    heading: "How each dermatologist list is built",
    steps: builtSteps(["Brief", "You send the focus areas, practice types, roles and locations you want, plus any practices to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Dermatologist email list pricing",
    lead: "The 10,000 contact package works out to $19.90 per 1,000 contacts. You make one payment and never buy seats, credits or a plan.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the dermatologist email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a dermatologist list",
  },
  prebuilt: {
    heading: "Prebuilt dermatologist database or a list built to your brief",
    intro: "Dermatologist contacts are sold as prebuilt databases and as lists researched for one order. Here is how the two differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can be enough when you want every dermatologist in a broad area. When your device only fits cosmetic practices, a list built to your brief keeps every row relevant. Comparing data platforms? See [B2B data subscription or pay per list](/compare/b2b-data-subscriptions).",
  },
  useCases: {
    heading: "Who uses a dermatologist email list",
    rows: [
      ["Aesthetic device makers", "Reach cosmetic dermatologists and owners."],
      ["Skincare and pharma teams", "Reach medical dermatologists."],
      ["Practice software firms", "Reach administrators. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Marketing agencies", "Reach practice owners. See [lead lists for agencies](/for/agencies)."],
    ],
    tipsHeading: "How to get replies from dermatologists",
    tips: [
      "Name their focus in the first line: medical or cosmetic.",
      "Lead with patient bookings, chair time or one procedure you support.",
      "Keep it short.",
      "Make one clear ask.",
      "Try one follow up, then test further steps on your own dermatologist contacts.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a dermatologist email list?", "A dermatologist email list is a file of dermatologists and dermatology practice leaders with names, titles, verified business emails and practice details. Aesthetic, pharma and practice services companies use it for outreach. Clean Rows builds each dermatologist email list fresh to the focus areas and roles you choose."],
    ["Can I target cosmetic dermatology practices only?", "Yes, where the practice lists cosmetic services on its own website. Set cosmetic as the focus and we leave medical only practices out."],
    ["Do you include med spa owners?", "Only if you ask. Med spas are a different business from dermatology practices, so we add them as a separate rule and label them in the file."],
    ["Do you verify medical licenses?", "No. We match each dermatologist by the title and employer they list in public sources. We make no license or credential checks and remove anyone who asks."],
    ["How much does a dermatologist email list cost?", "10,000 contacts on your dermatologist email list cost $199, paid once. Larger orders are $799 for 50,000 contacts, with a custom quote from 100,000. You never pay for seats or a subscription."],
  ],
  closing: {
    heading: "Get a dermatologist email list sample built to your brief",
    body: "Send the focus areas, roles and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.",
    crossLink: "Selling to cosmetic surgeons? Try the [plastic surgeons email list](/lists/plastic-surgeons-email-list) instead. Selling to doctors across specialties? See the [physicians email list](/lists/physicians-email-list).",
  },
  preview: {
    heading: "How a dermatologist list row is laid out",
    fileName: "dermatologists_email_list.csv",
    rows: [
      ["GG", "G•••• G•••••", "Dermatologist · Group practice", "g•••••@••••••.com"],
      ["VM", "V•••• M•••••", "Mohs Surgeon · Private practice", "v•••••@••••••.com"],
      ["ER", "E•••• R•••••", "Cosmetic Dermatologist · Aesthetic practice", "e•••••@••••••.com"],
      ["CP", "C•••• P•••••", "Pediatric Dermatologist · Children's hospital", "c•••••@••••••.com"],
      ["NT", "N•••• T•••••", "Practice Administrator · Dermatology group", "n•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterTitles",
      id: "role-derm-type",
      kicker: "BY PRACTICE TYPE",
      heading: "Which dermatology roles to ask for by practice type",
      intro: "The buyer changes with the practice type. Treat it as a first draft of your title rules and change it to suit what you sell.",
      columns: ["Practice type", "Roles to start with"],
      rows: [
        ["Solo practices", "Practice Owners who see patients"],
        ["Dermatology groups", "Managing Partners and Practice Administrators"],
        ["Cosmetic practices", "Cosmetic Dermatologists and Owners"],
        ["Hospital clinics", "Department chairs and Dermatologists"],
      ],
    },
    {
      at: "afterExtra",
      id: "role-derm-focus",
      kicker: "BY FOCUS",
      heading: "Dermatologist email lists by focus",
      intro: "We match each dermatologist by the focus in their title or on their practice website.",
      subheading: "Dermatology focus areas you can brief",
      columns: ["Focus", "What they do", "What to say in your brief"],
      rows: [
        ["Medical dermatology", "Treats skin disease", "Practice size and location"],
        ["Mohs surgery", "Skin cancer surgery", "Whether all surgeons count"],
        ["Cosmetic dermatology", "Aesthetic treatments", "Whether med spas count"],
        ["Pediatric dermatology", "Children's skin care", "Hospital or practice setting"],
      ],
      close: ["Many dermatologists cover more than one focus, so tell us how to treat them. You can add practice type, location and size to any focus."],
    },
  ],
  useCasesTable: {
    intro: "Device makers, skincare firms, software vendors and agencies can brief the same kind of list with different roles and filters.",
    columns: ["Buyer type", "What you offer dermatologists", "Roles to put in your brief", "Filters that matter"],
    rows: [
      ["Aesthetic device makers", "Lasers and energy devices", "Cosmetic Dermatologists", "Practice type"],
      ["Skincare and pharma", "Treatments and products", "Medical Dermatologists", "Location"],
      ["Practice software firms", "Scheduling and records", "Practice Administrators", "Group size"],
      ["Marketing agencies", "Patient acquisition", "Practice Owners", "Location"],
    ],
    notes: ["All emails are work addresses from public B2B sources. The dermatologist email list holds no personal emails and no patient data.", "See [lead lists for agencies](/for/agencies) or the [healthcare email list](/lists/healthcare-email-list)."],
  },
  serviceSchema: serviceSchema(
    "Dermatologist email list",
    "Dermatologist email lists built fresh to the buyer's brief by focus, practice type, role and location from public B2B sources. Business emails only. Emails checked with two verification tools and every dermatologist email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/dermatologists-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/plastic-surgeons-email-list", "Plastic surgeons", "Plastic and cosmetic surgeons and practice owners."],
    ["/lists/physicians-email-list", "Physicians", "Doctors, practice owners and medical directors."],
    ["/lists/pediatricians-email-list", "Pediatricians", "Pediatricians and children's practice owners."],
  ],
});

// ---------------------------------------------------------------------------
// Neurologist email list (recruiters template, healthcare copy rules)
// ---------------------------------------------------------------------------
rolePages.push({
  key: "neurologists",
  slug: "neurologists-email-list",
  meta: {
    title: "Neurologist Email List: 10,000 for $199 | Clean Rows",
    description:
      "Neurologist email list built to your brief: general and subspecialty neurologists plus neurology practice leaders, with verified business emails.",
    label: "Neurologist email list",
    serviceName: "Neurologist email list",
    audience: "Pharma, device, diagnostics and software companies selling to neurology practices and departments",
  },
  hero: {
    title: "Neurologist email list",
    accent: "general and subspecialty neurology",
    intro:
      "A neurologist email list from Clean Rows gives you general neurologists, subspecialists such as epilepsy and stroke neurologists and neurology practice leaders at the practices, hospitals and neuroscience centers you choose. Each neurologist row has a verified business email and employer details, plus LinkedIn URLs where found. We build the neurologist email list to the subspecialties, settings and locations you set and deliver it as a CSV or Google Sheet.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "neurologists_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["NE", "Neurologist"],
      ["EP", "Epileptologist"],
      ["ND", "Neuroscience Center Director"],
    ],
    chips: ["Business emails only", "Neurology subspecialties"],
  },
  sample: { heading: "Sample rows from a neurologist email list", intro: "Real rows with emails and phone numbers masked. Every neurologist email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every neurologist contact list",
    intro: fieldsIntro,
    titleExample: "Movement Disorders Neurologist",
    titleNote: "Every row, checked against your neurology title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which neurology titles a neurologist email list can cover",
    intro:
      "Neurologists treat disorders of the brain, spinal cord and nerves. Many list a subspecialty such as epilepsy, stroke, headache, movement disorders or multiple sclerosis, which makes subspecialty the most useful filter for pharma and device teams. Name the titles you want and we match them to your brief before research starts.",
    rows: [
      ["Neurologist, General Neurologist", "Treats a wide range of nervous system disorders", "You sell broad neurology products or services"],
      ["Epileptologist, Epilepsy Specialist", "Treats epilepsy and seizures", "You sell seizure treatments or monitoring"],
      ["Stroke Neurologist, Vascular Neurologist", "Treats stroke", "You sell stroke care tools or programs"],
      ["Movement Disorders Neurologist", "Treats Parkinson's disease and tremor", "You sell movement disorder treatments"],
      ["Headache Specialist", "Treats migraine and headache", "You sell headache treatments"],
      ["Neuroscience Center Director, Neurology Chair", "Leads a neurology program", "You sell to the program as a whole"],
    ],
    closing:
      "Tell us which subspecialties count and whether program leaders belong in the neurologist email list. Each row is labeled by subspecialty where the doctor names one.",
  },
  count: {
    heading: "How many neurologist contacts can you get?",
    p1: "We do not sell a fixed file of neurologists, so there is no standard size. Subspecialty changes the count most. Epileptologists and movement disorders neurologists are much smaller groups than general neurologists.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "NEUROLOGY LISTS",
    heading: "A neurology email list for pharma, device and diagnostics teams",
    paragraphs: [
      "Pharma teams reach the subspecialists who treat the conditions their products address. Monitoring and diagnostics vendors reach epilepsy and sleep programs.",
      "Stroke care software vendors reach vascular neurologists and neuroscience center directors. Practice services firms reach owners of private neurology practices. The neurologist email list is business contact data from public B2B sources and anyone can ask to be removed.",
      "Selling to imaging teams who read brain scans? See the [radiologist email list](/lists/radiologists-email-list). Packages are in the [pricing section](#packages) below and on the [B2B lead list pricing page](/pricing).",
    ],
  },
  filters: {
    heading: "Neurology filters you set",
    rows: [
      ["Subspecialty", "General, epilepsy, stroke, movement disorders, headache, multiple sclerosis or neuromuscular"],
      ["Care setting", "Private practices, hospitals or neuroscience centers"],
      ["Role", "Neurologists, program directors or practice administrators"],
      ["Organization size", "Solo practices or large systems, set by employee band"],
      ["Location", "The areas the practices and centers serve"],
      ["Exclusions", "Current customers, open deals or systems to leave out"],
    ],
  },
  built: {
    heading: "How each neurologist list is built",
    steps: builtSteps(["Brief", "You send the subspecialties, care settings, roles and locations you want, plus any centers to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Neurologist email list pricing",
    lead: "At 10,000 contacts, a neurologist email list works out to $19.90 per 1,000. You pay once, with no seats, no subscription and no credits.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the neurologist email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a neurologist list",
  },
  prebuilt: {
    heading: "Prebuilt neurologist database or a list built to your brief",
    intro: "Neurologist contacts are sold as prebuilt databases and as lists researched for one order. Here is how the two differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can work when you want every neurologist in a wide area. When your product only fits epilepsy programs, a list built to your brief keeps the file on target. Comparing this with a data platform? Read [B2B data subscription or pay per list](/compare/b2b-data-subscriptions) for the comparison.",
  },
  useCases: {
    heading: "Who uses a neurologist email list",
    rows: [
      ["Neurology pharma teams", "Reach subspecialists by condition."],
      ["Monitoring and diagnostics vendors", "Reach epilepsy and sleep programs."],
      ["Stroke care software vendors", "Reach stroke neurologists. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Practice services firms", "Reach owners of private neurology practices."],
    ],
    tipsHeading: "How to get replies from neurologists",
    tips: [
      "Name their subspecialty in the first line.",
      "Lead with diagnosis time, patient monitoring or one condition you help with.",
      "Keep it short.",
      "Make one clear ask.",
      "Start with one follow up and test more on your own audience.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a neurologist email list?", "A neurologist email list is a file of neurologists and neurology program leaders with names, titles, verified business emails and employer details. Pharma, device and diagnostics companies use it for outreach. Clean Rows builds each neurologist email list fresh to the subspecialties and settings you choose."],
    ["Can I filter by neurology subspecialty?", "Yes, where the doctor names it in their title or on their employer's website, such as epilepsy, stroke or movement disorders. You can add setting and location."],
    ["Do you include neurosurgeons?", "Only if you ask. Neurosurgeons are surgeons rather than neurologists, so we add them as a separate title rule and label them in the file."],
    ["Do you verify medical licenses?", "No. We match each neurologist by the title and employer they list in public sources. Licenses and credentials are not checked and every removal request is honored."],
    ["How much does a neurologist email list cost?", "Your neurologist email list at 10,000 contacts is $199, paid once. 50,000 contacts cost $799 and 100,000 or more get a custom quote. There are no seats or subscriptions."],
  ],
  closing: {
    heading: "Get a neurologist email list sample built to your brief",
    body: "Send the subspecialties, care settings and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.",
    crossLink: "Selling to imaging teams? See the [radiologist email list](/lists/radiologists-email-list). Selling to surgeons? See the [surgeons email list](/lists/surgeons-email-list).",
  },
  preview: {
    heading: "How a neurologist list row is laid out",
    fileName: "neurologists_email_list.csv",
    rows: [
      ["GE", "G•••• E•••••", "Neurologist · Private practice", "g•••••@••••••.com"],
      ["DA", "D•••• A•••••", "Epileptologist · Epilepsy center", "d•••••@••••••.com"],
      ["KV", "K•••• V•••••", "Stroke Neurologist · Hospital", "k•••••@••••••.com"],
      ["KT", "K•••• T•••••", "Movement Disorders Neurologist · Academic center", "k•••••@••••••.com"],
      ["MS", "M•••• S•••••", "Neuroscience Center Director · Health system", "m•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterTitles",
      id: "role-neuro-setting",
      kicker: "BY CARE SETTING",
      heading: "Which neurology roles to ask for by care setting",
      intro: "The buyer changes with the setting. Start from this map and adjust it to what you sell.",
      columns: ["Care setting", "Roles to start with"],
      rows: [
        ["Private neurology practices", "Practice Owners and Neurologists"],
        ["Hospitals", "Stroke Neurologists and department chairs"],
        ["Neuroscience centers", "Center Directors and subspecialists"],
      ],
    },
    {
      at: "afterExtra",
      id: "role-neuro-sub",
      kicker: "BY SUBSPECIALTY",
      heading: "Neurologist email lists by subspecialty",
      intro: "We match each neurologist by the subspecialty in their title or on their employer's website.",
      subheading: "Neurology subspecialties you can brief",
      columns: ["Subspecialty", "What they treat", "What to say in your brief"],
      rows: [
        ["Epilepsy", "Seizure disorders", "Whether monitoring units count"],
        ["Stroke", "Stroke and vascular disease", "Hospital settings"],
        ["Movement disorders", "Parkinson's disease and tremor", "Practice or academic setting"],
        ["Headache", "Migraine and headache", "Practice size"],
        ["Multiple sclerosis", "MS and related conditions", "Whether MS centers count"],
      ],
      close: ["Some neurologists list two subspecialties, so tell us how to treat them. You can add setting, location and size to any subspecialty."],
    },
  ],
  useCasesTable: {
    intro: "Pharma teams, diagnostics vendors, software firms and services firms can brief the same kind of list with different roles and filters.",
    columns: ["Buyer type", "What you offer neurologists", "Roles to put in your brief", "Filters that matter"],
    rows: [
      ["Neurology pharma", "Treatments by condition", "Subspecialists", "Subspecialty"],
      ["Diagnostics vendors", "EEG and monitoring", "Epileptologists", "Care setting"],
      ["Stroke software vendors", "Stroke workflow tools", "Stroke Neurologists", "Hospital type"],
      ["Practice services firms", "Billing and staffing", "Practice Owners", "Practice size"],
    ],
    notes: ["Every neurologist contact is reached at a business email from public B2B sources. The neurologist email list holds no personal emails and no patient data.", "See [lead lists for SaaS sales teams](/for/saas) or the [physicians email list](/lists/physicians-email-list)."],
  },
  serviceSchema: serviceSchema(
    "Neurologist email list",
    "Neurologist email lists built fresh to the buyer's brief by subspecialty, care setting, role and location from public B2B sources. Business emails only. Emails checked with two verification tools and every neurologist email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/neurologists-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/radiologists-email-list", "Radiologists", "Diagnostic and interventional radiologists."],
    ["/lists/physicians-email-list", "Physicians", "Doctors, practice owners and medical directors."],
    ["/lists/surgeons-email-list", "Surgeons", "Surgeons by specialty and setting."],
  ],
});

// ---------------------------------------------------------------------------
// Pediatrician email list (recruiters template, healthcare copy rules)
// ---------------------------------------------------------------------------
rolePages.push({
  key: "pediatricians",
  slug: "pediatricians-email-list",
  meta: {
    title: "Pediatrician Email List: 10,000 for $199 | Clean Rows",
    description:
      "Pediatrician email list built to your brief: general pediatricians, pediatric subspecialists and practice owners, with verified business emails.",
    label: "Pediatrician email list",
    serviceName: "Pediatrician email list",
    audience: "Pharma, vaccine, device, software and services companies selling to pediatric practices and children's hospitals",
  },
  hero: {
    title: "Pediatrician email list",
    accent: "general pediatrics and subspecialists",
    intro:
      "A pediatrician email list from Clean Rows gives you general pediatricians, pediatric subspecialists and pediatric practice owners at the practices, children's hospitals and clinics you choose. Teams that need a pediatricians email list for one subspecialty brief it the same way. Each row has a verified business email and practice details, plus LinkedIn URLs where found, delivered as a CSV or Google Sheet.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "pediatricians_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["PE", "Pediatrician"],
      ["PC", "Pediatric Cardiologist"],
      ["PO", "Pediatric Practice Owner"],
    ],
    chips: ["Business emails only", "Pediatric subspecialties"],
  },
  sample: { heading: "Sample rows from a pediatrician email list", intro: "Real rows with emails and phone numbers masked. Every pediatrician email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every pediatrician contact list",
    intro: fieldsIntro,
    titleExample: "Pediatric Hospitalist",
    titleNote: "Every row, checked against your pediatrics title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which pediatric titles a pediatrician email list can cover",
    intro:
      "Pediatricians care for infants, children and teens. Most work in general pediatrics at private or group practices, while subspecialists such as pediatric cardiologists or neonatologists often work at children's hospitals. Practice owners and administrators usually choose software and suppliers. Choose which titles count and we match them to your brief before research.",
    rows: [
      ["Pediatrician, General Pediatrician", "Provides primary care for children", "You sell vaccines, devices or practice tools"],
      ["Neonatologist", "Cares for newborns in intensive care", "You sell neonatal products"],
      ["Pediatric Cardiologist, Pediatric Neurologist", "Treats children in one specialty", "Your offer fits one specialty"],
      ["Pediatric Hospitalist", "Cares for children admitted to hospital", "You sell inpatient tools or programs"],
      ["Pediatric Practice Owner, Managing Partner", "Owns or runs a pediatric practice", "You sell software, marketing or services"],
      ["Practice Administrator", "Runs practice operations", "You sell scheduling, billing or supplies"],
    ],
    closing:
      "Tell us whether you want general pediatrics, subspecialists or both. Each row is labeled by role and setting.",
  },
  count: {
    heading: "How many pediatrician contacts can you get?",
    p1: "We do not sell a fixed file of pediatricians, so there is no standard size. Specialty and setting change the count most. General pediatricians make up most of the field, while neonatologists and other subspecialists are smaller groups.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "PEDIATRIC LISTS",
    heading: "A pediatricians email list for pharma, device and practice services teams",
    paragraphs: [
      "Vaccine and pharma teams reach general pediatricians. Neonatal device makers reach neonatologists and children's hospital leaders.",
      "Practice software, telehealth and billing firms reach owners and administrators of pediatric practices. The pediatrician email list is business contact data from public B2B sources and anyone can ask to be removed.",
      "Selling to family doctors as well? See the [general practitioners email list](/lists/general-practitioners-email-list). Packages are in the [pricing section](#packages) below and on the [B2B lead list pricing page](/pricing).",
    ],
  },
  filters: {
    heading: "Pediatric practice filters you set",
    rows: [
      ["Specialty", "General pediatrics, neonatology or a pediatric subspecialty"],
      ["Care setting", "Private practices, group practices or children's hospitals"],
      ["Role", "Pediatricians, practice owners or administrators"],
      ["Organization size", "Solo practices or large groups, set by employee band"],
      ["Location", "The areas the practices serve"],
      ["Exclusions", "Current customers, open deals or groups to leave out"],
    ],
  },
  built: {
    heading: "How each pediatrician list is built",
    steps: builtSteps(["Brief", "You send the specialties, care settings, roles and locations you want, plus any practices to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Pediatrician email list pricing",
    lead: "At 10,000 contacts, a pediatrician email list works out to $19.90 per 1,000. You pay once, with no seats, no subscription and no credits.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the pediatrician email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a pediatrician list",
  },
  prebuilt: {
    heading: "Prebuilt pediatrician database or a list built to your brief",
    intro: "Pediatrician contacts are sold as prebuilt databases and as lists researched for one order. Here is how the two differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can be enough when you want every pediatrician in a broad area. When your product only fits neonatal units, a list built to your brief keeps every row relevant. Comparing data platforms? Read [B2B data subscription or pay per list](/compare/b2b-data-subscriptions) for the comparison.",
  },
  useCases: {
    heading: "Who uses a pediatrician email list",
    rows: [
      ["Vaccine and pharma teams", "Reach general pediatricians."],
      ["Neonatal device makers", "Reach neonatologists and children's hospitals."],
      ["Practice software firms", "Reach owners and administrators. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Telehealth providers", "Reach pediatric group leaders."],
    ],
    tipsHeading: "How to get replies from pediatricians",
    tips: [
      "Name their practice type in the first line.",
      "Lead with visit time, parent follow up or one workflow you simplify.",
      "Keep it short.",
      "Make one clear ask.",
      "Start with one follow up and test more on your own audience.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a pediatrician email list?", "A pediatrician email list is a file of pediatricians and pediatric practice leaders with names, titles, verified business emails and practice details. Pharma, device and practice services companies use it for outreach. Clean Rows builds each list fresh to the specialties and settings you choose."],
    ["Can I order pediatric subspecialists only?", "Yes. Name the subspecialties, such as pediatric cardiology or neonatology. We leave general pediatricians out."],
    ["Can I target independent pediatric practices?", "Yes. Set the care setting to private and group practices and we leave children's hospitals out. You can name groups to exclude as well."],
    ["Do you verify medical licenses?", "No. We match each pediatrician by the title and employer they list in public sources. Licenses and credentials are not checked and every removal request is honored."],
    ["How much does a pediatrician email list cost?", "Your pediatrician email list at 10,000 contacts is $199, paid once. 50,000 contacts cost $799 and 100,000 or more get a custom quote. There are no seats or subscriptions."],
  ],
  closing: {
    heading: "Get a pediatrician email list sample built to your brief",
    body: "Send the specialties, care settings and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.",
    crossLink: "Selling to family doctors? Try the [general practitioners email list](/lists/general-practitioners-email-list) instead. Selling to children's hearing care? See the [audiologist email list](/lists/audiologists-email-list).",
  },
  preview: {
    heading: "How a pediatrician list row is laid out",
    fileName: "pediatricians_email_list.csv",
    rows: [
      ["VA", "V•••• A•••••", "Pediatrician · Group practice", "v•••••@••••••.com"],
      ["DY", "D•••• Y•••••", "Neonatologist · Children's hospital", "d•••••@••••••.com"],
      ["KH", "K•••• H•••••", "Pediatric Cardiologist · Academic center", "k•••••@••••••.com"],
      ["YN", "Y•••• N•••••", "Pediatric Practice Owner · Private practice", "y•••••@••••••.com"],
      ["MP", "M•••• P•••••", "Practice Administrator · Pediatric group", "m•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterTitles",
      id: "role-peds-setting",
      kicker: "BY CARE SETTING",
      heading: "Which pediatric roles to ask for by care setting",
      intro: "The buyer depends on the setting. Start from these rows and edit them to match your offer.",
      columns: ["Care setting", "Roles to start with"],
      rows: [
        ["Private practices", "Practice Owners and Pediatricians"],
        ["Pediatric groups", "Managing Partners and Practice Administrators"],
        ["Children's hospitals", "Department chairs, Hospitalists and subspecialists"],
      ],
    },
    {
      at: "afterExtra",
      id: "role-peds-spec",
      kicker: "BY SPECIALTY",
      heading: "Pediatrician email lists by specialty",
      intro: "We match each doctor by the specialty in their title or on their employer's website.",
      subheading: "Pediatric specialties you can brief",
      columns: ["Specialty", "What they do", "What to say in your brief"],
      rows: [
        ["General pediatrics", "Primary care for children", "Practice size and location"],
        ["Neonatology", "Newborn intensive care", "Hospital types"],
        ["Pediatric cardiology", "Children's heart care", "Hospital or practice setting"],
        ["Pediatric hospital medicine", "Inpatient care", "Hospital types"],
      ],
      close: ["Tell us how to treat doctors who list two specialties. You can add setting, location and size to any specialty."],
    },
  ],
  useCasesTable: {
    intro: "Pharma teams, device makers, software firms and telehealth providers can brief the same kind of list with different roles and filters.",
    columns: ["Buyer type", "What you offer pediatricians", "Roles to put in your brief", "Filters that matter"],
    rows: [
      ["Vaccine and pharma teams", "Vaccines and treatments", "General Pediatricians", "Location"],
      ["Neonatal device makers", "Newborn care devices", "Neonatologists", "Hospital type"],
      ["Practice software firms", "Records and scheduling", "Practice Administrators", "Group size"],
      ["Telehealth providers", "Virtual visits", "Practice Owners", "Practice size"],
    ],
    notes: ["Every contact is reached at a business email from public B2B sources. The pediatrician email list holds no personal emails and no patient data.", "See [lead lists for SaaS sales teams](/for/saas) or the [physicians email list](/lists/physicians-email-list)."],
  },
  serviceSchema: serviceSchema(
    "Pediatrician email list",
    "Pediatrician email lists built fresh to the buyer's brief by specialty, care setting, role and location from public B2B sources. Business emails only. Emails checked with two verification tools and every pediatrician email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/pediatricians-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/general-practitioners-email-list", "General practitioners", "Family doctors and primary care physicians."],
    ["/lists/physicians-email-list", "Physicians", "Doctors, practice owners and medical directors."],
    ["/lists/dermatologists-email-list", "Dermatologists", "Medical and cosmetic dermatologists."],
  ],
});

// ---------------------------------------------------------------------------
// Radiologist email list (recruiters template, healthcare copy rules)
// ---------------------------------------------------------------------------
rolePages.push({
  key: "radiologists",
  slug: "radiologists-email-list",
  meta: {
    title: "Radiologist Email List: 10,000 for $199 | Clean Rows",
    description:
      "Radiologist email list built to your brief: diagnostic and interventional radiologists plus imaging center leaders, with verified business emails.",
    label: "Radiologist email list",
    serviceName: "Radiologist email list",
    audience: "Imaging equipment, AI software, teleradiology and services companies selling to radiology groups and imaging centers",
  },
  hero: {
    title: "Radiologist email list",
    accent: "diagnostic, interventional and imaging leaders",
    intro:
      "A radiologist email list from Clean Rows gives you diagnostic radiologists, interventional radiologists, radiology group leaders and imaging center directors at the groups, hospitals and imaging centers you choose. Each row has a verified business email and employer details, plus LinkedIn URLs where found. We build it to the subspecialties, settings and locations you set and deliver it as a CSV or Google Sheet.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "radiologists_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["DR", "Diagnostic Radiologist"],
      ["IR", "Interventional Radiologist"],
      ["IC", "Imaging Center Director"],
    ],
    chips: ["Business emails only", "Imaging settings"],
  },
  sample: { heading: "Sample rows from a radiologist email list", intro: "Real rows with emails and phone numbers masked. Every radiologist email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every radiologist contact list",
    intro: fieldsIntro,
    titleExample: "Neuroradiologist",
    titleNote: "Every row, checked against your radiology title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which imaging titles a radiologist email list can cover",
    intro:
      "Radiologists read medical images and many work for radiology groups that serve several hospitals. Interventional radiologists also treat patients with image guided procedures. Equipment and software decisions often sit with a group leader, a chair of radiology or an imaging center director. You pick the titles; we match them to your brief before any research.",
    rows: [
      ["Diagnostic Radiologist", "Reads imaging studies", "You sell reading software or AI tools"],
      ["Interventional Radiologist", "Performs image guided procedures", "You sell devices for procedures"],
      ["Neuroradiologist, Breast Imaging Radiologist", "Reads images in one area", "Your offer fits one subspecialty"],
      ["Chair of Radiology, Radiology Group President", "Leads a department or group", "You sell to the group as a whole"],
      ["Imaging Center Director, Imaging Administrator", "Runs an imaging center or department", "You sell equipment, service or scheduling"],
      ["Teleradiologist", "Reads images remotely", "You sell remote reading tools"],
    ],
    closing:
      "Tell us whether you want reading radiologists, leaders or both. Each row is labeled by role and setting.",
  },
  count: {
    heading: "How many radiologist contacts can you get?",
    p1: "We do not sell a fixed file of radiologists, so there is no standard size. Setting and subspecialty change the count most. Radiology groups list their radiologists openly, while hospital departments may only name the chair.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "RADIOLOGY LISTS",
    heading: "A radiology email list for imaging equipment, AI software and teleradiology teams",
    paragraphs: [
      "Imaging AI and reading software vendors reach diagnostic radiologists and group leaders. Equipment makers and service firms reach imaging center directors and administrators.",
      "Interventional device makers reach interventional radiologists. Teleradiology firms reach groups that need reading capacity. The radiologist email list is business contact data from public B2B sources and anyone can ask to be removed.",
      "Selling to cancer care teams who order scans? See the [oncologist email list](/lists/oncologists-email-list). Selling to heart imaging? See the [cardiologist email list](/lists/cardiologists-email-list).",
    ],
  },
  filters: {
    heading: "Radiology filters you set",
    rows: [
      ["Subspecialty", "Diagnostic, interventional, neuro, breast, musculoskeletal or pediatric radiology"],
      ["Care setting", "Radiology groups, hospital departments, imaging centers or teleradiology firms"],
      ["Role", "Radiologists, group leaders or imaging center directors"],
      ["Organization size", "Small groups or large networks, set by employee band"],
      ["Location", "The areas the groups and centers serve"],
      ["Exclusions", "Current customers, open deals or networks to leave out"],
    ],
  },
  built: {
    heading: "How each radiologist list is built",
    steps: builtSteps(["Brief", "You send the subspecialties, care settings, roles and locations you want, plus any groups to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Radiologist email list pricing",
    lead: "At 10,000 contacts, a radiologist email list works out to $19.90 per 1,000. You pay once, with no seats, no subscription and no credits.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the radiologist email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a radiologist list",
  },
  prebuilt: {
    heading: "Prebuilt radiologist database or a list built to your brief",
    intro: "Radiologist contacts are sold as prebuilt databases and as lists researched for one order. Here is how the two differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can work when you want every radiologist in a wide area. When your product only fits imaging center directors, a list built to your brief keeps the file on target. Comparing this with a data platform? Read [B2B data subscription or pay per list](/compare/b2b-data-subscriptions) for the comparison.",
  },
  useCases: {
    heading: "Who uses a radiologist email list",
    rows: [
      ["Imaging AI and software vendors", "Reach diagnostic radiologists and group leaders. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Equipment makers and service firms", "Reach imaging center directors."],
      ["Interventional device makers", "Reach interventional radiologists."],
      ["Teleradiology firms", "Reach radiology group presidents."],
    ],
    tipsHeading: "How to get replies from radiologists",
    tips: [
      "Name their setting in the first line: group, hospital or imaging center.",
      "Lead with reading time, report turnaround or scanner uptime.",
      "Keep it short.",
      "Make one clear ask.",
      "Start with one follow up and test more on your own audience.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a radiologist email list?", "A radiologist email list is a file of radiologists and imaging leaders with names, titles, verified business emails and employer details. Imaging equipment, software and teleradiology companies use it for outreach. Clean Rows builds each radiologist email list fresh to the subspecialties and settings you choose."],
    ["Can I target interventional radiologists only?", "Yes. Set interventional radiology as the only subspecialty and we leave diagnostic radiologists out. You can add setting and location."],
    ["Do you include radiologic technologists?", "Only if you ask. Technologists run the scanners rather than read the images, so we add them as a separate title rule and label them in the file."],
    ["Do you verify medical licenses?", "No. We match each radiologist by the title and employer they list in public sources. Licenses and credentials are not checked and every removal request is honored."],
    ["How much does a radiologist email list cost?", "Your radiologist email list at 10,000 contacts is $199, paid once. 50,000 contacts cost $799 and 100,000 or more get a custom quote. There are no seats or subscriptions."],
  ],
  closing: {
    heading: "Get a radiologist email list sample built to your brief",
    body: "Send the subspecialties, care settings and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.",
    crossLink: "Selling to neurology practices too? See the [neurologist email list](/lists/neurologists-email-list). Selling to cancer care? See the [oncologist email list](/lists/oncologists-email-list). Selling to hospital buyers? See the [hospital procurement email list](/lists/hospital-procurement-email-list).",
  },
  preview: {
    heading: "How a radiologist list row is laid out",
    fileName: "radiologists_email_list.csv",
    rows: [
      ["NT", "N•••• T•••••", "Diagnostic Radiologist · Radiology group", "n•••••@••••••.com"],
      ["CK", "C•••• K•••••", "Interventional Radiologist · Hospital", "c•••••@••••••.com"],
      ["WJ", "W•••• J•••••", "Neuroradiologist · Academic center", "w•••••@••••••.com"],
      ["KN", "K•••• N•••••", "Imaging Center Director · Outpatient imaging", "k•••••@••••••.com"],
      ["JJ", "J•••• J•••••", "Radiology Group President · Multi site group", "j•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterTitles",
      id: "role-rad-setting",
      kicker: "BY CARE SETTING",
      heading: "Which radiology roles to ask for by care setting",
      intro: "The decision maker changes with the setting. Start from this map and adjust it to what you sell.",
      columns: ["Care setting", "Roles to start with"],
      rows: [
        ["Radiology groups", "Group Presidents and Diagnostic Radiologists"],
        ["Hospital departments", "Chairs of Radiology and Imaging Administrators"],
        ["Imaging centers", "Imaging Center Directors"],
        ["Teleradiology firms", "Medical Directors and Teleradiologists"],
      ],
    },
    {
      at: "afterExtra",
      id: "role-rad-sub",
      kicker: "BY SUBSPECIALTY",
      heading: "Radiologist email lists by subspecialty",
      intro: "We match each radiologist by the subspecialty in their title or on their group's website.",
      subheading: "Radiology subspecialties you can brief",
      columns: ["Subspecialty", "What they read or do", "What to say in your brief"],
      rows: [
        ["Neuroradiology", "Brain and spine imaging", "Group or hospital setting"],
        ["Breast imaging", "Mammography and breast imaging", "Imaging center focus"],
        ["Musculoskeletal", "Bone and joint imaging", "Practice size"],
        ["Interventional", "Image guided procedures", "Hospital types"],
        ["Pediatric radiology", "Children's imaging", "Children's hospitals only or all"],
      ],
      close: ["Many radiologists read across several areas, so tell us how to treat them. You can add setting, location and size to any subspecialty."],
    },
  ],
  useCasesTable: {
    intro: "Software vendors, equipment makers, device makers and teleradiology firms can brief the same kind of list with different roles and filters.",
    columns: ["Buyer type", "What you offer radiologists", "Roles to put in your brief", "Filters that matter"],
    rows: [
      ["Imaging AI vendors", "Reading and triage tools", "Diagnostic Radiologists", "Group size"],
      ["Equipment makers", "Scanners and service", "Imaging Center Directors", "Care setting"],
      ["Interventional device makers", "Procedure devices", "Interventional Radiologists", "Hospital type"],
      ["Teleradiology firms", "Reading capacity", "Group Presidents", "Location"],
    ],
    notes: ["Every contact is reached at a business email from public B2B sources. The radiologist email list holds no personal emails and no patient data.", "See [lead lists for SaaS sales teams](/for/saas) or the [physicians email list](/lists/physicians-email-list)."],
  },
  serviceSchema: serviceSchema(
    "Radiologist email list",
    "Radiologist email lists built fresh to the buyer's brief by subspecialty, care setting, role and location from public B2B sources. Business emails only. Emails checked with two verification tools and every radiologist email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/radiologists-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/oncologists-email-list", "Oncologists", "Medical, radiation and surgical oncologists."],
    ["/lists/cardiologists-email-list", "Cardiologists", "General and subspecialty cardiologists."],
    ["/lists/hospital-procurement-email-list", "Hospital procurement", "Purchasing, supply chain and materials leaders."],
  ],
});

// ---------------------------------------------------------------------------
// Cardiologist email list (recruiters template, healthcare copy rules)
// ---------------------------------------------------------------------------
rolePages.push({
  key: "cardiologists",
  slug: "cardiologists-email-list",
  meta: {
    title: "Cardiologist Email List: 10,000 for $199 | Clean Rows",
    description:
      "Cardiologist email list built to your brief: general, interventional and electrophysiology cardiologists plus heart program leaders. Paid once.",
    label: "Cardiologist email list",
    serviceName: "Cardiologist email list",
    audience: "Cardiac device, pharma, diagnostics and software companies selling to cardiology practices and heart programs",
  },
  hero: {
    title: "Cardiologist email list",
    accent: "general, interventional and electrophysiology",
    intro:
      "A cardiologist email list from Clean Rows gives you general cardiologists, interventional cardiologists, electrophysiologists and heart program leaders at the practices, hospitals and heart centers you choose. Each row has a verified business email and employer details, plus LinkedIn URLs where found. We build it to the subspecialties, settings and locations you set and deliver it as a CSV or Google Sheet.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "cardiologists_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["IC", "Interventional Cardiologist"],
      ["EP", "Electrophysiologist"],
      ["HD", "Heart Center Director"],
    ],
    chips: ["Business emails only", "Cardiology subspecialties"],
  },
  sample: { heading: "Sample rows from a cardiologist email list", intro: "Real rows with emails and phone numbers masked. Every cardiologist email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every cardiologist contact list",
    intro: fieldsIntro,
    titleExample: "Cardiac Electrophysiologist",
    titleNote: "Every row, checked against your cardiology title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which cardiology titles a cardiologist email list can cover",
    intro:
      "Cardiologists treat the heart and blood vessels. General cardiologists see patients in clinic, interventional cardiologists perform catheter procedures and electrophysiologists treat heart rhythm problems. Heart centers often have a program director who decides on equipment and software. The titles come from you and we match them to your brief before research begins.",
    rows: [
      ["Cardiologist, General Cardiologist", "Diagnoses and treats heart disease", "You sell diagnostics, drugs or monitoring"],
      ["Interventional Cardiologist", "Performs catheter procedures", "You sell stents, catheters or lab equipment"],
      ["Cardiac Electrophysiologist", "Treats heart rhythm problems", "You sell rhythm devices or mapping systems"],
      ["Heart Failure Cardiologist", "Treats advanced heart failure", "You sell heart failure therapies or monitoring"],
      ["Heart Center Director, Chief of Cardiology", "Leads a heart program", "You sell to the program as a whole"],
      ["Cardiology Practice Administrator", "Runs a cardiology practice", "You sell billing, scheduling or staffing"],
    ],
    closing:
      "Tell us which subspecialties count and whether program leaders belong in the cardiologist email list. Each row is labeled by subspecialty where the doctor names one.",
  },
  count: {
    heading: "How many cardiologist contacts can you get?",
    p1: "We do not sell a fixed file of cardiologists, so there is no standard size. Subspecialty changes the count most. Electrophysiologists and heart failure specialists are smaller groups than general cardiologists.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "CARDIOLOGY LISTS",
    heading: "A cardiology email list for device, pharma and remote monitoring teams",
    paragraphs: [
      "Cardiac device makers reach interventional cardiologists and electrophysiologists. Remote monitoring and diagnostics vendors reach general cardiologists and heart failure programs.",
      "Pharma teams reach the cardiologists who treat the conditions their products address. Practice services firms reach administrators of private cardiology groups. Only business contact data from public B2B sources goes in the cardiologist email list and removal requests are honored.",
      "Selling to imaging teams who read heart scans? See the [radiologist email list](/lists/radiologists-email-list). Selling to surgeons? See the [surgeons email list](/lists/surgeons-email-list).",
    ],
  },
  filters: {
    heading: "Cardiology filters you set",
    rows: [
      ["Subspecialty", "General, interventional, electrophysiology, heart failure or imaging cardiology"],
      ["Care setting", "Private practices, hospital programs or heart centers"],
      ["Role", "Cardiologists, program directors or practice administrators"],
      ["Organization size", "Small groups or large systems, set by employee band"],
      ["Location", "The areas the practices and centers serve"],
      ["Exclusions", "Current customers, open deals or systems to leave out"],
    ],
  },
  built: {
    heading: "How each cardiologist list is built",
    steps: builtSteps(["Brief", "You send the subspecialties, care settings, roles and locations you want, plus any practices to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Cardiologist email list pricing",
    lead: "The 10,000 contact package works out to $19.90 per 1,000 contacts. You make one payment and never buy seats, credits or a plan.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the cardiologist email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a cardiologist list",
  },
  prebuilt: {
    heading: "Prebuilt cardiologist database or a list built to your brief",
    intro: "Cardiologist contacts are sold as prebuilt databases and as lists researched for one order. Here is how the two differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can be enough when you want every cardiologist in a broad area. When your device only fits electrophysiology labs, a list built to your brief keeps every row relevant. Comparing data platforms? See [B2B data subscription or pay per list](/compare/b2b-data-subscriptions).",
  },
  useCases: {
    heading: "Who uses a cardiologist email list",
    rows: [
      ["Cardiac device makers", "Reach interventional cardiologists and electrophysiologists."],
      ["Remote monitoring vendors", "Reach general cardiologists and heart failure programs."],
      ["Cardiology pharma teams", "Reach cardiologists by condition."],
      ["Practice services firms", "Reach practice administrators. See [lead lists for SaaS sales teams](/for/saas)."],
    ],
    tipsHeading: "How to get replies from cardiologists",
    tips: [
      "Name their subspecialty in the first line.",
      "Lead with procedure time, patient monitoring or one result you improve.",
      "Keep it short.",
      "Make one clear ask.",
      "Try one follow up, then test further steps on your own cardiologist contacts.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a cardiologist email list?", "A cardiologist email list is a file of cardiologists and heart program leaders with names, titles, verified business emails and employer details. Device, pharma and diagnostics companies use it for outreach. Clean Rows builds each cardiologist email list fresh to the subspecialties and settings you choose."],
    ["Can I target electrophysiologists only?", "Yes. Set electrophysiology as the only subspecialty and we leave other cardiologists out. You can add setting and location."],
    ["Do you include cardiac surgeons?", "Only if you ask. Cardiac surgeons are surgeons rather than cardiologists, so we add them as a separate title rule and label them in the file."],
    ["Do you verify medical licenses?", "No. We match each cardiologist by the title and employer they list in public sources. We make no license or credential checks and remove anyone who asks."],
    ["How much does a cardiologist email list cost?", "10,000 contacts on your cardiologist email list cost $199, paid once. Larger orders are $799 for 50,000 contacts, with a custom quote from 100,000. You never pay for seats or a subscription."],
  ],
  closing: {
    heading: "Get a cardiologist email list sample built to your brief",
    body: "Send the subspecialties, care settings and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.",
    crossLink: "Selling to imaging teams? See the [radiologist email list](/lists/radiologists-email-list). Selling to surgeons? See the [surgeons email list](/lists/surgeons-email-list).",
  },
  preview: {
    heading: "How a cardiologist list row is laid out",
    fileName: "cardiologists_email_list.csv",
    rows: [
      ["LV", "L•••• V•••••", "Interventional Cardiologist · Hospital", "l•••••@••••••.com"],
      ["CT", "C•••• T•••••", "Cardiac Electrophysiologist · Heart center", "c•••••@••••••.com"],
      ["CT", "C•••• T•••••", "Cardiologist · Private practice", "c•••••@••••••.com"],
      ["CB", "C•••• B•••••", "Heart Center Director · Health system", "c•••••@••••••.com"],
      ["KT", "K•••• T•••••", "Cardiology Practice Administrator · Cardiology group", "k•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterTitles",
      id: "role-card-setting",
      kicker: "BY CARE SETTING",
      heading: "Which cardiology roles to ask for by care setting",
      intro: "The buyer changes with the setting. Treat it as a first draft of your title rules and change it to suit what you sell.",
      columns: ["Care setting", "Roles to start with"],
      rows: [
        ["Private cardiology groups", "Practice Owners and Practice Administrators"],
        ["Hospital programs", "Chiefs of Cardiology and Interventional Cardiologists"],
        ["Heart centers", "Heart Center Directors and Electrophysiologists"],
      ],
    },
    {
      at: "afterExtra",
      id: "role-card-sub",
      kicker: "BY SUBSPECIALTY",
      heading: "Cardiologist email lists by subspecialty",
      intro: "We match each cardiologist by the subspecialty in their title or on their employer's website.",
      subheading: "Cardiology subspecialties you can brief",
      columns: ["Subspecialty", "What they do", "What to say in your brief"],
      rows: [
        ["General cardiology", "Clinic based heart care", "Practice size and location"],
        ["Interventional", "Catheter procedures", "Hospital types"],
        ["Electrophysiology", "Heart rhythm care", "Whether lab directors count"],
        ["Heart failure", "Advanced heart failure care", "Program types"],
        ["Cardiac imaging", "Echo and cardiac imaging", "Setting"],
      ],
      close: ["Some cardiologists list two subspecialties, so tell us how to treat them. You can add setting, location and size to any subspecialty."],
    },
  ],
  useCasesTable: {
    intro: "Device makers, monitoring vendors, pharma teams and services firms can brief the same kind of list with different roles and filters.",
    columns: ["Buyer type", "What you offer cardiologists", "Roles to put in your brief", "Filters that matter"],
    rows: [
      ["Cardiac device makers", "Stents, rhythm devices and mapping", "Interventional Cardiologists and Electrophysiologists", "Hospital type"],
      ["Remote monitoring vendors", "Monitoring programs", "General Cardiologists", "Practice size"],
      ["Cardiology pharma", "Treatments by condition", "Cardiologists by subspecialty", "Subspecialty"],
      ["Practice services firms", "Billing and staffing", "Practice Administrators", "Group size"],
    ],
    notes: ["All emails are work addresses from public B2B sources. The cardiologist email list holds no personal emails and no patient data.", "See [lead lists for SaaS sales teams](/for/saas) or the [physicians email list](/lists/physicians-email-list)."],
  },
  serviceSchema: serviceSchema(
    "Cardiologist email list",
    "Cardiologist email lists built fresh to the buyer's brief by subspecialty, care setting, role and location from public B2B sources. Business emails only. Emails checked with two verification tools and every cardiologist email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/cardiologists-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/radiologists-email-list", "Radiologists", "Diagnostic and interventional radiologists."],
    ["/lists/surgeons-email-list", "Surgeons", "Surgeons by specialty and setting."],
    ["/lists/physicians-email-list", "Physicians", "Doctors, practice owners and medical directors."],
  ],
});

// ---------------------------------------------------------------------------
// Aviation industry email list (recruiters template)
// ---------------------------------------------------------------------------
rolePages.push({
  key: "aviation",
  slug: "aviation-industry-email-list",
  meta: {
    title: "Aviation Industry Email List: 10,000 for $199 | Clean Rows",
    description:
      "Aviation industry email list built to your brief: leaders at airlines, airports, MRO shops and suppliers, with verified emails and LinkedIn where found.",
    label: "Aviation industry email list",
    serviceName: "Aviation industry email list",
    audience: "Software, parts, services and staffing companies selling to airlines, airports and aviation suppliers",
  },
  hero: {
    title: "Aviation industry email list",
    accent: "airlines, airports and MRO shops",
    intro:
      "An aviation industry email list from Clean Rows gives you the operations, maintenance, procurement and executive leaders at the airlines, airports, maintenance shops and aviation suppliers you choose. You set the company types and roles. We research each contact fresh for your order. Each row has a verified business email and company details, plus LinkedIn URLs where found, delivered as a CSV or Google Sheet.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "aviation_industry_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["DM", "Director of Maintenance"],
      ["AM", "Airport Manager"],
      ["VO", "VP of Flight Operations"],
    ],
    chips: ["Company types", "Role filters"],
  },
  sample: { heading: "Sample rows from an aviation industry email list", intro: "Real rows with emails and phone numbers masked. Every aviation industry email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every aviation contact list",
    intro: fieldsIntro,
    titleExample: "Director of Maintenance",
    titleNote: "Every row, checked against your aviation title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which roles an aviation industry email list can cover",
    intro:
      "Aviation companies split buying across operations, maintenance and procurement. A maintenance director chooses parts and tooling, a flight operations leader owns crew and scheduling. Airport managers run terminals and ground services. The roles come from you and we match the titles to your brief before research begins.",
    rows: [
      ["CEO, President, Accountable Manager", "Runs the airline, operator or supplier", "You sell partnerships or large contracts"],
      ["VP of Flight Operations, Chief Pilot", "Owns crews, schedules and flight standards", "You sell crew, training or scheduling tools"],
      ["Director of Maintenance, MRO Manager", "Runs aircraft maintenance and repair", "You sell parts, tooling or maintenance software"],
      ["Airport Manager, Director of Airport Operations", "Runs terminals, ground handling and facilities", "You sell airport equipment or services"],
      ["Procurement Manager, Purchasing Director", "Buys parts, fuel and services", "You sell products on contract"],
      ["Director of Safety, Quality Manager", "Owns safety and quality programs", "You sell compliance, audit or training tools"],
    ],
    closing:
      "Tell us which roles count. One order can hold maintenance and procurement leaders together, each labeled, so you can send each group its own message.",
  },
  count: {
    heading: "How many aviation contacts can you get?",
    p1: "We do not sell a fixed aviation file, so there is no standard size. The company types and roles you choose change the count most. Adding maintenance shops and parts suppliers to an airline brief widens the file more than adding locations.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "AVIATION SEGMENTS",
    heading: "Aviation contacts for parts, software, training and services sellers",
    paragraphs: [
      "Parts and tooling suppliers reach maintenance directors and purchasing teams. Maintenance software vendors reach MRO managers and quality leads.",
      "Training providers reach chief pilots and flight operations leaders. Ground equipment and services firms reach airport managers. Every contact is a business contact from public B2B sources.",
      "Selling to aircraft parts makers as a supplier? The [manufacturing email list](/lists/manufacturing-email-list) covers plant and procurement leaders across manufacturing.",
    ],
  },
  filters: {
    heading: "Aviation filters you set",
    rows: [
      ["Company type", "Airlines, charter operators, airports, MRO shops, parts suppliers or flight schools"],
      ["Role", "Executives, flight operations, maintenance, procurement or safety"],
      ["Fleet focus", "Commercial, cargo, business aviation or general aviation, where the company states it"],
      ["Company size", "Set by employee band"],
      ["Location", "The areas where the companies are based"],
      ["Exclusions", "Current customers, open deals or companies to leave out"],
    ],
  },
  built: {
    heading: "How each aviation list is built",
    steps: builtSteps(["Brief", "You send the company types, roles, sizes and locations you want, plus any companies to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Aviation industry email list pricing",
    lead: "The 10,000 contact package works out to $19.90 per 1,000 contacts. You make one payment and never buy seats, credits or a plan.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the aviation industry email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order an aviation list",
  },
  prebuilt: {
    heading: "Prebuilt aviation database or a list built to your brief",
    intro: "Aviation contacts are sold as prebuilt databases and as lists researched for one order. Here is how the two differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can be enough when you want every aviation contact in a broad category. When your offer only fits maintenance leaders at charter operators, a list built to your brief keeps every row relevant. Comparing data platforms? See [B2B data subscription or pay per list](/compare/b2b-data-subscriptions).",
  },
  useCases: {
    heading: "Who uses an aviation industry email list",
    rows: [
      ["Parts and tooling suppliers", "Reach maintenance directors and buyers."],
      ["Aviation software vendors", "Reach operations and maintenance leaders. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Training providers", "Reach chief pilots and safety managers."],
      ["Staffing firms", "Reach maintenance and operations leaders who hire technicians. See [recruitment lead lists](/for/recruitment)."],
    ],
    tipsHeading: "How to get replies from aviation leaders",
    tips: [
      "Name their operation type in the first line.",
      "Lead with one result they track, such as aircraft downtime or turnaround time.",
      "Keep it short.",
      "Make one clear ask.",
      "Try one follow up, then test further steps on your own aviation industry contacts.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is an aviation industry email list?", "An aviation industry email list is a file of leaders at airlines, airports, maintenance shops and aviation suppliers with names, titles, verified business emails and company details. Parts, software and services companies use it for outreach. Clean Rows builds each aviation industry email list fresh to the company types and roles you choose."],
    ["Can I target maintenance shops only?", "Yes. Set the company type to MRO shops and the roles to maintenance and quality leaders. We leave airlines and airports out unless you add them."],
    ["Do you include pilots and crew?", "Only when they hold a leadership title, such as chief pilot or director of flight operations. The list is built for B2B outreach to people who buy or approve purchases."],
    ["Can I split the file by airline, airport and supplier?", "Yes. Each row carries a company type label, so you can split the file in a spreadsheet or your CRM. Tell us the labels you want in the brief and we use them throughout."],
    ["Do you include business aviation and charter operators?", "Yes, if you ask. Charter operators, fractional owners and business aviation service companies can be added as their own group. We check each company's own website for what it flies before adding contacts."],
    ["How much does an aviation industry email list cost?", "10,000 contacts on your aviation industry email list cost $199, paid once. Larger orders are $799 for 50,000 contacts, with a custom quote from 100,000. You never pay for seats or a subscription."],
  ],
  closing: {
    heading: "Get an aviation industry email list sample built to your brief",
    body: "Send the company types, roles and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.",
    crossLink: "Selling to travel companies as well? Try the [travel and tourism email list](/lists/travel-and-tourism-email-list).",
  },
  preview: {
    heading: "How an aviation list row is laid out",
    fileName: "aviation_industry_email_list.csv",
    rows: [
      ["NY", "N•••• Y•••••", "Director of Maintenance · Regional airline", "n•••••@••••••.com"],
      ["AA", "A•••• A•••••", "Airport Manager · Regional airport", "a•••••@••••••.com"],
      ["CP", "C•••• P•••••", "VP of Flight Operations · Charter operator", "c•••••@••••••.com"],
      ["YK", "Y•••• K•••••", "Purchasing Manager · Parts supplier", "y•••••@••••••.com"],
      ["ND", "N•••• D•••••", "Quality Manager · MRO shop", "n•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterTitles",
      id: "role-aviation-offer",
      kicker: "BY OFFER",
      heading: "Which aviation roles to ask for by what you sell",
      intro: "Match the role to your offer. Use this as a starting title map and adjust it.",
      columns: ["What you sell", "Roles to start with"],
      rows: [
        ["Aircraft parts and tooling", "Maintenance directors and purchasing managers"],
        ["Maintenance software", "MRO managers and quality leaders"],
        ["Pilot and crew training", "Chief pilots and flight operations leaders"],
        ["Ground equipment and services", "Airport managers and operations directors"],
      ],
    },
    {
      at: "afterExtra",
      id: "role-aviation-type",
      kicker: "BY COMPANY TYPE",
      heading: "Aviation email lists by company type",
      intro: "We check each company's own website for its type before adding contacts.",
      subheading: "Company types you can brief",
      columns: ["Company type", "Who usually buys", "What to say in your brief"],
      rows: [
        ["Airlines", "Operations, maintenance and procurement", "Passenger, cargo or both"],
        ["Airports", "Airport managers and operations directors", "Airport size band"],
        ["MRO shops", "Maintenance and quality leaders", "Which services they offer"],
        ["Parts suppliers", "Sales, purchasing and operations leaders", "Which parts they supply"],
        ["Flight schools", "Owners and chief flight instructors", "Whether to include them"],
      ],
      close: ["One order can mix company types. Tell us how to label each one so you can split the file later."],
    },
  ],
  useCasesTable: {
    intro: "Parts suppliers, software vendors, training providers and staffing firms can brief the same kind of list with different roles and filters.",
    columns: ["Buyer type", "What you offer", "Roles to put in your brief", "Filters that matter"],
    rows: [
      ["Parts suppliers", "Parts and tooling", "Maintenance and purchasing", "Company type"],
      ["Software vendors", "Maintenance or operations software", "MRO and operations leaders", "Fleet focus"],
      ["Training providers", "Pilot and technician training", "Chief pilots and safety", "Company size"],
      ["Staffing firms", "Technicians and engineers", "Maintenance leaders", "Location"],
    ],
    notes: ["All emails are work addresses from public B2B sources. The aviation industry email list holds no personal emails.", "See [lead lists for SaaS sales teams](/for/saas) or the [C level executives email list](/lists/c-level-executives-email-list)."],
  },
  serviceSchema: serviceSchema(
    "Aviation industry email list",
    "Aviation industry email lists built fresh to the buyer's brief by company type, role, company size and location from public B2B sources. Emails checked with two verification tools and every aviation industry email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/aviation-industry-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/manufacturing-email-list", "Manufacturing", "Plant, operations and procurement leaders."],
    ["/lists/travel-and-tourism-email-list", "Travel and tourism", "Leaders at travel, tour and hospitality companies."],
    ["/lists/c-level-executives-email-list", "C level executives", "CEO, CFO, COO, CMO, CTO and CIO in one list."],
  ],
});

// ---------------------------------------------------------------------------
// Food and beverage industry email list (recruiters template)
// ---------------------------------------------------------------------------
rolePages.push({
  key: "food-and-beverage",
  slug: "food-and-beverage-email-list",
  meta: {
    title: "Food and Beverage Industry Email List: 10,000 for $199",
    description:
      "Food and beverage industry email list built to your brief: plant, buying and brand leaders at food makers, beverage brands and distributors.",
    label: "Food and beverage industry email list",
    serviceName: "Food and beverage industry email list",
    audience: "Packaging, ingredient, equipment, logistics and software companies selling to food and beverage makers",
  },
  hero: {
    title: "Food and beverage industry email list",
    accent: "food makers, beverage brands and distributors",
    intro:
      "A food and beverage industry email list from Clean Rows gives you the owners, operations leaders, procurement managers and brand leaders at the food makers, beverage brands, bottlers and distributors you choose. You set the company types and roles. We research each contact fresh for your order. Each food and beverage industry row has a verified business email and company details, plus LinkedIn URLs where found, delivered as a CSV or Google Sheet.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "food_and_beverage_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["PM", "Plant Manager"],
      ["PD", "Procurement Director"],
      ["BM", "Brand Manager"],
    ],
    chips: ["Company types", "Role filters"],
  },
  sample: { heading: "Sample rows from a food and beverage industry email list", intro: "Real rows with emails and phone numbers masked. Every food and beverage industry email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every food and beverage contact list",
    intro: fieldsIntro,
    titleExample: "Director of Food Safety",
    titleNote: "Every row, checked against your food and beverage title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which roles a food and beverage industry email list can cover",
    intro:
      "Food and beverage companies buy through several teams. Plant managers choose equipment, procurement buys ingredients and packaging, quality teams own food safety and brand teams run marketing. Choose which roles count and we match the titles to your brief before research.",
    rows: [
      ["Owner, CEO, Founder", "Runs the brand or plant", "You sell to small and growing brands"],
      ["Plant Manager, VP of Operations", "Runs production lines", "You sell equipment or plant services"],
      ["Procurement Director, Purchasing Manager", "Buys ingredients and packaging", "You sell ingredients or packaging"],
      ["Director of Food Safety, Quality Assurance Manager", "Owns food safety and quality", "You sell testing, audit or compliance tools"],
      ["Brand Manager, VP of Marketing", "Runs brands and launches", "You sell marketing or retail services"],
      ["Supply Chain Director, Logistics Manager", "Moves product to customers", "You sell freight, cold chain or warehousing"],
    ],
    closing:
      "Tell us which roles count. Plant and procurement leaders can come from one order, each labeled, so each group gets its own message.",
  },
  count: {
    heading: "How many food and beverage contacts can you get?",
    p1: "We do not sell a fixed food and beverage file, so there is no standard size. The company types and roles you choose change the count most. Adding distributors to a brief for makers widens the file more than adding locations.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "FOOD AND BEVERAGE SEGMENTS",
    heading: "Food and beverage contacts for packaging, ingredient and equipment sellers",
    paragraphs: [
      "Packaging and ingredient suppliers reach procurement directors and plant managers. Equipment makers reach operations and maintenance leaders.",
      "Logistics firms reach supply chain directors. Marketing agencies reach brand managers and founders at growing brands. Every contact is a business contact from public B2B sources.",
      "Selling to restaurants rather than the brands that supply them? The [restaurant email list](/lists/restaurant-email-list) covers owners and managers.",
    ],
  },
  filters: {
    heading: "Food and beverage filters you set",
    rows: [
      ["Company type", "Food makers, beverage brands, bottlers, breweries, co packers or distributors"],
      ["Category", "Snacks, dairy, bakery, meat, beverages or other categories the company states"],
      ["Role", "Owners, operations, procurement, quality, brand or supply chain"],
      ["Company size", "Set by employee band"],
      ["Location", "The areas where the companies are based"],
      ["Exclusions", "Current customers, open deals or companies to leave out"],
    ],
  },
  built: {
    heading: "How each food and beverage list is built",
    steps: builtSteps(["Brief", "You send the company types, categories, roles and locations you want, plus any companies to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Food and beverage industry email list pricing",
    lead: "At 10,000 contacts, a food and beverage industry email list works out to $19.90 per 1,000. You pay once, with no seats, no subscription and no credits.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the food and beverage industry email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a food and beverage list",
  },
  prebuilt: {
    heading: "Prebuilt food and beverage database or a list built to your brief",
    intro: "Food and beverage contacts are sold as prebuilt databases and as lists researched for one order. Here is how the two differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can work when you want every food and beverage contact in a broad category. When your offer only fits quality leaders at dairy makers, a list built to your brief keeps the file on target. Comparing data platforms? Read [B2B data subscription or pay per list](/compare/b2b-data-subscriptions) for the comparison.",
  },
  useCases: {
    heading: "Who uses a food and beverage industry email list",
    rows: [
      ["Packaging suppliers", "Reach procurement and plant leaders."],
      ["Ingredient suppliers", "Reach procurement and product development leaders."],
      ["Equipment makers", "Reach plant managers and operations leaders."],
      ["Marketing agencies", "Reach founders and brand managers. See [lead lists for agencies](/for/agencies)."],
    ],
    tipsHeading: "How to get replies from food and beverage leaders",
    tips: [
      "Name their product category in the first line.",
      "Lead with one result they track, such as line uptime or cost per unit.",
      "Keep it short.",
      "Make one clear ask.",
      "Start with one follow up and test more on your own audience.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a food and beverage industry email list?", "A food and beverage industry email list is a file of leaders at food makers, beverage brands and distributors with names, titles, verified business emails and company details. Packaging, ingredient and equipment companies use it for outreach. Clean Rows builds each food and beverage industry email list fresh to the company types and roles you choose."],
    ["Can I target one category, such as beverages?", "Yes. Name the categories in your brief. We check each company's own website for what it makes before adding contacts."],
    ["Do you include grocery stores?", "Only if you ask. Grocery and retail chains sit in a separate segment. The [retail email list](/lists/retail-email-list) covers store and buying leaders."],
    ["Can I reach co packers and private label makers?", "Yes. Name co packers or private label makers as a company type in your brief. We check each company's website for the services it offers before adding contacts."],
    ["Can the list cover product development teams?", "Yes. Add titles such as product development manager or R&D director to your title map. These roles often choose new ingredients and packaging formats."],
    ["How much does a food and beverage industry email list cost?", "Your food and beverage industry email list at 10,000 contacts is $199, paid once. 50,000 contacts cost $799 and 100,000 or more get a custom quote. There are no seats or subscriptions."],
  ],
  closing: {
    heading: "Get a food and beverage industry email list sample built to your brief",
    body: "Send the company types, categories and roles you want. Your free sample arrives within 24 hours, with no card, no call and no signup.",
    crossLink: "Selling to farms and growers too? Try the [agriculture industry email list](/lists/agriculture-email-list).",
  },
  preview: {
    heading: "How a food and beverage list row is laid out",
    fileName: "food_and_beverage_email_list.csv",
    rows: [
      ["ET", "E•••• T•••••", "Plant Manager · Snack maker", "e•••••@••••••.com"],
      ["ND", "N•••• D•••••", "Procurement Director · Beverage brand", "n•••••@••••••.com"],
      ["RY", "R•••• Y•••••", "Quality Assurance Manager · Dairy processor", "r•••••@••••••.com"],
      ["ME", "M•••• E•••••", "Brand Manager · Growing food brand", "m•••••@••••••.com"],
      ["NT", "N•••• T•••••", "Supply Chain Director · Food distributor", "n•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterTitles",
      id: "role-fnb-offer",
      kicker: "BY OFFER",
      heading: "Which food and beverage roles to ask for by what you sell",
      intro: "Match the role to your offer. Use this as a starting title map and adjust it.",
      columns: ["What you sell", "Roles to start with"],
      rows: [
        ["Packaging", "Procurement directors and plant managers"],
        ["Ingredients", "Procurement and product development leaders"],
        ["Processing equipment", "Plant managers and maintenance leaders"],
        ["Food safety tools", "Quality assurance and food safety leaders"],
      ],
    },
    {
      at: "afterExtra",
      id: "role-fnb-type",
      kicker: "BY COMPANY TYPE",
      heading: "Food and beverage email lists by company type",
      intro: "We check each company's own website for its type before adding contacts.",
      subheading: "Company types you can brief",
      columns: ["Company type", "Who usually buys", "What to say in your brief"],
      rows: [
        ["Food makers", "Plant, procurement and quality leaders", "Which categories count"],
        ["Beverage brands", "Founders, brand and operations leaders", "Alcoholic, non alcoholic or both"],
        ["Breweries and distilleries", "Owners and production leaders", "Size band"],
        ["Co packers", "Operations and sales leaders", "Which categories they pack"],
        ["Distributors", "Purchasing and logistics leaders", "Whether to include them"],
      ],
      close: ["One order can mix company types. For the food and beverage industry email list, tell us how to label each one so you can split the file later."],
    },
  ],
  useCasesTable: {
    intro: "Packaging suppliers, ingredient suppliers, equipment makers and agencies can brief the same kind of list with different roles and filters.",
    columns: ["Buyer type", "What you offer", "Roles to put in your brief", "Filters that matter"],
    rows: [
      ["Packaging suppliers", "Boxes, bottles and labels", "Procurement and plant", "Category"],
      ["Ingredient suppliers", "Ingredients and flavors", "Procurement and product development", "Category"],
      ["Equipment makers", "Processing and packing lines", "Plant and maintenance", "Company size"],
      ["Agencies", "Marketing and design", "Founders and brand managers", "Company size"],
    ],
    notes: ["Every contact is reached at a business email from public B2B sources. The food and beverage industry email list holds no personal emails.", "See [lead lists for agencies](/for/agencies) or the [manufacturing email list](/lists/manufacturing-email-list)."],
  },
  serviceSchema: serviceSchema(
    "Food and beverage industry email list",
    "Food and beverage industry email lists built fresh to the buyer's brief by company type, category, role, company size and location from public B2B sources. Emails checked with two verification tools and every food and beverage industry email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/food-and-beverage-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/manufacturing-email-list", "Manufacturing", "Plant, operations and procurement leaders."],
    ["/lists/restaurant-email-list", "Restaurants", "Restaurant owners, operators and managers."],
    ["/lists/retail-email-list", "Retail", "Store owners, buyers and retail leaders."],
  ],
});

// ---------------------------------------------------------------------------
// Mining industry email list (recruiters template)
// ---------------------------------------------------------------------------
rolePages.push({
  key: "mining",
  slug: "mining-industry-email-list",
  meta: {
    title: "Mining Industry Email List: 10,000 for $199 | Clean Rows",
    description:
      "Mining industry email list built to your brief: mine managers, operations, procurement and safety leaders at mining companies, with verified emails.",
    label: "Mining industry email list",
    serviceName: "Mining industry email list",
    audience: "Equipment, parts, safety, software and services companies selling to mining companies",
  },
  hero: {
    title: "Mining industry email list",
    accent: "mine managers, procurement and safety leaders",
    intro:
      "A mining industry email list from Clean Rows gives you the mine managers, operations leaders, procurement managers and safety leaders at the mining companies and mining suppliers you choose. You set the commodities, company types and roles. Each contact is researched fresh for your order. Each row has a verified business email and company details, plus LinkedIn URLs where found, delivered as a CSV or Google Sheet.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "mining_industry_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["MM", "Mine Manager"],
      ["HS", "Health and Safety Manager"],
      ["PM", "Procurement Manager"],
    ],
    chips: ["Commodity filters", "Role filters"],
  },
  sample: { heading: "Sample rows from a mining industry email list", intro: "Real rows with emails and phone numbers masked. Every mining industry email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every mining contact list",
    intro: fieldsIntro,
    titleExample: "Maintenance Superintendent",
    titleNote: "Every row, checked against your mining title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which roles a mining industry email list can cover",
    intro:
      "Mining companies buy through site and head office teams. Mine managers run the site, maintenance leaders keep equipment running, procurement buys parts and services and safety leaders own training and compliance. Name the roles you want and we match the titles to your brief before research starts.",
    rows: [
      ["CEO, President, Managing Director", "Runs the mining company", "You sell partnerships or large contracts"],
      ["Mine Manager, General Manager of Operations", "Runs one mine or a group of sites", "You sell site services or equipment"],
      ["Maintenance Superintendent, Maintenance Manager", "Keeps fleet and plant running", "You sell parts, tooling or maintenance software"],
      ["Procurement Manager, Supply Chain Manager", "Buys parts, fuel and services", "You sell products on contract"],
      ["Health and Safety Manager, Safety Director", "Owns safety programs and training", "You sell safety gear, training or compliance tools"],
      ["Chief Geologist, Exploration Manager", "Leads exploration programs", "You sell drilling, survey or geology services"],
    ],
    closing:
      "Tell us which roles count. Site leaders and head office buyers can come from one order, each labeled, so each group gets its own message.",
  },
  count: {
    heading: "How many mining contacts can you get?",
    p1: "We do not sell a fixed mining file, so there is no standard size. The commodities and roles you choose change the count most. Adding exploration companies to a brief for producing mines widens the file more than adding locations.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "MINING SEGMENTS",
    heading: "Mining contacts for equipment, safety and services sellers",
    paragraphs: [
      "Equipment and parts suppliers reach maintenance superintendents and procurement managers. Safety companies reach health and safety leaders at each site.",
      "Drilling and survey firms reach exploration managers and geologists. Software vendors reach operations and maintenance leaders. Every contact is a business contact from public B2B sources.",
      "Selling to energy producers as well? The [oil and gas email list](/lists/oil-and-gas-email-list) covers operations and procurement leaders in that sector.",
    ],
  },
  filters: {
    heading: "Mining filters you set",
    rows: [
      ["Commodity", "Coal, gold, copper, iron ore, aggregates or other commodities the company states"],
      ["Company type", "Producers, exploration companies, contractors or mining suppliers"],
      ["Role", "Executives, site operations, maintenance, procurement, safety or exploration"],
      ["Company size", "Set by employee band"],
      ["Location", "The areas where the companies or sites are based"],
      ["Exclusions", "Current customers, open deals or companies to leave out"],
    ],
  },
  built: {
    heading: "How each mining list is built",
    steps: builtSteps(["Brief", "You send the commodities, company types, roles and locations you want, plus any companies to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Mining industry email list pricing",
    lead: "Per 1,000 contacts, the 10,000 row mining industry email list costs $19.90. Nothing renews and there are no seats or credits.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the mining industry email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a mining list",
  },
  prebuilt: {
    heading: "Prebuilt mining database or a list built to your brief",
    intro: "Mining contacts are sold as prebuilt databases and as lists researched for one order. Here is how the two differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can be enough when you want every mining contact in a broad category. When your offer only fits maintenance leaders at copper mines, a list built to your brief keeps every row relevant. Comparing data platforms? Compare the two in [B2B data subscription or pay per list](/compare/b2b-data-subscriptions).",
  },
  useCases: {
    heading: "Who uses a mining industry email list",
    rows: [
      ["Equipment and parts suppliers", "Reach maintenance and procurement leaders."],
      ["Safety companies", "Reach health and safety managers."],
      ["Drilling and survey firms", "Reach exploration managers and geologists."],
      ["Staffing firms", "Reach site leaders who hire operators and technicians. See [recruitment lead lists](/for/recruitment)."],
    ],
    tipsHeading: "How to get replies from mining leaders",
    tips: [
      "Name their commodity or site type in the first line.",
      "Lead with one result they track, such as equipment uptime or safety incidents.",
      "Keep it short.",
      "Make one clear ask.",
      "One follow up is a safe start; test more with your mining industry audience.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a mining industry email list?", "A mining industry email list is a file of leaders at mining companies and mining suppliers with names, titles, verified business emails and company details. Equipment, safety and services companies use it for outreach. Clean Rows builds each list fresh to the commodities and roles you choose."],
    ["Can I target one commodity?", "Yes. Name the commodities in your brief. We check each company's own website or reports for what it mines before adding contacts."],
    ["Do you include mining contractors?", "Yes, if you ask. Contractors that run drilling, blasting or haulage can be added as their own labeled group."],
    ["Can I target site leaders rather than head office?", "Yes. Ask for site roles such as mine manager and maintenance superintendent. Where a company lists both a site and a head office, we label each row so you can tell them apart."],
    ["Do you include quarries and aggregates producers?", "Yes, if you ask. Quarries can be added as their own labeled group alongside metal and coal producers."],
    ["How much does a mining industry email list cost?", "A mining industry email list of 10,000 contacts costs $199, paid once. For bigger campaigns, 50,000 contacts are $799 and 100,000 or more are quoted for your brief. No seat or subscription fees apply."],
  ],
  closing: {
    heading: "Get a mining industry email list sample built to your brief",
    body: "Send the commodities, company types and roles you want. Your free sample arrives within 24 hours, with no card, no call and no signup.",
    crossLink: "Selling to plants that process what mines produce? Try the [manufacturing email list](/lists/manufacturing-email-list).",
  },
  preview: {
    heading: "How a mining list row is laid out",
    fileName: "mining_industry_email_list.csv",
    rows: [
      ["DG", "D•••• G•••••", "Mine Manager · Gold producer", "d•••••@••••••.com"],
      ["ET", "E•••• T•••••", "Maintenance Superintendent · Copper mine", "e•••••@••••••.com"],
      ["HK", "H•••• K•••••", "Procurement Manager · Coal producer", "h•••••@••••••.com"],
      ["RJ", "R•••• J•••••", "Health and Safety Manager · Aggregates quarry", "r•••••@••••••.com"],
      ["MN", "M•••• N•••••", "Exploration Manager · Junior explorer", "m•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterTitles",
      id: "role-mining-offer",
      kicker: "BY OFFER",
      heading: "Which mining roles to ask for by what you sell",
      intro: "Match the role to your offer. Use this as a starting title map and adjust it.",
      columns: ["What you sell", "Roles to start with"],
      rows: [
        ["Heavy equipment and parts", "Maintenance superintendents and procurement managers"],
        ["Safety gear and training", "Health and safety managers"],
        ["Drilling and survey services", "Exploration managers and chief geologists"],
        ["Mine software", "Mine managers and maintenance leaders"],
      ],
    },
    {
      at: "afterExtra",
      id: "role-mining-type",
      kicker: "BY COMPANY TYPE",
      heading: "Mining email lists by company type",
      intro: "We check each company's own website for its type before adding contacts.",
      subheading: "Company types you can brief",
      columns: ["Company type", "Who usually buys", "What to say in your brief"],
      rows: [
        ["Producing mines", "Site, maintenance and procurement leaders", "Which commodities count"],
        ["Exploration companies", "Exploration managers and geologists", "Whether to include them"],
        ["Quarries", "Quarry managers and operations leaders", "Aggregates or stone"],
        ["Mining contractors", "Operations and project managers", "Which services they run"],
        ["Mining suppliers", "Sales and operations leaders", "What they supply"],
      ],
      close: ["One order can mix company types. Tell us how to label each one so you can split the file later."],
    },
  ],
  useCasesTable: {
    intro: "Equipment suppliers, safety companies, survey firms and staffing firms can brief the same kind of list with different roles and filters.",
    columns: ["Buyer type", "What you offer", "Roles to put in your brief", "Filters that matter"],
    rows: [
      ["Equipment suppliers", "Machines and parts", "Maintenance and procurement", "Commodity"],
      ["Safety companies", "Gear and training", "Health and safety", "Company size"],
      ["Survey firms", "Drilling and survey", "Exploration", "Company type"],
      ["Staffing firms", "Operators and technicians", "Site leaders", "Location"],
    ],
    notes: ["Contacts come with business emails taken from public B2B sources. The mining industry email list holds no personal emails.", "See [recruitment lead lists](/for/recruitment) or the [construction companies email list](/lists/construction-companies-email-list)."],
  },
  serviceSchema: serviceSchema(
    "Mining industry email list",
    "Mining industry email lists built fresh to the buyer's brief by commodity, company type, role, company size and location from public B2B sources. Emails checked with two verification tools and every mining industry email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/mining-industry-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/oil-and-gas-email-list", "Oil and gas", "Operations, engineering and procurement leaders."],
    ["/lists/construction-companies-email-list", "Construction", "Owners, project managers and estimators."],
    ["/lists/manufacturing-email-list", "Manufacturing", "Plant, operations and procurement leaders."],
  ],
});

// ---------------------------------------------------------------------------
// Restaurant email list (recruiters template)
// ---------------------------------------------------------------------------
rolePages.push({
  key: "restaurant",
  slug: "restaurant-email-list",
  meta: {
    title: "Restaurant Email List: 10,000 for $199 | Clean Rows",
    description:
      "Restaurant email list built to your brief: owners, operators and managers at restaurants and restaurant groups, with verified business emails. No diners.",
    label: "Restaurant email list",
    serviceName: "Restaurant email list",
    audience: "Food suppliers, POS and software vendors, equipment makers and services companies selling to restaurants",
  },
  hero: {
    title: "Restaurant email list",
    accent: "owners, operators and managers",
    intro:
      "A restaurant email list from Clean Rows gives you the owners, operators, general managers and chefs who run the restaurants and restaurant groups you choose. It is a business list for companies that sell to restaurants. It holds no diners or consumer emails. Each row has a verified business email and restaurant details, plus LinkedIn URLs where found, delivered as a CSV or Google Sheet.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "restaurant_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["RO", "Restaurant Owner"],
      ["GM", "General Manager"],
      ["EC", "Executive Chef"],
    ],
    chips: ["Owners and managers", "No consumer emails"],
  },
  sample: { heading: "Sample rows from a restaurant email list", intro: "Real rows with emails and phone numbers masked. Every restaurant email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every restaurant contact list",
    intro: fieldsIntro,
    titleExample: "Director of Operations",
    titleNote: "Every row, checked against your restaurant title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which roles a restaurant email list can cover",
    intro:
      "Who buys depends on the size of the restaurant. At an independent restaurant the owner decides most things. At a restaurant group, operations leaders choose systems, chefs choose food and equipment and purchasing teams run supplier contracts. Your brief sets the roles and we match the titles before research starts.",
    rows: [
      ["Owner, Founder, Partner", "Owns one or more restaurants", "You sell to independent restaurants"],
      ["General Manager, Restaurant Manager", "Runs one location day to day", "You sell staffing, scheduling or local services"],
      ["Director of Operations, VP of Operations", "Runs several locations", "You sell POS, software or multi site services"],
      ["Executive Chef, Culinary Director", "Owns the menu and kitchen", "You sell food, ingredients or kitchen equipment"],
      ["Purchasing Manager, Director of Procurement", "Buys food and supplies for a group", "You sell on supplier contracts"],
      ["Marketing Manager, Director of Marketing", "Runs promotions and online ordering", "You sell marketing or delivery services"],
    ],
    closing:
      "Tell us which roles count. Owners of independent restaurants and operations leaders at groups can come from one order, each labeled.",
  },
  count: {
    heading: "How many restaurant contacts can you get?",
    p1: "We do not sell a fixed restaurant file, so there is no standard size. The restaurant types and roles you choose change the count most. Adding independent restaurants to a brief for restaurant groups widens the file more than adding locations.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "RESTAURANT SEGMENTS",
    heading: "Restaurant owner contacts for suppliers, software and services sellers",
    paragraphs: [
      "Food and drink suppliers reach chefs and purchasing managers. POS and ordering software vendors reach owners and operations directors.",
      "Equipment makers reach chefs and owners. Marketing and delivery services reach owners and marketing managers. The file holds business contacts only and never diners.",
      "Selling to hotels with restaurants inside? The [hotel email list](/lists/hotel-email-list) covers hotel owners and managers.",
    ],
  },
  filters: {
    heading: "Restaurant filters you set",
    rows: [
      ["Restaurant type", "Fine dining, casual dining, quick service, cafes, bars or catering"],
      ["Ownership", "Independent restaurants, restaurant groups or franchise operators"],
      ["Role", "Owners, general managers, operations, chefs, purchasing or marketing"],
      ["Group size", "Set by employee band or number of locations the group lists"],
      ["Location", "The areas where the restaurants are based"],
      ["Exclusions", "Current customers, open deals or restaurants to leave out"],
    ],
  },
  built: {
    heading: "How each restaurant list is built",
    steps: builtSteps(["Brief", "You send the restaurant types, ownership, roles and locations you want, plus any restaurants to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Restaurant email list pricing",
    lead: "The 10,000 contact package works out to $19.90 per 1,000 contacts. You make one payment and never buy seats, credits or a plan.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the restaurant email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a restaurant list",
  },
  prebuilt: {
    heading: "Prebuilt restaurant database or a list built to your brief",
    intro: "Restaurant contacts are sold as prebuilt databases and as lists researched for one order. Here is how the two differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can work when you want every restaurant contact in a broad category. When your offer only fits operations leaders at franchise groups, a list built to your brief keeps the file on target. Comparing data platforms? See [B2B data subscription or pay per list](/compare/b2b-data-subscriptions).",
  },
  useCases: {
    heading: "Who uses a restaurant email list",
    rows: [
      ["Food and drink suppliers", "Reach chefs and purchasing managers."],
      ["POS and software vendors", "Reach owners and operations directors. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Equipment makers", "Reach chefs and owners."],
      ["Marketing agencies", "Reach owners and marketing managers. See [lead lists for agencies](/for/agencies)."],
    ],
    tipsHeading: "How to get replies from restaurant owners",
    tips: [
      "Name their restaurant type in the first line.",
      "Lead with one result they track, such as food cost or table turns.",
      "Keep it short and avoid busy service hours.",
      "Make one clear ask.",
      "Try one follow up, then test further steps on your own restaurant contacts.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a restaurant email list?", "A restaurant email list is a file of restaurant owners, operators and managers with names, titles, verified business emails and restaurant details. Suppliers, software vendors and services companies use it for outreach. Clean Rows builds each list fresh to the restaurant types and roles you choose."],
    ["Does the list include diners or customer emails?", "No. The list holds business contacts at restaurants only. It never holds diners, guests or other consumer emails."],
    ["Can I target franchise operators only?", "Yes. Set ownership to franchise operators and name the brands if you want. We find the operators who run those locations."],
    ["Can I target restaurants that offer catering or delivery?", "Yes, where the restaurant says so on its own website or listing. Add the service you care about to your brief and we check for it before adding contacts."],
    ["Can I reach restaurant groups by number of locations?", "Yes. Set a group size by employee band or by the number of locations the group lists. Each row shows the group so you can write one message per group."],
    ["How much does a restaurant email list cost?", "10,000 contacts on your restaurant email list cost $199, paid once. Larger orders are $799 for 50,000 contacts, with a custom quote from 100,000. You never pay for seats or a subscription."],
  ],
  closing: {
    heading: "Get a restaurant email list sample built to your brief",
    body: "Send the restaurant types, ownership and roles you want. Your free sample arrives within 24 hours, with no card, no call and no signup.",
    crossLink: "Selling to the brands that supply restaurants? Try the [food and beverage industry email list](/lists/food-and-beverage-email-list).",
  },
  preview: {
    heading: "How a restaurant list row is laid out",
    fileName: "restaurant_email_list.csv",
    rows: [
      ["SV", "S•••• V•••••", "Restaurant Owner · Independent bistro", "s•••••@••••••.com"],
      ["WA", "W•••• A•••••", "Director of Operations · Restaurant group", "w•••••@••••••.com"],
      ["KS", "K•••• S•••••", "Executive Chef · Fine dining", "k•••••@••••••.com"],
      ["YN", "Y•••• N•••••", "General Manager · Casual dining", "y•••••@••••••.com"],
      ["TY", "T•••• Y•••••", "Franchise Owner · Quick service", "t•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterTitles",
      id: "role-rest-offer",
      kicker: "BY OFFER",
      heading: "Which restaurant roles to ask for by what you sell",
      intro: "Match the role to your offer. Use this as a starting title map and adjust it.",
      columns: ["What you sell", "Roles to start with"],
      rows: [
        ["Food and drink", "Executive chefs and purchasing managers"],
        ["POS and ordering software", "Owners and operations directors"],
        ["Kitchen equipment", "Chefs and owners"],
        ["Staffing and scheduling", "General managers and operations directors"],
      ],
    },
    {
      at: "afterExtra",
      id: "role-rest-type",
      kicker: "BY RESTAURANT TYPE",
      heading: "Restaurant email lists by restaurant type",
      intro: "We check each restaurant's own website or listing for its type before adding contacts.",
      subheading: "Restaurant types you can brief",
      columns: ["Restaurant type", "Who usually buys", "What to say in your brief"],
      rows: [
        ["Independent restaurants", "Owners", "Restaurant types to include"],
        ["Restaurant groups", "Operations, chefs and purchasing", "Group size"],
        ["Franchise operators", "Franchise owners and operations leaders", "Which brands count"],
        ["Cafes and bakeries", "Owners and managers", "Whether to include them"],
        ["Bars and pubs", "Owners and general managers", "Whether to include them"],
      ],
      close: ["One order can mix restaurant types. Tell us how to label each one so you can split the file later."],
    },
  ],
  useCasesTable: {
    intro: "Suppliers, software vendors, equipment makers and agencies can brief the same kind of list with different roles and filters.",
    columns: ["Buyer type", "What you offer", "Roles to put in your brief", "Filters that matter"],
    rows: [
      ["Food suppliers", "Food and drink", "Chefs and purchasing", "Restaurant type"],
      ["Software vendors", "POS and ordering", "Owners and operations", "Ownership"],
      ["Equipment makers", "Kitchen equipment", "Chefs and owners", "Restaurant type"],
      ["Agencies", "Marketing and delivery", "Owners and marketing", "Group size"],
    ],
    notes: ["All emails are work addresses from public B2B sources. The restaurant email list holds no consumer emails.", "See [lead lists for agencies](/for/agencies) or the [business owners email list](/lists/business-owners-email-list)."],
  },
  serviceSchema: serviceSchema(
    "Restaurant email list",
    "Restaurant email lists of owners, operators and managers built fresh to the buyer's brief by restaurant type, ownership, role and location from public B2B sources. No consumer emails. Emails checked with two verification tools and every restaurant email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/restaurant-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/hotel-email-list", "Hotels", "Hotel owners, general managers and buyers."],
    ["/lists/food-and-beverage-email-list", "Food and beverage", "Leaders at food makers and beverage brands."],
    ["/lists/business-owners-email-list", "Business owners", "Owners and founders of small businesses."],
  ],
});

// ---------------------------------------------------------------------------
// Travel and tourism email list (recruiters template)
// ---------------------------------------------------------------------------
rolePages.push({
  key: "travel-and-tourism",
  slug: "travel-and-tourism-email-list",
  meta: {
    title: "Travel and Tourism Email List: 10,000 for $199 | Clean Rows",
    description:
      "Travel and tourism email list built to your brief: owners and leaders at travel agencies, tour operators and tourism companies, with verified emails.",
    label: "Travel and tourism email list",
    serviceName: "Travel and tourism email list",
    audience: "Software, marketing, payments and services companies selling to travel and tourism businesses",
  },
  hero: {
    title: "Travel and tourism email list",
    accent: "travel agencies, tour operators and attractions",
    intro:
      "A travel and tourism email list from Clean Rows gives you the owners, executives, sales leaders and marketing leaders at the travel agencies, tour operators, attractions and tourism companies you choose. You set the company types and roles. Every contact is researched fresh for your order. Each row has a verified business email and company details, plus LinkedIn URLs where found, delivered as a CSV or Google Sheet.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "travel_and_tourism_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["AO", "Agency Owner"],
      ["TO", "Director of Tour Operations"],
      ["MD", "Marketing Director"],
    ],
    chips: ["Company types", "Role filters"],
  },
  sample: { heading: "Sample rows from a travel and tourism email list", intro: "Real rows with emails and phone numbers masked. Every travel and tourism email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every travel and tourism contact list",
    intro: fieldsIntro,
    titleExample: "Director of Product",
    titleNote: "Every row, checked against your travel title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which roles a travel and tourism email list can cover",
    intro:
      "Travel companies are often small, so owners decide many purchases. Larger tour operators and travel groups split buying across product, operations, sales and marketing teams. You pick the roles; we match the titles to your brief before any research.",
    rows: [
      ["Owner, Founder, Managing Director", "Runs the agency or operator", "You sell to small travel businesses"],
      ["Director of Product, Product Manager", "Builds tours and packages", "You sell inventory, booking or supplier services"],
      ["Director of Operations, Operations Manager", "Runs bookings and tour delivery", "You sell booking or operations software"],
      ["Sales Director, Head of Partnerships", "Sells to groups, agents and partners", "You sell distribution or partnership programs"],
      ["Marketing Director, Head of Digital", "Runs campaigns and the website", "You sell marketing or advertising"],
      ["General Manager, Attraction Manager", "Runs an attraction or venue", "You sell ticketing or visitor services"],
    ],
    closing:
      "Tell us which roles count. Owners of small agencies and product leaders at tour operators can come from one order, each labeled.",
  },
  count: {
    heading: "How many travel and tourism contacts can you get?",
    p1: "We do not sell a fixed travel file, so there is no standard size. The company types and roles you choose change the count most. Adding attractions to a brief for tour operators widens the file more than adding locations.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "TRAVEL SEGMENTS",
    heading: "Travel company contacts for software, marketing and payments sellers",
    paragraphs: [
      "Booking software vendors reach owners and operations directors. Marketing agencies reach marketing directors and founders.",
      "Payments providers reach owners and finance leaders. Hotels and attractions reach product and partnership leaders at tour operators. Every contact is a business contact from public B2B sources.",
      "Selling to hotels and accommodation instead? The [hotel email list](/lists/hotel-email-list) covers hotel owners, general managers and buyers.",
    ],
  },
  filters: {
    heading: "Travel and tourism filters you set",
    rows: [
      ["Company type", "Travel agencies, tour operators, destination management companies, attractions or cruise and rail operators"],
      ["Travel focus", "Leisure, corporate, group, adventure or luxury, where the company states it"],
      ["Role", "Owners, product, operations, sales, marketing or general managers"],
      ["Company size", "Set by employee band"],
      ["Location", "The areas where the companies are based"],
      ["Exclusions", "Current customers, open deals or companies to leave out"],
    ],
  },
  built: {
    heading: "How each travel and tourism list is built",
    steps: builtSteps(["Brief", "You send the company types, travel focus, roles and locations you want, plus any companies to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Travel and tourism email list pricing",
    lead: "At 10,000 contacts, a travel and tourism email list works out to $19.90 per 1,000. You pay once, with no seats, no subscription and no credits.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the travel and tourism email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a travel and tourism list",
  },
  prebuilt: {
    heading: "Prebuilt travel and tourism database or a list built to your brief",
    intro: "Travel and tourism contacts are sold as prebuilt databases and as lists researched for one order. Here is how the two differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can be enough when you want every travel contact in a broad category. When your offer only fits product leaders at adventure tour operators, a list built to your brief keeps every row relevant. Comparing data platforms? Read [B2B data subscription or pay per list](/compare/b2b-data-subscriptions) for the comparison.",
  },
  useCases: {
    heading: "Who uses a travel and tourism email list",
    rows: [
      ["Booking software vendors", "Reach owners and operations directors. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Marketing agencies", "Reach founders and marketing directors. See [lead lists for agencies](/for/agencies)."],
      ["Hotels and attractions", "Reach product and partnership leaders at tour operators."],
      ["Payments providers", "Reach owners and finance leaders."],
    ],
    tipsHeading: "How to get replies from travel company leaders",
    tips: [
      "Name their travel focus in the first line.",
      "Lead with one result they track, such as bookings or margin per trip.",
      "Keep it short and avoid peak season launches.",
      "Make one clear ask.",
      "Start with one follow up and test more on your own audience.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a travel and tourism email list?", "A travel and tourism email list is a file of leaders at travel agencies, tour operators and tourism companies with names, titles, verified business emails and company details. Software, marketing and payments companies use it for outreach. Clean Rows builds each travel and tourism email list fresh to the company types and roles you choose."],
    ["Can I target tour operators only?", "Yes. Set the company type to tour operators and add a travel focus if you want. We check each company's own website for what it sells before adding contacts."],
    ["Does the list include travelers?", "No. The list holds business contacts at travel companies only. It never holds travelers or other consumer emails."],
    ["Can I reach corporate travel management companies?", "Yes. Set the travel focus to corporate and the company type to travel agencies or travel management companies. We check each company's website for its focus before adding contacts."],
    ["Do you include hotels in a travel list?", "Only if you ask. Hotels are usually a separate segment. The hotel email list covers owners and general managers. You can add them to one order as their own labeled group."],
    ["How much does a travel and tourism email list cost?", "Your travel and tourism email list at 10,000 contacts is $199, paid once. 50,000 contacts cost $799 and 100,000 or more get a custom quote. There are no seats or subscriptions."],
  ],
  closing: {
    heading: "Get a travel and tourism email list sample built to your brief",
    body: "Send the company types, travel focus and roles you want. Your free sample arrives within 24 hours, with no card, no call and no signup.",
    crossLink: "Selling to airlines and airports too? Try the [aviation industry email list](/lists/aviation-industry-email-list).",
  },
  preview: {
    heading: "How a travel and tourism list row is laid out",
    fileName: "travel_and_tourism_email_list.csv",
    rows: [
      ["NL", "N•••• L•••••", "Agency Owner · Leisure travel agency", "n•••••@••••••.com"],
      ["WD", "W•••• D•••••", "Director of Product · Tour operator", "w•••••@••••••.com"],
      ["CE", "C•••• E•••••", "Operations Manager · Destination management company", "c•••••@••••••.com"],
      ["DY", "D•••• Y•••••", "Marketing Director · Adventure travel company", "d•••••@••••••.com"],
      ["KV", "K•••• V•••••", "General Manager · Visitor attraction", "k•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterTitles",
      id: "role-travel-offer",
      kicker: "BY OFFER",
      heading: "Which travel roles to ask for by what you sell",
      intro: "Match the role to your offer. Use this as a starting title map and adjust it.",
      columns: ["What you sell", "Roles to start with"],
      rows: [
        ["Booking and tour software", "Owners and operations directors"],
        ["Marketing services", "Marketing directors and founders"],
        ["Rooms, venues and activities", "Product directors and partnership leaders"],
        ["Payments", "Owners and finance leaders"],
      ],
    },
    {
      at: "afterExtra",
      id: "role-travel-type",
      kicker: "BY COMPANY TYPE",
      heading: "Travel and tourism email lists by company type",
      intro: "We check each company's own website for its type before adding contacts.",
      subheading: "Company types you can brief",
      columns: ["Company type", "Who usually buys", "What to say in your brief"],
      rows: [
        ["Travel agencies", "Owners and managers", "Leisure, corporate or both"],
        ["Tour operators", "Product, operations and marketing leaders", "Travel focus"],
        ["Destination management companies", "Owners and operations leaders", "Whether to include them"],
        ["Attractions", "General managers and marketing leaders", "Attraction types"],
        ["Cruise and rail operators", "Sales and partnership leaders", "Whether to include them"],
      ],
      close: ["One order can mix company types. Tell us how to label each one so you can split the file later."],
    },
  ],
  useCasesTable: {
    intro: "Software vendors, agencies, hotels and payments providers can brief the same kind of list with different roles and filters.",
    columns: ["Buyer type", "What you offer", "Roles to put in your brief", "Filters that matter"],
    rows: [
      ["Software vendors", "Booking and operations tools", "Owners and operations", "Company type"],
      ["Agencies", "Marketing and ads", "Founders and marketing", "Company size"],
      ["Hotels and attractions", "Rooms and activities", "Product and partnerships", "Travel focus"],
      ["Payments providers", "Payments and currency", "Owners and finance", "Company size"],
    ],
    notes: ["Every contact is reached at a business email from public B2B sources. The travel and tourism email list holds no consumer emails.", "See [lead lists for agencies](/for/agencies) or the [business owners email list](/lists/business-owners-email-list)."],
  },
  serviceSchema: serviceSchema(
    "Travel and tourism email list",
    "Travel and tourism email lists built fresh to the buyer's brief by company type, travel focus, role, company size and location from public B2B sources. No consumer emails. Emails checked with two verification tools and every travel and tourism email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/travel-and-tourism-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/hotel-email-list", "Hotels", "Hotel owners, general managers and buyers."],
    ["/lists/aviation-industry-email-list", "Aviation", "Leaders at airlines, airports and MRO shops."],
    ["/lists/restaurant-email-list", "Restaurants", "Restaurant owners, operators and managers."],
  ],
});

// ---------------------------------------------------------------------------
// Agriculture industry email list (recruiters template)
// ---------------------------------------------------------------------------
rolePages.push({
  key: "agriculture",
  slug: "agriculture-email-list",
  meta: {
    title: "Agriculture Email List: 10,000 for $199 | Clean Rows",
    description:
      "Agriculture industry email list built to your brief: owners and leaders at farms, agribusinesses, cooperatives and ag suppliers, with verified emails.",
    label: "Agriculture industry email list",
    serviceName: "Agriculture industry email list",
    audience: "Equipment, seed, crop input, software and finance companies selling to farms and agribusinesses",
  },
  hero: {
    title: "Agriculture industry email list",
    accent: "farms, agribusinesses and ag suppliers",
    intro:
      "An agriculture industry email list from Clean Rows gives you the owners, operations managers, agronomists and procurement leaders at the farms, agribusinesses, cooperatives and agricultural suppliers you choose. You set the farm types, company types and roles. We research each contact fresh for your order. Each row has a verified business email and company details, plus LinkedIn URLs where found, delivered as a CSV or Google Sheet.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "agriculture_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["FO", "Farm Owner"],
      ["AG", "Agronomist"],
      ["OM", "Operations Manager"],
    ],
    chips: ["Farm types", "Role filters"],
  },
  sample: { heading: "Sample rows from an agriculture industry email list", intro: "Real rows with emails and phone numbers masked. Every agriculture industry email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every agriculture contact list",
    intro: fieldsIntro,
    titleExample: "Director of Agronomy",
    titleNote: "Every row, checked against your agriculture title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which roles an agriculture industry email list can cover",
    intro:
      "Most family farms are run by the owner, who decides most purchases. Larger agribusinesses and cooperatives split buying across operations, agronomy and procurement teams. The roles come from you and we match the titles to your brief before research begins.",
    rows: [
      ["Owner, President, Managing Partner", "Owns or runs the farm or agribusiness", "You sell equipment, land services or finance"],
      ["Farm Manager, Operations Manager", "Runs daily field or livestock work", "You sell farm software or services"],
      ["Agronomist, Director of Agronomy", "Advises on crops, soil and inputs", "You sell seed, crop inputs or soil testing"],
      ["Procurement Manager, Purchasing Manager", "Buys inputs, feed and supplies", "You sell on supplier contracts"],
      ["General Manager, CEO", "Runs a cooperative or grain handler", "You sell storage, logistics or software"],
      ["Herd Manager, Livestock Manager", "Runs animal health and feeding", "You sell feed, animal health or equipment"],
    ],
    closing:
      "Tell us which roles count. Farm owners and cooperative leaders can come from one order, each labeled, so each group gets its own message.",
  },
  count: {
    heading: "How many agriculture contacts can you get?",
    p1: "We do not sell a fixed agriculture file, so there is no standard size. The farm types and roles you choose change the count most. Adding ag suppliers and cooperatives to a farm brief widens the file more than adding locations.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "AGRICULTURE SEGMENTS",
    heading: "Farm and agribusiness contacts for equipment, input and software sellers",
    paragraphs: [
      "Equipment dealers reach farm owners and operations managers. Seed and crop input suppliers reach agronomists and purchasing leaders.",
      "Farm software vendors reach farm managers at larger operations. Lenders and insurers reach owners. Every contact is a business contact from public B2B sources and we honor removal requests.",
      "Selling to the companies that process crops and livestock? The [food and beverage industry email list](/lists/food-and-beverage-email-list) covers plant and procurement leaders.",
    ],
  },
  filters: {
    heading: "Agriculture filters you set",
    rows: [
      ["Farm type", "Row crops, livestock, dairy, specialty crops, orchards or greenhouses"],
      ["Company type", "Farms, agribusinesses, cooperatives, grain handlers or ag suppliers"],
      ["Role", "Owners, farm managers, agronomists, procurement or general managers"],
      ["Company size", "Set by employee band"],
      ["Location", "The areas where the farms or companies are based"],
      ["Exclusions", "Current customers, open deals or companies to leave out"],
    ],
  },
  built: {
    heading: "How each agriculture list is built",
    steps: builtSteps(["Brief", "You send the farm types, company types, roles and locations you want, plus any companies to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Agriculture industry email list pricing",
    lead: "A 10,000 contact agriculture industry email list comes to $19.90 per 1,000 contacts. It is one payment with no seats, subscription or credits.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the agriculture industry email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order an agriculture list",
  },
  prebuilt: {
    heading: "Prebuilt agriculture database or a list built to your brief",
    intro: "Agriculture contacts are sold as prebuilt databases and as lists researched for one order. Here is how the two differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can work when you want every agriculture contact in a broad category. When your offer only fits agronomists at specialty crop growers, a list built to your brief keeps the file on target. Comparing data platforms? Our page on [subscription or pay per list](/compare/b2b-data-subscriptions) sets out the trade offs.",
  },
  useCases: {
    heading: "Who uses an agriculture industry email list",
    rows: [
      ["Equipment dealers", "Reach farm owners and operations managers."],
      ["Seed and input suppliers", "Reach agronomists and purchasing managers."],
      ["Farm software vendors", "Reach farm managers. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Lenders and insurers", "Reach farm owners and cooperative leaders."],
    ],
    tipsHeading: "How to get replies from farm and agribusiness leaders",
    tips: [
      "Name their farm type in the first line.",
      "Lead with one result they track, such as yield or input cost.",
      "Keep it short and avoid planting and harvest weeks.",
      "Make one clear ask.",
      "Send one follow up first and test more with your own agriculture industry contacts.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is an agriculture industry email list?", "An agriculture industry email list is a file of leaders at farms, agribusinesses and ag suppliers with names, titles, verified business emails and company details. Equipment, input and software companies use it for outreach. Clean Rows builds each list fresh to the farm types and roles you choose."],
    ["Can I target one farm type, such as dairy?", "Yes. Name the farm types in your brief. We check each farm's own website or listing for what it produces before adding contacts."],
    ["Do small family farms have business emails?", "Many do, often on the farm's own domain or listed on its website. Where we cannot find a business email for a farm, we leave it out rather than add a personal address."],
    ["Can I reach agronomists at ag retailers?", "Yes. Set the company type to ag suppliers and the role to agronomists. Many retailers list agronomy staff on their own websites."],
    ["Can I target cooperatives only?", "Yes. Set the company type to cooperatives and grain handlers. We focus on general managers and procurement leaders unless you name other roles."],
    ["How much does an agriculture industry email list cost?", "The 10,000 contact package costs $199 at Clean Rows, paid once. The 50,000 package is $799 and anything from 100,000 up is quoted. Nothing renews and nothing is billed per seat."],
  ],
  closing: {
    heading: "Get an agriculture industry email list sample built to your brief",
    body: "Send the farm types, company types and roles you want. Your free sample arrives within 24 hours, with no card, no call and no signup.",
    crossLink: "Selling farm equipment through manufacturers? Try the [manufacturing email list](/lists/manufacturing-email-list).",
  },
  preview: {
    heading: "How an agriculture list row is laid out",
    fileName: "agriculture_email_list.csv",
    rows: [
      ["TN", "T•••• N•••••", "Farm Owner · Row crop farm", "t•••••@••••••.com"],
      ["GD", "G•••• D•••••", "Agronomist · Ag retailer", "g•••••@••••••.com"],
      ["KJ", "K•••• J•••••", "General Manager · Grain cooperative", "k•••••@••••••.com"],
      ["HE", "H•••• E•••••", "Herd Manager · Dairy farm", "h•••••@••••••.com"],
      ["NW", "N•••• W•••••", "Operations Manager · Greenhouse grower", "n•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterTitles",
      id: "role-ag-offer",
      kicker: "BY OFFER",
      heading: "Which agriculture roles to ask for by what you sell",
      intro: "Match the role to your offer. Use this as a starting title map and adjust it.",
      columns: ["What you sell", "Roles to start with"],
      rows: [
        ["Tractors and equipment", "Farm owners and operations managers"],
        ["Seed and crop inputs", "Agronomists and purchasing managers"],
        ["Farm software", "Farm managers and owners"],
        ["Feed and animal health", "Herd managers and livestock owners"],
      ],
    },
    {
      at: "afterExtra",
      id: "role-ag-type",
      kicker: "BY FARM TYPE",
      heading: "Agriculture email lists by farm and company type",
      intro: "We check each company's own website or listing for its type before adding contacts.",
      subheading: "Types you can brief",
      columns: ["Type", "Who usually buys", "What to say in your brief"],
      rows: [
        ["Row crop farms", "Owners and farm managers", "Which crops count"],
        ["Livestock and dairy", "Owners and herd managers", "Which animals count"],
        ["Specialty crops and orchards", "Owners and operations managers", "Which crops count"],
        ["Cooperatives and grain handlers", "General managers and procurement", "Whether to include them"],
        ["Ag suppliers", "Sales and agronomy leaders", "What they supply"],
      ],
      close: ["One order can mix types. Tell us how to label each one so you can split the file later."],
    },
  ],
  useCasesTable: {
    intro: "Equipment dealers, input suppliers, software vendors and lenders can brief the same kind of list with different roles and filters.",
    columns: ["Buyer type", "What you offer", "Roles to put in your brief", "Filters that matter"],
    rows: [
      ["Equipment dealers", "Machines and parts", "Owners and operations", "Farm type"],
      ["Input suppliers", "Seed and crop inputs", "Agronomists and purchasing", "Farm type"],
      ["Software vendors", "Farm software", "Farm managers", "Company size"],
      ["Lenders and insurers", "Finance and cover", "Owners", "Location"],
    ],
    notes: ["Each row carries a work email found in public B2B sources. The agriculture industry email list holds no personal emails.", "See [lead lists for SaaS sales teams](/for/saas) or the [business owners email list](/lists/business-owners-email-list)."],
  },
  serviceSchema: serviceSchema(
    "Agriculture industry email list",
    "Agriculture industry email lists built fresh to the buyer's brief by farm type, company type, role, company size and location from public B2B sources. Emails checked with two verification tools and every agriculture industry email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/agriculture-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/food-and-beverage-email-list", "Food and beverage", "Leaders at food makers and beverage brands."],
    ["/lists/manufacturing-email-list", "Manufacturing", "Plant, operations and procurement leaders."],
    ["/lists/business-owners-email-list", "Business owners", "Owners and founders of small businesses."],
  ],
});

// ---------------------------------------------------------------------------
// Architects email list (recruiters template)
// ---------------------------------------------------------------------------
rolePages.push({
  key: "architects",
  slug: "architects-email-list",
  meta: {
    title: "Architects Email List: 10,000 for $199 | Clean Rows",
    description:
      "Architects email list built to your brief: principals, project architects and specifiers at architecture and design firms, with verified business emails.",
    label: "Architects email list",
    serviceName: "Architects email list",
    audience: "Building product makers, software vendors and services companies selling to architecture firms",
  },
  hero: {
    title: "Architects email list",
    accent: "principals, project architects and specifiers",
    intro:
      "An architects email list from Clean Rows gives you the principals, project architects, specification writers and design directors at the architecture firms you choose. If you searched for an architect email list for one sector, such as healthcare or residential design, the brief works the same way. Each row has a verified business email and firm details, plus LinkedIn URLs where found, delivered as a CSV or Google Sheet.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "architects_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["PR", "Principal"],
      ["PA", "Project Architect"],
      ["SW", "Specification Writer"],
    ],
    chips: ["Firm sectors", "Role filters"],
  },
  sample: { heading: "Sample rows from an architects email list", intro: "Real rows with emails and phone numbers masked. Every architects email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every architect contact list",
    intro: fieldsIntro,
    titleExample: "Specification Writer",
    titleNote: "Every row, checked against your architect title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which titles an architects email list can cover",
    intro:
      "At small firms the principal decides most things. At larger firms, specification writers and project architects choose the products named in drawings, while principals and operations leaders buy software and services. You pick the titles; we match them to your brief before any research.",
    rows: [
      ["Principal, Partner, Founder", "Owns or leads the firm", "You sell software, services or partnerships"],
      ["Project Architect, Project Manager", "Leads design on a project", "You sell building products or design tools"],
      ["Specification Writer, Technical Director", "Writes the product specs in drawings", "You sell products that need to be specified"],
      ["Design Director, Studio Director", "Leads a design studio or sector", "You sell finishes, furniture or lighting"],
      ["BIM Manager, Design Technology Manager", "Runs design software and standards", "You sell BIM content or design software"],
      ["Operations Director, Practice Manager", "Runs the business side of the firm", "You sell finance, HR or office services"],
    ],
    closing:
      "Tell us which titles count. Principals and specifiers can come from one order, each labeled, so each group gets its own message.",
  },
  count: {
    heading: "How many architect contacts can you get?",
    p1: "We do not sell a fixed architect file, so there is no standard size. The firm sectors and titles you choose change the count most. Adding project architects to a principals brief widens the file more than adding locations.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "ARCHITECT LISTS",
    heading: "An architect email list for building product and software sellers",
    paragraphs: [
      "Building product makers reach specification writers and project architects who name products in drawings. Lighting, furniture and finish brands reach design directors.",
      "Design software vendors reach BIM managers and principals. Services firms reach operations directors and practice managers. Every contact is a business contact from public B2B sources.",
      "Selling to the firms that build what architects design? The [construction companies email list](/lists/construction-companies-email-list) covers owners, estimators and project managers.",
    ],
  },
  filters: {
    heading: "Architect filters you set",
    rows: [
      ["Firm sector", "Residential, commercial, healthcare, education, hospitality or interiors"],
      ["Firm type", "Architecture firms, interior design firms or multi discipline design firms"],
      ["Title", "Principals, project architects, specifiers, design directors or BIM managers"],
      ["Firm size", "Set by employee band"],
      ["Location", "The areas where the firms are based"],
      ["Exclusions", "Current customers, open deals or firms to leave out"],
    ],
  },
  built: {
    heading: "How each architect list is built",
    steps: builtSteps(["Brief", "You send the firm sectors, titles, sizes and locations you want, plus any firms to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Architects email list pricing",
    lead: "At 10,000 contacts, a architects email list works out to $19.90 per 1,000. You pay once, with no seats, no subscription and no credits.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the architects email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order an architect list",
  },
  prebuilt: {
    heading: "Prebuilt architect database or a list built to your brief",
    intro: "Architect contacts are sold as prebuilt databases and as lists researched for one order. Here is how the two differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can be enough when you want every architect in a broad category. When your product only fits specifiers at healthcare design firms, a list built to your brief keeps every row relevant. Comparing data platforms? Read [B2B data subscription or pay per list](/compare/b2b-data-subscriptions) for the comparison.",
  },
  useCases: {
    heading: "Who uses an architects email list",
    rows: [
      ["Building product makers", "Reach specification writers and project architects."],
      ["Lighting and furniture brands", "Reach design directors and interior designers."],
      ["Design software vendors", "Reach BIM managers and principals. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Staffing firms", "Reach principals who hire designers. See [recruitment lead lists](/for/recruitment)."],
    ],
    tipsHeading: "How to get replies from architects",
    tips: [
      "Name the project type they design in the first line.",
      "Lead with one thing they need for specs, such as test data or a detail drawing.",
      "Keep it short.",
      "Make one clear ask.",
      "Start with one follow up and test more on your own audience.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is an architects email list?", "An architects email list is a file of principals, project architects and specifiers at architecture firms with names, titles, verified business emails and firm details. Building product and software companies use it for outreach. Clean Rows builds each list fresh to the firm sectors and titles you choose."],
    ["Can I reach specification writers only?", "Yes. Ask for specification writers and technical directors as your title rule. Where a firm lists no specifier, we can add the project architect instead if you say so."],
    ["Do you include interior designers?", "Yes, if you ask. Interior design firms and interior teams inside architecture firms can be added as their own labeled group."],
    ["Can I reach architects who work on one project type?", "Yes. Name the project type, such as schools or healthcare buildings. We check each firm's own website for the projects it shows before adding contacts."],
    ["Can I split principals from project architects?", "Yes. Each row carries its exact job title and a label for the title group. You can write one message for principals and another for project staff."],
    ["How much does an architects email list cost?", "Your architects email list at 10,000 contacts is $199, paid once. 50,000 contacts cost $799 and 100,000 or more get a custom quote. There are no seats or subscriptions."],
  ],
  closing: {
    heading: "Get an architects email list sample built to your brief",
    body: "Send the firm sectors, titles and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.",
    crossLink: "Selling to the property side as well? Try the [real estate agents email list](/lists/real-estate-agents-email-list).",
  },
  preview: {
    heading: "How an architect list row is laid out",
    fileName: "architects_email_list.csv",
    rows: [
      ["YP", "Y•••• P•••••", "Principal · Residential architecture firm", "y•••••@••••••.com"],
      ["HM", "H•••• M•••••", "Project Architect · Healthcare design firm", "h•••••@••••••.com"],
      ["VP", "V•••• P•••••", "Specification Writer · Commercial architecture firm", "v•••••@••••••.com"],
      ["DV", "D•••• V•••••", "Design Director · Hospitality interiors", "d•••••@••••••.com"],
      ["SB", "S•••• B•••••", "BIM Manager · Multi discipline design firm", "s•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterTitles",
      id: "role-arch-offer",
      kicker: "BY OFFER",
      heading: "Which architect titles to ask for by what you sell",
      intro: "Match the title to your offer. Use this as a starting title map and adjust it.",
      columns: ["What you sell", "Titles to start with"],
      rows: [
        ["Building products", "Specification writers and project architects"],
        ["Lighting, furniture and finishes", "Design directors and interior designers"],
        ["Design software", "BIM managers and principals"],
        ["Business services", "Principals and practice managers"],
      ],
    },
    {
      at: "afterExtra",
      id: "role-arch-sector",
      kicker: "BY SECTOR",
      heading: "Architects email lists by firm sector",
      intro: "We check each firm's own website for the projects it shows before adding contacts.",
      subheading: "Sectors you can brief",
      columns: ["Sector", "What the firm designs", "What to say in your brief"],
      rows: [
        ["Residential", "Homes and multi family buildings", "Custom homes, multi family or both"],
        ["Commercial", "Offices, retail and mixed use", "Project types that count"],
        ["Healthcare", "Hospitals and clinics", "Whether to include planners"],
        ["Education", "Schools and campuses", "Which levels count"],
        ["Interiors", "Fit outs and interiors", "Whether to include interior designers"],
      ],
      close: ["One order can mix sectors. Tell us how to label each one so you can split the architects email list later."],
    },
  ],
  useCasesTable: {
    intro: "Building product makers, design brands, software vendors and staffing firms can brief the same kind of list with different titles and filters.",
    columns: ["Buyer type", "What you offer", "Titles to put in your brief", "Filters that matter"],
    rows: [
      ["Building product makers", "Products to specify", "Specifiers and project architects", "Firm sector"],
      ["Design brands", "Lighting and furniture", "Design directors", "Firm sector"],
      ["Software vendors", "Design and BIM tools", "BIM managers and principals", "Firm size"],
      ["Staffing firms", "Designers and architects", "Principals", "Location"],
    ],
    notes: ["Every contact is reached at a business email from public B2B sources. The architects email list holds no personal emails.", "See [lead lists for SaaS sales teams](/for/saas) or the [construction companies email list](/lists/construction-companies-email-list)."],
  },
  serviceSchema: serviceSchema(
    "Architects email list",
    "Architects email lists built fresh to the buyer's brief by firm sector, title, firm size and location from public B2B sources. Emails checked with two verification tools and every architects email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/architects-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/construction-companies-email-list", "Construction", "Owners, project managers and estimators."],
    ["/lists/real-estate-agents-email-list", "Real estate agents", "Agents, brokers and team leads."],
    ["/lists/business-owners-email-list", "Business owners", "Owners and founders of small businesses."],
  ],
});

// ---------------------------------------------------------------------------
// CSO email list (recruiters template)
// ---------------------------------------------------------------------------
rolePages.push({
  key: "cso",
  slug: "cso-email-list",
  meta: {
    title: "CSO Email List: 10,000 for $199 | Clean Rows",
    description:
      "CSO email list built to your brief: chief sales or chief security officers, you pick which, with verified business emails and LinkedIn URLs where found.",
    label: "CSO email list",
    serviceName: "CSO email list",
    audience: "Sales tech, security, training and services companies selling to chief sales or chief security officers",
  },
  hero: {
    title: "CSO email list",
    accent: "chief sales or chief security officers",
    intro:
      "A CSO email list from Clean Rows gives you chief sales officers or chief security officers at the companies you choose. CSO stands for both titles, so you pick which one you want in the brief. You can also order both as two labeled groups. Each CSO row has a verified business email and company details, plus LinkedIn URLs where found, delivered as a CSV or Google Sheet.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "cso_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["CS", "Chief Sales Officer"],
      ["SO", "Chief Security Officer"],
      ["VS", "SVP of Sales"],
    ],
    chips: ["Sales or security", "Labeled groups"],
  },
  sample: { heading: "Sample rows from a CSO email list", intro: "Real rows with emails and phone numbers masked. Every CSO email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every CSO contact list",
    intro: fieldsIntro,
    titleExample: "Chief Security Officer",
    titleNote: "Every row, checked against the CSO meaning you chose",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which titles a CSO email list can cover",
    intro:
      "The CSO title means different jobs at different companies. A chief sales officer leads revenue and the sales team. A chief security officer leads security, sometimes physical and cyber together. Many companies use other titles for the same job, so the title map matters more than usual. For the CSO email list, you choose the meaning and we match the titles to your brief before research starts.",
    rows: [
      ["Chief Sales Officer, Chief Revenue Officer", "Leads sales and revenue", "You sell sales tech, training or data"],
      ["SVP of Sales, EVP of Sales", "Runs the sales team below the CEO", "You sell to sales leaders at larger companies"],
      ["Chief Security Officer", "Leads physical and cyber security", "You sell security products or services"],
      ["CISO, Chief Information Security Officer", "Leads information security", "You sell cyber security tools"],
      ["VP of Security, Head of Security", "Runs security where there is no chief", "You sell to mid sized companies"],
      ["Director of Corporate Security", "Runs physical security and investigations", "You sell guarding, access control or risk services"],
    ],
    closing:
      "Tell us which meaning counts and whether close titles should be added. Each row is labeled with the group it belongs to.",
  },
  count: {
    heading: "How many CSO contacts can you get?",
    p1: "We do not sell a fixed CSO file, so there is no standard size. Which meaning you choose changes the count most, then whether close titles count. Adding chief revenue officers or CISOs widens the file more than adding locations.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "TWO MEANINGS",
    heading: "Chief sales officer or chief security officer: one brief, your choice",
    paragraphs: [
      "Sales tech vendors, sales trainers and data companies reach chief sales officers and chief revenue officers. They own the sales budget and the tools the team uses.",
      "Security vendors, guarding firms and risk consultants reach chief security officers and CISOs. They own security programs and the budget behind them.",
      "Selling to the sales leaders who report to the CSO? The [VP of Sales email list](/lists/vp-of-sales-email-list) covers VPs and heads of sales.",
    ],
  },
  filters: {
    heading: "CSO filters you set",
    rows: [
      ["CSO meaning", "Chief sales officer, chief security officer or both as labeled groups"],
      ["Close titles", "Chief revenue officer, SVP of Sales, CISO or VP of Security"],
      ["Industry", "The industries your offer fits"],
      ["Company size", "Set by employee band"],
      ["Location", "The areas where the companies are based"],
      ["Exclusions", "Current customers, open deals or companies to leave out"],
    ],
  },
  built: {
    heading: "How each CSO list is built",
    steps: builtSteps(["Brief", "You send the CSO meaning, close titles, industries, sizes and locations you want, plus any companies to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "CSO email list pricing",
    lead: "The 10,000 contact package works out to $19.90 per 1,000 contacts. You make one payment and never buy seats, credits or a plan.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the CSO email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a CSO list",
  },
  prebuilt: {
    heading: "Prebuilt CSO database or a list built to your brief",
    intro: "CSO contacts are sold as prebuilt databases and as lists researched for one order. Here is how the two differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can work when any title with CSO in it will do. When your offer only fits chief security officers at banks, a list built to your brief keeps the file on target. Comparing data platforms? See [B2B data subscription or pay per list](/compare/b2b-data-subscriptions).",
  },
  useCases: {
    heading: "Who uses a CSO email list",
    rows: [
      ["Sales tech vendors", "Reach chief sales and revenue officers. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Sales training firms", "Reach chief sales officers and SVPs of Sales."],
      ["Cyber security vendors", "Reach chief security officers and CISOs."],
      ["Physical security firms", "Reach chief security officers and corporate security directors."],
    ],
    tipsHeading: "How to get replies from CSOs",
    tips: [
      "Write a different message for sales and security leaders.",
      "Lead with one result they report on, such as win rate or incidents.",
      "Keep it short.",
      "Make one clear ask.",
      "Try one follow up, then test further steps on your own CSO contacts.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What does CSO mean on this list?", "CSO can mean chief sales officer or chief security officer. You pick which one in your brief. Both can also come as two labeled groups in one order. We match each row to the meaning you chose."],
    ["What is a CSO email list?", "A CSO email list is a file of chief sales officers or chief security officers with names, titles, verified business emails and company details. Sales tech and security companies use it for outreach. Clean Rows builds each CSO email list fresh to the meaning and filters you choose."],
    ["Can I add chief revenue officers or CISOs?", "Yes. Add them as close titles in your brief. Each CSO row is labeled so you can tell the exact title apart from the close ones."],
    ["Which CSO meaning fits a cyber security product?", "Choose chief security officer and add CISO as a close title. At many companies the CISO owns cyber security tools while the chief security officer also covers physical security."],
    ["Can I order chief sales officers at software companies only?", "Yes. Choose the chief sales meaning and set the industry to software. Add company size if you only sell to one band."],
    ["How much does a CSO email list cost?", "10,000 contacts on your CSO email list cost $199, paid once. Larger orders are $799 for 50,000 contacts, with a custom quote from 100,000. You never pay for seats or a subscription."],
  ],
  closing: {
    heading: "Get a CSO email list sample built to your brief",
    body: "Send the CSO meaning, industries and company sizes you want. Your free sample arrives within 24 hours, with no card, no call and no signup.",
    crossLink: "Selling to IT security buyers below the CSO? Try the [IT decision makers email list](/lists/it-decision-makers-email-list).",
  },
  preview: {
    heading: "How a CSO list row is laid out",
    fileName: "cso_email_list.csv",
    rows: [
      ["PV", "P•••• V•••••", "Chief Sales Officer · Software company", "p•••••@••••••.com"],
      ["TP", "T•••• P•••••", "Chief Revenue Officer · Logistics firm", "t•••••@••••••.com"],
      ["NG", "N•••• G•••••", "Chief Security Officer · Regional bank", "n•••••@••••••.com"],
      ["YE", "Y•••• E•••••", "CISO · Healthcare network", "y•••••@••••••.com"],
      ["EH", "E•••• H•••••", "Director of Corporate Security · Retail chain", "e•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterTitles",
      id: "role-cso-meaning",
      kicker: "SALES OR SECURITY",
      heading: "How the two CSO roles differ",
      intro: "Pick the meaning that matches what you sell. Use this as a starting title map and adjust it.",
      columns: ["", "Chief sales officer", "Chief security officer"],
      rows: [
        ["Owns", "Revenue and the sales team", "Physical and cyber security"],
        ["Close titles", "Chief revenue officer, SVP of Sales", "CISO, VP of Security"],
        ["Buys", "Sales tech, training and data", "Security tools, guarding and risk services"],
        ["Reports to", "Usually the CEO", "Usually the CEO or another C level leader"],
      ],
    },
    {
      at: "afterExtra",
      id: "role-cso-offer",
      kicker: "BY OFFER",
      heading: "Which CSO titles to ask for by what you sell",
      intro: "Match the meaning and titles to your offer.",
      subheading: "Starting title maps",
      columns: ["What you sell", "CSO meaning", "Titles to start with"],
      rows: [
        ["Sales engagement or CRM tools", "Chief sales officer", "CSO, CRO and SVP of Sales"],
        ["Sales training", "Chief sales officer", "CSO and SVP of Sales"],
        ["Cyber security tools", "Chief security officer", "CSO and CISO"],
        ["Guarding and access control", "Chief security officer", "CSO and corporate security directors"],
        ["Risk consulting", "Chief security officer", "CSO and VP of Security"],
      ],
      close: ["One order can hold both meanings. For the CSO email list, tell us how to label each group so you can split the file later."],
    },
  ],
  useCasesTable: {
    intro: "Sales tech vendors, trainers and security companies can brief the same kind of list with a different CSO meaning and filters.",
    columns: ["Buyer type", "What you offer", "Titles to put in your brief", "Filters that matter"],
    rows: [
      ["Sales tech vendors", "Sales software and data", "Chief sales and revenue officers", "Company size"],
      ["Sales trainers", "Training and coaching", "Chief sales officers", "Industry"],
      ["Cyber security vendors", "Security tools", "Chief security officers and CISOs", "Industry"],
      ["Physical security firms", "Guarding and access", "Chief security officers", "Location"],
    ],
    notes: ["All emails are work addresses from public B2B sources. The CSO email list holds no personal emails.", "See the [C level executives email list](/lists/c-level-executives-email-list) or the [CIO email list](/lists/cio-email-list)."],
  },
  serviceSchema: serviceSchema(
    "CSO email list",
    "CSO email lists of chief sales officers or chief security officers built fresh to the buyer's brief by meaning, close titles, industry, company size and location from public B2B sources. Emails checked with two verification tools and every CSO email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/cso-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/vp-of-sales-email-list", "VPs of Sales", "VPs of Sales, sales directors and heads of sales."],
    ["/lists/it-decision-makers-email-list", "IT decision makers", "CIOs, CTOs, IT directors and security heads."],
    ["/lists/c-level-executives-email-list", "C level executives", "CEO, CFO, COO, CMO, CTO and CIO in one list."],
  ],
});

// ---------------------------------------------------------------------------
// CDO email list (recruiters template)
// ---------------------------------------------------------------------------
rolePages.push({
  key: "cdo",
  slug: "cdo-email-list",
  meta: {
    title: "CDO Email List: 10,000 for $199 | Clean Rows",
    description:
      "CDO email list built to your brief: chief data or chief digital officers, you pick which, with verified business emails and LinkedIn URLs where found.",
    label: "CDO email list",
    serviceName: "CDO email list",
    audience: "Data, analytics, AI, software and consulting companies selling to chief data or chief digital officers",
  },
  hero: {
    title: "CDO email list",
    accent: "chief data or chief digital officers",
    intro:
      "A CDO email list from Clean Rows gives you chief data officers or chief digital officers at the companies you choose. CDO stands for both titles, so you pick which one you want in the brief. You can also order both as two labeled groups. Each row has a verified business email and company details, plus LinkedIn URLs where found, delivered as a CSV or Google Sheet.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "cdo_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["DO", "Chief Data Officer"],
      ["CD", "Chief Digital Officer"],
      ["VA", "VP of Data and Analytics"],
    ],
    chips: ["Data or digital", "Labeled groups"],
  },
  sample: { heading: "Sample rows from a CDO email list", intro: "Real rows with emails and phone numbers masked. Every CDO email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every CDO contact list",
    intro: fieldsIntro,
    titleExample: "Chief Data and Analytics Officer",
    titleNote: "Every row, checked against the CDO meaning you chose",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which titles a CDO email list can cover",
    intro:
      "The CDO title covers two different jobs. A chief data officer owns data strategy, governance and analytics. A chief digital officer owns digital products, channels and transformation. Some companies merge data with analytics or AI in one title, so the title map matters. You choose the meaning and we match the titles to your brief before research starts.",
    rows: [
      ["Chief Data Officer", "Owns data strategy and governance", "You sell data platforms or governance tools"],
      ["Chief Data and Analytics Officer", "Owns data plus analytics teams", "You sell analytics or BI tools"],
      ["Chief AI Officer, VP of Data Science", "Leads AI and machine learning work", "You sell AI platforms or services"],
      ["Chief Digital Officer", "Leads digital products and channels", "You sell digital platforms or agencies"],
      ["Chief Digital and Technology Officer", "Owns digital plus technology", "You sell transformation services"],
      ["VP of Digital, Head of Digital Transformation", "Runs digital programs where there is no chief", "You sell to mid sized companies"],
    ],
    closing:
      "Tell us which meaning counts and whether close titles should be added. Each row is labeled with the group it belongs to.",
  },
  count: {
    heading: "How many CDO contacts can you get?",
    p1: "We do not sell a fixed CDO file, so there is no standard size. Which meaning you choose changes the count most, then whether close titles count. Adding analytics or digital VPs widens the file more than adding locations.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "TWO MEANINGS",
    heading: "Chief data officer or chief digital officer: one brief, your choice",
    paragraphs: [
      "Data platform, governance and analytics vendors reach chief data officers. They own the data stack and the rules for how data is used.",
      "Digital agencies, ecommerce platforms and transformation consultants reach chief digital officers. They own digital products, channels and change programs.",
      "Selling to the technology leaders who work beside the CDO? The [CTO email list](/lists/cto-email-list) covers CTOs and heads of engineering.",
    ],
  },
  filters: {
    heading: "CDO filters you set",
    rows: [
      ["CDO meaning", "Chief data officer, chief digital officer or both as labeled groups"],
      ["Close titles", "Chief analytics officer, chief AI officer, VP of Data or VP of Digital"],
      ["Industry", "The industries your offer fits"],
      ["Company size", "Set by employee band"],
      ["Location", "The areas where the companies are based"],
      ["Exclusions", "Current customers, open deals or companies to leave out"],
    ],
  },
  built: {
    heading: "How each CDO list is built",
    steps: builtSteps(["Brief", "You send the CDO meaning, close titles, industries, sizes and locations you want, plus any companies to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "CDO email list pricing",
    lead: "Per 1,000 contacts, the 10,000 row CDO email list costs $19.90. Nothing renews and there are no seats or credits.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the CDO email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a CDO list",
  },
  prebuilt: {
    heading: "Prebuilt CDO database or a list built to your brief",
    intro: "CDO contacts are sold as prebuilt databases and as lists researched for one order. Here is how the two differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can be enough when any title with CDO in it will do. When your offer only fits chief data officers at insurers, a list built to your brief keeps every row relevant. Comparing data platforms? Compare the two in [B2B data subscription or pay per list](/compare/b2b-data-subscriptions).",
  },
  useCases: {
    heading: "Who uses a CDO email list",
    rows: [
      ["Data platform vendors", "Reach chief data officers. See [lead lists for SaaS sales teams](/for/saas)."],
      ["AI and analytics vendors", "Reach chief data and analytics officers."],
      ["Digital agencies", "Reach chief digital officers. See [lead lists for agencies](/for/agencies)."],
      ["Transformation consultants", "Reach chief digital officers and digital VPs."],
    ],
    tipsHeading: "How to get replies from CDOs",
    tips: [
      "Write a different message for data and digital leaders.",
      "Lead with one result they report on, such as data quality or digital revenue.",
      "Keep it short.",
      "Make one clear ask.",
      "One follow up is a safe start; test more with your CDO audience.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What does CDO mean on this list?", "CDO can mean chief data officer or chief digital officer. You pick which one in your brief. Both can also come as two labeled groups in one order. We match each row to the meaning you chose."],
    ["What is a CDO email list?", "A CDO email list is a file of chief data officers or chief digital officers with names, titles, verified business emails and company details. Data, AI and digital companies use it for outreach. Clean Rows builds each CDO email list fresh to the meaning and filters you choose."],
    ["Can I add chief analytics or chief AI officers?", "Yes. Add them as close titles in your brief. Each row is labeled so you can tell the exact title apart from the close ones."],
    ["Which CDO meaning fits a data platform?", "Choose chief data officer and add close titles such as chief data and analytics officer. Chief digital officers rarely own the data stack."],
    ["Can I reach CDOs at regulated companies only?", "Yes. Set the industries to banking, insurance or healthcare, for example. We check each company's industry before adding contacts."],
    ["How much does a CDO email list cost?", "A CDO email list of 10,000 contacts costs $199, paid once. For bigger campaigns, 50,000 contacts are $799 and 100,000 or more are quoted for your brief. No seat or subscription fees apply."],
  ],
  closing: {
    heading: "Get a CDO email list sample built to your brief",
    body: "Send the CDO meaning, industries and company sizes you want. Your free sample arrives within 24 hours, with no card, no call and no signup.",
    crossLink: "Selling to the data teams below the CDO? Try the [AI and machine learning professionals email list](/lists/ai-machine-learning-professionals-email-list).",
  },
  preview: {
    heading: "How a CDO list row is laid out",
    fileName: "cdo_email_list.csv",
    rows: [
      ["JL", "J•••• L•••••", "Chief Data Officer · Insurance carrier", "j•••••@••••••.com"],
      ["TN", "T•••• N•••••", "Chief Data and Analytics Officer · Retail chain", "t•••••@••••••.com"],
      ["CJ", "C•••• J•••••", "Chief Digital Officer · Consumer brand", "c•••••@••••••.com"],
      ["WC", "W•••• C•••••", "Chief AI Officer · Software company", "w•••••@••••••.com"],
      ["RT", "R•••• T•••••", "VP of Digital · Regional bank", "r•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterTitles",
      id: "role-cdo-meaning",
      kicker: "DATA OR DIGITAL",
      heading: "How the two CDO roles differ",
      intro: "Pick the meaning that matches what you sell. Use this as a starting title map and adjust it.",
      columns: ["", "Chief data officer", "Chief digital officer"],
      rows: [
        ["Owns", "Data strategy, governance and analytics", "Digital products, channels and change"],
        ["Close titles", "Chief analytics officer, chief AI officer", "Chief digital and technology officer, VP of Digital"],
        ["Buys", "Data platforms, governance and AI tools", "Digital platforms, agencies and consulting"],
        ["Works with", "CIO, CTO and analytics teams", "CMO, CTO and product teams"],
      ],
    },
    {
      at: "afterExtra",
      id: "role-cdo-offer",
      kicker: "BY OFFER",
      heading: "Which CDO titles to ask for by what you sell",
      intro: "Match the meaning and titles to your offer.",
      subheading: "Starting title maps",
      columns: ["What you sell", "CDO meaning", "Titles to start with"],
      rows: [
        ["Data platforms", "Chief data officer", "CDO and VP of Data"],
        ["Data governance tools", "Chief data officer", "CDO and chief data and analytics officer"],
        ["AI platforms", "Chief data officer", "CDO and chief AI officer"],
        ["Ecommerce and digital platforms", "Chief digital officer", "CDO and VP of Digital"],
        ["Transformation consulting", "Chief digital officer", "CDO and chief digital and technology officer"],
      ],
      close: ["One order can hold both meanings. Tell us how to label each group so you can split the file later."],
    },
  ],
  useCasesTable: {
    intro: "Data vendors, AI vendors, agencies and consultants can brief the same kind of list with a different CDO meaning and filters.",
    columns: ["Buyer type", "What you offer", "Titles to put in your brief", "Filters that matter"],
    rows: [
      ["Data platform vendors", "Data stack tools", "Chief data officers", "Company size"],
      ["AI vendors", "AI and analytics", "Chief data and AI officers", "Industry"],
      ["Digital agencies", "Digital builds", "Chief digital officers", "Industry"],
      ["Consultants", "Transformation programs", "Chief digital officers", "Company size"],
    ],
    notes: ["Contacts come with business emails taken from public B2B sources. The CDO email list holds no personal emails.", "See the [C level executives email list](/lists/c-level-executives-email-list) or the [CIO email list](/lists/cio-email-list)."],
  },
  serviceSchema: serviceSchema(
    "CDO email list",
    "CDO email lists of chief data officers or chief digital officers built fresh to the buyer's brief by meaning, close titles, industry, company size and location from public B2B sources. Emails checked with two verification tools and every CDO email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/cdo-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/cto-email-list", "CTOs", "CTOs, VPs of engineering and heads of engineering."],
    ["/lists/cio-email-list", "CIOs", "CIOs, VPs of IT and IT directors."],
    ["/lists/c-level-executives-email-list", "C level executives", "CEO, CFO, COO, CMO, CTO and CIO in one list."],
  ],
});

// ---------------------------------------------------------------------------
// Hospital CFO email list (recruiters template, healthcare copy rules)
// ---------------------------------------------------------------------------
rolePages.push({
  key: "hospital-cfo",
  slug: "hospital-cfo-email-list",
  meta: {
    title: "Hospital CFO Email List: 10,000 for $199 | Clean Rows",
    description:
      "Hospital CFO email list built to your brief: CFOs, VPs of finance and revenue cycle leaders at hospitals and health systems, with verified business emails.",
    label: "Hospital CFO email list",
    serviceName: "Hospital CFO email list",
    audience: "Revenue cycle, finance software, consulting and payments companies selling to hospital finance leaders",
  },
  hero: {
    title: "Hospital CFO email list",
    accent: "CFOs, VPs of finance and revenue cycle leaders",
    intro:
      "A hospital CFO email list from Clean Rows gives you the chief financial officers, VPs of finance, controllers and revenue cycle leaders at the hospitals and health systems you choose. You set the hospital types, sizes and finance roles. Each contact is researched fresh for your order. Each row has a verified business email and hospital details, plus LinkedIn URLs where found, delivered as a CSV or Google Sheet.",
    proof: "10,000 contacts for $199. One time. No seats.",
  },
  heroFile: {
    fileName: "hospital_cfo_email_list.csv",
    subline: "10,000 contacts · 10 field groups",
    rows: [
      ["CF", "Chief Financial Officer"],
      ["RC", "VP of Revenue Cycle"],
      ["CT", "Controller"],
    ],
    chips: ["Business emails only", "Finance roles"],
  },
  sample: { heading: "Sample rows from a hospital CFO email list", intro: "Real rows with emails and phone numbers masked. Every hospital CFO email list you order has these columns.", columns: SAMPLE_COLUMNS, rows: [] },
  fields: {
    heading: "What is in every hospital CFO contact list",
    intro: fieldsIntro,
    titleExample: "VP of Revenue Cycle",
    titleNote: "Every row, checked against your hospital finance title map",
    notIncluded: NOT_INCLUDED,
  },
  titleMap: {
    heading: "Which finance titles a hospital CFO email list can cover",
    intro:
      "Hospital finance runs through a few connected roles. The CFO owns the budget and reports to the CEO and board. Revenue cycle leaders own billing and collections, controllers run accounting and reimbursement leads handle payer contracts. Your brief sets the titles and we match each one before research starts.",
    rows: [
      ["Chief Financial Officer, SVP of Finance", "Owns the hospital or system budget", "You sell large finance programs or consulting"],
      ["VP of Finance, Director of Finance", "Runs finance below the CFO", "You sell finance software or services"],
      ["VP of Revenue Cycle, Director of Revenue Cycle", "Owns billing and collections", "You sell revenue cycle tools or services"],
      ["Controller, Director of Accounting", "Runs accounting and reporting", "You sell accounting or audit services"],
      ["Director of Reimbursement, Payer Contracting Director", "Handles payer contracts and reimbursement", "You sell contract or pricing tools"],
      ["Director of Patient Financial Services", "Runs patient billing teams", "You sell billing or payment tools"],
    ],
    closing:
      "Tell us which finance levels count. CFOs and revenue cycle leaders can come from one order with two title rules. Each row is labeled.",
  },
  count: {
    heading: "How many hospital CFO contacts can you get?",
    p1: "We do not sell a fixed file of hospital finance leaders, so there is no standard size. The finance levels and hospital types you choose change the count most. Health systems often run finance centrally, so one system can hold several finance leaders while a small hospital may have one CFO.",
    p2: COUNT_P2,
  },
  extra: {
    kicker: "HOSPITAL FINANCE",
    heading: "Hospital finance contacts for revenue cycle, software and consulting sellers",
    paragraphs: [
      "Revenue cycle companies reach VPs of revenue cycle and patient financial services directors. Finance software vendors reach CFOs and controllers.",
      "Consulting firms reach CFOs at hospitals and systems. Payments companies reach patient financial services leaders. Only business contact data from public B2B sources goes in the hospital CFO email list and removal requests are honored.",
      "Selling to finance leaders outside healthcare as well? The [CFO email list](/lists/cfo-email-list) covers CFOs and finance directors in every industry.",
    ],
  },
  filters: {
    heading: "Hospital finance filters you set",
    rows: [
      ["Finance level", "CFOs, VPs of finance, revenue cycle leaders, controllers or reimbursement leaders"],
      ["Hospital type", "General, teaching, children's, specialty or critical access hospitals"],
      ["Ownership", "Health systems, independent hospitals or both"],
      ["Hospital size", "Small community hospitals or large systems, set by employee band"],
      ["Location", "The areas the hospitals serve"],
      ["Exclusions", "Current customers, open deals or systems to leave out"],
    ],
  },
  built: {
    heading: "How each hospital CFO list is built",
    steps: builtSteps(["Brief", "You send the finance roles, hospital types, sizes and locations you want, plus any systems to leave out. A short form or an email to sales@cleanrowsdata.com is enough."]),
    delivery: DELIVERY_ROWS,
  },
  packages: {
    heading: "Hospital CFO email list pricing",
    lead: "The 10,000 contact package works out to $19.90 per 1,000 contacts. You make one payment and never buy seats, credits or a plan.",
    rows: PACKAGE_ROWS,
    note: "Every package has the same standard fields. If the hospital CFO email list misses the agreed brief, we rebuild it free or refund you. See the [B2B lead list pricing page](/pricing) for full package details.",
    cta: "Order a hospital CFO list",
  },
  prebuilt: {
    heading: "Prebuilt hospital CFO database or a list built to your brief",
    intro: "Hospital CFO contacts are sold as prebuilt databases and as lists researched for one order. Here is how the two differ.",
    rows: PREBUILT_ROWS,
    close: "A prebuilt database can work when you want every hospital finance contact in a broad category. When your offer only fits revenue cycle leaders at critical access hospitals, a list built to your brief keeps the file on target. Comparing data platforms? See [B2B data subscription or pay per list](/compare/b2b-data-subscriptions).",
  },
  useCases: {
    heading: "Who uses a hospital CFO email list",
    rows: [
      ["Revenue cycle companies", "Reach revenue cycle and patient financial services leaders."],
      ["Finance software vendors", "Reach CFOs and controllers. See [lead lists for SaaS sales teams](/for/saas)."],
      ["Consulting firms", "Reach CFOs at hospitals and health systems."],
      ["Payments companies", "Reach patient financial services leaders."],
    ],
    tipsHeading: "How to get replies from hospital CFOs",
    tips: [
      "Name their hospital type in the first line.",
      "Lead with one finance result, such as days in accounts receivable or denial rate.",
      "Keep it short.",
      "Make one clear ask.",
      "Try one follow up, then test further steps on your own hospital CFO contacts.",
    ],
  },
  sources: { heading: "Data sources and compliance", p1: SOURCES_P1, p2: SOURCES_P2 },
  faqs: [
    ["What is a hospital CFO email list?", "A hospital CFO email list is a file of hospital CFOs, VPs of finance and revenue cycle leaders with names, titles, verified business emails and hospital details. Revenue cycle, software and consulting companies use it for outreach. Clean Rows builds each hospital CFO email list fresh to the roles and hospital types you choose."],
    ["Can I reach revenue cycle leaders only?", "Yes. Ask for revenue cycle and patient financial services titles as your title rule. We leave CFOs and controllers out unless you add them."],
    ["Can I target health system CFOs only?", "Yes. Set ownership to health systems and the level to CFOs. We focus on system finance leaders and leave single hospitals out."],
    ["Do you include patient data?", "No. The list holds business contact data for hospital finance leaders, gathered from public B2B sources. It never holds patient data and we honor every removal request."],
    ["Can I reach finance leaders at health systems and their hospitals together?", "Yes. Order both levels as two labeled groups. System finance leaders and hospital finance leaders often buy for different budgets."],
    ["Do you include revenue cycle outsourcing firms?", "No, unless you ask. The list covers finance leaders inside hospitals and health systems. Firms that serve hospitals can be added as their own group."],
    ["How much does a hospital CFO email list cost?", "10,000 contacts on your hospital CFO email list cost $199, paid once. Larger orders are $799 for 50,000 contacts, with a custom quote from 100,000. You never pay for seats or a subscription."],
  ],
  closing: {
    heading: "Get a hospital CFO email list sample built to your brief",
    body: "Send the finance roles, hospital types and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.",
    crossLink: "Selling to the rest of the hospital leadership team? Try the [healthcare executives email list](/lists/healthcare-executives-email-list).",
  },
  preview: {
    heading: "How a hospital CFO list row is laid out",
    fileName: "hospital_cfo_email_list.csv",
    rows: [
      ["MV", "M•••• V•••••", "Chief Financial Officer · Community hospital", "m•••••@••••••.com"],
      ["RA", "R•••• A•••••", "VP of Revenue Cycle · Health system", "r•••••@••••••.com"],
      ["MW", "M•••• W•••••", "Controller · Teaching hospital", "m•••••@••••••.com"],
      ["ED", "E•••• D•••••", "Director of Reimbursement · Regional health system", "e•••••@••••••.com"],
      ["PG", "P•••• G•••••", "Director of Patient Financial Services · Children's hospital", "p•••••@••••••.com"],
    ],
  },
  tableSections: [
    {
      at: "afterTitles",
      id: "role-hcfo-offer",
      kicker: "BY OFFER",
      heading: "Which hospital finance titles to ask for by what you sell",
      intro: "Match the title to your offer. Use this as a starting title map and adjust it.",
      columns: ["What you sell", "Titles to start with"],
      rows: [
        ["Revenue cycle services", "VPs of revenue cycle and patient financial services directors"],
        ["Finance and planning software", "CFOs, VPs of finance and controllers"],
        ["Payer contract tools", "Reimbursement and payer contracting directors"],
        ["Finance consulting", "CFOs and VPs of finance"],
      ],
    },
    {
      at: "afterExtra",
      id: "role-hcfo-type",
      kicker: "BY HOSPITAL TYPE",
      heading: "Hospital CFO lists by hospital type",
      intro: "We check each hospital's own website for its type before adding contacts.",
      subheading: "Hospital types you can brief",
      columns: ["Hospital type", "How finance is set up", "What to say in your brief"],
      rows: [
        ["Health systems", "Central finance team over many hospitals", "System level, hospital level or both"],
        ["Teaching hospitals", "Large finance teams with research budgets", "Which finance levels count"],
        ["Community hospitals", "Small team led by the CFO", "Size band"],
        ["Critical access hospitals", "Often a CFO and a small team", "Whether to include them"],
        ["Children's hospitals", "Finance teams with their own payer mix", "Which finance levels count"],
      ],
      close: ["One order can mix hospital types. Tell us how to label each one so you can split the hospital CFO email list later."],
    },
  ],
  useCasesTable: {
    intro: "Revenue cycle companies, software vendors, consultants and payments companies can brief the same kind of list with different finance titles and filters.",
    columns: ["Buyer type", "What you offer hospitals", "Titles to put in your brief", "Filters that matter"],
    rows: [
      ["Revenue cycle companies", "Billing and collections", "Revenue cycle leaders", "Hospital size"],
      ["Software vendors", "Finance and planning tools", "CFOs and controllers", "Ownership"],
      ["Consultants", "Cost and margin programs", "CFOs", "Hospital type"],
      ["Payments companies", "Patient payments", "Patient financial services", "Hospital size"],
    ],
    notes: ["All emails are work addresses from public B2B sources. The hospital CFO email list holds no personal emails and no patient data.", "See the [hospitals email list](/lists/hospitals-email-list) or the [hospital CEO email list](/lists/hospital-ceo-email-list)."],
  },
  serviceSchema: serviceSchema(
    "Hospital CFO email list",
    "Hospital CFO email lists built fresh to the buyer's brief by finance role, hospital type, ownership and location from public B2B sources. Business emails only. Emails checked with two verification tools and every hospital CFO email list reviewed by a person. Delivered as a CSV or Google Sheet.",
    `${site}/lists/hospital-cfo-email-list`,
    "Growth: 10,000 contacts"
  ),
  related: [
    ["/lists/cfo-email-list", "CFOs", "CFOs, VPs of finance and finance directors."],
    ["/lists/healthcare-executives-email-list", "Healthcare executives", "Hospital and health system executives."],
    ["/lists/hospital-procurement-email-list", "Hospital procurement", "Purchasing, supply chain and materials leaders."],
  ],
});
