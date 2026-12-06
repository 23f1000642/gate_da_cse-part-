addPYQ('traversals', {
  trend: `<p><b>BFS, DFS, topological sort aur components ke 39 objective PYQs</b>. GATE DA ne 2024, 2025, 2026 teeno mein yahan se poocha. Ye DA ka sabse pakka topic hai.</p>
<div class="tablewrap"><table class="t">
<tr><th>Pattern</th><th>Kitni baar</th><th>Example PYQs</th></tr>
<tr><td><b>Kaun sa sequence valid BFS/DFS order hai</b></td><td>6</td><td>CSE 2003, 2008, 2017, IT 2008, 2023, <b>DS&amp;AI 2024</b></td></tr>
<tr><td><b>Edge types</b> (tree, back, forward, cross) aur discovery/finish time</td><td>9</td><td><b>DA 2026, DS&amp;AI 2024</b>, CSE 2026, 2024, 2018, 2025, IT 2006, IT 2007</td></tr>
<tr><td><b>BFS tree properties</b> (levels, distance, height)</td><td>6</td><td>CSE 2001, 2014, 2015, 2016, 2025 (×2)</td></tr>
<tr><td><b>Components / SCC / forest edges</b></td><td>7</td><td>CSE 2008, 2018, 2024, IT 2005, IT 2006, 1994</td></tr>
<tr><td><b>Topological sort</b> (valid orders, kitne orders)</td><td>4</td><td><b>DS&amp;AI 2024</b>, CSE 2007, 2014, 2016</td></tr>
<tr><td>Complexity, data structure, graph representation, DFS simulate (DA 2025)</td><td>9</td><td><b>DA 2025</b>, CSE 2000, 2014, 2016, IT 2005</td></tr>
</table></div>
<div class="remember">Topper ke 5 rule: (1) BFS = queue, DFS = stack/recursion. (2) Undirected DFS mein sirf <b>tree aur back edges</b> (cross nahi). (3) Undirected BFS mein har non-tree edge ke dono siron ka level fark ≤ 1. (4) DAG mein har edge (u, v) ke liye <b>f[u] > f[v]</b>, aur topo order = finish time ka ulta. (5) DFS forest ke edges = n − (components).</div>
<div class="remember">Valid DFS order check karne ka tareeka: ek stack rakho. Agla vertex stack ke top ka unvisited padosi hona chahiye; agar top ke saare padosi visit ho chuke, tabhi pop karke peeche jao.</div>`,
  qs: [
    {
      pyq: 'GATE DA 2026', type: 'mcq', level: 'Medium',
      q: `Consider a directed graph G = (V, E), where V is the finite set of vertices and E is the set of directed edges between the vertices. G may contain cycles but there is no self-loop. Further, G may not be strongly connected.<br><br>Let G<sup>R</sup> be the graph obtained by reversing the directions of all the edges in G without changing the set of vertices. Assume that Breadth First Search (BFS) or Depth First Search (DFS) from any given vertex v of a graph visits only the reachable vertices from v in that graph.<br><br>Which of the following statements must always be true, regardless of the structure of G?`,
      options: ['If u is a reachable vertex in the BFS of G<sup>R</sup> from v, then u is also a reachable vertex in the DFS of G from v.', 'In G<sup>R</sup>, the BFS traversal from v will visit exactly the same set of vertices as the DFS from v in G.', 'The order of vertices visited in the BFS of G<sup>R</sup> from v is the reverse of the order of vertices visited in the DFS of G from v.', 'If u is a reachable vertex in the DFS of G from v, then v is also a reachable vertex in the BFS of G<sup>R</sup> from u.'],
      answer: 3,
      think: ['BFS ya DFS, dono same <b>set</b> visit karte hain: jo reachable hai. Toh asli sawal reachability ka hai.', 'G mein v → u path hai ⇔ G<sup>R</sup> mein u → v path hai (har arrow ulta).'],
      steps: ['D: G mein v se u reachable → G<sup>R</sup> mein u se v reachable. Hamesha sach. ✓', 'A: G<sup>R</sup> mein v se u reachable matlab G mein u se v. Isse v se u nahi nikalta. ✗', 'B: G<sup>R</sup> mein v se reachable = G mein v tak pahunchne wale. G mein v se reachable = v se aage wale. Alag sets. ✗', 'C: order ka koi rishta nahi. ✗', 'Answer = <b>D</b>'],
      trick: 'Reverse graph ka mantra: <b>G mein a → b ⇔ G<sup>R</sup> mein b → a</b>. Chhota example (sirf ek edge v → u) se A, B turant toot jaate hain.'
    },
    {
      pyq: 'GATE DA 2025', type: 'nat', level: 'Medium',
      q: `Consider a directed graph G = (V, E), where V = {0, 1, 2, ..., 100} and E = {(i, j) : 0 &lt; j − i ≤ 2, for all i, j ∈ V}. Suppose the adjacency list of each vertex is in decreasing order of vertex number, and depth-first search (DFS) is performed at vertex 0. The number of vertices that will be discovered after vertex 50 is ______ (Answer in integer)`,
      answer: 75,
      think: ['Har vertex i ke do out-neighbours: i + 2 aur i + 1. Adjacency list decreasing hai, toh DFS pehle <b>i + 2</b> pe jaayega.', 'Toh DFS pehle saare even numbers pe chhalaang lagata hai: 0 → 2 → 4 → ... → 100. Phir backtrack karte hue odd numbers milte hain.'],
      steps: ['Forward: 0, 2, 4, ..., 100 discover (51 vertices). 50 bhi isi mein, aur 50 ke baad 52, 54, ..., 100 = 25 even vertices.', '100 pe dead end. Backtrack 98: uska i + 1 = 99 unvisited → discover 99. Phir 96 → 97, ... har even k ke liye k + 1.', 'Ye backtracking 98 se neeche 0 tak jaati hai, toh saare odd 1, 3, ..., 99 (50 vertices) 100 ke <b>baad</b> discover hote hain, yaani 50 ke bhi baad.', 'Total after 50 = 25 + 50 = 75. Answer = <b>75</b>'],
      trick: 'Chhota version chala ke pattern dekho (V = 0..6). DFS order: 0 2 4 6 5 3 1. "Pehle evens upar, phir odds neeche."'
    },
    {
      pyq: 'GATE DS&AI 2024', type: 'mcq', level: 'Medium',
      q: `Consider a state space where the start state is number 1. The successor function for the state numbered n returns two states numbered n + 1 and n + 2. Assume that the states in the unexpanded state list are expanded in the ascending order of numbers and the previously expanded states are not added to the unexpanded state list.<br><br>Which ONE of the following statements about breadth-first search (BFS) and depth-first search (DFS) is true, when reaching the goal state number 6?`,
      options: ['BFS expands more states than DFS.', 'DFS expands more states than BFS.', 'Both BFS and DFS expand equal number of states.', 'Both BFS and DFS do not reach the goal state number 6.'],
      answer: 2,
      think: ['"Ascending order mein expand" ka matlab: list mein jo sabse chhota number hai, woh pehle. Dono algorithms mein yahi rule.', 'Har state n se n + 1 sabse chhota successor hai. Toh dono 1, 2, 3, 4, 5, 6 isi order mein jaayenge.'],
      steps: ['BFS: expand 1 → {2, 3}; 2 → {3, 4}; 3 → {4, 5}; 4 → {5, 6}; 5; 6 goal.', 'DFS: expand 1 → {2, 3}; smallest 2 → {3, 4}; 3; 4; 5; 6 goal.', 'Dono 1 se 6 tak same states. Answer = <b>C</b>'],
      trick: 'Jab tie-breaking rule (ascending) dono pe same lage aur graph ek line jaisa ho, BFS aur DFS ka order same ho jaata hai.'
    },
    {
      pyq: 'GATE DS&AI 2024', type: 'mcq', level: 'Medium',
      q: `Consider performing depth-first search (DFS) on an undirected and unweighted graph G starting at vertex s. For any vertex u in G, d[u] is the length of the shortest path from s to u. Let (u, v) be an edge in G such that d[u] &lt; d[v]. If the edge (u, v) is explored first in the direction from u to v during the above DFS, then (u, v) becomes a ______ edge.`,
      options: ['tree', 'cross', 'back', 'gray'],
      answer: 0,
      think: ['Undirected DFS mein edge jab pehli baar explore hota hai, toh ya toh woh naye (white) vertex pe jaata hai (tree edge) ya kisi ancestor pe (back edge).', 'Agar v pehle hi visit ho chuka hota, toh v ne (v, u) ko pehle explore kar liya hota (undirected!). Par sawal kehta hai edge pehli baar u se v ki taraf explore hua.'],
      steps: ['u → v pehli baar explore, aur v abhi tak visit nahi hua tha (warna v ki adjacency list se ye edge pehle dekha jaata).', 'Unvisited vertex pe jaane wala edge = tree edge. Answer = <b>A</b>'],
      trick: 'Undirected DFS mein cross edge hota hi nahi. "Gray" edge type nahi, vertex ka colour hai.'
    },
    {
      pyq: 'GATE DS&AI 2024', type: 'msq', level: 'Easy',
      q: `Consider the directed acyclic graph (DAG) below:${drawGraph([['P', 60, 30], ['R', 200, 30], ['Q', 130, 100], ['S', 70, 170], ['V', 190, 170], ['U', 70, 240], ['T', 190, 240]], [[0, 2, null, 1], [1, 2, null, 1], [2, 3, null, 1], [2, 4, null, 1], [3, 5, null, 1], [4, 6, null, 1]], 260, 275)}Which of the following is/are valid vertex orderings that can be obtained from a topological sort of the DAG?`,
      options: ['P Q R S T U V', 'P R Q V S U T', 'P Q R S V U T', 'P R Q S V T U'],
      answer: [1, 3],
      think: ['Shartein likho: P, R dono Q se pehle. Q, S aur V se pehle. S, U se pehle. V, T se pehle.'],
      steps: ['A: Q, R se pehle aaya. ✗', 'C: Q, R se pehle. ✗', 'B: P R Q V S U T: P, R → Q → V, S; S → U; V → T. ✓', 'D: P R Q S V T U: ✓', 'Answer = <b>B, D</b>'],
      trick: 'Topo check: har edge u → v ke liye u pehle. Jo option pehli galat edge pe toote, kaat do.'
    },
    {
      pyq: 'GATE CSE 2026', type: 'msq', level: 'Medium',
      q: `Consider the following pseudocode for depth-first search (DFS) algorithm which takes a directed graph G(V, E) as input, where d[v] and f[v] are the discovery time and finishing time, respectively, of the vertex v ∈ V.<pre><code>DFS(G):                      Explore(G, v, t):
  unmark all v ∈ V             mark v
  t ← 0                        t ← t + 1
  for each v ∈ V                d[v] ← t
    if v is unmarked            for each (v, w) ∈ E
      t ← Explore(G, v, t)        if w is unmarked
    end if                          t ← Explore(G, w, t)
  end for                         end if
                                end for
                                t ← t + 1
                                f[v] ← t
                                return t</code></pre>Suppose that the input directed graph G(V, E) is a directed acyclic graph (DAG).<br>For an edge (u, v) ∈ E, which of the following options will NEVER be correct?`,
      options: ['d[u] &lt; d[v] &lt; f[v] &lt; f[u]', 'd[v] &lt; d[u] &lt; f[u] &lt; f[v]', 'd[v] &lt; f[v] &lt; d[u] &lt; f[u]', 'd[u] &lt; d[v] &lt; f[u] &lt; f[v]'],
      answer: [1, 3],
      think: ['Parenthesis theorem: do vertices ke intervals [d, f] ya toh ek doosre ke andar hote hain ya bilkul alag. Kabhi aadhe overlap nahi.', 'DAG mein back edge nahi hota, toh edge (u, v) ke liye hamesha f[u] > f[v].'],
      steps: ['A: v, u ke andar (tree/forward edge). Possible.', 'B: u, v ke andar, yaani v ancestor hai u ka, aur u → v edge = back edge. DAG mein cycle ban jaata. NEVER. ✓', 'C: v pehle poora khatam, phir u (cross edge). Possible.', 'D: intervals aadhe overlap. Parenthesis theorem todta hai. NEVER. ✓', 'Answer = <b>B, D</b>'],
      trick: 'DAG + DFS: <b>f[u] > f[v]</b> har edge pe. B aur D dono mein f[u] &lt; f[v], seedha out.'
    },
    {
      pyq: 'GATE CSE 2025', type: 'msq', level: 'Medium',
      q: `Which of the following statements regarding Breadth First Search (BFS) and Depth First Search (DFS) on an undirected simple graph G is/are TRUE?`,
      options: ['A DFS tree of G is a Shortest Path tree of G.', 'Every non-tree edge of G with respect to a DFS tree is a forward/back edge.', 'If (u, v) is a non-tree edge of G with respect to a BFS tree, then the distances from the source vertex s to u and v in the BFS tree are within ±1 of each other.', 'Both BFS and DFS can be used to find the connected components of G.'],
      answer: [1, 2, 3],
      think: ['Undirected graph ki do khaas baatein: DFS mein cross edge nahi, BFS mein non-tree edge ke levels mein fark ≤ 1.'],
      steps: ['A: triangle a-b-c, DFS a → b → c. c ki DFS depth 2, par shortest 1. ✗', 'B: undirected DFS mein non-tree edges ancestor-descendant ke beech (back/forward ek hi cheez). ✓', 'C: agar fark 2 hota toh BFS ne v ko u ke through pehle hi chhota distance de diya hota. ✓', 'D: dono se components milte hain. ✓', 'Answer = <b>B, C, D</b>'],
      trick: 'Shortest path tree (unweighted) = <b>BFS</b> tree. DFS tree kabhi guarantee nahi.'
    },
    {
      pyq: 'GATE CSE 2025', type: 'mcq', level: 'Medium',
      q: `Let G(V, E) be an undirected and unweighted graph with 100 vertices. Let d(u, v) denote the number of edges in a shortest path between vertices u and v in V. Let the maximum value of d(u, v), u, v ∈ V such that u ≠ v, be 30. Let T be any breadth-first-search tree of G. Which ONE of the given options is CORRECT for every such graph G?`,
      options: ['The height of T is exactly 15.', 'The height of T is exactly 30.', 'The height of T is at least 15.', 'The height of T is at least 30.'],
      answer: 2,
      think: ['Diameter (sabse lamba shortest path) = 30. BFS tree root r se har vertex ka shortest distance deta hai. Height h = max distance from r.', 'Kisi bhi do vertices u, v: d(u, v) ≤ d(u, r) + d(r, v) ≤ 2h.'],
      steps: ['30 = d(u, v) ≤ 2h → h ≥ 15.', 'h ≤ 30 bhi (koi distance diameter se zyada nahi), par exactly kuch nahi keh sakte (root kahan hai, us pe depend).', 'Answer = <b>C</b>'],
      trick: 'Radius ≥ diameter / 2. BFS tree ki height = root ki eccentricity.'
    },
    {
      pyq: 'GATE CSE 2025', type: 'nat', level: 'Medium',
      q: `Consider the following algorithm <b>someAlgo</b> that takes an undirected graph G as input.<ol><li>Let v be any vertex in G. Run BFS on G starting at v. Let u be a vertex in G at maximum distance from v as given by the BFS.</li><li>Run BFS on G again with u as the starting vertex. Let z be the vertex at maximum distance from u as given by the BFS.</li><li>Output the distance between u and z in G.</li></ol>The output of <b>someAlgo</b>(T) for the tree shown in the given figure is ______ (Answer in integer)${drawGraph([['', 147, 30], ['', 173, 90], ['', 253, 82], ['', 67, 68], ['', 120, 117], ['', 53, 147], ['', 33, 212], ['', 190, 155], ['', 122, 220], ['', 237, 197], ['', 280, 131], ['', 322, 68], ['', 358, 142], ['', 446, 145]], [[0, 1], [1, 2], [1, 4], [3, 4], [4, 5], [5, 6], [4, 7], [7, 8], [7, 9], [7, 10], [10, 11], [10, 12], [12, 13]], 470, 240, null, { r: 6 })}`,
      answer: 6,
      think: ['Ye famous "double BFS" trick hai: tree mein ye <b>diameter</b> (sabse lamba path) deta hai.', 'Toh bas tree ka sabse lamba path dhoondho.'],
      steps: ['Beech mein do "hub" nodes hain (left wala hub 4 branches, right wala hub 4 branches).', 'Sabse lamba: bottom-left leaf → uska parent → left hub → right hub → right-upper node → right chain ke do nodes → right-most leaf.', 'Edges gino: 1 + 1 + 1 + 1 + 1 + 1 = 6. Answer = <b>6</b>'],
      trick: 'Tree diameter = BFS do baar (kisi se bhi farthest u, phir u se farthest). O(n).'
    },
    {
      pyq: 'GATE CSE 2024', type: 'msq', level: 'Medium',
      q: `Let G be a directed graph and T a depth first search (DFS) spanning tree in G that is rooted at a vertex v. Suppose T is also a breadth first search (BFS) tree in G, rooted at v. Which of the following statements is/are TRUE for <i>every</i> such graph G and tree T?`,
      options: ['There are no back-edges in G with respect to the tree T', 'There are no cross-edges in G with respect to the tree T', 'There are no forward-edges in G with respect to the tree T', 'The only edges in G are the edges in T'],
      answer: [2],
      think: ['Forward edge = u se apne descendant (2+ level neeche) tak edge. Agar aisa edge hota, BFS us descendant ko u ke turant baad (level + 1 pe) daal deta. Toh tree BFS tree nahi rehta.', 'Back edge aur cross edge BFS ko nahi todte (woh upar ya bagal mein jaate hain).'],
      steps: ['C: forward edge BFS level todta, toh nahi ho sakta. ✓', 'A: v → a, a → v: DFS tree v → a, back edge a → v. BFS tree bhi same. Back edge possible. ✗', 'B: cross edge bhi possible (v → a, v → b, b → a). ✗', 'D: upar ke examples mein extra edges hain. ✗', 'Answer = <b>C</b>'],
      trick: 'DFS tree = BFS tree ⇒ <b>forward edge nahi</b>. Ek chhota counter-example har galat option ke liye.'
    },
    {
      pyq: 'GATE CSE 2024', type: 'nat', level: 'Easy',
      q: `The number of edges present in the forest generated by the DFS traversal of an undirected graph G with 100 vertices is 40. The number of connected components in G is ______`,
      answer: 60,
      think: ['Har component ka DFS tree: (vertices − 1) edges. Forest ke total edges = n − (components).'],
      steps: ['40 = 100 − c → c = 60. Answer = <b>60</b>'],
      trick: 'Forest: <b>edges = vertices − trees</b>. IT 2005 mein bhi yahi (n − k).'
    },
    {
      pyq: 'GATE CSE 2023', type: 'nat', level: 'Hard',
      q: `Let U = {1, 2, 3}. Let 2<sup>U</sup> denote the powerset of U. Consider an undirected graph G whose vertex set is 2<sup>U</sup>. For any A, B ∈ 2<sup>U</sup>, (A, B) is an edge in G if and only if (i) A ≠ B, and (ii) either A ⊊ B or B ⊊ A. For any vertex A in G, the set of all possible orderings in which the vertices of G can be visited in a Breadth First Search (BFS) starting from A is denoted by B(A).<br><br>If ∅ denotes the empty set, then the cardinality of B(∅) is ______`,
      answer: 5040,
      think: ['∅ har set ka proper subset hai. Toh ∅ baaki <b>saare 7</b> vertices se juda hai.', 'BFS ∅ se: pehle level mein sab 7 aa jaate hain, kisi bhi order mein.'],
      steps: ['Level 0: ∅. Level 1: saare 7 non-empty subsets, queue mein kisi bhi order mein.', 'Uske baad koi naya vertex nahi bacha.', 'Orders = 7! = 5040. Answer = <b>5040</b>'],
      trick: 'BFS orders gino: har level ke andar order free hota hai (jab tak parent order se constraint na aaye). Yahan ek hi level.'
    },
    {
      pyq: 'GATE CSE 2018', type: 'mcq', level: 'Medium',
      q: `Let G be a simple undirected graph. Let T<sub>D</sub> be a depth first search tree of G. Let T<sub>B</sub> be a breadth first search tree of G. Consider the following statements.<ol type="I"><li>No edge of G is a cross edge with respect to T<sub>D</sub>. (A cross edge in G is between two nodes neither of which is an ancestor of the other in T<sub>D</sub>).</li><li>For every edge (u, v) of G, if u is at depth i and v is at depth j in T<sub>B</sub>, then |i − j| = 1.</li></ol>Which of the statements above must necessarily be true?`,
      options: ['I only', 'II only', 'Both I and II', 'Neither I nor II'],
      answer: 0,
      think: ['I: undirected DFS ki property. II: BFS mein fark ≤ 1 hota hai, par 0 bhi ho sakta hai.'],
      steps: ['I: ✓.', 'II: triangle a-b-c, BFS from a: b, c dono depth 1. Edge (b, c) ka fark 0, 1 nahi. ✗', 'Answer = <b>A</b>'],
      trick: 'BFS non-tree edge: |i − j| ≤ 1 (0 ya 1). "= 1" jaal hai.'
    },
    {
      pyq: 'GATE CSE 2018', type: 'nat', level: 'Medium',
      q: `Let G be a graph with 100! vertices, with each vertex labelled by a distinct permutation of the numbers 1, 2, ..., 100. There is an edge between vertices u and v if and only if the label of u can be obtained by swapping two adjacent numbers in the label of v. Let y denote the degree of a vertex in G, and z denote the number of connected components in G. Then, y + 10z = ______`,
      answer: 109,
      think: ['Degree: ek permutation mein kitne adjacent swaps possible? 100 positions ke 99 padosi jode.', 'Components: adjacent swaps se koi bhi permutation kisi bhi permutation mein badal sakti hai (bubble sort yahi karta hai!). Toh graph connected.'],
      steps: ['y = 99.', 'z = 1.', 'y + 10z = 99 + 10 = 109. Answer = <b>109</b>'],
      trick: 'Bubble sort = adjacent swaps se kuch bhi sort. Isliye ek hi component.'
    },
    {
      pyq: 'GATE CSE 2017', type: 'mcq', level: 'Easy',
      q: `The Breadth First Search (BFS) algorithm has been implemented using the queue data structure. Which one of the following is a possible order of visiting the nodes in the graph below?${drawGraph([['M', 40, 30], ['N', 140, 30], ['O', 240, 30], ['R', 40, 120], ['Q', 140, 120], ['P', 240, 120]], [[0, 1], [1, 2], [0, 3], [0, 4], [1, 4], [2, 4], [2, 5], [4, 5]], 280, 150)}`,
      options: ['MNOPQR', 'NQMPOR', 'QMNROP', 'POQNMR'],
      answer: 3,
      think: ['BFS: pehle start ke <b>saare</b> padosi, phir unke padosi. Har option ko queue se check karo.'],
      steps: ['A: M ke padosi N, R, Q. Par M ke baad N, phir O aaya (O, M ka padosi nahi) jabki R, Q baaki. ✗', 'B: N ke padosi M, O, Q. N Q M, phir P aaya jabki O baaki. ✗', 'C: Q ke padosi M, N, O, P. Q M N, phir R aaya jabki O, P baaki. ✗', 'D: P ke padosi O, Q → P O Q. O ka naya padosi N → N. Q ka naya M → M. N kuch naya nahi, M ka R → R. ✓ Answer = <b>D</b>'],
      trick: 'BFS check: ek vertex ke saare padosi uske baad <b>lagataar</b> aane chahiye (jo pehle se na aaye hon).'
    },
    {
      pyq: 'GATE CSE 2016', type: 'nat', level: 'Medium',
      q: `Breadth First Search (BFS) is started on a binary tree beginning from the root vertex. There is a vertex t at a distance four from the root. If t is the n<sup>th</sup> vertex in this BFS traversal, then the maximum possible value of n is ______`,
      answer: 31,
      think: ['t level 4 pe hai. BFS mein levels 0–3 pehle aate hain, phir level 4. t ko jitna late ho sake utna late rakho: level 4 ka last vertex.'],
      steps: ['Levels 0–4 tak max nodes: 1 + 2 + 4 + 8 + 16 = 31.', 't us level ka last → 31st. Answer = <b>31</b>'],
      trick: 'Depth d tak perfect binary tree = 2<sup>d+1</sup> − 1 nodes.'
    },
    {
      pyq: 'GATE CSE 2016', type: 'mcq', level: 'Medium',
      q: `In an adjacency list representation of an undirected simple graph G = (V, E), each edge (u, v) has two adjacency list entries: [v] in the adjacency list of u, and [u] in the adjacency list of v. These are called twins of each other. A twin pointer is a pointer from an adjacency list entry to its twin. If |E| = m and |V| = n, and the memory size is not a constraint, what is the time complexity of the most efficient algorithm to set the twin pointer in each entry in each adjacency list?`,
      options: ['Θ(n<sup>2</sup>)', 'Θ(n + m)', 'Θ(m<sup>2</sup>)', 'Θ(n<sup>4</sup>)'],
      answer: 1,
      think: ['Memory free hai, toh ek n × n table bana lo (bina initialize kiye, ya hash). Har entry ka address table mein rakho, phir twin seedha lookup.'],
      steps: ['Pass 1: har list entry [v] in list u ke liye table[u][v] = us entry ka pointer. O(n + m).', 'Pass 2: entry [v] in list u ka twin = table[v][u]. O(1) each.', 'Total Θ(n + m). Answer = <b>B</b>'],
      trick: '"Memory not a constraint" = lookup table use karo. Graph ka har kaam O(n + m) mein karne ki koshish.'
    },
    {
      pyq: 'GATE CSE 2015', type: 'mcq', level: 'Medium',
      q: `Let G = (V, E) be a simple undirected graph, and s be a particular vertex in it called the source. For x ∈ V, let d(x) denote the shortest distance in G from s to x. A breadth first search (BFS) is performed starting at s. Let T be the resultant BFS tree. If (u, v) is an edge of G that is not in T, then which one of the following CANNOT be the value of d(u) − d(v)?`,
      options: ['−1', '0', '1', '2'],
      answer: 3,
      think: ['Edge (u, v) hai toh d(v) ≤ d(u) + 1 aur d(u) ≤ d(v) + 1. Toh |d(u) − d(v)| ≤ 1.'],
      steps: ['−1, 0, 1 possible. 2 kabhi nahi. Answer = <b>D</b>'],
      trick: 'Padosi vertices ki BFS distance mein fark max 1.'
    },
    {
      pyq: 'GATE CSE 2014', type: 'mcq', level: 'Easy',
      q: `Let G be a graph with n vertices and m edges. What is the tightest upper bound on the running time of Depth First Search on G, when G is represented as an adjacency matrix?`,
      options: ['Θ(n)', 'Θ(n + m)', 'Θ(n<sup>2</sup>)', 'Θ(m<sup>2</sup>)'],
      answer: 2,
      think: ['Adjacency matrix mein padosi dhoondhne ke liye poori row (n entries) padhni padti hai, chahe edges kam hon.'],
      steps: ['n vertices × n row = Θ(n²). Answer = <b>C</b>'],
      trick: 'Matrix → n². List → n + m. Representation pehle dekho.'
    },
    {
      pyq: 'GATE CSE 2014', type: 'mcq', level: 'Easy',
      q: `Consider the tree arcs of a BFS traversal from a source node W in an unweighted, connected, undirected graph. The tree T formed by the tree arcs is a data structure for computing`,
      options: ['the shortest path between every pair of vertices.', 'the shortest path from W to every vertex in the graph.', 'the shortest paths from W to only those nodes that are leaves of T.', 'the longest path in the graph.'],
      answer: 1,
      think: ['BFS tree = source se har vertex ka shortest path (unweighted). Sirf source se, har pair se nahi.'],
      steps: ['Answer = <b>B</b>'],
      trick: 'BFS = single-source shortest path for unweighted graphs.'
    },
    {
      pyq: 'GATE CSE 2008', type: 'mcq', level: 'Easy',
      q: `The Breadth First Search algorithm has been implemented using the queue data structure. One possible order of visiting the nodes of the following graph is:${drawGraph([['M', 40, 30], ['N', 140, 30], ['O', 240, 30], ['R', 40, 120], ['Q', 140, 120], ['P', 240, 120]], [[0, 1], [1, 2], [0, 3], [0, 4], [1, 4], [2, 5], [4, 5]], 280, 150)}`,
      options: ['MNOPQR', 'NQMPOR', 'QMNPRO', 'QMNPOR'],
      answer: 2,
      think: ['Har option ke start se BFS chalao.'],
      steps: ['Q ke padosi: M, N, P → Q M N P.', 'Phir M ke naye: R. N ke naye: O. → Q M N P R O.', 'C match. D mein O, R se pehle aaya, par queue mein M (jiska R hai) N se pehle tha. ✗', 'Answer = <b>C</b>'],
      trick: 'Queue = FIFO. Jis vertex ko pehle daala, uske bacche pehle aayenge.'
    },
    {
      pyq: 'GATE CSE 2003', type: 'mcq', level: 'Medium',
      q: `Consider the following graph:${drawGraph([['a', 170, 25], ['e', 40, 75], ['b', 170, 95], ['h', 190, 150], ['f', 300, 120], ['g', 170, 215]], [[0, 1], [0, 2], [0, 4], [1, 2], [1, 5], [2, 4], [2, 3], [3, 4], [3, 5], [5, 4]], 340, 240)}Among the following sequences:<ol type="I"><li>abeghf</li><li>abfehg</li><li>abfhge</li><li>afghbe</li></ol>Which are the depth-first traversals of the above graph?`,
      options: ['I, II and IV only', 'I and IV only', 'II, III and IV only', 'I, III and IV only'],
      answer: 3,
      think: ['Edges: a-b, a-e, a-f, e-b, e-g, b-f, b-h, h-f, h-g, g-f.', 'DFS rule: agla vertex current ka unvisited padosi hona chahiye; current ke saare padosi visit hone ke baad hi peeche jao.'],
      steps: ['I: a → b → e → g → h → f. Har step padosi. ✓', 'II: a → b → f, ab f ke unvisited padosi h, g hain, par agla e aaya (f-e edge nahi). ✗', 'III: a → b → f → h → g → e. ✓', 'IV: a → f → g → h → b → e. ✓', 'Answer = <b>D</b>'],
      trick: 'DFS galat tab hota hai jab current ke unvisited padosi bache hon aur hum kisi aur pe kood jaayein.'
    },
    {
      pyq: 'GATE CSE 2006', type: 'mcq', level: 'Medium',
      q: `Let T be a depth first search tree in an undirected graph G. Vertices u and v are leaves of this tree T. The degrees of both u and v in G are at least 2. which one of the following statements is true?`,
      options: ['There must exist a vertex w adjacent to both u and v in G', 'There must exist a vertex w whose removal disconnects u and v in G', 'There must exist a cycle in G containing u and v', 'There must exist a cycle in G containing u and all its neighbours in G'],
      answer: 3,
      think: ['DFS leaf u ke saare padosi uske <b>ancestors</b> hain (undirected DFS: non-tree edge = back edge). Degree ≥ 2 → kam se kam ek back edge.', 'u ke saare padosi root-to-u raste pe hain. Sabse upar wale padosi tak back edge + tree path = ek cycle jismein u aur uske saare padosi.'],
      steps: ['u ke padosi = parent + kuch ancestors (back edges).', 'Sabse upar wala padosi w: w → ... → u (tree path) + u → w (back edge) = cycle. Saare padosi is raste pe. ✓', 'A, B, C ke counter-examples bante hain. Answer = <b>D</b>'],
      trick: 'Undirected DFS leaf ke padosi = sirf ancestors. Yahi property sab kuch kholti hai.'
    },
    {
      pyq: 'GATE CSE 2001', type: 'mcq', level: 'Easy',
      q: `Consider an undirected, unweighted graph G. Let a breadth-first traversal of G be done starting from a node r. Let d(r, u) and d(r, v) be the lengths of the shortest paths from r to u and v respectively in G. If u is visited before v during the breadth-first traversal, which of the following statements is correct?`,
      options: ['d(r, u) &lt; d(r, v)', 'd(r, u) > d(r, v)', 'd(r, u) ≤ d(r, v)', 'None of the above'],
      answer: 2,
      think: ['BFS level by level chalta hai. Pehle visit = same ya chhota level.'],
      steps: ['Same level ke do vertices: d barabar. Toh ≤. Answer = <b>C</b>'],
      trick: '&lt; jaal hai (same level bhool gaye).'
    },
    {
      pyq: 'GATE CSE 2000', type: 'mcq', level: 'Easy',
      q: `The most appropriate matching for the following pairs<div class="tablewrap"><table class="t"><tr><td>X: depth first search</td><td>1: heap</td></tr><tr><td>Y: breadth first search</td><td>2: queue</td></tr><tr><td>Z: sorting</td><td>3: stack</td></tr></table></div>is:`,
      options: ['X − 1, Y − 2, Z − 3', 'X − 3, Y − 1, Z − 2', 'X − 3, Y − 2, Z − 1', 'X − 2, Y − 3, Z − 1'],
      answer: 2,
      think: ['DFS = stack, BFS = queue, sorting = heap (heap sort).'],
      steps: ['Answer = <b>C</b>'],
      trick: 'DFS = Stack (dono mein S/D... "Deep Stack"), BFS = Queue (line mein khade).'
    },
    {
      pyq: 'GATE CSE 2000', type: 'mcq', level: 'Medium',
      q: `Let G be an undirected graph. Consider a depth-first traversal of G, and let T be the resulting depth-first search tree. Let u be a vertex in G and let v be the first new (unvisited) vertex visited after visiting u in the traversal. Which of the following statement is always true?`,
      options: ['{u, v} must be an edge in G, and u is a descendant of v in T', '{u, v} must be an edge in G, and v is a descendant of u in T', 'If {u, v} is not an edge in G then u is a leaf in T', 'If {u, v} is not an edge in G then u and v must have the same parent in T'],
      answer: 2,
      think: ['u ke baad v aaya. Agar u ka koi unvisited padosi hota, toh DFS usi pe jaata (u-v edge hota). Agar u-v edge nahi, matlab u ke saare padosi visit ho chuke the, toh u ke koi bacche nahi bane.'],
      steps: ['{u, v} edge nahi → u se koi naya vertex nahi mila → u leaf. ✓ C', 'A, B: u leaf ho toh backtrack karke kisi aur se v milta hai, edge zaroori nahi. ✗', 'D: v kisi bhi upar wale ancestor ka baccha ho sakta hai. ✗', 'Answer = <b>C</b>'],
      trick: 'DFS mein "agla naya vertex padosi nahi" = pichhla vertex dead end (leaf) tha.'
    },
    {
      pyq: 'GATE CSE 1994', type: 'mcq', level: 'Easy',
      q: `Which of the following statements is false?`,
      options: ['Optimal binary search tree construction can be performed efficiently using dynamic programming', 'Breadth-first search cannot be used to find connected components of a graph', 'Given the prefix and postfix walks over a binary tree, the binary tree cannot be uniquely constructed.', 'Depth-first search can be used to find connected components of a graph'],
      answer: 1,
      think: ['BFS bhi har unvisited vertex se dobara chala ke components de deta hai.'],
      steps: ['B false. Answer = <b>B</b>'],
      trick: 'Components: BFS, DFS, Union-Find, teeno chalte hain.'
    },
    {
      pyq: 'GATE CSE 2008', type: 'mcq', level: 'Easy',
      q: `The most efficient algorithm for finding the number of connected components in an undirected graph on n vertices and m edges has time complexity`,
      options: ['Θ(n)', 'Θ(m)', 'Θ(m + n)', 'Θ(mn)'],
      answer: 2,
      think: ['DFS/BFS har vertex aur edge ek baar: O(n + m). Isolated vertices bhi gin ne hain, toh n chahiye; edges bhi padhne hain, toh m.'],
      steps: ['Answer = <b>C</b>'],
      trick: 'Graph traversal = Θ(V + E) (adjacency list).'
    },
    {
      pyq: 'GATE IT 2006', type: 'mcq', level: 'Medium',
      q: `Which of the following is the correct decomposition of the directed graph given below into its strongly connected components?${drawGraph([['P', 30, 80], ['Q', 110, 25], ['R', 190, 80], ['S', 110, 140], ['V', 290, 25], ['T', 330, 80], ['U', 290, 140]], [[0, 1, null, 1], [0, 2, null, 1], [1, 2, null, 1], [1, 4, null, 1], [1, 5, null, 1], [2, 5, null, 1], [2, 3, null, 1], [4, 5, null, 1], [5, 3, null, 1], [5, 6, null, 1], [3, 0, null, 1], [3, 6, null, 1]], 360, 170)}`,
      options: ['{P, Q, R, S}, {T}, {U}, {V}', '{P, Q, R, S, T, V}, {U}', '{P, Q, S, T, V}, {R}, {U}', '{P, Q, R, S, T, U, V}'],
      answer: 1,
      think: ['SCC = jahan har vertex se har vertex tak jaa sako. Cycles dhoondho.', 'U ke paas koi outgoing edge nahi, toh U akela.'],
      steps: ['Cycle: P → Q → R → S → P. Toh P, Q, R, S ek SCC mein.', 'T → S → P → Q → T: T bhi.', 'V: Q → V → T → S → P → Q: V bhi.', 'U: koi out-edge nahi. Alag.', 'Answer = <b>B</b>'],
      trick: 'Sink vertex (out-degree 0) hamesha akela SCC. Pehle use alag karo.'
    },
    {
      pyq: 'GATE CSE 2007', type: 'mcq', level: 'Easy',
      q: `Consider the DAG with V = {1, 2, 3, 4, 5, 6} shown below.${drawGraph([['1', 30, 80], ['2', 110, 25], ['3', 110, 140], ['4', 190, 80], ['5', 270, 25], ['6', 270, 140]], [[0, 1, null, 1], [0, 2, null, 1], [1, 4, null, 1], [1, 3, null, 1], [2, 3, null, 1], [2, 5, null, 1], [3, 4, null, 1], [3, 5, null, 1]], 300, 170)}Which of the following is not a topological ordering?`,
      options: ['1 2 3 4 5 6', '1 3 2 4 5 6', '1 3 2 4 6 5', '3 2 4 1 6 5'],
      answer: 3,
      think: ['1 ka in-degree 0, aur 1 → 2, 1 → 3. Toh har topo order 1 se shuru hoga.'],
      steps: ['D: 3 se shuru, par 1 → 3 edge hai. ✗', 'Answer = <b>D</b>'],
      trick: 'Sirf ek source (in-degree 0) ho toh woh hamesha pehle.'
    },
    {
      pyq: 'GATE CSE 2014', type: 'mcq', level: 'Easy',
      q: `Consider the directed graph below given.${drawGraph([['P', 40, 30], ['Q', 160, 30], ['R', 40, 140], ['S', 160, 140]], [[0, 1, null, 1], [0, 2, null, 1], [2, 1, null, 1], [3, 2, null, 1], [3, 1, null, 1]], 200, 170)}Which one of the following is <b>TRUE</b>?`,
      options: ['The graph does not have any topological ordering.', 'Both PQRS and SRQP are topological orderings.', 'Both PSRQ and SPRQ are topological orderings.', 'PSRQ is the only topological ordering.'],
      answer: 2,
      think: ['Edges: P → Q, P → R, R → Q, S → R, S → Q. P aur S dono source. Q sink.'],
      steps: ['P, S pehle (kisi bhi order mein), phir R, phir Q.', 'PSRQ ✓, SPRQ ✓. Answer = <b>C</b>'],
      trick: 'Do sources = unke beech order free = kam se kam 2 topo orders.'
    },
    {
      pyq: 'GATE CSE 2016', type: 'nat', level: 'Easy',
      q: `Consider the following directed graph:${drawGraph([['a', 30, 80], ['b', 110, 25], ['c', 210, 25], ['d', 110, 140], ['e', 210, 140], ['f', 290, 80]], [[0, 1, null, 1], [1, 2, null, 1], [2, 5, null, 1], [0, 3, null, 1], [3, 4, null, 1], [4, 5, null, 1]], 320, 170)}The number of different topological orderings of the vertices of the graph is ______`,
      answer: 6,
      think: ['a pehle, f last. Beech mein do chains: b → c aur d → e. Dono chains ko interleave karna hai.'],
      steps: ['4 slots mein se 2 b, c ke liye: C(4, 2) = 6 (andar ka order fix).', 'Answer = <b>6</b>'],
      trick: 'Do independent chains (lengths m, n) ke topo orders = C(m + n, m).'
    },
    {
      pyq: 'GATE IT 2005', type: 'mcq', level: 'Easy',
      q: `In a depth-first traversal of a graph G with n vertices, k edges are marked as tree edges. The number of connected components in G is`,
      options: ['k', 'k + 1', 'n − k − 1', 'n − k'],
      answer: 3,
      think: ['Forest: edges = vertices − trees.'],
      steps: ['k = n − c → c = n − k. Answer = <b>D</b>'],
      trick: 'Same as CSE 2024 (100 − 40 = 60).'
    },
    {
      pyq: 'GATE IT 2006', type: 'mcq', level: 'Medium',
      q: `Consider the depth-first-search of an undirected graph with 3 vertices P, Q, and R. Let discovery time d(u) represent the time instant when the vertex u is first visited, and finish time f(u) represent the time instant when the vertex u is last visited. Given that<div class="tablewrap"><table class="t"><tr><td>d(P) = 5 units</td><td>f(P) = 12 units</td></tr><tr><td>d(Q) = 6 units</td><td>f(Q) = 10 units</td></tr><tr><td>d(R) = 14 unit</td><td>f(R) = 18 units</td></tr></table></div>Which one of the following statements is TRUE about the graph?`,
      options: ['There is only one connected component', 'There are two connected components, and P and R are connected', 'There are two connected components, and Q and R are connected', 'There are two connected components, and P and Q are connected'],
      answer: 3,
      think: ['Intervals dekho: P [5, 12], Q [6, 10], R [14, 18].', 'Q ka interval P ke andar → Q, P ka descendant → connected. R alag interval, P khatam hone ke baad shuru → naya DFS tree.'],
      steps: ['Do trees: {P, Q} aur {R}. Answer = <b>D</b>'],
      trick: 'Nested interval = ancestor-descendant. Alag interval (undirected mein) = alag component ya alag branch.'
    },
    {
      pyq: 'GATE IT 2007', type: 'mcq', level: 'Medium',
      q: `A depth-first search is performed on a directed acyclic graph. Let d[u] denote the time at which vertex u is visited for the first time and f[u] the time at which the DFS call to the vertex u terminates. Which of the following statements is always TRUE for all edges (u, v) in the graph?`,
      options: ['d[u] &lt; d[v]', 'd[u] &lt; f[v]', 'f[u] &lt; f[v]', 'f[u] > f[v]'],
      answer: 3,
      think: ['DAG mein back edge nahi. Tree/forward edge mein v, u ke andar khatam; cross edge mein v pehle hi khatam. Dono mein f[v] &lt; f[u].'],
      steps: ['Cross edge pe d[u] > d[v] bhi ho sakta hai, toh A, B galat. Answer = <b>D</b>'],
      trick: 'Topological sort = decreasing finish time. Isiliye f[u] > f[v].'
    },
    {
      pyq: 'GATE IT 2008', type: 'mcq', level: 'Medium',
      q: `Consider the following sequence of nodes for the undirected graph given below:<ol><li>a b e f d g c</li><li>a b e f c g d</li><li>a d g e b c f</li><li>a d b c g e f</li></ol>A Depth First Search (DFS) is started at node a. The nodes are listed in the order they are first visited. Which of the above is/are possible output(s)?${drawGraph([['a', 30, 110], ['b', 100, 60], ['c', 200, 20], ['d', 100, 160], ['e', 200, 110], ['f', 300, 110], ['g', 200, 200]], [[0, 1], [0, 3], [1, 2], [1, 3], [1, 4], [2, 4], [2, 5], [3, 4], [3, 6], [4, 5], [4, 6], [5, 6]], 330, 225)}`,
      options: ['1 and 3 only', '2 and 3 only', '2, 3 and 4 only', '1, 2 and 3 only'],
      answer: 1,
      think: ['Stack rule se har sequence chalao.'],
      steps: ['1: a b e f d? f ke padosi c, e, g. d f ka padosi nahi, aur f ke unvisited c, g bache hain. ✗', '2: a b e f c (f-c ✓), c ke sab visit → back to f → g (f-g ✓) → d (g-d ✓). ✓', '3: a d g e b c f: d-g, g-e, e-b, b-c, c-f. ✓', '4: a d b c g? c ke padosi b, e, f; g nahi. c ke unvisited e, f bache. ✗', 'Answer = <b>B</b>'],
      trick: 'Har step pe poocho: "kya ye current ka padosi hai? Nahi toh kya current ke saare padosi khatam?"'
    },
    {
      pyq: 'GATE CSE 2003', type: 'mcq', level: 'Medium',
      q: `Let G = (V, E) be an undirected graph with a subgraph G<sub>1</sub> = (V<sub>1</sub>, E<sub>1</sub>). Weights are assigned to edges of G as follows.<br>w(e) = 0 if e ∈ E<sub>1</sub>, 1 otherwise<br>A single-source shortest path algorithm is executed on the weighted graph (V, E, w) with an arbitrary vertex v<sub>1</sub> of V<sub>1</sub> as the source. Which of the following can always be inferred from the path costs computed?`,
      options: ['The number of edges in the shortest paths from v<sub>1</sub> to all vertices of G', 'G<sub>1</sub> is connected', 'V<sub>1</sub> forms a clique in G', 'G<sub>1</sub> is a tree'],
      answer: 1,
      think: ['G₁ ke edges free (0). Agar V₁ ke saare vertices tak cost 0 aaye, toh v₁ se sab tak sirf G₁ edges se pahunch sakte hain.'],
      steps: ['V₁ ke har vertex ki cost 0 ⇔ G₁ connected (v₁ se). Toh ye infer ho sakta hai. Answer = <b>B</b>'],
      trick: '0-1 weights = "free edges" ka component check.'
    },
    {
      pyq: 'GATE IT 2005', type: 'mcq', level: 'Medium',
      q: `A sink in a directed graph is a vertex i such that there is an edge from every vertex j ≠ i to i and there is no edge from i to any other vertex. A directed graph G with n vertices is represented by its adjacency matrix A, where A[i][j] = 1 if there is an edge directed from vertex i to j and 0 otherwise. The following algorithm determines whether there is a sink in the graph G.<pre><code>i = 0;
do {
  j = i + 1;
  while ((j &lt; n) &amp;&amp; E1) j++;
  if (j &lt; n) E2;
} while (j &lt; n);
flag = 1;
for (j = 0; j &lt; n; j++)
  if ((j! = i) &amp;&amp; E3) flag = 0;
if (flag) printf("Sink exists");
else printf ("Sink does not exist");</code></pre>Choose the correct expressions for E1 and E2`,
      options: ['E1 : A[i][j] and E2 : i = j;', 'E1 : !A[i][j] and E2 : i = j + 1;', 'E1 : !A[i][j] and E2 : i = j;', 'E1 : A[i][j] and E2 : i = j + 1;'],
      answer: 2,
      think: ['i = current sink candidate. Agar A[i][j] = 1 (i se j edge), toh i sink nahi ho sakta (sink ka out-edge nahi). Candidate j ban jaata hai.', 'Jab tak A[i][j] = 0, j aage badhao.'],
      steps: ['E1 = !A[i][j] (edge nahi, aage chalo).', 'E2 = i = j (edge mila, j naya candidate).', 'Answer = <b>C</b>'],
      trick: 'Celebrity problem: ek pass mein candidate, doosre pass mein verify. O(n).'
    },
    {
      pyq: 'GATE IT 2005', type: 'mcq', level: 'Medium',
      q: `(Same sink-finding algorithm as previous question.) Choose the correct expression for E3`,
      options: ['(A[i][j] &amp;&amp; !A[j][i])', '(!A[i][j] &amp;&amp; A[j][i])', '(!A[i][j] || A[j][i])', '(A[i][j] || !A[j][i])'],
      answer: 3,
      think: ['Verify: i sink tabhi jab har j ≠ i ke liye A[i][j] = 0 aur A[j][i] = 1. Flag 0 karna hai jab ye toote.'],
      steps: ['Toota = A[i][j] = 1 (i ka out-edge) YA A[j][i] = 0 (j se i edge nahi).', 'E3 = A[i][j] || !A[j][i]. Answer = <b>D</b>'],
      trick: 'Condition ka ulta (negation): !(a && b) = !a || !b. Sink condition !A[i][j] && A[j][i] ka ulta.'
    }
  ]
});
