// Every lesson file calls addTopic({...}). Keeps content separate from app logic,
// so DBMS / Calculus / Logic can be added later as new files.
window.SUBJECTS = [
  { id: 'dsa', title: 'Programming, Data Structures & Algorithms', short: 'DS & Algo', ready: true },
  { id: 'dbms', title: 'DBMS & Warehousing', short: 'DBMS', ready: false },
  { id: 'calc', title: 'Calculus & Optimization', short: 'Calculus', ready: false },
  { id: 'logic', title: 'Logic (Propositional & Predicate)', short: 'Logic', ready: false }
];
window.TOPICS = [];
window.addTopic = function (t) { window.TOPICS.push(t); };

// Small helper to draw trees / graphs as SVG inside lesson text.
// nodes: [[label, x, y, cls?]], edges: [[from, to, weight?, directed?]]
window.drawGraph = function (nodes, edges, w, h, cap, opts) {
  opts = opts || {};
  const r = opts.r || 18;
  let s = `<div class="diagram"><svg viewBox="0 0 ${w} ${h}">`;
  s += `<defs><marker id="arrh" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto"><path d="M0,0 L9,3 L0,6" fill="#868e96"/></marker></defs>`;
  edges.forEach(([a, b, wt, dir]) => {
    const A = nodes[a], B = nodes[b];
    const dx = B[1] - A[1], dy = B[2] - A[2], L = Math.hypot(dx, dy) || 1;
    const x1 = A[1] + dx / L * r, y1 = A[2] + dy / L * r, x2 = B[1] - dx / L * (r + (dir ? 3 : 0)), y2 = B[2] - dy / L * (r + (dir ? 3 : 0));
    s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="ln" ${dir ? 'marker-end="url(#arrh)"' : ''}/>`;
    if (wt !== undefined && wt !== null) {
      const mx = (A[1] + B[1]) / 2, my = (A[2] + B[2]) / 2;
      s += `<rect x="${mx - 11}" y="${my - 10}" width="22" height="18" rx="4" fill="var(--panel)"/><text x="${mx}" y="${my + 4}" text-anchor="middle" font-size="13" font-weight="700" fill="#c92a2a">${wt}</text>`;
    }
  });
  nodes.forEach(([lab, x, y, cls]) => {
    s += `<circle cx="${x}" cy="${y}" r="${r}" class="${cls || 'box-a'}"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-weight="700" font-size="15">${lab}</text>`;
  });
  s += `</svg>${cap ? `<div class="cap">${cap}</div>` : ''}</div>`;
  return s;
};

// PYQ files call addPYQ(topicId, { trend: html, qs: [...] }).
// Each PYQ: { pyq: 'GATE DA 2025', type, level, q, options?, answer, think[], steps[], trick }
window.PYQ = {};
window.addPYQ = function (topicId, data) {
  const cur = window.PYQ[topicId] || { trend: '', qs: [] };
  if (data.trend) cur.trend += data.trend;
  cur.qs = cur.qs.concat(data.qs || []);
  window.PYQ[topicId] = cur;
};

// drawTree(['a', ['b', ['c'], null], ['e']], cap): binary tree from nested [label, left, right].
// Positions come from in-order rank, so left/right children are shown on the correct side.
window.drawTree = function (t, cap) {
  const nodes = [], edges = [];
  let rank = 0, depth = 0;
  (function walk(n, d, parent) {
    if (!n) return;
    const me = { lab: n[0], d };
    walk(n[1], d + 1, me);
    me.x = rank++;
    nodes.push(me);
    if (parent) edges.push([parent, me]);
    walk(n[2], d + 1, me);
    depth = Math.max(depth, d);
  })(t, 0, null);
  const gap = Math.max(34, Math.min(60, 560 / Math.max(rank, 1)));
  const w = rank * gap + 20, h = (depth + 1) * 56 + 10;
  const idx = new Map(nodes.map((n, i) => [n, i]));
  return drawGraph(nodes.map(n => [n.lab, n.x * gap + gap / 2 + 10, n.d * 56 + 28]),
    edges.map(([a, b]) => [idx.get(a), idx.get(b)]), w, h, cap, { r: 16 })
    .replace('<svg ', `<svg style="max-width:${Math.round(w * 0.85)}px" `);
};
