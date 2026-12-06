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
  questions: [
    {
      type: 'mcq', level: 'Easy',
      q: `Edges: A–B, A–C, B–D, C–D, C–E, D–F, E–F (undirected). A se BFS, padosi alphabetical order mein. Visit order?`,
      options: ['A B C D E F', 'A B D C E F', 'A C B E D F', 'A B C E D F'],
      answer: 0,
      think: ['Queue ka table banao. Level 0: A. Level 1: A ke padosi. Level 2: unke naye padosi...'],
      steps: ['A → queue [B, C]', 'B → D naya → [C, D]', 'C → E naya → [D, E]', 'D → F naya → [E, F]', 'Order: A B C D E F'],
      trick: 'BFS = levels. Level 1 = {B, C}, level 2 = {D, E}, level 3 = {F}. Har level alphabetical.'
    },
    {
      type: 'mcq', level: 'Medium',
      q: 'Same graph (A–B, A–C, B–D, C–D, C–E, D–F, E–F). A se <b>recursive DFS</b>, padosi alphabetical. Visit order?',
      options: ['A B C D E F', 'A B D C E F', 'A B D F E C', 'A C E F D B'],
      answer: 1,
      think: ['Har vertex par pehla unvisited padosi pakdo aur gehre jao.'],
      steps: ['A → B (pehla padosi)', 'B → D (A dekha)', 'D ke padosi: B, C, F → C', 'C ke padosi: A, D, E → E', 'E → F', 'Order: A B D C E F'],
      trick: 'DFS mein "abhi wale ka pehla naya padosi" — kabhi peeche wale ke padosi pehle mat lo.'
    },
    {
      type: 'nat', level: 'Easy',
      q: 'Same unweighted graph mein A se F ki shortest distance (edges ki ginti) kya hai?',
      answer: 3,
      think: ['Unweighted shortest path = BFS level.'],
      steps: ['Level 0: A; Level 1: B, C; Level 2: D, E; Level 3: F', 'dist(F) = 3 (jaise A–B–D–F)'],
      trick: 'BFS level = shortest edge count.'
    },
    {
      type: 'mcq', level: 'Easy',
      q: 'Adjacency list mein rakhe graph par BFS ki time complexity?',
      options: ['O(V)', 'O(E)', 'O(V + E)', 'O(V²)'],
      answer: 2,
      think: ['Har vertex ek baar queue mein, har edge (list entry) ek baar dekhi.'],
      steps: ['Vertices: O(V)', 'Adjacency lists total: O(E) (undirected mein 2E)', 'Total O(V + E)'],
      trick: 'List → V + E. Matrix → V² (har row poori scan).'
    },
    {
      type: 'msq', level: 'Medium',
      q: 'DAG edges: A→B, A→C, B→D, C→D. Kaun se valid <b>topological orders</b> hain?',
      options: ['A B C D', 'A C B D', 'B A C D', 'A B D C'],
      answer: [0, 1],
      think: ['Har edge u→v ke liye u pehle aana chahiye. Har option par har edge check karo.'],
      steps: ['A: A&lt;B, A&lt;C, B&lt;D, C&lt;D ✔', 'B: same ✔', 'C: B pehle, A baad → A→B toot gaya ✘', 'D: D pehle, C baad → C→D toot gaya ✘'],
      trick: 'Pehla hamesha in-degree 0 wala, aakhri hamesha out-degree 0 wala. Isse jaldi elimination.'
    },
    {
      type: 'mcq', level: 'Medium',
      q: 'Directed graph par DFS chalate waqt kaun si edge milne ka matlab hai ki graph mein <b>cycle</b> hai?',
      options: ['Tree edge', 'Back edge', 'Forward edge', 'Cross edge'],
      answer: 1,
      think: ['Cycle = kisi descendant se ancestor par wapas aana.'],
      steps: ['Back edge u→v: v abhi recursion stack par hai (ancestor)', 'v → ... → u (tree path) + u → v = cycle'],
      trick: '"Peeche (back) gaye = chakkar (cycle)".'
    },
    {
      type: 'nat', level: 'Medium',
      q: `Output kya hoga?<pre><code>g = {0: [1], 1: [0], 2: [3], 3: [2], 4: [], 5: [6], 6: [5]}
seen = set()
c = 0
for v in g:
    if v not in seen:
        c += 1
        stack = [v]
        while stack:
            u = stack.pop()
            if u in seen:
                continue
            seen.add(u)
            stack.extend(g[u])
print(c)</code></pre>`,
      answer: 4,
      think: ['Yeh code connected components gin raha hai (har naye start par c++).'],
      steps: ['Components: {0,1}, {2,3}, {4}, {5,6}', 'c = 4'],
      trick: 'Akela vertex (4) bhi ek component hai!'
    },
    {
      type: 'msq', level: 'Easy',
      q: 'Kaun se statements sahi hain?',
      options: ['BFS queue use karta hai', 'BFS unweighted graph mein shortest path deta hai', 'DFS stack (ya recursion) use karta hai', 'BFS weighted graph mein bhi hamesha shortest path deta hai'],
      answer: [0, 1, 2],
      think: ['Weighted mein kam edges wala raasta zaroori nahi ki kam weight wala ho.'],
      steps: ['A ✔', 'B ✔', 'C ✔', 'D ✘ (A–B weight 10, A–C–B weights 1+1 → BFS galat)'],
      trick: 'Weights aaye → Dijkstra / Bellman-Ford.'
    }
  ]
});
