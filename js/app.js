(function () {
  'use strict';
  const app = document.getElementById('app');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('overlay');
  const KEY = 'gateDaGuru.v1';

  // ---------- progress (saved in the browser) ----------
  const store = JSON.parse(localStorage.getItem(KEY) || '{"read":{},"q":{}}');
  const save = () => localStorage.setItem(KEY, JSON.stringify(store));
  const qKey = (tid, i) => tid + '#' + i;

  const topics = () => window.TOPICS.slice().sort((a, b) => a.order - b.order);
  const byId = id => window.TOPICS.find(t => t.id === id);

  function topicProgress(t) {
    const total = t.questions.length;
    const right = t.questions.filter((_, i) => store.q[qKey(t.id, i)] === 'right').length;
    return { total, right, read: !!store.read[t.id] };
  }

  // ---------- theme ----------
  const themeBtn = document.getElementById('themeBtn');
  if (localStorage.getItem(KEY + '.theme') === 'dark') document.body.classList.add('dark');
  themeBtn.onclick = () => {
    document.body.classList.toggle('dark');
    localStorage.setItem(KEY + '.theme', document.body.classList.contains('dark') ? 'dark' : 'light');
  };

  // ---------- mobile menu ----------
  const closeMenu = () => { sidebar.classList.remove('open'); overlay.classList.remove('show'); };
  document.getElementById('menuBtn').onclick = () => { sidebar.classList.toggle('open'); overlay.classList.toggle('show'); };
  overlay.onclick = closeMenu;

  // ---------- sidebar ----------
  function renderSidebar(activeId) {
    let html = '';
    window.SUBJECTS.forEach(s => {
      html += `<div class="side-subject">${s.short}${s.ready ? '' : ' <small>(jaldi aa raha hai)</small>'}</div>`;
      if (!s.ready) return;
      let group = '';
      topics().filter(t => t.subject === s.id).forEach(t => {
        if (t.group !== group) { group = t.group; html += `<div class="side-group">${group}</div>`; }
        const p = topicProgress(t);
        const done = p.read && p.right === p.total;
        html += `<a href="#/topic/${t.id}" class="side-link ${t.id === activeId ? 'active' : ''}">
          <span>${t.emoji} ${t.title}</span>
          <span class="side-badge ${done ? 'done' : ''}">${p.right}/${p.total}</span></a>`;
      });
    });
    sidebar.innerHTML = html;
    sidebar.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  }

  // ---------- home ----------
  function renderHome() {
    const ts = topics();
    let tq = 0, tr = 0, rd = 0;
    ts.forEach(t => { const p = topicProgress(t); tq += p.total; tr += p.right; if (p.read) rd++; });
    const pct = tq ? Math.round(tr * 100 / tq) : 0;
    let groups = {};
    ts.forEach(t => (groups[t.group] = groups[t.group] || []).push(t));
    app.innerHTML = `
      <section class="hero">
        <h1>Namaste beta! 🙏</h1>
        <p>Main tumhara purana teacher hoon. 50 saal se bachchon ko padha raha hoon. Ek baat yaad rakhna:
        <b>ratta nahi, samajh</b>. Jo cheez samajh mein aa jaati hai, woh zindagi bhar yaad rehti hai.</p>
        <p>Har topic mein yeh flow hai: <b>📖 Kahani se concept → 🧠 Diagram → ⚡ Trick/Formula → ⚠️ Galtiyan → ✍️ GATE questions → 💡 Solution button</b>.</p>
        <div class="stats">
          <div><b>${rd}/${ts.length}</b><span>lessons padhe</span></div>
          <div><b>${tr}/${tq}</b><span>questions sahi</span></div>
          <div><b>${pct}%</b><span>taiyari</span></div>
        </div>
        <div class="bar"><i style="width:${pct}%"></i></div>
      </section>
      <h2 class="sec-title">🗺️ Poora syllabus ek nazar mein (Concept Map)</h2>
      ${conceptMap()}
      <h2 class="sec-title">📚 Topics (isi order mein padho)</h2>
      ${Object.keys(groups).map(g => `
        <h3 class="group-title">${g}</h3>
        <div class="cards">${groups[g].map(t => {
          const p = topicProgress(t);
          return `<a class="card" href="#/topic/${t.id}">
            <div class="card-emoji">${t.emoji}</div>
            <div class="card-title">${t.order}. ${t.title}</div>
            <div class="card-tag">${t.tagline}</div>
            <div class="card-foot">${p.read ? '✅ padh liya' : '⏳ baaki'} · ${p.right}/${p.total} sahi</div></a>`;
        }).join('')}</div>`).join('')}
      <h2 class="sec-title">🔜 Aage aane wale subjects</h2>
      <div class="cards">${window.SUBJECTS.filter(s => !s.ready).map(s => `<div class="card muted"><div class="card-title">${s.title}</div><div class="card-tag">Data Structures ke baad banayenge</div></div>`).join('')}</div>
      <p class="reset"><button class="btn ghost" id="resetBtn">Progress reset karo</button></p>`;
    document.getElementById('resetBtn').onclick = () => {
      if (confirm('Saara progress mita dein?')) { store.read = {}; store.q = {}; save(); route(); }
    };
  }

  function conceptMap() {
    // Hand-drawn style SVG mind map of the whole DSA section
    const nodes = [
      ['Python basics', 90, 60, 'python'], ['Complexity (Big-O)', 90, 150, 'complexity'],
      ['Stack', 330, 40, 'stack'], ['Queue', 330, 95, 'queue'], ['Linked List', 330, 150, 'linked-list'],
      ['Trees / BST / Heap', 330, 205, 'trees'], ['Hash Table', 330, 260, 'hashing'],
      ['Linear & Binary Search', 600, 40, 'searching'], ['Selection/Bubble/Insertion', 600, 110, 'basic-sorts'],
      ['Merge & Quick Sort', 600, 180, 'merge-quick'],
      ['Graph basics', 600, 250, 'graph-theory'], ['BFS / DFS', 820, 210, 'traversals'], ['Shortest Path', 820, 280, 'shortest-path']
    ];
    const center = [210, 300];
    let s = `<svg viewBox="0 0 960 330" class="map" role="img" aria-label="Concept map">`;
    s += `<rect x="150" y="285" width="160" height="34" rx="17" class="map-root"/><text x="230" y="307" text-anchor="middle" class="map-root-t">DS &amp; Algorithms</text>`;
    nodes.forEach(([label, x, y]) => {
      s += `<path d="M${center[0] + 20},${center[1] - 15} Q ${(center[0] + x) / 2},${y + 40} ${x},${y + 14}" class="map-edge"/>`;
    });
    s += `<path d="M700,264 L820,224" class="map-edge strong"/><path d="M700,264 L820,294" class="map-edge strong"/>`;
    s += `<path d="M420,219 L600,124" class="map-edge dash"/><path d="M90,164 L330,54" class="map-edge dash"/>`;
    nodes.forEach(([label, x, y, id]) => {
      const w = label.length * 7.4 + 24;
      s += `<a href="#/topic/${id}"><rect x="${x - w / 2 + 50}" y="${y}" width="${w}" height="28" rx="8" class="map-node"/>
        <text x="${x + 50}" y="${y + 19}" text-anchor="middle" class="map-t">${label}</text></a>`;
    });
    s += `<text x="20" y="20" class="map-legend">Tip: kisi bhi box par click karo, seedha lesson khulega</text></svg>`;
    return `<div class="map-wrap">${s}</div>`;
  }

  // ---------- topic page ----------
  function renderTopic(id) {
    const t = byId(id);
    if (!t) { app.innerHTML = '<p>Topic nahi mila.</p>'; return; }
    const list = topics();
    const idx = list.indexOf(t);
    const prev = list[idx - 1], next = list[idx + 1];
    const p = topicProgress(t);
    app.innerHTML = `
      <div class="crumb"><a href="#/">Home</a> › ${t.group}</div>
      <h1 class="t-title">${t.emoji} ${t.title}</h1>
      <p class="t-tag">${t.tagline}</p>
      <div class="tabs">
        <a href="#learn">📖 Concept</a><a href="#formulas">⚡ Tricks</a><a href="#traps">⚠️ Galtiyan</a><a href="#practice">✍️ Questions (${p.total})</a>
      </div>
      <section class="story"><div class="teacher">👴🏻</div><div>${t.story}</div></section>
      <div id="learn">${t.sections.map((s, i) => `<section class="lesson"><h2>${i + 1}. ${s.title}</h2>${s.html}</section>`).join('')}</div>
      <section id="formulas" class="box formula"><h2>⚡ Yaad rakhne ki Tricks &amp; Formulas</h2><ul>${t.formulas.map(f => `<li>${f}</li>`).join('')}</ul></section>
      <section id="traps" class="box trap"><h2>⚠️ GATE mein yahan log galti karte hain</h2><ul>${t.traps.map(f => `<li>${f}</li>`).join('')}</ul></section>
      <div class="read-row"><button class="btn" id="readBtn">${p.read ? '✅ Lesson padh liya' : 'Maine yeh lesson samajh liya ✔'}</button></div>
      <section id="practice"><h2 class="sec-title">✍️ GATE-style Questions</h2>
        <p class="hint">Pehle khud socho, kaagaz-pen se karo. Phir answer check karo. Atak jao toh <b>💡 Solution dikhao</b> dabao.</p>
        ${t.questions.map((q, i) => questionHTML(t, q, i)).join('')}
      </section>
      <div class="pager">
        ${prev ? `<a class="btn ghost" href="#/topic/${prev.id}">← ${prev.title}</a>` : '<span></span>'}
        ${next ? `<a class="btn" href="#/topic/${next.id}">${next.title} →</a>` : '<a class="btn" href="#/revision">Revision page →</a>'}
      </div>`;
    document.getElementById('readBtn').onclick = e => {
      store.read[t.id] = true; save(); e.target.textContent = '✅ Lesson padh liya'; renderSidebar(t.id);
    };
    app.querySelectorAll('.tabs a').forEach(a => a.onclick = ev => {
      ev.preventDefault(); document.querySelector(a.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
    });
    wireQuestions(t);
    wireSteppers(t);
    window.scrollTo(0, 0);
  }

  const typeName = { mcq: 'MCQ (ek sahi)', msq: 'MSQ (ek ya zyada sahi)', nat: 'NAT (number likho)' };

  function questionHTML(t, q, i) {
    const st = store.q[qKey(t.id, i)];
    let body = '';
    if (q.type === 'nat') {
      body = `<div class="nat"><input type="text" inputmode="decimal" placeholder="Apna answer likho" aria-label="answer"></div>`;
    } else {
      const inp = q.type === 'mcq' ? 'radio' : 'checkbox';
      body = `<div class="opts">${q.options.map((o, j) =>
        `<label class="opt"><input type="${inp}" name="${t.id}-${i}" value="${j}"><span class="opt-l">${'ABCD'[j]}</span><span>${o}</span></label>`).join('')}</div>`;
    }
    return `<div class="q ${st || ''}" data-i="${i}">
      <div class="q-head"><span class="q-no">Q${i + 1}</span><span class="q-type">${typeName[q.type]}</span><span class="q-lvl ${q.level.toLowerCase()}">${q.level}</span>${st === 'right' ? '<span class="q-done">✅ ho gaya</span>' : ''}</div>
      <div class="q-text">${q.q}</div>
      ${body}
      <div class="q-actions"><button class="btn check">Answer check karo</button><button class="btn ghost sol-btn">💡 Solution dikhao</button></div>
      <div class="verdict"></div>
      <div class="solution" hidden>
        <h4>🤔 Kaise sochein (thinking steps)</h4><ol>${q.think.map(s => `<li>${s}</li>`).join('')}</ol>
        <h4>📝 Step-by-step solution</h4><ol>${q.steps.map(s => `<li>${s}</li>`).join('')}</ol>
        <div class="answer-line">✅ Sahi answer: <b>${answerText(q)}</b></div>
        <div class="trick">⚡ <b>Trick:</b> ${q.trick}</div>
      </div>
    </div>`;
  }

  function answerText(q) {
    if (q.type === 'nat') return Array.isArray(q.answer) ? `${q.answer[0]} se ${q.answer[1]} ke beech` : q.answer;
    const a = Array.isArray(q.answer) ? q.answer : [q.answer];
    return a.map(j => 'ABCD'[j]).join(', ');
  }

  function wireQuestions(t) {
    app.querySelectorAll('.q').forEach(div => {
      const i = +div.dataset.i, q = t.questions[i];
      const verdict = div.querySelector('.verdict');
      div.querySelector('.sol-btn').onclick = e => {
        const sol = div.querySelector('.solution');
        sol.hidden = !sol.hidden;
        e.target.textContent = sol.hidden ? '💡 Solution dikhao' : '🙈 Solution chhupao';
      };
      div.querySelector('.check').onclick = () => {
        let ok;
        if (q.type === 'nat') {
          const raw = div.querySelector('input').value.trim();
          if (raw === '') { verdict.textContent = 'Pehle answer toh likho beta 🙂'; verdict.className = 'verdict warn'; return; }
          const v = parseFloat(raw);
          ok = Array.isArray(q.answer) ? (v >= q.answer[0] && v <= q.answer[1]) : Math.abs(v - q.answer) < 1e-6;
        } else {
          const chosen = [...div.querySelectorAll('input:checked')].map(x => +x.value).sort();
          if (!chosen.length) { verdict.textContent = 'Koi option toh chuno beta 🙂'; verdict.className = 'verdict warn'; return; }
          const ans = (Array.isArray(q.answer) ? q.answer : [q.answer]).slice().sort();
          ok = chosen.length === ans.length && chosen.every((x, k) => x === ans[k]);
          div.querySelectorAll('.opt').forEach((lab, j) => {
            lab.classList.remove('good', 'bad');
            if (ans.includes(j)) lab.classList.add('good');
            else if (chosen.includes(j)) lab.classList.add('bad');
          });
        }
        if (ok) {
          verdict.innerHTML = '🎉 Shabaash! Bilkul sahi. Ek baar solution bhi padh lo, trick pakki ho jayegi.';
          verdict.className = 'verdict good'; store.q[qKey(t.id, i)] = 'right';
        } else {
          verdict.innerHTML = '😅 Galat hai, koi baat nahi. Galti se hi seekhte hain. <b>💡 Solution dikhao</b> dabao aur "kaise sochein" dhyan se padho.';
          verdict.className = 'verdict bad'; if (store.q[qKey(t.id, i)] !== 'right') store.q[qKey(t.id, i)] = 'wrong';
        }
        save(); renderSidebar(t.id);
      };
    });
  }

  // ---------- step-by-step array animator used inside lessons ----------
  function wireSteppers(t) {
    app.querySelectorAll('.stepper').forEach(el => {
      const cfg = (t.steppers || {})[el.dataset.id];
      if (!cfg) return;
      let k = 0;
      el.innerHTML = `<div class="st-title">▶️ ${cfg.title}</div><div class="st-arr"></div><div class="st-note"></div>
        <div class="st-ctrl"><button class="btn ghost st-prev">◀ Peeche</button><span class="st-count"></span><button class="btn st-next">Aage ▶</button></div>`;
      const draw = () => {
        const f = cfg.frames[k];
        el.querySelector('.st-arr').innerHTML = f.arr.map((v, j) => {
          const cls = [(f.hl || []).includes(j) ? 'hl' : '', (f.done || []).includes(j) ? 'done' : '', (f.pivot === j) ? 'pivot' : '', (f.dim || []).includes(j) ? 'dim' : ''].join(' ');
          return `<div class="cell ${cls}"><b>${v}</b><small>${f.labels && f.labels[j] ? f.labels[j] : j}</small></div>`;
        }).join('');
        el.querySelector('.st-note').innerHTML = f.note;
        el.querySelector('.st-count').textContent = `Step ${k + 1} / ${cfg.frames.length}`;
      };
      el.querySelector('.st-prev').onclick = () => { if (k > 0) { k--; draw(); } };
      el.querySelector('.st-next').onclick = () => { if (k < cfg.frames.length - 1) { k++; draw(); } };
      draw();
    });
  }

  // ---------- revision ----------
  function renderRevision() {
    app.innerHTML = `<h1 class="t-title">⚡ Quick Revision: saari tricks ek jagah</h1>
      <p class="t-tag">Exam se ek raat pehle yeh page padho. Har line ek poore lesson ka nichod hai.</p>
      ${topics().map(t => `<section class="box formula"><h2><a href="#/topic/${t.id}">${t.emoji} ${t.title}</a></h2>
        <ul>${t.formulas.map(f => `<li>${f}</li>`).join('')}</ul>
        <details><summary>⚠️ Galtiyan (traps)</summary><ul>${t.traps.map(f => `<li>${f}</li>`).join('')}</ul></details></section>`).join('')}`;
    window.scrollTo(0, 0);
  }

  // ---------- router ----------
  function route() {
    const h = location.hash.replace(/^#/, '');
    if (h.startsWith('/topic/')) { const id = h.slice(7); renderSidebar(id); renderTopic(id); }
    else if (h === '/revision') { renderSidebar(); renderRevision(); }
    else if (h === '' || h === '/') { renderSidebar(); renderHome(); }
    // in-page anchors (#learn etc.) are handled by the tab click handler
  }
  window.addEventListener('hashchange', route);
  route();
})();
