"""Builds the free templates.

Usage: python3 scripts/templates/build.py   (needs xlsxwriter)

Writes public/templates/files/*.xlsx plus src/data/templates/*.json. The pages read
columns, drop downs and example rows from the JSON, so page and file never differ.
Example rows are written in capital letters and show the format only.
"""
import datetime as dt
import json
import os

import xlsxwriter
from xlsxwriter.utility import xl_col_to_name as col

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")
OUT = os.path.join(ROOT, "public", "templates", "files")
DATA = os.path.join(ROOT, "src", "data", "templates")
SITE = "https://www.cleanrowsdata.com"
DAY = "d mmm yyyy"
D = lambda y, m, d: dt.date(y, m, d)

# Example rows use reserved domains only, so no real company can stand in them.
HOST = {1: "EXAMPLE.COM", 2: "EXAMPLE.NET", 3: "EXAMPLE.ORG"}
YES = ["Yes", "No", "Not sure"]
SIZES = ["1 to 4", "5 to 19", "20 to 49", "50 to 99", "100 to 499", "500 to 999", "1,000 to 4,999", "5,000 or more"]


class Book:
    def __init__(self, slug, title):
        self.slug, self.title = slug, title
        self.name = f"{slug.replace('-', '_')}_clean_rows.xlsx"
        self.path = os.path.join(OUT, self.name)
        self.wb = wb = xlsxwriter.Workbook(self.path, {"strings_to_urls": False, "strings_to_formulas": False, "strings_to_numbers": False})
        wb.set_properties({"title": title, "author": "Clean Rows", "company": "Clean Rows", "comments": "Free template from cleanrowsdata.com", "created": dt.datetime(2026, 12, 30)})
        wb.set_calc_mode("auto")
        f = lambda **k: wb.add_format({"valign": "top", **k})
        self.head = f(bold=True, bg_color="#173C2E", font_color="#FFFFFF", text_wrap=True)
        self.auto_head = f(bold=True, bg_color="#007F5B", font_color="#FFFFFF", text_wrap=True)
        self.auto = f(bg_color="#EDF5EE")
        self.auto_pct = f(bg_color="#EDF5EE", num_format="0%")
        self.auto_money = f(bg_color="#EDF5EE", num_format="#,##0")
        self.day = f(num_format=DAY)
        self.money = f(num_format="#,##0")
        self.pct = f(num_format="0%")
        self.time = f(num_format="hh:mm")
        self.big = f(bold=True, font_size=18, font_color="#173C2E")
        self.sub = f(bold=True, font_size=12, font_color="#173C2E")
        self.key = f(bold=True, font_color="#173C2E", text_wrap=True)
        self.txt = f(text_wrap=True)
        self.box = f(text_wrap=True, border=1, border_color="#B9D9C5")
        self.band = f(bold=True, bg_color="#D6F3E2", font_color="#173C2E")
        self.url = f(font_color="#007F5B", underline=1)
        self.good = wb.add_format({"bg_color": "#D6F3E2", "font_color": "#173C2E"})
        self.warn = wb.add_format({"bg_color": "#FFF1CC", "font_color": "#6B4A00"})
        self.stop = wb.add_format({"bg_color": "#F9D9D6", "font_color": "#7A1F17"})
        self.fmt = {"day": self.day, "money": self.money, "time": self.time, None: None}
        self.sheets, self.lists, self.listcol = [], [], {}
        self.meta = {"slug": slug, "title": title, "file": f"/templates/files/{self.name}", "tables": []}

    def add(self, name, tab=None):
        sh = self.wb.add_worksheet(name)
        if tab:
            sh.set_tab_color(tab)
        self.sheets.append(name)
        return sh

    def plan_lists(self, lists):
        """lists: [(heading, values)]. A value can be a tuple with extra columns."""
        c = 0
        for heads, values in lists:
            heads = [heads] if isinstance(heads, str) else heads
            rows = [v if isinstance(v, tuple) else (v,) for v in values]
            self.listcol[heads[0]] = (c, len(rows))
            self.lists.append((c, heads, rows))
            c += len(heads) + 1

    def ref(self, name, extra=0):
        c, n = self.listcol[name]
        return f"Lists!${col(c)}$2:${col(c + extra)}${n + 1}"

    def table(self, name, columns, rows, examples, about):
        """columns: dicts with name, width, how, format, need, list, fmt, formula(r), value(example index)."""
        sh = self.add(name)
        for j, c in enumerate(columns):
            sh.write_string(0, j, c["name"], self.auto_head if c.get("formula") else self.head)
            sh.set_column(j, j, c["width"], self.fmt.get(c.get("fmt")))
            if c.get("list"):
                sh.data_validation(1, j, rows, j, {"validate": "list", "source": "=" + self.ref(c["list"]), "error_title": "Pick from the list", "error_message": "Choose a value from the drop down. You can change the choices in the sheet Lists.", "error_type": "stop"})
            if c.get("formula"):
                f = {"pct": self.auto_pct, "money": self.auto_money}.get(c.get("fmt"), self.auto)
                for r in range(2, rows + 2):
                    i = r - 2
                    sh.write_formula(r - 1, j, c["formula"](r), f, c["value"][i] if i < len(examples) else "")
        for i, ex in enumerate(examples, 1):
            for j, c in enumerate(columns):
                v = ex.get(c["name"])
                if c.get("formula") or v is None:
                    continue
                if isinstance(v, dt.date):
                    sh.write_datetime(i, j, dt.datetime(v.year, v.month, v.day), self.day)
                elif isinstance(v, dt.time):
                    sh.write_datetime(i, j, v, self.time)
                elif isinstance(v, (int, float)):
                    sh.write_number(i, j, v, self.fmt.get(c.get("fmt")))
                else:
                    sh.write_string(i, j, v)
        sh.set_row(0, 32)
        sh.freeze_panes(1, 1)
        sh.autofilter(0, 0, rows, len(columns) - 1)
        sh.set_landscape()
        sh.fit_to_pages(1, 0)
        sh.repeat_rows(0)
        show = lambda c, i, ex: c["show"][i] if c.get("show") else c["value"][i] if c.get("formula") else ex.get(c["name"], "")
        self.meta["tables"].append({
            "sheet": name, "about": about, "rows": rows,
            "columns": [{"name": c["name"], "how": c["how"], "format": c.get("format", "Text"), "need": "Fills itself" if c.get("formula") else c["need"], "list": c.get("list", "")} for c in columns],
            "examples": [[(f"{v.day} {v:%b %Y}" if isinstance(v, dt.date) else v.strftime("%H:%M") if isinstance(v, dt.time) else f"{v:,}" if isinstance(v, int) else str(v)) for v in (show(c, i, ex) for c in columns)] for i, ex in enumerate(examples)],
        })
        return sh

    def paint(self, sh, first, last, rows, good=(), warn=(), stop=()):
        rng = f"{first}2:{last}{rows + 1}"
        for words, f in ((good, self.good), (warn, self.warn), (stop, self.stop)):
            for w in words:
                sh.conditional_format(rng, {"type": "cell", "criteria": "==", "value": f'"{w}"', "format": f})

    def finish(self, steps, extra_sheets=()):
        sh = self.add("How to fill", "#007F5B")
        sh.hide_gridlines(2)
        sh.set_column(0, 0, 26)
        sh.set_column(1, 1, 62)
        sh.set_column(2, 2, 34)
        sh.set_column(3, 3, 16)
        sh.write_string(0, 0, self.title, self.big)
        sh.set_row(0, 30)
        r = 2
        sh.write_string(r, 0, "Before you start", self.sub)
        for i, s in enumerate(steps, 1):
            r += 1
            sh.write_string(r, 0, f"Step {i}", self.key)
            sh.merge_range(r, 1, r, 3, s, self.txt)
            sh.set_row(r, 32 if len(s) > 100 else 17)
        for name, rows in extra_sheets:
            r += 2
            sh.write_string(r, 0, f"Sheet: {name}", self.sub)
            r += 1
            for j, h in enumerate(["Line", "What to write", "Format", "Needed"]):
                sh.write_string(r, j, h, self.head)
            for a, b, c, d in rows:
                r += 1
                for j, v in enumerate((a, b, c, d)):
                    sh.write_string(r, j, v, self.key if j == 0 else self.txt)
                sh.set_row(r, 32 if len(b) > 62 or len(c) > 34 else 17)
        for t in self.meta["tables"]:
            r += 2
            sh.write_string(r, 0, f"Sheet: {t['sheet']}", self.sub)
            r += 1
            sh.merge_range(r, 0, r, 3, t["about"], self.txt)
            sh.set_row(r, 32 if len(t["about"]) > 130 else 17)
            r += 1
            for j, h in enumerate(["Column", "What to write", "Format", "Needed"]):
                sh.write_string(r, j, h, self.head)
            for c in t["columns"]:
                r += 1
                for j, v in enumerate((c["name"], c["how"], c["format"], c["need"])):
                    sh.write_string(r, j, v, self.key if j == 0 else self.txt)
                sh.set_row(r, 32 if len(c["how"]) > 62 or len(c["format"]) > 34 else 17)
        r += 2
        link = f"{SITE}/free-sample?utm_source=free_template&utm_medium=excel&utm_campaign={self.slug.replace('-', '_')}"
        sh.write_string(r, 0, "No time to fill it?", self.sub)
        sh.write_string(r + 1, 0, "Clean Rows", self.key)
        sh.merge_range(r + 1, 1, r + 1, 3, "We build the contact list from your brief. Every business email is verified before delivery.", self.txt)
        sh.write_url(r + 2, 1, link, self.url, "Ask for a free sample")
        sh.write_url(r + 3, 1, f"{SITE}/templates/{self.slug}", self.url, f"www.cleanrowsdata.com/templates/{self.slug}")
        sh.set_landscape()
        sh.fit_to_pages(1, 0)
        ls = self.add("Lists")
        for c, heads, rows in self.lists:
            for j, h in enumerate(heads):
                ls.write_string(0, c + j, h, self.head)
                ls.set_column(c + j, c + j, max(16, *(len(str(x[j])) + 2 for x in rows)))
            ls.set_column(c + len(heads), c + len(heads), 3)
            for i, row in enumerate(rows, 1):
                for j, v in enumerate(row):
                    if isinstance(v, (int, float)):
                        ls.write_number(i, c + j, v, self.pct if isinstance(v, float) else None)
                    else:
                        ls.write_string(i, c + j, v)
        ls.set_row(0, 32)
        ls.freeze_panes(1, 0)
        self.wb.get_worksheet_by_name(self.sheets[0]).activate()
        self.wb.close()
        self.meta["sheets"] = self.sheets
        self.meta["bytes"] = os.path.getsize(self.path)
        self.meta["lists"] = [{"name": heads[0], "values": [str(r[0]) for r in rows], "rows": [[f"{round(v * 100)} percent" if isinstance(v, float) else str(v) for v in r] for r in rows]} for _, heads, rows in self.lists]
        with open(os.path.join(DATA, self.slug + ".json"), "w", encoding="utf-8") as f:
            json.dump(self.meta, f, indent=1, ensure_ascii=False)
            f.write("\n")
        print(self.name, self.meta["bytes"], self.sheets)


