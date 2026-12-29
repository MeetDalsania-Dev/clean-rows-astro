// Build 27 B2: stronger text for 8 list pages. Applied on top of the page data in list-roles.ts,
// so list-roles.ts itself does not change. Each string in "map" replaces the same string in the page data.
import type { RolePage } from "../list-roles";
type Override = { plain: boolean; atEnd: boolean; map: Record<string, string>; tables: NonNullable<RolePage["tableSections"]> };
const overrides: Record<string, Override> = {
  "printing-industry": {
    "plain": true,
    "map": {
      "Source: [Census firm tables](https://www.census.gov/data/tables/2023/econ/susb/2023-susb-annual.html), Statistics of U.S. Businesses 2023, read on 28 December 2026. Source area: United States. Census counts businesses with paid staff, so owners who work alone are not in it.": "Company counts: [Census business tables for 2023](https://www.census.gov/data/tables/2023/econ/susb/2023-susb-annual.html), opened on 29 December 2026. Print shops run by one person without staff are left out.",
      "You send the print types, titles, company size, locations and exclusions. A short form or an email to sales@cleanrowsdata.com is enough.": "You name the print types, such as labels or wide format, plus the titles, shop sizes and states.",
      "Send the print types, titles, company size and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.": "Name the print types and states. Printer rows for that brief come back by the next working day, free."
    },
    "tables": [
      {
        "at": "afterExtra",
        "id": "role-prt-bls",
        "kicker": "JOBS MONTH BY MONTH",
        "heading": "Printing jobs in 2026, from the BLS monthly count",
        "intro": "BLS counts jobs in printing every month. A slow decline means owners watch costs and staff closely.",
        "columns": [
          "Month",
          "Printing jobs (thousands, seasonally adjusted)"
        ],
        "rows": [
          [
            "August 2026",
            "337.9"
          ],
          [
            "September 2026",
            "336.5"
          ],
          [
            "October 2026",
            "335.5 (preliminary)"
          ],
          [
            "November 2026",
            "335.0 (preliminary)"
          ]
        ],
        "close": [
          "Source: [BLS printing and related support activities](https://www.bls.gov/iag/tgs/iag323.htm), data extracted on 18 December 2026 and opened on 29 December 2026. The last two months are preliminary and can change. BLS counts jobs, not companies.",
          "What to do with it: with jobs falling slowly, printers buy what saves labor. Lead with hours saved per job for automation, software and finishing equipment, not with growth."
        ]
      }
    ],
    "atEnd": false
  },
  "insurance-agents": {
    "plain": true,
    "map": {
      "Insurance agent, producer and agency owner email lists built fresh to the buyer's brief by role, line of business, agency size and location from public B2B sources. Emails checked with two verification tools and every insurance agents email list reviewed by a person. Delivered as a CSV or Google Sheet.": "Insurance agent, producer and agency owner email lists built fresh to the buyer's brief by role, line of business, agency size and location. Every business email is verified before delivery. Delivered as a CSV or Google Sheet.",
      "Who buys depends on the size of the agency and what you sell. At a small agency the owner decides everything, while larger agencies have producers who sell and managers who run systems and carrier relationships. For the insurance agents email list, your brief sets the roles and we match the titles before research starts.": "The owner buys at small agencies. At large brokers an operations leader buys for many producers.",
      "Match the role to the size of the agency, because the person who buys changes as an agency grows. Treat it as a first draft of your title rules and change it to suit what you sell.": "Start from the agency size below and adjust it to your offer.",
      "We do not sell a fixed file of agents, so there is no standard size. Line of business and agency size change the count most: commercial lines agency owners in a few areas return far fewer rows than every personal lines agent across a large region.": "Census counted 117,921 agencies with paid staff in 2023. Most have fewer than 5 staff.",
      "A prebuilt database can be enough when you want every agent in a broad region. When your offer only suits commercial lines agencies of a certain size, a list built to your brief keeps every row relevant. Thinking about a data platform instead? See [B2B data subscriptions compared with a list you pay for once](/compare/b2b-data-subscriptions).": "A prebuilt agent file mixes captive agents, call center staff and independent owners. When your offer suits owners of independent agencies, a list built to your brief keeps only those. See [B2B data subscriptions compared with a list you pay for once](/compare/b2b-data-subscriptions).",
      "Send the roles, lines of business, agency sizes and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.": "Name the lines of business, agency sizes and states. Agent rows for that brief come back by the next working day, free.",
      "An insurance agents email list is a file of independent agents, agency owners and producers with names, titles, verified business emails and agency details. Carriers, wholesalers and insurtech companies use it for outreach. Clean Rows builds each list fresh to the roles and lines of business you choose.": "It is a file of agents, agency owners and producers at agencies and brokerages, with titles, business emails and lines written. Carriers and software firms use it.",
      "Do you include mobile numbers?": "Do most insurance agents work for agencies?",
      "Yes, where one is found in public sources. Mobile numbers are included where a public source lists one and each one is marked. Every row also has the agency phone where one is listed.": "Yes. BLS says 63 percent of the 572,600 insurance sales agents work for agencies and brokerages. 12 percent are self employed.",
      "We research the insurance agents email list after you order instead of exporting an old file. Each address is verified twice and the insurance agents email list gets a human review before delivery.": "We research the list after you order, so a producer who moved to another agency is not in the file. Every business email is verified before delivery."
    },
    "tables": [
      {
        "at": "afterTitles",
        "id": "role-ins-b27",
        "kicker": "AGENCIES AND AGENTS",
        "heading": "Insurance agencies by size and where agents work",
        "intro": "Census counts agencies, BLS counts agents.",
        "columns": [
          "What is counted",
          "Figure",
          "Source"
        ],
        "rows": [
          [
            "Insurance agency and brokerage companies",
            "117,921",
            "Census 2023"
          ],
          [
            "Of those, fewer than 5 staff",
            "88,137",
            "Census 2023"
          ],
          [
            "Companies with 500 or more staff",
            "373",
            "Census 2023"
          ],
          [
            "Offices run by those 373 companies",
            "10,769",
            "Census 2023"
          ],
          [
            "Insurance sales agent jobs",
            "572,600",
            "BLS 2025"
          ],
          [
            "Share at agencies and brokerages",
            "63 percent",
            "BLS 2025"
          ],
          [
            "Share self employed",
            "12 percent",
            "BLS 2025"
          ]
        ],
        "close": [
          "Sources: [Census Statistics of U.S. Businesses 2023](https://www.census.gov/data/tables/2023/econ/susb/2023-susb-annual.html) and [BLS insurance sales agents](https://www.bls.gov/ooh/sales/insurance-sales-agents.htm), both opened on 29 December 2026. Agents who work alone are missing from Census.",
          "What to do with it: for agency software and carrier appointments, brief owners of agencies with 5 to 99 staff. For training and recruiting, write to the 373 large brokers, because they run more than 10,000 offices."
        ]
      }
    ],
    "atEnd": false
  },
  "restaurant": {
    "plain": true,
    "map": {
      "All emails are work addresses from public B2B sources. The restaurant email list holds no consumer emails.": "All emails are work addresses. The restaurant email list holds no consumer emails.",
      "Restaurant email lists of owners, operators and managers built fresh to the buyer's brief by restaurant type, ownership, role and location from public B2B sources. No consumer emails. Emails checked with two verification tools and every restaurant email list reviewed by a person. Delivered as a CSV or Google Sheet.": "Restaurant email lists of owners, operators and managers built fresh to the buyer's brief by restaurant type, ownership, role and location. No consumer emails. Every business email is verified before delivery. Delivered as a CSV or Google Sheet.",
      "Who buys depends on the size of the restaurant. At an independent restaurant the owner decides most things. At a restaurant group, operations leaders choose systems, chefs choose food and equipment and purchasing teams run supplier contracts. Your brief sets the roles and we match the titles before research starts.": "At an independent restaurant the owner or chef buys almost everything. Groups add a director of operations and a purchasing lead who set suppliers for every site.",
      "Match the role to your offer. Use this as a starting title map and adjust it.": "Owners, chefs and operations leads each buy something different.",
      "We do not sell a fixed restaurant file, so there is no standard size. The restaurant types and roles you choose change the count most. Adding independent restaurants to a brief for restaurant groups widens the file more than adding locations.": "Restaurants are many and mostly single sites. Census counted 227,277 full service restaurant companies with paid staff in 2023 and 258,626 restaurants. The 620 largest companies ran 23,633 of them. BLS counted 344,300 food service manager jobs in 2025, 31 percent self employed.",
      "One order can mix restaurant types. Tell us how to label each one so you can split the file later.": "A group that runs both a steakhouse and a fast casual brand can sit in two groups. Tell us which label wins.",
      "A prebuilt database can work when you want every restaurant contact in a broad category. When your offer only fits operations leaders at franchise groups, a list built to your brief keeps the file on target. Comparing data platforms? See [B2B data subscriptions compared with a list you pay for once](/compare/b2b-data-subscriptions).": "A prebuilt restaurant file is mostly general phone numbers. When your offer suits operations directors at groups with five or more sites, a list built to your brief names them. See [B2B data subscriptions compared with a list you pay for once](/compare/b2b-data-subscriptions).",
      "Suppliers, software vendors, equipment makers and agencies can brief the same kind of list with different roles and filters.": "Each seller below needs a different person in the restaurant.",
      "Send the restaurant types, ownership and roles you want. Your free sample arrives within 24 hours, with no card, no call and no signup.": "Name the restaurant types, group size and states. Restaurant rows for that brief come back by the next working day, free.",
      "A restaurant email list is a file of restaurant owners, operators and managers with names, titles, verified business emails and restaurant details. Suppliers, software vendors and services companies use it for outreach. Clean Rows builds each list fresh to the restaurant types and roles you choose.": "It is a file of restaurant owners, operators, general managers and chefs, with exact titles, business emails and restaurant details. Food suppliers, software firms and equipment makers use it to reach the people who order."
    },
    "tables": [
      {
        "at": "afterTitles",
        "id": "role-rest-b27",
        "kicker": "RESTAURANTS AND MANAGERS",
        "heading": "Full service restaurants by size and who manages them",
        "intro": "Census counts the restaurants. BLS counts the managers who run them.",
        "columns": [
          "What is counted",
          "Figure",
          "Source"
        ],
        "rows": [
          [
            "Full service restaurant companies",
            "227,277",
            "Census 2023"
          ],
          [
            "Restaurants",
            "258,626",
            "Census 2023"
          ],
          [
            "Companies with fewer than 20 staff",
            "158,913",
            "Census 2023"
          ],
          [
            "Companies with 500 or more staff",
            "620",
            "Census 2023"
          ],
          [
            "Restaurants run by those 620 companies",
            "23,633",
            "Census 2023"
          ],
          [
            "Food service manager jobs",
            "344,300",
            "BLS 2025"
          ],
          [
            "Share of managers who are self employed",
            "31 percent",
            "BLS 2025"
          ]
        ],
        "close": [
          "Sources: [Census Statistics of U.S. Businesses 2023](https://www.census.gov/data/tables/2023/econ/susb/2023-susb-annual.html) and [BLS food service managers](https://www.bls.gov/ooh/management/food-service-managers.htm), both opened on 29 December 2026. Census counts full service restaurants only here, not fast food or bars. BLS counts managers in all food service.",
          "What to do with it: one food service manager in three is self employed, so at most independent restaurants the manager is the owner. For chains, write to the operations director of the 620 large groups, who set suppliers for 23,633 sites."
        ]
      }
    ],
    "atEnd": false
  },
  "notary-signing-agents": {
    "plain": true,
    "map": {
      "Notary signing agent, mobile notary and notary business email lists built fresh to the buyer's brief by role, signing focus, business size and location from public B2B sources. Emails checked with two verification tools and every notary signing agents email list reviewed by a person. Delivered as a CSV or Google Sheet.": "Notary signing agent, mobile notary and notary business email lists built fresh to the buyer's brief by role, signing focus, business size and location. Every business email is verified before delivery. Delivered as a CSV or Google Sheet.",
      "Most notaries work alone or run a small business, so the person you email is usually the person who decides. What changes is the work they do: loan signings, general mobile work or apostille and document services. You pick the roles; we match the titles to your brief before any research.": "Most signing agents work alone, so the person you email decides. Signing services and title companies are the exception: they hire agents and buy tools for many people.",
      "Tell us which rows you want and whether general notaries without signing work count. Many notaries hold more than one of these titles, so we match on the title and the services each business lists. A loan signing agent list and an apostille business list can come from one order with two title rules.": "Pick who you sell to: agents themselves or the companies that hire them. General notaries without signing work stay out unless you ask.",
      "Match the role to your offer, because notaries who do different work buy different things. Use this as a starting title map and adjust it to your brief.": "Agents, signing services and title offices each buy different things.",
      "A prebuilt database can be enough when you want every notary in a broad area. When your offer only suits loan signing agents in the places you close loans, a list built to your brief keeps every row relevant. Weighing a data platform instead? Compare the two in [B2B data subscriptions compared with a list you pay for once](/compare/b2b-data-subscriptions).": "A state notary roll lists every commissioned notary, most of whom never do a loan signing. A list built to your brief keeps the agents who show signing work. Weighing a data platform? See [subscription or pay per list](/compare/b2b-data-subscriptions).",
      "Send the roles, signing focus and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.": "Name the signing focus and the states. Signing agent rows for that brief come back by the next working day, free.",
      "Yes, when public sources show one. A row gets a mobile only when a public source shows one and that row is marked. Every row also has the business phone where one is listed.": "Yes, where one is found. Rows with a mobile are marked. Every row also has the business phone where one is listed.",
      "A notary signing agents email list is a file of mobile notaries, loan signing agents and notary business owners with names, titles, verified business emails and business details. Title companies, signing services and notary software sellers use it for outreach. Clean Rows builds each notary signing agents email list fresh to the roles and areas you choose.": "It is a file of mobile notaries, loan signing agents and the owners of signing services, with business emails and the areas they serve. Title companies, lenders and training firms use it to reach agents who do loan closings.",
      "We research the notary signing agents email list after you order instead of exporting an old file. Every business email passes two verification tools and a person reviews the notary signing agents email list before delivery.": "We research the list after you order, so agents who stopped signing are not in the file. Every business email is verified before delivery."
    },
    "tables": [
      {
        "at": "afterTitles",
        "id": "role-nsa-b27",
        "kicker": "WHO HIRES SIGNING AGENTS",
        "heading": "The companies behind loan signings",
        "intro": "No official count of signing agents exists, because states commission notaries one by one. These counts show who sends the work.",
        "columns": [
          "Who hires agents",
          "Figure",
          "Source"
        ],
        "rows": [
          [
            "Title abstract and settlement offices (companies)",
            "6,617",
            "Census 2023"
          ],
          [
            "Their offices",
            "9,825",
            "Census 2023"
          ],
          [
            "Direct title insurance carriers (companies)",
            "960",
            "Census 2023"
          ],
          [
            "Their offices",
            "3,926",
            "Census 2023"
          ],
          [
            "Lenders that reported 2025 mortgage data",
            "4,782",
            "FFIEC 2026"
          ]
        ],
        "close": [
          "Sources: [Census Statistics of U.S. Businesses 2023](https://www.census.gov/data/tables/2023/econ/susb/2023-susb-annual.html) and [FFIEC 2025 HMDA data release](https://www.ffiec.gov/news/press-releases/2026/an-06-23), both opened on 29 December 2026. Census counts firms with paid staff. FFIEC counts lenders that report under HMDA, not the number of loans or signings.",
          "What to do with it: title and settlement offices are clustered in Florida and Texas, so signing agents there have the most possible clients. Training and supply firms should sell to agents in those states first. Signing services should pitch the 6,617 title firms."
        ]
      }
    ],
    "atEnd": false
  },
  "hotels": {
    "plain": true,
    "map": {
      "Hotel email lists built fresh to the buyer's brief by property type, independent or chain, property size and location from public B2B sources. Emails checked with two verification tools and every hotel email list reviewed by a person. Delivered as a CSV or Google Sheet.": "Hotel email lists built fresh to the buyer's brief by property type, independent or chain, property size and location. Every business email is verified before delivery. Delivered as a CSV or Google Sheet.",
      "Tell us which rows you want and whether you need one contact per hotel or several. We leave out front desk, kitchen and housekeeping staff unless you ask for them. A general manager list for independent hotels and a group executive list for chains can come from one order with two title rules.": "Pick the hotel roles that buy from you and say whether you want one contact per hotel or several. Front desk staff stay out.",
      "We research every hotel list to your brief, so there is no standard size. Property type sets most of the count: a brief for independent boutique hotels in a few regions is much smaller than one for every chain property across a wide area.": "Hotels are fewer than restaurants but larger. Census counted 44,704 hotel and motel companies with paid staff in 2023 and 55,895 properties. The 415 largest ran 8,932 of them. BLS counted 54,800 lodging manager jobs in 2025, so many hotels share a manager or are run by the owner.",
      "Hotel teams change often, so a general manager in a prebuilt database may have moved on. A list built to your brief is researched after you order, so it reflects the team at each property at that point. Comparing with a data platform? Our page on [subscription or pay per list](/compare/b2b-data-subscriptions) sets out the trade offs.": "General managers move between properties of a brand often. A file researched after you order shows who runs the hotel today. Not sure which one costs less? See [data subscription or pay per list](/compare/b2b-data-subscriptions).",
      "A hotel email list is a file of hotel decision makers, such as general managers, directors of sales, revenue managers and owners, with verified business emails and property details. Hotel software companies, hospitality suppliers and event companies use it for outreach. Clean Rows builds each list fresh to the property types and locations you choose.": "It is a file of general managers, directors of sales, revenue managers and owners at hotels, with exact titles, business emails and property details. Suppliers, software firms and agencies use it to reach the people who run each property.",
      "Every business email passes two separate verification tools. A person then checks titles and properties against your brief before delivery.": "Every business email is verified before delivery. Shared front desk inboxes are left out unless you ask for them."
    },
    "tables": [
      {
        "at": "afterTitles",
        "id": "role-hotel-b27",
        "kicker": "HOTELS AND MANAGERS",
        "heading": "Hotels by size and who manages them",
        "intro": "Census counts the hotel companies and properties. BLS counts the managers.",
        "columns": [
          "What is counted",
          "Figure",
          "Source"
        ],
        "rows": [
          [
            "Hotel and motel companies",
            "44,704",
            "Census 2023"
          ],
          [
            "Properties",
            "55,895",
            "Census 2023"
          ],
          [
            "Companies with fewer than 5 staff",
            "15,688",
            "Census 2023"
          ],
          [
            "Companies with 500 or more staff",
            "415",
            "Census 2023"
          ],
          [
            "Properties run by those 415 companies",
            "8,932",
            "Census 2023"
          ],
          [
            "Lodging manager jobs",
            "54,800",
            "BLS 2025"
          ],
          [
            "Share self employed",
            "21 percent",
            "BLS 2025"
          ]
        ],
        "close": [
          "Sources: [Census Statistics of U.S. Businesses 2023](https://www.census.gov/data/tables/2023/econ/susb/2023-susb-annual.html) and [BLS lodging managers](https://www.bls.gov/ooh/management/lodging-managers.htm), both opened on 29 December 2026. Census leaves out casino hotels and owners who run a motel without staff. BLS counts manager jobs, not properties.",
          "What to do with it: there are far fewer lodging managers than hotels, so at small motels the owner is the buyer. For brand wide deals, write to management companies among the 415 large firms, which run 8,932 properties."
        ]
      }
    ],
    "atEnd": false
  },
  "construction-companies": {
    "plain": true,
    "map": {
      "Construction company owner, project manager, estimator and operations leader email lists built fresh to the buyer's brief by role, trade, company size and location from public B2B sources. Emails checked with two verification tools and every construction companies email list reviewed by a person. Delivered as a CSV or Google Sheet.": "Construction company owner, project manager, estimator and operations leader email lists built fresh to the buyer's brief by role, trade, company size and location. Every business email is verified before delivery. Delivered as a CSV or Google Sheet.",
      "Who buys at a contractor depends on what you sell. Owners sign off large purchases, estimators choose suppliers at bid time, project managers run the job and operations leaders own equipment, safety and systems. The roles come from you and we match the titles to your brief before research begins.": "Owners sign trucks and software. Estimators pick suppliers per bid.",
      "Match the role to the size of the contractor, because the person who buys changes as a company grows. Adjust the rows to fit your offer before you send the brief.": "Start from the contractor size below and adjust it to your offer.",
      "We do not sell a fixed file of contractors, so there is no standard size. Trade and company size change the count most: commercial general contractors with 50 to 200 staff in a few areas return far fewer rows than every residential trade contractor across a large region.": "Census counted 795,543 construction companies with paid staff in 2023. Two in three had fewer than 5 staff.",
      "A prebuilt database can be enough when you want every contractor in a broad region. When your offer only suits one trade or company size, such as estimating software for commercial electrical contractors, a list built to your brief keeps every row relevant. Not sure a list suits you better than a platform? Our page on [subscription or pay per list](/compare/b2b-data-subscriptions) sets out the trade offs.": "A prebuilt contractor file mixes one person handymen with national builders. When your offer suits estimators at commercial contractors, a list built to your brief keeps only those. See [B2B data subscriptions compared with a list you pay for once](/compare/b2b-data-subscriptions).",
      "Send the roles, trades, company sizes and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.": "Name the trades, company sizes and states. Contractor rows for that brief come back by the next working day, free.",
      "Each construction companies email list is researched when you order, not pulled from a stored file. Two verification tools check each email and a person reads the construction companies email list before it ships.": "We research the list after you order. Every business email is verified before delivery.",
      "Do you include mobile numbers?": "Do most construction managers own their company?",
      "Yes, if one appears in public sources. A mobile number is added when a public source lists one and the file marks which rows have it. The company HQ phone is a second route where one is listed.": "Many do. BLS says 38 percent of the 609,100 construction managers are self employed."
    },
    "tables": [
      {
        "at": "afterTitles",
        "id": "role-con-b27",
        "kicker": "CONTRACTORS BY TYPE",
        "heading": "Construction companies by type",
        "intro": "Census splits construction into three groups. Each buys different things.",
        "columns": [
          "Group",
          "Companies",
          "Locations",
          "Staff"
        ],
        "rows": [
          [
            "Construction of buildings",
            "250,666",
            "254,630",
            "1,621,439"
          ],
          [
            "Heavy and civil engineering",
            "35,327",
            "38,612",
            "1,051,261"
          ],
          [
            "Specialty trade contractors",
            "510,141",
            "521,315",
            "4,986,759"
          ],
          [
            "All construction",
            "795,543",
            "814,557",
            "7,659,459"
          ]
        ],
        "close": [
          "Sources: [Census Statistics of U.S. Businesses 2023](https://www.census.gov/data/tables/2023/econ/susb/2023-susb-annual.html) and [BLS construction managers](https://www.bls.gov/ooh/management/construction-managers.htm), both opened on 29 December 2026. Census counts companies with paid staff. BLS says 38 percent of construction managers are self employed, so many one person firms are not in the company counts.",
          "What to do with it: heavy and civil firms are few but large, about 30 staff each on average, so write to estimators and equipment managers by name. Specialty trades are the largest group, so brief them by trade and size and write to the owner."
        ]
      }
    ],
    "atEnd": false
  },
  "retail": {
    "plain": false,
    "map": {},
    "tables": [
      {
        "at": "afterUseCases",
        "id": "role-retail-b27",
        "kicker": "ADDED DECEMBER 2026",
        "heading": "Where retail salespeople work",
        "intro": "BLS counts retail salespersons by the kind of store. Use it to choose the store types for your brief.",
        "columns": [
          "Store type",
          "Share of retail salesperson jobs"
        ],
        "rows": [
          [
            "General merchandise retailers",
            "20 percent"
          ],
          [
            "Clothing, shoe and jewelry retailers",
            "17 percent"
          ],
          [
            "Sporting goods, hobby, book and other retailers",
            "15 percent"
          ],
          [
            "Building material and garden dealers",
            "12 percent"
          ],
          [
            "Motor vehicle and parts dealers",
            "8 percent"
          ]
        ],
        "close": [
          "Source: [BLS retail sales workers](https://www.bls.gov/ooh/sales/retail-sales-workers.htm), about 4.0 million retail salesperson jobs in 2025 with a median pay of $17.03 an hour in May 2025, opened on 29 December 2026. BLS counts store staff, not the buyers at head office.",
          "What to do with it: staff scheduling and training tools sell where the floor teams are largest, in general merchandise and apparel. Product buyers still sit at head office, so keep buyers in the brief for those chains."
        ]
      }
    ],
    "atEnd": true
  },
  "travel-and-tourism": {
    "plain": true,
    "map": {
      "Payments providers reach owners and finance leaders. Hotels and attractions reach product and partnership leaders at tour operators. Every contact is a business contact from public B2B sources.": "Payments providers reach owners and finance leaders. Hotels and attractions reach product and partnership leaders at tour operators. Every contact is a business contact.",
      "Every contact is reached at a business email from public B2B sources. The travel and tourism email list holds no consumer emails.": "Every contact is reached at a business email. The travel and tourism email list holds no consumer emails.",
      "Travel and tourism email lists built fresh to the buyer's brief by company type, travel focus, role, company size and location from public B2B sources. No consumer emails. Emails checked with two verification tools and every travel and tourism email list reviewed by a person. Delivered as a CSV or Google Sheet.": "Travel and tourism email lists built fresh to the buyer's brief by company type, travel focus, role, company size and location. No consumer emails. Every business email is verified before delivery. Delivered as a CSV or Google Sheet."
    },
    "tables": [],
    "atEnd": false
  }
};
const walk = (v: unknown, m: Record<string, string>): unknown => {
  if (typeof v === "string") return m[v] ?? v;
  if (Array.isArray(v)) return v.map((x) => walk(x, m));
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x, m)]));
  return v;
};
export const b27b2 = (page: RolePage): RolePage => {
  const o = overrides[page.key];
  if (!o) return page;
  const next = walk(page, o.map) as RolePage;
  if (o.plain) next.plain = true;
  next.tableSections = o.atEnd ? [...(next.tableSections ?? []), ...o.tables] : [...o.tables, ...(next.tableSections ?? [])];
  return next;
};
