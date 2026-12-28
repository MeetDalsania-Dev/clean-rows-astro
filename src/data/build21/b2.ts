// Build 21 B2: stronger text for 7 list pages. Applied on top of the page data in list-roles.ts,
// so list-roles.ts itself does not change. Each string in "map" replaces the same string in the page data.
import type { RolePage } from "../list-roles";
type Override = { plain: boolean; map: Record<string, string>; tables: NonNullable<RolePage["tableSections"]> };
const overrides: Record<string, Override> = {
  "food-and-beverage": {
    "plain": true,
    "map": {
      "Tell us which roles count. Plant and procurement leaders can come from one order, each labeled, so each group gets its own message.": "Decide who signs for what you sell. A sanitation supplier writes to the plant manager and an ingredient supplier to purchasing at head office. Both groups can sit in one labeled file.",
      "Match the role to your offer. Use this as a starting title map and adjust it.": "Food plants and drink makers buy through different teams, so start from the category and then the role.",
      "We do not sell a fixed food and beverage file, so there is no standard size. The company types and roles you choose change the count most. Adding distributors to a brief for makers widens the file more than adding locations.": "Food makers outnumber drink makers more than two to one. Census counted 26,064 food manufacturing companies and 11,415 beverage makers with paid staff in 2023. Breweries were the largest drink group with 4,951 companies, ahead of 4,325 wineries and 1,285 distilleries. Most of them had fewer than 20 staff, so the owner is often the buyer.",
      "One order can mix company types. For the food and beverage industry email list, tell us how to label each one so you can split the file later.": "A brewery that also runs a taproom or a bakery that also distributes, can sit in two groups. Tell us which label wins.",
      "A prebuilt database can work when you want every food and beverage contact in a broad category. When your offer only fits quality leaders at dairy makers, a list built to your brief keeps the file on target. Comparing data platforms? Read [B2B data subscriptions compared with a list you pay for once](/compare/b2b-data-subscriptions) for the comparison.": "A prebuilt food file mixes restaurants, grocers and food makers. When your offer fits plant managers at dairy processors, a list built to your brief keeps only those. See [B2B data subscriptions compared with a list you pay for once](/compare/b2b-data-subscriptions).",
      "Packaging suppliers, ingredient suppliers, equipment makers and agencies can brief the same kind of list with different roles and filters.": "Each seller below needs a different team at food and drink makers, so the titles change by row.",
      "Send the company types, categories and roles you want. Your free sample arrives within 24 hours, with no card, no call and no signup.": "Tell us the categories, company types and roles. Our free food and drink maker sample lands in your inbox the next working day at no cost.",
      "A food and beverage industry email list is a file of leaders at food makers, beverage brands and distributors with names, titles, verified business emails and company details. Packaging, ingredient and equipment companies use it for outreach. Clean Rows builds each food and beverage industry email list fresh to the company types and roles you choose.": "It is a file of owners, plant managers, buyers and product leaders at food makers, beverage brands and their distributors. You get exact titles, business emails and the category of each company. Packaging, ingredient and equipment firms use it to reach the people who buy.",
      "You send the company types, categories, roles and locations you want, plus any companies to leave out. A short form or an email to sales@cleanrowsdata.com is enough.": "You name the categories, such as dairy, snacks, craft beer or spirits, plus the company types, roles and states."
    },
    "tables": [
      {
        "at": "afterTitles",
        "id": "role-fnb-census",
        "kicker": "MAKERS BY CATEGORY",
        "heading": "Food and drink makers by category",
        "intro": "Census counts makers with paid staff. Drink makers are smaller on average, so the owner signs more often.",
        "columns": [
          "Category",
          "Companies",
          "Locations",
          "Staff"
        ],
        "rows": [
          [
            "Food manufacturing, all",
            "26,064",
            "31,130",
            "1,707,316"
          ],
          [
            "Beverage manufacturing, all",
            "11,415",
            "12,452",
            "279,743"
          ],
          [
            "Breweries",
            "4,951",
            "5,218",
            "98,647"
          ],
          [
            "Wineries",
            "4,325",
            "4,560",
            "65,478"
          ],
          [
            "Distilleries",
            "1,285",
            "1,349",
            "26,177"
          ],
          [
            "Soft drink makers",
            "402",
            "622",
            "71,454"
          ],
          [
            "Grocery wholesalers",
            "27,396",
            "34,928",
            "872,150"
          ]
        ],
        "close": [
          "The maker counts are from [Census Statistics of U.S. Businesses 2023](https://www.census.gov/data/tables/2023/econ/susb/2023-susb-annual.html), opened on 28 December 2026. One person craft makers with no employees do not appear in them.",
          "Wine makers: [TTB wine reports](https://www.ttb.gov/regulated-commodities/beverage-alcohol/wine/wine-statistics) counted 9,114 wine industry members filing reports in 2025, more than twice the Census count, because TTB also counts small producers without staff.",
          "What to do with it: soft drink makers are few but large, with about 180 staff each on average, so write to plant and procurement leaders by name. Breweries and distilleries are many and small, so brief them by state and write to the owner."
        ]
      }
    ]
  },
  "aviation": {
    "plain": true,
    "map": {
      "Aviation companies split buying across operations, maintenance and procurement. A maintenance director chooses parts and tooling, a flight operations leader owns crew and scheduling. Airport managers run terminals and ground services. The roles come from you and we match the titles to your brief before research begins.": "An airline buys through fleet, maintenance and procurement teams, while an airport buys through operations and facilities. A repair station is usually run by its owner and a director of maintenance. Name the company type first, then the team.",
      "Match the role to your offer. Use this as a starting title map and adjust it.": "Airlines, airports and repair stations buy different things, so start from the company type and then pick the role.",
      "We do not sell a fixed aviation file, so there is no standard size. The company types and roles you choose change the count most. Adding maintenance shops and parts suppliers to an airline brief widens the file more than adding locations.": "Aviation has few large buyers and many small shops. Census counted 331 scheduled passenger airlines with paid staff in 2023, next to 4,429 companies in support activities for air transportation, which includes most repair and ground service firms. FAA listed 402 primary commercial service airports for 2025, of which 30 were large hubs.",
      "One order can mix company types. Tell us how to label each one so you can split the file later.": "An airline that runs its own repair station sits in two groups. Tell us which label wins.",
      "A prebuilt database can be enough when you want every aviation contact in a broad category. When your offer only fits maintenance leaders at charter operators, a list built to your brief keeps every row relevant. Comparing data platforms? See [B2B data subscriptions compared with a list you pay for once](/compare/b2b-data-subscriptions).": "A prebuilt aviation file mixes flight schools, travel agents and airlines. When your offer only fits directors of maintenance at repair stations, a list built to your brief keeps only those. See [B2B data subscriptions compared with a list you pay for once](/compare/b2b-data-subscriptions).",
      "Parts suppliers, software vendors, training providers and staffing firms can brief the same kind of list with different roles and filters.": "Each seller below needs a different team at airlines, airports or repair stations.",
      "Send the company types, roles and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.": "Tell us the company types, roles and regions. A free aviation sample comes back within a day, with no card and no call.",
      "An aviation industry email list is a file of leaders at airlines, airports, maintenance shops and aviation suppliers with names, titles, verified business emails and company details. Parts, software and services companies use it for outreach. Clean Rows builds each aviation industry email list fresh to the company types and roles you choose.": "It is a file of fleet, maintenance, operations and procurement leaders at airlines, airports, repair stations and aviation suppliers. You get exact titles, business emails and the company type. Parts, software and training firms use it to reach the people who buy.",
      "You send the company types, roles, sizes and locations you want, plus any companies to leave out. A short form or an email to sales@cleanrowsdata.com is enough.": "You name the company types, such as airlines, repair stations or airports, plus the roles, sizes and regions."
    },
    "tables": [
      {
        "at": "afterTitles",
        "id": "role-av-census",
        "kicker": "AIRLINES, SHOPS AND MAKERS",
        "heading": "Aviation companies by type",
        "intro": "Census counts companies with paid staff. Airlines and aircraft makers are few and large. Support firms are many and small.",
        "columns": [
          "Company type",
          "Companies",
          "Locations",
          "Staff"
        ],
        "rows": [
          [
            "Scheduled passenger airlines",
            "331",
            "1,858",
            "487,672"
          ],
          [
            "Scheduled freight airlines",
            "202",
            "375",
            "13,454"
          ],
          [
            "Charter passenger operators",
            "1,432",
            "1,631",
            "41,913"
          ],
          [
            "Support activities for air transportation",
            "4,429",
            "6,822",
            "245,625"
          ],
          [
            "Aircraft makers",
            "302",
            "358",
            "172,941"
          ],
          [
            "Aircraft engine and parts makers",
            "292",
            "440",
            "75,499"
          ],
          [
            "Other aircraft parts makers",
            "758",
            "966",
            "104,573"
          ]
        ],
        "close": [
          "Companies: [Census Statistics of U.S. Businesses 2023](https://www.census.gov/data/tables/2023/econ/susb/2023-susb-annual.html), United States, opened on 28 December 2026. Census counts firms with paid staff, not aircraft or airports.",
          "Airports: [FAA commercial service enplanements for 2025](https://www.faa.gov/airports/planning_capacity/passenger_allcargo_stats/passenger/arp-cy2025-commercial-service-enplanements-preliminary.pdf) lists 30 large hubs, 35 medium hubs, 79 small hubs and 258 nonhub primary airports. Mechanics: [BLS aircraft and avionics equipment mechanics and technicians](https://www.bls.gov/ooh/installation-maintenance-and-repair/aircraft-and-avionics-equipment-mechanics-and-technicians.htm) counted 140,000 aircraft mechanic jobs in 2025, 30 percent in support activities and 26 percent at airlines.",
          "What to do with it: for parts and tooling, brief support firms and repair stations by region and write to the director of maintenance. For airline deals, name the carriers one by one, because 42 airline companies with 500 or more staff employ almost all airline staff."
        ]
      }
    ]
  },
  "c-level-executives": {
    "plain": true,
    "map": {
      "A C level list puts the leadership team in one file, so you can reach several people at each target company. You choose which of the six titles to include and we match the titles to your brief before research starts.": "A C level file holds the whole top team of each target company, so one account can get a CEO note and a CFO note on the same day. You pick which chiefs count for your offer.",
      "Match the titles to your offer, because each leader owns a different budget. For the C level executives email list, use this as a starting title map and adjust it to your brief.": "Each chief below owns a different budget. Put the one who signs first and the one who uses your product second.",
      "We do not sell a fixed file of executives, so there is no standard size. Company size changes the count most: smaller companies often have only a CEO and a CFO, while larger ones carry the full team.": "The chiefs are few next to the teams below them. BLS counted 291,600 chief executive jobs in 2025, against 879,700 financial managers and 685,800 computer and information systems managers. A small company has one CEO and no other chief, so a full C level team only exists from a few hundred staff upward.",
      "Some people hold two titles at once, so tell us how to treat them. You can add industry, company size and location to any title.": "A founder can be CEO and CTO at once. Tell us whether such a person counts under one title or both.",
      "A prebuilt database can be enough when you want every executive in a broad category. When your offer needs the right mix of titles at a set of target accounts, a list built to your brief keeps every row relevant. Comparing this with a data platform? Read [B2B data subscriptions compared with a list you pay for once](/compare/b2b-data-subscriptions) for the comparison.": "A prebuilt executive file counts every owner who calls themselves CEO, from one person shops to national groups. When your offer needs the CFO and CIO of mid sized firms, a list built to your brief keeps only those. See [B2B data subscriptions compared with a list you pay for once](/compare/b2b-data-subscriptions).",
      "Account based teams, consultancies, event organizers and agencies can all brief the same kind of list with different titles and filters.": "Each seller below wants a different mix of chiefs at the same accounts.",
      "Send the titles, industries, company sizes and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.": "Tell us which chiefs, company sizes and industries you want. A free C level sample comes back within a day, with no card and no call.",
      "A C level executives email list is a file of CEOs, CFOs, COOs, CMOs, CTOs and CIOs with names, titles, verified business emails and company details. Account based teams, consultancies and event organizers use it for outreach. Clean Rows builds each C level executives email list fresh to the titles and industries you choose.": "It is a file of CEOs, CFOs, COOs, CMOs, CTOs and CIOs at the companies you choose, with exact titles, business emails and company details. Account based sales teams, consultancies and event firms use it to reach several chiefs at each account.",
      "Do you include mobile numbers?": "How many C level executives are there?",
      "Yes, where public sources list one. Each mobile number in the file comes from a public source and is marked, so you can see which rows have one. The file also carries the company HQ phone where one is listed.": "There is no single count. BLS counted 291,600 chief executive jobs in 2025 and 27 percent of them were self employed. Other chiefs are counted inside larger groups, such as financial managers or marketing managers.",
      "Research starts when you order; nothing comes from a stored file. Emails go through two verification tools, then a person reviews the whole list.": "Research starts when you order, so a CFO who left after a funding round is not in the file. Every business email is verified before delivery.",
      "You send the titles, contacts per company, industries, company sizes, locations and any companies to leave out. A short form or an email to sales@cleanrowsdata.com is enough.": "You name the chiefs, contacts per company, industries, company sizes and target accounts."
    },
    "tables": [
      {
        "at": "afterTitles",
        "id": "role-clevel-bls",
        "kicker": "THE CHIEFS AND THEIR TEAMS",
        "heading": "Each chief and the team that reports to them",
        "intro": "BLS counts the chief executive alone. The other chiefs sit inside the larger manager groups below. Use the team size to judge how far a product reaches.",
        "columns": [
          "Chief",
          "BLS group that holds the team",
          "Jobs 2025",
          "Median pay May 2025"
        ],
        "rows": [
          [
            "CEO",
            "Chief executives",
            "291,600",
            "$213,990"
          ],
          [
            "CFO",
            "Financial managers",
            "879,700",
            "$166,570"
          ],
          [
            "CIO and CTO",
            "Computer and information systems managers",
            "685,800",
            "$175,140"
          ],
          [
            "CMO",
            "Marketing managers",
            "421,600",
            "$166,790"
          ],
          [
            "Chief people officer",
            "Human resources managers",
            "224,900",
            "$149,280"
          ]
        ],
        "close": [
          "Sources: [BLS top executives](https://www.bls.gov/ooh/management/top-executives.htm), [BLS financial managers](https://www.bls.gov/ooh/management/financial-managers.htm), [BLS computer and information systems managers](https://www.bls.gov/ooh/management/computer-and-information-systems-managers.htm), [BLS advertising, promotions and marketing managers](https://www.bls.gov/ooh/management/advertising-promotions-and-marketing-managers.htm) and [BLS human resources managers](https://www.bls.gov/ooh/management/human-resources-managers.htm), all opened on 28 December 2026. The manager groups hold the chiefs and the managers below them, so only the first row counts chiefs alone.",
          "What to do with it: 27 percent of chief executives are self employed, which means many CEOs run very small firms. Set a size floor before you order a C level list, then pick one or two chiefs per account."
        ]
      }
    ]
  },
  "cmo": {
    "plain": true,
    "map": {
      "The top marketing title changes with company size. Large companies have a CMO, mid sized ones a VP of marketing and smaller ones a head of marketing who owns the whole budget. You choose the titles and we match them to your brief before research starts.": "A software firm with 80 staff has a head of marketing, a bank with 5,000 a CMO and several VPs. Send the titles you see at your best customers and we match them.",
      "Pick the rows that fit and set how senior each title should be. Marketing managers are left out unless you ask. A CMO list for large companies and a head of marketing list for smaller ones can come from one order with two title rules.": "Pick the rows that sign your contracts. Marketing managers stay out unless you add them. One order can hold CMOs at large firms and heads of marketing at small ones, each with its own rule.",
      "Match the title to the size of the company, because the top marketing title changes as a company grows. Adjust the rows to fit your offer before you send the brief.": "Start from the size bands below and change them to fit your price.",
      "We do not sell a fixed file of marketing leaders, so there is no standard size. Company size changes the count most: CMOs at large companies in one industry return far fewer rows than heads of marketing at small companies across a large region.": "Marketing leaders sit mostly in business services. BLS counted 421,600 marketing manager jobs in 2025 and the largest group, professional, scientific and technical services, held 23 percent. CMOs are the top of that group, found mostly at companies with several hundred staff or more.",
      "People can own several functions, so tell us how to treat them. You can add industry, company size and location to any function.": "At a mid sized firm one leader can own brand, demand and communications. Tell us whether such a person counts once or under each function.",
      "A prebuilt database can be enough when you want every CMO in a broad category. For an offer that suits one slice of the market, a list built to your brief avoids paying for rows outside it. Not sure a list suits you better than a platform? Our page on [subscription or pay per list](/compare/b2b-data-subscriptions) sets out the trade offs.": "A prebuilt CMO file mixes fractional CMOs, agency owners and in house officers. When your offer suits CMOs of retail chains, a list built to your brief keeps only those. See [B2B data subscriptions compared with a list you pay for once](/compare/b2b-data-subscriptions).",
      "Clean Rows builds CMO email lists by function, including demand generation, brand, product marketing and growth. Each person is matched by the title shown in public sources.": "Demand, brand, product marketing and growth leaders buy different tools. Each person is placed under the function their own title names.",
      "Martech companies, agencies, media sellers and event organizers can all brief the same kind of list with different titles and filters.": "Each seller below needs a different marketing leader, so the titles change by row.",
      "Send the titles, industries, company sizes and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.": "Tell us the marketing titles, company sizes and industries. A free CMO sample comes back within a day, with no card and no call.",
      "A CMO email list is a file of chief marketing officers, VPs of marketing and heads of marketing with names, titles, verified business emails and company details. Martech companies, agencies and media sellers use it for outreach. Clean Rows builds each CMO email list fresh to the titles and industries you choose.": "It is a file of chief marketing officers, VPs of marketing and heads of marketing at the companies you choose, with exact titles and business emails. Martech firms, agencies and media sellers use it to reach the person who owns the marketing budget.",
      "Do you include mobile numbers?": "How many marketing managers are in the US?",
      "Yes, if one appears in public sources. Where a public source lists a mobile number we add it and mark the row. You also get the company HQ phone where one is listed.": "BLS counted 421,600 marketing manager jobs and 33,200 advertising and promotions manager jobs in 2025. CMOs sit at the top of the first group. The median pay of marketing managers was $166,790 in May 2025.",
      "Each CMO email list is researched when you order, not pulled from a stored file. Two verification tools check each email and a person reads the CMO email list before it ships.": "Each CMO email list is researched when you order, so a CMO who moved after a rebrand is not in the file. Every business email is verified before delivery."
    },
    "tables": [
      {
        "at": "afterTitles",
        "id": "role-cmo-bls",
        "kicker": "WHERE MARKETING LEADERS WORK",
        "heading": "Marketing managers by employer",
        "intro": "BLS counts marketing managers by the industry they work in. CMOs follow the same pattern at the top.",
        "columns": [
          "Employer",
          "Share of marketing manager jobs"
        ],
        "rows": [
          [
            "Professional, scientific and technical services",
            "23 percent"
          ],
          [
            "Management of companies",
            "12 percent"
          ],
          [
            "Finance and insurance",
            "10 percent"
          ],
          [
            "Information, such as software and media",
            "10 percent"
          ],
          [
            "Wholesale trade",
            "10 percent"
          ]
        ],
        "close": [
          "Source: [BLS advertising, promotions and marketing managers](https://www.bls.gov/ooh/management/advertising-promotions-and-marketing-managers.htm), 421,600 marketing manager jobs in 2025, opened on 28 December 2026. BLS counts jobs, not companies and does not split out CMOs.",
          "Agencies: [Census Statistics of U.S. Businesses 2023](https://www.census.gov/data/tables/2023/econ/susb/2023-susb-annual.html) counted 14,223 advertising agencies with paid staff in 2023. BLS adds that 35 percent of advertising and promotions managers are self employed.",
          "What to do with it: martech and media sellers should start with software, finance and business services firms, where marketing teams are largest. Agencies that want to win clients should leave other agencies out of the brief."
        ]
      }
    ]
  },
  "medical-device-manufacturers": {
    "plain": true,
    "map": {
      "Device makers buy through several teams. Owners and executives sign off, operations runs production and suppliers, quality and regulatory own compliance and sales leaders run the commercial team. You choose the roles and we match the titles to your brief before research starts.": "A device maker buys through quality, regulatory, operations and commercial teams. Quality owns supplier audits, regulatory owns submissions and operations owns the line. The device class decides how much of that weight sits with quality and regulatory.",
      "Tell us which rows you want and which device categories count. Field staff are left out by default. A quality list and a regulatory list can come from one order with two title rules.": "Pick the rows that sign your contracts. Field sales staff stay out by default. One order can hold regulatory leaders at Class III makers and plant leaders at instrument makers, each with its own rule.",
      "Match the role to your offer, because each team buys different things. Use this as a starting title map and adjust it to your brief.": "Each team below owns a different budget at a device maker.",
      "Sales training, distribution and software companies use the same list to reach commercial leaders at device makers. Each medical device manufacturers row carries the company name, domain and location next to the verified email. For neurology practices, see the [neurologist email list](/lists/neurologists-email-list).": "Sales training, distribution and software firms use it to reach the commercial leaders who launch a device after clearance.",
      "One company can make several categories, so tell us how to treat it. You can add role, company size and location to any category.": "A maker of both instruments and implants sits in two groups. Tell us which label wins.",
      "A prebuilt database can be enough when you want every device maker in a broad category. When your offer only suits regulatory leaders at one kind of device maker, a list built to your brief keeps every row relevant. Not sure a list suits you better than a platform? Our page on [subscription or pay per list](/compare/b2b-data-subscriptions) sets out the trade offs.": "A prebuilt device file mixes makers, distributors and repair shops. When your offer fits regulatory leaders at implant makers, a list built to your brief keeps only those. See [B2B data subscriptions compared with a list you pay for once](/compare/b2b-data-subscriptions).",
      "Contract manufacturers, quality and regulatory providers and sales partners can all brief the same kind of list with different roles and filters.": "Each seller below needs a different team at device makers.",
      "Send the roles, device categories, company sizes and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.": "Tell us the device categories, roles and sizes. A free device maker sample comes back within a day, with no card and no call.",
      "A medical device manufacturers email list is a file of owners and operations, quality, regulatory and sales leaders at device makers with names, titles, verified business emails and company details. Contract manufacturers, quality software companies and regulatory consultancies use it for outreach. Clean Rows builds each list fresh to the roles and device categories you choose.": "It is a file of owners and quality, regulatory, operations and sales leaders at companies that make medical devices. You get exact titles, business emails and the device category of each company. Contract makers, test labs and consultants use it to reach the people who buy.",
      "Do you include mobile numbers?": "Do medical device makers have to register with FDA?",
      "Yes, if one appears in public sources. Mobile numbers appear only where a public source lists them and each one is marked. You also get the company HQ phone where one is listed.": "Yes. FDA says owners or operators of establishments that produce or distribute devices for US use must register every year. Devices fall into Class I, II or III and most Class III devices need premarket approval.",
      "Each medical device manufacturers email list is researched when you order, not pulled from a stored file. Two verification tools check each email and a person reads the medical device manufacturers email list before it ships.": "Each list is researched when you order, so a regulatory director who moved after an acquisition is not in the file. Every business email is verified before delivery.",
      "You send the roles, device categories, company sizes, locations and any companies to leave out. A short form or an email to sales@cleanrowsdata.com is enough.": "You name the device categories, such as instruments, implants or diagnostics, plus the roles, sizes and states."
    },
    "tables": [
      {
        "at": "afterTitles",
        "id": "role-md-census",
        "kicker": "MAKERS BY DEVICE TYPE",
        "heading": "Medical device makers by device type",
        "intro": "Census counts makers with paid staff in each device group. The device class from FDA tells you how heavy quality and regulatory work is.",
        "columns": [
          "Device group",
          "Companies",
          "Locations",
          "Staff"
        ],
        "rows": [
          [
            "Surgical appliances and supplies",
            "1,547",
            "1,804",
            "93,937"
          ],
          [
            "Surgical and medical instruments",
            "1,104",
            "1,310",
            "132,354"
          ],
          [
            "Electromedical apparatus",
            "772",
            "892",
            "94,361"
          ],
          [
            "Dental equipment and supplies",
            "466",
            "503",
            "16,518"
          ],
          [
            "Ophthalmic goods",
            "282",
            "426",
            "23,391"
          ]
        ],
        "close": [
          "Companies: [Census Statistics of U.S. Businesses 2023](https://www.census.gov/data/tables/2023/econ/susb/2023-susb-annual.html), United States, opened on 28 December 2026. Makers without paid staff and foreign makers that sell into the US are not in it.",
          "Rules: [FDA overview of device regulation](https://fda.gov/medical-devices/device-advice-comprehensive-regulatory-assistance/overview-device-regulation) puts devices in Class I, II or III and control rises with the class. [FDA device registration and listing](https://www.fda.gov/medical-devices/how-study-and-market-your-device/device-registration-and-listing) says device establishments must register every year. FDA gives no count of registered makers on these pages.",
          "What to do with it: California led every group, with 267 instrument plants and 203 electromedical plants. Quality and regulatory services should start with electromedical and instrument makers, where higher class devices are common. Dental and ophthalmic makers are small, so write to the owner."
        ]
      }
    ]
  },
  "ai-machine-learning-professionals": {
    "plain": true,
    "map": {
      "Tell us which families you want and how senior people should be. We leave out students, interns and people who only list AI as a skill unless you ask. Data scientists and data engineers can be added as a separate rule. An engineer list for a product launch and a leader list for the sales team can come from one order with two title rules.": "Pick the title families and the level that fits your offer. Students, interns and people who only list AI as a skill stay out. One order can hold ML engineers at software firms and heads of AI at banks, each with its own rule.",
      "There is no standard size, because we do not sell a fixed file. Each list is researched for your order, so the number of rows depends on the titles, seniority, company types and locations you set. Heads of AI at mid sized banks return far fewer rows than all machine learning engineers at software companies. The count is known only after the build runs.": "AI work is spread across many employers. BLS counted 275,600 data scientist jobs and 38,600 computer and information research scientist jobs in 2025. The federal government held 31 percent of the research scientists, a group many sellers forget. Census counted 10,315 research and development companies in the physical, engineering and life sciences with paid staff in 2023.",
      "Technical recruiters use it to reach AI leaders who are hiring and to approach engineers at their work address about a new role. The AI and machine learning email list holds work contacts only: no CVs, no candidate profiles and no personal emails. For lists of employers to win as clients, see [B2B lead lists for recruiters](/for/recruitment).": "Technical recruiters use it to reach heads of AI who are growing a team and to approach ML engineers at their work address. Data labeling, GPU cloud and model tooling firms use it to reach the engineers who test a tool before the budget holder signs.",
      "AI titles are new and people move between them, so the date a file was gathered matters for this list. A list built to your brief is researched after you order, against the titles you set. Comparing with a seat based platform? Read [B2B data subscriptions compared with a list you pay for once](/compare/b2b-data-subscriptions) for the comparison.": "AI titles change every year and engineers move between them, so an old file misses half the new names. A list researched after you order uses the titles people hold now. See [B2B data subscriptions compared with a list you pay for once](/compare/b2b-data-subscriptions).",
      "An AI and machine learning email list is a file of AI engineers, machine learning engineers, AI consultants and related roles with names, exact titles, verified work emails, LinkedIn URLs where found and company details. AI tool companies, recruiters and event teams use it for outreach. Clean Rows builds each list fresh to the titles and seniority you choose.": "It is a file of AI engineers, machine learning engineers, AI researchers and heads of AI at the companies you choose. You get exact titles, business emails and company details. Tool makers, cloud providers and recruiters use it to reach the people who build and buy.",
      "No. The AI and machine learning email list holds work contacts for outreach: names, titles, work emails and company details. It has no CVs, candidate profiles or personal emails.": "No. It holds work contacts for business outreach: names, titles, business emails and company details. Recruiters use it to reach hiring leaders and to send a first note to engineers at their work address.",
      "Can I get a free sample first?": "Where do AI and machine learning professionals work?",
      "Yes. Send the AI titles, seniority, company types and locations you want and we deliver a free sample within 24 hours. No card, no call and no signup.": "BLS counted 275,600 data scientist jobs in 2025, led by publishing and content providers with 12 percent and insurance carriers with 10 percent. Research scientists work mostly in the federal government, computer systems design and research labs. Name those employers in your brief.",
      "You send title families, seniority, company types, locations and any companies to leave out. A short form or an email to sales@cleanrowsdata.com is enough.": "You name the AI title families, seniority, company types and locations, plus companies to leave out."
    },
    "tables": [
      {
        "at": "afterTitles",
        "id": "role-ai-bls",
        "kicker": "AI JOBS IN NUMBERS",
        "heading": "AI and data jobs by occupation and employer",
        "intro": "BLS has no single AI occupation. These two groups hold most of the people who build models.",
        "columns": [
          "What is counted",
          "Figure",
          "Source"
        ],
        "rows": [
          [
            "Data scientist jobs",
            "275,600",
            "BLS 2025"
          ],
          [
            "Projected growth of data scientist jobs",
            "35 percent",
            "BLS 2025 to 2035"
          ],
          [
            "Data scientist median pay",
            "$120,230",
            "BLS May 2025"
          ],
          [
            "Computer and information research scientist jobs",
            "38,600",
            "BLS 2025"
          ],
          [
            "Share of research scientists in the federal government",
            "31 percent",
            "BLS 2025"
          ],
          [
            "Research and development companies, physical and engineering sciences",
            "10,315",
            "Census 2023"
          ],
          [
            "Computer systems design companies",
            "129,126",
            "Census 2023"
          ]
        ],
        "close": [
          "Sources: [BLS data scientists](https://www.bls.gov/ooh/math/data-scientists.htm), [BLS computer and information research scientists](https://www.bls.gov/ooh/computer-and-information-technology/computer-and-information-research-scientists.htm) and [Census Statistics of U.S. Businesses 2023](https://www.census.gov/data/tables/2023/econ/susb/2023-susb-annual.html), all opened on 28 December 2026. BLS counts jobs and Census counts companies with paid staff. Neither counts AI engineers as a group of their own.",
          "What to do with it: ML tooling sells first to software and insurance teams, where data scientists cluster. Research compute and lab tools sell to government contractors and research firms, so add those company types to the brief."
        ]
      }
    ]
  },
  "mortgage-brokers": {
    "plain": true,
    "map": {
      "Who buys depends on the size of the firm. At a small brokerage the owner decides everything, while larger firms have branch managers and operations leaders who run systems and lender relationships. Your brief sets the roles and we match the titles before research starts.": "A brokerage owner buys leads, software and compliance help for the whole shop. At an independent mortgage lender the head of production buys for many loan officers. Pick the level before the title.",
      "Tell us which rows you want and whether loan officers at banks count. We include brokerages and independent mortgage firms by default. An owner list and a loan officer list can come from one order with two title rules.": "Pick the rows that buy from you. Brokerages and independent lenders are in by default, bank loan officers only if you ask, because a bank buys at head office.",
      "Match the role to the size of the firm, because the person who buys changes as a firm grows. Treat it as a first draft of your title rules and change it to suit what you sell.": "Start from the firm size below and change it to fit your offer.",
      "We do not sell a fixed file of brokers, so there is no standard size. Role and loan focus change the count most: commercial mortgage brokers in a few areas return far fewer rows than all residential loan officers across a large region.": "Brokers are many and small, lenders fewer and larger. Census counted 8,969 mortgage and loan broker companies with paid staff in 2023 and 8,658 of them had fewer than 20 staff. Real estate credit companies, the group that holds most nonbank lenders, numbered 3,530 but ran 16,591 offices.",
      "Lead sellers, marketing agencies and title companies use the same list to reach loan officers who want more clients. Each row carries the firm name, domain and location next to the verified email.": "Lead sellers, marketing agencies and title companies use it to reach loan officers who must find their own borrowers.",
      "One firm can list several of these, so tell us how to treat it. You can add firm size, location and roles to any focus.": "A firm that brokers and also lends sits in two groups. Tell us which label wins.",
      "A prebuilt database can be enough when you want every broker in a broad region. When your offer only suits one loan focus or firm size, a list built to your brief keeps every row relevant. Thinking about a data platform instead? See [B2B data subscriptions compared with a list you pay for once](/compare/b2b-data-subscriptions).": "A prebuilt mortgage file mixes bank tellers, real estate agents and loan officers. When your offer suits owners of small brokerages, a list built to your brief keeps only those. See [B2B data subscriptions compared with a list you pay for once](/compare/b2b-data-subscriptions).",
      "Lenders, mortgage software companies, lead sellers and title companies can all brief the same kind of list with different roles and filters.": "Each seller below needs a different mortgage role, so the titles change by row.",
      "Send the roles, loan focus, firm sizes and locations you want. Your free sample arrives within 24 hours, with no card, no call and no signup.": "Tell us the roles, loan focus and states. A free sample of broker and loan officer rows comes back within a day, with no card and no call.",
      "A mortgage brokers email list is a file of mortgage brokers, loan officers and brokerage owners with names, titles, verified business emails and firm details. Lenders, mortgage software and lead companies use it for outreach. Clean Rows builds each mortgage brokers email list fresh to the roles and areas you choose.": "It is a file of mortgage brokers, loan officers and brokerage owners at brokerages and independent lenders. You get exact titles, business emails and the firm. Lenders, software firms and lead sellers use it to reach the people who originate loans.",
      "Do you include mobile numbers?": "Do loan officers need a license?",
      "Yes, where one is found in public sources. We add a mobile number when a public source shows one and mark every row that has it. Every row also has the firm phone where one is listed.": "Yes. BLS notes that mortgage loan officers must hold a Mortgage Loan Originator license, renewed every year. Licensed people can be looked up in NMLS Consumer Access. BLS counted 283,000 loan officer jobs in 2025.",
      "We research the mortgage brokers email list after you order instead of exporting an old file. Each address is verified twice and the mortgage brokers email list gets a human review before delivery.": "We research the list after you order, so a loan officer who moved to another lender last quarter is not in the file. Every business email is verified before delivery.",
      "You send the roles, loan focus, firm type and size, locations and any firms to leave out. A short form or an email to sales@cleanrowsdata.com is enough.": "You name the roles, loan focus, firm type and size and the states, plus firms to leave out."
    },
    "tables": [
      {
        "at": "afterTitles",
        "id": "role-mort-census",
        "kicker": "BROKERS AND LENDERS",
        "heading": "Mortgage brokers and lenders in numbers",
        "intro": "Census counts broker and lender companies with paid staff. BLS counts the loan officers who work for them.",
        "columns": [
          "What is counted",
          "Figure",
          "Source"
        ],
        "rows": [
          [
            "Mortgage and loan broker companies",
            "8,969",
            "Census 2023"
          ],
          [
            "Broker offices",
            "9,792",
            "Census 2023"
          ],
          [
            "Broker companies with fewer than 20 staff",
            "8,658",
            "Census 2023"
          ],
          [
            "Broker offices in California",
            "2,433",
            "Census 2023"
          ],
          [
            "Real estate credit companies",
            "3,530",
            "Census 2023"
          ],
          [
            "Real estate credit offices",
            "16,591",
            "Census 2023"
          ],
          [
            "Loan officer jobs",
            "283,000",
            "BLS 2025"
          ],
          [
            "Share of loan officers in credit intermediation",
            "80 percent",
            "BLS 2025"
          ]
        ],
        "close": [
          "Sources: [Census Statistics of U.S. Businesses 2023](https://www.census.gov/data/tables/2023/econ/susb/2023-susb-annual.html) and [BLS loan officers](https://www.bls.gov/ooh/business-and-financial/loan-officers.htm), both opened on 28 December 2026. Census counts firms with paid staff, so brokers who work alone are missing. BLS counts all loan officers, including those for car and business loans.",
          "What to do with it: California holds about one broker office in four, so a national brief is a California brief first. For lenders, ask for one contact per branch, because 176 large real estate credit companies ran 10,012 offices."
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
export const b21b2 = (page: RolePage): RolePage => {
  const o = overrides[page.key];
  if (!o) return page;
  const next = walk(page, o.map) as RolePage;
  if (o.plain) next.plain = true;
  next.tableSections = [...o.tables, ...(next.tableSections ?? [])];
  return next;
};