def summary(book, blocks, widths=(30, 14, 14, 14)):
    """blocks: (heading, [column heads], [(label, [(formula, cached value, format)])])."""
    sh = book.add("Summary")
    sh.hide_gridlines(2)
    for j, w in enumerate(widths):
        sh.set_column(j, j, w)
    r = 0
    for heading, heads, rows in blocks:
        sh.write_string(r, 0, heading, book.sub)
        sh.set_row(r, 22)
        r += 1
        for j, h in enumerate(heads):
            sh.write_string(r, j, h, book.auto_head)
        for label, cells in rows:
            r += 1
            if label.startswith("="):
                sh.write_formula(r, 0, label, book.key, label_value[label])
            else:
                sh.write_string(r, 0, label, book.key)
            for j, (f, v, k) in enumerate(cells, 1):
                sh.write_formula(r, j, f.replace("{r}", str(r + 1)), {"pct": book.auto_pct, "money": book.auto_money}.get(k, book.auto), v)
        r += 2
    return sh


label_value = {}


# ---------------------------------------------------------------- prospect list
def prospect_list():
    b = Book("prospect-list-template", "Prospect list template")
    n = 1000
    b.plan_lists([
        ("Seniority", ["Owner", "C level", "Vice president", "Director", "Manager", "Other"]),
        ("Email status", ["Valid", "Catch all", "Invalid", "Not checked"]),
        ("Company size", SIZES),
        ("Status", ["Not contacted", "Contacted", "Replied", "Meeting booked", "Not interested", "Opted out"]),
        ("Reason", ["Opted out", "Customer", "Open deal", "Competitor", "Other"]),
    ])
    dnc = f"'Do not contact'!$A$2:$A${n + 1}"

    def check(r):
        after = f'MID(G{r},FIND("@",G{r})+1,200)'
        return (f'=IF(COUNTA(A{r}:T{r})=0,"",'
                f'IF(OR(T{r}="Opted out",IF(G{r}="",0,COUNTIF({dnc},G{r}))>0,IF(F{r}="",0,COUNTIF({dnc},F{r}))>0,IFERROR(COUNTIF({dnc},{after}),0)>0),"Do not contact",'
                f'IF(G{r}="","Email missing",'
                f'IF(OR(ISERROR(FIND("@",G{r})),ISNUMBER(FIND(" ",G{r}))),"Email not complete",'
                f'IF(COUNTIF($G$2:$G${n + 1},G{r})>1,"Duplicate email",'
                f'IF(H{r}="Invalid","Email invalid",'
                f'IF(OR(H{r}="",H{r}="Not checked"),"Verify the email",'
                f'IF(OR(C{r}="",E{r}=""),"Title or company missing","Ready"))))))))')
    c = lambda name, width, how, need, **k: {"name": name, "width": width, "how": how, "need": need, **k}
    cols = [
        c("First name", 14, "One name in each cell. No Mr or Dr.", "Yes"),
        c("Last name", 14, "In its own column, so you can find the same person twice.", "Yes"),
        c("Job title", 26, "The exact title the person uses today.", "Yes"),
        c("Seniority", 15, "Pick the level. It lets you filter without reading every title.", "Useful", format="Drop down", list="Seniority"),
        c("Company", 24, "The name as the company writes it.", "Yes"),
        c("Domain", 20, "The website without www. One spelling for every person at the company.", "Yes", format="example.com"),
        c("Business email", 28, "A work address. Leave personal addresses out.", "Yes", format="name@example.com"),
        c("Email status", 14, "The result of your email verification tool.", "Yes", format="Drop down", list="Email status"),
        c("Mobile", 18, "Only if you may call it. Start with the country code.", "Optional", format="Text, starts with +"),
        c("Company phone", 18, "The main number of the company.", "Optional", format="Text, starts with +"),
        c("LinkedIn profile", 28, "Link to the person. Open it to check that the job is still current.", "Useful", format="Link"),
        c("Company LinkedIn", 28, "Link to the company page.", "Optional", format="Link"),
        c("Company size", 15, "Employees as a range.", "Useful", format="Drop down", list="Company size"),
        c("Industry", 20, "Use the same word every time. Two spellings split one industry in two.", "Useful"),
        c("City", 16, "Where the person works.", "Optional"),
        c("State", 14, "State, region or province.", "Useful"),
        c("Country", 14, "Decides which contact rules apply.", "Useful"),
        c("Source", 24, "Where the row came from: a website, an event or a register.", "Yes"),
        c("Date added", 13, "The day you found the person. Old rows need a new check.", "Yes", format="Date", fmt="day"),
        c("Status", 16, "What happened so far.", "Yes", format="Drop down", list="Status"),
        c("Check", 24, "Says what is missing. A row with Ready can go into your campaign.", "", format="Formula", formula=check, value=["Ready", "Verify the email", "Do not contact"]),
        c("Notes", 34, "One line that helps you write a better first sentence.", "Optional"),
    ]

    def ex(i, sen, size, status):
        return {"First name": f"FIRST NAME {i}", "Last name": f"LAST NAME {i}", "Job title": f"JOB TITLE {i}", "Seniority": sen, "Company": f"COMPANY {i}", "Domain": HOST[i],
                "Business email": f"NAME@{HOST[i]}", "Email status": status, "Mobile": "+1 MOBILE", "Company phone": "+1 PHONE", "LinkedIn profile": "LINK TO PROFILE", "Company LinkedIn": "LINK TO COMPANY PAGE",
                "Company size": size, "Industry": "INDUSTRY", "City": "CITY", "State": "STATE", "Country": "COUNTRY", "Source": "SOURCE", "Date added": D(2027, 1, 4 + i), "Status": "Not contacted", "Notes": "ONE USEFUL FACT"}
    exs = [ex(1, "Director", "50 to 99", "Valid"), ex(2, "Manager", "20 to 49", "Not checked"), ex(3, "Owner", "5 to 19", "Valid")]
    sh = b.table("Prospects", cols, n, exs, "One row for each person. Row 1 holds the column names, so the sheet can go straight into a CRM as CSV.")
    k = [x["name"] for x in cols]
    u = col(k.index("Check"))
    b.paint(sh, u, u, n, good=["Ready"], warn=["Verify the email", "Email missing", "Email not complete", "Title or company missing"], stop=["Do not contact", "Duplicate email", "Email invalid"])
    dcols = [
        c("Email or domain", 30, "One address. A domain blocks the whole company.", "Yes", format="name@example.com or example.com"),
        c("Company", 26, "Only so you can find the row again.", "Optional"),
        c("Reason", 18, "Why the row is here.", "Yes", format="Drop down", list="Reason"),
        c("Date added", 13, "For an opt out, the day the request came in.", "Yes", format="Date", fmt="day"),
        c("Added by", 18, "Who made the entry.", "Optional"),
        c("Matches in the list", 20, "How many rows in Prospects this entry blocks.", "", format="Formula",
          formula=lambda r: f'=IF(A{r}="","",IF(ISNUMBER(FIND("@",A{r})),COUNTIF(Prospects!$G$2:$G${n + 1},A{r}),COUNTIF(Prospects!$F$2:$F${n + 1},A{r})))', value=[1, 0, 0]),
    ]
    b.table("Do not contact", dcols, n, [
        {"Email or domain": "NAME@EXAMPLE.ORG", "Company": "COMPANY 3", "Reason": "Opted out", "Date added": D(2027, 1, 8), "Added by": "YOUR NAME"},
        {"Email or domain": "EXAMPLE.EDU", "Company": "COMPANY 4", "Reason": "Customer", "Date added": D(2027, 1, 8), "Added by": "YOUR NAME"},
        {"Email or domain": "COMPANY5.EXAMPLE", "Company": "COMPANY 5", "Reason": "Competitor", "Date added": D(2027, 1, 8), "Added by": "YOUR NAME"},
    ], "People and companies you must not write to. The column Check in Prospects reads this sheet.")
    rng = lambda name: f"Prospects!${col(k.index(name))}$2:${col(k.index(name))}${n + 1}"
    count = lambda name, i, v: (f'=COUNTIF({rng(name)},A{{r}})', v, None)
    share = lambda v: ('=IF($B$3=0,0,B{r}/$B$3)', v, "pct")
    got = {"Ready": 1, "Verify the email": 1, "Do not contact": 1}
    total = [("All rows", [(f'=COUNTIF({rng("Check")},"?*")', 3, None)])]
    checks = [(w, [count("Check", 0, got.get(w, 0)), share(got.get(w, 0) / 3)]) for w in ["Ready", "Verify the email", "Email missing", "Email not complete", "Email invalid", "Duplicate email", "Title or company missing", "Do not contact"]]
    states = [(w, [count("Status", 0, 3 if w == "Not contacted" else 0), share(1 if w == "Not contacted" else 0)]) for w in ["Not contacted", "Contacted", "Replied", "Meeting booked", "Not interested", "Opted out"]]
    levels = [(w, [count("Seniority", 0, v), share(v / 3)]) for w, v in [("Owner", 1), ("C level", 0), ("Vice president", 0), ("Director", 1), ("Manager", 1), ("Other", 0)]]
    summary(b, [("Your list", ["", "Rows"], total), ("What the check says", ["Check", "Rows", "Share"], checks), ("Where you stand", ["Status", "Rows", "Share"], states), ("Who is in it", ["Seniority", "Rows", "Share"], levels)])
    b.finish([
        "Read the three example rows in capital letters. They show the format. Then delete their text, also in the sheet Do not contact.",
        "Fill the sheet Do not contact first: opt outs, customers and open deals. An entry can be one address or a whole domain.",
        "Paste or type one person in each row of Prospects. Leave the green column Check alone, it fills itself.",
        "Work through the column Check until every row you want to use says Ready.",
        "To change a drop down, edit the words in the sheet Lists and change the same word in Summary. Keep Opted out, Invalid and Not checked, because the check looks for them.",
        "The sheet has room for 1,000 people. For more, start a second file with the same sheet Do not contact.",
    ])


