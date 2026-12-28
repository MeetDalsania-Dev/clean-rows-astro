// Build 21 B3: stronger text for 4 list pages. Applied on top of the page data in list-roles.ts,
// so list-roles.ts itself does not change. Each string in "map" replaces the same string in the page data.
import type { RolePage } from "../list-roles";
type Override = { plain: boolean; map: Record<string, string>; tables: NonNullable<RolePage["tableSections"]> };
const overrides: Record<string, Override> = {
  "vp-of-operations": {
    "plain": true,
    "map": {
      "Operations leadership titles change with company size and sector. A Head of Operations or Director of Operations at a growing company often owns the same workflow and vendor decisions as a VP of Operations at a larger business. You choose the titles and we match them to your brief before research starts.": "A plant group calls the role VP of operations, a software firm head of business operations and a clinic chain director of operations. Send the titles you see at your best customers.",
      "Tell us which rows of this table you want and whether site or regional directors count. We leave out titles you do not want, such as coordinators, supervisors and shift leads. A Head of Operations list for growing firms and a VP of Operations list for mid market companies can share one order with two title rules.": "Pick the rows that sign your contracts and say whether site or regional directors count. Titles you do not want stay out.",
      "We do not sell a fixed file, so there is no standard size. The number of contacts in your VP of Operations email list depends on how broad your ICP is: your title map, industries, company size and locations set the count.": "A VP of operations usually appears at companies with 100 staff or more. Census counted 95,531 companies with 100 to 499 staff and 21,685 with 500 or more in 2023. That is the pool for this list, before industry and location narrow it.",
      "A prebuilt file can be quicker when your ICP matches broad seller categories. If you sell to a specific slice, such as VPs of Operations and Directors of Operations at manufacturers or logistics companies, a list built to your brief keeps out rows that do not fit. Comparing with a seat based platform? See [per list vs per seat pricing compared](/compare/b2b-data-subscriptions).": "A prebuilt operations file mixes shift supervisors with officers. When you sell to VPs of operations at mid sized manufacturers, a list built to your brief keeps only those.",
      "Tell us the titles, industries, company size and locations you want. We send a free sample within 24 hours. No card, no call and no signup.": "Name the operations titles, size bands and industries. A free sample of VP rows comes back within a day, with no card and no call.",
      "A VP of Operations email list is a file of senior operations leaders, including VPs of Operations, Heads of Operations and Directors of Operations, with verified business emails and company details. Software vendors, logistics providers, consultants and agencies use it to reach buyers who own internal process and delivery budgets. Clean Rows researches each list fresh to the buyer's ICP.": "It is a file of VPs, heads and directors of operations at the companies you choose, with exact titles, business emails and company details. Logistics, software and service firms use it to reach the leader who runs daily operations.",
      "Buying business contact data from public B2B sources is legal in most places, while outreach laws govern how you email people. US rules require honest sender details, honest subjects, a postal address and a working opt out; in the UK and EU, GDPR also applies and outreach usually relies on legitimate interests with an easy opt out. This is general information, not legal advice.": "Buying business contact data is legal in most places. Outreach laws such as CAN SPAM and GDPR govern how you write, so name your company and honor every opt out.",
      "How do you verify the emails?": "Which industries have the most VPs of operations?",
      "Every business email passes two separate verification tools, duplicates are removed and a person reviews the file before delivery. Mobile numbers appear where a public source lists them and are marked per row, alongside company HQ phone numbers.": "BLS counts them with general and operations managers, 3.6 million jobs in 2025. Retail and professional services each held 12 percent, construction, wholesale and support services 7 percent each. Manufacturing has the most mid sized companies, where a VP of operations is common.",
      "You send roles, seniority, industries, company size, locations, target accounts and exclusions. A short form or an email to sales@cleanrowsdata.com is enough.": "You name the operations titles, size bands, industries and target accounts."
    },
    "tables": [
      {
        "at": "afterTitles",
        "id": "role-vpo-census",
        "kicker": "WHERE VPS OF OPERATIONS SIT",
        "heading": "Mid sized and large companies by sector",
        "intro": "A VP of operations is common from about 100 staff. These sectors hold the most companies of that size.",
        "columns": [
          "Sector",
          "Companies with 100 to 499 staff",
          "Companies with 500 or more staff"
        ],
        "rows": [
          [
            "Health care and social assistance",
            "18,779",
            "4,544"
          ],
          [
            "Manufacturing",
            "12,288",
            "4,235"
          ],
          [
            "Professional, scientific and technical services",
            "9,229",
            "3,965"
          ],
          [
            "Wholesale trade",
            "7,588",
            "3,368"
          ],
          [
            "Retail trade",
            "7,528",
            "2,295"
          ],
          [
            "Finance and insurance",
            "3,815",
            "1,852"
          ]
        ],
        "close": [
          "Source: [Census Statistics of U.S. Businesses 2023](https://www.census.gov/data/tables/2023/econ/susb/2023-susb-annual.html), United States, opened on 28 December 2026. Rows do not add up to the national totals.",
          "People: [BLS top executives](https://www.bls.gov/ooh/management/top-executives.htm) counted about 3.6 million general and operations manager jobs in 2025, with no separate count for VPs.",
          "What to do with it: health care has the most mid sized companies, mostly clinic and care groups. Logistics and plant suppliers should start with manufacturing and wholesale instead, where operations owns trucks, lines and stock."
        ]
      }
    ]
  },
  "cto": {
    "plain": true,
    "map": {
      "Technology leadership splits two ways. Software companies have a CTO and VPs of Engineering who build the product; other companies have a CIO or IT Director who runs internal systems. You pick the titles; we match them to your brief before any research.": "At a software firm the CTO builds the product with VPs of engineering. At a bank or retailer the CTO often runs infrastructure next to a CIO. Say which kind you sell to.",
      "Tell us which rows you want. We leave out the titles you do not want, such as developers, engineers, IT support staff and team leads. A Head of Engineering list for startups and a CTO list for larger software companies can be the same order with two title rules. For the person who runs internal IT see the [CIO email list](/lists/cio-email-list). Selling security products? At many companies the budget sits with a CISO or security chief, so see the [CSO contact list](/lists/cso-email-list). Selling payment or core banking software? Start with the [banking industry email list](/lists/banking-email-list).": "Pick the rows that sign your contracts. Developers, engineers and IT staff stay out unless you add them.",
      "We do not sell a fixed file, so there is no standard size. Software companies usually have a CTO while many other companies have a CIO or IT Director instead, so your title choices change the count more than for most roles.": "Most software firms are small. Census counted 14,430 software publishers with paid staff in 2023 and 11,343 had fewer than 20 staff, where the CTO is often a founder. Only 464 had 500 or more staff, with a full engineering leadership team.",
      "For the CTO email list, a prebuilt file can be quicker when your ICP matches the seller's categories exactly. If you sell to a specific slice, such as technology leaders at [fintech companies](/lists/fintech) with 50 to 500 staff, a list built to your brief means fewer wasted sends. Weighing a seat based data tool instead? See [per list vs per seat pricing compared](/compare/b2b-data-subscriptions).": "A prebuilt CTO file mixes founders of two person apps with officers of large firms. A list built to your brief keeps the size band you sell to.",
      "Tell us the titles, industries, company size and locations you want. We send a free sample within 24 hours. No card, no call and no signup.": "Name the technology titles, size bands and industries. A free CTO sample comes back within a day, with no card and no call.",
      "For the CTO email list, you send roles, seniority, industries, company size, locations, target accounts and exclusions. A short form or an email to sales@cleanrowsdata.com is enough.": "You name the technology titles, size bands, industries and target accounts.",
      "A CTO email list is a file of technology leaders, such as CTOs, VPs of Engineering and Heads of Engineering, with verified business emails, titles and company details. Developer tool companies, IT services firms and agencies use it to reach the people who approve technical spend. Clean Rows builds each CTO email list fresh to the buyer's ICP.": "It is a file of CTOs, VPs of engineering and heads of engineering at the companies you choose, with exact titles and business emails. Developer tool, cloud and security firms use it to reach the person who picks the stack.",
      "For one company, check the website, the engineering blog and the CTO's LinkedIn or GitHub profile, then guess the address from the company's email pattern and verify it before you send. For hundreds or thousands of technology leaders, a list built to your ICP saves days of research. Clean Rows delivers the 10,000 contact package in about 2 days.": "For one company, look at the team page, the engineering blog and the CTO's profile, then verify the address before you send. For hundreds of companies a list built to your brief saves the research.",
      "Verify it again if time has passed between delivery and your send, because people change jobs. Run the addresses through a verification tool before a large campaign and remove the ones that fail. Clean Rows checks every business email with two verification tools before delivery.": "Verify it again if time has passed between delivery and your send, because CTOs change jobs often after funding rounds and acquisitions. Every business email is verified before delivery, so a fresh file needs no extra check."
    },
    "tables": [
      {
        "at": "afterTitles",
        "id": "role-cto-bls",
        "kicker": "WHERE TECH LEADERS WORK",
        "heading": "Technology leaders and engineers by employer",
        "intro": "BLS counts the managers who lead technology and the developers below them. Their employers show where CTOs buy.",
        "columns": [
          "Employer",
          "Share of computer and information systems managers",
          "Share of software developers"
        ],
        "rows": [
          [
            "Computer systems design and related services",
            "19 percent",
            "29 percent"
          ],
          [
            "Finance and insurance",
            "13 percent",
            "11 percent"
          ],
          [
            "Information, including software publishers",
            "13 percent",
            "10 percent at software publishers"
          ],
          [
            "Management of companies",
            "10 percent",
            "6 percent"
          ],
          [
            "Manufacturing",
            "6 percent",
            "8 percent"
          ]
        ],
        "close": [
          "Sources: [BLS computer and information systems managers](https://www.bls.gov/ooh/management/computer-and-information-systems-managers.htm) (685,800 jobs in 2025, median $175,140) and [BLS software developers](https://www.bls.gov/ooh/computer-and-information-technology/software-developers.htm) (1,717,800 jobs, median $135,980), both opened on 28 December 2026. BLS has no separate count for CTOs.",
          "Companies: [Census Statistics of U.S. Businesses 2023](https://www.census.gov/data/tables/2023/econ/susb/2023-susb-annual.html) counted 14,430 software publishers and 129,126 computer systems design companies with paid staff in 2023.",
          "What to do with it: one developer in three works at an IT services firm, so tools that sell per seat should brief those firms by size. Finance is the largest buyer outside tech, so add banks and insurers if your product meets their rules."
        ]
      }
    ]
  },
  "pharmaceutical-sales-reps": {
    "plain": true,
    "map": {
      "Pharma sales teams have clear levels. Reps and territory managers sell in the field, district and regional managers lead those reps and sales training and operations leaders choose the tools and programs. You choose the roles and we match the titles to your brief before research starts.": "Reps and territory managers sell in the field, district managers coach them and sales operations buys the tools. Pick the level that signs your order.",
      "Tell us which rows you want and which therapy areas count. Medical science liaisons can be added as a separate rule. A rep list and a district manager list can come from one order with two title rules.": "Pick the rows and therapy areas. Medical science liaisons come in only as a separate rule.",
      "Match the role to your offer, because reps, managers and operations teams buy different things. Use this as a starting title map and adjust it to your brief.": "Each level below buys something different.",
      "CRM, data and sales enablement companies use the same list to reach sales operations leaders and the managers who run territories. Every contact is reached at a business email from public B2B sources and we honor removal requests.": "CRM, data and enablement firms use it to reach sales operations leaders and the managers who choose field tools.",
      "Some people cover several areas, so tell us how to treat them. You can add role, company type and location to any area.": "A rep who covers two therapy areas is kept once. Tell us which area wins.",
      "A prebuilt database can be enough when you want every rep in a broad category. When your offer only suits district managers in one therapy area, a list built to your brief keeps every row relevant. Not sure a list suits you better than a platform? Our page on [subscription or pay per list](/compare/b2b-data-subscriptions) sets out the trade offs.": "A prebuilt rep file mixes device, lab and drug reps with former reps. When your offer suits oncology district managers, a list built to your brief keeps only those.",
      "Training companies, recruiters, CRM companies and data providers can all brief the same kind of list with different roles and filters.": "Each seller below needs a different level of the field team.",
      "Send the roles, therapy areas, company sizes and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.": "Name the levels, therapy areas and company types. A free sample of pharma sales rows comes back within a day, with no card and no call.",
      "You send the roles, therapy areas, company types and sizes, locations and any companies to leave out. A short form or an email to sales@cleanrowsdata.com is enough.": "You name the levels, therapy areas, company types and territories.",
      "A pharmaceutical sales representatives email list is a file of pharma and biotech sales reps, territory managers and district managers with names, titles, verified business emails and company details. Sales training, recruiting and CRM companies use it for outreach. Clean Rows builds each list fresh to the roles and therapy areas you choose.": "It is a file of pharma and biotech sales reps, territory managers, district managers and sales operations leaders, with exact titles and business emails. Recruiters, trainers and software firms use it to reach the field team.",
      "Each pharmaceutical sales representatives email list is researched when you order, not pulled from a stored file. Two verification tools check each email and a person reads the pharmaceutical sales representatives email list before it ships. Reps move between companies, so plan to use the list soon after it arrives.": "Each list is researched when you order, so a rep who moved to another company after a launch is not in the file. Every business email is verified before delivery."
    },
    "tables": [
      {
        "at": "afterTitles",
        "id": "role-psr-cms",
        "kicker": "WHAT THE FIELD TEAM SPENDS",
        "heading": "Industry payments to clinicians in 2025",
        "intro": "CMS publishes what drug and device makers pay to doctors and teaching hospitals. It shows how large the field effort is that reps carry.",
        "columns": [
          "What CMS reported for 2025",
          "Figure"
        ],
        "rows": [
          [
            "Total payments and ownership interests",
            "$14.67 billion"
          ],
          [
            "General payments, such as meals and speaking fees",
            "$3.92 billion"
          ],
          [
            "Research payments",
            "$9.50 billion"
          ],
          [
            "Records published",
            "17.07 million"
          ],
          [
            "Physicians who received payments",
            "667,898"
          ],
          [
            "Companies making payments",
            "1,833"
          ]
        ],
        "close": [
          "Source: [CMS Open Payments](https://www.cms.gov/OpenPayments/Data), program year 2025 data published in 2026, opened on 28 December 2026. Open Payments covers drug and device makers together.",
          "People: [BLS wholesale and manufacturing sales representatives](https://www.bls.gov/ooh/sales/wholesale-and-manufacturing-sales-representatives.htm) counted 292,000 sales rep jobs for technical and scientific products in 2025, the group that holds pharma reps, with a median pay of $104,920. [Census Statistics of U.S. Businesses 2023](https://www.census.gov/data/tables/2023/econ/susb/2023-susb-annual.html) counted 2,255 drug makers with paid staff in 2023.",
          "What to do with it: general payments are the part reps influence most. Sales training and compliance sellers should write to sales operations at the companies that pay most, then to district managers."
        ]
      }
    ]
  },
  "it-decision-makers": {
    "plain": true,
    "map": {
      "Your own account list to build from, plus customers or domains to leave out": "Accounts to build from and domains to skip",
      "You send the IT roles, industries, company size and locations, plus any accounts to include or leave out. A short form or an email to sales@cleanrowsdata.com is enough.": "You name the IT roles, industries, size bands and target accounts.",
      "An IT decision makers email list is a file of the people who approve and shape IT purchases, such as CIOs, CTOs, VPs of IT, IT Directors and heads of infrastructure and security, with verified business emails and company details. Vendors of software, security and IT services use it to reach the whole buying group. Clean Rows builds each list fresh to your brief.": "It is a file of the people who approve and shape IT purchases, such as CIOs, CTOs, IT directors, security heads and infrastructure managers. You get exact titles, business emails and company details. Software and service firms use it to reach the buying group.",
      "Can I get a free sample first?": "How many IT managers are there in the US?",
      "Yes. Send the roles, industries and company sizes you want and a free sample built to that brief arrives within 24 hours, with no card, call or signup.": "BLS counted 685,800 computer and information systems manager jobs in 2025, with a median pay of $175,140. Below them work 323,600 network and systems administrators and 192,900 information security analysts. Finance and insurance employed 17 percent of the security analysts."
    },
    "tables": [
      {
        "at": "afterTitles",
        "id": "role-itdm-bls",
        "kicker": "THE IT BUYING GROUP",
        "heading": "IT roles that approve, test or block a purchase",
        "intro": "BLS counts each part of the buying group. Use the numbers to decide how many contacts per company to ask for.",
        "columns": [
          "Role in the deal",
          "BLS group",
          "Jobs 2025",
          "Median pay May 2025"
        ],
        "rows": [
          [
            "Approves the budget",
            "Computer and information systems managers",
            "685,800",
            "$175,140"
          ],
          [
            "Runs the systems",
            "Network and computer systems administrators",
            "323,600",
            "$99,130"
          ],
          [
            "Can block on risk",
            "Information security analysts",
            "192,900",
            "$129,180"
          ],
          [
            "Builds and tests",
            "Software developers",
            "1,717,800",
            "$135,980"
          ]
        ],
        "close": [
          "Sources: [BLS computer and information systems managers](https://www.bls.gov/ooh/management/computer-and-information-systems-managers.htm), [BLS network and computer systems administrators](https://www.bls.gov/ooh/computer-and-information-technology/network-and-computer-systems-administrators.htm), [BLS information security analysts](https://www.bls.gov/ooh/computer-and-information-technology/information-security-analysts.htm) and [BLS software developers](https://www.bls.gov/ooh/computer-and-information-technology/software-developers.htm), all opened on 28 December 2026. BLS counts jobs, not companies.",
          "Companies: [Census Statistics of U.S. Businesses 2023](https://www.census.gov/data/tables/2023/econ/susb/2023-susb-annual.html) counted 21,685 companies with 500 or more staff in 2023, where all four roles usually exist. Schools and local government employ 21 percent of systems administrators, a buyer group many sellers miss.",
          "What to do with it: for security products put the security lead next to the IT manager, because the analyst can stop the deal. For infrastructure, add administrators at schools and public bodies."
        ]
      }
    ]
  }
};
const walk = (v: unknown, m: Record<string, string>): unknown => {
  if (typeof v === "string") return m[v] ?? v;
  if (Array.isArray(v)) return v.map((x) => walk(x, m));
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x, m)]));
  return v;
};
export const b21b3 = (page: RolePage): RolePage => {
  const o = overrides[page.key];
  if (!o) return page;
  const next = walk(page, o.map) as RolePage;
  if (o.plain) next.plain = true;
  next.tableSections = [...o.tables, ...(next.tableSections ?? [])];
  return next;
};
