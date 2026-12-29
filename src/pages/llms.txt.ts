import type { APIRoute } from "astro";
import base from "../data/llms.md?raw";
import { getPosts } from "../lib/blog";
import { directories, fileBase } from "../data/directories";
import { stateLists } from "../data/state-lists";
import { templates } from "../data/templates";
import { industryLists, jobTitleLists, INDUSTRY_HUB, JOB_TITLE_HUB } from "../data/list-hubs";

// llms.txt: the hand written About block (src/data/llms.md), then every live URL
// in groups. List pages come from the hub data and posts from the blog collection,
// so new pages appear here without editing this file.
type Link = [path: string, title: string, note?: string];

const compare: Link[] = [
  ["/compare/b2b-data-providers", "B2B data providers compared", "Providers compared by price model, with each published price linked to its own pricing page."],
  ["/compare/b2b-data-subscriptions", "B2B data subscription or pay per list", "A delivered list priced per list versus a database priced per seat."],
  ["/compare/apollo-alternatives", "Apollo alternatives", "Apollo and other providers compared on pricing model, starting price and fit."],
  ["/compare/zoominfo-alternatives", "ZoomInfo alternatives", "ZoomInfo and other providers compared on pricing model and fit."],
  ["/compare/lusha-alternatives", "Lusha alternatives", "Lusha and other providers compared on pricing model and fit."],
  ["/compare/uplead-alternatives", "UpLead alternatives", "UpLead and other providers compared on pricing model and fit."],
  ["/compare/seamless-ai-alternatives", "Seamless.AI alternatives", "Seamless.AI and other providers compared on how each one charges."],
  ["/compare/rocketreach-alternatives", "RocketReach alternatives", "RocketReach and other providers compared on lookup plans, prices and fit."],
  ["/compare/cognism-alternatives", "Cognism alternatives", "Cognism and other providers compared on quoted plans, prices and fit."],
  ["/compare/bookyourdata-alternatives", "Bookyourdata alternatives", "Bookyourdata and other providers compared on credit packs and per list pricing."],
  ["/b2b-data-pricing", "B2B Data Pricing Index 2027", "Entry price, billing, credits, seats and free plan of 47 B2B data providers, checked 23 December 2026."],
  ["/email-finder-free-plan-limits", "Email Finder Free Plan Limits 2027", "Free credits, exports, phone access, card and blocked features of 37 B2B data tools, checked 23 December 2026."],
  ["/cold-email-tool-pricing", "Cold Email Tool Pricing 2027", "Entry price, sending limit, inboxes and cost per 1,000 emails for 18 sending and 12 verification tools, checked 23 December 2026."],
  ["/b2b-market-size", "B2B Market Size Data", "60 sourced counts of companies, jobs and healthcare providers by industry and job title, each with year and source, checked 23 December 2026."],
  ["/businesses-by-industry-and-state", "Number of Businesses by State and Industry", "Firms and business locations for 50 states and DC, 20 industries with their top five states and six company size bands. Census Bureau data for 2023, checked 23 December 2026."],
  ["/compare/signalhire-pricing", "SignalHire pricing", "SignalHire plans, credits, yearly totals and per list comparison."],
  ["/compare/apollo-pricing", "Apollo pricing", "Apollo plans, credits per reveal, annual seat costs and per list comparison."],
  ["/compare/lusha-pricing", "Lusha pricing", "Lusha plans, seats, credits, yearly totals and per list comparison."],
  ["/compare/clearbit-alternatives", "Clearbit alternatives", "Clearbit alternatives with prices compared now that Clearbit joined HubSpot."],
  ["/compare/clay-pricing", "Clay pricing", "Clay plans, actions, data credits, yearly totals and per list comparison."],
  ["/compare/clay-alternatives", "Clay alternatives", "Clay and other enrichment and email finding tools compared on pricing model, published prices and fit."],
  ["/compare/tools-to-find-business-decision-makers", "Tools to find business decision makers", "LinkedIn, contact databases, finders and list building services compared on price, credits and yearly cost."],
  ["/compare/zoominfo-pricing", "ZoomInfo pricing", "ZoomInfo Starter and Enterprise prices, credit types, yearly totals and per list comparison."],
  ["/compare/seamless-ai-pricing", "Seamless AI pricing", "Seamless.AI licenses, credits per contact, how to work out a year and per list comparison. Prices are by quote."],
  ["/compare/cognism-pricing", "Cognism pricing", "Cognism Standard and Pro packages, seats, credit rules, a quote checklist and per list comparison. Prices are by quote."],
  ["/compare/hunter-pricing", "Hunter pricing", "Hunter Free, Starter, Growth, Scale and Enterprise prices, credit rules, yearly totals and per list comparison."],
  ["/compare/data-axle-pricing", "Data Axle pricing", "Data Axle Salesgenie Basic, Pro and Team prices, credits, 12 month totals and per list comparison."],
  ["/compare/d-b-hoovers-pricing", "D&B Hoovers pricing", "D&B Hoovers Essentials monthly and annual prices, company and contact credits, yearly totals and per list comparison."],
  ["/compare/lemlist-alternatives", "lemlist alternatives", "lemlist plans and five alternatives compared on channels, entry price, credits and yearly cost, plus a one time list."],
  ["/compare/instantly-alternatives", "Instantly alternatives", "Alternatives to Instantly for sending and for lead data, with entry prices, credit rules and yearly cost."],
  ["/compare/fullenrich-pricing", "FullEnrich pricing", "All FullEnrich Pro tiers by month and year, credit costs for emails and mobiles, yearly totals and per list comparison."],
  ["/compare/snov-io-pricing", "Snov.io pricing", "Snov.io Starter, Pro and Ultra prices by month and year, credits, recipients, tokens and per list comparison."],
  ["/compare/uplead-pricing", "UpLead pricing", "UpLead Essentials, Plus and Professional prices, price per credit, yearly totals and per list comparison."],
  ["/compare/bookyourdata-pricing", "Bookyourdata pricing", "Bookyourdata credit packs, price per contact, BeSpoke lists, a year of use and per list comparison."],
  ["/compare/leadiq-alternatives", "LeadIQ alternatives", "LeadIQ plans and six alternatives compared on email and phone cost, users and yearly price, plus a one time list."],
  ["/compare/rocketreach-pricing", "RocketReach pricing", "RocketReach Essentials, Pro and Ultimate prices, lookup and export limits, yearly totals and per list comparison."],
  ["/b2b-contact-database", "B2B contact database", "B2B contact database providers compared by price model and per list fit."],
];

