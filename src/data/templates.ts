// The free templates: one record per page. Columns, drop downs, example rows and file
// sizes come from the JSON files that scripts/templates/build.py writes together with
// the Excel files, so page and file never differ.
import icp from "./templates/ideal-customer-profile-template.json";
import prospects from "./templates/prospect-list-template.json";
import tracker from "./templates/sales-lead-tracker-template.json";

type Pair = [string, string];
type Card = [href: string, title: string, text: string];
type Column = { name: string; how: string; format: string; need: string; list: string };
type Sheet = { sheet: string; about: string; rows: number; columns: Column[]; examples: string[][] };
type Data = { slug: string; title: string; file: string; bytes: number; sheets: string[]; tables: Sheet[]; lists: { name: string; values: string[]; rows: string[][] }[] };
type Block = { kicker: string; heading: string; intro: string; columns: string[]; rows: string[][]; note?: string; wide?: boolean };
export type Template = {
  data: Data;
  path: string;
  name: string;
  title: string;
  meta: string;
  h1: string;
  intro: string;
  secondary: string;
  secondaryHref: string;
  chips: string[];
  panel: Pair[];
  strip: Pair[];
  main: Block; // what every column or question is for
  example: { heading: string; intro: string; sheet: string; note: string };
  extra: Block;
  steps: { heading: string; intro: string; items: Pair[] };
  second: Block; // the second sheet with rows to fill
  build: { heading: string; text: string; rows: string[][] };
  faqs: Pair[];
  related: Card[];
  card: string;
  when: string;
  link: string; // the inline way back from the hub table
};

