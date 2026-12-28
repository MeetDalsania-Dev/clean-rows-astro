// Writes the data for the state pages of the free lists. It needs no packages:
//   node scripts/directories/states.mjs
// It reads the finished CSV files in public/directories/files and writes
//   src/data/directories/states/<list>_<state>.json    numbers and rows of the page
//   public/directories/files/<list>_<state>_clean_rows.csv    the download
// Add a pair to PAGES, run it again, then add the text in src/data/state-lists.ts.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const PAGES = [
  { list: "nursing_homes", code: "TX", state: "texas" },
];
const FILES = "public/directories/files", OUT = "src/data/directories/states";

function parse(text) {
  const out = []; let row = [], cell = "", inside = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inside) {
      if (ch === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else inside = false; } else cell += ch;
    } else if (ch === '"') inside = true;
    else if (ch === ",") { row.push(cell); cell = ""; }
    else if (ch === "\n") { row.push(cell.replace(/\r$/, "")); out.push(row); row = []; cell = ""; }
    else cell += ch;
  }
  if (cell || row.length) { row.push(cell); out.push(row); }
  return out;
}
const fmt = (v) => Math.round(v).toLocaleString("en-US");
const pct = (a, b) => (b ? `${Math.round((100 * a) / b)} percent` : "");
const sum = (rows, key) => rows.reduce((t, r) => t + (Number(r[key]) || 0), 0);
const group = (rows, key) => {
  const m = new Map();
  for (const r of rows) if (r[key]) m.set(r[key], [...(m.get(r[key]) || []), r]);
  return [...m].sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]));
};

const BEDS = "Certified beds", RES = "Average residents per day";
// Homes without a resident count stay out of the share, the same rule as on the national page.
const inUse = (rows) => { const f = rows.filter((r) => r[RES] !== "" && Number(r[BEDS])); return pct(sum(f, RES), sum(f, BEDS)); };
const make = {
  nursing_homes(here, all, code) {
    const owner = (rows, start) => rows.filter((r) => r.Ownership.startsWith(start)).length;
    const district = (rows) => rows.filter((r) => r.Ownership === "Government, hospital district");
    const chain = (rows) => rows.filter((r) => r.Chain).length;
    const line = (label, f) => [label, f(here), f(all)];
    const states = group(all, "State").filter(([, r]) => r.length >= 50).map(([c, r]) => { const f = r.filter((x) => x[RES] !== "" && Number(x[BEDS])); return [c, sum(f, RES) / sum(f, BEDS)]; }).sort((a, b) => a[1] - b[1]);
    const chains = group(here, "Chain"), counties = group(here, "County");
    return {
      columns: ["Nursing home", "City", "County", "Beds", "Residents per day", "Chain", "Phone"],
      rows: here.map((r) => [r["Nursing home"], r.City, r.County, fmt(r[BEDS]), r[RES] === "" ? "" : fmt(r[RES]), r.Chain, r.Phone]),
      counties: counties.slice(0, 20).map(([name, r]) => [name, fmt(r.length), fmt(sum(r, BEDS)), fmt(sum(r, RES)), inUse(r), fmt(chain(r))]),
      chains: chains.slice(0, 15).map(([name, r]) => [name, fmt(r.length), fmt(all.filter((x) => x.Chain === name).length), fmt(sum(r, BEDS)), inUse(r)]),
      compare: [
        line("Nursing homes", (r) => fmt(r.length)),
        line("Certified beds", (r) => fmt(sum(r, BEDS))),
        line("Beds per home", (r) => fmt(sum(r, BEDS) / r.length)),
        line("Beds in use", inUse),
        line("Homes in a chain", (r) => pct(chain(r), r.length)),
        line("Run for profit", (r) => pct(owner(r, "For profit"), r.length)),
        line("Nonprofit", (r) => pct(owner(r, "Nonprofit"), r.length)),
        line("Government", (r) => pct(owner(r, "Government"), r.length)),
        line("Owned by a hospital district", (r) => fmt(district(r).length)),
      ],
      facts: {
        total: fmt(here.length), beds: fmt(sum(here, BEDS)), residents: fmt(sum(here, RES)), use: inUse(here), useUS: inUse(all), noCount: fmt(here.filter((r) => r[RES] === "").length),
        rankUse: states.findIndex(([c]) => c === code) + 1, lowest: states[0][0], statesCounted: states.length,
        counties: fmt(counties.length), cities: fmt(group(here, "City").length), topCounties: counties.slice(0, 5).map(([n, r]) => [n, fmt(r.length)]), topCities: group(here, "City").slice(0, 5).map(([n, r]) => [n, fmt(r.length)]),
        oneHome: fmt(counties.filter(([, r]) => r.length === 1).length),
        chain: fmt(chain(here)), chainShare: pct(chain(here), here.length), indep: fmt(here.length - chain(here)), chains: fmt(chains.length), topChains: chains.slice(0, 5).map(([n, r]) => [n, fmt(r.length)]),
        topFive: fmt(chains.slice(0, 5).reduce((t, [, r]) => t + r.length, 0)), topFiveShare: pct(chains.slice(0, 5).reduce((t, [, r]) => t + r.length, 0), here.length),
        district: fmt(district(here).length), districtShare: pct(district(here).length, here.length), districtElse: fmt(district(all).length - district(here).length), districtChain: fmt(chain(district(here))),
        largest: [here[0]["Nursing home"], here[0].City, fmt(here[0][BEDS])],
      },
    };
  },
};

const quote = (v) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);
mkdirSync(OUT, { recursive: true });
for (const { list, code, state } of PAGES) {
  const [head, ...body] = parse(readFileSync(`${FILES}/list_of_${list}_clean_rows.csv`, "utf8").replace(/^\ufeff/, ""));
  const tidy = (name, v) => (name === "County" || name === "City" ? v.replace(/\bMc (?=[A-Z])/, "Mc") : v);
  const all = body.filter((r) => r.length === head.length).map((r) => Object.fromEntries(head.map((h, i) => [h, tidy(h, r[i])])));
  const here = all.filter((r) => r.State === code);
  if (!here.length) throw new Error(`No rows for ${list} ${code}`);
  const csv = "\ufeff" + [head, ...here.map((r) => head.map((h) => r[h]))].map((r) => r.map(quote).join(",")).join("\r\n") + "\r\n";
  writeFileSync(`${FILES}/list_of_${list}_${state}_clean_rows.csv`, csv);
  writeFileSync(`${OUT}/${list}_${state}.json`, JSON.stringify({ total: here.length, bytes: Buffer.byteLength(csv), fileColumns: head, ...make[list](here, all, code) }));
  console.log(`${list} ${state}: ${here.length} rows`);
}
