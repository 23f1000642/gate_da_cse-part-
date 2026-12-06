(function () {
  'use strict';
  const app = document.getElementById('app');
  const sidebar = document.getElementById('sidebar');
  const bottomNav = document.getElementById('bottomNav');
  const KEY = 'gateDaGuru.v1';

  // ---------- storage (may be blocked in some viewers, so always guarded) ----------
  const ls = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } }
  };
  let store;
  try { store = JSON.parse(ls.get(KEY) || ''); } catch (e) { store = null; }
  if (!store || typeof store !== 'object') store = {};
  store.read = store.read || {}; store.q = store.q || {};
  const save = () => ls.set(KEY, JSON.stringify(store));
  const qKey = (tid, i) => { const t = window.TOPICS.find(x => x.id === tid); return tid + '#' + ((t && t.questions[i] && t.questions[i].key) || i); };

  // ---------- PYQs replace practice questions: GATE DA first, then newest year first ----------
  const yearOf = q => +((q.pyq.match(/(19|20)\d\d/) || [0])[0]);
  const isDA = q => /GATE (DA|DS&AI)/.test(q.pyq);
  const hash = str => { let h = 0; for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
  window.TOPICS.forEach(t => {
    const p = (window.PYQ || {})[t.id] || { trend: '', qs: [] };
    t.trend = p.trend;
    t.questions = p.qs.slice().sort((a, b) => (isDA(b) - isDA(a)) || (yearOf(b) - yearOf(a)));
    t.questions.forEach(q => { q.key = hash(q.pyq + '|' + q.q); });
  });
  const topics = () => window.TOPICS.slice().sort((a, b) => a.order - b.order);
  const byId = id => window.TOPICS.find(t => t.id === id);

  const GLYPH = {
    python: 'Py', complexity: 'O(n)', stack: 'LIFO', queue: 'FIFO', 'linked-list': 'a→b',
    trees: 'BST', hashing: 'h(k)', searching: 'log n', 'basic-sorts': 'n²', 'merge-quick': 'D&C',
    'graph-theory': 'V,E', traversals: 'BFS', 'shortest-path': 'S→D',
    'er-model': 'ER', 'relational-model': 'Key', 'relational-algebra': 'σπ⋈', 'relational-calculus': '∃∀', sql: 'SQL', normalization: 'NF', indexing: 'B+',
    limits: 'lim', continuity: 'f′(x)', maxima: 'max', propositional: 'p→q', fol: '∀∃'
  };
  const glyph = (t, cls) => `<span class="glyph ${cls || ''}" aria-hidden="true">${GLYPH[t.id] || t.title[0]}</span>`;

  function topicProgress(t) {
    const total = t.questions.length;
    const right = t.questions.filter((_, i) => store.q[qKey(t.id, i)] === 'right').length;
    const wrong = t.questions.filter((_, i) => store.q[qKey(t.id, i)] === 'wrong').length;
    // lesson read counts as 30%, questions as 70%
    const pct = Math.round((store.read[t.id] ? 30 : 0) + (total ? 70 * right / total : 0));
    return { total, right, wrong, read: !!store.read[t.id], pct };
  }
  function overall() {
    let tq = 0, tr = 0, rd = 0, pct = 0;
    const ts = topics();
    ts.forEach(t => { const p = topicProgress(t); tq += p.total; tr += p.right; if (p.read) rd++; pct += p.pct; });
    return { tq, tr, rd, n: ts.length, pct: ts.length ? Math.round(pct / ts.length) : 0 };
  }

  function ring(pct, size, stroke, light) {
    const r = (size - stroke) / 2, c = 2 * Math.PI * r, off = c * (1 - pct / 100);
    const track = light ? 'rgba(255,255,255,.25)' : 'var(--soft)';
    const col = light ? '#ffb020' : (pct >= 100 ? 'var(--good)' : 'var(--brand)');
    return `<svg class="ring" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-label="${pct}% complete">
      <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${track}" stroke-width="${stroke}"/>
      <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${col}" stroke-width="${stroke}" stroke-linecap="round"
        stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}" transform="rotate(-90 ${size / 2} ${size / 2})"/>
      ${size >= 40 ? `<text x="50%" y="54%" text-anchor="middle" dominant-baseline="middle" style="font-size:${Math.round(size / 4.2)}px">${pct}%</text>` : ''}
    </svg>`;
  }

  // ---------- icons ----------
  const I = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5M8 7h7M8 11h7"/></svg>',
    target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>'
  };
  const NAV = [['home', 'Home', I.home], ['topics', 'Topics', I.book], ['practice', 'Practice', I.target], ['revision', 'Revision', I.bolt], ['progress', 'Progress', I.chart]];

  // ---------- theme ----------
  const themeBtn = document.getElementById('themeBtn');
  const savedTheme = ls.get(KEY + '.theme');
  if (savedTheme === 'dark' || (!savedTheme && window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches)) document.body.classList.add('dark');
  themeBtn.onclick = () => {
    document.body.classList.toggle('dark');
    ls.set(KEY + '.theme', document.body.classList.contains('dark') ? 'dark' : 'light');
  };

  // ---------- install as app (PWA) ----------
  const installBtn = document.getElementById('installBtn');
  let deferred = null;
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; installBtn.hidden = false; });
  installBtn.onclick = async () => { if (!deferred) return; deferred.prompt(); try { await deferred.userChoice; } catch (e) { } deferred = null; installBtn.hidden = true; };
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    try { navigator.serviceWorker.register('sw.js').catch(() => { }); } catch (e) { /* not allowed here */ }
  }

  // ---------- navigation ----------
  function renderNav(view, activeId) {
    const navMain = NAV.map(([id, label, ic]) => `<a href="#${id}" class="${view === id ? 'active' : ''}">${ic}<span>${label}</span></a>`).join('');
    bottomNav.innerHTML = navMain;
    let html = `<div class="nav-main">${navMain}</div>`;
    window.SUBJECTS.forEach(s => {
      html += `<div class="side-subject">${s.short}${s.ready ? '' : ' <small>jaldi aa raha hai</small>'}</div>`;
      if (!s.ready) return;
      let group = '';
      topics().filter(t => t.subject === s.id).forEach(t => {
        if (t.group !== group) { group = t.group; html += `<div class="side-group">${group}</div>`; }
        const p = topicProgress(t);
        html += `<a href="#t-${t.id}" class="side-link ${t.id === activeId ? 'active' : ''}">${ring(p.pct, 22, 4)}<span>${t.title}</span></a>`;
      });
    });
    sidebar.innerHTML = html;
  }

  // ---------- home ----------
  function renderHome() {
    const o = overall();
    const last = byId(store.last) || topics().find(t => !topicProgress(t).read) || topics()[0];
    const lp = topicProgress(last);
    app.innerHTML = `
      <section class="hero">
        <div style="position:relative;z-index:1">
          <h1>Namaste beta!</h1>
          <p>Main tumhara purana teacher hoon, 50 saal se padha raha hoon. Ek hi mantra hai: <b>ratta nahi, samajh</b>. Jo samajh mein aa gaya, woh zindagi bhar yaad rehta hai.</p>
        </div>
        <div class="hero-stats">
          ${ring(o.pct, 118, 12, true)}
          <div class="hero-num">
            <div><b>${o.rd}/${o.n}</b>lessons padhe</div>
            <div><b>${o.tr}/${o.tq}</b>questions sahi</div>
          </div>
        </div>
      </section>
      <a class="card continue" href="#t-${last.id}">
        ${glyph(last)}
        <div><div class="sub" style="font-size:14px">${store.last ? 'Jahan chhoda tha wahin se' : 'Yahan se shuru karo'}</div><div class="t">${last.title}</div></div>
        <span class="btn go">${lp.read ? 'Jaari rakho' : 'Shuru karo'} →</span>
      </a>
      <div class="flow" aria-label="Har lesson ka flow">
        <div><b>1</b>Kahani</div><div><b>2</b>Diagram</div><div><b>3</b>Tricks</div><div><b>4</b>Galtiyan</div><div><b>5</b>Questions</div><div><b>6</b>Solution</div>
      </div>
      <h2 class="sec-title">Poora syllabus ek nazar mein</h2>
      <div class="card map-wrap">${conceptMap()}</div>
      <h2 class="sec-title">Topics</h2>
      ${topicGrid()}`;
  }

  function topicGrid() {
    const groups = {};
    topics().forEach(t => (groups[t.group] = groups[t.group] || []).push(t));
    return Object.keys(groups).map(g => `
      <h3 class="group-title">${g}</h3>
      <div class="tgrid">${groups[g].map(t => {
        const p = topicProgress(t);
        return `<a class="card tcard" href="#t-${t.id}">
          <div class="row">${glyph(t)}<div class="ttl">${t.order}. ${t.title}</div></div>
          <div class="tag">${t.tagline}</div>
          <div class="bar"><i style="width:${p.pct}%"></i></div>
          <div class="foot"><span>${p.read ? 'Lesson padh liya' : 'Lesson baaki'}</span><span>${p.right}/${p.total} sahi</span></div></a>`;
      }).join('')}</div>`).join('') +
      `<h3 class="group-title">Aage aane wale subjects</h3>
      <div class="tgrid">${window.SUBJECTS.filter(s => !s.ready).map(s => `<div class="card tcard soon"><div class="ttl">${s.title}</div><div class="tag">Data Structures ke baad</div></div>`).join('')}</div>`;
  }

  function renderTopics() {
    app.innerHTML = `<h1>Topics</h1><p class="sub">Isi order mein padho. Har topic pichhle par khada hai.</p>${topicGrid()}`;
  }

  function conceptMap() {
    const nodes = [
      ['Python basics', 140, 40, 'python'], ['Complexity (Big-O)', 140, 110, 'complexity'],
      ['Stack', 380, 30, 'stack'], ['Queue', 380, 82, 'queue'], ['Linked List', 380, 134, 'linked-list'],
      ['Trees / BST / Heap', 380, 186, 'trees'], ['Hash Table', 380, 238, 'hashing'],
      ['Linear & Binary Search', 640, 30, 'searching'], ['Selection / Bubble / Insertion', 640, 90, 'basic-sorts'],
      ['Merge & Quick Sort', 640, 150, 'merge-quick'],
      ['Graph basics', 640, 238, 'graph-theory'], ['BFS / DFS', 860, 205, 'traversals'], ['Shortest Path', 860, 270, 'shortest-path']
    ];
    const cx = 140, cy = 290;
    let s = `<svg viewBox="0 0 960 330" class="map" role="img" aria-label="Concept map of the Data Structures and Algorithms section">`;
    const wOf = label => label.length * 7.3 + 26;
    nodes.slice(0, 11).forEach(([label, x, y]) => {
      const ex = x - wOf(label) / 2, ey = y + 14, sx = cx + 85, sy = cy;
      if (ex < sx) s += `<path d="M${cx - 40},${cy - 16} C ${cx - 40},${y + 70} ${x - 30},${y + 60} ${x - 30},${y + 28}" class="map-edge"/>`;
      else s += `<path d="M${sx},${sy} C ${sx + 60},${sy} ${ex - 60},${ey} ${ex},${ey}" class="map-edge"/>`;
    });
    s += `<path d="M${640 + wOf('Graph basics') / 2},252 C 760,252 760,219 ${860 - wOf('BFS / DFS') / 2},219 M${640 + wOf('Graph basics') / 2},252 C 760,252 760,284 ${860 - wOf('Shortest Path') / 2},284" class="map-edge strong"/>`;
    s += `<rect x="${cx - 85}" y="${cy - 16}" width="170" height="34" rx="17" class="map-root"/><text x="${cx}" y="${cy + 6}" text-anchor="middle" class="map-root-t">DS &amp; Algorithms</text>`;
    nodes.forEach(([label, x, y, id]) => {
      const w = label.length * 7.3 + 26;
      s += `<a href="#t-${id}"><rect x="${x - w / 2}" y="${y}" width="${w}" height="28" rx="9" class="map-node"/><text x="${x}" y="${y + 19}" text-anchor="middle" class="map-t">${label}</text></a>`;
    });
    s += `<text x="950" y="320" text-anchor="end" class="map-legend">Kisi bhi box par tap karo, lesson khul jayega</text></svg>`;
    return s;
  }

  // ---------- topic page ----------
  const teacherSVG = `<svg class="teacher" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="26" fill="#ffe7b0"/><circle cx="26" cy="24" r="13" fill="#f2c28b"/><path d="M13 22c0-9 26-9 26 0-4-4-22-4-26 0z" fill="#e9ecef"/><circle cx="21" cy="25" r="3.6" fill="none" stroke="#3b3b3b" stroke-width="1.4"/><circle cx="31" cy="25" r="3.6" fill="none" stroke="#3b3b3b" stroke-width="1.4"/><path d="M24.6 25h2.8" stroke="#3b3b3b" stroke-width="1.4"/><path d="M19 31c3 3 11 3 14 0" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M14 46c2-6 22-6 24 0" fill="#2453d6"/></svg>`;

  function renderTopic(id) {
    const t = byId(id);
    if (!t) { app.innerHTML = '<div class="empty">Topic nahi mila. <a href="#home">Home par jao</a></div>'; return; }
    store.last = t.id; save();
    const list = topics(), idx = list.indexOf(t);
    const prev = list[idx - 1], next = list[idx + 1];
    const p = topicProgress(t);
    app.innerHTML = `
      <header class="t-head">
        ${glyph(t)}
        <div><div class="crumb"><a href="#topics">Topics</a> › ${t.group}</div><h1>${t.title}</h1><p>${t.tagline}</p></div>
      </header>
      <nav class="tabs" aria-label="Sections">
        ${t.trend ? '<a class="chip" href="#" data-go="trend">PYQ trend</a>' : ''}<a class="chip" href="#" data-go="learn">Concept</a><a class="chip" href="#" data-go="formulas">Tricks</a><a class="chip" href="#" data-go="traps">Galtiyan</a><a class="chip" href="#" data-go="practice-sec">PYQs (${p.total})</a>
      </nav>
      ${t.trend ? `<section id="trend" class="card lesson trend"><h2><span class="n">%</span><span>GATE PYQ trend: kya poocha jaata hai</span></h2>${t.trend}</section>` : ''}
      <section class="card story">${teacherSVG}<div>${t.story}</div></section>
      <div id="learn">${t.sections.map((s, i) => `<section class="card lesson"><h2><span class="n">${i + 1}</span><span>${s.title}</span></h2>${s.html}</section>`).join('')}</div>
      <section id="formulas" class="box formula"><h2>Yaad rakhne ki tricks aur formulas</h2><ul>${t.formulas.map(f => `<li>${f}</li>`).join('')}</ul></section>
      <section id="traps" class="box trap"><h2>GATE mein yahan log galti karte hain</h2><ul>${t.traps.map(f => `<li>${f}</li>`).join('')}</ul></section>
      <div class="read-row"><button class="btn read ${p.read ? 'done' : ''}" id="readBtn">${p.read ? '✓ Lesson padh liya' : 'Maine yeh lesson samajh liya'}</button></div>
      <section id="practice-sec"><h2 class="sec-title">GATE PYQs (${p.total})</h2>
        ${p.total ? `<p class="sub">Asli GATE questions: pehle GATE DA, phir CSE (naye se purane). Pehle khud socho, kaagaz-pen se karo. Atak jao toh <b>Topper ka solution</b> dabao.</p>
        ${t.questions.map((q, i) => questionHTML(t, i, i + 1)).join('')}` : '<div class="card empty">Is topic ke PYQs abhi add ho rahe hain. Jaldi aa jayenge.</div>'}
      </section>
      <div class="pager">
        ${prev ? `<a class="btn ghost" href="#t-${prev.id}">← ${prev.title}</a>` : '<span></span>'}
        ${next ? `<a class="btn" href="#t-${next.id}">${next.title} →</a>` : '<a class="btn" href="#practice">Mixed practice →</a>'}
      </div>`;
    document.getElementById('readBtn').onclick = e => {
      store.read[t.id] = true; save(); e.currentTarget.textContent = '✓ Lesson padh liya'; e.currentTarget.classList.add('done'); renderNav('topic', t.id);
    };
    app.querySelectorAll('[data-go]').forEach(a => a.onclick = ev => {
      ev.preventDefault(); document.getElementById(a.dataset.go).scrollIntoView({ behavior: 'smooth' });
    });
    app.querySelectorAll('.q').forEach(wireQuestion);
    wireSteppers(t);
  }

  // ---------- questions ----------
  const typeName = { mcq: 'MCQ · ek sahi', msq: 'MSQ · ek ya zyada sahi', nat: 'NAT · number likho' };
  const levelName = { Easy: 'Easy', Medium: 'Medium', Hard: 'Hard' };

  function questionHTML(t, i, num, showFrom) {
    const q = t.questions[i];
    const st = store.q[qKey(t.id, i)];
    let body;
    if (q.type === 'nat') {
      body = `<div class="nat"><input type="text" inputmode="decimal" placeholder="Apna answer likho" aria-label="Answer"></div>`;
    } else {
      const inp = q.type === 'mcq' ? 'radio' : 'checkbox';
      body = `<div class="opts">${q.options.map((o, j) =>
        `<label class="opt"><input type="${inp}" name="${t.id}-${i}" value="${j}"><span class="opt-l">${'ABCD'[j]}</span><span>${o}</span></label>`).join('')}</div>`;
    }
    return `<div class="card q ${st || ''}" data-t="${t.id}" data-i="${i}">
      <div class="q-head"><span class="q-no">Q${num}</span><span class="pill src ${isDA(q) ? 'da' : ''}">${q.pyq}</span><span class="pill">${typeName[q.type]}</span><span class="pill ${q.level.toLowerCase()}">${levelName[q.level]}</span>${st === 'right' ? '<span class="q-done">✓ ho gaya</span>' : ''}${showFrom ? `<a class="q-from" href="#t-${t.id}">${t.title}</a>` : ''}</div>
      <div class="q-text">${q.q}</div>
      ${body}
      <div class="q-actions"><button class="btn check">Answer check karo</button><button class="btn ghost sol-btn" aria-expanded="false">Topper ka solution</button></div>
      <div class="verdict" role="status"></div>
      <div class="solution" hidden>
        <h4>Topper kaise sochta hai</h4><ol>${q.think.map(s => `<li>${s}</li>`).join('')}</ol>
        <h4>Step-by-step solution</h4><ol>${q.steps.map(s => `<li>${s}</li>`).join('')}</ol>
        <div class="answer-line">Sahi answer: ${answerText(q)}</div>
        <div class="trick"><b>Trick:</b> ${q.trick}</div>
      </div>
    </div>`;
  }

  function answerText(q) {
    if (q.type === 'nat') return Array.isArray(q.answer) ? `${q.answer[0]} se ${q.answer[1]} ke beech` : q.answer;
    const a = Array.isArray(q.answer) ? q.answer : [q.answer];
    return a.map(j => 'ABCD'[j]).join(', ');
  }

  function wireQuestion(div) {
    const t = byId(div.dataset.t), i = +div.dataset.i, q = t.questions[i];
    const verdict = div.querySelector('.verdict');
    div.querySelector('.sol-btn').onclick = e => {
      const sol = div.querySelector('.solution');
      sol.hidden = !sol.hidden;
      e.currentTarget.textContent = sol.hidden ? 'Topper ka solution' : 'Solution chhupao';
      e.currentTarget.setAttribute('aria-expanded', String(!sol.hidden));
    };
    const nat = div.querySelector('.nat input');
    if (nat) nat.addEventListener('keydown', e => { if (e.key === 'Enter') div.querySelector('.check').click(); });
    div.querySelector('.check').onclick = () => {
      let ok;
      if (q.type === 'nat') {
        const raw = nat.value.trim();
        if (raw === '') { verdict.textContent = 'Pehle answer toh likho beta.'; verdict.className = 'verdict warn'; return; }
        const v = parseFloat(raw);
        ok = !isNaN(v) && (Array.isArray(q.answer) ? (v >= q.answer[0] && v <= q.answer[1]) : Math.abs(v - q.answer) < 1e-6);
      } else {
        const chosen = [...div.querySelectorAll('input:checked')].map(x => +x.value).sort();
        if (!chosen.length) { verdict.textContent = 'Koi option toh chuno beta.'; verdict.className = 'verdict warn'; return; }
        const ans = (Array.isArray(q.answer) ? q.answer : [q.answer]).slice().sort();
        ok = chosen.length === ans.length && chosen.every((x, k) => x === ans[k]);
        div.querySelectorAll('.opt').forEach((lab, j) => {
          lab.classList.remove('good', 'bad');
          if (ok && ans.includes(j)) lab.classList.add('good');
          else if (!ok && chosen.includes(j) && !ans.includes(j)) lab.classList.add('bad');
        });
      }
      const k = qKey(t.id, i);
      if (ok) {
        verdict.textContent = 'Shabaash! Bilkul sahi. Ek baar solution bhi padh lo, trick pakki ho jayegi.';
        verdict.className = 'verdict good'; store.q[k] = 'right'; div.classList.add('right');
      } else {
        verdict.textContent = 'Abhi sahi nahi hua. Koi baat nahi, galti se hi seekhte hain. Dobara socho, ya "Solution dikhao" dabao.';
        verdict.className = 'verdict bad'; if (store.q[k] !== 'right') store.q[k] = 'wrong';
      }
      save(); renderNav(currentView, currentId);
    };
  }

  // ---------- step-by-step player used inside lessons ----------
  function wireSteppers(t) {
    app.querySelectorAll('.stepper').forEach(el => {
      const cfg = (t.steppers || {})[el.dataset.id];
      if (!cfg) return;
      let k = 0;
      el.innerHTML = `<div class="st-title">${cfg.title}</div><div class="st-arr"></div><div class="st-note" aria-live="polite"></div>
        <div class="st-ctrl"><button class="btn ghost small st-prev">← Peeche</button><span class="st-count"></span><button class="btn small st-next">Aage →</button></div>`;
      const draw = () => {
        const f = cfg.frames[k];
        el.querySelector('.st-arr').innerHTML = f.arr.map((v, j) => {
          const cls = [(f.hl || []).includes(j) ? 'hl' : '', (f.done || []).includes(j) ? 'done' : '', f.pivot === j ? 'pivot' : '', (f.dim || []).includes(j) ? 'dim' : ''].join(' ');
          return `<div class="cell ${cls}"><b>${v}</b><small>${f.labels && f.labels[j] ? f.labels[j] : j}</small></div>`;
        }).join('');
        el.querySelector('.st-note').innerHTML = f.note;
        el.querySelector('.st-count').textContent = `Step ${k + 1} / ${cfg.frames.length}`;
        el.querySelector('.st-prev').disabled = k === 0;
        el.querySelector('.st-next').disabled = k === cfg.frames.length - 1;
      };
      el.querySelector('.st-prev').onclick = () => { if (k > 0) { k--; draw(); } };
      el.querySelector('.st-next').onclick = () => { if (k < cfg.frames.length - 1) { k++; draw(); } };
      draw();
    });
  }

  // ---------- practice mode ----------
  const pr = { topic: 'all', level: 'all', status: 'all', src: 'all', pos: 0 };
  function practicePool() {
    const pool = [];
    topics().forEach(t => t.questions.forEach((q, i) => {
      const st = store.q[qKey(t.id, i)];
      if (pr.topic !== 'all' && t.id !== pr.topic) return;
      if (pr.level !== 'all' && q.level !== pr.level) return;
      if (pr.src === 'da' && !isDA(q)) return;
      if (pr.src === 'cse' && isDA(q)) return;
      if (pr.status === 'todo' && st === 'right') return;
      if (pr.status === 'wrong' && st !== 'wrong') return;
      pool.push([t, i]);
    }));
    return pool;
  }
  function renderPractice() {
    const pool = practicePool();
    if (pr.pos >= pool.length) pr.pos = Math.max(0, pool.length - 1);
    const chip = (key, val, label) => `<button class="chip ${pr[key] === val ? 'on' : ''}" data-k="${key}" data-v="${val}">${label}</button>`;
    const cur = pool[pr.pos];
    app.innerHTML = `<h1>PYQ Practice</h1><p class="sub">Ek-ek asli GATE PYQ, saare topics mix. Filter lagao aur shuru ho jao.</p>
      <div class="card practice-bar">
        <div class="chips">${chip('topic', 'all', 'Saare topics')}${topics().filter(t => t.questions.length).map(t => chip('topic', t.id, t.title)).join('')}</div>
        <div class="chips">${chip('src', 'all', 'Saare PYQs')}${chip('src', 'da', 'Sirf GATE DA')}${chip('src', 'cse', 'GATE CSE/IT')}</div>
        <div class="chips">${chip('level', 'all', 'Har level')}${chip('level', 'Easy', 'Easy')}${chip('level', 'Medium', 'Medium')}${chip('level', 'Hard', 'Hard')}
          <span style="width:10px;flex:none"></span>${chip('status', 'all', 'Sab')}${chip('status', 'todo', 'Abhi baaki')}${chip('status', 'wrong', 'Jo galat hue')}</div>
      </div>
      ${cur ? `<div class="practice-nav"><span class="count">Question ${pr.pos + 1} / ${pool.length}</span>
        <span style="display:flex;gap:8px"><button class="btn ghost small" id="pPrev" ${pr.pos === 0 ? 'disabled' : ''}>← Pichhla</button><button class="btn ghost small" id="pRand">Random</button><button class="btn small" id="pNext" ${pr.pos >= pool.length - 1 ? 'disabled' : ''}>Agla →</button></span></div>
        ${questionHTML(cur[0], cur[1], pr.pos + 1, true)}` :
        `<div class="card empty">Is filter mein koi question nahi bacha. ${pr.status === 'wrong' ? 'Matlab koi galti pending nahi, shabaash!' : 'Doosra filter try karo.'}</div>`}`;
    app.querySelectorAll('.chip[data-k]').forEach(b => b.onclick = () => { pr[b.dataset.k] = b.dataset.v; pr.pos = 0; renderPractice(); });
    if (cur) {
      wireQuestion(app.querySelector('.q'));
      wireSteppers(cur[0]);
      document.getElementById('pPrev').onclick = () => { pr.pos--; renderPractice(); };
      document.getElementById('pNext').onclick = () => { pr.pos++; renderPractice(); };
      document.getElementById('pRand').onclick = () => { pr.pos = Math.floor(Math.random() * pool.length); renderPractice(); };
    }
  }

  // ---------- revision ----------
  function renderRevision() {
    app.innerHTML = `<h1>Quick Revision</h1>
      <p class="sub">Exam se ek raat pehle yeh page padho. Har line ek poore lesson ka nichod hai.</p>
      ${topics().map(t => `<section class="box formula"><h2><a href="#t-${t.id}">${t.order}. ${t.title}</a></h2>
        <ul>${t.formulas.map(f => `<li>${f}</li>`).join('')}</ul>
        <details><summary>Galtiyan (traps)</summary><ul>${t.traps.map(f => `<li>${f}</li>`).join('')}</ul></details></section>`).join('')}`;
  }

  // ---------- progress ----------
  function renderProgress() {
    const o = overall();
    const wrongs = [];
    topics().forEach(t => { const p = topicProgress(t); if (p.wrong) wrongs.push([t, p.wrong]); });
    app.innerHTML = `<h1>Progress</h1><p class="sub">Tumhari mehnat ka hisaab. Yeh sirf isi device ke browser mein save hota hai.</p>
      <div class="statgrid">
        <div class="card stat"><b>${o.pct}%</b><span>poori taiyari</span></div>
        <div class="card stat"><b>${o.rd}/${o.n}</b><span>lessons padhe</span></div>
        <div class="card stat"><b>${o.tr}/${o.tq}</b><span>questions sahi</span></div>
        <div class="card stat"><b>${wrongs.reduce((a, w) => a + w[1], 0)}</b><span>galtiyan sudharni hain</span></div>
      </div>
      <h2 class="sec-title">Topic-wise</h2>
      <div class="card" style="padding:6px 14px">${topics().map(t => { const p = topicProgress(t); return `<a class="prow" href="#t-${t.id}"><span class="n">${t.order}. ${t.title}</span><div class="bar"><i style="width:${p.pct}%"></i></div><span class="pct">${p.pct}%</span></a>`; }).join('')}</div>
      ${wrongs.length ? `<h2 class="sec-title">Inhe dobara dekho</h2><p class="sub">In topics mein kuch questions galat hue the.</p>
        <div class="chips" style="flex-wrap:wrap">${wrongs.map(([t, n]) => `<button class="chip" data-wt="${t.id}">${t.title} · ${n}</button>`).join('')}</div>` : ''}
      <p style="margin-top:30px;text-align:right" id="resetRow"><button class="btn ghost small" id="resetBtn">Progress reset karo</button></p>`;
    app.querySelectorAll('[data-wt]').forEach(b => b.onclick = () => { pr.topic = b.dataset.wt; pr.level = 'all'; pr.status = 'wrong'; pr.pos = 0; location.hash = 'practice'; });
    document.getElementById('resetBtn').onclick = () => {
      document.getElementById('resetRow').innerHTML = `<span class="sub">Pakka? Saara progress mit jayega.</span> <button class="btn danger small" id="yesReset">Haan, mita do</button> <button class="btn ghost small" id="noReset">Nahi</button>`;
      document.getElementById('yesReset').onclick = () => { store.read = {}; store.q = {}; delete store.last; save(); route(); };
      document.getElementById('noReset').onclick = () => renderProgress();
    };
  }

  // ---------- router (plain #names so links work everywhere) ----------
  let currentView = 'home', currentId = null;
  function route() {
    let h = decodeURIComponent(location.hash.replace(/^#\/?/, ''));
    if (h.startsWith('topic/')) h = 't-' + h.slice(6); // old links
    if (h.startsWith('t-')) { currentView = 'topic'; currentId = h.slice(2); renderTopic(currentId); }
    else if (['topics', 'practice', 'revision', 'progress'].includes(h)) {
      currentView = h; currentId = null;
      ({ topics: renderTopics, practice: renderPractice, revision: renderRevision, progress: renderProgress })[h]();
    } else if (h === '' || h === 'home') { currentView = 'home'; currentId = null; renderHome(); }
    else return; // unknown in-page anchor: ignore
    renderNav(currentView, currentId);
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);
  route();
})();
