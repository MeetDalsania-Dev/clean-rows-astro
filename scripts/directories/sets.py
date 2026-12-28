# The ten directories. Runs inside build.py.
only = set(sys.argv[2:])
want = lambda s: not only or s in only

# ------------------------------------------------ banks (FDIC)
if want("banks"):
    KIND = {"N": "National bank", "NM": "State bank, not a Federal Reserve member", "SM": "State bank, Federal Reserve member", "SB": "Savings bank", "SI": "Savings bank", "SL": "Savings association", "OI": "Insured branch of a foreign bank", "NC": "Noninsured"}
    rows = []
    for b in fdic:
        rows.append([b["NAME"].strip(), addr(b.get("ADDRESS")), place(b["CITY"]), b["STALP"], zip5(b.get("ZIP")), web(b.get("WEBADDR")), (b["ASSET"] * 1000 if b.get("ASSET") else None), b.get("OFFDOM"), num((b.get("ESTYMD") or "")[-4:]), KIND[b["BKCLASS"]], nice(b.get("NAMEHCR") or ""), int(b["CERT"])])
    rows.sort(key=lambda r: (-(r[6] or 0), r[0]))
    check("banks", rows, lambda r: r[11])
    A = lambda rs: sum(r[6] or 0 for r in rs)
    big = lambda rs: max(rs, key=lambda r: r[6] or 0)[0].replace(", National Association", "") if rs else "None"
    states = state_rows(rows, lambda r: r[3], lambda rs: [n0(len(rs)), money(A(rs)) if rs else "$0", n0(sum(r[7] or 0 for r in rs)), big(rs)])
    ts = top_states(rows, lambda r: r[3])
    small = [r for r in rows if r[6] and r[6] < 1e9]
    old = min((r for r in rows if r[8]), key=lambda r: r[8])
    facts = dict(total=n0(len(rows)), assets=money(A(rows)), branches=n0(sum(r[7] or 0 for r in rows)), s=[[a, n0(b)] for a, b in ts], under1b=n0(len(small)), under1bShare=pct(len(small), len(rows)), over100b=n0(sum(1 for r in rows if (r[6] or 0) >= 1e11)), over10b=n0(sum(1 for r in rows if (r[6] or 0) >= 1e10)), top4=pct(A(rows[:4]), A(rows)), top4names=[r[0] for r in rows[:4]], first=[rows[0][0], rows[0][2], money(rows[0][6])], noweb=n0(sum(1 for r in rows if not r[5])), web=n0(sum(1 for r in rows if r[5])), new5=n0(sum(1 for r in rows if (r[8] or 0) >= 2022)), since2026=n0(sum(1 for r in rows if (r[8] or 0) >= 2026)), foreign=n0(sum(1 for r in rows if "foreign" in r[9])), median=money(sorted(r[6] for r in rows if r[6])[len([r for r in rows if r[6]]) // 2]), national=n0(sum(1 for r in rows if r[9] == "National bank")), pre1900=n0(sum(1 for r in rows if r[8] and r[8] < 1900)), oldest=[old[0], str(old[8])])
    save("banks", "List of banks in the US", ["Bank", "Address", "City", "State", "ZIP", "Website", "Total assets in USD", "Branches", "Year established", "Type", "Holding company", "FDIC certificate"], rows, [0, 2, 3, 6, 7, 5], states, facts)

# ------------------------------------------------ credit unions (NCUA)
if want("credit_unions"):
    foicu = [r for r in rd("ncua_x/FOICU.txt") if r["CU_TYPE"] in ("1", "2")]
    f220 = {r["CU_NUMBER"]: r for r in rd("ncua_x/FS220.txt")}
    f220a = {r["CU_NUMBER"]: r for r in rd("ncua_x/FS220A.txt")}
    main, sites = {}, C()
    for b in rd("ncua_x/Credit Union Branch Information.txt"):
        sites[b["CU_NUMBER"]] += 1
        if b["MainOffice"].lower() == "yes" and b["CU_NUMBER"] not in main:
            main[b["CU_NUMBER"]] = b
    trade = {}
    for t in rd("ncua_x/TradeNames.txt"):
        trade.setdefault(t["CU_NUMBER"], []).append(t["TradeName"])
    rows = []
    for c in foicu:
        k = c["CU_NUMBER"]; m = main.get(k); a = f220.get(k, {}); e = f220a.get(k, {})
        kind = "Federal charter" if c["CU_TYPE"] == "1" else "State charter"
        name = nice(c["CU_NAME"])
        if not re.search(r"credit union|\bFCU\b|\bCU\b", name, re.I):
            name += " Federal Credit Union" if c["CU_TYPE"] == "1" else " Credit Union"
        if m and m["PhysicalAddressStateCode"] in STATES:
            ad, ci, st, zi, ph = addr(m["PhysicalAddressLine1"]), place(m["PhysicalAddressCity"]), m["PhysicalAddressStateCode"], zip5(m["PhysicalAddressPostalCode"]), phone(m["PhoneNumber"])
        else:
            ad, ci, st, zi, ph = addr(c["STREET"]), place(c["CITY"]), c["STATE"], zip5(c["ZIP_CODE"]), ""
        get = lambda d, f: num(next((v for kk, v in d.items() if kk.upper() == f), ""))
        rows.append([name, next((nice(t) for t in trade.get(k, []) if not re.fullmatch(r"(n/?a|none|not applicable|same|no)\.?", t.strip(), re.I)), ""), ad, ci, st, zi, ph, get(a, "ACCT_010"), get(a, "ACCT_083"), get(e, "ACCT_564A"), sites[k] or None, num(c["YEAR_OPENED"]), kind, "Yes" if c["LIMITED_INC"] == "1" else "No", int(k)])
    rows.sort(key=lambda r: (-(r[7] or 0), r[0]))
    check("cu", rows, lambda r: r[14])
    A = lambda rs: sum(r[7] or 0 for r in rs); M = lambda rs: sum(r[8] or 0 for r in rs)
    states = state_rows(rows, lambda r: r[4], lambda rs: [n0(len(rs)), money(A(rs)) if rs else "$0", n0(M(rs)), rs and max(rs, key=lambda r: r[7] or 0)[0] or "None"])
    ts = top_states(rows, lambda r: r[4])
    facts = dict(total=n0(len(rows)), assets=money(A(rows)), members=n0(M(rows)), membersM=f"{M(rows) / 1e6:.1f} million", s=[[a, n0(b)] for a, b in ts], first=[rows[0][0], rows[0][3], money(rows[0][7]), f"{rows[0][8] / 1e6:.1f} million"], second=[rows[1][0], money(rows[1][7])], federal=n0(sum(1 for r in rows if r[12].startswith("Fed"))), state=n0(sum(1 for r in rows if r[12].startswith("Sta"))), under100m=n0(sum(1 for r in rows if (r[7] or 0) < 1e8)), under100mShare=pct(sum(1 for r in rows if (r[7] or 0) < 1e8), len(rows)), over1b=n0(sum(1 for r in rows if (r[7] or 0) >= 1e9)), over1bShare=pct(sum(r[7] or 0 for r in rows if (r[7] or 0) >= 1e9), A(rows)), under5staff=n0(sum(1 for r in rows if r[9] is not None and r[9] < 5)), phone=n0(sum(1 for r in rows if r[6])), lowinc=n0(sum(1 for r in rows if r[13] == "Yes")), staff=n0(sum(r[9] or 0 for r in rows)))
    save("credit_unions", "List of credit unions in the US", ["Credit union", "Trade name", "Address", "City", "State", "ZIP", "Phone", "Total assets in USD", "Members", "Full time employees", "Offices", "Year opened", "Charter", "Low income designation", "NCUA charter number"], rows, [0, 3, 4, 7, 8, 6], states, facts)

# ------------------------------------------------ hospitals (CMS)
if want("hospitals"):
    beds = {}
    for r in rd("costreport.csv"):
        b = num(r["Number of Beds"])
        if b:
            key = iso(r["Fiscal Year End Date"])
            if r["Provider CCN"].zfill(6) not in beds or key > beds[r["Provider CCN"].zfill(6)][0]:
                beds[r["Provider CCN"].zfill(6)] = (key, b)
    TYPE = {"Childrens": "Children's hospital", "Acute Care Hospitals": "Acute care hospital", "Critical Access Hospitals": "Critical access hospital", "Psychiatric": "Psychiatric hospital", "Acute Care - Veterans Administration": "Veterans hospital", "Rural Emergency Hospital": "Rural emergency hospital", "Acute Care - Department of Defense": "Military hospital", "Dedicated Cancer Care": "Cancer hospital", "Long-term": "Long term hospital"}
    OWN = {"Voluntary non-profit - Private": "Nonprofit, private", "Voluntary non-profit - Other": "Nonprofit, other", "Voluntary non-profit - Church": "Nonprofit, church", "Proprietary": "For profit", "Government - Hospital District or Authority": "Government, hospital district", "Government - Local": "Government, local", "Government - State": "Government, state", "Government - Federal": "Government, federal", "Veterans Health Administration": "Veterans Health Administration", "Department of Defense": "Department of Defense", "Physician": "Physician owned", "Tribal": "Tribal"}
    rows = [[nice(h["Facility Name"]), TYPE[h["Hospital Type"]], OWN[h["Hospital Ownership"]], addr(h["Address"]), place(h["City/Town"]), h["State"], zip5(h["ZIP Code"]), place(h["County/Parish"]), phone(h["Telephone Number"]), beds.get(h["Facility ID"], (0, None))[1], h["Emergency Services"], h["Facility ID"]] for h in rd("hospitals.csv")]
    rows.sort(key=lambda r: (-(r[9] or 0), r[0]))
    check("hosp", rows, lambda r: r[11])
    t = lambda rs, k: sum(1 for r in rs if r[1] == k)
    states = state_rows(rows, lambda r: r[5], lambda rs: [n0(len(rs)), n0(t(rs, "Acute care hospital")), n0(t(rs, "Critical access hospital")), n0(t(rs, "Psychiatric hospital")), n0(sum(r[9] or 0 for r in rs))])
    ts = top_states(rows, lambda r: r[5]); O = C(r[2] for r in rows)
    np_ = sum(v for k, v in O.items() if k.startswith("Nonprofit"))
    cah = C(r[5] for r in rows if r[1] == "Critical access hospital").most_common(3)
    wb_ = [r for r in rows if r[9]]
    facts = dict(total=n0(len(rows)), s=[[a, n0(b)] for a, b in ts], acute=n0(t(rows, "Acute care hospital")), cah=n0(t(rows, "Critical access hospital")), psych=n0(t(rows, "Psychiatric hospital")), va=n0(t(rows, "Veterans hospital")), child=n0(t(rows, "Children's hospital")), reh=n0(t(rows, "Rural emergency hospital")), cancer=n0(t(rows, "Cancer hospital")), military=n0(t(rows, "Military hospital")), nonprofit=n0(np_), nonprofitShare=pct(np_, len(rows)), forprofit=n0(O["For profit"]), forprofitShare=pct(O["For profit"], len(rows)), physician=n0(O["Physician owned"]), er=n0(sum(1 for r in rows if r[10] == "Yes")), withBeds=n0(len(wb_)), beds=n0(sum(r[9] for r in wb_)), under50=n0(sum(1 for r in wb_ if r[9] < 50)), under50Share=pct(sum(1 for r in wb_ if r[9] < 50), len(wb_)), over500=n0(sum(1 for r in wb_ if r[9] >= 500)), first=[rows[0][0], rows[0][4], n0(rows[0][9])], second=[rows[1][0], n0(rows[1][9])], cahMore=n0(sum(1 for z in FIFTY if t([r for r in rows if r[5] == z], "Critical access hospital") > t([r for r in rows if r[5] == z], "Acute care hospital"))), cahTop=[[STATES[a], n0(b)] for a, b in cah], phone=n0(sum(1 for r in rows if r[8])))
    save("hospitals", "List of hospitals in the US", ["Hospital", "Type", "Ownership", "Address", "City", "State", "ZIP", "County", "Phone", "Beds", "Emergency services", "CMS number"], rows, [0, 4, 5, 9, 1, 8], states, facts)

# ------------------------------------------------ nursing homes (CMS)
if want("nursing_homes"):
    def own(o):
        a, b = o.split(" - ", 1)
        return {"For profit": "For profit", "Non profit": "Nonprofit", "Government": "Government"}[a] + ", " + b.lower().replace("limited liability company", "LLC")
    # CMS files some chains under the name of a person or a family. Only organizations are published.
    # The names stand in private_chains.txt in the folder with the raw files, one per line and not in this repo.
    PRIVATE = set(open(os.path.join(RAW, "private_chains.txt"), encoding="utf-8").read().splitlines())
    chain = lambda x: "Group under a private name" if x in PRIVATE else x
    rows = [[nice(h["Provider Name"]), addr(h["Provider Address"]), place(h["City/Town"]), h["State"], zip5(h["ZIP Code"]), place(h["County/Parish"]), phone(h["Telephone Number"]), num(h["Number of Certified Beds"]), num(h["Average Number of Residents per Day"]), own(h["Ownership Type"]), chain(nice(h["Chain Name"])), num(h["Number of Facilities in Chain"]), h["CMS Certification Number (CCN)"]] for h in rd("nursing.csv")]
    rows.sort(key=lambda r: (-(r[7] or 0), r[0]))
    check("nh", rows, lambda r: r[12])
    B = lambda rs: sum(r[7] or 0 for r in rs); R = lambda rs: sum(r[8] or 0 for r in rs if r[7])
    BR = lambda rs: sum(r[7] or 0 for r in rs if r[8] is not None)
    states = state_rows(rows, lambda r: r[3], lambda rs: [n0(len(rs)), n0(B(rs)), n0(R(rs)), pct(R(rs), BR(rs)) if BR(rs) else "None", n0(sum(1 for r in rs if r[10]))])
    ts = top_states(rows, lambda r: r[3]); ch = C(r[10] for r in rows if r[10]).most_common(5)
    fp = sum(1 for r in rows if r[9].startswith("For profit"))
    facts = dict(total=n0(len(rows)), beds=n0(B(rows)), residents=n0(R(rows)), full=pct(R(rows), BR(rows)), s=[[a, n0(b)] for a, b in ts], forprofit=n0(fp), forprofitShare=pct(fp, len(rows)), nonprofit=n0(sum(1 for r in rows if r[9].startswith("Nonprofit"))), gov=n0(sum(1 for r in rows if r[9].startswith("Gov"))), chain=n0(sum(1 for r in rows if r[10])), chainShare=pct(sum(1 for r in rows if r[10]), len(rows)), chains=n0(len({r[10] for r in rows if r[10]})), indep=n0(sum(1 for r in rows if not r[10])), topChains=[[a, n0(b)] for a, b in ch], under60=n0(sum(1 for r in rows if (r[7] or 0) < 60)), over200=n0(sum(1 for r in rows if (r[7] or 0) >= 200)), avg=n0(round(B(rows) / len(rows))), first=[rows[0][0], rows[0][2], n0(rows[0][7])], phone=n0(sum(1 for r in rows if r[6])))
    save("nursing_homes", "List of nursing homes in the US", ["Nursing home", "Address", "City", "State", "ZIP", "County", "Phone", "Certified beds", "Average residents per day", "Ownership", "Chain", "Homes in chain", "CMS number"], rows, [0, 2, 3, 7, 10, 6], states, facts)

# ------------------------------------------------ surgery centers (CMS)
if want("surgery_centers"):
    SPEC = [("orthpdc_srgry_sw", "Orthopedics"), ("opthmlgy_srgry_sw", "Eye surgery"), ("endscpy_srgry_sw", "Endoscopy"), ("pain_srgry_sw", "Pain management"), ("ft_srgry_sw", "Podiatry"), ("plstc_srgry_sw", "Plastic surgery"), ("otlrynglgy_srgry_sw", "Ear, nose and throat"), ("ob_gyn_srgry_sw", "Obstetrics and gynecology"), ("dntl_srgry_sw", "Dental")]
    raw = [r for r in rd("pos_iqies.csv") if r["prvdr_type_id"] == "11" and r["fed_crtfctn_stus_name"] == "Certified"]
    rows = []
    for h in raw:
        sp = [n for k, n in SPEC if h[k] == "Yes"]
        rows.append([nice(h["fac_name"]), addr(h["st_adr"]), place(h["city_name"]), h["state_cd"], zip5(h["zip_cd"]), phone(h["phne_num"]), (lambda v: None if v is None or v >= 30 else v)(num(h["oprtg_room_cnt"])), num(h["procedure_room_cnt"]), "; ".join(sp), iso(h["orgnl_prtcptn_dt"]), h["prvdr_num"]])
    odd = sum(1 for h in raw if (num(h["oprtg_room_cnt"]) or 0) >= 30)
    rows.sort(key=lambda r: r[0]); rows.sort(key=lambda r: r[9], reverse=True)
    check("asc", rows, lambda r: r[10])
    states = state_rows(rows, lambda r: r[3], lambda rs: [n0(len(rs)), n0(sum(1 for r in rs if r[9] >= "2025")), n0(sum(1 for r in rs if "Orthopedics" in r[8])), n0(sum(1 for r in rs if "Eye surgery" in r[8])), n0(sum(1 for r in rs if "Endoscopy" in r[8]))])
    ts = top_states(rows, lambda r: r[3]); sc = C(x for r in rows for x in r[8].split("; ") if x)
    ks = [r for r in rows if r[6] is not None]
    facts = dict(total=n0(len(rows)), s=[[a, n0(b)] for a, b in ts], odd=n0(odd), known=n0(len(ks)), one=n0(sum(1 for r in ks if r[6] == 1)), two=n0(sum(1 for r in ks if r[6] == 2)), upto2=pct(sum(1 for r in ks if r[6] in (1, 2)), len(ks)), five=n0(sum(1 for r in ks if r[6] >= 5)), spec=[[a, n0(b), pct(b, len([r for r in rows if r[8]]))] for a, b in sc.most_common()], withSpec=n0(sum(1 for r in rows if r[8])), single=n0(sum(1 for r in rows if r[8] and ";" not in r[8])), y2025=n0(sum(1 for r in rows if r[9] >= "2025")), y2026=n0(sum(1 for r in rows if r[9] >= "2026")), latest=rows[0][9], phone=n0(sum(1 for r in rows if r[5])), cities=[[f"{a[0]}, {STATES[a[1]]}", n0(b)] for a, b in C((r[2], r[3]) for r in rows).most_common(8)])
    save("surgery_centers", "List of ambulatory surgery centers in the US", ["Surgery center", "Address", "City", "State", "ZIP", "Phone", "Operating rooms", "Procedure rooms", "Specialties", "Medicare start date", "CMS number"], rows, [0, 2, 3, 9, 8, 5], states, facts)

# ------------------------------------------------ home health and hospice (CMS)
def own3(o):
    return {"PROPRIETARY": "For profit", "FOR PROFIT": "For profit", "NON-PROFIT": "Nonprofit", "GOVERNMENT OPERATED": "Government", "GOVERNMENT": "Government", "OTHER": "Other"}.get(o, "Not stated")

def newest(slug, title, label, rows, i_own, i_date, i_state, i_phone, show, columns, extra, y1, y0):
    rows.sort(key=lambda r: r[0]); rows.sort(key=lambda r: r[i_date], reverse=True)
    check(slug, rows, lambda r: r[-1])
    own_ = lambda rs, k: sum(1 for r in rs if r[i_own] == k)
    new = lambda rs: sum(1 for r in rs if r[i_date] >= y1)
    states = state_rows(rows, lambda r: r[i_state], lambda rs: [n0(len(rs)), n0(own_(rs, "For profit")), n0(own_(rs, "Nonprofit")), n0(new(rs)), pct(new(rs), len(rs)) if rs else "None"])
    ts = top_states(rows, lambda r: r[i_state]); nts = C(r[i_state] for r in rows if r[i_date] >= y1).most_common(4)
    stated = [r for r in rows if r[i_own] != "Not stated"]
    facts = dict(total=n0(len(rows)), s=[[a, n0(b)] for a, b in ts], topShare=pct(ts[0][1], len(rows)), top3Share=pct(sum(b for _, b in ts[:3]), len(rows)), forprofit=n0(own_(rows, "For profit")), forprofitShare=pct(own_(rows, "For profit"), len(stated)), nonprofit=n0(own_(rows, "Nonprofit")), gov=n0(own_(rows, "Government")), notstated=n0(own_(rows, "Not stated")), other=n0(own_(rows, "Other")), new=n0(new(rows)), newShare=pct(new(rows), len(rows)), newStates=[[STATES[a], n0(b)] for a, b in nts], five=n0(sum(1 for r in rows if r[i_date] >= y0)), fiveShare=pct(sum(1 for r in rows if r[i_date] >= y0), len(rows)), before2000=n0(sum(1 for r in rows if r[i_date] and r[i_date] < "2000")), latest=rows[0][i_date], phone=n0(sum(1 for r in rows if r[i_phone])), cities=[[f"{a[0]}, {STATES[a[1]]}", n0(b)] for a, b in C((r[2], r[i_state]) for r in rows).most_common(8)], **extra(rows))
    save(slug, title, columns, rows, show, states, facts)

if want("home_health_agencies"):
    SV = [("Offers Nursing Care Services", "Nursing"), ("Offers Physical Therapy Services", "Physical therapy"), ("Offers Occupational Therapy Services", "Occupational therapy"), ("Offers Speech Pathology Services", "Speech therapy"), ("Offers Medical Social Services", "Social work"), ("Offers Home Health Aide Services", "Home health aide")]
    rows = [[nice(h["Provider Name"]), addr(h["Address"]), place(h["City/Town"]), h["State"], zip5(h["ZIP Code"]), phone(h["Telephone Number"]), own3(h["Type of Ownership"]), "; ".join(n for k, n in SV if h[k] == "Yes"), iso(h["Certification Date"]), h["CMS Certification Number (CCN)"]] for h in rd("homehealth.csv")]
    newest("home_health_agencies", "List of home health agencies in the US", "agencies", rows, 6, 8, 3, 5, [0, 2, 3, 8, 6, 5], ["Agency", "Address", "City", "State", "ZIP", "Phone", "Ownership", "Services", "Medicare start date", "CMS number"], lambda rs: dict(allsix=n0(sum(1 for r in rs if r[7].count(";") == 5)), allsixShare=pct(sum(1 for r in rs if r[7].count(";") == 5), len(rs))), "2025", "2021")
if want("hospices"):
    rows = [[nice(h["Facility Name"]), addr(" ".join(x for x in (h["Address Line 1"], h["Address Line 2"]) if x not in ("", "-"))), place(h["City/Town"]), h["State"], zip5(h["ZIP Code"]), place(h["County/Parish"]), phone(h["Telephone Number"]), own3(h["Ownership Type"]), iso(h["Certification Date"]), h["CMS Certification Number (CCN)"]] for h in rd("hospice.csv")]
    newest("hospices", "List of hospice companies in the US", "hospices", rows, 7, 8, 3, 6, [0, 2, 3, 8, 7, 6], ["Hospice", "Address", "City", "State", "ZIP", "County", "Phone", "Ownership", "Medicare start date", "CMS number"], lambda rs: {}, "2025", "2021")

# ------------------------------------------------ dialysis centers (CMS)
if want("dialysis_centers"):
    yes = lambda h, k: h[k] == "Yes"
    rows = [[nice(h["Facility Name"]), {"Independent": "Independent", "Other": "Other"}.get(h["Chain Organization"], h["Chain Organization"]), addr(" ".join(x for x in (h["Address Line 1"], h["Address Line 2"]) if x not in ("", "-"))), place(h["City/Town"]), h["State"], zip5(h["ZIP Code"]), place(h["County/Parish"]), phone(h["Telephone Number"]), (lambda v: None if v is None or v > 100 else v)(num(h["# of Dialysis Stations"])), "; ".join(n for k, n in (("Offers in-center hemodialysis", "In center hemodialysis"), ("Offers peritoneal dialysis", "Peritoneal dialysis"), ("Offers home hemodialysis training", "Home hemodialysis training")) if yes(h, k)), "For profit" if h["Profit or Non-Profit"] == "Profit" else "Nonprofit", iso(h["Certification Date"]), h["CMS Certification Number (CCN)"]] for h in rd("dialysis.csv")]
    rows.sort(key=lambda r: (-(r[8] or 0), r[0]))
    check("dial", rows, lambda r: r[12])
    S = lambda rs: sum(r[8] or 0 for r in rs); ch = lambda rs, k: sum(1 for r in rs if r[1] == k)
    states = state_rows(rows, lambda r: r[4], lambda rs: [n0(len(rs)), n0(S(rs)), n0(ch(rs, "DaVita")), n0(ch(rs, "Fresenius Medical Care")), n0(len(rs) - ch(rs, "DaVita") - ch(rs, "Fresenius Medical Care"))])
    ts = top_states(rows, lambda r: r[4]); cc = C(r[1] for r in rows)
    two = cc["DaVita"] + cc["Fresenius Medical Care"]
    facts = dict(total=n0(len(rows)), stations=n0(S(rows)), avg=n0(round(S(rows) / len([r for r in rows if r[8]]))), s=[[a, n0(b)] for a, b in ts], chains=[[a, n0(b), pct(b, len(rows))] for a, b in cc.most_common(8)], davita=n0(cc["DaVita"]), fresenius=n0(cc["Fresenius Medical Care"]), two=n0(two), twoShare=pct(two, len(rows)), rest=n0(len(rows) - two), indep=n0(cc["Independent"]), nonprofit=n0(sum(1 for r in rows if r[10] == "Nonprofit")), nonprofitShare=pct(sum(1 for r in rows if r[10] == "Nonprofit"), len(rows)), pd=n0(sum(1 for r in rows if "Peritoneal" in r[9])), pdShare=pct(sum(1 for r in rows if "Peritoneal" in r[9]), len(rows)), hhd=n0(sum(1 for r in rows if "Home hemo" in r[9])), hhdShare=pct(sum(1 for r in rows if "Home hemo" in r[9]), len(rows)), homeonly=n0(sum(1 for r in rows if not r[8])), first=[rows[0][0], rows[0][3], n0(rows[0][8])], new=n0(sum(1 for r in rows if r[11] >= "2025")), latest=max(r[11] for r in rows), phone=n0(sum(1 for r in rows if r[7])))
    save("dialysis_centers", "List of dialysis centers in the US", ["Dialysis center", "Chain", "Address", "City", "State", "ZIP", "County", "Phone", "Stations", "Services", "Ownership", "Medicare start date", "CMS number"], rows, [0, 3, 4, 8, 1, 7], states, facts)

# ------------------------------------------------ community health centers (HRSA)
if want("community_health_centers"):
    by = collections.defaultdict(list)
    for h in hrsa:
        by[h["BHCMIS Organization Identification Number"]].append(h)
    rows = []
    for k, v in by.items():
        h = C((x["Health Center Name"], x["Health Center Organization Street Address"], x["Health Center Organization City"], x["Health Center Organization State"], x["Health Center Organization ZIP Code"]) for x in v).most_common(1)[0][0]
        if h[3] not in STATES:  # the organization address is empty in the source, so use the first permanent site
            x = sorted(v, key=lambda x: (x["Health Center Location Type Description"] != "Permanent", x["Site Added to Scope this Date"][-4:]))[0]
            h = (h[0], x["Site Address"], x["Site City"], x["Site State Abbreviation"], x["Site Postal Code"])
        w = C(web(x["Site Web Address"]) for x in v if web(x["Site Web Address"])).most_common(1)
        home = [x for x in v if x["Site Address"].lower()[:12] == h[1].lower()[:12] and phone(x["Site Telephone Number"])]
        ph = phone(home[0]["Site Telephone Number"]) if home else (C(phone(x["Site Telephone Number"]) for x in v if phone(x["Site Telephone Number"])).most_common(1) or [("", 0)])[0][0]
        loc = C(x["Health Center Location Type Description"] for x in v)
        school = sum(1 for x in v if "School" in x["Health Center Service Delivery Site Location Setting Description"])
        look = all("Look" in x["Health Center Type"] for x in v)
        rows.append([nice(h[0]), addr(h[1]), place(h[2]), h[3], zip5(h[4]), ph, w[0][0] if w else "", len(v), loc["Permanent"], loc["Mobile"], school, len({x["Site State Abbreviation"] for x in v}), "FQHC look alike" if look else "FQHC", k])
    rows.sort(key=lambda r: (-r[7], r[0]))
    check("chc", rows, lambda r: r[13])
    S = lambda rs: sum(r[7] for r in rs)
    states = state_rows(rows, lambda r: r[3], lambda rs: [n0(len(rs)), n0(S(rs)), n0(sum(r[10] for r in rs)), n0(sum(r[9] for r in rs)), rs and max(rs, key=lambda r: r[7])[0] or "None"])
    ts = top_states(rows, lambda r: r[3]); ss = C()
    for r in rows: ss[r[3]] += r[7]
    facts = dict(total=n0(len(rows)), sites=n0(S(rows)), s=[[a, n0(b)] for a, b in ts], siteStates=[[STATES[a], n0(b)] for a, b in ss.most_common(3)], look=n0(sum(1 for r in rows if "look" in r[12])), fqhc=n0(sum(1 for r in rows if r[12] == "FQHC")), school=n0(sum(r[10] for r in rows)), schoolShare=pct(sum(r[10] for r in rows), S(rows)), mobile=n0(sum(r[9] for r in rows)), avg=n0(round(S(rows) / len(rows))), five=n0(sum(1 for r in rows if r[7] <= 5)), fiveShare=pct(sum(1 for r in rows if r[7] <= 5), len(rows)), over50=n0(sum(1 for r in rows if r[7] >= 50)), first=[rows[0][0], rows[0][2], n0(rows[0][7])], web=n0(sum(1 for r in rows if r[6])), phone=n0(sum(1 for r in rows if r[5])), multi=n0(sum(1 for r in rows if r[11] > 1)))
    save("community_health_centers", "List of community health centers in the US", ["Organization", "Address", "City", "State", "ZIP", "Phone", "Website", "Sites", "Permanent sites", "Mobile sites", "School sites", "States served", "Type", "HRSA organization ID"], rows, [0, 2, 3, 7, 6, 5], states, facts)

# ------------------------------------------------ colleges (NCES IPEDS)
if want("colleges"):
    enr = {r["UNITID"]: num(r["EFYTOTLT"]) for r in rd("effy/EFFY2024.csv") if r["EFFYLEV"] == "1" and r["EFFYALEV"] == "1"}
    CTRL = {"1": "Public", "2": "Private nonprofit", "3": "Private for profit"}
    rows = [[h["INSTNM"], addr(h["ADDR"]), place(h["CITY"]), h["STABBR"], zip5(h["ZIP"]), phone(h["GENTELE"][:10]), web(h["WEBADDR"]), CTRL[h["CONTROL"]], {"1": "Four years or more", "2": "Two years"}.get(h["ICLEVEL"], "Less than two years"), enr.get(h["UNITID"]), "Yes" if h["HBCU"] == "1" else "No", int(h["UNITID"])] for h in hd if h["CYACTIVE"] == "1" and h["DEGGRANT"] == "1" and h["SECTOR"] in "123456" and h["SECTOR"]]
    rows.sort(key=lambda r: (-(r[9] or 0), r[0]))
    check("col", rows, lambda r: r[11])
    S = lambda rs: sum(r[9] or 0 for r in rs); k = lambda rs, x: sum(1 for r in rs if r[7] == x)
    states = state_rows(rows, lambda r: r[3], lambda rs: [n0(len(rs)), n0(k(rs, "Public")), n0(k(rs, "Private nonprofit")), n0(k(rs, "Private for profit")), n0(S(rs)), rs and max(rs, key=lambda r: r[9] or 0)[0] or "None"])
    ts = top_states(rows, lambda r: r[3])
    facts = dict(total=n0(len(rows)), students=n0(S(rows)), studentsM=f"{S(rows) / 1e6:.1f} million", s=[[a, n0(b)] for a, b in ts], public=n0(k(rows, "Public")), nonprofit=n0(k(rows, "Private nonprofit")), forprofit=n0(k(rows, "Private for profit")), publicStudents=pct(S([r for r in rows if r[7] == "Public"]), S(rows)), publicShare=pct(k(rows, "Public"), len(rows)), four=n0(sum(1 for r in rows if r[8].startswith("Four"))), two=n0(sum(1 for r in rows if r[8].startswith("Two"))), twoPublic=n0(sum(1 for r in rows if r[8].startswith("Two") and r[7] == "Public")), under1000=n0(sum(1 for r in rows if (r[9] or 0) < 1000)), under1000Share=pct(sum(1 for r in rows if (r[9] or 0) < 1000), len(rows)), over20k=n0(sum(1 for r in rows if (r[9] or 0) >= 20000)), over20kStudents=pct(S([r for r in rows if (r[9] or 0) >= 20000]), S(rows)), hbcu=n0(sum(1 for r in rows if r[10] == "Yes")), first=[rows[0][0], rows[0][2], n0(rows[0][9])], second=[rows[1][0], n0(rows[1][9])], web=n0(sum(1 for r in rows if r[6])), phone=n0(sum(1 for r in rows if r[5])))
    save("colleges", "List of colleges and universities in the US", ["College", "Address", "City", "State", "ZIP", "Phone", "Website", "Control", "Level", "Students", "Historically Black college", "NCES unit number"], rows, [0, 2, 3, 9, 7, 6], states, facts)