export const TEMPLATE_HUB: [string, string] = ["/templates", "Free templates"];
const columnRows = (data: Data, sheet: string) => data.tables.find((t) => t.sheet === sheet)!.columns.map((c) => [c.name, c.how, c.format, c.need]);
const COLUMNS = ["Column", "What to write", "Format", "Needed"];
const count = (data: Data, sheet: string) => data.tables.find((t) => t.sheet === sheet)!.columns.length;
const needed = (data: Data, sheet: string) => data.tables.find((t) => t.sheet === sheet)!.columns.filter((c) => c.need === "Yes").length;
const words = ["None", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve"];
const questions = icp.form.flatMap((p) => p.lines.map((l) => [l.q, p.part.replace(/^\d\. /, ""), l.how, l.need]));
const stage = Object.fromEntries((tracker as Data).lists.find((l) => l.name === "Stage")!.rows.map((r) => [r[0], r[1]]));

export const templates: Template[] = [
  {
    data: icp as Data,
    path: "/templates/ideal-customer-profile-template",
    name: "Ideal customer profile template",
    title: "Ideal Customer Profile Template: Free Excel, No Signup",
    meta: "Free ideal customer profile template for Excel and Google Sheets: 16 questions, a sheet for job titles and a score that tests it on real companies.",
    h1: "Ideal customer profile template",
    intro: `This ideal customer profile template turns what you know about good customers into one page that a colleague or a list builder can work with. It asks ${questions.length} questions in seven parts, ranks your job titles and scores real companies against the result. Download the Excel file. It is free, needs no signup and also works in Google Sheets.`,
    secondary: "See weak and strong answers",
    secondaryHref: "#extra",
    chips: ["Excel and Google Sheets", "No signup"],
    panel: [["ID", `ICP with ${questions.length} questions`], ["JT", "Titles in order"], ["FC", "Fit check with a score"]],
    strip: [
      ["One page", "Short enough to be read and used"],
      ["Tested on companies", "A score shows if the profile is right"],
      ["Open points counted", `The file counts how many of the ${icp.must} needed answers are missing`],
    ],
    main: {
      kicker: "THE FILE",
      heading: "What the ICP template asks",
      intro: "Every question can be answered in one line. If a line needs a paragraph, the answer is not clear yet.",
      columns: ["Question", "Part", "How to answer", "Needed"],
      rows: questions,
      note: "The file has a second answer column for sellers with two kinds of buyers.",
    },
    example: { heading: "How the fit check looks when it is filled", intro: "Enter companies you already know. The file adds up the points and names the result.", sheet: "Fit check", note: "The words in capital letters show the format. Replace them with your own companies." },
    extra: {
      kicker: "WEAK AND STRONG",
      heading: "Which answers can a list builder use?",
      intro: "A profile fails when two people read it and look for different companies. The right column can be checked from outside.",
      columns: ["Question", "Too vague", "Clear enough"],
      rows: [
        ["Industries", "Healthcare", "Nursing homes and home health agencies"],
        ["Company size", "Small and midsize companies", "20 to 500 employees"],
        ["Places", "The Midwest", "Ohio, Michigan and Indiana"],
        ["First job title", "Decision makers", "Administrator, then director of nursing"],
        ["Good sign", "Growing companies", "Opened another location this year"],
        ["Leave out", "Bad fits", "Current customers, open deals and hospital chains"],
      ],
    },
    steps: {
      heading: "How to fill the ideal customer profile template for B2B",
      intro: "Plan about an hour. The first two steps take most of it.",
      items: [
        ["Begin with three customers", "Go to part 6 first. Name three customers you would like to have ten times. The profile has to describe all three."],
        ["Find what a filter can see", "Great to work with is true but nobody can search for it. Look for an industry, a size, a place or a job title that they share."],
        ["Set the smallest size", "Ask which company is too small to pay you. The [ICP builder](/tools/icp-brief-builder) has a short sum for this."],
        ["Put the job titles in order", "Write the first choice into the profile and the others into the sheet Titles. Small firms often do not have your first title."],
        ["Test ten companies", "Mix good customers, bad ones and lost deals. If a good customer gets a low score, the profile is too narrow."],
        ["Count the market", "Look up how many companies fit with the [market size calculator](/tools/market-size-calculator). A very small number means that one filter is too tight."],
      ],
    },
    second: {
      kicker: "THE TEST",
      heading: "What the fit check does with your profile",
      intro: "Industry and size count more than the other questions. The weights stand in the sheet Lists and you can change them.",
      columns: COLUMNS,
      rows: columnRows(icp as Data, "Fit check"),
      note: "The weights and the limits of 80 and 50 percent are a starting point and not a benchmark. Move them until the result agrees with what you know about your customers.",
    },
    build: {
      heading: "Profile ready? Search yourself or let us build the list",
      text: "Nobody knows your customers as well as you do, so the profile stays your part. Finding the people who match it can be ours.",
      rows: [
        ["What you do", "Search company by company and add the people", "Send us the filled file"],
        ["What you get", "Your own notes", "Names, exact job titles, companies and business emails"],
        ["Email check", "With a tool you choose", "Every business email is verified before delivery"],
        ["Cost", "Your hours", "10,000 contacts for $199, paid once"],
      ],
    },
    faqs: [
      ["What should an ideal customer profile template include?", `It should name your offer, the companies, the people, a sign of good timing and the companies to leave out. This template covers that with ${questions.length} questions in seven parts. ${icp.must} of them are marked as needed and the file counts how many are still open.`],
      ["What is the difference between an ICP and a buyer persona?", "An ICP describes a company: its industry, size, place and the way it decides. A persona describes one person inside it, with goals and worries. Write the ICP first, because it tells you which people matter."],
      ["Can I use the template for B2C?", "Only in part, because it is made for selling to companies. If you sell to private people, replace industry, company size and job title with age group, household and place. The questions in the fit check then have to change too."],
      ["Should I use the template or the ICP builder?", "Use the file if several people work on the profile or if you want to test it on real companies. Use the [free ICP builder](/tools/icp-brief-builder) if you want a finished brief from ten answers in the browser. It also counts how many companies fit."],
    ],
    related: [
      ["/tools/icp-brief-builder", "Free ICP builder", "Ten questions in the browser and a brief you can copy."],
      ["/templates/prospect-list-template", "Prospect list template", "The next step: the people at the companies that fit."],
      ["/tools/market-size-calculator", "Market size calculator", "Count companies by industry, state and size."],
      ["/services/custom-lists", "Custom list building", "How a brief turns into a finished file."],
    ],
    card: "A one page profile, your job titles in order and a score that tests it on real companies.",
    when: "Before you look for a single name",
    link: "ICP template",
  },
  {
    data: prospects as Data,
    path: "/templates/prospect-list-template",
    name: "Prospect list template",
    title: "Prospect List Template: Free Excel and Google Sheets File",
    meta: "Free prospect list template for Excel and Google Sheets. It finds duplicate emails, missing fields and people you must not contact. No signup needed.",
    h1: "Prospect list template",
    intro: `This prospect list template has ${count(prospects as Data, "Prospects")} columns and one of them checks your work. It tells you in plain words if an email appears twice, is missing or belongs to someone on your do not contact list. Download the Excel file for free and without a signup. It also works in Google Sheets.`,
    secondary: "See what the check finds",
    secondaryHref: "#extra",
    chips: ["Excel and Google Sheets", "No signup"],
    panel: [["PR", "Prospects with a check"], ["DN", "Do not contact"], ["SU", "Summary that counts itself"]],
    strip: [
      ["Checks each row", "Eight results from Ready to Do not contact"],
      ["Ready for a CRM", "Column names in row 1 and one value in each cell"],
      ["Room for 1,000 people", "With drop downs for level, size and status"],
    ],
    main: {
      kicker: "THE COLUMNS",
      heading: "What goes into each column of the prospect list",
      intro: `${words[needed(prospects as Data, "Prospects")]} columns are needed. Fill the others only if you will filter by them or use them in a message.`,
      columns: COLUMNS,
      rows: columnRows(prospects as Data, "Prospects"),
    },
    example: { heading: "Three rows that show the format", intro: "The first one is ready. The second needs an email check and the third is blocked by the sheet Do not contact.", sheet: "Prospects", note: "The words in capital letters only show the format. Delete their text before you begin." },
    extra: {
      kicker: "THE CHECK",
      heading: "What the column Check tells you",
      intro: "The file looks at each row from top to bottom of this table and shows the first problem it finds.",
      columns: ["Result", "What it means", "What to do"],
      rows: [
        ["Do not contact", "The address or its domain stands in the sheet Do not contact. A status of Opted out has the same effect", "Leave the person out of every campaign"],
        ["Email missing", "The row has no address", "Find it or use the phone"],
        ["Email not complete", "There is no @ in it or there is a space", "Correct the typing error"],
        ["Duplicate email", "The same address stands in two rows", "Keep the newer row"],
        ["Email invalid", "Your verification tool rejected it", "Remove the address"],
        ["Verify the email", "Nobody has checked it yet", "Run it through a verification tool"],
        ["Title or company missing", "You could not write a personal first line", "Look it up on the company website"],
        ["Ready", "No open point", "Use it"],
      ],
      note: "The file does not test mailboxes. It reads the result you enter in the column Email status.",
    },
    steps: {
      heading: "How to fill the prospect list template",
      intro: "The order matters. People you must not write to come first and emails come last.",
      items: [
        ["Block before you add", "Fill the sheet Do not contact with opt outs, customers and open deals. One domain blocks a whole company."],
        ["Choose the companies", "Work from companies to people. If you are not sure which ones fit, fill the [ICP template](/templates/ideal-customer-profile-template) first. Free names by industry are in our [company lists](/directories)."],
        ["Add the right person", "Copy the job title as the person writes it. Pick the level from the drop down, so you can filter later."],
        ["Verify the emails", "Run the addresses through a verification tool and enter the result. Our guide shows [how to verify and clean a list](/blog/how-to-verify-clean-b2b-email-list)."],
        ["Clear the column Check", "Filter for every word except Ready and work through the rows."],
        ["Save the first sheet as CSV", "Your CRM or sending tool needs only the sheet Prospects. Keep the Excel file as your master copy."],
      ],
    },
    second: {
      kicker: "THE SECOND SHEET",
      heading: "The do not contact list in the same file",
      intro: "Many teams keep opt outs in another file and forget to compare the two. Here one entry changes the check in the first sheet at once.",
      columns: COLUMNS,
      rows: columnRows(prospects as Data, "Do not contact"),
      note: "The [CAN SPAM guide of the FTC](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business) gives you 10 business days to honor an opt out and makes no exception for email between companies. This is not legal advice.",
    },
    build: {
      heading: "Fill the prospect list yourself or let us build it",
      text: "A short list of accounts you know well is quick to fill by hand. For thousands of people send us your brief instead.",
      rows: [
        ["Good for", "A few dozen accounts you want to know well", "Campaigns with thousands of contacts"],
        ["Your work", "Find, type and verify each row", "Write the brief and check a free sample"],
        ["Email check", "With a tool you choose", "Every business email is verified before delivery"],
        ["Cost", "Your hours and a verification tool", "10,000 contacts for $199, paid once"],
      ],
    },
    faqs: [
      ["What columns should a prospect list have?", "Start with first name, last name, job title, company, domain and business email. Add an email status, the source, the date and a status, so you know how far you can trust a row. Company size and industry help you to split the list."],
      ["Is a lead list template something else?", "No. Most teams use both words for the same file, so this one also works as a lead list template. Once somebody answers and a deal begins, move that company to the [sales lead tracker template](/templates/sales-lead-tracker-template)."],
      ["How does the template find duplicates?", "It compares every email with all the others and marks both rows. Capital letters make no difference. A person with two addresses is not found that way, but the [lead list checker](/tools/lead-list-checker) looks for repeated people too."],
      ["Can I import the list into a CRM?", "Yes. Row 1 holds the column names and every cell holds one value, which is what an import needs. Save the sheet Prospects as CSV, leave out the columns Check and Notes if you do not need them and match the names on the import page."],
    ],
    related: [
      ["/templates/sales-lead-tracker-template", "Sales lead tracker template", "For everyone who answered: stage, value and next step."],
      ["/tools/lead-list-checker", "Lead list checker", "Drop in a CSV and count problems without an upload."],
      ["/blog/how-to-create-prospect-list", "How to create a prospect list", "Seven steps from the profile to the first send."],
      ["/whats-in-the-file", "What is in our file", "The fields and formats of a Clean Rows list."],
    ],
    card: "One row for each person. A check finds duplicates, gaps and people you must not contact.",
    when: "While you collect people and emails",
    link: "prospect list template",
  },
  {
    data: tracker as Data,
    path: "/templates/sales-lead-tracker-template",
    name: "Sales lead tracker template",
    title: "Sales Lead Tracker Template: Free Excel and Google Sheets",
    meta: "Free sales lead tracker template for Excel and Google Sheets with stages, next steps, overdue dates and a cold call log. Download it without a signup.",
    h1: "Sales lead tracker template",
    intro: "This sales lead tracker template keeps every open deal in one row with its stage, value and next step. It shows what is overdue, adds up your pipeline and has a cold call log in the second sheet. Download the Excel file for free and without a signup. It also works in Google Sheets.",
    secondary: "See the stages",
    secondaryHref: "#extra",
    chips: ["Excel and Google Sheets", "No signup"],
    panel: [["LE", "Leads with a due date"], ["CL", "Call log"], ["SU", "Summary by stage and source"]],
    strip: [
      ["Nothing gets lost", "A lead without a next date turns red"],
      ["Pipeline in one look", "Leads, value and chance by stage"],
      ["Calls included", "A log with nine outcomes and call backs"],
    ],
    main: {
      kicker: "THE COLUMNS",
      heading: "What the lead tracker template records",
      intro: "Three columns fill themselves: chance, weighted value and due. Everything else is a word, a number or a date.",
      columns: COLUMNS,
      rows: columnRows(tracker as Data, "Leads"),
    },
    example: { heading: "Three leads that show the format", intro: "One has a date, one has none and one is won. The column Due treats each of them in its own way.", sheet: "Leads", note: "The words in capital letters only show the format. Delete their text before you begin." },
    extra: {
      kicker: "THE STAGES",
      heading: "When does a lead move to the next stage?",
      intro: "A stage should name something that happened and not a feeling. These rules keep two sellers from using the same word for different things.",
      columns: ["Stage", "Move the lead here when", "Chance in the file"],
      rows: [
        ["New", "It is in the sheet and nobody has written or called", stage["New"]],
        ["Contacted", "The first email is out or the first call is made", stage["Contacted"]],
        ["Replied", "The person answered, also if the answer was not now", stage["Replied"]],
        ["Meeting held", "You talked about the problem and the budget", stage["Meeting held"]],
        ["Proposal sent", "The buyer has a price in writing", stage["Proposal sent"]],
        ["Won", "The order or the contract is signed", stage["Won"]],
        ["Lost", "The buyer said no or did not answer three times", stage["Lost"]],
      ],
      note: "The chances are a starting point and not a benchmark. After some months replace them with your own numbers: of all leads that reached a stage, how many did you win?",
    },
    steps: {
      heading: "How to use the sales lead tracking sheet every day",
      intro: "Ten minutes in the morning are enough if you enter things when they happen.",
      items: [
        ["Set your stages once", "Open the sheet Lists and change the chances. If you rename a stage, change the same word in Summary."],
        ["Add leads and not names", "A company belongs here when you have written to it or it has written to you. Everyone else stays in the [prospect list](/templates/prospect-list-template)."],
        ["End each contact with a date", "Write the next step and the day right after the call or email. That is the one habit that keeps the sheet useful."],
        ["Start with red", "Filter the column Due for Overdue and No date. Do those first and then what is due today."],
        ["Close what is over", "Set a lead to Lost when it is lost. An honest pipeline helps you more than a long one."],
        ["Read the summary on Friday", "It shows which source brings orders. Put next week's time there."],
      ],
    },
    second: {
      kicker: "COLD CALLS",
      heading: "The cold call log template in the same file",
      intro: "Write down every call, also when nobody answers. After some weeks sort the log by time and you see at which hour people pick up.",
      columns: COLUMNS,
      rows: columnRows(tracker as Data, "Call log"),
      note: "If somebody asks you not to call again, choose Do not call and add the person to your do not contact list the same day.",
    },
    build: {
      heading: "Tracker empty? Find leads yourself or let us build the list",
      text: "A tracker is only as good as the companies in it. You can research them by hand or get a list that follows your brief.",
      rows: [
        ["First step", "Pick companies one by one", "Send us industry, size, place and job titles"],
        ["For calls", "Look up the numbers", "Company phone and a mobile number where one is found"],
        ["For emails", "Find and verify each address", "Every business email is verified before delivery"],
        ["Cost", "Your hours", "10,000 contacts for $199, paid once"],
      ],
    },
    faqs: [
      ["How do I track sales leads in Excel?", "Give each company one row with a stage, an owner, a next step and a date. Update the row right after each contact. This template then marks overdue leads, multiplies value by chance and adds up every stage for you."],
      ["What does weighted value mean?", `It is the deal value multiplied by the chance of the stage. A deal of 5,000 at the stage Meeting held counts as 2,000, because the file gives that stage ${stage["Meeting held"]}. The sum of all open leads is a careful guess of what may come in.`],
      ["Is there a cold call log in the file?", "Yes, in the second sheet. It records date, hour, phone, outcome and call back day for each call. The summary counts the outcomes, so you see how many calls end in a real talk."],
      ["When do I need a CRM instead of a sheet?", "When several people work on the same leads or when emails and calls should be logged without typing. A sheet is fine for one or two sellers. The columns here are the usual CRM fields, so moving later is a simple import."],
    ],
    related: [
      ["/templates/prospect-list-template", "Prospect list template", "Collect and check people before the first contact."],
      ["/tools/cold-email-checker", "Cold email checker", "Look at your text before it goes out."],
      ["/calculator", "Lead cost calculator", "What a list costs next to a subscription."],
      ["/for/saas", "Lists for B2B software sellers", "Market tests, territories and target accounts."],
    ],
    card: "Stage, value and next step for every deal, with overdue dates and a cold call log.",
    when: "From the first contact to the order",
    link: "lead tracker template",
  },
];

export const template = (path: string): Template => {
  const found = templates.find((t) => t.path === path);
  if (!found) throw new Error(`template: no record for ${path}`);
  return found;
};
