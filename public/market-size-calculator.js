/* Market size calculator: looks up companies and locations in market-size-2023.json.
   No cookie, no storage and no form. The numbers load when a visitor first uses a field. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var root = $('calculator'), ind = $('ms-industry'), st = $('ms-state'), sz = $('ms-size');
  if (!root || !ind || !st || !sz || !window.fetch) return;
  var CENSUS = 'https://www.census.gov/data/tables/2023/econ/susb/2023-susb-annual.html';
  var TABLE = '2023 SUSB Annual Data Tables by Establishment Industry';
  // Positions of the six Census size lines that make up each choice.
  var PARTS = { '1-4': [0], '5-9': [1], '10-19': [2], '20-99': [3], '100-499': [4], '500-up': [5], '20-up': [3, 4, 5], '100-up': [4, 5] };
  var SINGLE = ['1-4', '5-9', '10-19', '20-99', '100-499', '500-up'];
  var data = null, loading = null, plain = '', rich = '';

  var num = function (n) { return n.toLocaleString('en-US'); };
  var esc = function (s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); };
  var opt = function (el) { return el.options[el.selectedIndex]; };
  var pair = function (t) { if (t === 'x') return null; var p = t.split('/'); return [+p[0], +(p[1] || p[0])]; };
  var sum = function (list) {
    var a = 0, b = 0;
    for (var i = 0; i < list.length; i++) { if (!list[i]) return null; a += list[i][0]; b += list[i][1]; }
    return [a, b];
  };

  // One place in one industry: total, six size lines and the two Census lines for small companies.
  function line(code, place) {
    var text = data.rows[code].split(';')[data.places.indexOf(place)];
    if (!text) return null;
    var t = text.split(' ').map(pair);
    if (t.length === 6) return { all: sum(t), parts: t, lt20: sum(t.slice(0, 3)), lt500: sum(t.slice(0, 5)) };
    return { all: t[0], parts: t.slice(1, 7), lt20: t[7], lt500: t[8] };
  }
  function value(l, size) {
    if (!l) return null;
    if (size === 'any') return l.all;
    if (size === '1-19') return l.lt20;
    if (size === '1-499') return l.lt500;
    return sum(PARTS[size].map(function (i) { return l.parts[i]; }));
  }
  // The most companies a hidden line can stand for: fewer than 3 in each missing size.
  function ceiling(l, size) {
    if (!l || !PARTS[size]) return 2;
    return PARTS[size].reduce(function (n, i) { return n + (l.parts[i] ? l.parts[i][0] : 2); }, 0);
  }

  function rows(id, list) {
    var body = $(id);
    body.textContent = '';
    list.forEach(function (r) {
      var tr = document.createElement('tr');
      r.forEach(function (c, i) {
        var el = document.createElement(i ? 'td' : 'th');
        if (!i) el.scope = 'row';
        el.textContent = c;
        tr.appendChild(el);
      });
      body.appendChild(tr);
    });
  }

  function show() {
    var io = opt(ind), so = opt(st), zo = opt(sz);
    var code = io.value, place = so.value, size = zo.value, words = zo.dataset.words || '';
    var name = io.textContent, naics = code === '--' ? '' : 'NAICS ' + code.replace('-', ' to ');
    var where = place === 'US' ? 'all 50 states and DC' : (place === 'DC' ? 'the ' : '') + so.textContent;
    var country = place === 'US' ? 'the United States' : where;
    var l = line(code, place), v = value(l, size);
    $('ms-line').textContent = name + ' in ' + where + (words ? ', ' + words + ' employees' : '');
    [['ms-firms', 0], ['ms-locs', 1]].forEach(function (p) {
      var el = $(p[0]);
      el.textContent = v ? num(v[p[1]]) : 'No number';
      el.classList.toggle('ms-none', !v);
    });
    var why = '';
    if (!v) {
      var range = l && PARTS[size] && PARTS[size].length > 1;
      why = range ? 'One size inside this range has fewer than 3 companies, so Census leaves it out. Pick a single size below or any size.'
        : 'There are fewer than 3 companies in this choice. Census does not publish such a line. Try a wider size or all states.';
    }
    $('ms-why').textContent = why;
    $('ms-why').hidden = !why;
    $('ms-official').textContent = io.dataset.official + (naics ? ', ' + naics : '');
    $('ms-quote').hidden = !v;
    if (v) {
      var start = ' counted ' + num(v[0]) + ' companies ' + (words ? 'with ' + words + ' employees' : 'with paid staff') +
        ' that ran ' + num(v[1]) + ' ' + io.dataset.place + ' in ' + country + ' in 2023 (';
      var end = naics ? ', ' + naics : '';
      plain = 'The U.S. Census Bureau' + start + TABLE + end + ').';
      rich = 'The U.S. Census Bureau' + esc(start) + '<a href="' + CENSUS + '">' + TABLE + '</a>' + end +
        ', counted with the <a href="' + location.origin + location.pathname + '">Clean Rows market size calculator</a>).';
      $('ms-sentence').textContent = plain;
    }
    var list = io.dataset.list;
    $('ms-list').hidden = !list;
    if (list) {
      $('ms-list-link').href = '/lists/' + list + '-email-list';
      $('ms-list-link').textContent = list.replace(/-/g, ' ') + ' email list';
    }

    var low = name.charAt(0).toLowerCase() + name.slice(1);
    if (/^[A-Z]{2}/.test(name)) low = name;
    $('ms-size-head').textContent = 'By company size: ' + low + ' in ' + where;
    rows('ms-size-rows', SINGLE.map(function (k, i) {
      var p = l && l.parts[i];
      return [sz.querySelector('[value="' + k + '"]').textContent.replace(' employees', ''), p ? num(p[0]) : 'Under 3', p ? num(p[1]) : 'No number'];
    }));

    var names = {}, all = [], hidden = 0;
    Array.prototype.forEach.call(st.options, function (o) { names[o.value] = o.textContent; });
    data.places.slice(1).forEach(function (s) {
      var sl = line(code, s), sv = value(sl, size);
      if (sv) all.push([s, sv]); else hidden = Math.max(hidden, ceiling(sl, size));
    });
    all.sort(function (a, b) { return b[1][0] - a[1][0] || b[1][1] - a[1][1] || (a[0] < b[0] ? -1 : 1); });
    var top = all.slice(0, 5), note = '';
    if (!top.length || hidden >= top[top.length - 1][1][0]) {
      top = [];
      note = 'Not shown for this size. Census leaves out lines with fewer than 3 companies, so the order of the states is not certain.';
    }
    $('ms-top-head').textContent = 'States with the most companies: ' + low + (words ? ', ' + words + ' employees' : ' of any size');
    $('ms-top').hidden = !top.length;
    $('ms-top-note').hidden = !note;
    $('ms-top-note').textContent = note;
    rows('ms-top-rows', top.map(function (t) { return [names[t[0]], num(t[1][0]), num(t[1][1])]; }));
  }

  function hash() { return '#industry=' + ind.value + '&state=' + st.value + '&size=' + sz.value; }
  function say(text) { $('ms-status').textContent = text; }
  function load() {
    if (!loading) {
      loading = fetch(root.dataset.src).then(function (r) {
        if (!r.ok) throw new Error(String(r.status));
        return r.json();
      }).then(function (j) { data = j; }).catch(function (e) { loading = null; throw e; });
    }
    return loading;
  }
  function update(done) {
    if (!data) say('Loading the numbers.');
    $('ms-result').setAttribute('aria-busy', 'true');
    load().then(function () {
      show();
      say(done || '');
    }).catch(function () {
      say('The numbers did not load. Check your connection and pick again.');
    }).then(function () { $('ms-result').removeAttribute('aria-busy'); });
  }
  function fromHash() {
    var p = new URLSearchParams(location.hash.slice(1));
    if (!p.has('industry')) return false;
    [[ind, 'industry'], [st, 'state'], [sz, 'size']].forEach(function (x) {
      var v = p.get(x[1]);
      var known = Array.prototype.some.call(x[0].options, function (o) { return o.value === v; });
      x[0].value = known ? v : (x[0] === ind ? '--' : x[0] === st ? 'US' : 'any');
    });
    update();
    root.scrollIntoView();
    return true;
  }

  [ind, st, sz].forEach(function (el) {
    el.addEventListener('focus', function () { load().catch(function () {}); }, { once: true });
    el.addEventListener('change', function () {
      history.replaceState(null, '', location.pathname + location.search + hash());
      update('Result updated.');
    });
  });
  window.addEventListener('hashchange', fromHash);
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a.ms-open');
    if (a && a.getAttribute('href') === location.hash) { e.preventDefault(); fromHash(); }
  });

  function select(el) {
    var r = document.createRange();
    r.selectNodeContents(el);
    var s = getSelection();
    s.removeAllRanges();
    s.addRange(r);
  }
  function copied(promise, text, fallback) {
    promise.then(function () { say(text); }).catch(function () {
      if (fallback) select(fallback);
      say(fallback ? 'Your browser blocked the copy. The sentence is selected, so press the copy keys.' : 'Your browser blocked the copy. The link is in the address bar.');
    });
  }
  var clip = function (text) { return navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject(new Error('no clipboard')); };
  function ready() { return data ? Promise.resolve() : load().then(show); }
  $('ms-copy').addEventListener('click', function () { copied(clip($('ms-sentence').textContent), 'Sentence copied.', $('ms-sentence')); });
  $('ms-copy-html').addEventListener('click', function () {
    var write = function () {
      if (!navigator.clipboard || !window.ClipboardItem) return Promise.reject(new Error('no clipboard'));
      return navigator.clipboard.write([new ClipboardItem({ 'text/html': new Blob([rich], { type: 'text/html' }), 'text/plain': new Blob([rich], { type: 'text/plain' }) })]);
    };
    copied(ready().then(write), 'Sentence copied with two links. Paste it into your editor.', $('ms-sentence'));
  });
  $('ms-copy-link').addEventListener('click', function () {
    history.replaceState(null, '', location.pathname + location.search + hash());
    copied(clip(location.origin + location.pathname + hash()), 'Link copied. It opens this result.', null);
  });

  // A shared link or a browser that restored earlier choices.
  if (!fromHash() && (ind.value !== '621210' || st.value !== 'US' || sz.value !== 'any')) update();
})();
