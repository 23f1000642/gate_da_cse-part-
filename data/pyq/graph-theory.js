addPYQ('graph-theory', {
  trend: `<p><b>Graph theory basics ke 40 objective PYQs (1993–2026)</b>. DA syllabus mein "introduction to graph theory" hai, toh sirf basics: degree, edges ginna, components, trees/forest, cut vertex/bridge, adjacency matrix, bipartite. Coloring aur isomorphism jaise gehre topics chhod diye.</p>
<div class="tablewrap"><table class="t">
<tr><th>Pattern</th><th>Kitni baar</th><th>Example PYQs</th></tr>
<tr><td><b>Degree sum / handshake</b> (vertices nikalo, degree sequence possible hai ya nahi)</td><td>11</td><td>CSE 2026, 2017, 2014, 2013, 2010 (×2), 2009, 2003, IT 2004, 2006 (×2)</td></tr>
<tr><td><b>Edges ginna</b> (max edges, disconnected, bipartite, forest, grid)</td><td>9</td><td>CSE 2022, 2014 (×3), 2002, 1995, 1993, IT 2004, 2019</td></tr>
<tr><td><b>Components / cut vertex / bridge</b></td><td>6</td><td>CSE 2015, 2014, 2006, 2003, 1999, 1997</td></tr>
<tr><td><b>Adjacency matrix ki powers</b> (A², A³, trace)</td><td>4</td><td>CSE 2024, 2022 (×2), 2021</td></tr>
<tr><td>Bipartite, Euler, spanning trees, independent set</td><td>10</td><td>CSE 2026, 2024 (×2), 2007, 2005, IT 2005, 2006, 2007, 2008 (×2)</td></tr>
</table></div>
<div class="remember"><b>Handshake lemma</b>: Σ degree = 2|E|. Isse niklta hai: odd degree wale vertices hamesha even sankhya mein.</div>
<div class="remember">Edges ke formule: simple graph max = n(n − 1)/2. Tree = n − 1. Forest with k components = n − k. Bipartite max = ⌊n/2⌋·⌈n/2⌉ = n²/4. Disconnected max = (n − 1)(n − 2)/2 (K<sub>n−1</sub> + ek akela vertex).</div>
<div class="remember">Adjacency matrix: (A<sup>k</sup>)<sub>ij</sub> = i se j tak length k ki walks. A² ka diagonal = degree. trace(A³)/6 = triangles.</div>`,
  qs: [
    {
      pyq: 'GATE CSE 2026', type: 'msq', level: 'Easy',
      q: `An undirected, unweighted, simple graph G(V, E) is said to be 2-colorable if there exists a function c : V → {0, 1} such that for every (u, v) ∈ E, c(u) ≠ c(v).<br>Which of the following statements about 2-colorable graphs is/are true?`,
      options: ['If G is 2-colorable, then G may contain cycles of odd length', 'If G is 2-colorable, then G may contain cycles of even length', 'An optimal algorithm for testing whether G is 2-colorable runs in time Θ(|V| + |E|), if G is represented as an adjacency list', 'An optimal algorithm for testing whether G is 2-colorable runs in time Θ(|E| log |V|), if G is represented as an adjacency list'],
      answer: [1, 2],
      think: ['2-colorable = <b>bipartite</b>. Cycle pe chalte hue rang 0, 1, 0, 1… badalta hai. Wapas pahunchne ke liye steps even hone chahiye.', 'Test kaise karein? BFS se level ke hisaab se rang do, aur check karo koi edge same rang pe toh nahi.'],
      steps: ['Odd cycle: 0, 1, 0 phir pehle vertex (0) se juda → same rang. Not possible. A galat.', 'Even cycle (square): 0, 1, 0, 1 chalta hai. B sahi.', 'BFS coloring = O(V + E), aur har vertex/edge dekhna hi padega toh ye optimal hai. C sahi, D galat.', 'Answer = <b>B, C</b>'],
      trick: 'Bipartite ⇔ koi odd cycle nahi. Test = BFS/DFS = linear time.'
    },
    {
      pyq: 'GATE CSE 2026', type: 'mcq', level: 'Medium',
      q: `Let G(V, E) be a simple, undirected graph. A vertex cover of G is a subset V' ⊆ V such that for every (u, v) ∈ E, u ∈ V' or v ∈ V'. Let the size of the smallest vertex cover in G be k. Let S be any vertex cover of size k.<br>For a vertex v ∈ V, which of the following constraints will always ensure that v ∈ S?`,
      options: ['The degree of v is at least k + 1', 'The vertex v is on a path of length k + 1', 'The vertex v is on a cycle of length k + 1', 'The vertex v is a part of a clique of size k'],
      answer: 0,
      think: ['Ulta socho: maan lo v cover mein <b>nahi</b> hai. Toh v ke har edge ko doosre end se cover karna padega.'],
      steps: ['v ∉ S → v ke saare neighbours S mein hone chahiye.', 'Degree ≥ k + 1 → S mein ≥ k + 1 vertices. Par |S| = k. Contradiction. Toh v ∈ S pakka. A sahi.', 'B, C, D: ek path/cycle/clique mein kisi bhi ek vertex ko chhod sakte hain (clique of size k mein k − 1 vertices kaafi hain). Pakka nahi.', 'Answer = <b>A</b>'],
      trick: '"Hamesha andar hoga" wale sawal: maan lo bahar hai, aur ginti mein contradiction dhoondho.'
    },
    {
      pyq: 'GATE CSE 2024', type: 'mcq', level: 'Medium',
      q: `Let A be the adjacency matrix of a simple undirected graph G. Suppose A is its own inverse. Which one of the following statements is <i>always</i> TRUE?`,
      options: ['G is a cycle', 'G is a perfect matching', 'G is a complete graph', 'There is no such graph G'],
      answer: 1,
      think: ['A khud ka inverse → A × A = I. Ab A² ka matlab yaad karo: (A²)<sub>ij</sub> = i se j length-2 walks.'],
      steps: ['Diagonal: (A²)<sub>ii</sub> = degree(i) = 1. Har vertex ka degree exactly 1.', 'Off-diagonal = 0, consistent: degree 1 wale graph mein i se j (i ≠ j) koi 2-walk nahi.', 'Har vertex ka exactly ek partner = <b>perfect matching</b>. Answer = <b>B</b>'],
      trick: 'A² ka diagonal = degree. Isse turant degree nikal aata hai.'
    },
    {
      pyq: 'GATE CSE 2024', type: 'nat', level: 'Easy',
      q: `The number of spanning trees in a <i>complete</i> graph of 4 vertices labelled A, B, C, and D is ______.`,
      answer: 16,
      think: ['Complete labelled graph ke spanning trees = Cayley formula.'],
      steps: ['Cayley: n<sup>n−2</sup>.', '4<sup>2</sup> = <b>16</b>'],
      trick: 'K<sub>n</sub> ke spanning trees = n<sup>n−2</sup>. K<sub>3</sub> = 3, K<sub>4</sub> = 16, K<sub>5</sub> = 125.'
    },
    {
      pyq: 'GATE CSE 2024', type: 'mcq', level: 'Hard',
      q: `Let G be an undirected connected graph in which every edge has a positive integer weight. Suppose that every spanning tree in G has <i>even</i> weight. Which of the following statements is/are TRUE for <i>every</i> such graph G?`,
      options: ['All edges in G have even weight', 'All edges in G have even weight <b>OR</b> all edges in G have odd weight', 'In each cycle C in G, all edges in C have even weight', 'In each cycle C in G, either all edges in C have even weight <b>OR</b> all edges in C have odd weight'],
      answer: 3,
      think: ['Cycle ka koi edge e tree mein hai aur f nahi. Swap karo: e hatao, f daalo, phir bhi spanning tree. Dono trees even → w(e) aur w(f) ki parity same.', 'Counter-example se A, B, C kaato.'],
      steps: ['Cycle mein kisi bhi do edges ko swap kar sakte hain → cycle ke saare edges same parity. D sahi.', 'Counter: triangle (1, 1, 1) + ek pendant edge weight 2. Har spanning tree = 1 + 1 + 2 = 4 even. Edges mein odd aur even dono → A, B galat. Cycle odd hai → C galat.', 'Answer = <b>D</b>'],
      trick: 'Spanning tree ke sawal mein "edge swap" socho: cycle ka ek edge nikalo, doosra daalo.'
    },
    {
      pyq: 'GATE CSE 2022', type: 'nat', level: 'Easy',
      q: `Consider a simple undirected graph of 10 vertices. If the graph is disconnected, then the maximum number of edges it can have is ______.`,
      answer: 36,
      think: ['Disconnected rakhna hai par edges max. Ek vertex ko akela chhod do, baaki 9 ko poora jod do.'],
      steps: ['K<sub>9</sub> + 1 isolated vertex.', 'Edges = 9 × 8 / 2 = <b>36</b>'],
      trick: 'Disconnected max = C(n − 1, 2) = (n − 1)(n − 2)/2.'
    },
    {
      pyq: 'GATE CSE 2022', type: 'mcq', level: 'Medium',
      q: `Consider a simple undirected unweighted graph with at least three vertices. If A is the adjacency matrix of the graph, then the number of 3-cycles in the graph is given by the trace of`,
      options: ['A³', 'A³ divided by 2', 'A³ divided by 3', 'A³ divided by 6'],
      answer: 3,
      think: ['trace(A³) = Σ (A³)<sub>ii</sub> = saari closed walks length 3. Ek triangle kitni baar gina gaya?'],
      steps: ['Triangle a-b-c: start 3 vertices se kar sakte ho (×3).', 'Har start se 2 direction (clockwise / anticlockwise) (×2).', 'Ek triangle = 6 closed walks. Answer = <b>D</b>'],
      trick: 'Triangles = trace(A³)/6. Chhota check: K<sub>3</sub> ka trace(A³) = 6, triangle = 1.'
    },
    {
      pyq: 'GATE CSE 2022', type: 'msq', level: 'Hard',
      q: `Which of the properties hold for the adjacency matrix A of a simple undirected unweighted graph having n vertices?`,
      options: ['The diagonal entries of A² are the degrees of the vertices of the graph.', 'If the graph is connected, then none of the entries of A<sup>n−1</sup> + I<sub>n</sub> can be zero.', 'If the sum of all the elements of A is at most 2(n − 1), then the graph must be acyclic.', 'If there is at least a 1 in each of A\'s rows and columns, then the graph must be connected.'],
      answer: [0],
      think: ['Har option ke liye chhota counter-example dhoondho (3-4 vertices).'],
      steps: ['A: (A²)<sub>ii</sub> = i se jaake wapas i, length 2 = neighbours ki ginti = degree. Sahi.', 'B: path a-b-c (n = 3). A² mein (a, b) = a se b length-2 walks = 0 (bipartite). I bhi 0 deta hai. Entry zero → galat.', 'C: sum = 2|E| ≤ 2(n − 1). Triangle + 1 isolated vertex: n = 4, E = 3 ≤ 3, par cycle hai. Galat.', 'D: do alag edges a-b, c-d. Har row mein 1 hai, par disconnected. Galat.', 'Answer = <b>A</b> only'],
      trick: 'MSQ mein har statement ke liye 3-4 vertex ka graph banao: path, triangle + isolated, 2 alag edges. 90% statements yahin toot jaate hain.'
    },
    {
      pyq: 'GATE CSE 2021', type: 'mcq', level: 'Medium',
      q: `Let G = (V, E) be an undirected unweighted connected graph. The <i>diameter</i> of G is defined as:<br>diam(G) = max<sub>u,v ∈ V</sub> {the length of shortest path between u and v}<br>Let M be the adjacency matrix of G. Define graph G<sub>2</sub> on the same set of vertices with adjacency matrix N, where N<sub>ij</sub> = 1 if M<sub>ij</sub> &gt; 0 or P<sub>ij</sub> &gt; 0, where P = M², and 0 otherwise.<br>Which one of the following statements is true?`,
      options: ['diam(G<sub>2</sub>) ≤ ⌈diam(G)/2⌉', '⌈diam(G)/2⌉ &lt; diam(G<sub>2</sub>) &lt; diam(G)', 'diam(G<sub>2</sub>) = diam(G)', 'diam(G) &lt; diam(G<sub>2</sub>) ≤ 2 diam(G)'],
      answer: 0,
      think: ['G<sub>2</sub> mein edge tab hai jab G mein distance 1 ya 2 ho. Matlab ek jump mein 2 kadam.'],
      steps: ['G mein distance d wala path → G<sub>2</sub> mein do-do kadam ke jumps → ⌈d/2⌉ jumps.', 'Example: path of 5 vertices, diam = 4. G<sub>2</sub> mein 1 → 3 → 5 = 2 = ⌈4/2⌉.', 'Answer = <b>A</b>'],
      trick: 'M + M² wala graph = "2 kadam ek saath". Distance aadha (ceil) ho jaata hai.'
    },
    {
      pyq: 'GATE CSE 2019', type: 'mcq', level: 'Easy',
      q: `Let G be an undirected complete graph on n vertices, where n &gt; 2. Then, the number of different Hamiltonian cycles in G is equal to`,
      options: ['n!', '(n − 1)!', '1', '(n − 1)!/2'],
      answer: 3,
      think: ['Hamiltonian cycle = har vertex ek baar, wapas start pe. Kitne alag circular arrangements?'],
      steps: ['n vertices ka order: n!.', 'Cycle hai, toh start point matter nahi karta: ÷ n → (n − 1)!.', 'Undirected hai, toh ulti direction same cycle: ÷ 2.', 'Answer = (n − 1)!/2 = <b>D</b>'],
      trick: 'Circular arrangement = (n − 1)!. Undirected (mala jaisi) = (n − 1)!/2.'
    },
    {
      pyq: 'GATE CSE 2017', type: 'nat', level: 'Easy',
      q: `G is an undirected graph with n vertices and 25 edges such that each vertex of G has degree at least 3. Then the maximum possible value of n is ______.`,
      answer: 16,
      think: ['Handshake: degree sum = 2E = 50. Har vertex kam se kam 3 deta hai.'],
      steps: ['3n ≤ Σ deg = 50.', 'n ≤ 16.67 → n = <b>16</b>'],
      trick: 'Min degree δ diya → δ·n ≤ 2E. Max degree Δ diya → Δ·n ≥ 2E.'
    },
    {
      pyq: 'GATE CSE 2015', type: 'mcq', level: 'Easy',
      q: `In a connected graph, a bridge is an edge whose removal disconnects the graph. Which one of the following statements is true?`,
      options: ['A tree has no bridges', 'A bridge cannot be part of a simple cycle', 'Every edge of a clique with size ≥ 3 is a bridge (A clique is any complete subgraph of a graph)', 'A graph with bridges cannot have cycle'],
      answer: 1,
      think: ['Cycle ka edge hatao toh cycle ka baaki hissa doosra raasta deta hai. Toh wo bridge ho hi nahi sakta.'],
      steps: ['A: tree ka <b>har</b> edge bridge hai. Galat.', 'B: cycle pe har edge ka alternate raasta hai. Sahi.', 'C: triangle ka edge hatao, baaki do se juda rehta hai. Galat.', 'D: triangle + ek pendant edge: bridge bhi, cycle bhi. Galat.', 'Answer = <b>B</b>'],
      trick: 'Bridge ⇔ kisi cycle mein nahi. Tree = sab bridges.'
    },
    {
      pyq: 'GATE CSE 2014', type: 'mcq', level: 'Easy',
      q: `An ordered n-tuple (d<sub>1</sub>, d<sub>2</sub>, …, d<sub>n</sub>) with d<sub>1</sub> ≥ d<sub>2</sub> ≥ … ≥ d<sub>n</sub> is called <i>graphic</i> if there exists a simple undirected graph with n vertices having degrees d<sub>1</sub>, d<sub>2</sub>, …, d<sub>n</sub> respectively. Which one of the following 6-tuples is NOT graphic?`,
      options: ['(1, 1, 1, 1, 1, 1)', '(2, 2, 2, 2, 2, 2)', '(3, 3, 3, 1, 0, 0)', '(3, 2, 1, 1, 1, 0)'],
      answer: 2,
      think: ['Pehle sum even hai ya nahi. Phir Havel-Hakimi: sabse bada degree d hatao, agle d vertices se 1 ghatao.'],
      steps: ['A: 3 alag edges. B: 6-cycle. Dono possible.', 'C: 0, 0 wale do vertices bekaar. Bache 4 vertices: 3, 3, 3, 1. Teen vertices degree 3 → har ek baaki teeno se juda, toh 4th vertex ka degree 3 hona chahiye, 1 nahi.', 'D: Havel-Hakimi: 3,2,1,1,1,0 → 1,0,0,1,0 → 1,1,0,0,0 → 0,0,0,0. Possible.', 'Answer = <b>C</b>'],
      trick: 'Havel-Hakimi: sort, sabse bada d hatao, agle d mein se 1-1 ghatao, repeat. Negative aaya → not graphic.'
    },
    {
      pyq: 'GATE CSE 2014', type: 'nat', level: 'Medium',
      q: `Consider an undirected graph G where self-loops are not allowed. The vertex set of G is {(i, j) | 1 ≤ i ≤ 12, 1 ≤ j ≤ 12}. There is an edge between (a, b) and (c, d) if |a − c| ≤ 1 and |b − d| ≤ 1. The number of edges in this graph is ______.`,
      answer: 506,
      think: ['12×12 grid, aur har cell apne 8 padosiyon (chess ke king jaisa) se juda. Edges ko direction ke hisaab se gino.'],
      steps: ['Horizontal: har row mein 11, 12 rows → 132.', 'Vertical: same → 132.', 'Diagonal ↘: 11 × 11 = 121. Diagonal ↙: 121.', 'Total = 132 + 132 + 121 + 121 = <b>506</b>'],
      trick: 'Grid edges type-wise gino. Degree sum se bhi check: corners 4×3, edges 40×5, andar 100×8 → (12 + 200 + 800)/2 = 506.'
    },
    {
      pyq: 'GATE CSE 2014', type: 'nat', level: 'Easy',
      q: `The maximum number of edges in a bipartite graph on 12 vertices is ______.`,
      answer: 36,
      think: ['Do groups banao, har cross pair ko jodo. Groups jitne barabar, utne zyada edges.'],
      steps: ['6 + 6 split: 6 × 6 = <b>36</b>'],
      trick: 'Bipartite max = ⌊n/2⌋ × ⌈n/2⌉ = n²/4.'
    },
    {
      pyq: 'GATE CSE 2014', type: 'mcq', level: 'Easy',
      q: `If G is the forest with n vertices and k connected components, how many edges does G have?`,
      options: ['⌊n/k⌋', '⌈n/k⌉', 'n − k', 'n − k + 1'],
      answer: 2,
      think: ['Har component ek tree hai. Tree with n<sub>i</sub> vertices = n<sub>i</sub> − 1 edges.'],
      steps: ['Σ (n<sub>i</sub> − 1) = n − k.', 'Answer = <b>C</b>'],
      trick: 'Forest edges = n − k. k = 1 rakho toh tree (n − 1) aata hai, check ho gaya.'
    },
    {
      pyq: 'GATE CSE 2014', type: 'mcq', level: 'Medium',
      q: `Let G = (V, E) be a directed graph where V is the set of vertices and E the set of edges. Then which one of the following graphs has the same strongly connected components as G?`,
      options: ['G<sub>1</sub> = (V, E<sub>1</sub>) where E<sub>1</sub> = {(u, v) | (u, v) ∉ E}', 'G<sub>2</sub> = (V, E<sub>2</sub>) where E<sub>2</sub> = {(u, v) | (v, u) ∈ E}', 'G<sub>3</sub> = (V, E<sub>3</sub>) where E<sub>3</sub> = {(u, v) | there is a path of length ≤ 2 from u to v in E}', 'G<sub>4</sub> = (V<sub>4</sub>, E) where V<sub>4</sub> is the set of vertices in G which are not isolated'],
      answer: 1,
      think: ['SCC = jahan u se v aur v se u dono jaa sakte ho. Saare arrows ulte karo toh ye "dono taraf" wali baat same rehti hai.'],
      steps: ['B (reverse graph): u ⇝ v tha toh ab v ⇝ u. Dono taraf wale pairs same. Sahi.', 'A (complement): bilkul alag graph. Galat.', 'C: path of length ≤ 2 bhi same SCC deta hai (official key B, par C pe bhi bahas hai). D: isolated vertex hataya toh uska SCC gaya. Galat.', 'Answer (key) = <b>B</b>'],
      trick: 'Reverse graph (Gᵀ) ke SCC = G ke SCC. Ye Kosaraju algorithm ka base hai.'
    },
    {
      pyq: 'GATE CSE 2013', type: 'mcq', level: 'Easy',
      q: `Which of the following statements is/are TRUE for undirected graphs?<br>P: Number of odd degree vertices is even.<br>Q: Sum of degrees of all vertices is even.`,
      options: ['P only', 'Q only', 'Both P and Q', 'Neither P nor Q'],
      answer: 2,
      think: ['Handshake lemma: har edge 2 degree deta hai.'],
      steps: ['Σ deg = 2E → even. Q sahi.', 'Even sum mein odd numbers even sankhya mein hone chahiye. P sahi.', 'Answer = <b>C</b>'],
      trick: 'Handshake = Σ deg = 2E. Dono facts isi se.'
    },
    {
      pyq: 'GATE CSE 2010', type: 'mcq', level: 'Easy',
      q: `Let G = (V, E) be a graph. Define ξ(G) = Σ<sub>d</sub> i<sub>d</sub> · d, where i<sub>d</sub> is the number of vertices of degree d in G. If S and T are two different trees with ξ(S) = ξ(T), then`,
      options: ['|S| = 2|T|', '|S| = |T| − 1', '|S| = |T|', '|S| = |T| + 1'],
      answer: 2,
      think: ['Σ i<sub>d</sub> · d = saare degrees ka sum. Naam bada hai, cheez wahi handshake hai.'],
      steps: ['ξ(G) = Σ deg = 2|E|.', 'ξ(S) = ξ(T) → edges barabar.', 'Tree: vertices = edges + 1. Toh vertices bhi barabar. Answer = <b>C</b>'],
      trick: 'Ajeeb formula dekh ke daro mat. Usse simple shabdon mein padho: "degree sum".'
    },
    {
      pyq: 'GATE CSE 2010', type: 'mcq', level: 'Medium',
      q: `The degree sequence of a simple graph is the sequence of the degrees of the nodes in the graph in decreasing order. Which of the following sequences can not be the degree sequence of any graph?<br>I. 7, 6, 5, 4, 4, 3, 2, 1<br>II. 6, 6, 6, 6, 3, 3, 2, 2<br>III. 7, 6, 6, 4, 4, 3, 2, 2<br>IV. 8, 7, 7, 6, 4, 2, 1, 1`,
      options: ['I and II', 'III and IV', 'IV only', 'II and IV'],
      answer: 3,
      think: ['Fast filter pehle: 8 vertices mein max degree 7. IV mein 8 hai → turant out.', 'Baaki pe Havel-Hakimi.'],
      steps: ['IV: degree 8 with 8 vertices impossible. Not graphic.', 'II: 6,6,6,6,3,3,2,2 → 5,5,5,2,2,1,2 → sort 5,5,5,2,2,2,1 → 4,4,1,1,1,1 → 3,0,0,0,1 → sort 3,1,0,0,0 → 0,−1,… negative. Not graphic.', 'I aur III Havel-Hakimi se 0 tak pahunchte hain. Graphic.', 'Answer = <b>D</b>'],
      trick: 'Pehle teen filter: sum even? max degree ≤ n − 1? phir Havel-Hakimi. Options se bhi kaato: IV pakka out → B, C, D bache.'
    },
    {
      pyq: 'GATE CSE 2009', type: 'mcq', level: 'Medium',
      q: `Which one of the following is <b>TRUE</b> for any simple connected undirected graph with more than 2 vertices?`,
      options: ['No two vertices have the same degree.', 'At least two vertices have the same degree.', 'At least three vertices have the same degree.', 'All vertices have the same degree.'],
      answer: 1,
      think: ['Pigeonhole. n vertices, connected hai toh degree 1 se n − 1 tak hi ho sakta hai. Sirf n − 1 values.'],
      steps: ['Connected → koi degree 0 nahi. Possible degrees: 1, 2, …, n − 1 (n − 1 dibbe).', 'n vertices, n − 1 dibbe → kam se kam do same. Answer = <b>B</b>'],
      trick: 'Har simple graph (n ≥ 2) mein do vertices ka degree same hota hai. Pigeonhole yaad rakho.'
    },
    {
      pyq: 'GATE CSE 2007', type: 'mcq', level: 'Medium',
      q: `Which of the following graphs has an Eulerian circuit?`,
      options: ['Any k-regular graph where k is an even number.', 'A complete graph on 90 vertices.', 'The complement of a cycle on 25 vertices.', 'None of the above'],
      answer: 2,
      think: ['Euler circuit ⇔ connected + har degree even. Dono check karo.'],
      steps: ['A: k-regular even, par disconnected ho sakta hai (do alag triangles). Galat.', 'B: K<sub>90</sub> mein degree 89 odd. Galat.', 'C: C<sub>25</sub> mein degree 2, complement mein 24 − 2 = 22 even. Aur connected hai. Sahi.', 'Answer = <b>C</b>'],
      trick: 'Euler circuit = connected + sab even degree. "Any" wale option mein connected wala jaal dekho.'
    },
    {
      pyq: 'GATE CSE 2006', type: 'mcq', level: 'Medium',
      q: `The 2<sup>n</sup> vertices of a graph G corresponds to all subsets of a set of size n, for n ≥ 6. Two vertices of G are adjacent if and only if the corresponding sets intersect in exactly two elements.<br>The number of vertices of degree zero in G is:`,
      options: ['1', 'n', 'n + 1', '2<sup>n</sup>'],
      answer: 2,
      think: ['Kisi set ka koi neighbour tabhi hai jab usme kam se kam 2 elements hon (warna 2 common kaise honge?).'],
      steps: ['Size 0 (empty set): 1 vertex. Size 1: n vertices. Dono ka degree 0.', 'Size ≥ 2 wala set apne aap ke kisi bhi 2-element wale subset se juda hai. Degree &gt; 0.', 'Total = 1 + n = <b>n + 1</b>. Answer = C'],
      trick: 'Chhote sets (size 0, 1) socho. Ye "kuch bhi share nahi kar sakte".'
    },
    {
      pyq: 'GATE CSE 2006', type: 'mcq', level: 'Hard',
      q: `The 2<sup>n</sup> vertices of a graph G corresponds to all subsets of a set of size n, for n ≥ 6. Two vertices of G are adjacent if and only if the corresponding sets intersect in exactly two elements.<br>The maximum degree of a vertex in G is:`,
      options: ['C(n/2, 2) · 2<sup>n/2</sup>', '2<sup>n−2</sup>', '2<sup>n−3</sup> × 3', '2<sup>n−1</sup>'],
      answer: 2,
      think: ['Size k wala set S lo. Neighbour T: S mein se exactly 2 element (C(k, 2) tareeke), S ke bahar wale n − k mein se kuch bhi (2<sup>n−k</sup>).'],
      steps: ['deg(S) = C(k, 2) · 2<sup>n−k</sup>.', 'k = 2: 2<sup>n−2</sup>. k = 3: 3 · 2<sup>n−3</sup>. k = 4: 6 · 2<sup>n−4</sup> = 3 · 2<sup>n−3</sup>. k = 5: 10 · 2<sup>n−5</sup> = 2.5 · 2<sup>n−3</sup>.', 'Max = 3 · 2<sup>n−3</sup>. Answer = <b>C</b>'],
      trick: 'Formula banao, phir k = 2, 3, 4, 5 daal ke compare karo. Sab ko 2<sup>n−3</sup> ke multiple mein likho.'
    },
    {
      pyq: 'GATE CSE 2006', type: 'mcq', level: 'Medium',
      q: `The 2<sup>n</sup> vertices of a graph G corresponds to all subsets of a set of size n, for n ≥ 6. Two vertices of G are adjacent if and only if the corresponding sets intersect in exactly two elements.<br>The number of connected components in G is:`,
      options: ['n', 'n + 2', '2<sup>n/2</sup>', '2<sup>n</sup>/n'],
      answer: 1,
      think: ['Pichhle sawal se: n + 1 vertices akele (degree 0), har ek alag component.', 'Baaki saare (size ≥ 2) sets ek hi component mein hain kya?'],
      steps: ['Isolated: n + 1 components.', 'Size ≥ 2 wale sets: n ≥ 6 hai toh kaafi jagah hai, koi bhi do sets beech ke sets se jud jaate hain. 1 component.', 'Total = n + 1 + 1 = <b>n + 2</b>. Answer = B'],
      trick: 'Components = akele vertices + bada hissa. n = 6 pe chhota check bhi kar sakte ho.'
    },
    {
      pyq: 'GATE CSE 2005', type: 'mcq', level: 'Easy',
      q: `Let G be a simple graph with 20 vertices and 100 edges. The size of the minimum vertex cover of G is 8. Then, the size of the maximum independent set of G is:`,
      options: ['12', '8', 'less than 8', 'more than 12'],
      answer: 0,
      think: ['Vertex cover ka complement = independent set. (Cover har edge ko chhoota hai, toh bache hue vertices ke beech koi edge nahi.)'],
      steps: ['Max independent set = n − min vertex cover.', '20 − 8 = <b>12</b>. Answer = A'],
      trick: 'α(G) + β(G) = n. 100 edges wali info faltu hai.'
    },
    {
      pyq: 'GATE CSE 2003', type: 'mcq', level: 'Medium',
      q: `A graph G = (V, E) satisfies |E| ≤ 3|V| − 6. The min-degree of G is defined as min<sub>v∈V</sub> {degree(v)}. Therefore, min-degree of G cannot be`,
      options: ['3', '4', '5', '6'],
      answer: 3,
      think: ['Min degree δ hai toh har vertex ≥ δ. Handshake se edges ka lower bound nikalo aur diye upper bound se takrao.'],
      steps: ['δ · V ≤ Σ deg = 2E ≤ 6V − 12.', 'δ ≤ 6 − 12/V &lt; 6.', 'Toh δ = 6 nahi ho sakta. Answer = <b>D</b>'],
      trick: '|E| ≤ 3V − 6 planar graph ka formula hai. Har planar graph mein koi vertex degree ≤ 5 wala hota hai.'
    },
    {
      pyq: 'GATE CSE 2003', type: 'mcq', level: 'Medium',
      q: `Let G be an arbitrary graph with n nodes and k components. If a vertex is removed from G, the number of components in the resultant graph must necessarily lie down between`,
      options: ['k and n', 'k − 1 and k + 1', 'k − 1 and n − 1', 'k + 1 and n − k'],
      answer: 2,
      think: ['Sabse kam kab? Ek akela (isolated) vertex hatao: ek component gaya → k − 1.', 'Sabse zyada kab? Star ka center hatao: baaki saare akele.'],
      steps: ['Min: isolated vertex hatao → k − 1.', 'Max: star K<sub>1,n−1</sub> (k = 1) ka center hatao → n − 1 akele vertices.', 'Range = k − 1 se n − 1. Answer = <b>C</b>'],
      trick: 'Extreme cases socho: isolated vertex (kam) aur star center (zyada).'
    },
    {
      pyq: 'GATE CSE 2002', type: 'mcq', level: 'Easy',
      q: `The maximum number of edges in a n-node undirected graph without self loops is`,
      options: ['n²', 'n(n − 1)/2', 'n − 1', '(n + 1)(n)/2'],
      answer: 1,
      think: ['Har pair of vertices pe max ek edge.'],
      steps: ['Pairs = C(n, 2) = n(n − 1)/2. Answer = <b>B</b>'],
      trick: 'Complete graph K<sub>n</sub> = n(n − 1)/2 edges.'
    },
    {
      pyq: 'GATE CSE 1999', type: 'mcq', level: 'Easy',
      q: `The number of articulation points of the following graph is${drawGraph([['1', 90, 30], ['2', 30, 95], ['3', 150, 95], ['4', 90, 160], ['5', 230, 30], ['6', 230, 160], ['7', 300, 95]], [[0, 1], [0, 2], [1, 2], [1, 3], [2, 4], [4, 6], [4, 5]], 330, 190)}`,
      options: ['0', '1', '2', '3'],
      answer: 3,
      think: ['Articulation point (cut vertex) = jise hatane se graph tootta hai. Har vertex ko mann mein hata ke dekho.', 'Shortcut: jo vertex kisi pendant (degree 1) ya bridge ko pakde hai, wo cut vertex hai.'],
      steps: ['2 hatao → 4 akela. Cut vertex.', '3 hatao → {1, 2, 4} aur {5, 6, 7} alag. Cut vertex.', '5 hatao → 6 aur 7 akele. Cut vertex.', '1, 4, 6, 7 hatane se kuch nahi tootta.', 'Total = 3. Answer = <b>D</b>'],
      trick: 'Leaf (degree 1) kabhi cut vertex nahi hota. Leaf ka parent (agar graph mein aur bhi kuch hai) hamesha cut vertex.'
    },
    {
      pyq: 'GATE CSE 1997', type: 'mcq', level: 'Medium',
      q: `Let G be the graph with 100 vertices numbered 1 to 100. Two vertices i and j are adjacent if |i − j| = 8 or |i − j| = 12. The number of connected components in G is`,
      options: ['8', '4', '12', '25'],
      answer: 1,
      think: ['Ek vertex se ±8 aur ±12 kadam chal sakte ho. Kaun se number tak pahunch sakte ho?'],
      steps: ['8 aur 12 dono 4 ke multiple. Toh i se sirf wahi j milenge jahan i ≡ j (mod 4).', '+12 − 8 = +4: matlab 4-4 ke kadam bhi chal sakte ho (range ke andar). Toh same remainder wale saare jud jaate hain.', 'Remainders 0, 1, 2, 3 → 4 components. Answer = <b>B</b>'],
      trick: 'Jumps a aur b → components = gcd(a, b) (agar range kaafi badi ho). gcd(8, 12) = 4.'
    },
    {
      pyq: 'GATE CSE 1995', type: 'mcq', level: 'Easy',
      q: `The minimum number of edges in a connected cyclic graph on n vertices is:`,
      options: ['n − 1', 'n', 'n + 1', 'None of the above'],
      answer: 1,
      think: ['Connected ke liye kam se kam n − 1 (tree). Tree mein cycle nahi. Ek edge aur jodo toh cycle ban jaata hai.'],
      steps: ['Tree (n − 1) + 1 edge = n. Answer = <b>B</b>'],
      trick: 'Connected + exactly ek cycle = n edges (unicyclic).'
    },
    {
      pyq: 'GATE CSE 1993', type: 'msq', level: 'Easy',
      q: `Consider a simple connected graph G with n vertices and n edges (n &gt; 2). Then, which of the following statements are true?`,
      options: ['G has no cycles', 'The graph obtained by removing any edge from G is not connected', 'G has at least one cycle', 'The graph obtained by removing any two edges from G is not connected', 'None of the above'],
      answer: [2, 3],
      think: ['n vertices, n edges, connected → tree + 1 edge → exactly ek cycle.'],
      steps: ['C sahi: cycle hai. A galat.', 'B: cycle ka edge hatao toh connected rehta hai. Galat.', 'D: do edges hatao → n − 2 edges &lt; n − 1 → connected ho hi nahi sakta. Sahi.', 'Answer = <b>C, D</b>'],
      trick: 'Connected ke liye min n − 1 edges. Isse kam hue toh pakka disconnected.'
    },
    {
      pyq: 'GATE IT 2008', type: 'mcq', level: 'Medium',
      q: `G is a simple undirected graph. Some vertices of G are of odd degree. Add a node v to G and make it adjacent to each odd degree vertex of G. The resultant graph is sure to be`,
      options: ['regular', 'complete', 'Hamiltonian', 'Euler'],
      answer: 3,
      think: ['Odd degree walon ko +1 milega → even ho jaayenge. v ka degree = odd vertices ki ginti, jo handshake se even hai.'],
      steps: ['Har purana odd vertex → even. Even wale waise hi even.', 'v ka degree = odd vertices ki sankhya = even (handshake).', 'Sab degrees even → Euler graph. Answer = <b>D</b>'],
      trick: 'Odd vertices hamesha even sankhya mein. Ye fact har jagah kaam aata hai.'
    },
    {
      pyq: 'GATE IT 2008', type: 'mcq', level: 'Easy',
      q: `What is the size of the smallest MIS (Maximal Independent Set) of a chain of nine nodes?`,
      options: ['5', '4', '3', '2'],
      answer: 2,
      think: ['Maximal = aur koi vertex jod nahi sakte (har bacha vertex kisi chune hue ka padosi hai). Chhota chahiye, toh har chuna vertex 3 vertices "dhak" le (khud + 2 padosi).'],
      steps: ['Chain 1-2-3-4-5-6-7-8-9. Chuno 2, 5, 8.', '2 dhakta hai 1, 2, 3. 5 dhakta hai 4, 5, 6. 8 dhakta hai 7, 8, 9. Sab dhak gaye, aur 2, 5, 8 aapas mein nahi jude.', 'Size = 3 = ⌈9/3⌉. Answer = <b>C</b>'],
      trick: 'Path pe smallest maximal independent set = ⌈n/3⌉. Maximum independent set = ⌈n/2⌉. Dono mein confuse mat hona.'
    },
    {
      pyq: 'GATE IT 2007', type: 'mcq', level: 'Medium',
      q: `What is the largest integer m such that every simple connected graph with n vertices and n edges contains at least m different spanning trees?`,
      options: ['1', '2', '3', 'n'],
      answer: 2,
      think: ['n vertices, n edges, connected → exactly ek cycle. Spanning tree = cycle ka koi ek edge hatao.'],
      steps: ['Spanning trees ki ginti = cycle ki length.', 'Simple graph mein sabse chhota cycle = 3 (triangle).', 'Toh kam se kam 3. Answer = <b>C</b>'],
      trick: 'Unicyclic graph ke spanning trees = cycle length. Simple graph → min 3.'
    },
    {
      pyq: 'GATE IT 2005', type: 'mcq', level: 'Medium',
      q: `Let G be a directed graph whose vertex set is the set of numbers from 1 to 100. There is an edge from a vertex i to a vertex j iff either j = i + 1 or j = 3i. The minimum number of edges in a path in G from vertex 1 to vertex 100 is`,
      options: ['4', '7', '23', '99'],
      answer: 1,
      think: ['Ulta chalo: 100 se 1 tak. Agar number 3 se divide hota hai toh ÷3 (bada jump), warna −1.'],
      steps: ['100 → 99 (−1) → 33 (÷3) → 11 (÷3) → 10 (−1) → 9 (−1) → 3 (÷3) → 1 (÷3).', 'Ginti: 7 edges.', 'Aage se: 1 → 3 → 9 → 10 → 11 → 33 → 99 → 100. Answer = <b>B</b>'],
      trick: 'Multiply wale jumps mein hamesha target se peeche ki taraf chalo (greedy ÷).'
    },
    {
      pyq: 'GATE IT 2004', type: 'mcq', level: 'Easy',
      q: `What is the number of vertices in an undirected connected graph with 27 edges, 6 vertices of degree 2, 3 vertices of degree 4 and remaining of degree 3?`,
      options: ['10', '11', '18', '19'],
      answer: 3,
      think: ['Handshake: Σ deg = 2E = 54.'],
      steps: ['6 × 2 + 3 × 4 + 3x = 54 → 12 + 12 + 3x = 54 → x = 10.', 'Vertices = 6 + 3 + 10 = <b>19</b>. Answer = D'],
      trick: 'Option A (10) sirf x hai, total nahi. Jaal se bacho.'
    },
    {
      pyq: 'GATE IT 2004', type: 'mcq', level: 'Easy',
      q: `What is the maximum number of edges in an acyclic undirected graph with n vertices?`,
      options: ['n − 1', 'n', 'n + 1', '2n − 1'],
      answer: 0,
      think: ['Acyclic = forest. Max edges tab jab ek hi tree ho.'],
      steps: ['Tree = n − 1 edges. Ek aur jodo toh cycle. Answer = <b>A</b>'],
      trick: 'Forest edges = n − k. k = 1 pe max.'
    },
    {
      pyq: 'GATE IT 2006', type: 'mcq', level: 'Easy',
      q: `If all the edge weights of an undirected graph are positive, then any subset of edges that connects all the vertices and has minimum total weight is a`,
      options: ['Hamiltonian cycle', 'grid', 'hypercube', 'tree'],
      answer: 3,
      think: ['Agar subset mein cycle hota, toh cycle ka ek edge hata ke bhi sab jude rehte aur weight kam hota (positive weights).'],
      steps: ['Min weight + connected + positive weights → koi cycle nahi → tree. Answer = <b>D</b>'],
      trick: 'Positive weights + minimum connecting set = spanning tree.'
    }
  ]
});
