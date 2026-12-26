// Search, state filter and part downloads for the free directories. The page works
// without this file: the first 25 rows and both full downloads are plain HTML.
(() => {
  const bar = document.querySelector("[data-directory]");
  const body = document.getElementById("dir-rows");
  if (!bar || !body) return;
  const q = document.getElementById("dir-q");
  const state = document.getElementById("dir-state");
  const status = document.getElementById("dir-status");
  const more = document.getElementById("dir-more");
  const excel = bar.querySelector('[data-dir-file="xlsx"]');
  const save = bar.querySelector('[data-dir-file="csv"]');
  const show = bar.dataset.show.split(",").map(Number);
  const many = bar.dataset.many;
  const STEP = 25;
  const first = status.textContent;
  const plain = /year|zip|number$|certificate|id$/i;
  let rows = null, head = [], hits = [], shown = STEP, loading = null, part = false, timer;
  document.querySelectorAll("[data-dir-tools]").forEach((el) => { el.hidden = false; });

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
  const load = () => loading ||= fetch(bar.dataset.directory).then((r) => {
    if (!r.ok) throw new Error(r.status);
    return r.text();
  }).then((t) => { const all = parse(t.replace(/^\ufeff/, "")); head = all.shift(); rows = all; hits = rows; })
    .catch((e) => { loading = null; throw e; });

  const n = (v) => Number(v).toLocaleString("en-US");
  function cellFor(row, i) {
    const value = (row[i] || "").replace(/^'(?=[=+\-@])/, "");
    const el = document.createElement(i === show[0] ? "th" : "td");
    if (i === show[0]) el.scope = "row";
    if (head[i] === "Website" && value) {
      const a = document.createElement("a");
      a.className = "ed-inline"; a.href = "https://" + value; a.rel = "nofollow noopener"; a.target = "_blank";
      a.textContent = value.replace(/^www\./, "").split("/")[0];
      el.append(a);
    } else el.textContent = /^\d+$/.test(value) && !plain.test(head[i]) ? n(value) : value;
    return el;
  }
  function draw() {
    const list = hits.slice(0, shown);
    body.replaceChildren(...list.map((row) => { const tr = document.createElement("tr"); tr.append(...show.map((i) => cellFor(row, i))); return tr; }));
    const filtered = q.value.trim() || state.value;
    status.textContent = !filtered && shown <= STEP ? first
      : hits.length ? `${n(list.length)} of ${n(hits.length)} ${many}${filtered ? " that match" : ""}, ${bar.dataset.order}.`
      : "No row matches. Try a shorter word or another state.";
    more.hidden = list.length >= hits.length;
    // With a filter the CSV button saves only the rows that match. Excel stays the full file.
    part = Boolean(filtered && hits.length);
    save.firstChild.textContent = part ? `Download ${hits.length === 1 ? "this row" : `these ${n(hits.length)} rows`} ` : "Download CSV ";
    excel.firstChild.textContent = part ? "All rows in Excel " : "Download Excel ";
    [[save, part], [excel, !part]].forEach(([el, main]) => { el.classList.toggle("ed-primary", main); el.classList.toggle("ed-download", !main); });
  }
  const words = (t) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  function filter() {
    const need = words(q.value).split(/\s+/).filter(Boolean);
    const cs = head.indexOf("State");
    const text = ["City", "Chain", "Trade name", "Holding company"].map((c) => head.indexOf(c)).filter((i) => i >= 0).concat(0);
    hits = rows.filter((row) => (!state.value || row[cs] === state.value) && (!need.length || (() => { const hay = words(text.map((i) => row[i]).join(" ")); return need.every((w) => hay.includes(w)); })()));
    shown = STEP;
    draw();
  }
  async function run(what) {
    if (!rows) status.textContent = "Loading the full list.";
    try { await load(); what(); } catch { status.textContent = "The full list did not load. Please try again or use the download buttons."; }
  }
  q.addEventListener("input", () => { clearTimeout(timer); timer = setTimeout(() => run(filter), 200); });
  state.addEventListener("change", () => run(filter));
  more.addEventListener("click", () => run(() => { shown += STEP; draw(); }));
  save.addEventListener("click", (event) => {
    if (!part) return;
    event.preventDefault();
    const line = (r) => r.map((v) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v)).join(",");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(["\ufeff" + [head, ...hits].map(line).join("\r\n") + "\r\n"], { type: "text/csv" }));
    a.download = `${bar.dataset.file}${state.value ? `_${state.value.toLowerCase()}` : "_selection"}_clean_rows.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  });
})();
