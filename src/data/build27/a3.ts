// Build 27 A3: stronger text for 8 list pages. Laid over the page data of list-roles.ts,
// so list-roles.ts itself does not change. "set" replaces whole fields, "tables" are new, "texts" replaces single strings in the old tables.
import type { RolePage } from "../list-roles";
type Table = NonNullable<RolePage["tableSections"]>[number];
type Override = { set: Record<string, unknown>; tables: Table[]; drop: string[]; texts: Record<string, string> };
const overrides: Record<string, Override> = {
  "nurses": {
    "set": {
      "faqs": [
        [
          "Can I get an RN email list?",
          "Yes. Ask for registered nurses and pick the care setting, such as hospitals or office based practices. We use work emails only, so nurses without a public work address are left out."
        ],
        [
          "How do I find a nurse's email address?",
          "Hospitals rarely publish the emails of bedside nurses. They do name nurse managers and directors on their pages, so start there. A license lookup proves that a person may work as a nurse. It does not show the employer or a work email."
        ],
        [
          "How many registered nurses are there?",
          "The Bureau of Labor Statistics counts 3,379,720 employees in May 2025 and expects about 180,800 openings a year until 2035 ([Outlook](https://www.bls.gov/ooh/healthcare/registered-nurses.htm)). 59 percent of the jobs are in hospitals."
        ],
        [
          "Who hires nurses at a hospital?",
          "The nurse manager of the unit chooses and human resources signs. The chief nursing officer sets the number of posts. Staffing firms do best with the manager and one copy to human resources."
        ],
        [
          "What is a nurses email list?",
          "A nurses email list is a file of nurse managers, directors of nursing, nurse practitioners and charge nurses with names, titles, verified business emails and employer details. Healthcare staffing, education and software companies use it for outreach. Clean Rows builds each nurses email list fresh to the roles and care settings you choose."
        ],
        [
          "Can I get a travel nurses email list?",
          "Yes, as a rule inside a nurses list. We keep only travel nurses with a verified business email, so the list is smaller than a registered nurse list. Many recruiters add directors of nursing to reach the people who hire."
        ]
      ]
    },
    "tables": [],
    "drop": [],
    "texts": {}
  },
  "hospitals": {
    "set": {
      "faqs": [
        [
          "What is a hospitals email list?",
          "A hospitals email list is a file of hospital executives, department heads and buyers with names, titles, verified business emails and hospital details. Device, software and services companies use it for outreach. Clean Rows builds each list fresh to the departments and hospital types you choose."
        ],
        [
          "How do I find the right person to email at a hospital?",
          "Start with what you sell. Clinical tools go to the department head, software to IT and supplies to purchasing. Then find the name on the leadership or department page. If the hospital belongs to a system ask for the same role at the head office too."
        ],
        [
          "How many hospitals are there in the United States?",
          "The Medicare file of November 2026 lists 5,435. 3,094 are acute care hospitals, 1,386 critical access hospitals and 632 psychiatric hospitals. Other counts differ because they add or leave out military, prison and long term hospitals."
        ],
        [
          "What is a critical access hospital?",
          "A small rural hospital with a special Medicare status. 1,353 of the 1,386 have up to 25 beds. The chief executive, the nursing chief and the finance head are often the only leaders you need."
        ],
        [
          "How many hospitals are nonprofit?",
          "2,952 hospitals in the file are nonprofit. 1,144 are for profit or owned by physicians, 1,115 belong to a state, county or hospital district and 224 are federal or tribal."
        ],
        [
          "Can I order one hospital department only?",
          "Yes. Name the department, such as nursing or facilities. We build the file around those roles only. You can add hospital type and location."
        ],
        [
          "What is a hospital decision makers email list?",
          "It is a file of the hospital leaders who approve spend, with names, exact titles, verified work emails and hospital details. Clean Rows builds it fresh to the roles you choose, from chief executives to purchasing directors."
        ]
      ]
    },
    "tables": [],
    "drop": [],
    "texts": {}
  },
  "healthcare": {
    "set": {
      "faqs": [
        [
          "Can I get telemedicine or medical billing companies?",
          "Yes. Name the company type and the roles you want, such as founder, CEO or head of operations. We research companies that offer that service and leave clinics out."
        ],
        [
          "Does HIPAA apply when I email a doctor or a hospital about my product?",
          "Usually not, as long as no patient data is in the email. HIPAA binds health care providers, health plans, clearinghouses and the firms that work for them, says the [Department of Health and Human Services](https://www.hhs.gov/hipaa/for-professionals/covered-entities/index.html). The rules for commercial email apply in every case. The [FTC guide to the CAN SPAM Act](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business) makes no exception for emails to businesses and gives you 10 business days to honor an opt out. This is no legal advice."
        ],
        [
          "How big is the healthcare industry in the United States?",
          "The Census counts 706,082 companies with 22 million employees in health care and social assistance for 2023. 4,544 of them have 500 or more employees. Child care and social services are part of this number."
        ],
        [
          "Who are the decision makers in healthcare?",
          "In an office with fewer than twenty people the owner. In a group the administrator. In a hospital a committee with purchasing, finance and the department. Choose the size first and the title follows."
        ],
        [
          "Can I get a case management director list?",
          "Yes. Ask for Director of Case Management or Care Management Director at hospitals and health plans. Add social work leaders if discharge planning matters to your product."
        ],
        [
          "What is a healthcare email list?",
          "A healthcare email list is a file of practice owners, administrators and operations and purchasing leaders at care providers with names, titles, verified business emails and organization details. Medical suppliers, health software and staffing companies use it for outreach. Clean Rows builds each healthcare email list fresh to the roles and care settings you choose."
        ]
      ]
    },
    "tables": [],
    "drop": [],
    "texts": {}
  },
  "nurse-practitioners": {
    "set": {
      "faqs": [
        [
          "Can I get an acute care or emergency nurse practitioner list?",
          "Yes. Name the specialty and choose hospitals as the setting. We match it to the title or the department shown in public sources."
        ],
        [
          "How do I find the email of a nurse practitioner?",
          "Look at the provider page of the clinic first. The national register of providers shows name, specialty, practice address and phone but has no email column. So the work email has to be researched at the clinic, group or hospital where the person sees patients."
        ],
        [
          "How many nurse practitioners are there?",
          "The Bureau of Labor Statistics counts 323,040 employed nurse practitioners in May 2025, 148,600 of them in physician offices and 73,610 in hospitals. The national register has 532,503 codes, because old numbers stay."
        ],
        [
          "Can I get women's health nurse practitioners?",
          "Yes. Brief women's health and add clinic types such as gynecology or family planning. It is a smaller group than family nurse practitioners, so keep the location wide."
        ],
        [
          "Can nurse practitioners prescribe medicine?",
          "Yes, but the rules depend on the state. Some states let them practice without a doctor and others require an agreement with one. Check the state rules if your offer depends on prescribing."
        ],
        [
          "What is a nurse practitioners email list?",
          "A nurse practitioners email list is a file of NPs with names, titles, verified business emails and employer details. Pharma, device, software and education companies use it for outreach. Clean Rows builds each list fresh to the specialties and practice types you choose."
        ],
        [
          "Do you include NPs who own a practice?",
          "Yes. Ask for NP owners and we include people who list an owner or founder title at their practice. You can order them alone or with staff NPs in one order."
        ]
      ]
    },
    "tables": [],
    "drop": [],
    "texts": {}
  },
  "pharmacists": {
    "set": {
      "faqs": [
        [
          "Can I get a hospital pharmacist email list?",
          "Yes. Set the workplace to hospitals and choose staff, clinical or both. For the leaders who run the hospital pharmacy, ask for the pharmacy director title instead."
        ],
        [
          "Can I use a list from the state board of pharmacy?",
          "Only as a start. A board keeps licenses. A license shows that somebody may work as a pharmacist and not who buys for the pharmacy. For outreach you need the current workplace, the job title and a work email. For independent pharmacies ask for the owner."
        ],
        [
          "How many pharmacists are there?",
          "The Bureau of Labor Statistics counts 321,970 employed pharmacists in May 2025. California has 34,030, Texas 24,700 and Florida 21,540. The median pay was $140,910."
        ],
        [
          "Who buys for an independent pharmacy?",
          "Mostly the owner, who is often the pharmacist in charge as well. 12,417 pharmacy companies have fewer than ten employees. There you talk to one person about stock, software and fixtures."
        ],
        [
          "Can I get a pharmacies email list instead of pharmacists?",
          "Yes. We build one row per pharmacy with the owner or manager as the contact. That suits wholesalers and software sellers who need each store once."
        ],
        [
          "What is a pharmacist email list?",
          "A pharmacist email list is a file of pharmacy owners, pharmacy managers and clinical pharmacists with names, titles, verified business emails and employer details. Pharmacy software, wholesale and pharma companies use it for outreach. Clean Rows builds each list fresh to the roles and pharmacy types you choose."
        ]
      ]
    },
    "tables": [],
    "drop": [],
    "texts": {}
  },
  "chiropractors": {
    "set": {
      "faqs": [
        [
          "Can I get clinics that offer chiropractic and physical therapy?",
          "Yes. Ask for mixed clinics and we check that the clinic website lists both services. You can choose the owner, the clinic manager or one person from each side."
        ],
        [
          "How do I find the email address of a chiropractor?",
          "Most chiropractors own or share a small clinic, so the website of the clinic is the best place. Many show only a form or a shared inbox. State boards confirm the license but not the inbox. Check each address before you send, because small clinics move and close."
        ],
        [
          "How many chiropractors are there?",
          "The Bureau of Labor Statistics counts 61,700 jobs in 2025, with owners. It counts 39,630 employees in May 2025. The Census counts 38,983 clinic companies with staff in 2023."
        ],
        [
          "Is a chiropractor mailing list the same as an email list?",
          "Sellers use both names, though a mailing list often means postal addresses. Ours is a file of business emails with clinic details and phone data. It is not made for post."
        ],
        [
          "What is a chiropractor email list?",
          "A chiropractor email list is a file of clinic owners, chiropractors and clinic managers with names, titles, verified business emails and clinic details. Clinic software, equipment and marketing companies use it for outreach. Clean Rows builds each list fresh to the roles and locations you choose."
        ],
        [
          "Can I target clinic owners only?",
          "Yes. Ask for clinic owners and we only include the owner at each clinic. Associate chiropractors and managers are left out unless you add them."
        ]
      ]
    },
    "tables": [],
    "drop": [],
    "texts": {}
  },
  "dermatologists": {
    "set": {
      "faqs": [
        [
          "What is a dermatologist email list?",
          "A dermatologist email list is a file of dermatologists and dermatology practice leaders with names, titles, verified business emails and practice details. Aesthetic, pharma and practice services companies use it for outreach. Clean Rows builds each dermatologist email list fresh to the focus areas and roles you choose."
        ],
        [
          "Can I rent an email list from the American Academy of Dermatology?",
          "No. The academy rents names for mailings, at $210 for 1,000 names for companies. It does not give out email addresses or phone numbers. Both facts stand on its [mailing list page](https://www.aad.org/about/advertise-with-aad/other-opportunities/aad-mailing-lists), read in December 2026."
        ],
        [
          "How many dermatologists are there?",
          "14,319 bill Medicare as dermatologists or Mohs surgeons in December 2026. The Bureau of Labor Statistics counts 11,370 employees in May 2025 and 10,170 of them work in physician offices ([source](https://data.bls.gov/oesprofile/?year=2025&major_group=290000&occupation=291213&measure=01&areas=INDUSTRY,STATE,MSA)). Owners who are not on a payroll are missing in the second number."
        ],
        [
          "Which states have the most dermatologists?",
          "California with 1,987, Florida with 1,173, Texas with 1,162 and New York with 1,137. New York leads among employed dermatologists with 2,070. For a small test one of these four states is enough."
        ],
        [
          "Can I target cosmetic dermatology practices only?",
          "Yes, where the practice lists cosmetic services on its own website. Set cosmetic as the focus and we leave medical only practices out."
        ],
        [
          "Do you include med spa owners?",
          "Only if you ask. Med spas are a different business from dermatology practices, so we add them as a separate rule and label them in the file."
        ]
      ]
    },
    "tables": [],
    "drop": [],
    "texts": {}
  },
  "cardiologists": {
    "set": {
      "faqs": [
        [
          "What is a cardiologist email list?",
          "A cardiologist email list is a file of cardiologists and heart program leaders with names, titles, verified business emails and employer details. Device, pharma and diagnostics companies use it for outreach. Clean Rows builds each cardiologist email list fresh to the subspecialties and settings you choose."
        ],
        [
          "Is a cardiologist mailing list the same as an email list?",
          "Not always. Many sellers mean postal addresses for letters and postcards when they say mailing list. Ask what one row holds before you pay. Our rows hold a work email, the exact title and the practice or hospital. If you plan to send letters use a postal list instead."
        ],
        [
          "How many cardiologists are there?",
          "30,224 are on file with Medicare in December 2026, among them 5,347 interventional cardiologists and 2,856 electrophysiologists. The Bureau of Labor Statistics counts 17,290 employees. Partners who own their group explain most of the gap."
        ],
        [
          "Are cardiologists independent or employed by hospitals?",
          "Most belong to a large organization today. Two in three general cardiologists are in groups of 200 clinicians or more. 1,582 show no group at all and are the likely owners of a small office."
        ],
        [
          "Can I target electrophysiologists only?",
          "Yes. Set electrophysiology as the only subspecialty and we leave other cardiologists out. You can add setting and location."
        ],
        [
          "Do you include cardiac surgeons?",
          "Only if you ask. Cardiac surgeons are surgeons rather than cardiologists, so we add them as a separate title rule and label them in the file."
        ]
      ]
    },
    "tables": [],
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
export const b27a3 = (page: RolePage): RolePage => {
  const o = overrides[page.key];
  if (!o) return page;
  const next = { ...page } as unknown as Record<string, unknown>;
  for (const [k, v] of Object.entries(o.set)) next[k] = isObject(v) && isObject(next[k]) ? { ...(next[k] as object), ...v } : v;
  // Old questions stay: each one that the new set does not repeat comes after it.
  const faqs = next.faqs as RolePage["faqs"];
  next.faqs = [...faqs, ...page.faqs.filter((f) => !faqs.some((n) => n[0] === f[0]))];
  const old = (page.tableSections ?? []).filter((t) => !o.drop.includes(t.id));
  next.tableSections = [...o.tables, ...(swap(old, o.texts) as Table[])];
  return next as unknown as RolePage;
};
