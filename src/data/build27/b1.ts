// Build 27 B1: stronger text for 7 list pages. Applied on top of the page data in list-roles.ts,
// so list-roles.ts itself does not change. Each string in "map" replaces the same string in the page data.
import type { RolePage } from "../list-roles";
type Override = { plain: boolean; atEnd: boolean; map: Record<string, string>; tables: NonNullable<RolePage["tableSections"]> };
const overrides: Record<string, Override> = {
  "hvac-contractors": {
    "plain": true,
    "map": {
      "Direct mobile where one is found in public sources": "Direct mobile where one is found",
      "Where found in public sources": "Where one is found",
      "Not included: tech stack data, so we cannot filter by the field service or dispatch software a company runs. License numbers and equipment brands are not fields either. We never include personal emails or consumer data.": "Not included: homeowner data, service agreements or customer lists of the firms. Only people who run or work at HVAC companies.",
      "Most HVAC companies are owner led and the same person often runs sales and service. Larger firms split the work across managers. You choose the roles and we agree the title map before research starts.": "At most HVAC firms the owner sells, prices and signs. From about 20 staff a service manager runs the techs and an install manager runs the crews. Each buys different tools.",
      "Tell us which roles you want and how senior people should be. At small companies we include the owner first and add a second contact only when one is listed. Technicians and apprentices are left out unless you ask.": "Pick who signs for your product. Owners come first at small firms. Service and install managers come in when a firm is large enough to have them.",
      "HVAC companies differ in the work they take on. Name the types you want in your brief.": "Residential service, commercial mechanical and refrigeration firms buy different parts, trucks and software.",
      "There is no standard size, because we do not sell a fixed file. Each list is researched for your order, so the number of rows depends on the roles, company types, company size and locations you set. Service managers at commercial firms return far fewer rows than owners of every residential HVAC company. The count is known only after the build runs.": "The market is large but mostly small firms. Census counted 108,481 plumbing, heating and air conditioning contractors with paid staff in 2023. Of those, 64,569 had fewer than 5 staff. Census puts plumbers and HVAC firms in one code, so the HVAC share comes from each firm's own site.",
      "HVAC companies open, merge and change owners often, so the date a file was gathered matters for this list. A list built to your brief is researched after you order, against the roles you agreed. Comparing with a seat based platform? See [B2B data subscriptions compared with a list you pay for once](/compare/b2b-data-subscriptions).": "Private equity has been buying HVAC firms and rolling them into groups, so the owner on an old file may now be a regional manager. A file researched after you order shows who signs today. Weighing a data platform? See [subscription or pay per list](/compare/b2b-data-subscriptions).",
      "An HVAC contractors email list is a file of owners, managers and other decision makers at heating, cooling and ventilation companies with names, exact titles, verified work emails and company details. Equipment sellers, software companies and agencies use it for outreach. Clean Rows builds each list fresh to the roles and company types you choose.": "It is a file of owners, general managers, service managers and install managers at heating, cooling and refrigeration contractors. You get exact titles, business emails and the kind of work each firm does. Distributors, software firms and lenders use it to reach the people who buy.",
      "Do you include mobile numbers?": "How many HVAC technicians are there?",
      "Yes, where a direct mobile is found in public sources. Not every row has one and each one is marked. The company HQ phone is a second route where one is listed.": "BLS counted 440,900 HVAC mechanic and installer jobs in 2025. 68 percent worked for plumbing, heating and air conditioning contractors and 6 percent were self employed. The median pay was $61,010 in May 2025.",
      "Can I get a free sample first?": "Who buys equipment at an HVAC company?",
      "Yes. Send the roles, company types and locations you want and we deliver a free sample within 24 hours. No card, no call and no signup.": "The owner at most firms, because two in three have fewer than 5 staff. At larger firms the service manager buys parts and tools and the general manager signs trucks and software."
    },
    "tables": [
      {
        "at": "afterTitles",
        "id": "role-hvac-b27",
        "kicker": "FIRMS AND TECHS",
        "heading": "HVAC and plumbing contractors by size and where techs work",
        "intro": "Census counts the firms. BLS counts the mechanics who work for them. Read both before you set a size band.",
        "columns": [
          "What is counted",
          "Figure",
          "Source"
        ],
        "rows": [
          [
            "Plumbing, heating and air conditioning contractors",
            "108,481",
            "Census 2023"
          ],
          [
            "Of those, firms with fewer than 5 staff",
            "64,569",
            "Census 2023"
          ],
          [
            "Firms with 20 to 99 staff",
            "9,607",
            "Census 2023"
          ],
          [
            "Firms with 500 or more staff",
            "235",
            "Census 2023"
          ],
          [
            "Locations run by those 235 firms",
            "2,093",
            "Census 2023"
          ],
          [
            "HVAC mechanic and installer jobs",
            "440,900",
            "BLS 2025"
          ],
          [
            "Share at plumbing and HVAC contractors",
            "68 percent",
            "BLS 2025"
          ]
        ],
        "close": [
          "Sources: [Census Statistics of U.S. Businesses 2023](https://www.census.gov/data/tables/2023/econ/susb/2023-susb-annual.html) and [BLS heating, air conditioning and refrigeration mechanics](https://www.bls.gov/ooh/installation-maintenance-and-repair/heating-air-conditioning-and-refrigeration-mechanics-and-installers.htm), both opened on 29 December 2026. Census mixes plumbing and HVAC firms in one code, so the HVAC part of the 108,481 is not known. One person firms without staff are not counted.",
          "What to do with it: for parts, tools and software, brief firms with 5 to 99 staff, where a service manager exists. For financing and buyouts, write to owners of the larger groups, because 235 firms already run 2,093 locations."
        ]
      }
    ],
    "atEnd": false
  },
  "auto-repair-shop": {
    "plain": true,
    "map": {
      "Direct mobile where one is found in public sources": "Direct mobile where one is found",
      "Where found in public sources": "Where one is found",
      "Not included: tech stack data, so we cannot filter by the shop management software a shop runs. Bay counts and car brands serviced are not fields either. We never include personal emails or consumer data.": "Not included: car owner data, repair orders or customer lists. Only people who run or work at repair shops.",
      "Most independent repair shops are run by the owner, who often also works on cars. Larger shops and groups add a general manager, a service manager and a parts manager. You choose the roles and we agree the title map before research starts.": "At most shops the owner works the counter and the bays. Larger shops add a service manager who writes repair orders and a parts manager who buys from suppliers.",
      "Tell us which roles you want and how senior people should be. Technicians are left out unless you ask. At owner run shops the owner is often the only listed contact, so we include them first. Selling to dealerships as well? See the [auto dealers email list](/lists/auto-dealers-email-list).": "Pick who signs for your product. Technicians stay out unless you ask. At owner run shops one owner row per shop is usually enough.",
      "Repair shops differ in the work they take on. Name the types you want in your brief.": "General repair, collision and car wash firms buy different equipment and supplies.",
      "There is no standard size, because we do not sell a fixed file. Each list is researched for your order, so the number of rows depends on the roles, shop types, shop size and locations you set. Parts managers at multi location groups return far fewer rows than owners of every independent shop. The count is known only after the build runs.": "Most shops are tiny. Census counted 79,775 general repair companies with paid staff in 2023. Of those, 53,871 had fewer than 5 staff. Collision shops numbered 31,254 and car washes 15,351. A few large chains run thousands of sites, so a brief for chains is a short list.",
      "Independent shops change hands often, so the date a file was gathered matters for this list. A list built to your brief is researched after you order, against the roles and shop types you agreed. Comparing with a seat based platform? See [B2B data subscriptions compared with a list you pay for once](/compare/b2b-data-subscriptions).": "Repair shops are sold when owners retire and many are bought by chains. A file researched after you order shows the owner or manager who is there now. Not sure which one costs less? See [data subscription or pay per list](/compare/b2b-data-subscriptions).",
      "An auto repair shop email list is a file of shop owners, managers and other decision makers at repair shops with names, exact titles, verified work emails and company details. Parts distributors, software companies and agencies use it for outreach. Clean Rows builds each list fresh to the roles and shop types you choose.": "It is a file of shop owners, general managers, service managers and parts managers at repair shops, collision centers and car washes. You get exact titles, business emails and the shop type. Parts, tools and software firms use it to reach the people who order.",
      "Can I get a free sample first?": "How many auto mechanics work at independent shops?",
      "Yes. Send the roles, shop types and locations you want and we deliver a free sample within 24 hours. No card, no call and no signup.": "BLS counted 825,800 automotive technician jobs in 2025. 25 percent worked at repair and maintenance shops, 32 percent at dealers and 15 percent were self employed. Brief independent shops if you sell to the 25 percent."
    },
    "tables": [
      {
        "at": "afterTitles",
        "id": "role-auto-b27",
        "kicker": "SHOPS BY TYPE",
        "heading": "Repair shops by type and size",
        "intro": "Census counts shops with paid staff. The chains are few but run many sites.",
        "columns": [
          "Shop type",
          "Companies",
          "Locations",
          "Companies with fewer than 5 staff"
        ],
        "rows": [
          [
            "General automotive repair",
            "79,775",
            "84,859",
            "53,871"
          ],
          [
            "Body, paint and interior repair",
            "31,254",
            "35,029",
            "18,288"
          ],
          [
            "Car washes",
            "15,351",
            "19,807",
            "9,249"
          ],
          [
            "All automotive repair and maintenance",
            "148,835",
            "169,572",
            "97,323"
          ]
        ],
        "close": [
          "Sources: [Census Statistics of U.S. Businesses 2023](https://www.census.gov/data/tables/2023/econ/susb/2023-susb-annual.html) and [BLS automotive service technicians and mechanics](https://www.bls.gov/ooh/installation-maintenance-and-repair/automotive-service-technicians-and-mechanics.htm), both opened on 29 December 2026. Census leaves out mechanics who work alone without staff. BLS says 15 percent of technicians are self employed, so many one person shops are missing here.",
          "What to do with it: tools and parts sell to general repair shops, where the owner orders. Paint, booth and estimating software sell to collision shops. Car wash chemicals and equipment sell to car wash groups, which run more sites per company than any other shop type."
        ]
      }
    ],
    "atEnd": false
  },
  "architects": {
    "plain": true,
    "map": {
      "Design software vendors reach BIM managers and principals. Services firms reach operations directors and practice managers. Every contact is a business contact from public B2B sources.": "Design software vendors reach BIM managers and principals. Services firms reach operations directors and practice managers. Every contact is a business contact.",
      "Every contact is reached at a business email from public B2B sources. The architects email list holds no personal emails.": "Every contact is reached at a business email. The architects email list holds no personal emails.",
      "Architects email lists built fresh to the buyer's brief by firm sector, title, firm size and location from public B2B sources. Emails checked with two verification tools and every architects email list reviewed by a person. Delivered as a CSV or Google Sheet.": "Architects email lists built fresh to the buyer's brief by firm sector, title, firm size and location. Every business email is verified before delivery. Delivered as a CSV or Google Sheet.",
      "At small firms the principal decides most things. At larger firms, specification writers and project architects choose the products named in drawings, while principals and operations leaders buy software and services. You pick the titles; we match them to your brief before any research.": "At a five person studio the principal picks most products. At large firms a specification writer or a project architect puts a product into the drawings, which is the moment that matters for a building product maker.",
      "Match the title to your offer. Use this as a starting title map and adjust it.": "Specification writers, project architects and principals each control a different step.",
      "We do not sell a fixed architect file, so there is no standard size. The firm sectors and titles you choose change the count most. Adding project architects to a principals brief widens the file more than adding locations.": "Most firms are very small. Census counted 21,323 architectural services companies with paid staff in 2023. Of those, 14,111 had fewer than 5 staff. Only 66 had 500 or more staff. BLS counted 124,600 architect jobs in 2025, so most architects work in a small number of mid sized and large firms.",
      "A prebuilt database can be enough when you want every architect in a broad category. When your product only fits specifiers at healthcare design firms, a list built to your brief keeps every row relevant. Comparing data platforms? Read [B2B data subscriptions compared with a list you pay for once](/compare/b2b-data-subscriptions) for the comparison.": "A prebuilt architect file mixes licensed architects with drafters, students and interior designers. When your product only fits specifiers at healthcare firms, a list built to your brief keeps only those. See [B2B data subscriptions compared with a list you pay for once](/compare/b2b-data-subscriptions).",
      "Building product makers, design brands, software vendors and staffing firms can brief the same kind of list with different titles and filters.": "Each seller below needs a different step of the design process.",
      "An architects email list is a file of principals, project architects and specifiers at architecture firms with names, titles, verified business emails and firm details. Building product and software companies use it for outreach. Clean Rows builds each list fresh to the firm sectors and titles you choose.": "It is a file of principals, project architects and specification writers at architecture firms. You get exact titles, business emails and the firm sectors. Building product makers and design software firms use it to reach the people who specify.",
      "Send the firm sectors, titles and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.": "Name the firm sectors, titles and states. Architect rows for that brief come back by the next working day, free."
    },
    "tables": [
      {
        "at": "afterTitles",
        "id": "role-arch-b27",
        "kicker": "FIRMS AND ARCHITECTS",
        "heading": "Architecture firms by size and where architects work",
        "intro": "Census counts the firms. BLS counts the architects. The two together show where the specifying power sits.",
        "columns": [
          "What is counted",
          "Figure",
          "Source"
        ],
        "rows": [
          [
            "Architectural services companies",
            "21,323",
            "Census 2023"
          ],
          [
            "Of those, fewer than 5 staff",
            "14,111",
            "Census 2023"
          ],
          [
            "Companies with 100 to 499 staff",
            "240",
            "Census 2023"
          ],
          [
            "Companies with 500 or more staff",
            "66",
            "Census 2023"
          ],
          [
            "Architect jobs",
            "124,600",
            "BLS 2025"
          ],
          [
            "Share at architecture and engineering firms",
            "74 percent",
            "BLS 2025"
          ],
          [
            "Share self employed",
            "14 percent",
            "BLS 2025"
          ]
        ],
        "close": [
          "Sources: [Census Statistics of U.S. Businesses 2023](https://www.census.gov/data/tables/2023/econ/susb/2023-susb-annual.html) and [BLS architects](https://www.bls.gov/ooh/architecture-and-engineering/architects.htm), both opened on 29 December 2026. BLS counts architects only, not drafters or designers. Census counts firms with paid staff, so many self employed architects are missing.",
          "What to do with it: building product makers should brief the few hundred firms with 100 staff or more and ask for specification writers, because they control the products named in drawings. For software and services, the thousands of small studios are the market and the principal decides."
        ]
      }
    ],
    "atEnd": false
  },
  "jewelry-stores": {
    "plain": true,
    "map": {
      "Source: [Census firm tables](https://www.census.gov/data/tables/2023/econ/susb/2023-susb-annual.html), Statistics of U.S. Businesses 2023, read on 28 December 2026. Source area: United States. Census counts businesses with paid staff, so owners who work alone are not in it.": "Store and company counts: [Census business tables for 2023](https://www.census.gov/data/tables/2023/econ/susb/2023-susb-annual.html), opened on 29 December 2026. Jewelers who sell alone without employees are not in them.",
      "You send the store types, titles, number of stores, locations and exclusions. A short form or an email to sales@cleanrowsdata.com is enough.": "You name the store types, such as bridal or watch stores, the titles, the number of stores and the states.",
      "Send the store types, titles, number of stores and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.": "Name the store types and the states. Jeweler rows for that brief come back by the next working day, free."
    },
    "tables": [
      {
        "at": "beforeBuyers",
        "id": "role-jew-rules",
        "kicker": "RULES IN THE STORE",
        "heading": "Rules a jewelry store works under and who handles them",
        "intro": "Federal rules and guides shape what a jeweler writes down, checks and tells the customer. The last column shows who deals with each one.",
        "columns": [
          "What happens in the store",
          "What the federal text says",
          "Who to write to"
        ],
        "rows": [
          [
            "A customer pays more than $10,000 in cash",
            "The store files IRS Form 8300 within 15 days",
            "Owner"
          ],
          [
            "The store buys more than $50,000 of gold, stones or jewels in a year from the public or from abroad",
            "It can count as a dealer and then needs a written anti money laundering program",
            "Owner"
          ],
          [
            "A treated gemstone is sold",
            "Tell the customer when the treatment may not last, needs special care or changes the value",
            "Buyer"
          ],
          [
            "A lab grown diamond is called cultured",
            "Say clearly next to it that the stone was made in a laboratory",
            "Buyer, then marketing manager"
          ],
          [
            "A ring below 24 karat is called gold",
            "Put the karat right before the word gold, in letters that stand out just as much",
            "Buyer, then marketing manager"
          ]
        ],
        "close": [
          "Sources: [IRS Form 8300 page](https://www.irs.gov/businesses/small-businesses-self-employed/form-8300-and-reporting-cash-payments-of-over-10000), [31 CFR 1027.100 on dealers in precious metals and jewels](https://www.ecfr.gov/current/title-31/subtitle-B/chapter-X/part-1027/subpart-A/section-1027.100) and the [FTC Jewelry Guides, 16 CFR part 23](https://www.ecfr.gov/current/title-16/chapter-I/subchapter-B/part-23), all opened on 29 December 2026. The dealer test also asks for more than $50,000 in sales and counts only the value of the metal and stones. The FTC guides show what the FTC sees as unfair or deceptive. Who to write to is our own reading.",
          "These texts do not tell you how many stores buy gold from the public. This is a summary and not legal advice.",
          "What to do with it: point of sale, gold testing and compliance sellers should name stores that buy gold or estate pieces in the brief and write to the owner. Grading labs and lab grown suppliers should write to the buyer. Open with the one rule your product makes easier."
        ]
      }
    ],
    "atEnd": false
  },
  "chemical-industry": {
    "plain": true,
    "map": {
      "Source: [Census firm tables](https://www.census.gov/data/tables/2023/econ/susb/2023-susb-annual.html), Statistics of U.S. Businesses 2023, read on 28 December 2026. Source area: United States. Census counts businesses with paid staff, so owners who work alone are not in it.": "Plant and company counts: [Census business tables for 2023](https://www.census.gov/data/tables/2023/econ/susb/2023-susb-annual.html), opened on 29 December 2026. Small blenders with no employees do not appear.",
      "You send the product groups, titles, company size, locations and exclusions. A short form or an email to sales@cleanrowsdata.com is enough.": "You name the product groups, such as coatings or specialty chemicals, plus the titles, plant sizes and states.",
      "Send the product groups, titles, company size and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.": "Name the product groups and plant states. Chemical maker rows for that brief come back by the next working day, free.",
      "A prebuilt file often mixes makers with chemical distributors and labs. A list built to your brief keeps the product groups and company types you name. See [B2B data subscription or pay per list](/compare/b2b-data-subscriptions) for the difference in cost.": "A prebuilt chemical file lists distributors, labs and makers side by side. A list built to your brief keeps the makers of the product groups you name. For the cost of both see [subscription or pay per list](/compare/b2b-data-subscriptions)."
    },
    "tables": [
      {
        "at": "beforeBuyers",
        "id": "role-chem-tri",
        "kicker": "PLANTS THAT REPORT TO EPA",
        "heading": "Which chemical plants report their releases and who handles the report",
        "intro": "EPA runs the Toxics Release Inventory. For 2023 it holds 3,445 chemical plants, more than from any other industry. A plant that reports has to track its listed chemicals through the whole year.",
        "columns": [
          "Product group",
          "Share of the plants that report",
          "Share of the pounds released"
        ],
        "rows": [
          [
            "Basic chemicals",
            "33 percent",
            "47 percent"
          ],
          [
            "Other chemical products",
            "19 percent",
            "8 percent"
          ],
          [
            "Coatings and adhesives",
            "15 percent",
            "2 percent"
          ],
          [
            "Resins and synthetic rubber",
            "12 percent",
            "15 percent"
          ],
          [
            "Cleaning and personal care products",
            "9 percent",
            "1 percent"
          ],
          [
            "Pesticides and fertilizers",
            "7 percent",
            "27 percent"
          ],
          [
            "Drug makers",
            "5 percent",
            "1 percent"
          ]
        ],
        "close": [
          "Sources: EPA on [chemical plants in the inventory](https://www.epa.gov/trinationalanalysis/chemical-manufacturing) and on [their releases](https://www.epa.gov/trinationalanalysis/chemical-manufacturing-waste-management-trend), data for 2023, opened on 29 December 2026. The plants released 424 million pounds in all. Shares are rounded by EPA.",
          "A plant only reports when it has the equivalent of ten full time employees and handles a listed chemical [above a set amount](https://www.epa.gov/system/files/documents/2025-08/complete-2023-tri-national-analysis.pdf). Small blenders are often missing. Pounds also say nothing about how harmful a chemical is.",
          "What to do with it: for emission control, monitoring and waste services start with basic chemicals and with pesticides and fertilizers. They hold 40 percent of the plants and 74 percent of the pounds. Write to the EHS manager and add the process engineer, because 350 plants started 887 pollution prevention projects in 2023 and changes to process and equipment were the most common kind. Reports for a year are due by [July 1 of the next year](https://www.epa.gov/trinationalanalysis/introduction-2023-tri-national-analysis), so write well before June."
        ]
      }
    ],
    "atEnd": false
  },
  "packaging-industry": {
    "plain": true,
    "map": {
      "Source: [Census firm tables](https://www.census.gov/data/tables/2023/econ/susb/2023-susb-annual.html), Statistics of U.S. Businesses 2023, read on 28 December 2026. Source area: United States. Census counts businesses with paid staff, so owners who work alone are not in it.": "Plant counts: [Census business tables for 2023](https://www.census.gov/data/tables/2023/econ/susb/2023-susb-annual.html), opened on 29 December 2026. Makers without employees are not in them.",
      "You send the materials, titles, company size, locations and exclusions. A short form or an email to sales@cleanrowsdata.com is enough.": "You name the materials, such as corrugated, film or glass, plus the titles, plant sizes and states.",
      "Send the materials, titles, company size and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.": "Name the materials and plant states. Packaging maker rows for that brief come back by the next working day, free."
    },
    "tables": [
      {
        "at": "afterExtra",
        "id": "role-pkg-epa",
        "kicker": "WHAT AMERICA THROWS AWAY",
        "heading": "Packaging by material in the waste stream",
        "intro": "EPA tracks how much packaging becomes waste and how much is recycled. The material mix shows where demand and pressure on makers sit.",
        "columns": [
          "Material",
          "Generated (million tons)",
          "Recycling rate"
        ],
        "rows": [
          [
            "Paper and paperboard",
            "41.9",
            "80.9 percent"
          ],
          [
            "Plastics",
            "14.5",
            "13.6 percent"
          ],
          [
            "Wood",
            "11.5",
            "Pallets 3.1 million tons recycled"
          ],
          [
            "Glass",
            "9.8",
            "31.3 percent"
          ],
          [
            "Steel",
            "2.2",
            "73.8 percent"
          ],
          [
            "Aluminum",
            "1.9",
            "Beverage cans 50.4 percent"
          ]
        ],
        "close": [
          "Source: [EPA containers and packaging data](https://www.epa.gov/facts-and-figures-about-materials-waste-and-recycling/containers-and-packaging-product-specific), data for 2018, the latest year EPA shows, opened on 29 December 2026. Containers and packaging were 82.2 million tons, 28.1 percent of all municipal waste, with a recycling rate of 53.9 percent. The figures are older than the Census counts above and say nothing about 2025.",
          "What to do with it: plastic packaging has the lowest recycling rate, so makers of film, bags and bottles face the most questions from brands. Recycled content, testing and new material suppliers should start with plastic packaging plants."
        ]
      }
    ],
    "atEnd": false
  },
  "semiconductor-industry": {
    "plain": true,
    "map": {
      "Source: [Census firm tables](https://www.census.gov/data/tables/2023/econ/susb/2023-susb-annual.html), Statistics of U.S. Businesses 2023, read on 28 December 2026. Source area: United States. Census counts businesses with paid staff, so owners who work alone are not in it.": "Plant and company counts: [Census business tables for 2023](https://www.census.gov/data/tables/2023/econ/susb/2023-susb-annual.html), opened on 29 December 2026. Design houses without plants are counted elsewhere.",
      "You send the company types, process steps, titles, locations and exclusions. A short form or an email to sales@cleanrowsdata.com is enough.": "You name the company types, the process steps such as etch or test, the titles and the plant states.",
      "Send the company types, process steps, titles and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.": "Name the company types and process steps. Chip maker rows for that brief come back by the next working day, free."
    },
    "tables": [
      {
        "at": "afterExtra",
        "id": "role-semi-bls",
        "kicker": "WHO EMPLOYS ELECTRONICS ENGINEERS",
        "heading": "Electronics engineers by employer",
        "intro": "BLS counts electronics engineers by the industry they work in. Chip makers are one of the largest employers, next to government and telecom.",
        "columns": [
          "Employer",
          "Share of electronics engineer jobs"
        ],
        "rows": [
          [
            "Federal government",
            "15 percent"
          ],
          [
            "Telecommunications",
            "14 percent"
          ],
          [
            "Semiconductor and other electronic component makers",
            "14 percent"
          ],
          [
            "Research and development labs",
            "9 percent"
          ],
          [
            "Architecture and engineering services",
            "8 percent"
          ]
        ],
        "close": [
          "Source: [BLS electrical and electronics engineers](https://www.bls.gov/ooh/architecture-and-engineering/electrical-and-electronics-engineers.htm), 98,200 electronics engineer jobs in 2025 with a median pay of $130,220 in May 2025, opened on 29 December 2026. BLS counts process engineers in other groups too, so this is one view of the chip workforce, not all of it.",
          "What to do with it: about one electronics engineer in seven works at a chip or component maker. Design tool and test sellers should add research labs and federal contractors to a chip brief, because the same engineers work there."
        ]
      }
    ],
    "atEnd": false
  }
};
const walk = (v: unknown, m: Record<string, string>): unknown => {
  if (typeof v === "string") return m[v] ?? v;
  if (Array.isArray(v)) return v.map((x) => walk(x, m));
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x, m)]));
  return v;
};
export const b27b1 = (page: RolePage): RolePage => {
  const o = overrides[page.key];
  if (!o) return page;
  const next = walk(page, o.map) as RolePage;
  if (o.plain) next.plain = true;
  next.tableSections = o.atEnd ? [...(next.tableSections ?? []), ...o.tables] : [...o.tables, ...(next.tableSections ?? [])];
  return next;
};
