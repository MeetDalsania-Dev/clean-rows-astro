// One source for the Clean Rows entity in structured data. BaseLayout prints the
// Organization and founder Person nodes once on every page; every other schema
// node points at them by @id instead of repeating them.
export const SITE = "https://www.cleanrowsdata.com";
export const ORG_ID = `${SITE}/#organization`;
export const PERSON_ID = `${SITE}/authors/meet-dalsania#person`;
export const AUTHOR_PATH = "/authors/meet-dalsania";

export const orgRef = { "@id": ORG_ID };
export const personRef = { "@id": PERSON_ID };

// Confirmed company profiles only. No personal profiles.
export const ORG_SAME_AS = [
  "https://www.linkedin.com/company/cleanrowsdata",
  "https://www.instagram.com/cleanrowsdata",
  "https://x.com/cleanrowsdata",
  "https://www.crunchbase.com/organization/clean-rows-3ac2",
  "https://www.g2.com/sellers/clean-rows",
];

// Optimised founder photo in public/images (AVIF, WebP and JPG at 400 and 800px).
export const FOUNDER_PHOTO = {
  base: "/images/meet-dalsania",
  alt: "Meet Dalsania, founder of Clean Rows",
};

export const AUTHOR_BIO =
  "Meet Dalsania is the founder of Clean Rows, a service that builds B2B lead lists to order. His background is in business development and B2B lead generation, where good outreach depends on reaching the right people with data that is current. He started Clean Rows to give agencies and sales teams lead lists built fresh to their ICP: the roles, seniority, industries, company size and locations they sell to. Each list is researched from public B2B sources, every business email is checked with two verification tools and a person reviews the file before delivery. Meet writes the Clean Rows guides on building prospect lists, buying B2B data and keeping a list clean before a send. You can reach the team at sales@cleanrowsdata.com.";

export const organizationNode = {
  "@type": "Organization",
  "@id": ORG_ID,
  name: "Clean Rows",
  alternateName: ["Clean Rows Data", "cleanrowsdata"],
  url: `${SITE}/`,
  logo: {
    "@type": "ImageObject",
    "@id": `${SITE}/#logo`,
    url: `${SITE}/logo-512.png`,
    contentUrl: `${SITE}/logo-512.png`,
    width: 512,
    height: 512,
    caption: "Clean Rows",
  },
  image: { "@id": `${SITE}/#logo` },
  description:
    "Clean Rows builds verified B2B prospect lists fresh to the buyer's ICP from public B2B sources, paid once per list with no subscriptions or seat fees.",
  knowsAbout: [
    "B2B lead list building",
    "Custom prospect research",
    "Business email verification",
    "Account based prospecting data",
  ],
  email: "sales@cleanrowsdata.com",
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "sales",
      email: "sales@cleanrowsdata.com",
      availableLanguage: "English",
    },
    {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: "support@cleanrowsdata.com",
      availableLanguage: "English",
    },
  ],
  founder: personRef,
  foundingDate: "2026",
  sameAs: ORG_SAME_AS,
};

export const personNode = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Meet Dalsania",
  jobTitle: "Founder",
  url: `${SITE}${AUTHOR_PATH}`,
  image: `${SITE}${FOUNDER_PHOTO.base}-800.jpg`,
  description:
    "Founder of Clean Rows. Background in business development and B2B lead generation. Builds ICP based lead lists for agencies and sales teams.",
  worksFor: orgRef,
  knowsAbout: ["B2B lead generation", "Prospect list building", "B2B data quality", "Email verification"],
};
