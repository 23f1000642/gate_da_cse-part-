addTopic({
  id: 'graph-theory', subject: 'dsa', order: 11, group: 'Graphs', emoji: '🗺️',
  title: 'Graph Theory: Introduction',
  tagline: 'Sheher aur sadakein: vertices, edges, degree, representation',
  story: `<p>Beta, India ka naksha (map) socho. <b>Sheher</b> hain (Delhi, Mumbai, Nagpur...) aur unke beech <b>sadakein</b>. Kuch sadakein <b>one-way</b> hain, kuch dono taraf. Har sadak ki ek <b>lambai (km)</b> hai.</p>
  <p>Bas, yahi graph hai! Sheher = <b>vertex (node)</b>, sadak = <b>edge</b>. One-way = <b>directed</b>, lambai = <b>weight</b>. Facebook dosti, Google Maps, internet, sab graph hain. Tree bhi ek khaas graph hai jismein koi gol chakkar (cycle) nahi.</p>`,
  sections: [
    {
      title: 'Graph ke basic shabd',
      html: `${drawGraph([['A', 80, 50], ['B', 230, 40], ['C', 160, 150], ['D', 320, 140], ['E', 450, 70], ['F', 470, 170]], [[0, 1], [0, 2], [1, 2], [1, 3], [2, 3], [4, 5]], 540, 200, 'Undirected graph: 6 vertices, 6 edges, 2 connected components ({A,B,C,D} aur {E,F}).')}
<div class="tablewrap"><table class="t">
<tr><th>Shabd</th><th>Matlab</th><th>Upar ke graph mein</th></tr>
<tr><td>G = (V, E)</td><td>Vertices ka set, edges ka set</td><td>|V| = 6, |E| = 6</td></tr>
<tr><td>Degree</td><td>Vertex se judi edges</td><td>deg(B) = 3, deg(E) = 1</td></tr>
<tr><td>Path</td><td>Edges se jude vertices ki line</td><td>A → B → D</td></tr>
<tr><td>Cycle</td><td>Path jo wahin wapas aaye</td><td>A → B → C → A</td></tr>
<tr><td>Connected</td><td>Har vertex se har vertex tak raasta</td><td>Poora graph nahi (E, F alag)</td></tr>
<tr><td>Component</td><td>Juda hua tukda</td><td>2 components</td></tr>
</table></div>
<p><b>Directed graph</b> mein edge ka teer hota hai (u → v). Wahan <b>in-degree</b> (aane wale teer) aur <b>out-degree</b> (jaane wale) alag ginte hain. <b>Weighted</b> graph mein har edge par number (cost/distance).</p>`
    },
    {
      title: 'Handshaking Lemma (haath milaana)',
      html: `<p>Party mein sab log haath milaate hain. Har haath milaane mein <b>do</b> haath lagte hain. Toh sabke haath milaane ki ginti jodo = 2 × (kitne handshakes).</p>
<div class="remember"><b>Σ deg(v) = 2|E|</b> (undirected). Directed mein: Σ in-degree = Σ out-degree = |E|.</div>
<p>Natija: <b>odd degree wale vertices ki ginti hamesha even</b> hoti hai. (Kyunki total even hai.)</p>
<div class="kid">Agar koi bole "5 logon ki party mein sabne exactly 3 logon se haath milaaya" → 5 × 3 = 15, odd hai, 2|E| odd nahi ho sakta → aisa ho hi nahi sakta!</div>`
    },
    {
      title: 'Khaas graphs aur unke formulas',
      html: `<div class="tablewrap"><table class="t">
<tr><th>Graph</th><th>Pehchaan</th><th>Formula</th></tr>
<tr><td>Complete Kₙ</td><td>Har jodi ke beech edge</td><td>Edges = <b>n(n−1)/2</b>, har degree n−1</td></tr>
<tr><td>Simple directed (max)</td><td>Har ordered jodi</td><td>Edges = n(n−1)</td></tr>
<tr><td><b>Tree</b></td><td>Connected + koi cycle nahi</td><td>Edges = <b>n − 1</b>. Do vertices ke beech exactly ek raasta.</td></tr>
<tr><td>Forest</td><td>Kai trees (k components)</td><td>Edges = n − k</td></tr>
<tr><td>DAG</td><td>Directed, koi cycle nahi</td><td>Topological order hota hai</td></tr>
<tr><td>Bipartite</td><td>Vertices do group mein, edges sirf group ke beech</td><td>Odd cycle nahi hoti</td></tr>
</table></div>
<p>Connected graph mein kam se kam <b>n − 1</b> edges. n vertices, k components ke liye kam se kam <b>n − k</b> edges.</p>
<p>Simple undirected graphs ki ginti (n labelled vertices): har possible edge ho ya na ho → <b>2^(n(n−1)/2)</b>.</p>`
    },
    {
      title: 'Graph ko computer mein kaise rakhein',
      html: `${drawGraph([['0', 80, 50], ['1', 220, 50], ['2', 80, 150], ['3', 220, 150]], [[0, 1], [0, 2], [1, 2], [2, 3]], 300, 190)}
<div class="tablewrap"><table class="t">
<tr><th>Adjacency Matrix</th><th>Adjacency List</th></tr>
<tr><td><pre><code>   0 1 2 3
0 [0 1 1 0]
1 [1 0 1 0]
2 [1 1 0 1]
3 [0 0 1 0]</code></pre></td>
<td><pre><code>g = {
  0: [1, 2],
  1: [0, 2],
  2: [0, 1, 3],
  3: [2]
}</code></pre></td></tr>
<tr><td>Space <b>O(V²)</b></td><td>Space <b>O(V + E)</b></td></tr>
<tr><td>"u-v edge hai?" → <b>O(1)</b></td><td>O(deg(u))</td></tr>
<tr><td>Saare padosi → O(V)</td><td>O(deg(u))</td></tr>
<tr><td><b>Dense</b> graph ke liye achha</td><td><b>Sparse</b> graph ke liye achha (zyada tar real graphs)</td></tr>
</table></div>
<div class="kid">Undirected matrix <b>symmetric</b> hoti hai (A[i][j] = A[j][i]). Matrix ki har row ka sum = us vertex ki degree. Adjacency list mein total entries = 2|E| (undirected).</div>`
    }
  ],
  formulas: [
    '<b>Σ deg = 2|E|</b>. Odd-degree vertices ki ginti even.',
    'Kₙ edges = <b>n(n−1)/2</b>. Directed max = n(n−1).',
    'Tree: <b>n − 1</b> edges, connected, acyclic. Forest with k trees: n − k edges.',
    'Adjacency matrix O(V²) space, list O(V + E).',
    'Matrix: edge check O(1). List: neighbours iterate O(deg).',
    'Labelled simple graphs on n vertices: 2^(n(n−1)/2).'
  ],
  traps: [
    'Directed graph mein ek edge ek in-degree aur ek out-degree deti hai, 2 degree "haath" nahi.',
    'n − 1 edges hone se tree nahi banta (connected bhi hona chahiye / ya acyclic).',
    'Adjacency list mein undirected edge do baar likhi jaati hai.',
    'Self-loop degree mein 2 jodta hai (undirected).'
  ],
  questions: [
    {
      type: 'nat', level: 'Easy',
      q: 'Ek undirected graph ke vertices ki degrees hain 3, 3, 2, 2, 2. Graph mein kitni edges hain?',
      answer: 6,
      think: ['Handshaking lemma: Σ deg = 2|E|.'],
      steps: ['Σ deg = 3+3+2+2+2 = 12', '|E| = 12 / 2 = 6'],
      trick: 'Degrees jodo, 2 se bhaag do.'
    },
    {
      type: 'nat', level: 'Easy',
      q: 'Complete graph K₆ mein kitni edges hain?',
      answer: 15,
      think: ['Har do vertices ke beech ek edge = kitni jodiyan?'],
      steps: ['C(6, 2) = 6 × 5 / 2 = 15'],
      trick: 'Kₙ = nC2.'
    },
    {
      type: 'nat', level: 'Medium',
      q: 'Ek undirected graph mein 10 vertices hain, koi cycle nahi hai, aur 3 connected components hain. Kitni edges hain?',
      answer: 7,
      think: ['Cycle nahi + components = forest. Har component ek tree.'],
      steps: ['Tree with nᵢ vertices → nᵢ − 1 edges', 'Total = Σ(nᵢ − 1) = n − k = 10 − 3 = 7'],
      trick: 'Forest edges = vertices − components.'
    },
    {
      type: 'mcq', level: 'Easy',
      q: 'Kisi bhi undirected graph mein <b>odd degree</b> wale vertices ki ginti hamesha:',
      options: ['Odd hoti hai', 'Even hoti hai', 'Zero hoti hai', 'Kuch bhi ho sakti hai'],
      answer: 1,
      think: ['Σ deg = 2|E| = even.', 'Even vertices ka sum even. Bacha hua odd degrees ka sum bhi even hona chahiye.'],
      steps: ['Odd numbers ka sum even tabhi jab unki ginti even ho', 'Toh odd-degree vertices even number mein'],
      trick: 'Isse "aisa graph possible hai kya?" wale questions 5 second mein.'
    },
    {
      type: 'mcq', level: 'Easy',
      q: '1 lakh vertices aur 3 lakh edges wala graph (sparse) hai. Kaun sa representation kam memory lega?',
      options: ['Adjacency matrix', 'Adjacency list', 'Dono barabar', 'Pata nahi chal sakta'],
      answer: 1,
      think: ['Matrix V² jagah leti hai chahe edges kam hon.'],
      steps: ['Matrix: (10⁵)² = 10¹⁰ cells', 'List: V + 2E ≈ 7 × 10⁵ entries', 'List bahut kam'],
      trick: 'Sparse → List. Dense / edge check zyada → Matrix.'
    },
    {
      type: 'nat', level: 'Easy',
      q: '5 vertices par <b>simple directed</b> graph (self-loop nahi, ek direction mein ek hi edge) mein maximum kitni edges ho sakti hain?',
      answer: 20,
      think: ['Har ordered jodi (u, v), u ≠ v, ek edge ho sakti hai.'],
      steps: ['n(n − 1) = 5 × 4 = 20'],
      trick: 'Undirected max = n(n−1)/2, directed max = n(n−1).'
    },
    {
      type: 'msq', level: 'Medium',
      q: 'n vertices wale <b>tree</b> ke baare mein kaun se statements sahi hain?',
      options: ['Exactly n − 1 edges', 'Koi bhi ek nayi edge jodne par exactly ek cycle banti hai', 'Do vertices ke beech exactly ek simple path', 'Har tree mein exactly ek leaf hoti hai'],
      answer: [0, 1, 2],
      think: ['Tree = connected + acyclic. Iske saare equivalent forms yaad karo.'],
      steps: ['A ✔', 'B ✔ (pehle se ek raasta tha, nayi edge doosra raasta → ek cycle)', 'C ✔', 'D ✘ (n ≥ 2 par kam se kam 2 leaves)'],
      trick: 'Tree ke 3 roop: connected + n−1 edges, acyclic + n−1 edges, har jodi mein unique path.'
    },
    {
      type: 'nat', level: 'Easy',
      q: `Output kya hoga?<pre><code>g = {0: [1, 2], 1: [0, 2], 2: [0, 1, 3], 3: [2]}
print(sum(len(v) for v in g.values()) // 2)</code></pre>`,
      answer: 4,
      think: ['Yeh undirected adjacency list hai. len(v) = degree.', 'Σ deg / 2 = edges.'],
      steps: ['Degrees: 2, 2, 3, 1 → sum 8', '8 // 2 = 4'],
      trick: 'Code bhi handshaking lemma hi hai!'
    }
  ]
});
