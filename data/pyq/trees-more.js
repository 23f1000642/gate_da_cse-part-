addPYQ('trees', {
  trend: `<h3>General tree, k-ary tree, heap sort aur 2026 ke naye sawal: 20 PYQs</h3>
<div class="tablewrap"><table class="t">
<tr><th>Pattern</th><th>Kitni baar</th><th>Example PYQs</th></tr>
<tr><td><b>k-ary tree: leaves = I(k − 1) + 1</b></td><td>5</td><td>CSE 1998, 2002, 2005, 2007, 1992</td></tr>
<tr><td><b>Traversal se tree / position / match</b></td><td>5</td><td><b>DA 2026</b>, CSE 2026 (×2), 2014, 2004</td></tr>
<tr><td><b>2026 ke naye BST / heap / full tree sawal</b></td><td>4</td><td>CSE 2026 (×4)</td></tr>
<tr><td>Heapify aur heap sort</td><td>2</td><td>CSE 2013, 2024</td></tr>
<tr><td>Degree sum, articulation point, left-child right-sibling code</td><td>4</td><td>CSE 1998, 2014, 2017, 2021</td></tr>
</table></div>
<div class="remember">k-ary formula: har internal node k children deta hai, toh edges = I·k, aur nodes = I·k + 1. Leaves = nodes − I = <b>I(k − 1) + 1</b>. k = 2 pe ye wahi "L = I + 1" ban jaata hai.</div>`,
  qs: [
    {
      pyq: 'GATE DA 2026', type: 'msq', level: 'Easy',
      q: `You are given the following Pre-order and In-order traversals of a Binary Tree T with nodes E, F, G, P, Q, R, S.<br><b>Pre-order:</b> P Q S E R F G<br><b>In-order:</b> S Q E P F R G<br><br>Which of the following statements is/are true about the Binary Tree T?`,
      options: ['Node P is the root of T', 'The Post-order traversal of T is: S E Q F G R P', 'Node Q has only one child', 'The left subtree of node R contains the node G'],
      answer: [0, 1],
      think: ['Pre ka pehla = root. Inorder mein root se split. Tree banao, phir har option check karo.'],
      steps: ['Root P. Inorder: left {S, Q, E}, right {F, R, G}.', 'Left pre "Q S E": root Q, S left, E right.', 'Right pre "R F G": root R, F left, G right.', 'Post-order: S E Q F G R P.', 'A ✓. B ✓. C: Q ke do children (S, E) ✗. D: R ka left F hai, G right mein ✗.', 'Answer = <b>A, B</b>'],
      trick: 'Pre + in se tree banana GATE DA ka favourite. 7 nodes ka perfect tree, 1 minute ka kaam. (Note: PDF mein option B ka sequence kata hua hai; answer key ke hisaab se ye sahi postorder hai.)'
    },
    {
      pyq: 'GATE CSE 2026', type: 'mcq', level: 'Easy',
      q: `The set T represents various traversals over binary tree. The set S represents the order of visiting nodes during a traversal.<div class="tablewrap"><table class="t"><tr><th>T</th><th>S</th></tr><tr><td>I: Inorder</td><td>L: left subtree, node, right subtree</td></tr><tr><td>II: Preorder</td><td>M: node, left subtree, right subtree</td></tr><tr><td>III: Postorder</td><td>N: left subtree, right subtree, node</td></tr></table></div>Which one of the following is the correct match from T to S?`,
      options: ['I − L, II − M, III − N', 'I − M, II − L, III − N', 'I − N, II − M, III − L', 'I − L, II − N, III − M'],
      answer: 0,
      think: ['Naam mein hi jawab hai: <b>pre</b> = node pehle, <b>in</b> = node beech mein, <b>post</b> = node baad mein.'],
      steps: ['In → L, Pre → M, Post → N. Answer = <b>A</b>'],
      trick: 'Pre/In/Post sirf "node kab visit hota hai" batate hain. Left hamesha right se pehle.'
    },
    {
      pyq: 'GATE CSE 2026', type: 'msq', level: 'Medium',
      q: `Let n be an odd number greater than 100. Consider a binary minheap with n elements stored in an array P whose index starts from 1.<br>Which of the following indices of P do/does NOT correspond to any leaf node of the minheap?`,
      options: ['(n + 1)/2', '(n − 1)/2', '(n − 3)/2', 'n'],
      answer: [1, 2],
      think: ['1-based heap mein internal nodes 1 se ⌊n/2⌋, leaves ⌊n/2⌋ + 1 se n.', 'n odd hai toh ⌊n/2⌋ = (n − 1)/2.'],
      steps: ['Internal: 1 ... (n − 1)/2. Leaves: (n + 1)/2 ... n.', 'A: (n + 1)/2 = pehla leaf. Leaf hai.', 'B: (n − 1)/2 = last internal. NOT leaf ✓.', 'C: (n − 3)/2 internal. NOT leaf ✓.', 'D: n = last leaf.', 'Answer = <b>B, C</b>'],
      trick: 'Chhota example: n = 7. Internal 1, 2, 3; leaves 4–7. (7−1)/2 = 3 ✓, (7−3)/2 = 2 ✓, (7+1)/2 = 4 leaf.'
    },
    {
      pyq: 'GATE CSE 2026', type: 'mcq', level: 'Medium',
      q: `Let P be the set of all integers from 1 to 15. Consider any order of insertion of the elements of P into a binary search tree that creates a complete binary tree.<br>Which one of the following elements can NEVER be the third element that is inserted?`,
      options: ['4', '2', '10', '5'],
      answer: 3,
      think: ['15 nodes ka complete (perfect) BST fix hai: root 8; level 1 pe 4, 12; level 2 pe 2, 6, 10, 14; leaves odd numbers.', 'Koi node tabhi insert ho sakta hai jab uske saare ancestors pehle aa chuke hon.'],
      steps: ['Pehla insert hamesha 8.', 'Doosra: 4 ya 12.', 'Teesra: agar doosra 4 tha toh 12, 2 ya 6. Agar 12 tha toh 4, 10 ya 14.', 'Teesre ke possible: {2, 4, 6, 10, 12, 14}. 5 ek leaf hai (level 3), use 3 ancestors chahiye (8, 4, 6). Teesra nahi ho sakta.', 'Answer = <b>D</b>'],
      trick: 'Depth d wala node kam se kam (d + 1)-th position pe insert hoga. 5 ki depth 3, toh 4th se pehle nahi.'
    },
    {
      pyq: 'GATE CSE 2026', type: 'nat', level: 'Medium',
      q: `The following sequence corresponds to the preorder traversal of a binary search tree T:<br>50, 25, 13, 40, 30, 47, 75, 60, 70, 80, 77<br><br>The position of the element 60 in the postorder traversal of T is ______ (answer in integer)<br>Note: The position begins with 1.`,
      answer: 7,
      think: ['Root 50. Left {25, 13, 40, 30, 47}, right {75, 60, 70, 80, 77}.', 'Postorder mein pehle poora left subtree (5 elements), phir right subtree ka postorder.'],
      steps: ['Left subtree ke 5 elements pehle: positions 1–5.', 'Right subtree: root 75, left {60, 70} (60 root, 70 uska right), right {80, 77}.', 'Right ka postorder: 70, 60, 77, 80, 75.', '60 right part mein 2nd → position 5 + 2 = 7. Answer = <b>7</b>'],
      trick: 'Poora postorder likhne ki zaroorat nahi. Jo subtree pehle aata hai uska size jodo, phir sirf apne subtree mein position dhoondho.'
    },
    {
      pyq: 'GATE CSE 2026', type: 'msq', level: 'Hard',
      q: `Consider a binary search tree (BST) with n leaf nodes (n > 0). Given any node V, the key present in the node is denoted as Val(V). All the keys present in the given BST are distinct. The keys belong to the set of real numbers.<br><br>For a node V, let Suc(V) denote the node that is its inorder successor. If a node V does not have an inorder successor, then Suc(V) is NULL. As there are no duplicates, if Suc(V) is not NULL, then Val(V) &lt; Val(Suc(V)).<br><br>Corresponding to every leaf node L<sub>i</sub> that has a non-NULL Suc(L<sub>i</sub>), a new key k<sub>i</sub> with the following property is to be inserted into the BST.<br>Val(L<sub>i</sub>) &lt; k<sub>i</sub> &lt; Val(Suc(L<sub>i</sub>))<br><br>Let K represent the list of all such new keys to be inserted into the BST.<br>Which of the following statements is/are true?`,
      options: ['K cannot have any duplicates', 'K will have at least one element', 'After inserting all keys from K, the height of the BST can increase at most by one', 'Number of nodes in the BST will double after inserting all keys from K'],
      answer: [0, 2],
      think: ['Har k<sub>i</sub> ek leaf aur uske successor ke <b>beech ke gap</b> mein hai. Alag leaves ke gaps alag (overlap nahi) hain.', 'k<sub>i</sub> kahan baithega? Leaf L<sub>i</sub> ke right child ke roop mein (kyunki L<sub>i</sub> aur successor ke beech koi node nahi).'],
      steps: ['A: alag gaps (L<sub>i</sub>, Suc(L<sub>i</sub>)) disjoint hain, toh keys alag. ✓', 'B: sirf ek node wala BST: woh leaf hai par successor NULL. K khaali. ✗', 'C: har naya key ek leaf ka child banta hai, toh height max +1. ✓', 'D: sirf leaves ke liye keys (aur last leaf ke liye nahi), internal nodes ke liye nahi. Double nahi. ✗', 'Answer = <b>A, C</b>'],
      trick: '"At least one" / "always" options ko <b>sabse chhote case</b> (1 node) pe test karo.'
    },
    {
      pyq: 'GATE CSE 2026', type: 'nat', level: 'Medium',
      q: `The height of a binary tree is the number of edges in the longest path from the root to a leaf in the tree. The maximum possible height of a full binary tree with 23 nodes is ______ (answer in integer)`,
      answer: 11,
      think: ['Full binary tree: har node ke 0 ya 2 children. 23 nodes → internal = (23 − 1)/2 = 11.', 'Height max karne ke liye "caterpillar" banao: har level pe ek internal node aur ek leaf.'],
      steps: ['Har internal node ek level aage le jaata hai. 11 internal nodes → 11 levels neeche.', 'Height = 11. Answer = <b>11</b>'],
      trick: 'Full binary tree ki max height = internal nodes = (n − 1)/2.'
    },
    {
      pyq: 'GATE CSE 2024', type: 'mcq', level: 'Medium',
      q: `An array [82, 101, 90, 11, 111, 75, 33, 131, 44, 93] is heapified. Which one of the following options represents the first three elements in the heapified array?`,
      options: ['82, 90, 101', '82, 11, 93', '131, 11, 93', '131, 111, 90'],
      answer: 3,
      think: ['"Heapified" bina bataye = max-heap (heap sort ka default). Bottom-up build-heap chalao.', 'Shortcut: root pe max (131) hoga. Toh A, B out. C mein 11 index 2 pe, jo max-heap mein ho nahi sakta.'],
      steps: ['Index 5 (111): child 93, theek.', 'Index 4 (11): children 131, 44 → swap → 131 at 4.', 'Index 3 (90): children 75, 33, theek.', 'Index 2 (101): children 131, 111 → swap 131 → 101 at 4, children 11, 44, theek. [82, 131, 90, 101, 111, ...]', 'Index 1 (82): children 131, 90 → swap → 82 at 2, children 101, 111 → swap 111 → 82 at 5, child 93 → swap.', 'Result: [131, 111, 90, 101, 93, 75, 33, 11, 44, 82]. Answer = <b>D</b>'],
      trick: 'Max-heap ka first element = max. Option dekho jismein 131 first aur doosra-teesra bhi bade hon.'
    },
    {
      pyq: 'GATE CSE 2013', type: 'mcq', level: 'Hard',
      q: `The number of elements that can be sorted in Θ(log n) time using heap sort is`,
      options: ['Θ(1)', 'Θ(√(log n))', 'Θ(log n / log log n)', 'Θ(log n)'],
      answer: 2,
      think: ['Heap sort k elements ko k log k mein sort karta hai. Hume k log k = Θ(log n) chahiye.'],
      steps: ['k = log n / log log n rakho.', 'k log k = (log n / log log n) × (log log n − log log log n) ≈ log n. ✓', 'Answer = <b>C</b>'],
      trick: 'k log k = X solve karna ho toh k ≈ X / log X.'
    },
    {
      pyq: 'GATE CSE 2021', type: 'msq', level: 'Medium',
      q: `An articulation point in a connected graph is a vertex such that removing the vertex and its incident edges disconnects the graph into two or more connected components.<br>Let T be a DFS tree obtained by doing DFS in a connected undirected graph G.<br>Which of the following options is/are correct?`,
      options: ['Root of T can never be an articulation point in G.', 'Root of T is an articulation point in G if and only if it has 2 or more children.', 'A leaf of T can be an articulation point in G.', 'If u is an articulation point in G such that x is an ancestor of u in T and y is a descendent of u in T, then all paths from x to y in G must pass through u.'],
      answer: [1],
      think: ['DFS tree mein undirected graph ke non-tree edges sirf ancestor-descendant ke beech hote hain (cross edge nahi).', 'Root ke do children ke subtrees ke beech koi edge nahi ho sakta. Toh root hatao toh woh alag.'],
      steps: ['A: galat, B ki wajah se.', 'B: 2+ children → subtrees sirf root se jude → articulation. 1 child → baaki sab ek subtree mein. ✓', 'C: leaf hatao, baaki DFS tree jud hi raha hai. ✗', 'D: u ke kisi doosre child ke subtree ke through back edge se x tak path ho sakta hai. ✗', 'Answer = <b>B</b>'],
      trick: 'DFS root articulation ⇔ ≥ 2 children. DFS leaf kabhi articulation nahi.'
    },
    {
      pyq: 'GATE CSE 2017', type: 'nat', level: 'Easy',
      q: `Let T be a tree with 10 vertices. The sum of the degrees of all the vertices in T is ______`,
      answer: 18,
      think: ['Tree mein edges = vertices − 1 = 9. Handshake: Σ degree = 2 × edges.'],
      steps: ['2 × 9 = 18. Answer = <b>18</b>'],
      trick: 'Tree: E = V − 1, Σdeg = 2(V − 1).'
    },
    {
      pyq: 'GATE CSE 2014', type: 'mcq', level: 'Medium',
      q: `Consider the pseudocode given below. The function DoSomething() takes as argument a pointer to the root of an arbitrary tree represented by the leftMostChild-rightSibling representation. Each node of the tree is of type treeNode.<pre><code>typedef struct treeNode* treeptr;
struct treeNode
{
  treeptr leftMostChild, rightSibling;
};
int DoSomething (treeptr tree)
{
  int value=0;
  if (tree != NULL) {
    if (tree->leftMostChild == NULL)
      value = 1;
    else
      value = DoSomething(tree->leftMostChild);
    value = value + DoSomething(tree->rightSibling);
  }
  return(value);
}</code></pre>When the pointer to the root of a tree is passed as the argument to DoSomething, the value returned by the function corresponds to the`,
      options: ['number of internal nodes in the tree.', 'height of the tree.', 'number of nodes without a right sibling in the tree.', 'number of leaf nodes in the tree'],
      answer: 3,
      think: ['+1 kab hota hai? Jab leftMostChild == NULL, yaani node ka koi child nahi = leaf.', 'Internal node khud kuch nahi jodta, sirf apne children ka total leta hai. Siblings bhi jod diye jaate hain.'],
      steps: ['Leaf → 1 + siblings ka total. Internal → children ka total + siblings ka total.', 'Toh poore tree ke leaves gine gaye. Answer = <b>D</b>'],
      trick: 'Same trick: dekho <b>"1" kahan add hota hai</b>. Sirf childless pe → leaf count.'
    },
    {
      pyq: 'GATE CSE 2014', type: 'mcq', level: 'Easy',
      q: `Consider the following rooted tree with the vertex labeled P as the root: P has children Q and R (in that order). Q has one child S. R has children T, U, V (in that order). U has one child W.<br><br>The order in which the nodes are visited during an in-order traversal of the tree is`,
      options: ['SQPTRWUV', 'SQPTUWRV', 'SQPTWUVR', 'SQPTRUWV'],
      answer: 0,
      think: ['General tree ka inorder: pehle child ka subtree, phir node, phir baaki children ke subtrees.'],
      steps: ['P: pehla child Q ka subtree → (S, Q), phir P, phir R ka subtree.', 'R: pehla child T, phir R, phir U ka subtree (W, U), phir V.', 'Full: S Q P T R W U V. Answer = <b>A</b>'],
      trick: 'General tree inorder = "first child, node, rest". Leaf with single child (Q-S, U-W) mein child pehle aata hai.'
    },
    {
      pyq: 'GATE CSE 2007', type: 'mcq', level: 'Easy',
      q: `A complete n-ary tree is a tree in which each node has n children or no children. Let I be the number of internal nodes and L be the number of leaves in a complete n-ary tree. If L = 41 and I = 10, what is the value of n?`,
      options: ['3', '4', '5', '6'],
      answer: 2,
      think: ['L = I(n − 1) + 1.'],
      steps: ['41 = 10(n − 1) + 1 → n − 1 = 4 → n = 5. Answer = <b>C</b>'],
      trick: 'Formula pe values daalo. 10 second.'
    },
    {
      pyq: 'GATE CSE 2005', type: 'mcq', level: 'Easy',
      q: `In a complete k-ary tree, every internal node has exactly k children. The number of leaves in such a tree with n internal node is:`,
      options: ['nk', '(n − 1)k + 1', 'n(k − 1) + 1', 'n(k − 1)'],
      answer: 2,
      think: ['Total nodes = nk + 1 (har internal k children deta hai, + root). Leaves = total − internal.'],
      steps: ['nk + 1 − n = n(k − 1) + 1. Answer = <b>C</b>'],
      trick: 'k = 2 daalo: n + 1. Binary tree ka formula. ✓'
    },
    {
      pyq: 'GATE CSE 2004', type: 'mcq', level: 'Easy',
      q: `Level order traversal of a rooted tree can be done by starting from the root and performing`,
      options: ['preorder traversal', 'in-order traversal', 'depth first search', 'breadth first search'],
      answer: 3,
      think: ['Level by level = pehle paas wale, phir door wale = BFS (queue).'],
      steps: ['Answer = <b>D</b>'],
      trick: 'Level order = BFS = queue. Pre/in/post = DFS = stack/recursion.'
    },
    {
      pyq: 'GATE CSE 2002', type: 'mcq', level: 'Easy',
      q: `The number of leaf nodes in a rooted tree of n nodes, with each node having 0 or 3 children is:`,
      options: ['n/2', '(n − 1)/3', '(n − 1)/2', '(2n + 1)/3'],
      answer: 3,
      think: ['Internal I, k = 3. n = 3I + 1 → I = (n − 1)/3. L = n − I.'],
      steps: ['L = n − (n − 1)/3 = (3n − n + 1)/3 = (2n + 1)/3. Answer = <b>D</b>'],
      trick: 'Check: n = 4 (root + 3 leaves) → (8 + 1)/3 = 3 ✓.'
    },
    {
      pyq: 'GATE CSE 1998', type: 'mcq', level: 'Easy',
      q: `A complete n-ary tree is one in which every node has 0 or n sons. If x is the number of internal nodes of a complete n-ary tree, the number of leaves in it is given by`,
      options: ['x(n − 1) + 1', 'xn − 1', 'xn + 1', 'x(n + 1)'],
      answer: 0,
      think: ['Same formula: L = I(k − 1) + 1, yahan I = x, k = n.'],
      steps: ['x(n − 1) + 1. Answer = <b>A</b>'],
      trick: 'Ye formula 1998, 2005, 2007 teeno mein. Ek baar samjho, teen marks.'
    },
    {
      pyq: 'GATE CSE 1998', type: 'msq', level: 'Medium',
      q: `Which of the following statements is false?`,
      options: ['A tree with a n nodes has (n − 1) edges', 'A labeled rooted binary tree can be uniquely constructed given its postorder and preorder traversal results.', 'A complete binary tree with n internal nodes has (n + 1) leaves.', 'The maximum number of nodes in a binary tree of height h is 2<sup>h+1</sup> − 1'],
      answer: [1, 2],
      think: ['Har statement ko counter-example se test karo.'],
      steps: ['A: tree ki definition. True.', 'B: pre + post se unique nahi (ek child left/right). False.', 'C: "complete" binary tree mein last level adhoora ho sakta hai, toh kisi node ka ek hi child ho sakta hai. Jaise 2 nodes: 1 internal, 1 leaf (n + 1 = 2 nahi). False.', 'D: True.', 'Answer = <b>B, C</b>'],
      trick: '<b>Complete</b> (last level left se bhara) ≠ <b>full</b> (0 ya 2 children). L = I + 1 sirf full mein.'
    },
    {
      pyq: 'GATE CSE 1992', type: 'msq', level: 'Medium',
      q: `A 2−3 tree is such that<ol type="a"><li>All internal nodes have either 2 or 3 children</li><li>All paths from root to the leaves have the same length</li></ol>The number of internal nodes of a 2−3 tree having 9 leaves could be`,
      options: ['4', '5', '6', '7'],
      answer: [0, 3],
      think: ['9 leaves ko upar group karte jao. Har level pe groups of 2 ya 3.'],
      steps: ['Sab 3-3: 9 leaves → 3 nodes → 1 root. Internal = 3 + 1 = 4. ✓', 'Height 3: 9 leaves → 4 nodes (2+2+2+3) → 2 nodes (2+2) → 1 root. Internal = 4 + 2 + 1 = 7. ✓', '5 ya 6 banane ki koshish karo: 9 leaves ke upar 3 ya 4 nodes hi ban sakte hain; 3 → 1 (total 4), 4 → 2 → 1 (total 7). 5, 6 possible nahi.', 'Answer = <b>A, D</b>'],
      trick: 'Har level pe "kitne parent possible" = ⌈x/3⌉ se ⌊x/2⌋. Level by level options gino.'
    }
  ]
});
