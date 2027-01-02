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

Build 23, taken on 28 December 2026 and built again on 30 December 2026. Run `python3 scripts/directories/more.py <folder> <slug>` for one list at a time (school districts and private schools together, the three TTB lists together), because the names of one list teach the spelling of the next. Then run `python3 scripts/directories/check.py <slugs>`, which counts again.

| Raw file | Where it comes from | Date of the file | Licence |
| --- | --- | --- | --- |
| ccd/ccd_lea_029_2526_w_0a_050626.csv | https://nces.ed.gov/ccd/Data/zip/ccd_lea_029_2526_w_0a_050626.zip | 2025 to 2026 school year, preliminary, July 2026 | No terms on the page. The NCES record for district office locations on data.gov says public domain |
| pss/pss2324_pu.csv | https://nces.ed.gov/surveys/pss/zip/pss2324_pu_csv.zip | 2023 to 2024 school year, September 2026 | The manual says public domain unless noted |
| ttb/FRL_*.csv | https://www.ttb.gov/public-information/foia/list-of-permittees | 28 December 2026 | CC0 in the data.gov record |
| eia/*_2025.xlsx | https://www.eia.gov/electricity/data/eia861/ | 2025, final, released on 7 October 2026 | Public domain, EIA asks for its name and the date |
| ntd/jm7a-9hsy.csv and .json | https://data.transportation.gov/resource/jm7a-9hsy.csv?$limit=20000 and https://data.transportation.gov/api/views/jm7a-9hsy.json | Report year 2025, updated on 14 October 2026 | US government works in the data.gov record |
| private_names.json | our own list of rows that name a person and that the rules in more.py cannot see, kept in Drive and never in this repo | 30 December 2026 | |
| hud/h.csv | https://catalog.data.gov/dataset/public-housing-authorities, CSV | 6 October 2026 | Access is public. The page has no licence field, a work of a federal agency |
| faa/APT_*.csv | https://www.faa.gov/air_traffic/flight_info/aeronav/aero_data/NASR_Subscription/2026-12-24 | 24 December 2026 | Free of charge without registration in the FAA readme, a work of a federal agency |
| lmop/l.xlsx | https://www.epa.gov/lmop/landfill-technical-data, landfill level data | September 2024 | CC0 in the data.gov record of the LMOP map, a work of a federal agency |

websites.json in this folder corrects web addresses from the registers that have moved, expired or belong to somebody else today. Open the websites again when a list is built again.

Rules: organizations only, never names of people. Values that look like typing errors are left blank and the page says so.
