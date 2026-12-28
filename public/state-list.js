// Search and county filter for the state pages of the free lists. All rows are plain
// HTML, so the page also works without this file.
(() => {
  const bar = document.querySelector("[data-state-list]");
  const body = document.getElementById("st-rows");
  if (!bar || !body) return;
  const q = document.getElementById("st-q"), county = document.getElementById("st-county");
  const status = document.getElementById("st-status"), save = document.getElementById("st-save");
  const first = status.textContent, many = bar.dataset.many;
  const plain = (t) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const heads = [...body.closest("table").querySelectorAll("thead th")].map((el) => el.textContent.trim());
  const at = (name) => heads.indexOf(name);
  const rows = [...body.rows].map((tr) => ({ tr, county: tr.cells[at("County")].textContent, hay: plain([0, at("City"), at("Chain")].filter((i) => i >= 0).map((i) => tr.cells[i].textContent).join(" ")) }));
  let part = false, timer;
  document.getElementById("st-tools").hidden = false;
  function filter() {
    const need = plain(q.value).split(/\s+/).filter(Boolean);
    let hits = 0;
    for (const r of rows) {
      const show = (!county.value || r.county === county.value) && need.every((w) => r.hay.includes(w));
      r.tr.hidden = !show; r.show = show; hits += show;
    }
    const on = need.length > 0 || Boolean(county.value);
    part = on && hits > 0;
    status.textContent = !on ? first : hits ? `${hits.toLocaleString("en-US")} of ${rows.length.toLocaleString("en-US")} ${many} match, ${bar.dataset.order}.` : "No row matches. Try a shorter word or another county.";
    save.firstChild.textContent = part ? `Download ${hits === 1 ? "this row" : `these ${hits.toLocaleString("en-US")} rows`} ` : "Download CSV ";
  }
  q.addEventListener("input", () => { clearTimeout(timer); timer = setTimeout(filter, 150); });
  county.addEventListener("change", filter);
  // The CSV file has the same rows in the same order as the table.
  save.addEventListener("click", async (event) => {
    if (!part) return;
    event.preventDefault();
    try {
      const reply = await fetch(bar.dataset.stateList);
      if (!reply.ok) throw new Error(reply.status);
      const lines = (await reply.text()).trimEnd().split("\r\n");
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([[lines[0], ...lines.slice(1).filter((_, i) => rows[i].show)].join("\r\n") + "\r\n"], { type: "text/csv" }));
      a.download = bar.dataset.stateList.split("/").pop().replace("_clean_rows", "_selection_clean_rows");
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 10000);
    } catch { status.textContent = "The file did not load. Please try again."; }
  });
})();
