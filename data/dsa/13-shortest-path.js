addTopic({
  id: 'shortest-path', subject: 'dsa', order: 13, group: 'Graphs', emoji: '🛣️',
  title: 'Shortest Path: Dijkstra & Bellman-Ford',
  tagline: 'Ghar se school ka sabse chhota raasta, Google Maps ki tarah',
  story: `<p>Beta, tumhe ghar (S) se mele (D) jaana hai. Kai raaste hain, har sadak ki alag doori. Google Maps kaise batata hai ki <b>sabse chhota</b> raasta kaun sa hai?</p>
  <p>Ek samajhdaar musafir ki tarah: "Abhi tak jo jagah <b>sabse paas</b> pakki pata hai, wahan pahuncho, aur wahan se aage ki sadakein dekho. Kisi jagah ka naya chhota raasta mila? Note kar lo." Yeh hai <b>Dijkstra</b> ka algorithm. Bas ek shart: koi sadak <b>negative</b> lambai ki nahi honi chahiye (jaise koi sadak chalne par paise de de!). Negative ho toh <b>Bellman-Ford</b> bulao.</p>`,
  sections: [
    {
      title: 'Relaxation: sabka dil yahi hai',
      html: `<p>Har vertex v ke liye <b>dist[v]</b> = ab tak ka sabse chhota jaana-pehchaana raasta (shuru mein ∞, source par 0). Edge u → v (weight w) ko <b>relax</b> karna matlab:</p>
<pre><code>if dist[u] + w &lt; dist[v]:
    dist[v] = dist[u] + w       # u se hoke jaana sasta pada!
    parent[v] = u</code></pre>
<div class="kid">"Kya u ke raaste se v tak jaana abhi ke raaste se chhota hai? Haan toh update." Saare shortest path algorithms bas yeh decide karte hain ki <b>kis order mein</b> edges relax karni hain.</div>`
    },
    {
      title: 'Dijkstra: sabse paas wala pakka karo (greedy)',
      html: `${drawGraph([['S', 50, 110], ['A', 200, 40], ['B', 200, 180], ['C', 350, 110], ['D', 480, 110]], [[0, 1, 4, true], [0, 2, 1, true], [2, 1, 2, true], [1, 3, 1, true], [2, 3, 5, true], [3, 4, 3, true]], 530, 220, 'Directed weighted graph. Source = S.')}
<pre><code>import heapq
def dijkstra(g, s):              # g[u] = [(v, w), ...]
    dist = {v: float('inf') for v in g}
    dist[s] = 0
    pq = [(0, s)]                # min-heap of (distance, vertex)
    while pq:
        d, u = heapq.heappop(pq)
        if d &gt; dist[u]:
            continue             # purani entry, ignore
        for v, w in g[u]:
            if d + w &lt; dist[v]:  # relax
                dist[v] = d + w
                heapq.heappush(pq, (dist[v], v))
    return dist</code></pre>
<div class="stepper" data-id="dij"></div>
<div class="remember">Dijkstra: <b>non-negative weights</b> zaroori. Ek baar vertex heap se nikla (finalize hua) toh uska dist pakka. Negative edge is "pakka" ko jhootha bana deti hai.</div>
<div class="tablewrap"><table class="t">
<tr><th>Implementation</th><th>Time</th></tr>
<tr><td>Simple array (har baar min dhoondho)</td><td>O(V²): dense graph ke liye achha</td></tr>
<tr><td>Binary heap</td><td><b>O((V + E) log V)</b></td></tr>
<tr><td>Fibonacci heap</td><td>O(E + V log V)</td></tr>
</table></div>`
    },
    {
      title: 'Negative edge par Dijkstra kyun fail hota hai',
      html: `${drawGraph([['S', 60, 100], ['A', 260, 40], ['B', 260, 170]], [[0, 1, 2, true], [0, 2, 3, true], [2, 1, -2, true]], 340, 210, 'S→A = 2, S→B = 3, B→A = −2.')}
<p>Dijkstra: S se A (2) aur B (3). Sabse paas A → <b>A = 2 pakka</b>. Phir B nikla, B → A = 3 + (−2) = 1 &lt; 2... par A toh pehle hi "pakka" ho chuka! Sahi answer <b>1</b> hai, Dijkstra ka greedy faisla galat tha.</p>`
    },
    {
      title: 'Bellman-Ford: sab edges, V−1 baar',
      html: `<p>Seedha-saada aur himmat wala: <b>saari edges ko V − 1 baar relax karo</b>. Kyun V−1? Kisi bhi shortest path mein zyada se zyada V−1 edges hoti hain (cycle nahi), aur har round kam se kam ek aur edge sahi kar deta hai.</p>
<pre><code>def bellman_ford(V, edges, s):        # edges = [(u, v, w), ...]
    dist = [float('inf')] * V
    dist[s] = 0
    for _ in range(V - 1):
        for u, v, w in edges:
            if dist[u] + w &lt; dist[v]:
                dist[v] = dist[u] + w
    for u, v, w in edges:              # V-th round: phir bhi update?
        if dist[u] + w &lt; dist[v]:
            return "NEGATIVE CYCLE!"
    return dist</code></pre>
<ul><li>Time <b>O(V · E)</b>. Negative edges ✔. Negative cycle <b>detect</b> karta hai (V-th round mein bhi kuch badla → cycle).</li>
<li>Negative cycle ho toh shortest path define hi nahi (chakkar lagaate jao, cost ghat-ti jaayegi).</li></ul>`
    },
    {
      title: 'Kaun sa algorithm kab (master table)',
      html: `<div class="tablewrap"><table class="t">
<tr><th>Situation</th><th>Algorithm</th><th>Time</th></tr>
<tr><td>Unweighted (ya sab weights barabar)</td><td><b>BFS</b></td><td>O(V + E)</td></tr>
<tr><td>Non-negative weights, ek source</td><td><b>Dijkstra</b></td><td>O((V+E) log V)</td></tr>
<tr><td>Negative weights, ek source</td><td><b>Bellman-Ford</b></td><td>O(VE)</td></tr>
<tr><td>DAG (negative bhi chalega)</td><td>Topological order mein relax</td><td>O(V + E)</td></tr>
<tr><td>Saare pairs (all-pairs)</td><td><b>Floyd-Warshall</b>: dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]) for every k</td><td>O(V³)</td></tr>
</table></div>
<div class="kid">Floyd-Warshall ka idea: "Kya i se j jaate waqt k se hoke jaana sasta hai?" Har k ke liye poori table update. Teen nested loops, <b>k sabse bahar</b>.</div>`
    }
  ],
  steppers: {
    dij: {
      title: 'Dijkstra from S. Boxes = dist[S, A, B, C, D]. Hara = pakka (finalized).',
      frames: [
        { arr: [0, '∞', '∞', '∞', '∞'], labels: ['S', 'A', 'B', 'C', 'D'], note: 'Shuru: dist(S) = 0, baaki ∞.' },
        { arr: [0, 4, 1, '∞', '∞'], labels: ['S', 'A', 'B', 'C', 'D'], done: [0], hl: [1, 2], note: 'S pakka (0). Relax S→A: 4, S→B: 1.' },
        { arr: [0, 3, 1, 6, '∞'], labels: ['S', 'A', 'B', 'C', 'D'], done: [0, 2], hl: [1, 3], note: 'Sabse chhota B (1) → pakka. B→A: 1+2 = 3 &lt; 4 → update! B→C: 1+5 = 6.' },
        { arr: [0, 3, 1, 4, '∞'], labels: ['S', 'A', 'B', 'C', 'D'], done: [0, 1, 2], hl: [3], note: 'Sabse chhota A (3) → pakka. A→C: 3+1 = 4 &lt; 6 → update!' },
        { arr: [0, 3, 1, 4, 7], labels: ['S', 'A', 'B', 'C', 'D'], done: [0, 1, 2, 3], hl: [4], note: 'C (4) → pakka. C→D: 4+3 = 7.' },
        { arr: [0, 3, 1, 4, 7], labels: ['S', 'A', 'B', 'C', 'D'], done: [0, 1, 2, 3, 4], note: 'D (7) pakka. <b>Finalize order: S, B, A, C, D</b>. Raasta S→B→A→C→D = 7.' }
      ]
    }
  },
  formulas: [
    'Relax: <b>if dist[u] + w &lt; dist[v]: dist[v] = dist[u] + w</b>.',
    'Dijkstra: <b>non-negative</b> weights, greedy, O((V+E) log V) heap / O(V²) array.',
    'Bellman-Ford: <b>V − 1</b> rounds, O(VE), negative edges ✔, negative cycle detect ✔.',
    'Unweighted → BFS. DAG → topological order + relax, O(V+E).',
    'Floyd-Warshall: all pairs, O(V³), loop order <b>k, i, j</b>.',
    'Negative cycle reachable ho → shortest path undefined.'
  ],
  traps: [
    'Dijkstra negative edge par galat answer de sakta hai (negative cycle na bhi ho tab bhi).',
    'Saare weights mein constant jodne se shortest <b>path</b> badal sakta hai (zyada edges wale raaste ko zyada penalty). Constant se <b>guna</b> karne par path nahi badalta.',
    'Bellman-Ford mein rounds = V − 1, E nahi.',
    'Dijkstra ka finalize order ≠ BFS order. Distance ke hisaab se nikalta hai.'
  ],
  questions: [
    {
      type: 'nat', level: 'Easy',
      q: `Directed edges: S→A (4), S→B (1), B→A (2), A→C (1), B→C (5), C→D (3). S se D ki shortest distance?`,
      answer: 7,
      think: ['Dijkstra chalao ya saare raaste gin lo (chhota graph hai).'],
      steps: ['S→B→A = 3 (S→A seedha 4 se sasta)', 'A→C → 4 (B→C ke 6 se sasta)', 'C→D → 7'],
      trick: 'Chhote graph mein dist ki table banao: har vertex ke neeche ∞, 0 se shuru karke update.'
    },
    {
      type: 'mcq', level: 'Medium',
      q: 'Usi graph par (S→A 4, S→B 1, B→A 2, A→C 1, B→C 5, C→D 3) Dijkstra vertices ko kis order mein <b>finalize</b> karega?',
      options: ['S, A, B, C, D', 'S, B, A, C, D', 'S, B, C, A, D', 'S, A, C, B, D'],
      answer: 1,
      think: ['Har step par sabse chhoti current dist wala vertex nikalta hai.'],
      steps: ['S(0) → A=4, B=1', 'B(1) → A=3, C=6', 'A(3) → C=4', 'C(4) → D=7', 'D(7)', 'Order: S B A C D'],
      trick: 'Finalize order = final distances ka badhta order: 0, 1, 3, 4, 7.'
    },
    {
      type: 'mcq', level: 'Medium',
      q: 'Edges: S→A (2), S→B (3), B→A (−2). Dijkstra (finalized vertex ko dobara update nahi karta) S se A ki distance kya batayega, aur sahi answer kya hai?',
      options: ['Dijkstra 2, sahi 1', 'Dijkstra 1, sahi 1', 'Dijkstra 2, sahi 2', 'Dijkstra 3, sahi 1'],
      answer: 0,
      think: ['Dijkstra A ko pehle pakka karega kyunki 2 &lt; 3.', 'Baad mein B se sasta raasta milega par A band ho chuka.'],
      steps: ['Dijkstra: A = 2 finalize', 'B = 3, B→A = 1 → par A finalized, update nahi', 'Sahi: S→B→A = 3 − 2 = 1'],
      trick: 'Negative edge dikhi → Dijkstra par bharosa mat karo.'
    },
    {
      type: 'nat', level: 'Easy',
      q: '6 vertices wale graph par Bellman-Ford chalaya (negative cycle check ke alawa). Saari edges ko kitne <b>rounds</b> mein relax karega?',
      answer: 5,
      think: ['Shortest path mein max V − 1 edges.'],
      steps: ['V − 1 = 6 − 1 = 5'],
      trick: 'V−1 rounds, phir 1 extra round negative cycle check ke liye.'
    },
    {
      type: 'mcq', level: 'Easy',
      q: 'Binary heap ke saath Dijkstra ki time complexity?',
      options: ['O(V + E)', 'O(V²)', 'O((V + E) log V)', 'O(VE)'],
      answer: 2,
      think: ['Har vertex heap se nikalta hai (log V), har edge relax par heap update (log V).'],
      steps: ['V extract-min × log V', 'E decrease-key/push × log V', 'Total O((V + E) log V)'],
      trick: 'Heap → "× log V". Array → V².'
    },
    {
      type: 'msq', level: 'Medium',
      q: 'Graph mein kuch edges negative hain, par koi negative cycle nahi. Kaun se algorithms <b>sahi</b> shortest paths denge?',
      options: ['Bellman-Ford', 'Floyd-Warshall', 'Dijkstra', 'BFS'],
      answer: [0, 1],
      think: ['Kaun "pakka" ka greedy faisla nahi leta?'],
      steps: ['Bellman-Ford ✔', 'Floyd-Warshall ✔ (DP, saare raaste try)', 'Dijkstra ✘', 'BFS ✘ (weights dekhta hi nahi)'],
      trick: 'Negative ke dost: <b>Bellman aur Floyd</b>.'
    },
    {
      type: 'nat', level: 'Easy',
      q: 'dist[u] = 5, dist[v] = 9, edge u→v ka weight 3. Is edge ko relax karne ke baad dist[v] kya hoga?',
      answer: 8,
      think: ['Relax: dist[u] + w &lt; dist[v] ?'],
      steps: ['5 + 3 = 8 &lt; 9 → update', 'dist[v] = 8'],
      trick: 'Relax = "min(purana, naya)".'
    },
    {
      type: 'nat', level: 'Medium',
      q: `Output kya hoga?<pre><code>import heapq
g = {0: [(1, 4), (2, 1)], 1: [(3, 1)], 2: [(1, 2), (3, 5)], 3: []}
dist = [float('inf')] * 4
dist[0] = 0
pq = [(0, 0)]
while pq:
    d, u = heapq.heappop(pq)
    if d &gt; dist[u]:
        continue
    for v, w in g[u]:
        if d + w &lt; dist[v]:
            dist[v] = d + w
            heapq.heappush(pq, (dist[v], v))
print(dist[3])</code></pre>`,
      answer: 4,
      think: ['Yeh Dijkstra hai. 0 se 3 ka sabse chhota raasta dhoondho.'],
      steps: ['0→2 = 1', '2→1 = 3 (0→1 ke 4 se sasta)', '1→3 = 4 (2→3 ke 6 se sasta)', 'dist[3] = 4'],
      trick: 'Code pehchano (heapq + relax = Dijkstra), phir haath se graph solve karo.'
    }
  ]
});
