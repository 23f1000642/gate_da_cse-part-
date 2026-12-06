addTopic({
  id: 'traversals', subject: 'dsa', order: 12, group: 'Graphs', emoji: '🧭',
  title: 'Graph Traversals: BFS & DFS',
  tagline: 'Talaab ki lehrein (BFS) aur bhool-bhulaiya ka explorer (DFS)',
  story: `<p>Beta, talaab mein ek patthar phenko. Lehrein <b>gol-gol</b> phailti hain: pehle paas wala ghera, phir uske bahar wala, phir aur bahar. Har ghera ek "level" hai. Yahi hai <b>BFS (Breadth First Search)</b>: pehle saare padosi, phir padosiyon ke padosi.</p>
  <p>Ab socho tum ek <b>bhool-bhulaiya (maze)</b> mein ho. Tum ek raasta pakadte ho aur <b>jitna gehra ja sako jaate ho</b>. Deewar aayi? <b>Wapas peeche</b> aao (backtrack) aur doosra raasta try karo. Yeh hai <b>DFS (Depth First Search)</b>. BFS ko <b>queue</b> chahiye, DFS ko <b>stack</b> (ya recursion).</p>`,
  sections: [
    {
      title: 'BFS: level by level, queue ke saath',
      html: `${drawGraph([['A', 60, 100], ['B', 180, 40], ['C', 180, 160], ['D', 310, 100], ['E', 310, 200], ['F', 440, 140]], [[0, 1], [0, 2], [1, 3], [2, 3], [2, 4], [3, 5], [4, 5]], 500, 230, 'Example graph. Padosi alphabetical order mein lenge.')}
<pre><code>from collections import deque

def bfs(g, s):
    dist = {s: 0}
    order = []
    q = deque([s])
    while q:
        u = q.popleft()
        order.append(u)
        for v in g[u]:
            if v not in dist:          # pehli baar dekha → mark + queue
                dist[v] = dist[u] + 1
                q.append(v)
    return order, dist</code></pre>
<div class="stepper" data-id="bfs"></div>
<div class="remember">BFS <b>unweighted</b> graph mein source se har vertex ki <b>shortest distance (edges ki ginti)</b> deta hai. Vertex ko queue mein <b>daalte waqt</b> visited mark karo, nikaalte waqt nahi (warna duplicate entries).</div>`
    },
    {
      title: 'DFS: jitna gehra ja sako, phir wapas',
      html: `<pre><code>def dfs(g, u, seen, order):
    seen.add(u)
    order.append(u)
    for v in g[u]:
        if v not in seen:
            dfs(g, v, seen, order)     # gehre jao
    # yahan pahunche matlab u "finish" ho gaya (backtrack)</code></pre>
<p>Upar wale graph par A se DFS (alphabetical): <b>A → B → D → C → E → F</b>. A se B gaye, B se D, D ke padosi B (dekha hua), C → C par gaye, C se E, E se F. Phir sab wapas.</p>
<div class="diagram"><svg viewBox="0 0 500 90">
 ${['A', 'B', 'D', 'C', 'E', 'F'].map((c, i) => `<circle cx="${40 + i * 80}" cy="40" r="18" class="box-a"/><text x="${40 + i * 80}" y="45" text-anchor="middle" font-weight="700">${c}</text>${i < 5 ? `<path d="M${58 + i * 80},40 L${102 + i * 80},40" class="ln-a"/>` : ''}<text x="${40 + i * 80}" y="80" text-anchor="middle" class="small">d=${i + 1}</text>`).join('')}
</svg><div class="cap">DFS mein raasta ek lambi line jaisa (gehraai), BFS mein lehron jaisa (chaudai).</div></div>
<h3>Discovery / Finish time aur edge types (directed graph)</h3>
<p>DFS har vertex par do time likhta hai: <b>d[u]</b> (pehli baar aaye) aur <b>f[u]</b> (saare bachche khatam). Interval [d, f] ya toh ek-doosre ke andar hote hain ya bilkul alag (parenthesis theorem).</p>
<div class="tablewrap"><table class="t">
<tr><th>Edge u → v</th><th>Matlab</th></tr>
<tr><td>Tree edge</td><td>v pehli baar isi edge se mila</td></tr>
<tr><td><b>Back edge</b></td><td>v, u ka ancestor hai (abhi stack par) → <b>CYCLE!</b></td></tr>
<tr><td>Forward edge</td><td>v, u ka descendant (pehle hi finish)</td></tr>
<tr><td>Cross edge</td><td>Baaki sab (alag branch)</td></tr>
</table></div>
<div class="kid">Undirected graph ke DFS mein sirf <b>tree</b> aur <b>back</b> edges hoti hain. Forward/cross nahi.</div>`
    },
    {
      title: 'BFS vs DFS: kab kaun',
      html: `<div class="tablewrap"><table class="t">
<tr><th></th><th>BFS</th><th>DFS</th></tr>
<tr><td>Data structure</td><td>Queue</td><td>Stack / recursion</td></tr>
<tr><td>Time (adj list)</td><td>O(V + E)</td><td>O(V + E)</td></tr>
<tr><td>Time (adj matrix)</td><td>O(V²)</td><td>O(V²)</td></tr>
<tr><td>Shortest path (unweighted)</td><td><b>✔</b></td><td>✘</td></tr>
<tr><td>Cycle detection</td><td>✔ (undirected)</td><td>✔ (back edge)</td></tr>
<tr><td>Topological sort</td><td>✔ (Kahn's, in-degree)</td><td>✔ (finish time ulta)</td></tr>
<tr><td>Connected components</td><td>✔</td><td>✔</td></tr>
<tr><td>Bipartite check</td><td>✔ (level colouring)</td><td>✔</td></tr>
</table></div>`
    },
    {
      title: 'Topological Sort (DAG ka kaam ka order)',
      html: `<p>Subah taiyaar hona: <b>kachcha (underwear) → pant → belt</b>, aur <b>shirt → tie</b>. Pant se pehle kachcha zaroori! Topological sort aisa order deta hai jismein har edge u → v ke liye <b>u pehle aaye</b>. Sirf <b>DAG</b> (directed, bina cycle) mein possible.</p>
${drawGraph([['A', 60, 60], ['B', 200, 30], ['C', 200, 120], ['D', 340, 75]], [[0, 1, null, true], [0, 2, null, true], [1, 3, null, true], [2, 3, null, true]], 400, 150, 'Valid orders: A B C D aur A C B D. (D hamesha aakhir, A hamesha pehle.)')}
<h3>Kahn's algorithm (BFS style)</h3>
<ol><li>Saare vertices ki in-degree nikaalo.</li><li>In-degree 0 wale queue mein daalo.</li><li>Queue se nikaalo, output karo, uske padosiyon ki in-degree −1 karo; jo 0 ho jaaye queue mein daalo.</li><li>Agar saare output nahi hue → graph mein cycle hai.</li></ol>
<p><b>DFS style</b>: DFS chalao, jo vertex <b>finish</b> ho use list ke <b>aage</b> jodo (finish time ka ulta order).</p>`
    }
  ],
  steppers: {
    bfs: {
      title: 'BFS from A: boxes = queue (left = front). Neeche visit order.',
      frames: [
        { arr: ['A'], labels: ['front'], note: 'Shuru: queue = [A], dist(A) = 0' },
        { arr: ['B', 'C'], note: 'A nikala (visit #1). Padosi B, C naye → queue. dist = 1' },
        { arr: ['C', 'D'], note: 'B nikala (#2). Padosi A (dekha), D naya → queue. dist(D) = 2' },
        { arr: ['D', 'E'], note: 'C nikala (#3). A, D dekhe hue. E naya → dist(E) = 2' },
        { arr: ['E', 'F'], note: 'D nikala (#4). F naya → dist(F) = 3' },
        { arr: ['F'], note: 'E nikala (#5). C, F dekhe hue.' },
        { arr: ['·'], note: 'F nikala (#6). Queue khaali. <b>BFS order: A B C D E F</b>. dist(F) = 3' }
      ]
    }
  },
  formulas: [
    '<b>BFS = Queue, DFS = Stack</b>. Dono O(V + E) list par, O(V²) matrix par.',
    'BFS → unweighted shortest path. Visited mark <b>queue mein daalte waqt</b>.',
    'Directed DFS mein <b>back edge ⇔ cycle</b>.',
    'Undirected DFS: sirf tree + back edges.',
    'Topological sort sirf <b>DAG</b> mein. Kahn (in-degree 0) ya DFS finish ka ulta.',
    'Components ginne ho: har unvisited vertex se BFS/DFS shuru karo, count++.'
  ],
  traps: [
    'Traversal order padosiyon ke order par depend karta hai (alphabetical? list order?). Question padho.',
    'BFS weighted graph mein shortest path nahi deta (Dijkstra chahiye).',
    'DFS order ≠ preorder of BFS tree. Dono alag.',
    'Ek DAG ke kai valid topological orders ho sakte hain.'
  ],
  questions: []
});
