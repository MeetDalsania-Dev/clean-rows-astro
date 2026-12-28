# Sources of the free directories

Download the raw files into one folder, then run `python3 scripts/directories/build.py <folder>`.
Then run `python3 scripts/directories/extra.py`, which writes the extra tables from the finished CSV files.
Last run `node scripts/directories/states.mjs`, which writes the state pages.
It needs `pip install xlsxwriter wordfreq`. Add names after the folder to build only some, for example `banks`.
Afterwards change CHECKED, CHECKED_ISO and the source dates in `src/data/directories.ts` and read the ten pages once.

| Raw file | Where it comes from | Used on 27 December 2026 |
| --- | --- | --- |
| fdic.json | https://api.fdic.gov/banks/institutions, filter ACTIVE:1, limit 10000, fields NAME, ADDRESS, CITY, STALP, STNAME, ZIP, ASSET, WEBADDR, ESTYMD, CERT, BKCLASS, OFFDOM, REPDTE, DATEUPDT, NAMEHCR | index of 25 December 2026 |
| ncua_x/ | https://ncua.gov/analysis/credit-union-corporate-call-report-data/quarterly-data, zip unpacked | September 2026 |
| hospitals.csv | CMS dataset xubh-q36u | released 12 November 2026 |
| costreport.csv | CMS Hospital Provider Cost Report | fiscal year 2024 |
| nursing.csv | CMS dataset 4pq5-n9py | released 2 December 2026 |
| private_chains.txt | our own list of chain names that are people or families, one per line, kept in Drive | 28 December 2026 |
| pos_iqies.csv | CMS Provider of Services File, Internet Quality Improvement and Evaluation System | Q3 2026, processed 1 October 2026 |
| homehealth.csv | CMS dataset 6jpm-sxkc | released 21 October 2026 |
| hospice.csv | CMS dataset yc9t-dgbk | released 20 November 2026 |
| dialysis.csv | CMS dataset 23ew-n7w9 | released 28 October 2026 |
| hrsa.csv | https://data.hrsa.gov/DataDownload/DD_Files/Health_Center_Service_Delivery_and_LookAlike_Sites.csv | taken 27 December 2026 |
| ipeds_x/HD2024.csv, effy/EFFY2024.csv | https://nces.ed.gov/ipeds/datacenter/data/HD2024.zip and EFFY2024.zip | 2024 to 2025 |

Rules: organizations only, never names of people. Values that look like typing errors are left blank and the page says so.