# ---------------------------------------------------------------- lead tracker
def lead_tracker():
    b = Book("sales-lead-tracker-template", "Sales lead tracker template")
    n = 500
    b.plan_lists([
        (["Stage", "Chance", "Open or closed"], [("New", 0.05, "Open"), ("Contacted", 0.1, "Open"), ("Replied", 0.2, "Open"), ("Meeting held", 0.4, "Open"), ("Proposal sent", 0.6, "Open"), ("Won", 1.0, "Closed"), ("Lost", 0.0, "Closed")]),
        ("Source", ["Cold email", "Cold call", "LinkedIn", "Website", "Referral", "Event", "Ads", "Other"]),
        ("Call outcome", ["No answer", "Voicemail", "Reception", "Talked", "Call back", "Meeting booked", "Not interested", "Wrong number", "Do not call"]),
    ])
    stages = b.ref("Stage", 2)
    c = lambda name, width, how, need, **k: {"name": name, "width": width, "how": how, "need": need, **k}
    due = lambda first, date, closed: lambda r: (f'=IF({first}{r}="","",' + (f'IF(IFERROR(VLOOKUP(H{r},{stages},3,FALSE),"")="Closed","Closed",' if closed else "") +
                                                f'IF({date}{r}="","No date",IF({date}{r}<TODAY(),"Overdue",IF({date}{r}=TODAY(),"Today",IF({date}{r}<=TODAY()+7,"Next 7 days","Later"))))' + (")" if closed else "") + ")")
    cols = [
        c("Company", 24, "One row for each company you want to win.", "Yes"),
        c("Contact", 20, "The person you talk to.", "Yes"),
        c("Job title", 24, "The exact title. It tells you if the person can decide.", "Useful"),
        c("Email", 28, "The work address.", "Yes", format="name@example.com"),
        c("Phone", 18, "Start with the country code.", "Optional", format="Text, starts with +"),
        c("Date added", 13, "The day the lead came in.", "Yes", format="Date", fmt="day"),
        c("Source", 14, "Where the lead came from. The summary counts wins for each source.", "Yes", format="Drop down", list="Source"),
        c("Stage", 16, "Where the deal stands today.", "Yes", format="Drop down", list="Stage"),
        c("Deal value", 13, "What the deal is worth, without a currency sign.", "Useful", format="Number", fmt="money"),
        c("Chance", 10, "Comes from the stage. Change the percentages in Lists.", "", format="Formula", fmt="pct", formula=lambda r: f'=IF(H{r}="","",IFERROR(VLOOKUP(H{r},{stages},2,FALSE),""))', value=[0.4, 0.1, 1], show=["40%", "10%", "100%"]),
        c("Weighted value", 13, "Deal value times chance.", "", format="Formula", fmt="money", formula=lambda r: f'=IF(OR(I{r}="",J{r}=""),"",I{r}*J{r})', value=[2000, 300, 2000]),
        c("Owner", 16, "One name. A lead with two owners has none.", "Yes"),
        c("Last contact", 13, "The day of the last email, call or meeting.", "Useful", format="Date", fmt="day"),
        c("Next step", 28, "Something you can do in one go, such as send the quote.", "Yes"),
        c("Next step date", 14, "Every open lead needs one.", "Yes", format="Date", fmt="day"),
        c("Due", 14, "Overdue, today, next 7 days, later or no date.", "", format="Formula", formula=due("A", "O", True), value=["Later", "No date", "Closed"]),
        c("Notes", 34, "What the buyer said in the buyer's own words.", "Optional"),
    ]
    k = [x["name"] for x in cols]
    base = lambda i: {"Company": f"COMPANY {i}", "Contact": f"FULL NAME {i}", "Job title": f"JOB TITLE {i}", "Email": f"NAME@{HOST[i]}", "Phone": "+1 PHONE", "Date added": D(2027, 1, 4 + i), "Owner": "YOUR NAME", "Last contact": D(2027, 1, 8 + i), "Notes": "WHAT THE BUYER SAID"}
    exs = [
        {**base(1), "Source": "Cold email", "Stage": "Meeting held", "Deal value": 5000, "Next step": "SEND THE QUOTE", "Next step date": D(2027, 12, 1)},
        {**base(2), "Source": "Cold call", "Stage": "Contacted", "Deal value": 3000, "Next step": "CALL AGAIN"},
        {**base(3), "Source": "Referral", "Stage": "Won", "Deal value": 2000, "Next step": "HAND OVER"},
    ]
    sh = b.table("Leads", cols, n, exs, "One row for each company. The three green columns fill themselves.")
    p = col(k.index("Due"))
    b.paint(sh, p, p, n, good=["Closed"], warn=["Today", "Next 7 days"], stop=["Overdue", "No date"])
    ccols = [
        c("Date", 13, "The day of the call.", "Yes", format="Date", fmt="day"),
        c("Time", 9, "Local time of the person you call. Sort by it after some weeks to see which hour works.", "Useful", format="hh:mm", fmt="time"),
        c("Company", 24, "Spell it as in the sheet Leads.", "Yes"),
        c("Contact", 20, "Who you asked for.", "Yes"),
        c("Phone", 18, "The number you dialed.", "Useful", format="Text, starts with +"),
        c("Outcome", 16, "What happened. One call, one outcome.", "Yes", format="Drop down", list="Call outcome"),
        c("Call back on", 13, "Only if you agreed on a day.", "Optional", format="Date", fmt="day"),
        c("Due", 14, "Turns red when the day has passed. Clear the date after you called.", "", format="Formula",
          formula=lambda r: f'=IF(G{r}="","",IF(G{r}<TODAY(),"Overdue",IF(G{r}=TODAY(),"Today",IF(G{r}<=TODAY()+7,"Next 7 days","Later"))))', value=["", "Later", ""]),
        c("Notes", 40, "One line. Write down the name of the person at reception too.", "Useful"),
    ]
    cb = lambda i, out, **x: {"Date": D(2027, 1, 11 + i), "Time": dt.time(9 + i, 30), "Company": f"COMPANY {i}", "Contact": f"FULL NAME {i}", "Phone": "+1 PHONE", "Outcome": out, "Notes": "ONE LINE", **x}
    sh = b.table("Call log", ccols, n, [cb(1, "Voicemail"), cb(2, "Call back", **{"Call back on": D(2027, 12, 1)}), cb(3, "Talked")], "One row for each call, also for calls that nobody answers.")
    b.paint(sh, "H", "H", n, warn=["Today", "Next 7 days"], stop=["Overdue"])
    L = lambda name: f"Leads!${col(k.index(name))}$2:${col(k.index(name))}${n + 1}"
    sval = {"Meeting held": (1, 5000, 2000), "Contacted": (1, 3000, 300), "Won": (1, 2000, 2000)}
    pipe = [(s, [(f'=COUNTIF({L("Stage")},A{{r}})', sval.get(s, (0, 0, 0))[0], None), (f'=SUMIF({L("Stage")},A{{r}},{L("Deal value")})', sval.get(s, (0, 0, 0))[1], "money"), (f'=SUMIF({L("Stage")},A{{r}},{L("Weighted value")})', sval.get(s, (0, 0, 0))[2], "money")]) for s in ["New", "Contacted", "Replied", "Meeting held", "Proposal sent", "Won", "Lost"]]
    dues = [(s, [(f'=COUNTIF({L("Due")},A{{r}})', {"No date": 1, "Later": 1}.get(s, 0), None)]) for s in ["Overdue", "Today", "Next 7 days", "Later", "No date"]]
    sv = {"Cold email": (1, 0, ""), "Cold call": (1, 0, ""), "Referral": (1, 1, 1)}
    src = [(s, [(f'=COUNTIF({L("Source")},A{{r}})', sv.get(s, (0, 0, ""))[0], None), (f'=COUNTIFS({L("Source")},A{{r}},{L("Stage")},"Won")', sv.get(s, (0, 0, ""))[1], None),
                (f'=IF(COUNTIFS({L("Source")},A{{r}},{L("Stage")},"Won")+COUNTIFS({L("Source")},A{{r}},{L("Stage")},"Lost")=0,"",C{{r}}/(COUNTIFS({L("Source")},A{{r}},{L("Stage")},"Won")+COUNTIFS({L("Source")},A{{r}},{L("Stage")},"Lost")))', sv.get(s, (0, 0, ""))[2], "pct")])
           for s in ["Cold email", "Cold call", "LinkedIn", "Website", "Referral", "Event", "Ads", "Other"]]
    ov = {"Voicemail": 1, "Call back": 1, "Talked": 1}
    O = f"'Call log'!$F$2:$F${n + 1}"
    calls = [(s, [(f'=COUNTIF({O},A{{r}})', ov.get(s, 0), None), (f'=IF(COUNTA({O})=0,0,B{{r}}/COUNTA({O}))', ov.get(s, 0) / 3, "pct")]) for s in ["No answer", "Voicemail", "Reception", "Talked", "Call back", "Meeting booked", "Not interested", "Wrong number", "Do not call"]]
    summary(b, [("Pipeline by stage", ["Stage", "Leads", "Deal value", "Weighted value"], pipe), ("What is due", ["Due", "Leads"], dues), ("Which source wins", ["Source", "Leads", "Won", "Won of all closed"], src), ("Calls by outcome", ["Outcome", "Calls", "Share"], calls)], (24, 12, 14, 18))
    b.finish([
        "Read the three example rows in capital letters. They show the format. Then delete their text in Leads and in Call log.",
        "Open the sheet Lists and replace the chance of each stage with your own win rates. The numbers in the file are only a starting point.",
        "Add one row for each company. Leave the green columns alone, they fill themselves.",
        "Give every open lead a next step and a date. The column Due shows what is late.",
        "Write every call into Call log on the same day, also when nobody answers.",
        "If you rename a stage, source or outcome in Lists, change the same word in Summary. Keep the words Won and Lost.",
        "Both sheets have room for 500 rows.",
    ])


