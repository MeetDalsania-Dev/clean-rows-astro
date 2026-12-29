// Build 27 A2: stronger text for 6 list pages. Laid over the page data of list-roles.ts,
// so list-roles.ts itself does not change. "set" replaces whole fields, "tables" are new, "texts" replaces single strings in the old tables, "keep" names old questions that stay after the new ones.
import type { RolePage } from "../list-roles";
type Table = NonNullable<RolePage["tableSections"]>[number];
type Override = { set: Record<string, unknown>; tables: Table[]; drop: string[]; texts: Record<string, string>; keep?: string[] };
const overrides: Record<string, Override> = {
  "cfo": {
    "set": {
      "plain": true,
      "prebuilt": {
        "close": "A prebuilt file can be quicker when your market matches the categories of the seller. For a narrow group, such as finance leaders at logistics companies with 200 to 1,000 staff, a list researched to your brief wastes fewer emails. Weighing a seat based data tool instead? See [per list vs per seat pricing compared](/compare/b2b-data-subscriptions)."
      },
      "faqs": [
        [
          "How many CFOs are there?",
          "BLS does not publish a separate number for CFOs. It counted 879,700 financial manager jobs in 2025, which covers controllers, treasurers and other finance leads. Ask for CFO, VP of Finance and Finance Director by company size to reach the senior person."
        ],
        [
          "How do I find the CFO of a company?",
          "For a listed company open the annual report, because the CFO signs it. For a private company look at the leadership page and at press releases about funding. For hundreds of companies a list researched to your brief is faster."
        ],
        [
          "Can I buy a VP of Finance email list on its own?",
          "Yes. Brief VP of Finance as the only title and we leave CFOs out. You can also ask for VPs of Finance only at companies that have no CFO."
        ],
        [
          "What is a CFO email list?",
          "A CFO email list is a file of finance leaders, such as CFOs, VPs of Finance and Finance Directors, with verified business emails, titles and company details. Finance software companies, advisers and agencies use it to reach the people who own budgets and spending decisions. Clean Rows builds each CFO email list fresh to the buyer's ICP."
        ],
        [
          "Who reports to the CFO?",
          "Usually the Controller, the head of FP&A, the Treasurer and the heads of tax and accounting. At smaller companies a Finance Director or Head of Finance may cover several of these jobs. The CFO reports to the CEO and often works closely with the board."
        ],
        [
          "What is the difference between a CFO and a Finance Director?",
          "A CFO is the chief finance executive and usually sits on the leadership team of a larger company. A Finance Director often runs finance at a mid sized company or reports to the CFO at a larger one. Include both titles to cover every company size."
        ]
      ],
      "extra": {
        "paragraphs": [
          "One brief can hold one industry, with company size and location on top. Hospitals call the money side revenue cycle, so they have their own [hospital CFO email list](/lists/hospital-cfo-email-list).",
          "Do you sell to other leaders too? Take the [CEO email list](/lists/ceo-email-list) or the [HR directors email list](/lists/hr-director-email-list). All packages stand on the [pricing page](/pricing)."
        ]
      }
    },
    "tables": [
      {
        "at": "afterTitles",
        "id": "role-cfo-official",
        "kicker": "COMPANIES WITH A CFO",
        "heading": "Which industries have the most companies with a finance chief?",
        "intro": "Count companies by size and not job titles. From 100 staff a finance chief is normal in our reading.",
        "columns": [
          "Industry",
          "20 to 99 staff",
          "100 to 499 staff",
          "500 or more staff"
        ],
        "rows": [
          [
            "Health care and social assistance",
            "79,916",
            "18,779",
            "4,544"
          ],
          [
            "Manufacturing",
            "44,702",
            "12,288",
            "4,235"
          ],
          [
            "Professional services",
            "44,583",
            "9,229",
            "3,965"
          ],
          [
            "Wholesale",
            "29,728",
            "7,588",
            "3,368"
          ],
          [
            "Construction",
            "56,449",
            "7,671",
            "1,343"
          ],
          [
            "Finance and insurance",
            "10,843",
            "3,815",
            "1,852"
          ],
          [
            "All industries",
            "570,276",
            "95,531",
            "21,685"
          ]
        ],
        "close": [
          "Source: [Census Bureau, Statistics of U.S. Businesses 2023](https://www.census.gov/data/tables/2023/econ/susb/2023-susb-annual.html), our sums. It counts companies and not CFOs. A company can stand in more than one industry, so do not add the rows.",
          "What to do with it: 10,000 finance chiefs need a wide brief. Finance and insurance has only 5,667 companies with 100 staff or more. Take the 20 to 99 group as well and ask for the controller."
        ]
      }
    ],
    "drop": [],
    "keep": ["What does a VP of Finance do that a CFO does not?", "Can I include chief accounting officers?", "Should I contact the CFO or the Controller?", "How do I find a CFO's email address?", "Can I get finance leaders in one industry only?", "Is a CFO email database different from a CFO email list?", "Do private companies have CFOs?", "What information should a CFO email list include?", "Is a bought CFO email list ready for outreach?"],
    "texts": {}
  },
  "hr-director": {
    "set": {
      "plain": true,
      "faqs": [
        [
          "How many HR directors are there?",
          "BLS counted 224,900 human resources manager jobs in 2025. HR directors are part of that group and chief HR officers are counted elsewhere. Ask for HR Director and Head of People at firms with 50 or more staff to reach the person who leads the function."
        ],
        [
          "How do I address an HR director in an email?",
          "Use the first name and the last name if you are not sure about Mr. or Ms. Avoid To whom it may concern."
        ],
        [
          "How do I find an HR email?",
          "The careers page often shows only a shared address for applicants. That is the wrong inbox for a seller. Look for the name of the HR director on the team page or on a professional profile and check the address before you send."
        ],
        [
          "Can I get a hospital HR directors email list?",
          "Yes. Set the industry to hospitals and name the HR titles you want, such as CHRO, VP of Human Resources or Talent Acquisition Director. Say if you want one contact per hospital or one per health system."
        ],
        [
          "Can I get payroll directors or benefits managers?",
          "Yes. Both are separate titles from HR director, so add them to the brief. Payroll often sits under finance in larger companies and we look there as well."
        ],
        [
          "What is an HR Director email list?",
          "An HR Director email list is a file of HR leaders, such as HR Directors, Heads of People and CHROs, with verified business emails, titles and company details. Recruiters, HR tech companies and agencies use it to reach the people who own hiring and people budgets. Clean Rows builds each HR Director email list fresh to the buyer's ICP."
        ],
        [
          "Should I contact the HR Director or Talent Acquisition?",
          "Contact Talent Acquisition when you sell recruiting services or hiring tools, since they own the hiring process. Contact the HR Director for HR software, benefits, training or policy work. You can include both in one brief."
        ],
        [
          "Who reports to the HR Director?",
          "Usually HR Managers and HR Business Partners, plus teams for Talent Acquisition, Learning and Development, Payroll and Benefits. At larger companies the HR Director reports to a CHRO or Chief People Officer. That makes the HR Director the right first contact for anything that changes how the whole HR team works."
        ]
      ],
      "extra": {
        "paragraphs": [
          "At larger companies the Chief Human Resources Officer (CHRO) owns the budget for HR software, benefits and training. A CHRO email list reaches that person directly. HR Directors and Heads of People run the work day to day.",
          "Many briefs put both levels in one human resources email list: CHROs and VPs of HR at large accounts, HR Directors and Heads of People at mid sized companies. An HR executives email list holds senior titles only.",
          "Selling to other leaders as well? See the [heads of marketing email list](/lists/marketing-director-email-list) and the [CFO email list](/lists/cfo-email-list). Prices stand on the [pricing page](/pricing)."
        ]
      }
    },
    "tables": [
      {
        "at": "afterTitles",
        "id": "role-hrd-official",
        "kicker": "HR BY STATE",
        "heading": "Where are the HR managers and the companies that need them?",
        "intro": "Most HR directors work at companies with 100 staff or more. The table shows both sides for the five states with the most HR managers.",
        "columns": [
          "State",
          "HR managers",
          "Companies with 100 to 499 staff",
          "Companies with 500 or more staff"
        ],
        "rows": [
          [
            "California",
            "27,450",
            "13,929",
            "7,010"
          ],
          [
            "Texas",
            "23,220",
            "11,611",
            "6,921"
          ],
          [
            "New York",
            "17,920",
            "7,905",
            "5,250"
          ],
          [
            "Illinois",
            "13,520",
            "6,117",
            "5,176"
          ],
          [
            "Florida",
            "11,570",
            "7,865",
            "5,569"
          ]
        ],
        "close": [
          "Sources: HR managers from the [Bureau of Labor Statistics, May 2025](https://data.bls.gov/oesprofile/?year=2025&major_group=110000&occupation=113121&measure=01&areas=INDUSTRY,STATE,MSA). Companies from the [Census Bureau, Statistics of U.S. Businesses 2023](https://www.census.gov/data/tables/2023/econ/susb/2023-susb-annual.html). A company counts in each state where it has staff, but its HR director sits in one place.",
          "What to do with it: filter by head office if you want one contact for each company. Florida has more companies of 100 to 499 staff than Illinois but fewer HR managers. So tools that save time are an easier sale there. Comparing sellers first? Read [where to buy B2B leads](/blog/where-to-buy-b2b-leads) and [what a lead list costs](/blog/b2b-lead-list-cost)."
        ]
      }
    ],
    "drop": [],
    "keep": ["Can I filter an HR directors email list by industry?", "How do I find an HR Director's email address?", "Where can I find an HR email list?", "How do I contact HR through email?", "Does each row name the company as well as the HR leader?", "Can I get a CHRO email list?", "What is in an HR email database from Clean Rows?"],
    "texts": {}
  },
  "physicians": {
    "set": {
      "plain": true,
      "extra": {
        "paragraphs": [
          "Device companies write to the specialists who use the product. Software companies write to practice owners and medical directors. Pharma teams invite doctors to courses.",
          "Selling to one specialty? See the [general practitioners](/lists/general-practitioners-email-list), [surgeons](/lists/surgeons-email-list), [orthopedic surgeons](/lists/orthopedic-surgeons-email-list), [plastic surgeons](/lists/plastic-surgeons-email-list) and [ophthalmologist](/lists/ophthalmologists-email-list) email lists. Selling to nursing leaders? See the [nurses email list](/lists/nurses-email-list). Selling to psychiatrists and therapists? See the [mental health professionals email list](/lists/mental-health-professionals-email-list). Compare sizes in the [packages section](#packages) or on our [pricing page](/pricing).",
          "Selling to the person who runs the hospital? See the [hospital CEO email list](/lists/hospital-ceo-email-list)."
        ]
      },
      "prebuilt": {
        "close": "A doctors email database is enough when you want every doctor in a broad field and look up new names every week. For one campaign in one specialty a list researched to your brief keeps every row relevant. Thinking about a data platform? See [B2B data subscriptions compared with a list you pay for once](/compare/b2b-data-subscriptions)."
      },
      "faqs": [
        [
          "Can I get a physician email list by state?",
          "Yes. Name one state or several and we research doctors who work there. Add the specialty, the size of the practice and the setting. We go by the place of work and not by the state of license, because license data is not part of our files."
        ],
        [
          "What email addresses do doctors use for work?",
          "In a practice it is often the domain of the practice. Employed doctors have an address of the hospital or the group. We leave personal addresses out, so a doctor with no work email is not in the file."
        ],
        [
          "How do I find the email address of a physician?",
          "Start with the website of the practice and with the staff page of the hospital. The national provider register gives name, specialty and practice address but no email column. So the email has to be researched."
        ],
        [
          "How many physicians are in Texas?",
          "AAMC counted 76,442 active physicians in Texas in 2025. Only California and New York had more. More than three in four of them work mainly in an office based practice. Choose the specialty before you order, because a file with every kind of doctor suits very few offers."
        ],
        [
          "What is a physicians email list?",
          "A physicians email list is a file of doctors, practice owners and medical directors with names, titles, verified business emails and practice details. Medical device, health software and pharma teams use it for outreach. Clean Rows builds each physicians email list fresh to the specialties and roles you choose."
        ]
      ],
      "useCasesTable": {
        "notes": [
          "The list never includes patient data or personal emails. Doctors with the letters DO stand in the same file as doctors with MD. Say so if you want one group only.",
          "See [lead lists for SaaS sales teams](/for/saas) or [B2B lead lists for agencies](/for/agencies)."
        ]
      }
    },
    "tables": [
      {
        "at": "afterTitles",
        "id": "role-phys-official",
        "kicker": "SPECIALTIES",
        "heading": "Which specialties are short of doctors?",
        "intro": "A full waiting room changes what a doctor buys. Where doctors are missing they want time. Where there are enough they want patients.",
        "columns": [
          "Specialty",
          "Doctors 2026",
          "Needed 2026",
          "Need covered 2026",
          "Need covered 2039"
        ],
        "rows": [
          [
            "Adult psychiatry",
            "37,820",
            "50,440",
            "75 percent",
            "45 percent"
          ],
          [
            "Family medicine",
            "113,100",
            "142,000",
            "80 percent",
            "72 percent"
          ],
          [
            "Internal medicine",
            "92,250",
            "114,870",
            "80 percent",
            "74 percent"
          ],
          [
            "Pediatrics",
            "63,510",
            "72,290",
            "88 percent",
            "75 percent"
          ],
          [
            "Cardiology",
            "38,140",
            "39,640",
            "96 percent",
            "88 percent"
          ],
          [
            "Dermatology",
            "15,020",
            "15,360",
            "98 percent",
            "98 percent"
          ],
          [
            "Emergency medicine",
            "66,040",
            "64,420",
            "103 percent",
            "122 percent"
          ],
          [
            "All physicians",
            "1,016,760",
            "1,120,310",
            "91 percent",
            "84 percent"
          ]
        ],
        "close": [
          "Source: [Health Resources and Services Administration, workforce projections 2026](https://data.hrsa.gov/topics/health-workforce/nchwa/workforce-projections), full time positions. It is a government model and assumes that most fields were in balance in 2024. Outside metro areas 42 percent of the need is covered. The [Bureau of Labor Statistics](https://www.bls.gov/ooh/healthcare/physicians-and-surgeons.htm) counts 862,800 jobs of physicians and surgeons in 2025.",
          "What to do with it: offer notes, scheduling and staffing to family doctors and psychiatrists. Offer marketing to dermatology. Say if doctors in hospitals count."
        ]
      }
    ],
    "drop": [],
    "keep": ["Can I get a primary care physicians email list?", "Can I get an internal medicine physicians email list?", "Are medical directors on a physicians email list?", "Can I filter by specialty?", "Do you verify medical licenses?", "Where do doctor email addresses come from?", "Can I get an osteopathic physicians email list?", "Do physician email lists include NPI numbers?", "Is a doctors email list the same as a patient list?"],
    "texts": {}
  },
  "hospital-hr-directors": {
    "set": {
      "faqs": [
        [
          "What is a hospital HR directors email list?",
          "A hospital HR directors email list is a file of the people who lead human resources in hospitals, with names, exact titles, hospital details and verified business emails. Clean Rows builds it by owner, bed size and HR area. 10,000 contacts cost $199, paid once."
        ],
        [
          "How do I address a hospital HR director in an email?",
          "Use the full name if you are not sure about Mr. or Ms. Name the hospital in the first line, because HR leaders of a system answer for several. Our file has the first name, the title and the hospital in separate columns."
        ],
        [
          "Which hospital jobs are the hardest to fill?",
          "The government expects that 85 percent of the need for licensed practical nurses is covered in 2026 and 70 percent in 2039. For registered nurses it expects 94 and 97 percent. The table on this page has seven jobs."
        ],
        [
          "Is the HR director or the recruiter the right contact?",
          "Take the HR director for benefits, software, training and contracts. Take the recruiter for job ads and candidates. In hospitals with under 100 beds one person often does both."
        ],
        [
          "Can I get HR contacts for a whole health system?",
          "Yes. Ask for the system level and for titles such as chief human resources officer or VP of HR. Add the local HR directors if the hospitals decide by themselves."
        ],
        [
          "What does a hospital HR director earn?",
          "Human resources managers in hospitals have a median pay of $139,380 a year (BLS, May 2025). That is a senior job, so write as you would to any department head. Leaders of a whole system stand one level higher."
        ]
      ]
    },
    "tables": [
      {
        "at": "afterTitles",
        "id": "role-hhr-official",
        "kicker": "JOBS THAT STAY OPEN",
        "heading": "Which hospital jobs are the hardest to fill?",
        "intro": "Licensed practical nurses today and in 2039. HR directors plan for years, so the last column matters as much as the second.",
        "columns": [
          "Job",
          "Working 2026",
          "Needed 2026",
          "Need covered 2026",
          "Need covered 2039"
        ],
        "rows": [
          [
            "Licensed practical nurses",
            "604,170",
            "711,240",
            "85 percent",
            "70 percent"
          ],
          [
            "Registered nurses",
            "3,019,950",
            "3,223,640",
            "94 percent",
            "97 percent"
          ],
          [
            "Physical therapists",
            "291,670",
            "307,160",
            "95 percent",
            "93 percent"
          ],
          [
            "Respiratory therapists",
            "130,000",
            "131,990",
            "98 percent",
            "89 percent"
          ],
          [
            "Surgical technologists",
            "113,220",
            "113,830",
            "99 percent",
            "94 percent"
          ],
          [
            "Pharmacists",
            "368,690",
            "373,930",
            "99 percent",
            "92 percent"
          ],
          [
            "Radiologic technologists",
            "219,790",
            "219,040",
            "100 percent",
            "104 percent"
          ]
        ],
        "close": [
          "Source: [Health Resources and Services Administration, workforce projections 2026](https://data.hrsa.gov/topics/health-workforce/nchwa/workforce-projections), full time positions in all places of work and not only in hospitals. It is a government model and assumes balance in 2024 for most jobs.",
          "What to do with it: put one job in your subject line and not staffing in general. For practical nurses offer training of your own staff. For respiratory therapists talk about keeping people, because the gap opens later."
        ]
      }
    ],
    "drop": [],
    "texts": {}
  },
  "vp-of-finance": {
    "set": {
      "faqs": [
        [
          "What is a VP of Finance email list?",
          "A VP of Finance email list is a file of the people who lead finance teams, with names, exact titles, verified business emails and company details. Software companies, accounting firms and lenders use it. Clean Rows builds it to your company size and industry and 10,000 contacts cost $199, paid once."
        ],
        [
          "How do I find the VP of Finance of a company?",
          "Search the leadership page and professional profiles for VP Finance, Vice President of Finance and SVP Finance, because the title is written in many ways. If there is none ask for the controller or the CFO. Check the address before you send."
        ],
        [
          "How large is a company when it hires a VP of Finance?",
          "There is no fixed rule. We see the title mostly between 50 and 500 staff. The Census counts 231,332 companies of that size in 2023. Below that the owner and a bookkeeper or a controller do the work."
        ],
        [
          "What is the difference between a VP of Finance and a CFO?",
          "The VP of Finance runs the team, the budget and the reports. The CFO sets the financial strategy and answers to the CEO and the board. Companies under about 200 staff often have only one of the two."
        ],
        [
          "Can I leave out banks and insurance companies?",
          "Yes and we suggest it unless you sell to them. About 32 percent of financial manager jobs are in finance and insurance (Bureau of Labor Statistics, 2025). Many of those people manage money for customers and do not buy tools for a finance team."
        ],
        [
          "Can I get a finance director email list as well?",
          "Yes. Name Finance Director in the brief, alone or next to VP of Finance. The two titles often mean the same job at different companies, so one order with both gives a fuller file."
        ]
      ]
    },
    "tables": [
      {
        "at": "afterTitles",
        "id": "role-vpf-official",
        "kicker": "THE RIGHT COMPANY SIZE",
        "heading": "How many companies are the right size for a VP of Finance?",
        "intro": "Between 50 and 500 staff. Smaller companies have a controller and larger ones have a CFO with several VPs.",
        "columns": [
          "State",
          "Companies with 50 to 99 staff",
          "Companies with 100 to 499 staff"
        ],
        "rows": [
          [
            "California",
            "16,833",
            "13,929"
          ],
          [
            "Texas",
            "12,344",
            "11,611"
          ],
          [
            "Florida",
            "8,626",
            "7,865"
          ],
          [
            "New York",
            "8,374",
            "7,905"
          ],
          [
            "Pennsylvania",
            "6,251",
            "5,718"
          ],
          [
            "Illinois",
            "6,183",
            "6,117"
          ],
          [
            "Ohio",
            "5,573",
            "5,116"
          ],
          [
            "New Jersey",
            "4,513",
            "4,227"
          ],
          [
            "Massachusetts",
            "3,779",
            "3,722"
          ],
          [
            "United States",
            "135,801",
            "95,531"
          ]
        ],
        "close": [
          "Source: [Census Bureau, Statistics of U.S. Businesses 2023](https://www.census.gov/data/tables/2023/econ/susb/2023-susb-annual.html), our sums. A company counts in each state where it has staff, so the states add up to more than the country. Nobody counts the title itself. The size limits are our reading.",
          "What to do with it: California and Texas alone give enough companies for an order of 10,000 contacts. If you sell to one small state add finance directors and controllers to the brief."
        ]
      }
    ],
    "drop": [],
    "texts": {}
  },
  "real-estate-investors": {
    "set": {
      "faqs": [
        [
          "How do I get a quality email list of real estate investors?",
          "Decide which property type and which market you serve first. Then name the investor type, such as landlord companies or property funds. Add the titles that buy from you. Clean Rows researches the list to that brief after you order and verifies every business email before delivery."
        ],
        [
          "How do I find investors in real estate?",
          "County records show who owns a building, but the owner is often an LLC with no contact. Look up the manager of the LLC in the state register of companies. Investor groups and the websites of property funds name their principals. For many markets at once a list researched to your brief saves this work."
        ],
        [
          "How do I write an email to a real estate investor?",
          "Name the property type, the city and one number in the first two lines, for example the price for each unit. Say if you bring a deal, a loan or a service. Ask one question that can be answered with yes or no."
        ],
        [
          "Is a real estate investor list the same as a cash buyers list?",
          "No. A cash buyers list usually comes from deed records of private people. Our list holds business contacts at companies that own property. We do not sell consumer data."
        ],
        [
          "Can I get real estate investors in one state?",
          "Yes. Name the states or metro areas where the companies own property. Census counted the most leasing locations in California, New York and Texas in 2023."
        ],
        [
          "Do you include individual landlords?",
          "Only when they run a company with a business website or a business email. Private people who own a few homes in their own name are consumers and are not in our lists."
        ]
      ]
    },
    "tables": [
      {
        "at": "afterTitles",
        "id": "role-rei-official",
        "kicker": "INVESTORS WITHOUT STAFF",
        "heading": "How many property owners have no employees?",
        "intro": "1,339,144 businesses rent out property without a single employee. They are thirteen times as many as the companies with staff.",
        "columns": [
          "Legal form",
          "Businesses without staff",
          "What it means for you"
        ],
        "rows": [
          [
            "Partnerships and most LLCs with several owners",
            "1,108,002",
            "Often one building for each company. Look for the person behind several"
          ],
          [
            "S corporations",
            "134,385",
            "Small companies, run by the owner"
          ],
          [
            "Sole owners",
            "55,567",
            "Private people. Seldom a business email"
          ],
          [
            "C corporations",
            "41,190",
            "Companies that pay their own income tax"
          ]
        ],
        "close": [
          "Source: [Census Bureau, businesses without employees 2023](https://www2.census.gov/programs-surveys/nonemployer-statistics/datasets/2023/historical-datasets/), landlords and other lessors of real estate. Their receipts were $202.8 billion. It does not show how many buildings each one owns.",
          "Most of them are in California with 128,160, New York with 121,740, Florida with 112,929 and Texas with 86,561.",
          "What to do with it: do not order one row for each LLC. Ask for the operator, the fund or the family office that stands behind them. Of the 99,647 companies with staff 4,409 have 20 or more people."
        ]
      }
    ],
    "drop": [],
    "texts": {}
  }
};
const swap = (v: unknown, m: Record<string, string>): unknown => {
  if (typeof v === "string") return m[v] ?? v;
  if (Array.isArray(v)) return v.map((x) => swap(x, m));
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, swap(x, m)]));
  return v;
};
const isObject = (v: unknown): v is Record<string, unknown> => !!v && typeof v === "object" && !Array.isArray(v);
export const b27a2 = (page: RolePage): RolePage => {
  const o = overrides[page.key];
  if (!o) return page;
  const next = { ...page } as unknown as Record<string, unknown>;
  for (const [k, v] of Object.entries(o.set)) next[k] = isObject(v) && isObject(next[k]) ? { ...(next[k] as object), ...v } : v;
  if (o.keep) next.faqs = [...(next.faqs as RolePage["faqs"]), ...page.faqs.filter((f) => o.keep!.includes(f[0]))];
  const old = (page.tableSections ?? []).filter((t) => !o.drop.includes(t.id));
  next.tableSections = [...o.tables, ...(swap(old, o.texts) as Table[])];
  return next as unknown as RolePage;
};
