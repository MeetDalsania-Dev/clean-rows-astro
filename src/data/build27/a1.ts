// Build 27 A1: stronger text for 3 list pages. Laid over the page data of list-roles.ts,
// so list-roles.ts itself does not change. "set" replaces whole fields, "tables" are new, "texts" replaces single strings in the old tables, "keep" names old questions that stay after the new ones.
import type { RolePage } from "../list-roles";
type Table = NonNullable<RolePage["tableSections"]>[number];
type Override = { set: Record<string, unknown>; tables: Table[]; drop: string[]; texts: Record<string, string>; keep?: string[] };
const overrides: Record<string, Override> = {
  "dentists": {
    "set": {
      "plain": true,
      "count": {
        "p1": "The Bureau of Labor Statistics counts 161,400 dentist jobs in 2025 and 12 percent of them are self employed. The Census counts 119,138 dental companies with staff. So take one owner for each company as the base and add associates or managers if you need more rows."
      },
      "prebuilt": {
        "close": "In a ready file a dentist who sold the practice still stands as the owner. For suppliers that is the most expensive mistake, because the group decides now. A list researched to your brief shows who owns the practice today. Weighing a data platform instead? Compare the two in [B2B data subscriptions compared with a list you pay for once](/compare/b2b-data-subscriptions)."
      },
      "faqs": [
        [
          "How many dental offices are in Texas?",
          "Texas had 11,902 dental offices in 2023 and 10,461 dental companies with paid staff. That puts the state second behind California. About 85 percent of the offices belong to companies with fewer than 20 staff, so the practice owner is usually the buyer."
        ],
        [
          "How many dentists are there in the United States?",
          "161,400 jobs in 2025, says the Bureau of Labor Statistics ([Outlook](https://www.bls.gov/ooh/healthcare/dentists.htm)). 141,900 of them are general dentists, 7,100 orthodontists and 5,600 oral surgeons. It expects 6 percent more by 2035."
        ],
        [
          "How do I address a dentist in an email?",
          "Write Dr. and the last name in the first email, for example Dear Dr. Miller. Use the first name when the dentist signs with it. Our title column shows if the person is a dentist, an owner without a degree or an office manager, so you do not call a manager doctor."
        ],
        [
          "Can I get an endodontist email list?",
          "Yes. Name endodontics as the only specialty and we research practices that do root canal work as their main service. General dentists who do a few root canals stay out unless you ask for them."
        ],
        [
          "Is a dentist mailing list the same as a dentist email list?",
          "Not always. Many sellers use mailing list for postal addresses. We deliver business emails and phone data in a file, with no street addresses for direct mail."
        ],
        [
          "What is a dentists email list?",
          "A dentists email list is a file of practice owners, dentists, office managers and DSO leaders with names, titles, verified business emails and practice details. Dental suppliers, software and marketing companies use it for outreach. Clean Rows builds each dentists email list fresh to the roles and specialties you choose."
        ],
        [
          "Do you include DSO leaders?",
          "Yes, when you ask for them. We add regional, operations and procurement leaders at dental support organizations as a separate title rule."
        ]
      ]
    },
    "tables": [
      {
        "at": "afterTitles",
        "id": "role-dentists-official",
        "kicker": "TOO MANY OR TOO FEW",
        "heading": "Where does the country need more dentists?",
        "intro": "Supply and need are far apart. A state with too many dentists buys marketing. A state with too few buys tools that let one dentist treat more people.",
        "columns": [
          "State",
          "General dentists 2026",
          "Needed 2026",
          "Need covered 2026",
          "Need covered 2039"
        ],
        "rows": [
          [
            "California",
            "22,100",
            "16,060",
            "138 percent",
            "94 percent"
          ],
          [
            "New York",
            "10,620",
            "8,860",
            "120 percent",
            "147 percent"
          ],
          [
            "Texas",
            "12,020",
            "11,630",
            "103 percent",
            "87 percent"
          ],
          [
            "Florida",
            "9,110",
            "10,800",
            "84 percent",
            "75 percent"
          ],
          [
            "Indiana",
            "2,270",
            "3,240",
            "70 percent",
            "55 percent"
          ],
          [
            "Arkansas",
            "840",
            "1,430",
            "59 percent",
            "32 percent"
          ]
        ],
        "close": [
          "Source: [Health Resources and Services Administration, workforce projections 2026](https://data.hrsa.gov/topics/health-workforce/nchwa/workforce-projections), full time positions. It is a government model and not a count. It assumes that the country was in balance in 2024. Specialists are not in the table.",
          "Outside metro areas 12,350 positions stand against a need of 21,650.",
          "What to do with it: offer patient marketing and financing in California and New York. Offer chairs, scheduling and hygiene tools in Florida and Indiana, where practices are full."
        ]
      }
    ],
    "drop": [],
    "keep": ["Can I get dental practice emails for office managers only?", "Can I target practice owners only?", "Can I filter by specialty?"],
    "texts": {}
  },
  "medical-laboratories": {
    "set": {
      "faqs": [
        [
          "How many medical laboratories are in the US?",
          "Census counted 16,635 medical laboratory locations run by 4,315 companies with paid staff in 2023. CMS says CLIA covers about 320,000 laboratory entities, a far wider group that includes doctor offices running simple tests. The right number depends on which labs you sell to."
        ],
        [
          "How many labs are there in the USA?",
          "299,345 clinical laboratories have an active federal certificate in the file of July 2026. Most of them are a corner in a doctor practice or a pharmacy. 4,315 companies are medical laboratories as their main business, says the Census for 2023."
        ],
        [
          "Which states have the most clinical laboratories?",
          "Texas with 29,163, Florida with 25,710 and California with 22,905. For labs that may do all tests the order is Texas with 3,131, California with 2,514 and Florida with 2,425."
        ],
        [
          "Can I get independent labs only?",
          "Yes. Name independent clinical labs as the lab type and set a size range. We leave out national reference chains, hospital labs and collection sites."
        ],
        [
          "Who buys at a medical laboratory?",
          "The lab manager runs supplies and workflow. In larger labs a purchasing team buys reagents and equipment and the owner or CEO signs large contracts. The laboratory director signs off on new tests."
        ],
        [
          "Is this the same as the lab directors list?",
          "No. The [lab directors email list](/lists/lab-directors-email-list) holds the medical and scientific leads. This list holds the people who run and buy for labs as businesses, with lab directors added only if you ask."
        ]
      ]
    },
    "tables": [
      {
        "at": "afterTitles",
        "id": "role-medlab-official",
        "kicker": "CERTIFICATES",
        "heading": "How many clinical laboratories are there and what may they test?",
        "intro": "299,345 laboratories hold a federal certificate. The type of certificate tells you in one word if a lab can use your product.",
        "columns": [
          "Certificate",
          "Laboratories",
          "What it allows",
          "What sells there"
        ],
        "rows": [
          [
            "Waiver",
            "244,230",
            "Only simple tests, such as a strip or a cartridge",
            "Rapid tests, readers, quality control"
          ],
          [
            "Microscopy by a provider",
            "22,034",
            "Simple tests and a look through a microscope",
            "Microscopes, stains"
          ],
          [
            "Accreditation",
            "15,821",
            "All tests, checked by a private accreditor",
            "Analyzers, automation, lab software"
          ],
          [
            "Compliance",
            "15,237",
            "All tests, inspected by the state",
            "Analyzers, reagents, service contracts"
          ],
          [
            "Registration",
            "2,023",
            "New labs that wait for their inspection",
            "First equipment, consulting"
          ]
        ],
        "close": [
          "Source: [CMS, file of clinical laboratories, July 2026](https://data.cms.gov/provider-characteristics/hospitals-and-other-facilities/provider-of-services-file-clinical-laboratories), our count of active certificates. A company can hold one certificate for each site. New York and Washington run programs of their own, so their labs can look different in the file.",
          "What to do with it: if your product is an analyzer only the third and fourth rows matter. That is 31,058 labs and not 299,345. The last row is small and the best timed one, because these labs buy everything for the first time.",
          "Labs also look for people. The government expects a need for 180,910 laboratory technologists in 2039, up from 165,820 in 2026 ([HRSA projections](https://data.hrsa.gov/topics/health-workforce/nchwa/workforce-projections)). Automation and staffing offers can use this number."
        ]
      }
    ],
    "drop": [],
    "texts": {}
  },
  "hospital-ceo": {
    "set": {
      "plain": true,
      "count": {
        "p1": "Each hospital has only a few top leaders, so the kind of hospital and the state change the count most. Name the kind in your brief: general, critical access, children's, specialty or teaching hospital. We research the list after you order."
      },
      "extra": {
        "paragraphs": [
          "Health software companies use the list to reach the leaders who sign off hospital wide systems. Consulting firms use it to reach CEOs and COOs. Staffing firms use it to reach the leaders who approve contracts.",
          "Supply and facility services companies use the same list to reach hospital administrators. The file holds no patient data and anyone can ask to be removed.",
          "Selling to the wider care provider? See the [healthcare email list](/lists/healthcare-email-list). Selling to surgery centers? See the [ambulatory surgery centers email list](/lists/ambulatory-surgery-centers-email-list). Packages are in the [pricing section](#packages) below and on the [B2B lead list pricing page](/pricing)."
        ]
      },
      "faqs": [
        [
          "How many hospital CEOs are there?",
          "No source we checked counts the title. Census counted 3,071 hospital organizations and 7,523 hospital locations in 2023, so the number of top leaders is likely to sit in that range. Add presidents and administrators if you want one leader for each site."
        ],
        [
          "How do I find the email address of a hospital CEO?",
          "Look at the leadership page and at the press page of the hospital. They name the CEO and often show the email pattern. Check the address before you send. For more than twenty hospitals a list researched to your brief saves days, because every business email is verified before delivery."
        ],
        [
          "What does a hospital CEO care about most?",
          "Money and staff. 1,360 of 4,536 general and critical access hospitals closed their 2024 cost report with a loss ([Medicare cost reports of 2024](https://data.cms.gov/provider-compliance/cost-reports/hospital-provider-cost-report)). The government also counts a need for 203,690 more registered nurses in 2026 ([HRSA projections](https://data.hrsa.gov/topics/health-workforce/nchwa/workforce-projections))."
        ],
        [
          "Can I get a hospital COO or hospital CIO email list?",
          "Yes. Both can be ordered on their own or with the CEO. Each row shows the exact title and the hospital, so you can write to each role separately."
        ],
        [
          "What is the difference between a hospital CEO and a hospital administrator?",
          "At many hospitals they are the same job under different names. In larger systems an administrator can run one site while the CEO leads the whole organization. Ask for both titles to cover smaller hospitals."
        ],
        [
          "What is a hospital CEO email list?",
          "A hospital CEO email list is a file of hospital CEOs, presidents and administrators with names, titles, verified business emails and hospital details. Health software, consulting and staffing companies use it for outreach. Clean Rows builds each list fresh to the titles and hospital types you choose."
        ]
      ],
      "useCasesTable": {
        "notes": [
          "The list never includes patient data or personal emails. Anyone can ask to be removed.",
          "See [lead lists for SaaS sales teams](/for/saas) or [B2B lead lists for recruiters](/for/recruitment)."
        ]
      }
    },
    "tables": [
      {
        "at": "afterTitles",
        "id": "role-hceo-official",
        "kicker": "WHO OWNS THE HOSPITAL",
        "heading": "Who does the hospital CEO answer to in your state?",
        "intro": "The owner decides how much a CEO may sign alone. In New York almost every hospital belongs to a nonprofit. In Texas you meet all kinds of owners in one county.",
        "columns": [
          "State",
          "Nonprofit",
          "For profit",
          "Public",
          "Federal and tribal"
        ],
        "rows": [
          [
            "Texas",
            "156",
            "200",
            "106",
            "8"
          ],
          [
            "California",
            "202",
            "100",
            "62",
            "14"
          ],
          [
            "Florida",
            "99",
            "85",
            "30",
            "9"
          ],
          [
            "Illinois",
            "140",
            "18",
            "30",
            "5"
          ],
          [
            "New York",
            "140",
            "5",
            "38",
            "10"
          ],
          [
            "Ohio",
            "140",
            "29",
            "19",
            "5"
          ],
          [
            "Pennsylvania",
            "140",
            "33",
            "7",
            "8"
          ],
          [
            "Louisiana",
            "43",
            "72",
            "42",
            "5"
          ],
          [
            "Michigan",
            "103",
            "23",
            "19",
            "5"
          ]
        ],
        "close": [
          "Source: [CMS, Hospital General Information, November 2026](https://data.cms.gov/provider-data/dataset/xubh-q36u), our count. For profit includes hospitals owned by physicians. Public means a state, a county, a city or a hospital district.",
          "What to do with it: at a nonprofit the board wants to see the benefit for patients. At a for profit hospital the CEO reports to a company office, so add the regional president. At a public hospital ask for the tender limit in the first call.",
          "Size changes the job as well. A hospital with up to 25 beds has 133 full time staff and one with 400 beds or more has 4,179, both as a median ([Medicare cost reports of 2024](https://data.cms.gov/provider-compliance/cost-reports/hospital-provider-cost-report)). In the small one the CEO reads your email."
        ]
      }
    ],
    "drop": [],
    "keep": ["Is a hospital CEO mailing list sold by hospital size?", "Do you include hospital administrators?", "Can I add other hospital executives?", "Do you verify medical licenses?"],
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
export const b27a1 = (page: RolePage): RolePage => {
  const o = overrides[page.key];
  if (!o) return page;
  const next = { ...page } as unknown as Record<string, unknown>;
  for (const [k, v] of Object.entries(o.set)) next[k] = isObject(v) && isObject(next[k]) ? { ...(next[k] as object), ...v } : v;
  if (o.keep) next.faqs = [...(next.faqs as RolePage["faqs"]), ...page.faqs.filter((f) => o.keep!.includes(f[0]))];
  const old = (page.tableSections ?? []).filter((t) => !o.drop.includes(t.id));
  next.tableSections = [...o.tables, ...(swap(old, o.texts) as Table[])];
  return next as unknown as RolePage;
};