# ---------------------------------------------------------------- ICP
def icp():
    b = Book("ideal-customer-profile-template", "Ideal customer profile template")
    n = 200
    b.plan_lists([
        ("Yes or no", YES),
        ("Smallest or largest size", ["1 employee", "5 employees", "10 employees", "20 employees", "50 employees", "100 employees", "200 employees", "500 employees", "1,000 employees", "5,000 employees", "No limit"]),
        ("Who decides", ["One decision for the whole company", "Each location decides", "Not sure yet"]),
        ("Priority", ["First choice", "Second choice", "Third choice", "Leave out"]),
        ("Role in the deal", ["Decides", "Holds the budget", "Uses the product", "Gives advice", "Can say no"]),
        ("Channel", ["Email", "Phone", "LinkedIn", "Email and phone", "Email and LinkedIn", "All three"]),
        (["Question in Fit check", "Weight"], [("Industry fits", 3), ("Size fits", 3), ("Place fits", 2), ("Right title exists", 2), ("Good sign seen", 2)]),
        (["Result", "From score"], [("Good fit", 0.8), ("Maybe", 0.5), ("Poor fit", 0.0)]),
    ])
    parts = [
        ("1. What we sell", [
            ("Our offer in one line", "What the customer gets, without product names.", "One sentence", "Yes", None),
            ("Problem it solves", "What goes wrong today and what that costs.", "One sentence", "Yes", None)]),
        ("2. Companies we want", [
            ("Industries", "Two or three narrow ones. Dental offices is better than healthcare.", "Text, commas between", "Yes", None),
            ("Smallest number of employees", "Below this the deal is not worth your time.", "Drop down", "Yes", "Smallest or largest size"),
            ("Largest number of employees", "Above this they buy in another way.", "Drop down", "Yes", "Smallest or largest size"),
            ("Places", "States, cities or countries where you can deliver.", "Text, commas between", "Yes", None),
            ("Who decides", "The head office or each site?", "Drop down", "Useful", "Who decides")]),
        ("3. People we want", [
            ("First job title", "One title as it stands on a business card. More go into the sheet Titles.", "One title", "Yes", None),
            ("What this person is measured on", "The number or result the person has to deliver.", "One sentence", "Useful", None)]),
        ("4. Good sign right now", [
            ("A sign you can see from outside", "New site, job ads, a new rule or a new manager.", "One sentence", "Useful", None)]),
        ("5. Leave out", [
            ("Companies to leave out", "Customers, open deals, competitors and types that never buy.", "Text, commas between", "Yes", None),
            ("Reasons you lose", "What your last lost deals had in common.", "One sentence", "Useful", None)]),
        ("6. Proof", [
            ("Three customers that fit", "Customers you would like to have ten times. The profile should describe all three.", "Three names", "Yes", None),
            ("What they have in common", "Look for the thing that a list can filter.", "One sentence", "Yes", None)]),
        ("7. How we reach them", [
            ("Channel", "Decides if you need emails, phone numbers or profiles.", "Drop down", "Yes", "Channel"),
            ("People for each company", "One is enough for small firms.", "Number", "Useful", None)]),
    ]
    sh = b.add("ICP")
    sh.hide_gridlines(2)
    sh.set_column(0, 0, 32)
    sh.set_column(1, 2, 44)
    sh.set_column(3, 3, 52)
    for j, h in enumerate(["Question", "First profile", "Second profile, only if you need one", "How to answer"]):
        sh.write_string(0, j, h, b.head)
    sh.set_row(0, 22)
    r, lines, answers = 0, [], []
    for part, qs in parts:
        r += 1
        for j in range(4):
            # An empty text would count as an answer, so the other cells are really blank.
            sh.write_string(r, 0, part, b.band) if j == 0 else sh.write_blank(r, j, None, b.band)
        for q, how, fmt, need, lst in qs:
            r += 1
            sh.write_string(r, 0, q, b.key)
            sh.write_blank(r, 1, None, b.box)
            sh.write_blank(r, 2, None, b.box)
            sh.write_string(r, 3, how, b.txt)
            sh.set_row(r, 34)
            answers.append(r + 1)
            lines.append((q, how, fmt, need))
            if lst:
                sh.data_validation(r, 1, r, 2, {"validate": "list", "source": "=" + b.ref(lst), "error_title": "Pick from the list", "error_message": "Choose a value from the drop down. You can change the choices in the sheet Lists."})
    r += 2
    must = [a for a, l in zip(answers, lines) if l[3] == "Yes"]
    sh.write_string(r, 0, "Needed answers still open", b.key)
    for j in (1, 2):
        x = col(j)
        total = "+".join(f'IF({x}{a}="",1,0)' for a in must)
        # The second column stays empty until somebody uses it.
        sh.write_formula(r, j, f"={total}" if j == 1 else f'=IF(COUNTA({x}{answers[0]}:{x}{answers[-1]})=0,"",{total})', b.auto, len(must) if j == 1 else "")
    sh.write_string(r, 3, f"0 means the profile is ready to use. It starts at {len(must)}.", b.txt)
    sh.freeze_panes(1, 1)
    sh.set_landscape()
    sh.fit_to_pages(1, 1)
    c = lambda name, width, how, need, **k: {"name": name, "width": width, "how": how, "need": need, **k}
    tcols = [
        c("Job title", 30, "One title in each row. Add the other spellings as rows of their own.", "Yes"),
        c("Priority", 16, "Whom to look for first and whom next.", "Yes", format="Drop down", list="Priority"),
        c("Role in the deal", 20, "What this person can do for or against the purchase.", "Useful", format="Drop down", list="Role in the deal"),
        c("What to say", 44, "The one thing this title cares about.", "Useful"),
    ]
    b.table("Titles", tcols, n, [
        {"Job title": "JOB TITLE 1", "Priority": "First choice", "Role in the deal": "Decides", "What to say": "RESULT THE PERSON IS MEASURED ON"},
        {"Job title": "JOB TITLE 2", "Priority": "Second choice", "Role in the deal": "Uses the product", "What to say": "DAILY PROBLEM"},
        {"Job title": "JOB TITLE 3", "Priority": "Leave out", "Role in the deal": "Gives advice", "What to say": "WHY YOU LEAVE IT OUT"},
    ], "The job titles behind part 3 of the profile, in the order you want them.")
    w = lambda i: f"Lists!${col(b.listcol['Question in Fit check'][0] + 1)}${i + 2}"
    wall = f"SUM(Lists!${col(b.listcol['Question in Fit check'][0] + 1)}$2:${col(b.listcol['Question in Fit check'][0] + 1)}$6)"
    lim = lambda i: f"Lists!${col(b.listcol['Result'][0] + 1)}${i + 2}"
    score = lambda r: f'=IF(A{r}="","",(' + "+".join(f'IF({col(j)}{r}="Yes",{w(j - 2)},0)' for j in range(2, 7)) + f")/{wall})"
    fit = lambda r: f'=IF(A{r}="","",IF(H{r}="Yes","Leave out",IF(I{r}>={lim(0)},"Good fit",IF(I{r}>={lim(1)},"Maybe","Poor fit"))))'
    yn = dict(format="Drop down", list="Yes or no")
    fcols = [
        c("Company", 26, "A customer, a lost deal or a company you want to win.", "Yes"),
        c("Domain", 20, "The website without www.", "Useful", format="example.com"),
        c("Industry fits", 12, "Is it one of the industries in part 2?", "Yes", **yn),
        c("Size fits", 12, "Is it between your smallest and largest size?", "Yes", **yn),
        c("Place fits", 12, "Can you deliver there?", "Yes", **yn),
        c("Right title exists", 13, "Does somebody there hold one of your titles?", "Yes", **yn),
        c("Good sign seen", 13, "Do you see the sign from part 4?", "Useful", **yn),
        c("On the leave out list", 14, "Yes beats every other answer.", "Yes", **yn),
        c("Score", 10, "Share of the points. The weights stand in Lists.", "", format="Formula", fmt="pct", formula=score, value=[1, 7 / 12, 1], show=["100%", "58%", "100%"]),
        c("Fit", 13, "Good fit from 80 percent, maybe from 50 percent. You can change both in Lists.", "", format="Formula", formula=fit, value=["Good fit", "Maybe", "Leave out"]),
        c("Notes", 34, "Why you think so.", "Optional"),
    ]
    fx = lambda i, a: {"Company": f"COMPANY {i}", "Domain": HOST[i], **dict(zip([x["name"] for x in fcols[2:8]], a)), "Notes": "WHY"}
    sh = b.table("Fit check", fcols, n, [fx(1, ["Yes"] * 5 + ["No"]), fx(2, ["Yes", "No", "Yes", "Yes", "Not sure", "No"]), fx(3, ["Yes"] * 6)],
                 "Test the profile on real companies before you build a list. Customers you want more of should come out as Good fit.")
    b.paint(sh, "J", "J", n, good=["Good fit"], warn=["Maybe"], stop=["Leave out", "Poor fit"])
    b.meta["form"] = [{"part": p, "lines": [{"q": q, "how": h, "format": f, "need": nd} for q, h, f, nd, _ in qs]} for p, qs in parts]
    b.meta["must"] = len(must)
    b.finish([
        "Start with part 6 in the sheet ICP. Write down three customers you would like to have ten times. Then fill parts 1 to 5 so that they describe all three.",
        "Fill the column First profile. Use the second one only if you sell to a group that buys for another reason.",
        "Write your job titles into Titles, in the order you want them. The rows in capital letters show the format, so replace them.",
        "Enter ten companies you know in Fit check: good customers, bad customers and lost deals.",
        "Read the result. If a good customer comes out as Poor fit, the profile is too narrow. If a bad one is a Good fit, something is missing in part 5.",
        "Weights and limits are in the sheet Lists. They are a starting point. Change them until the result agrees with what you know.",
    ], [("ICP", lines)])


if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    os.makedirs(DATA, exist_ok=True)
    icp()
    prospect_list()
    lead_tracker()
