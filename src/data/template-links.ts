// One line above the related pages that points to a free template which fits the page.
// Every page has its own sentence. Pages without the Related block link inside their text.
const lines: Record<string, string> = {
  "/whats-in-the-file": "Building a file yourself? The [prospect list template](/templates/prospect-list-template) uses the same kind of columns and checks each row. It is one of three [free templates](/templates).",
  "/samples": "Not sure what to ask for? Write it down with the [ideal customer profile template](/templates/ideal-customer-profile-template). To fill a sheet by hand take the [Excel prospect list](/templates/prospect-list-template).",
  "/for/saas": "Agree on the target first with the [customer profile template](/templates/ideal-customer-profile-template) and keep replies in the [lead tracker for Excel](/templates/sales-lead-tracker-template). Both are among our [free sales templates](/templates).",
  "/lead-lists": "Prefer to start small? Fill the [free prospect list template](/templates/prospect-list-template) by hand and follow the answers in the [sales lead tracking sheet](/templates/sales-lead-tracker-template). See [all templates](/templates).",
  "/directories": "Copy the companies you want into the [prospect list template](/templates/prospect-list-template). To decide which ones fit, use the [ICP template with a fit score](/templates/ideal-customer-profile-template).",
  "/directories/free-business-data-sources": "A register gives you companies. Add the people in the [prospect list template](/templates/prospect-list-template), which marks duplicates and gaps. All [Excel templates](/templates) are free too.",
  "/cold-email-tool-pricing": "No CRM yet? The [sales lead tracker template](/templates/sales-lead-tracker-template) keeps stage, next step and call notes in one Excel file. It belongs to our [free sales files](/templates).",
  "/email-finder-free-plan-limits": "Put the emails you find into the [prospect list for Excel and Google Sheets](/templates/prospect-list-template) and see which ones still need a check.",
};

export const freeTemplate = (pathname: string): string | undefined => lines[pathname.replace(/\/$/, "") || "/"];
