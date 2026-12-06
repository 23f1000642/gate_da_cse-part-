addPYQ('shortest-path', {
  trend: `<p><b>Shortest path ke 18 objective PYQs (2004–2026)</b>. GATE DA 2025 ne isme 2 marks ka MSQ poocha tha. CSE har 1-2 saal mein poochta hai.</p>
<div class="tablewrap"><table class="t">
<tr><th>Pattern</th><th>Kitni baar</th><th>Example PYQs</th></tr>
<tr><td><b>Distance ki properties / triangle inequality</b> (kaun sa edge ho hi nahi sakta, weight ka bound)</td><td>4</td><td><b>DA 2025</b>, CSE 2016, 2026, IT 2007</td></tr>
<tr><td><b>Dijkstra simulate karo</b> (finalize order, negative edge pe sahi/galat)</td><td>2</td><td>CSE 2004, 2008</td></tr>
<tr><td><b>Weights badlo toh kya hoga</b> (+α, reweighting, unique weights)</td><td>4</td><td>CSE 2025 (×2), 2020, 2017</td></tr>
<tr><td><b>Time complexity / kaunsa algorithm</b> (Dijkstra heap, BFS, Bellman-Ford, DAG)</td><td>7</td><td>CSE 2026, 2013, 2009, 2007, 2006, 2005, IT 2005</td></tr>
<tr><td><b>DAG pe DP</b> (topological order mein relax)</td><td>1</td><td>CSE 2021</td></tr>
</table></div>
<div class="remember">Topper ka tareeka: <b>Triangle inequality</b> yaad rakho: kisi bhi edge (u, v) ke liye d(v) ≤ d(u) + w(u, v). DA wale sawal isi ek line se solve hote hain.</div>
<div class="remember">Algorithm chuno: unweighted → <b>BFS</b> O(V + E). DAG → <b>topo order + relax</b> O(V + E). Positive weights → <b>Dijkstra</b> O((V + E) log V) heap ke saath. Negative weights → <b>Bellman-Ford</b> O(VE). All pairs → <b>Floyd-Warshall</b> O(V³).</div>`,
  qs: [
    {
      pyq: 'GATE DA 2025', type: 'msq', level: 'Medium',
      q: `Let G be a simple, unweighted, and undirected graph. A subset of the vertices and edges of G are shown below.${drawGraph([['a', 40, 30], ['b', 130, 30], ['c', 220, 30], ['d', 310, 30], ['e', 40, 110], ['f', 130, 110], ['g', 220, 110], ['h', 310, 110]], [[0, 1], [1, 2], [2, 3], [0, 5], [4, 5], [5, 6], [6, 7], [5, 2], [2, 7]], 350, 140)}It is given that a − b − c − d is a shortest path between a and d; e − f − g − h is a shortest path between e and h; a − f − c − h is a shortest path between a and h. Which of the following is/are NOT the edges of G?`,
      options: ['(b, d)', '(b, g)', '(b, h)', '(e, g)'],
      answer: [0, 2, 3],
      think: ['Graph poora nahi diya, sirf kuch edges. Toh hum "ye edge hota toh kya bigadta?" sochenge.', 'Rule: agar ek edge kisi diye hue shortest path ko <b>chhota</b> kar deta hai, toh wo edge exist nahi kar sakta (warna wo path shortest nahi rehta).'],
      steps: ['Diye hue shortest distances: d(a, d) = 3, d(e, h) = 3, d(a, h) = 3.', '(b, d): hota toh a − b − d = 2 &lt; 3. Contradiction, toh <b>edge nahi hai</b>.', '(e, g): hota toh e − g − h = 2 &lt; 3. Contradiction, <b>edge nahi hai</b>.', '(b, h): hota toh a − b − h = 2 &lt; 3. Contradiction, <b>edge nahi hai</b>.', '(b, g): a se h: a − b − g − h = 3, koi chhota nahi. a se d: a − b − g − ? d tak nahi pahunchta jaldi. e se h: e − f − g − h hi 3. Koi contradiction nahi, toh ho sakta hai.', 'Answer = <b>A, C, D</b>'],
      trick: 'Har option ke liye ek line: "ye edge lagao, kya koi diya shortest path chhota ho gaya?" Haan → NOT an edge.'
    },
    {
      pyq: 'GATE CSE 2026', type: 'mcq', level: 'Medium',
      q: `Let G be a weighted directed acyclic graph with m edges and n vertices. Given G and a source vertex s in G, which one of the following options gives the worst case time complexity of the fastest algorithm to find the lengths of shortest paths from s to all vertices that are reachable from s in G?`,
      options: ['Θ(m + n)', 'Θ(m + n log(n))', 'Θ(nm)', 'Θ(n³)'],
      answer: 0,
      think: ['Keyword: <b>acyclic</b>. DAG pe cycle nahi, toh topological order mil jaata hai.', 'Topo order mein har vertex ke edges ek baar relax karo. Negative weights bhi chal jaate hain.'],
      steps: ['Topological sort: Θ(m + n).', 'Topo order mein har vertex u ke liye har edge (u, v) relax: total m relaxations = Θ(m).', 'Total = Θ(m + n). Answer = <b>A</b>'],
      trick: 'DAG dikha → Dijkstra ki zarurat nahi, topo sort + relax = linear time. Option B (Dijkstra with Fibonacci heap) ek jaal hai.'
    },
    {
      pyq: 'GATE CSE 2026', type: 'mcq', level: 'Hard',
      q: `Let G(V, E) be an undirected, edge-weighted graph with integer weights. The weight of a path is the sum of the weights of the edges in that path. The length of a path is the number of edges in that path.<br>Let s ∈ V be a vertex in G. For every u ∈ V and for every k ≥ 0, let d<sub>k</sub>(u) denote the weight of a shortest path (in terms of weight) from s to u of length at most k. If there is no path from s to u of length at most k, then d<sub>k</sub>(u) = ∞.<br>Consider the statements:<br>S1: For every k ≥ 0 and u ∈ V, d<sub>k+1</sub>(u) ≤ d<sub>k</sub>(u).<br>S2: For every (u, v) ∈ E, if (u, v) is part of a shortest path (in terms of weight) from s to v, then for every k ≥ 0, d<sub>k</sub>(u) ≤ d<sub>k</sub>(v).<br>Which one of the following options is correct?`,
      options: ['Only S1 is true', 'Only S2 is true', 'Both S1 and S2 are true', 'Neither S1 nor S2 is true'],
      answer: 0,
      think: ['d<sub>k</sub> = "zyada se zyada k edges use karke" best weight. Ye bilkul Bellman-Ford ka k-th round hai.', 'S1: k+1 edges ki chhoot mein k edges wale saare paths bhi aate hain. Toh minimum badh nahi sakta.', 'S2: chhota counter-example banao jahan v seedha s se juda ho, par u door ho.'],
      steps: ['S1 sahi: "at most k" wale paths ⊆ "at most k+1" wale paths. Bade set ka minimum ≤ chhote set ka minimum.', 'S2 ke liye graph: s−v (10), s−a (1), a−u (1), u−v (1). Shortest s se v = s−a−u−v = 3, aur (u, v) us path mein hai.', 'k = 1 lo: d<sub>1</sub>(u) = ∞ (u tak 1 edge mein nahi pahunch sakte), d<sub>1</sub>(v) = 10. ∞ ≤ 10 galat. Toh S2 galat.', 'Answer = <b>A</b>'],
      trick: '"For every k" wala statement dekho toh chhota k (0 ya 1) lo. Edge limit ki wajah se door wala vertex ∞ ho jaata hai.'
    },
    {
      pyq: 'GATE CSE 2025', type: 'mcq', level: 'Easy',
      q: `Let G be any undirected graph with positive edge weights, and T be a minimum spanning tree of G. For any two vertices, u and v, let d<sub>1</sub>(u, v) and d<sub>2</sub>(u, v) be the shortest distances between u and v in G and T, respectively. Which ONE of the options is CORRECT for all possible G, T, u and v?`,
      options: ['d<sub>1</sub>(u, v) = d<sub>2</sub>(u, v)', 'd<sub>1</sub>(u, v) ≤ d<sub>2</sub>(u, v)', 'd<sub>1</sub>(u, v) ≥ d<sub>2</sub>(u, v)', 'd<sub>1</sub>(u, v) ≠ d<sub>2</sub>(u, v)'],
      answer: 1,
      think: ['MST ki detail chhodo. Sirf itna dekho: T, G ka <b>subgraph</b> hai (G ke hi kuch edges).', 'Kam edges = kam raaste = distance badh sakta hai, ghat nahi sakta.'],
      steps: ['T ka har path G mein bhi path hai. Toh G mein best ≤ T mein best.', 'd<sub>1</sub> ≤ d<sub>2</sub>. (Equal bhi ho sakta hai, isliye D galat; strictly equal hamesha nahi, isliye A galat.)', 'Answer = <b>B</b>'],
      trick: 'Subgraph mein distance kabhi kam nahi hota. Edges hatao → distance ≥.'
    },
    {
      pyq: 'GATE CSE 2025', type: 'mcq', level: 'Medium',
      q: `Let G be an edge-weighted undirected graph with positive edge weights. Suppose a positive constant α is added to the weight of every edge.<br>Which ONE of the following statements is TRUE about the minimum spanning trees (MSTs) and shortest paths (SPs) in G before and after the edge weight update?`,
      options: ['Every MST remains an MST, and every SP remains an SP.', 'MSTs need not remain MSTs, and every SP remains an SP.', 'Every MST remains an MST, and SPs need not remain SPs.', 'MSTs need not remain MSTs, and SPs need not remain SPs.'],
      answer: 2,
      think: ['Har spanning tree mein edges barabar hote hain: n − 1. Toh har tree ka weight (n − 1)α badhega. Ranking same.', 'Paths mein edges alag-alag hote hain. Zyada edges wala path zyada penalty khaata hai.'],
      steps: ['MST: sabka weight + (n − 1)α. Jo sabse chhota tha, wahi rahega. MST same rahta hai.', 'SP example: s−a−t (1 + 1 = 2) vs s−t (3). Pehle shortest = s−a−t.', 'α = 2 jodo: s−a−t = 3 + 3 = 6, s−t = 5. Ab s−t shortest. SP badal gaya.', 'Answer = <b>C</b>'],
      trick: 'Har edge pe +α: path ka weight + (edges ki ginti)·α. Edges ki ginti alag → ranking badal sakti hai. Har edge ko ×c karo toh kuch nahi badalta.'
    },
    {
      pyq: 'GATE CSE 2020', type: 'mcq', level: 'Medium',
      q: `Let G = (V, E) be a directed, weighted graph with weight function w : E → ℝ. For some function f : V → ℝ, for each edge (u, v) ∈ E, define w'(u, v) as w(u, v) + f(u) − f(v).<br>Which one of the options completes the following sentence so that it is TRUE?<br>"The shortest paths in G under w are shortest paths under w' too, ______".`,
      options: ['for every f : V → ℝ', 'if and only if ∀u ∈ V, f(u) is positive', 'if and only if ∀u ∈ V, f(u) is negative', 'if and only if f(u) is the distance from s to u in the graph obtained by adding a new vertex s to G and edges of zero weight from s to every vertex of G'],
      answer: 0,
      think: ['Ek path s = v<sub>0</sub> → v<sub>1</sub> → … → v<sub>k</sub> = t ka naya weight likh ke dekho. Beech wale f cancel ho jaate hain (telescoping).'],
      steps: ['w\'(path) = Σ w(v<sub>i</sub>, v<sub>i+1</sub>) + f(v<sub>0</sub>) − f(v<sub>1</sub>) + f(v<sub>1</sub>) − f(v<sub>2</sub>) + … = w(path) + f(s) − f(t).', 's se t ke <b>har</b> path mein same constant f(s) − f(t) juda. Ranking same.', 'Ye kisi bhi f ke liye sach hai. Answer = <b>A</b>'],
      trick: 'Ye Johnson\'s algorithm ka reweighting hai. Option D Johnson wala f hai (non-negative weights ke liye), par sawal "iff" bol raha hai, jo galat hai.'
    },
    {
      pyq: 'GATE CSE 2017', type: 'mcq', level: 'Medium',
      q: `Let G = (V, E) be <i>any</i> connected, undirected, edge-weighted graph. The weights of the edges in E are positive and distinct. Consider the following statements:<br>I. Minimum Spanning Tree of G is always unique.<br>II. Shortest path between any two vertices of G is always unique.<br>Which of the above statements is/are necessarily true?`,
      options: ['I only', 'II only', 'both I and II', 'neither I nor II'],
      answer: 0,
      think: ['Distinct weights se MST unique hota hai (ye standard fact hai, MST DA syllabus mein nahi, bas yaad rakho).', 'Shortest path ke liye: alag edges ka <b>sum</b> barabar ho sakta hai. Counter-example dhoondo.'],
      steps: ['I: distinct weights → MST unique. Sahi.', 'II: triangle a−b (1), b−c (2), a−c (3). a se c: direct = 3, a−b−c = 1 + 2 = 3. Do shortest paths. Galat.', 'Answer = <b>A</b>'],
      trick: 'Distinct weights ka matlab distinct <b>sums</b> nahi. 1 + 2 = 3 wala triangle yaad rakho.'
    },
    {
      pyq: 'GATE CSE 2016', type: 'nat', level: 'Medium',
      q: `Consider the weighted undirected graph with 4 vertices, where the weight of edge {i, j} is given by the entry W<sub>ij</sub> in the matrix W.<br><pre>      0 2 8 5
W =   2 0 5 8
      8 5 0 x
      5 8 x 0</pre>The largest possible integer value of x, for which at least one shortest path between some pair of vertices will contain the edge with weight x is ______.`,
      answer: 12,
      think: ['Edge x vertex 3 aur 4 ke beech hai. Ye kisi shortest path mein tabhi aayega jab 3 se 4 jaane ka sabse sasta raasta wahi ho.', 'Toh 3 se 4 ka <b>doosra</b> best raasta nikalo (x ke bina).'],
      steps: ['3 → 1 → 4 = 8 + 5 = 13.', '3 → 2 → 4 = 5 + 8 = 13.', '3 → 2 → 1 → 4 = 5 + 2 + 5 = 12. Ye sabse sasta hai!', 'Toh edge x tabhi use hoga jab x ≤ 12 (key ke hisaab se x = 12 pe tie, edge bhi ek shortest path hai). Doosre pairs ke liye x se aur bada raasta banta hai, toh fark nahi.', 'Answer = <b>12</b>'],
      trick: 'Edge (u, v) kisi shortest path mein ho → w(u, v) ≤ (u se v ka best raasta bina us edge ke). Saare 2-hop aur 3-hop raaste check karo, 3-hop wala chhupa jawab hota hai.'
    },
    {
      pyq: 'GATE CSE 2021', type: 'nat', level: 'Medium',
      q: `In a directed acyclic graph with a source vertex s, the <i>quality-score</i> of a directed path is defined to be the product of the weights of the edges on the path. Further, for a vertex v other than s, the quality-score of v is defined to be the maximum among the quality-scores of all the paths from s to v. The quality-score of s is assumed to be 1.${drawGraph([['s', 40, 200], ['a', 150, 200], ['b', 260, 200], ['c', 40, 115], ['d', 150, 115], ['e', 260, 115], ['f', 40, 30], ['g', 150, 30], ['t', 260, 30]], [[0, 3, 1, 1], [0, 1, 9, 1], [3, 6, 9, 1], [3, 4, 1, 1], [1, 4, 1, 1], [1, 2, 1, 1], [6, 7, 1, 1], [4, 7, 9, 1], [4, 5, 9, 1], [2, 5, 1, 1], [7, 8, 1, 1], [5, 8, 9, 1]], 300, 230)}The sum of the quality-scores of all vertices on the graph shown above is ______.`,
      answer: 929,
      think: ['DAG hai, toh neeche se upar (topological order) chalo. Har vertex ka score = max(parent ka score × edge weight).', 'Sum ki jagah product, min ki jagah max. Baaki bilkul DAG shortest path jaisa.'],
      steps: ['s = 1. c = 1 × 1 = 1. a = 1 × 9 = 9.', 'f = c × 9 = 9. b = a × 1 = 9. d = max(c × 1, a × 1) = max(1, 9) = 9.', 'g = max(f × 1, d × 9) = max(9, 81) = 81. e = max(d × 9, b × 1) = max(81, 9) = 81.', 't = max(g × 1, e × 9) = max(81, 729) = 729.', 'Sum = 1 + 1 + 9 + 9 + 9 + 9 + 81 + 81 + 729 = <b>929</b>'],
      trick: 'Grid DAG mein ek-ek row ya column chalo aur score vertex ke paas likhte jao. Sum karte waqt s ko (1) mat bhoolo.'
    },
    {
      pyq: 'GATE CSE 2004', type: 'mcq', level: 'Easy',
      q: `Suppose we run Dijkstra's single source shortest path algorithm on the following edge-weighted directed graph with vertex P as the source.${drawGraph([['P', 30, 95], ['Q', 120, 25], ['R', 260, 25], ['S', 170, 95], ['T', 120, 165], ['U', 260, 165]], [[0, 1, 1, 1], [0, 3, 6, 1], [0, 4, 7, 1], [1, 2, 1, 1], [1, 3, 4, 1], [2, 3, 2, 1], [2, 5, 1, 1], [3, 4, 3, 1], [3, 5, 2, 1], [4, 5, 2, 1]], 300, 195)}In what order do the nodes get included into the set of vertices for which the shortest path distances are finalized?`,
      options: ['P, Q, R, S, T, U', 'P, Q, R, U, S, T', 'P, Q, R, U, T, S', 'P, Q, T, R, U, S'],
      answer: 1,
      think: ['Dijkstra = har baar sabse chhote tentative distance wala vertex finalize karo, phir uske edges relax karo.', 'Table bana ke chalo, dimaag mein nahi.'],
      steps: ['Start: P = 0. Relax: Q = 1, S = 6, T = 7.', 'Q (1) finalize. Relax: R = 2, S = min(6, 5) = 5.', 'R (2) finalize. Relax: S = min(5, 4) = 4, U = 3.', 'U (3) finalize. (U se koi edge nahi.)', 'S (4) finalize. Relax: T = min(7, 7) = 7.', 'T (7) finalize. Order = P, Q, R, U, S, T. Answer = <b>B</b>'],
      trick: 'Order = finalized distances ka increasing order: P0, Q1, R2, U3, S4, T7. Pehle saari final distances nikalo, phir sort karo.'
    },
    {
      pyq: 'GATE CSE 2008', type: 'mcq', level: 'Hard',
      q: `${drawGraph([['a', 30, 95], ['b', 110, 25], ['c', 190, 95], ['d', 110, 165], ['h', 290, 95], ['e', 370, 25], ['g', 370, 165], ['f', 450, 95]], [[0, 1, 1, 1], [1, 2, 2, 1], [1, 5, -3, 1], [2, 3, 3, 1], [2, 4, -5, 1], [3, 0, 2, 1], [3, 6, 2, 1], [4, 5, 1, 1], [6, 4, 2, 1], [6, 5, 1, 1], [5, 7, 2, 1], [7, 6, 3, 1]], 480, 195)}Dijkstra's single source shortest path algorithm when run from vertex a in the above graph, computes the correct shortest path distance to`,
      options: ['only vertex a', 'only vertices a, e, f, g, h', 'only vertices a, b, c, d', 'all the vertices'],
      answer: 3,
      think: ['Negative edges dekh ke turant "Dijkstra fail" mat bolo. Ye jaal hai. Simulate karo aur asli answer se milao.', 'Dijkstra tabhi galat hota hai jab koi finalized vertex baad mein sasta ho sakta tha.'],
      steps: ['a = 0 finalize. b = 1.', 'b (1) finalize. c = 3, e = −2.', 'e (−2) finalize. f = 0.', 'f (0) finalize. g = 3.', 'c (3) finalize. d = 6, h = −2.', 'h (−2) finalize. h → e: −1, par e already −2 hai. Koi badlav nahi.', 'g (3), d (6) finalize. Kuch nahi badla.', 'Asli distances check karo: e ka koi raasta −2 se kam nahi (a−b−c−h−e = 1+2−5+1 = −1). Sab sahi.', 'Answer = <b>D</b>'],
      trick: 'Negative edge + Dijkstra wale sawal mein hamesha simulate karo. Negative cycle nahi hai aur koi finalized vertex sasta nahi hua → sab sahi.'
    },
    {
      pyq: 'GATE IT 2007', type: 'mcq', level: 'Easy',
      q: `Consider a weighted, undirected graph with positive edge weights and let uv be an edge in the graph. It is known that the shortest path from the source vertex s to u has weight 53 and the shortest path from s to v has weight 65. Which one of the following statements is always TRUE?`,
      options: ['Weight (u, v) ≤ 12', 'Weight (u, v) = 12', 'Weight (u, v) ≥ 12', 'Weight (u, v) &gt; 12'],
      answer: 2,
      think: ['Triangle inequality: s se v jaane ka ek raasta hai s → u → v. Shortest us se bada nahi ho sakta.'],
      steps: ['d(v) ≤ d(u) + w(u, v).', '65 ≤ 53 + w → w ≥ 12.', 'Answer = <b>C</b>'],
      trick: 'd(v) ≤ d(u) + w. Bas ye ek line. w = 12 bhi ho sakta hai, isliye "&gt;" galat.'
    },
    {
      pyq: 'GATE CSE 2005', type: 'mcq', level: 'Easy',
      q: `Let G(V, E) be an undirected graph with positive edge weights. Dijkstra's single source shortest path algorithm can be implemented using the binary heap data structure with time complexity:`,
      options: ['O(|V|²)', 'O(|E| + |V| log |V|)', 'O(|V| log |V|)', 'O((|E| + |V|) log |V|)'],
      answer: 3,
      think: ['Binary heap mein do kaam: V baar extract-min, E baar decrease-key. Dono O(log V).'],
      steps: ['Extract-min: V × log V.', 'Decrease-key: E × log V.', 'Total = O((E + V) log V). Answer = <b>D</b>'],
      trick: 'Binary heap → (E + V) log V. Fibonacci heap → E + V log V (option B). Array → V².'
    },
    {
      pyq: 'GATE CSE 2006', type: 'mcq', level: 'Easy',
      q: `To implement Dijkstra's shortest path algorithm on unweighted graphs so that it runs in linear time, the data structure to be used is:`,
      options: ['Queue', 'Stack', 'Heap', 'B-Tree'],
      answer: 0,
      think: ['Unweighted graph mein har edge = 1. Jo pehle aaya wo kam distance pe hai. Ye BFS hai.'],
      steps: ['BFS queue use karta hai aur O(V + E) mein chalta hai.', 'Answer = <b>A</b>'],
      trick: 'Unweighted shortest path = BFS = Queue.'
    },
    {
      pyq: 'GATE CSE 2007', type: 'mcq', level: 'Easy',
      q: `In an unweighted, undirected connected graph, the shortest path from a node S to every other node is computed most efficiently, in terms of <i>time complexity</i>, by`,
      options: ['Dijkstra\'s algorithm starting from S.', 'Warshall\'s algorithm.', 'Performing a DFS starting from S.', 'Performing a BFS starting from S.'],
      answer: 3,
      think: ['Unweighted → BFS levels hi distances hain. DFS shortest path nahi deta.'],
      steps: ['BFS: O(V + E), aur level = distance.', 'Dijkstra: O((V + E) log V), zyada. Warshall: O(V³). DFS: galat distances.', 'Answer = <b>D</b>'],
      trick: 'Unweighted + shortest → BFS. DFS kabhi shortest path ka answer nahi.'
    },
    {
      pyq: 'GATE CSE 2009', type: 'mcq', level: 'Easy',
      q: `Which of the following statement(s) is/are correct regarding Bellman-Ford shortest path algorithm?<br><b>P:</b> Always finds a negative weighted cycle, if one exists.<br><b>Q:</b> Finds whether any negative weighted cycle is reachable from the source.`,
      options: ['P only', 'Q only', 'Both P and Q', 'Neither P nor Q'],
      answer: 1,
      think: ['Bellman-Ford source se shuru hota hai. Jo cycle source se pahunch hi nahi sakti, uske edges kabhi relax nahi honge.'],
      steps: ['V − 1 rounds ke baad bhi koi edge relax ho → <b>reachable</b> negative cycle hai. Q sahi.', 'Unreachable negative cycle pakdi nahi jaati. P galat.', 'Answer = <b>B</b>'],
      trick: '"Always" / "any" jaisa bada claim dekho toh unreachable part socho.'
    },
    {
      pyq: 'GATE CSE 2013', type: 'mcq', level: 'Easy',
      q: `What is the time complexity of Bellman-Ford single-source shortest path algorithm on a complete graph of n vertices?`,
      options: ['θ(n²)', 'θ(n² log n)', 'θ(n³)', 'θ(n³ log n)'],
      answer: 2,
      think: ['Bellman-Ford = O(VE). Complete graph mein E kitne?'],
      steps: ['Complete graph: E = n(n − 1)/2 = θ(n²).', 'VE = n × n² = θ(n³).', 'Answer = <b>C</b>'],
      trick: 'Complete graph → E = θ(V²). Har formula mein E ki jagah V² rakh do.'
    },
    {
      pyq: 'GATE IT 2005', type: 'mcq', level: 'Easy',
      q: `In the following table, the left column contains the names of standard graph algorithms and the right column contains the time complexities of the algorithms. Match each algorithm with its time complexity.<div class="tablewrap"><table class="t"><tr><td>1. Bellman-Ford algorithm</td><td>A: O(m log n)</td></tr><tr><td>2. Kruskal's algorithm</td><td>B: O(n³)</td></tr><tr><td>3. Floyd-Warshall algorithm</td><td>C: O(nm)</td></tr><tr><td>4. Topological sorting</td><td>D: O(n + m)</td></tr></table></div>`,
      options: ['1→C, 2→A, 3→B, 4→D', '1→B, 2→D, 3→C, 4→A', '1→C, 2→D, 3→A, 4→B', '1→B, 2→A, 3→C, 4→D'],
      answer: 0,
      think: ['Sabse pakka wala pehle: topological sort = DFS = O(n + m). Isse B aur C options kat gaye.'],
      steps: ['Topo sort → D. Bache A aur D options.', 'Floyd-Warshall: teen nested loops → O(n³) = B. Sirf option A mein 3→B.', 'Check: Bellman-Ford O(nm) = C, Kruskal (sort edges) O(m log n) = A.', 'Answer = <b>A</b>'],
      trick: 'Match-the-following mein sabse sure pair se options kaato. 1-2 pairs mein answer mil jaata hai.'
    }
  ]
});
