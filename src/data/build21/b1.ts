// Build 21 B1: stronger text for 5 list pages. Applied on top of the page data in list-roles.ts,
// so list-roles.ts itself does not change. Each string in "map" replaces the same string in the page data.
import type { RolePage } from "../list-roles";
type Override = { plain: boolean; map: Record<string, string>; tables: NonNullable<RolePage["tableSections"]> };
const overrides: Record<string, Override> = {
  "coo": {
    "plain": true,
    "map": {
      "We do not sell a fixed file of operations leaders, so there is no standard size. Company size and industry change the count most: COOs at large manufacturers return far fewer rows than operations directors at small companies across a large region.": "Most companies are too small for a COO. Census counted 6,437,889 companies with paid staff in 2023 and only 21,685 of them had 500 or more staff. Those large companies employed 76,686,198 people, more than half of all staff. So a COO list is a list of a few thousand large and mid sized companies, while a list of operations directors reaches far more firms.",
      "Match the title to the size of the company, because the top operations title changes as a company grows. Treat it as a first draft of your title rules and change it to suit what you sell.": "A founder runs operations at a 15 person firm. At 300 staff a VP of operations usually does and the COO title is common only far above that. Start from the size bands below and change them to fit what you sell.",
      "Operations leader contacts are sold as prebuilt databases and as lists researched for one order. Here is how the two differ.": "Operations leaders change roles when a company is bought or reorganized, which happens often in the size bands where COOs sit.",
      "A prebuilt database can be enough when you want every COO in a broad category. If your offer fits one industry or size band, a list built to your brief keeps out the rows you cannot use. Thinking about a data platform instead? See [B2B data subscriptions compared with a list you pay for once](/compare/b2b-data-subscriptions).": "A prebuilt file of every COO mixes heads of operations at 40 person agencies with officers of national chains. A list built to your brief keeps the size band you sell to. Thinking about a data platform instead? See [B2B data subscriptions compared with a list you pay for once](/compare/b2b-data-subscriptions).",
      "Do you include mobile numbers?": "How many COOs are there in the US?",
      "Yes, where one is found in public sources. Mobiles come only from public sources, so some rows have one and some do not. Each one is marked. The company HQ phone is there too where one is listed.": "There is no official count of COOs alone. BLS counted 291,600 chief executive jobs and about 3.6 million general and operations manager jobs in 2025. COOs sit between those two groups, mostly at the 21,685 companies with 500 or more staff that Census counted in 2023.",
      "We research the COO email list after you order instead of exporting an old file. Each address is verified twice and the COO email list gets a human review before delivery.": "Research for your COO file starts on the day you order. Officers who left after a merger or a sale drop out and every business email is verified before delivery.",
      "Send the titles, industries, company sizes and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.": "Tell us the size bands, industries and operations titles. We return a free set of COO rows by the next working day. You pay nothing for it.",
      "Operations leadership looks different by company size and industry. Larger companies have a COO, mid sized ones a VP of operations and smaller ones an operations director who runs the day to day. The titles come from you and we match them to your brief before research begins.": "The person who runs operations has a different title at each size of company. A plant group may call it VP of operations, a software firm head of business operations and a hospital chain chief operating officer. Send the titles you have seen at your best customers and we match them.",
      "Tell us which rows you want and how senior the titles should be. Operations managers are left out unless you ask. A COO list and a director of operations list can come from one order with two title rules.": "Choose the operations titles that can sign your contract. Plant and shift managers are left out unless you want them. One order can hold COOs at large companies and directors of operations at small ones, each with its own title rule.",
      "People can own several areas, so tell us how to treat them. You can add industry, company size and location to any area.": "At a company under 500 staff one leader often owns all four areas. Tell us whether such a person counts once or under every area.",
      "Operations software companies, consulting firms, logistics companies and service providers can all brief the same kind of list with different titles and filters.": "Each seller type below needs a different slice of the same operations leaders, so the titles and filters change by row.",
      "A COO email list is a file of chief operating officers, VPs of operations and operations directors with names, titles, verified business emails and company details. Operations software, consulting and logistics companies use it for outreach. Clean Rows builds each COO email list fresh to the titles and industries you choose.": "It is a file of chief operating officers, VPs of operations and operations directors at the companies you choose. You get their exact titles, business emails and company details. Operations software, consulting and logistics firms use it to reach the leaders who change how a company runs.",
      "You send the titles, industries, company sizes, locations and any companies to leave out. A short form or an email to sales@cleanrowsdata.com is enough.": "You name the size bands, industries, titles and target accounts, plus any companies to leave out. One line per rule is enough."
    },
    "tables": [
      {
        "at": "afterTitles",
        "id": "role-coo-census",
        "kicker": "WHERE COOS SIT",
        "heading": "Companies by size and the top operations title",
        "intro": "The title of the person who runs operations follows the size of the company. Census counts give the size of each band.",
        "columns": [
          "Company size",
          "Companies",
          "Staff",
          "Top operations title, our reading"
        ],
        "rows": [
          [
            "Fewer than 20 staff",
            "5,750,397",
            "22,093,104",
            "Owner or general manager"
          ],
          [
            "20 to 99 staff",
            "570,276",
            "22,347,199",
            "Operations manager or director"
          ],
          [
            "100 to 499 staff",
            "95,531",
            "18,705,241",
            "Director or VP of operations"
          ],
          [
            "500 or more staff",
            "21,685",
            "76,686,198",
            "COO or SVP of operations"
          ]
        ],
        "close": [
          "The size bands come from [Census Statistics of U.S. Businesses 2023](https://www.census.gov/data/tables/2023/econ/susb/2023-susb-annual.html), which we opened on 28 December 2026 and which leaves out firms with no employees. The titles on the right are our reading of who runs operations at each size.",
          "People: [BLS top executives](https://www.bls.gov/ooh/management/top-executives.htm) counted 291,600 chief executive jobs in 2025 with a median pay of $213,990 and about 3.6 million general and operations manager jobs with a median pay of $105,770. BLS has no separate count for COOs.",
          "What to do with it: if your price needs a COO to sign, brief companies with 500 or more staff and add the VP of operations as a second contact. Below 100 staff, write to the operations director or the owner instead."
        ]
      }
    ]
  },
  "mining": {
    "plain": true,
    "map": {
      "Mining companies buy through site and head office teams. Mine managers run the site, maintenance leaders keep equipment running, procurement buys parts and services and safety leaders own training and compliance. Name the roles you want and we match the titles to your brief before research starts.": "A mine buys at two levels. The mine manager and the maintenance superintendent decide what the site needs this month, while head office procurement signs the frame contracts for tires, explosives and fuel. Safety managers own anything that touches MSHA rules. We agree the title map with you before research starts.",
      "Tell us which roles count. Site leaders and head office buyers can come from one order, each labeled, so each group gets its own message.": "Pick the level that signs your kind of order. Site leaders and head office buyers can come from one order, each labeled, so a parts supplier can write to the site and a fleet supplier to procurement.",
      "Match the role to your offer. Use this as a starting title map and adjust it.": "Coal, metal and stone mines buy different machines, so start from the commodity and then pick the role.",
      "We do not sell a fixed mining file, so there is no standard size. The commodities and roles you choose change the count most. Adding exploration companies to a brief for producing mines widens the file more than adding locations.": "Mines far outnumber mining companies. MSHA counted 12,568 mines in fiscal year 2025, while Census counted 2,954 nonmetallic mining companies, 309 coal companies and 270 metal ore companies with paid staff in 2023. One quarry company often runs dozens of pits, so ask for one contact per site when each site buys for itself.",
      "We check each company's own website for its type before adding contacts.": "Each company is placed under the commodity it names on its own site or in its reports.",
      "One order can mix company types. Tell us how to label each one so you can split the file later.": "A company that mines and also runs contract crushing can sit in two groups. Tell us which label wins.",
      "A prebuilt database can be enough when you want every mining contact in a broad category. When your offer only fits maintenance leaders at copper mines, a list built to your brief keeps every row relevant. Comparing data platforms? Compare the two in [B2B data subscriptions compared with a list you pay for once](/compare/b2b-data-subscriptions).": "A prebuilt mining file mixes sand pits, gold mines and coal operators with suppliers that only sell to them. When your offer fits maintenance leaders at copper mines, a list built to your brief keeps only those. See [B2B data subscriptions compared with a list you pay for once](/compare/b2b-data-subscriptions).",
      "Equipment suppliers, safety companies, survey firms and staffing firms can brief the same kind of list with different roles and filters.": "Each seller below reaches a different team at the same mines, so the titles change by row.",
      "A mining industry email list is a file of leaders at mining companies and mining suppliers with names, titles, verified business emails and company details. Equipment, safety and services companies use it for outreach. Clean Rows builds each list fresh to the commodities and roles you choose.": "It is a file of mine managers, maintenance, procurement and safety leaders at mining companies and their contractors. You get exact titles, business emails and the commodity of each company. Equipment, safety and service firms use it to reach the people who buy for a mine.",
      "Send the commodities, company types and roles you want. Your free sample arrives within 24 hours, with no card, no call and no signup.": "Tell us the commodities, mine types and roles. A free sample of mining rows comes back within a day, with no card and no call.",
      "You send the commodities, company types, roles and locations you want, plus any companies to leave out. A short form or an email to sales@cleanrowsdata.com is enough.": "You name the commodities, such as aggregates, gold or coal, plus the company types, roles and states."
    },
    "tables": [
      {
        "at": "afterTitles",
        "id": "role-mining-msha",
        "kicker": "MINES AND COMPANIES",
        "heading": "Mining by commodity: mines, companies and miners",
        "intro": "MSHA counts mine sites and the people who work at them. Census counts companies with paid staff. Read both together.",
        "columns": [
          "Group",
          "Mines (MSHA, FY2025)",
          "Miners (MSHA, FY2025)",
          "Companies (Census, 2023)"
        ],
        "rows": [
          [
            "Coal",
            "886",
            "62,901",
            "309"
          ],
          [
            "Metal and nonmetal",
            "11,682",
            "264,564",
            "3,224"
          ],
          [
            "All mines",
            "12,568",
            "327,465",
            "3,533"
          ]
        ],
        "close": [
          "Sources: [MSHA Mine Safety and Health at a Glance](https://www.msha.gov/mine-safety-and-health-glance-fiscal-year), fiscal year 2025 and [Census Statistics of U.S. Businesses 2023](https://www.census.gov/data/tables/2023/econ/susb/2023-susb-annual.html) for coal mining, metal ore mining and nonmetallic minerals, both opened on 28 December 2026. The Census figures for metal and nonmetal are the two published totals of 270 and 2,954 companies. Contractors that work at mines are counted by MSHA but not in these company totals.",
          "What to do with it: metal and nonmetal sites are mostly quarries and sand and gravel pits, so a stone or aggregates brief finds far more rows than a coal brief. Coal has few companies but large mines, so write to several site leaders per company."
        ]
      }
    ]
  },
  "oil-and-gas": {
    "plain": true,
    "map": {
      "Oil and gas companies buy through several teams. Operations leaders own the field, procurement runs supplier contracts, HSE owns safety and engineering sets technical standards. Choose which roles count and we match the titles to your brief before research.": "An operator buys through the field, the supply chain team and HSE. A drilling contractor buys rig parts and crews, while a refinery buys turnaround services and catalysts. Name the segment first, then the team that owns your product.",
      "Tell us which rows you want and which segment counts. Field crews are left out by default. An HSE list and a procurement list can come from one order with two title rules.": "Choose the teams that award your contracts. Field crews are left out by default. One order can hold HSE leaders at midstream operators and buyers at service firms, each with its own title rule.",
      "Match the role to your offer, because each team buys different things. Use this as a starting title map and adjust it to your brief.": "Each team below owns a different budget, so one product rarely fits all of them.",
      "We do not sell a fixed file of oil and gas contacts, so there is no standard size. Segment and role change the count most: HSE directors at midstream operators return far fewer rows than operations managers at service firms across a large region.": "Service firms far outnumber producers. Census counted 7,871 oil and gas support companies and 1,517 drilling contractors with paid staff in 2023, next to 3,374 crude oil producers. Refining is the opposite: EIA counted 130 operable refineries on 1 January 2026, run by a few dozen companies.",
      "Clean Rows builds oil and gas email lists by segment, including upstream, midstream, downstream and oilfield services. We check each company's own website for the segments you name.": "Each segment below has its own buyers and its own size.",
      "One company can work in several segments, so tell us how to treat it. You can add role, company size and location to any segment.": "An integrated company can sit in upstream, midstream and downstream at once. Tell us whether to count it once or in every segment.",
      "Staffing, inspection and environmental services firms use the same list to reach the leaders who buy these services at operators and service companies. Each row carries the company name, domain and location next to the verified email.": "Staffing, inspection and environmental firms use it to reach the HSE and operations leaders who hire outside crews for turnarounds, inspections and spill response.",
      "A prebuilt database can be enough when you want every company in a broad segment. When your offer only suits HSE leaders at midstream operators, a list built to your brief keeps every row relevant. Comparing this with a data platform? Read [B2B data subscriptions compared with a list you pay for once](/compare/b2b-data-subscriptions) for the comparison.": "A prebuilt oil and gas file mixes royalty owners, lease brokers and service firms with operators. When your offer suits HSE leaders at midstream operators, a list built to your brief keeps only those. See [B2B data subscriptions compared with a list you pay for once](/compare/b2b-data-subscriptions).",
      "Equipment suppliers, software companies, safety providers and service firms can all brief the same kind of list with different roles and filters.": "Each seller below needs a different team at operators or service firms.",
      "An oil and gas industry email list is a file of operations, procurement, HSE and engineering leaders at oil and gas companies and service firms with names, titles, verified business emails and company details. Equipment, software and safety companies use it for outreach. Clean Rows builds each list fresh to the roles and segments you choose.": "It is a file of operations, supply chain, HSE and engineering leaders at producers, pipelines, refiners and oilfield service firms. You get exact titles, business emails and the segment of each company. Equipment, software and service firms use it to reach the people who buy.",
      "Send the roles, segments, company sizes and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.": "Tell us the segments, roles and basins. We send free oil and gas rows for that slice by the next working day.",
      "Do you include mobile numbers?": "How many oil and gas companies are in the US?",
      "Yes, where public sources list one. Not every row has a mobile. We include one where a public source lists it and mark it. The file also carries the company HQ phone where one is listed.": "Census counted 3,374 crude oil producers and 841 natural gas producers with paid staff in 2023. Service firms are far more numerous, with 7,871 support companies and 1,517 drilling contractors. Texas held the most of every group.",
      "Research starts when you order; nothing comes from a stored file. Emails go through two verification tools, then a person reviews the whole list.": "Research starts when you order, so a rig manager who moved basins last quarter is not in the file. Every business email is verified before delivery.",
      "You send the roles, segments, company types and sizes, locations and any companies to leave out. A short form or an email to sales@cleanrowsdata.com is enough.": "You name the segments, such as upstream operators or midstream pipelines, plus the roles, basins and company sizes."
    },
    "tables": [
      {
        "at": "afterTitles",
        "id": "role-og-segments",
        "kicker": "BY SEGMENT",
        "heading": "Oil and gas companies by segment",
        "intro": "Producers, service firms, pipelines and refiners differ in number and in size. Census counts companies and locations with paid staff.",
        "columns": [
          "Segment",
          "Companies",
          "Locations",
          "Staff"
        ],
        "rows": [
          [
            "Crude oil extraction",
            "3,374",
            "3,863",
            "63,367"
          ],
          [
            "Natural gas extraction",
            "841",
            "1,342",
            "27,601"
          ],
          [
            "Drilling contractors",
            "1,517",
            "1,786",
            "54,211"
          ],
          [
            "Support activities for oil and gas",
            "7,871",
            "9,627",
            "221,161"
          ],
          [
            "Crude oil pipelines",
            "80",
            "725",
            "11,939"
          ],
          [
            "Natural gas pipelines",
            "100",
            "1,908",
            "24,190"
          ],
          [
            "Petroleum refineries",
            "64",
            "143",
            "55,064"
          ]
        ],
        "close": [
          "Segment counts are from [Census Statistics of U.S. Businesses 2023](https://www.census.gov/data/tables/2023/econ/susb/2023-susb-annual.html), opened on 28 December 2026. Royalty owners and other firms with no employees are not counted there.",
          "Refineries: [EIA Refinery Capacity Report 2026](https://www.eia.gov/petroleum/refinerycapacity/) lists 130 operable refineries on 1 January 2026, with 128 operating and 2 idle. EIA counts plants, Census counts the companies and their sites.",
          "What to do with it: pipelines and refiners are few companies with many sites, so brief them by name and ask for site leaders. For service firms brief by basin and size, because thousands of small firms work in Texas, Oklahoma and Louisiana."
        ]
      }
    ]
  },
  "agriculture": {
    "plain": true,
    "map": {
      "Match the role to your offer. Use this as a starting title map and adjust it.": "Farms, cooperatives and ag retailers buy in different ways, so start from the company type and then pick the role.",
      "We do not sell a fixed agriculture file, so there is no standard size. The farm types and roles you choose change the count most. Adding ag suppliers and cooperatives to a farm brief widens the file more than adding locations.": "Farms are many and small. USDA counted 1,900,487 farms in 2022, down 6.9 percent from 2017 and 42 percent of them had fewer than 50 acres. The largest 2 percent, with 5,000 acres or more, held 42 percent of all farmland. Most small farms have no business email, so a list reaches the larger operations, cooperatives and suppliers best.",
      "We check each company's own website or listing for its type before adding contacts.": "Each farm or company is placed under the type it names on its own site or listing.",
      "Tell us which roles count. Farm owners and cooperative leaders can come from one order, each labeled, so each group gets its own message.": "Pick who signs your kind of order. Farm owners and cooperative leaders can come from one order, each labeled, so an equipment dealer and a grain buyer each get the right group.",
      "A prebuilt database can work when you want every agriculture contact in a broad category. When your offer only fits agronomists at specialty crop growers, a list built to your brief keeps the file on target. Comparing data platforms? Our page on [subscription or pay per list](/compare/b2b-data-subscriptions) sets out the trade offs.": "A prebuilt farm file is mostly small farms without a business email and ag stores that only resell. When your offer fits row crop farms above 1,000 acres, a list built to your brief keeps only those. See [B2B data subscriptions compared with a list you pay for once](/compare/b2b-data-subscriptions).",
      "Equipment dealers, input suppliers, software vendors and lenders can brief the same kind of list with different roles and filters.": "Each seller below needs a different kind of farm or ag company, so the filters change by row.",
      "An agriculture industry email list is a file of leaders at farms, agribusinesses and ag suppliers with names, titles, verified business emails and company details. Equipment, input and software companies use it for outreach. Clean Rows builds each list fresh to the farm types and roles you choose.": "It is a file of farm owners, farm managers, cooperative leaders and agronomists at farms, agribusinesses and ag suppliers. You get exact titles, business emails and the farm or company type. Equipment, input and finance firms use it to reach growers and buyers."
    },
    "tables": [
      {
        "at": "afterTitles",
        "id": "role-ag-size",
        "kicker": "FARMS BY SIZE",
        "heading": "US farms by size and who to write to",
        "intro": "Only the largest size class grew between 2017 and 2022. That is where most buying power sits.",
        "columns": [
          "Farm size",
          "Farms 2017 (thousands)",
          "Farms 2022 (thousands)",
          "Who to write to"
        ],
        "rows": [
          [
            "1 to 49 acres",
            "856",
            "802",
            "Owner, often part time"
          ],
          [
            "50 to 179 acres",
            "565",
            "531",
            "Owner"
          ],
          [
            "180 to 499 acres",
            "315",
            "288",
            "Owner"
          ],
          [
            "500 to 999 acres",
            "133",
            "120",
            "Owner or farm manager"
          ],
          [
            "1,000 to 4,999 acres",
            "147",
            "133",
            "Owner, farm manager, agronomist"
          ],
          [
            "5,000 acres or more",
            "26",
            "27",
            "Farm manager, operations and purchasing"
          ]
        ],
        "close": [
          "Source: [USDA 2022 Census of Agriculture highlights](https://data-origin.nass.usda.gov/Publications/Highlights/2024/Census22_HL_FarmsFarmland.pdf), opened on 28 December 2026. USDA counts every place that sold or would normally sell $1,000 of farm products, so many hobby farms are included. The last column is our reading.",
          "People: [BLS farmers, ranchers and other agricultural managers](https://www.bls.gov/ooh/management/farmers-ranchers-and-other-agricultural-managers.htm) counted 788,700 jobs in 2025 and 67 percent were self employed. BLS counts people, USDA counts farms, so the two totals differ.",
          "What to do with it: for equipment, inputs and finance, brief farms from 1,000 acres up and add cooperatives in the same states. For services to small farms, write through the cooperatives and ag retailers they buy from."
        ]
      }
    ]
  },
  "cdo": {
    "plain": true,
    "map": {
      "Pick the meaning that matches what you sell. Use this as a starting title map and adjust it.": "A data platform sells to the chief data officer, a web agency to the chief digital officer. Choose one meaning, then the close titles.",
      "Match the meaning and titles to your offer.": "Each meaning has its own close titles, listed below.",
      "We do not sell a fixed CDO file, so there is no standard size. Which meaning you choose changes the count most, then whether close titles count. Adding analytics or digital VPs widens the file more than adding locations.": "A CDO sits only at large companies. Census counted 21,685 companies with 500 or more staff in 2023, out of 6,437,889 with paid staff. Banks and insurers alone had 1,852 of them, health care 4,544. Below that size a head of data or a VP of analytics does the job, so add those titles if you sell to mid sized firms.",
      "Tell us which meaning counts and whether close titles should be added. Each row is labeled with the group it belongs to.": "Say which meaning counts and whether heads of data or analytics belong in the file. Each row carries its exact title, so you can split chief officers from the level below.",
      "A prebuilt database can be enough when any title with CDO in it will do. When your offer only fits chief data officers at insurers, a list built to your brief keeps every row relevant. Comparing data platforms? Compare the two in [B2B data subscriptions compared with a list you pay for once](/compare/b2b-data-subscriptions).": "A prebuilt file that matches the letters CDO mixes data, digital and diversity officers. When your offer only fits chief data officers at banks, a list built to your brief keeps only those. See [B2B data subscriptions compared with a list you pay for once](/compare/b2b-data-subscriptions).",
      "Data vendors, AI vendors, agencies and consultants can brief the same kind of list with a different CDO meaning and filters.": "Each seller below needs a different meaning or a different industry, so the titles change by row.",
      "A CDO email list is a file of chief data officers or chief digital officers with names, titles, verified business emails and company details. Data, AI and digital companies use it for outreach. Clean Rows builds each CDO email list fresh to the meaning and filters you choose.": "It is a file of chief data officers or chief digital officers, with close titles such as chief analytics officer if you ask. You get exact titles, business emails and company details. Data, AI and digital firms use it to reach the officer who owns that budget."
    },
    "tables": [
      {
        "at": "afterTitles",
        "id": "role-cdo-industry",
        "kicker": "WHERE CDOS WORK",
        "heading": "Large companies by industry, where chief data officers sit",
        "intro": "A chief data officer is almost always found at companies with 500 or more staff. These are the industries with the most of them.",
        "columns": [
          "Industry",
          "Companies with 500 or more staff",
          "Staff at those companies"
        ],
        "rows": [
          [
            "Health care and social assistance",
            "4,544",
            "12,546,684"
          ],
          [
            "Manufacturing",
            "4,235",
            "7,395,617"
          ],
          [
            "Professional, scientific and technical services",
            "3,965",
            "4,761,029"
          ],
          [
            "Wholesale trade",
            "3,368",
            "3,074,034"
          ],
          [
            "Retail trade",
            "2,295",
            "10,649,261"
          ],
          [
            "Finance and insurance",
            "1,852",
            "5,140,574"
          ]
        ],
        "close": [
          "Source: [Census Statistics of U.S. Businesses 2023](https://www.census.gov/data/tables/2023/econ/susb/2023-susb-annual.html), United States, opened on 28 December 2026. A company that works in several industries is counted in each, so the rows do not add up to the 21,685 total.",
          "Teams: [BLS data scientists](https://www.bls.gov/ooh/math/data-scientists.htm) counted 275,600 data scientist jobs in 2025. The largest employers were publishing and content providers with 12 percent and insurance carriers with 10 percent. Those teams report to a chief data officer at the largest companies.",
          "What to do with it: for a data platform, start with finance, insurance and health care, where rules on data make the role common. For digital transformation work, choose the chief digital officer meaning and brief retail and manufacturing."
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
export const b21b1 = (page: RolePage): RolePage => {
  const o = overrides[page.key];
  if (!o) return page;
  const next = walk(page, o.map) as RolePage;
  if (o.plain) next.plain = true;
  next.tableSections = [...o.tables, ...(next.tableSections ?? [])];
  return next;
};
