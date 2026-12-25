/* Lead list checker: reads a CSV file or pasted rows and counts what is wrong in them.
   Everything runs in this browser tab. No request, no cookie, no storage and no form. */
(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const root = $('checker'), fileBox = $('lc-file'), text = $('lc-text');
  if (!root || !fileBox || !text) return;
  const MAX_MB = 50, MANY = 5;
  const words = (s) => new Set(s.trim().split(/\s+/));

  const SHARED = words('info information infos sales sale support contact contacts contactus hello hi hey admin administrator administration office help helpdesk service services customerservice customercare customersupport team marketing hr humanresources jobs job careers career recruiting recruitment billing invoice invoices accounts accounting accountspayable ap ar finance payroll enquiries enquiry inquiries inquiry mail email post noreply donotreply press media pr news newsletter webmaster postmaster hostmaster abuse security privacy legal compliance reception frontdesk orders order shop store booking bookings reservations events partners partner partnerships procurement purchasing it tech general main feedback website web staff kontakt contacto contato ventas vendas commercial comercial');
  const FREE = words('gmail.com googlemail.com icloud.com me.com mac.com proton.me pm.me tutanota.com tutanota.de tutamail.com fastmail.com hey.com mail.com email.com usa.com inbox.com zohomail.com zohomail.in mail.ru bk.ru list.ru inbox.ru web.de t-online.de freenet.de arcor.de orange.fr wanadoo.fr free.fr laposte.net sfr.fr libero.it virgilio.it tiscali.it alice.it btinternet.com talktalk.net sky.com virginmedia.com ntlworld.com comcast.net verizon.net att.net sbcglobal.net bellsouth.net cox.net charter.net earthlink.net optonline.net frontier.com juno.com netzero.net roadrunner.com rediffmail.com qq.com 163.com 126.com sina.com naver.com daum.net hanmail.net bigpond.com optusnet.com.au shaw.ca rogers.com sympatico.ca uol.com.br bol.com.br terra.com.br seznam.cz wp.pl o2.pl interia.pl');
  const FREE_ANY = /^(yahoo|ymail|hotmail|outlook|live|windowslive|msn|aol|gmx|yandex|rocketmail|protonmail)\.[a-z.]+$/;
  const TYPO = /^(gmial|gmal|gamil|gmai|gnail|gmaill|hotmial|hotmal|hotmil|yaho|yahooo|outlok|outloo|iclod)\.[a-z.]+$|\.(con|cmo|comm|ocm|vom|xom|coom)$/;
  const SECOND = words('co com org net gov edu ac or ne go gob gouv ltd plc me nhs sch id web nic mil');
  const HOSTS = /(^|\.)(linkedin|facebook|instagram|twitter|x|youtube|tiktok|wixsite|linktr|google|yelp|crunchbase)\.[a-z.]+$/;
  const LEGAL = /\b(incorporated|inc|llc|llp|lp|ltd|limited|gmbh|mbh|corporation|corp|company|co|plc|pvt|private|pty|pte|bv|nv|ag|kg|sa|sas|sarl|srl|spa|oy|ab|as|aps|holdings?)\b/g;
  const NOTHING = /^(|n\/a|#n\/a|null|undefined|-+|–|—)$/i;
  const EMOJI = /[\p{Extended_Pictographic}\p{Regional_Indicator}\u2190-\u2bff\u{1f000}-\u{1faff}\ufe0f\u200d]/gu;
  const PREFIX = /^(?:(?:dr|mr|mrs|ms|mx|prof|professor|miss|sir|herr|frau|mme|mlle)\.?\s+(?=\S)|(?:rev|hon|capt|col|sgt|ing|dipl)\.\s*(?=\S))/i;
  const CRED = 'ph\\.?\\s?d|m\\.?b\\.?a|c\\.?p\\.?a|m\\.?d|d\\.?d\\.?s|d\\.?m\\.?d|r\\.?n|j\\.?d|esq|pmp|cfa|cma|cissp|cism|shrm-?s?cp|phr|sphr|p\\.?e|pharm\\.?d|dvm|lcsw|aia|mph|msc|m\\.sc|bsc|b\\.sc|msn|acca|cfp|csm';
  const AFTER_COMMA = new RegExp(`\\s*,\\s*(?:${CRED})\\.?$`, 'i');
  const AFTER_SPACE = /\s+(?:PhD|Ph\.D|MBA|CPA|M\.D|MD|DDS|DMD|RN|JD|J\.D|Esq|PMP|CFA|CMA|CISSP|CISM|SHRM-S?CP|PHR|SPHR|PharmD|DVM|LCSW|AIA|MPH|MSc|BSc|MSN|ACCA|CFP|CSM)\.?$/;
  const PRONOUN = /\s*[([](?:she|he|they|her|him|them)\b[^)\]]*[)\]]/i;
  const ROMAN = /^(?:II|III|IV|VI|VII|VIII|IX|XI|XII|XIII)$/;
  const PARTICLE = words('van von der den de da di do dos das du la le el al bin ibn ten ter y e');
  const EXAMPLE = 'First name,Last name,Job title,Company,Website,Email,Phone\n' +
    'Anna,Keller,Head of Sales,Northwind Supply,northwind.example,anna.keller@northwind.example,+1 555 0100\n' +
    'Anna,Keller,Head of Sales,Northwind Supply Inc.,northwind.example,a.keller@northwind.example,\n' +
    'MARCO,ROSSI,Owner,Rossi Tools,rossitools.example,marco@rossitools.example,+1 555 0101\n' +
    'Dr. Lena,Berg,CEO,Berg Dental,bergdental.example,lena@bergdental.example,\n' +
    'Sam,Ortiz 🚀,Founder,Ortiz Media,ortizmedia.example,sam.ortiz@gmail.com,+1 555 0102\n' +
    'Priya,Shah,Buyer,Lakeside Foods,lakesidefoods.example,info@lakesidefoods.example,+1 555 0103\n' +
    'Tom,Reed,Plant Manager,Reed Metals,reedmetals.example,tom.reed@oldparent.example,\n' +
    'Tom,Reed,Plant Manager,Reed Metals,reedmetals.example,TOM.REED@oldparent.example,+1 555 0104\n' +
    'Julia,Novak,COO,Novak Print,novakprint.example,julia.novak@novakprint,+1 555 0105\n' +
    'Omar,Haddad,Controller,Haddad Freight,haddadfreight.example,,+1 555 0106\n' +
    'Grace,Lin,HR Manager,Lin Robotics,linrobotics.example,grace.lin@linrobotics.example,+1 555 0107\n';

  let list = null, result = null;

  /* ---------- Reading ---------- */
  function decode(buffer) {
    const b = new Uint8Array(buffer);
    if (!b.length) throw new Error('This file is empty. Pick a file with at least one row.');
    if ((b[0] === 0x50 && b[1] === 0x4b) || (b[0] === 0xd0 && b[1] === 0xcf)) throw new Error('This is an Excel file. Open it, choose Save as and pick CSV UTF-8. Then drop the new file here. You can also copy the rows in Excel and paste them below.');
    if (b[0] === 0x25 && b[1] === 0x50 && b[2] === 0x44) throw new Error('This is a PDF. The checker reads CSV files and pasted rows.');
    if (b[0] === 0xff && b[1] === 0xfe) return new TextDecoder('utf-16le').decode(b);
    if (b[0] === 0xfe && b[1] === 0xff) return new TextDecoder('utf-16be').decode(b);
    if (b.subarray(0, 4000).includes(0)) throw new Error('This is not a text file. The checker reads CSV files and pasted rows.');
    try { return new TextDecoder('utf-8', { fatal: true }).decode(b); }
    catch { return new TextDecoder('windows-1252').decode(b); }
  }

  // Splits text into rows and cells. Quoted cells can hold separators, line breaks and doubled quotes.
  function split(s, d, limit, plain) {
    const rows = []; let row = [], cell = '', i = 0; const n = s.length;
    while (i < n) {
      if (!plain && s[i] === '"') {
        i++;
        for (;;) {
          const q = s.indexOf('"', i);
          if (q < 0) return limit ? rows : null;
          cell += s.slice(i, q); i = q + 1;
          if (s[i] === '"') { cell += '"'; i++; } else break;
        }
      }
      let j = i;
      while (j < n && s[j] !== d && s[j] !== '\n' && s[j] !== '\r') j++;
      cell += s.slice(i, j); row.push(cell); cell = ''; i = j;
      if (i >= n) break;
      if (s[i] === d) { i++; if (i >= n) row.push(''); continue; }
      if (s[i] === '\r' && s[i + 1] === '\n') i++;
      i++; rows.push(row); row = [];
      if (limit && rows.length >= limit) return rows;
    }
    if (row.length) rows.push(row);
    return rows;
  }
  function separator(s) {
    let best = ',', top = 0;
    for (const d of [',', ';', '\t', '|']) {
      const r = split(s, d, 60).filter((x) => x.some((c) => c.trim()));
      const count = new Map(); r.forEach((x) => count.set(x.length, (count.get(x.length) || 0) + 1));
      let size = 1, hits = 0; count.forEach((v, k) => { if (k > 1 && (v > hits || (v === hits && k > size))) { hits = v; size = k; } });
      const score = r.length ? (hits / r.length) * (1 + Math.min(size, 30) / 100) : 0;
      if (score > top + 1e-9) { top = score; best = d; }
    }
    return best;
  }
  function read(raw, name) {
    let s = raw.replace(/^\ufeff/, ''), d = '';
    const hint = s.match(/^"?sep=(.)"?\r?\n/i);
    if (hint) { d = hint[1]; s = s.slice(hint[0].length); }
    if (!s.trim()) throw new Error('There are no rows to check. Pick a file or paste rows with at least one contact.');
    d = d || separator(s);
    const all = split(s, d) || split(s, d, 0, true);
    const shift = hint ? 2 : 1, rows = [];
    all.forEach((cells, i) => { if (cells.some((c) => c.trim())) rows.push({ no: i + shift, cells }); });
    if (!rows.length) throw new Error('There are no rows to check. Every line is blank.');
    return { name, d, all: rows, first: names(rows), blank: all.length - rows.length };
  }

  /* ---------- Columns ---------- */
  const looksMail = (c) => /\S+@\S+/.test(c);
  const looksHost = (c) => /^(https?:\/\/)?([\p{L}\d-]+\.)+[a-z]{2,}(\/\S*)?$/iu.test(c.trim());
  const HEAD = /mail|name|company|organi[sz]ation|website|domain|phone|mobile|title|position|linkedin|city|country|state|industry|firma|vorname|entreprise|empresa|t[eé]l[eé]fon/i;
  // True when the first row holds column names.
  function names(rows) {
    const top = rows[0].cells;
    if (top.some(looksMail)) return false;
    if (top.some((c) => HEAD.test(c) && c.length < 40)) return true;
    return rows.length > 1 && top.some((c, i) => c.trim() && rows.slice(1, 30).filter((r) => looksMail(r.cells[i] || '')).length > 0);
  }
  function columns() {
    const body = list.first ? list.all.slice(1) : list.all;
    if (!body.length) throw new Error('This list has column names and no rows under them.');
    const wide = body.reduce((m, r) => Math.max(m, r.cells.length), list.first ? list.all[0].cells.length : 0);
    list.body = body; list.wide = wide;
    list.heads = Array.from({ length: wide }, (_, i) => (list.first && (list.all[0].cells[i] || '').trim()) || `Column ${i + 1}`);
    const some = body.slice(0, 500);
    const share = (i, test) => { const f = some.map((r) => (r.cells[i] || '').trim()).filter(Boolean); return f.length ? f.filter(test).length / f.length : 0; };
    const h = list.first ? list.heads.map((x) => x.toLowerCase().replace(/[_\-./]+/g, ' ').replace(/\s+/g, ' ').trim()) : list.heads.map(() => '');
    const find = (test, taken = []) => h.findIndex((x, i) => !taken.includes(i) && test(x, i));
    const best = (score) => { let at = -1, top = 0; h.forEach((x, i) => { const v = score(x, i); if (v > top) { top = v; at = i; } }); return at; };
    const email = best((x, i) => { const s = share(i, looksMail); const named = /e ?mail|courriel|correo/.test(x) && !/status|type|valid|verif|source|date|score|result|confidence/.test(x); return s > 0.3 ? s + (named ? 1 : 0) + (/work|business|corporate/.test(x) ? 0.5 : 0) - (/personal|private/.test(x) ? 1 : 0) : named ? 0.2 : 0; });
    const site = best((x, i) => { if (i === email) return 0; const s = share(i, (c) => looksHost(c) && !HOSTS.test(host(c))); const named = /website|domain|\burl\b|web ?site|homepage/.test(x) && !/linkedin|facebook|twitter|instagram|logo|person|profile/.test(x); return s > 0.5 ? s + (named ? 1 : 0) : 0; });
    const used = [email, site];
    const first = find((x) => /^(contact |person |lead )?(first|given|fore) ?name$|^first$|^vorname$|^pr[eé]nom$|^nombre$/.test(x), used);
    const last = find((x) => /^(contact |person |lead )?(last|sur|family) ?name$|^last$|^nachname$|^nom( de famille)?$|^apellidos?$/.test(x), used);
    const full = first >= 0 && last >= 0 ? -1 : find((x) => /^(full|contact|person|lead|prospect|decision maker)? ?name$|^contact$|^contact person$/.test(x), [...used, first, last]);
    const company = find((x) => /company|organi[sz]ation|employer|account|business name|firma|unternehmen|entreprise|empresa|soci[eé]t[eé]/.test(x) && !/size|domain|website|url|phone|address|city|linkedin|industry|employee|\bid\b|country|state|street|zip|revenue|type|description|email|founded|owner|manager/.test(x), [...used, first, last, full]);
    list.map = { email, first, last, full, company, site };
  }

  /* ---------- Small helpers ---------- */
  const num = (n) => n.toLocaleString('en-US');
  const pct = (n, all) => { const p = all ? (n / all) * 100 : 0; return n && p < 0.1 ? 'under 0.1 percent' : `${(p >= 10 || p === 0 ? Math.round(p) : p.toFixed(1).replace(/\.0$/, ''))} percent`; };
  const fold = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/ß/g, 'ss').replace(/ø/g, 'o').replace(/ł/g, 'l');
  const letters = (s) => fold(s).replace(/[^\p{L}\d]/gu, '');
  function host(c) {
    let s = c.trim().toLowerCase().replace(/^[a-z]+:\/\//, '').replace(/^.*@/, '').split(/[/?#:\s]/)[0].replace(/^www\d?\./, '').replace(/\.$/, '');
    return /^([\p{L}\d-]+\.)+[\p{L}\d-]{2,}$/u.test(s) ? s : '';
  }
  // example.co.uk stays whole, mail.example.com becomes example.com.
  function base(h) {
    const p = h.split('.'); if (p.length < 3) return h;
    return p.slice(SECOND.has(p[p.length - 2]) && p[p.length - 1].length === 2 ? -3 : -2).join('.');
  }
  const label = (h) => base(h).split('.')[0];
  function address(cell) {
    let s = cell.trim(); if (NOTHING.test(s)) return { mail: '', many: false };
    const inside = s.match(/<([^<>]*@[^<>]*)>/); if (inside) s = inside[1];
    const parts = s.split(/[;,\s|]+/).filter((x) => x.includes('@'));
    return { mail: (parts.length > 1 ? parts[0] : s).replace(/^mailto:/i, '').trim().toLowerCase(), many: parts.length > 1 };
  }
  function written(mail) {
    const m = mail.match(/^([a-z0-9!#$%&'*+/=?^_`{|}~.-]+)@((?:[\p{L}\d](?:[\p{L}\d-]*[\p{L}\d])?\.)+[\p{L}][\p{L}\d-]*[\p{L}\d])$/u);
    if (!m || m[1].length > 64 || /^\.|\.$|\.\./.test(m[1])) return false;
    return !TYPO.test(m[2]);
  }
  function shared(local) {
    const l = local.split('+')[0], m = l.match(/^(.+?)(?:[._-][a-z]{2}|[._-]?\d{1,3})$/);
    return SHARED.has(l.replace(/[._-]/g, '')) || !!(m && SHARED.has(m[1].replace(/[._-]/g, '')));
  }
  const upperWord = (w) => { const l = w.replace(/[^\p{L}]/gu, ''); return l.length > 2 && l === l.toUpperCase() && l !== l.toLowerCase() && !ROMAN.test(l); };
  function strip(s) {
    let t = s.replace(EMOJI, ' ').replace(PRONOUN, ' ').replace(/\s+/g, ' ').trim(), before;
    do { before = t; t = t.replace(PREFIX, '').replace(AFTER_COMMA, '').replace(AFTER_SPACE, '').trim(); } while (t !== before);
    return t.replace(/^[\s,|/–-]+|[\s,|/–-]+$/g, '');
  }
  function why(s) {
    const t = s.trim(), out = []; if (!t || NOTHING.test(t)) return out;
    if (t.search(EMOJI) >= 0) out.push('emoji or symbol');
    const bare = t.replace(EMOJI, ' ').replace(/\s+/g, ' ').trim(), clean = strip(t);
    if (clean !== bare.replace(/^[\s,|/–-]+|[\s,|/–-]+$/g, '') || /^(dr|mr|mrs|ms|prof)\.?$/i.test(bare)) out.push('title');
    if (clean.split(/[\s-]+/).some(upperWord)) out.push('capitals');
    else { const l = clean.replace(/[^\p{L}]/gu, ''); if (l.length > 1 && l === l.toLowerCase() && l !== l.toUpperCase() && !clean.split(/\s+/).every((w) => PARTICLE.has(w))) out.push('small letters'); }
    return out;
  }
  const caseWord = (w) => w.toLowerCase().replace(/(^|['’-])(\p{L})/gu, (m, a, b) => a + b.toUpperCase()).replace(/^Mc(\p{L})/u, (m, a) => 'Mc' + a.toUpperCase());
  function tidy(s) {
    const t = strip(s); if (!t) return s.trim();
    const low = why(s).includes('small letters');
    return t.split(' ').map((w, i) => (i && PARTICLE.has(w.toLowerCase()) ? w.toLowerCase() : low || w.split('-').some(upperWord) ? caseWord(w) : w)).join(' ');
  }

  /* ---------- The check ---------- */
  function check() {
    const m = list.map, body = list.body, all = body.length;
    const at = (r, i) => (i >= 0 ? (r.cells[i] || '').trim() : '');
    const groups = { address: [], person: [], bad: [], shared: [], free: [], name: [], domain: [], many: [] };
    const seenMail = new Map(), seenPerson = new Map(), firms = new Map(), empty = new Array(list.wide).fill(0);
    let noMail = 0, clean = 0, uneven = 0;
    const width = list.first ? list.all[0].cells.length : body[0].cells.length;
    body.forEach((r) => {
      r.flags = []; r.drop = {};
      if (r.cells.length > width) uneven++;
      for (let i = 0; i < list.wide; i++) if (NOTHING.test((r.cells[i] || '').trim())) empty[i]++;
      const a = address(at(r, m.email)), mail = a.mail, cut = mail.lastIndexOf('@');
      const dom = cut > 0 ? mail.slice(cut + 1) : '', free = FREE.has(dom) || FREE_ANY.test(dom);
      const site = host(at(r, m.site)), siteOk = site && !HOSTS.test(site);
      const flag = (key, note) => { groups[key].push(r); r.flags.push(note); r.drop[key] = true; };
      let ok = false;
      if (m.email >= 0) {
        if (!mail) { noMail++; r.drop.none = true; }
        else if (seenMail.has(mail)) { r.twin = seenMail.get(mail); flag('address', `same address as row ${r.twin.no}`); }
        else seenMail.set(mail, r);
        ok = !!mail && written(mail);
        if (mail && (!ok || a.many)) { flag('bad', a.many ? 'more than one address in the cell' : 'address has a writing error'); r.bad = a.many ? 'more than one address' : ''; }
        if (ok && shared(mail.slice(0, cut))) flag('shared', 'shared inbox');
        if (ok && free) flag('free', 'free mail address');
      }
      const first = at(r, m.first), last = at(r, m.last), full = at(r, m.full);
      const reasons = [...new Set([first, last, full].flatMap(why))];
      if (reasons.length) { r.reasons = reasons; flag('name', `name has ${reasons.join(' and ')}`); }
      const firm = at(r, m.company), firmName = NOTHING.test(firm) ? '' : firm;
      const spaced = fold(firmName).replace(/[.'’]/g, '').replace(/[^\p{L}\d]+/gu, ' ').trim();
      const firmKey = spaced ? spaced.replace(LEGAL, '').replace(/\s+/g, '') || spaced : siteOk ? base(site) : ok && !free ? base(dom) : '';
      const person = full ? strip(full) : `${strip(first)} ${strip(last)}`.trim();
      if (firmKey && person.includes(' ') && (full || (first && last))) {
        const key = `${letters(person)}|${firmKey}`;
        if (!seenPerson.has(key)) seenPerson.set(key, r);
        else if (!r.drop.address) { r.same = seenPerson.get(key); flag('person', `same person as row ${r.same.no}`); }
      }
      if (ok && !free && siteOk && base(dom) !== base(site) && label(dom) !== label(site)) { r.pair = [dom, site]; flag('domain', `address is at ${dom} and the website is ${site}`); }
      if (r.flags.length === 0 && mail) clean++;
      if (firmKey) { const f = firms.get(firmKey) || { name: firmName || firmKey, rows: [] }; f.rows.push(r); firms.set(firmKey, f); }
    });
    const big = [...firms.values()].filter((f) => f.rows.length > MANY).sort((a, b) => b.rows.length - a.rows.length);
    big.forEach((f) => f.rows.forEach((r) => { groups.many.push(r); r.big = f.rows.length; }));
    result = { all, groups, empty, noMail, clean, uneven, big, firms: firms.size };
  }

  /* ---------- The report ---------- */
  const cellOf = (r, i) => (r.cells[i] || '').trim();
  const nameOf = (r) => { const m = list.map; return m.full >= 0 && cellOf(r, m.full) ? cellOf(r, m.full) : [m.first, m.last].filter((i) => i >= 0).map((i) => cellOf(r, i)).filter(Boolean).join(' '); };
  const mailOf = (r) => cellOf(r, list.map.email);
  const CHECKS = [
    ['address', 'Repeated addresses', 'The same address stands in an earlier row.', 'Email', (m) => m.email >= 0, (r) => `${mailOf(r)}, same as row ${r.twin.no}`],
    ['person', 'Repeated people', 'Same name and same company with another address.', 'names and Company', (m) => m.full >= 0 || (m.first >= 0 && m.last >= 0), (r) => `${nameOf(r)}, same as row ${r.same.no}`],
    ['bad', 'Addresses with a writing error', 'A part is missing or the ending is misspelled, so the email cannot arrive.', 'Email', (m) => m.email >= 0, (r) => mailOf(r) + (r.bad ? `, ${r.bad}` : '')],
    ['shared', 'Shared inboxes', 'Addresses such as info@ or sales@ that belong to a team.', 'Email', (m) => m.email >= 0, mailOf],
    ['free', 'Free mail addresses', 'Gmail, Yahoo, Outlook and similar providers.', 'Email', (m) => m.email >= 0, mailOf],
    ['name', 'Names that need a fix', 'Capitals or small letters only, an emoji or a title in the name.', 'names', (m) => m.full >= 0 || m.first >= 0 || m.last >= 0, (r) => `${nameOf(r)}, ${r.reasons.join(' and ')}`],
    ['domain', 'Address at another domain', 'The part after the @ does not fit the website of the company.', 'Email and Website', (m) => m.email >= 0 && m.site >= 0, (r) => `${r.pair[0]} at a company with the website ${r.pair[1]}`],
    ['many', 'Rows in companies with more than 5 rows', 'Not wrong, but one company gets many of your emails.', 'Company', (m) => m.company >= 0 || m.site >= 0 || m.email >= 0, null],
  ];
  const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt !== undefined) e.textContent = txt; return e; };
  const say = (msg) => { $('lc-status').textContent = msg; };
  function fail(msg) { $('lc-error').textContent = msg; $('lc-error').hidden = false; say(''); $('lc-work').hidden = true; list = result = null; }

  function selects() {
    const pick = $('lc-columns'); pick.textContent = '';
    [['email', 'Email'], ['first', 'First name'], ['last', 'Last name'], ['full', 'Full name'], ['company', 'Company'], ['site', 'Company website']].forEach(([key, name]) => {
      const wrap = el('label', 'lc-f'); wrap.append(el('span', '', name));
      const s = el('select'); s.id = `lc-col-${key}`; s.autocomplete = 'off';
      s.append(new Option('Not in my list', '-1'));
      list.heads.forEach((h, i) => { const sample = list.first ? '' : (list.body.find((r) => cellOf(r, i)) || { cells: [] }).cells[i] || ''; s.append(new Option((sample ? `${h}: ${sample.trim()}` : h).slice(0, 60), String(i))); });
      s.value = String(list.map[key]);
      s.addEventListener('change', () => { list.map[key] = Number(s.value); check(); report(); say('The report is counted again.'); });
      wrap.append(s); pick.append(wrap);
    });
    $('lc-first').checked = list.first;
    $('lc-noname').hidden = list.first;
    if (!list.first || list.map.email < 0) $('lc-map').open = true;
  }

  function report() {
    const r = result, m = list.map;
    $('lc-title').textContent = list.name;
    $('lc-rows').textContent = num(r.all); $('lc-clean').textContent = m.email >= 0 ? num(r.clean) : 'No email column';
    $('lc-clean').classList.toggle('lc-small', m.email < 0);
    $('lc-found').textContent = num(list.body.filter((x) => x.flags.length).length);
    $('lc-found-wrap').hidden = m.email < 0;
    const box = $('lc-checks'); box.textContent = '';
    CHECKS.forEach(([key, name, what, need, can, line]) => {
      const li = el('li', 'lc-check'), top = el('div', 'lc-top'), rows = r.groups[key], possible = can(m);
      top.append(el('h3', '', name), el('strong', possible && rows.length ? 'lc-n' : 'lc-n lc-zero', possible ? num(rows.length) : 'Not checked'));
      li.append(top, el('p', '', possible ? `${what} ${rows.length ? `${pct(rows.length, r.all)} of the rows.` : 'None found.'}` : `Pick the column for ${need} above to run this check.`));
      if (possible && rows.length) {
        const ul = el('ul', 'lc-ex'); ul.setAttribute('aria-label', `First examples: ${name}`);
        if (key === 'many') r.big.slice(0, 3).forEach((f) => ul.append(el('li', '', `${f.name}: ${num(f.rows.length)} rows`)));
        else rows.slice(0, 3).forEach((x) => ul.append(el('li', '', `Row ${x.no}: ${line(x)}`)));
        li.append(ul);
      }
      box.append(li);
    });
    const body = $('lc-empty'); body.textContent = '';
    list.heads.forEach((h, i) => { const tr = el('tr'), th = el('th', '', h); th.scope = 'row'; tr.append(th, el('td', '', num(r.empty[i])), el('td', '', pct(r.empty[i], r.all))); body.append(tr); });
    const notes = [], only = list.body.filter((x) => x.drop.none && !x.flags.length).length;
    if (only) notes.push(`${num(only)} ${only === 1 ? 'row has' : 'rows have'} no address and no other finding.`);
    if (r.uneven) notes.push(`${num(r.uneven)} ${r.uneven === 1 ? 'row has' : 'rows have'} more cells than the ${list.first ? 'column names' : 'first row'}. Look for a comma inside a cell that is not in quotes.`);
    if (list.blank) notes.push(`${num(list.blank)} blank ${list.blank === 1 ? 'line was' : 'lines were'} skipped.`);
    $('lc-notes').textContent = notes.join(' '); $('lc-notes').hidden = !notes.length;
    count();
  }

  /* ---------- The cleaned file ---------- */
  const on = (id) => $(id).checked;
  function kept() {
    const out = [['lc-o-address', 'address'], ['lc-o-person', 'person'], ['lc-o-bad', 'bad'], ['lc-o-shared', 'shared'], ['lc-o-free', 'free'], ['lc-o-none', 'none']].filter(([id]) => on(id)).map((x) => x[1]);
    return list.body.filter((r) => !out.some((k) => r.drop[k]));
  }
  function count() { $('lc-kept').textContent = `The cleaned file has ${num(kept().length)} of ${num(result.all)} rows.`; }
  function build() {
    const d = list.d, m = list.map, nameCols = [m.first, m.last, m.full].filter((i) => i >= 0), fix = on('lc-o-tidy'), note = on('lc-o-note');
    const q = (c) => (c.includes(d) || /["\r\n]/.test(c) ? `"${c.replace(/"/g, '""')}"` : c);
    const line = (cells, extra) => { const c = Array.from({ length: list.wide }, (_, i) => cells[i] || ''); if (note) c.push(extra); return c.map(q).join(d); };
    const out = list.first ? [line(list.heads, 'List check')] : [];
    kept().forEach((r) => {
      const c = r.cells.map((x) => x.trim());
      if (fix) nameCols.forEach((i) => { if (c[i] && why(c[i]).length) c[i] = tidy(c[i]); });
      if (m.email >= 0 && c[m.email] && !r.bad && !NOTHING.test(c[m.email])) c[m.email] = address(c[m.email]).mail;
      out.push(line(c, [...r.flags, ...(r.drop.none ? ['no address'] : []), ...(r.big ? [`company has ${r.big} rows`] : [])].join('; ')));
    });
    return '\ufeff' + out.join('\r\n') + '\r\n';
  }
  function download() {
    const a = document.createElement('a'), u = URL.createObjectURL(new Blob([build()], { type: 'text/csv;charset=utf-8' }));
    a.href = u; a.download = `${list.name.replace(/\.[a-z0-9]{1,5}$/i, '').replace(/[^\p{L}\d _-]+/gu, ' ').trim().replace(/\s+/g, '-') || 'list'}-cleaned.csv`;
    a.click(); setTimeout(() => URL.revokeObjectURL(u), 60000);
    $('lc-done').textContent = 'The cleaned file is in your downloads.';
  }
  function plain() {
    const r = result, m = list.map, day = new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });
    return [`Lead list check, ${day}`, `Rows: ${num(r.all)}`, ...(m.email >= 0 ? [`Rows with an address and no finding: ${num(r.clean)} (${pct(r.clean, r.all)})`] : []),
      ...CHECKS.map(([key, name, , , can]) => `${name}: ${can(m) ? `${num(r.groups[key].length)} (${pct(r.groups[key].length, r.all)})` : 'not checked'}`),
      'Empty fields:', ...list.heads.map((h, i) => `  ${h}: ${num(r.empty[i])} (${pct(r.empty[i], r.all)})`),
      'This check does not test if a mailbox exists.', 'Checked with https://www.cleanrowsdata.com/tools/lead-list-checker'].join('\n');
  }
  async function copy() {
    const t = plain(), s = $('lc-done');
    try { await navigator.clipboard.writeText(t); s.textContent = 'The report is copied. It has numbers and no names.'; $('lc-plain').hidden = true; }
    catch { const p = $('lc-plain'); p.value = t; p.hidden = false; p.focus(); p.select(); s.textContent = 'The report is selected. Press Control or Command and C to copy it.'; }
  }

  /* ---------- Starting a check ---------- */
  function start(raw, name) {
    try { list = read(raw, name); columns(); check(); }
    catch (e) { fail(e.message); return; }
    $('lc-error').hidden = true; $('lc-work').hidden = false; $('lc-done').textContent = ''; $('lc-plain').hidden = true;
    selects(); report();
    say(`${num(result.all)} rows read.`);
    const t = $('lc-title'); t.focus({ preventScroll: true }); $('lc-work').scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }
  function open(file) {
    if (!file) return;
    if (file.size > MAX_MB * 1048576) { fail(`This file is larger than ${MAX_MB} MB. Split it and check one part at a time.`); return; }
    $('lc-error').hidden = true; say('Reading the file.');
    file.arrayBuffer().then((b) => start(decode(b), file.name)).catch((e) => fail(e instanceof TypeError || e.name === 'NotReadableError' ? 'The browser could not read this file. Is it still open in another program?' : e.message));
  }
  $('lc-pick').addEventListener('click', () => fileBox.click());
  fileBox.addEventListener('change', () => { open(fileBox.files[0]); fileBox.value = ''; });
  const drop = $('lc-drop'); let depth = 0;
  const lit = (yes) => drop.classList.toggle('lc-over', yes);
  // A file that lands next to the field must not open in the tab.
  addEventListener('dragover', (e) => { if (e.dataTransfer && [...e.dataTransfer.types].includes('Files')) e.preventDefault(); });
  addEventListener('drop', (e) => { if (e.dataTransfer && e.dataTransfer.files.length) { e.preventDefault(); depth = 0; lit(false); open(e.dataTransfer.files[0]); } });
  drop.addEventListener('dragenter', () => { depth++; lit(true); });
  drop.addEventListener('dragleave', () => { depth = Math.max(0, depth - 1); if (!depth) lit(false); });
  $('lc-go').addEventListener('click', () => start(text.value, 'Pasted rows'));
  text.addEventListener('keydown', (e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); start(text.value, 'Pasted rows'); } });
  $('lc-example').addEventListener('click', () => { text.value = EXAMPLE; start(EXAMPLE, 'Example list'); });
  $('lc-first').addEventListener('change', (e) => { list.first = e.target.checked; try { columns(); check(); } catch (x) { fail(x.message); return; } selects(); report(); say('The report is counted again.'); });
  document.querySelectorAll('[id^="lc-o-"]').forEach((c) => c.addEventListener('change', count));
  $('lc-download').addEventListener('click', download);
  $('lc-copy').addEventListener('click', copy);
  $('lc-again').addEventListener('click', () => { list = result = null; text.value = ''; $('lc-work').hidden = true; ['lc-title', 'lc-checks', 'lc-empty', 'lc-columns'].forEach((id) => { $(id).textContent = ''; }); $('lc-plain').value = ''; say('The list is gone from this page.'); $('lc-pick').focus(); });
})();