const company: Link[] = [
  ["/about", "About Clean Rows", "What the company does, who it serves and how to reach the team."],
  ["/authors/meet-dalsania", "Meet Dalsania, founder", "Author page with bio and every guide he has written."],
  ["/data-sources", "Data sources", "Where the data comes from and what verified means."],
  ["/pricing", "Pricing", "One time packages, led by 10,000 contacts for $199."],
  ["/free-sample", "Free sample", "Request a sample built to your ICP within 24 hours."],
  ["/samples", "B2B lead list samples", "Masked sample previews built from real ICP briefs."],
  ["/services/custom-lists", "Custom list building service", "How a list is briefed, built, verified and delivered."],
  ["/buy-b2b-leads", "Buy B2B leads", "How to buy B2B leads and every list by role and industry."],
  ["/lead-lists", "Lead lists", "Lead lists built to your ICP, paid once, with 10,000 contacts for $199."],
  ["/b2b-email-database", "B2B email database", "A verified B2B email database file built for your campaign with no seats."],
  ["/whats-in-the-file", "What's in the file", "The CSV field specification and column formats."],
];

const more: Link[] = [
  ["/", "Home"],
  ["/for/agencies", "For agencies", "One brief and file per client campaign."],
  ["/for/saas", "For B2B SaaS", "Market tests, territories and target accounts."],
  ["/for/recruitment", "For recruitment agencies", "Employer business development lists, not candidate data."],
  ["/b2b-data/usa", "USA business email list"],
  ["/b2b-data/uk", "UK business email list"],
  ["/calculator", "Lead list cost calculator", "Compare the cost of a list with subscription models."],
  ["/tools/icp-brief-builder", "Free ICP builder", "Answer ten questions and copy a one page ICP brief with a market count. Runs in the browser."],
  ["/tools/market-size-calculator", "B2B market size calculator", "Count companies and locations by industry, state and company size from the 2023 Census table and copy a sourced sentence."],
  ["/tools/lead-list-checker", "Lead list checker", "Count repeated people, empty fields, shared inboxes and other problems in a CSV file. It runs in the browser without an upload."],
  ["/tools/cold-email-checker", "Cold email spam checker", "A free checker for cold email copy."],
  ["/directories/free-business-data-sources", "Free business data sources", "87 official US registers and data files by industry: what one row is, file type, update and what is missing. Every link opened on 28 December 2026."],
  ["/terms", "Terms of Service"],
  ["/refund", "Refund Policy"],
  ["/privacy", "Privacy Policy"],
  ["/gdpr", "GDPR and your data rights"],
];

export const GET: APIRoute = async ({ site }) => {
  const origin = site ?? new URL("https://www.cleanrowsdata.com");
  const abs = (path: string) => new URL(path, origin).href;
  const line = ([path, title, note]: Link) => `- [${title}](${abs(path)})${note ? `: ${note}` : ""}`;
  const group = (heading: string, links: Link[]) => `## ${heading}\n\n${links.map(line).join("\n")}\n`;
  const posts = await getPosts();

  const sections = [
    group("Free company lists (full files, no signup)", [
      ["/directories", "All free company lists", "Ten lists of US organizations from official registers. Names, addresses and sizes, no emails and no names of people."],
      ...directories.map((d): Link => [d.path, d.h1, `${d.data.total.toLocaleString("en-US")} ${d.many} from ${d.source.name}, ${d.source.date}. CSV: https://www.cleanrowsdata.com${fileBase(d)}.csv`]),
      ...stateLists.map((d): Link => [d.path, d.h1, `${d.data.total.toLocaleString("en-US")} ${d.national.many} from ${d.national.source.name}, ${d.national.source.date}. CSV: https://www.cleanrowsdata.com${d.file}`]),
    ]),
    group("Free templates (Excel files, no signup)", [
      ["/templates", "All free templates", "Three Excel files for sales teams that also work in Google Sheets: customer profile, prospect list and lead tracker."],
      ...templates.map((t): Link => [t.path, t.h1, `${t.card} File: https://www.cleanrowsdata.com${t.data.file}`]),
    ]),
    group("Lists by industry", [[INDUSTRY_HUB[0], "All lists by industry", "Hub of every industry list."], ...industryLists]),
    group("Lists by job title", [[JOB_TITLE_HUB[0], "All lists by job title", "Hub of every role list."], ...jobTitleLists]),
    group("Guides", [
      ...posts.map((post): Link => [`/blog/${post.id}`, post.data.title, post.data.description]),
      ["/blog", "Blog", "Index of every Clean Rows guide."],
    ]),
    group("Compare", compare),
    group("Company", company),
    group("More pages", more),
  ];

  return new Response(`${base.trimEnd()}\n\n${sections.join("\n")}`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
