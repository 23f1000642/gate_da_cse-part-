addPYQ('trees', {
  trend: `<h3>Binary Tree: 40 PYQs</h3>
<div class="tablewrap"><table class="t">
<tr><th>Pattern</th><th>Kitni baar</th><th>Example PYQs</th></tr>
<tr><td><b>Leaves vs degree-2 nodes</b> (L = I₂ + 1) aur node/height formulas</td><td>11</td><td>CSE 1995, 2007, 2015 (×3), 2025, <b>DA 2024</b>, IT 2006</td></tr>
<tr><td><b>Kaun se traversals tree ko unique banate hain</b> / do se teesra nikalo</td><td>8</td><td>CSE 1987, 2004, 2007, 2018, <b>DA 2024</b>, IT 2004, IT 2008</td></tr>
<tr><td><b>Recursive code kya ginta hai</b> (height, leaves, sum)</td><td>4</td><td>CSE 2004, 2007, 2012, 2023</td></tr>
<tr><td><b>Array mein tree</b> (parent/level index, size)</td><td>3</td><td>CSE 2006, IT 2006 (×2)</td></tr>
<tr><td>Expression tree, expected distance, BFS vs DFS, balanced tree height</td><td>10</td><td>CSE 2000, 2002, 2016, 2019, 2021</td></tr>
</table></div>
<div class="remember">Binary tree ke 3 formula: (1) <b>leaves = (degree-2 nodes) + 1</b>. (2) Height h ke tree mein nodes h+1 se 2<sup>h+1</sup>−1 tak. (3) Unique tree ke liye <b>inorder zaroori</b> (full binary tree mein pre + post bhi chalta hai).</div>`,
  qs: [
    {
      pyq: 'GATE DS&AI 2024', type: 'msq', level: 'Medium',
      q: `Consider the following tree traversals on a full binary tree:<ol type="i"><li>Preorder</li><li>Inorder</li><li>Postorder</li></ol>Which of the following traversal options is/are sufficient to uniquely reconstruct the full binary tree?`,
      options: ['(i) and (ii)', '(ii) and (iii)', '(i) and (iii)', '(ii) only'],
      answer: [0, 1, 2],
      think: ['"Full binary tree" = har node ke 0 ya 2 children. Ye shart bahut kuch badal deti hai.', 'Normal tree mein pre + post se problem hoti hai kyunki ek child left hai ya right, pata nahi chalta. Full tree mein ek child wala node hota hi nahi!'],
      steps: ['Inorder + preorder: kisi bhi binary tree ke liye unique. ✓', 'Inorder + postorder: kisi bhi binary tree ke liye unique. ✓', 'Pre + post: full binary tree mein unique (pre ka doosra element = left child, post mein usko dhoondh ke left subtree ka size mil jaata hai). ✓', 'Sirf inorder: ek hi inorder ke kai trees (jaise 3 nodes ke 5 shapes). ✗', 'Answer = <b>A, B, C</b>'],
      trick: 'Unique tree: <b>inorder + (pre ya post)</b> hamesha. <b>Pre + post</b> sirf full binary tree mein. Akela koi bhi traversal kabhi nahi.'
    },
    {
      pyq: 'GATE DS&AI 2024', type: 'msq', level: 'Hard',
      q: `Let H, I, L, and N represent height, number of internal nodes, number of leaf nodes, and the total number of nodes respectively in a rooted binary tree.<br>Which of the following statements is/are always TRUE?`,
      options: ['L ≤ I + 1', 'H + 1 ≤ N ≤ 2<sup>H+1</sup> − 1', 'H ≤ I ≤ 2<sup>H</sup> − 1', 'H ≤ L ≤ 2<sup>H−1</sup>'],
      answer: [0, 1, 2],
      think: ['"Always true" check karne ka best tareeka: do extreme trees pe test karo. (1) Skewed line, (2) perfect tree.', 'Height = edges (single node ki height 0).'],
      steps: ['A: L = (degree-2 nodes) + 1 ≤ I + 1, kyunki degree-2 nodes internal nodes ka hissa hain. ✓', 'B: sabse kam nodes = line = H+1. Sabse zyada = perfect = 2<sup>H+1</sup> − 1. ✓', 'C: internal nodes: line mein H (last chhod ke sab), perfect mein 2<sup>H</sup> − 1. ✓', 'D: skewed line, H = 5, L = 1. H ≤ L toota. ✗', 'Answer = <b>A, B, C</b>'],
      trick: '"Always true" sawal = <b>skewed tree pe test</b>. Zyaadatar galat option wahin toot jaata hai.'
    },
    {
      pyq: 'GATE CSE 2025', type: 'mcq', level: 'Easy',
      q: `Consider a binary tree T in which every node has either zero or two children. Let n > 0 be the number of nodes in T.<br>Which ONE of the following is the number of nodes in T that have exactly two children?`,
      options: ['(n − 2)/2', '(n − 1)/2', 'n/2', '(n + 1)/2'],
      answer: 1,
      think: ['Sirf do type ke node: leaves (L) aur 2-children wale (I). L = I + 1.'],
      steps: ['n = L + I = (I + 1) + I = 2I + 1.', 'I = (n − 1)/2. Answer = <b>B</b>', 'Check: 3 nodes (root + 2 leaves) → I = 1 = (3 − 1)/2 ✓'],
      trick: 'Full binary tree: n hamesha odd, internal = (n−1)/2, leaves = (n+1)/2.'
    },
    {
      pyq: 'GATE CSE 2023', type: 'mcq', level: 'Medium',
      q: `Consider the C function foo and the binary tree shown.<pre><code>typedef struct node {
  int val;
  struct node *left, *right;
} node;

int foo(node *p) {
  int retval;
  if (p == NULL)
    return 0;
  else {
    retval = p->val + foo(p->left) + foo(p->right);
    printf("%d ", retval);
    return retval;
  }
}</code></pre>${drawTree(['10', ['5', ['3'], ['8']], ['11', null, ['13']]])}When foo is called with a pointer to the root node of the given binary tree, what will it print?`,
      options: ['3 8 5 13 11 10', '3 5 8 10 11 13', '3 8 16 13 24 50', '3 16 8 50 24 13'],
      answer: 2,
      think: ['printf dono recursive calls ke <b>baad</b> hai, toh ye postorder mein print karega.', 'Aur print kya hoga? Node ki value nahi, uske <b>poore subtree ka sum</b>.'],
      steps: ['Postorder: 3, 8, 5, 13, 11, 10.', 'Sums: 3 → 3, 8 → 8, 5 → 5+3+8 = 16, 13 → 13, 11 → 11+13 = 24, 10 → 10+16+24 = 50.', 'Print: 3 8 16 13 24 50. Answer = <b>C</b>'],
      trick: 'Option A sirf postorder hai (jaal). Dekho print kya ho raha hai: <code>retval</code> = subtree sum.'
    },
    {
      pyq: 'GATE CSE 2021', type: 'nat', level: 'Easy',
      q: `Consider a complete binary tree with 7 nodes. Let A denote the set of first 3 elements obtained by performing Breadth-First Search (BFS) starting from the root. Let B denote the set of first 3 elements obtained by performing Depth-First Search (DFS) starting from the root.<br><br>The value of |A − B| is ______`,
      answer: 1,
      think: ['BFS level-wise jaata hai, DFS pehle gehraai mein.'],
      steps: ['Nodes: root R, children X, Y, grandchildren.', 'BFS first 3: R, X, Y.', 'DFS first 3: R, X, X ka child.', 'A − B = {Y}. Size 1. Answer = <b>1</b>'],
      trick: 'BFS = chaudai (level), DFS = gehraai. Pehle 2 hamesha same (root + pehla child), teesre pe raaste alag.'
    },
    {
      pyq: 'GATE CSE 2019', type: 'nat', level: 'Hard',
      q: `Let T be a full binary tree with 8 leaves. (A full binary tree has every level full.) Suppose two leaves a and b of T are chosen uniformly and independently at random. The expected value of the distance between a and b in T (ie., the number of edges in the unique path between a and b) is (rounded off to 2 decimal places) ______`,
      answer: 4.25,
      think: ['8 leaves, height 3. a fix karo (symmetry), b ke 8 choices.', '"Independently" = b, a ke barabar bhi ho sakta hai (distance 0).'],
      steps: ['b = a: 1 leaf, distance 0.', 'b = sibling: 1 leaf, distance 2.', 'b same grandparent ke neeche, doosri taraf: 2 leaves, distance 4.', 'b root ki doosri taraf: 4 leaves, distance 6.', 'E = (0 + 2 + 2×4 + 4×6)/8 = 34/8 = 4.25. Answer = <b>4.25</b>'],
      trick: 'Expected value = Σ (distance × kitne leaves) / total. Ek leaf fix karke symmetry se gino.'
    },
    {
      pyq: 'GATE CSE 2018', type: 'nat', level: 'Medium',
      q: `The postorder traversal of a binary tree is 8, 9, 6, 7, 4, 5, 2, 3, 1. The inorder traversal of the same tree is 8, 6, 9, 4, 7, 2, 5, 1, 3. The height of a tree is the length of the longest path from the root to any leaf. The height of the binary tree above is ______`,
      answer: 4,
      think: ['Postorder ka last = root. Inorder mein root ke left wale = left subtree. Recursively split.'],
      steps: ['Root 1. Inorder: left {8, 6, 9, 4, 7, 2, 5}, right {3}.', 'Left subtree root (post ka last of left part) = 2. Inorder: left {8, 6, 9, 4, 7}, right {5}.', 'Uska root 4. Left {8, 6, 9}, right {7}.', 'Root 6: left 8, right 9.', 'Path: 1 → 2 → 4 → 6 → 8 = 4 edges. Answer = <b>4</b>'],
      trick: 'Post + in se tree: <b>post ka last = root</b>, inorder mein usse split. Har level pe dohraao.'
    },
    {
      pyq: 'GATE CSE 2016', type: 'mcq', level: 'Medium',
      q: `Consider the following New-order strategy for traversing a binary tree:<ul><li>Visit the root;</li><li>Visit the right subtree using New-order;</li><li>Visit the left subtree using New-order;</li></ul>The New-order traversal of the expression tree corresponding to the reverse polish expression<pre><code>3 4 * 5 - 2 ^ 6 7 * 1 + -</code></pre>is given by:`,
      options: ['+ − 1 6 7 * 2 ^ 5 − 3 4 *', '− + 1 * 6 7 ^ 2 − 5 * 3 4', '− + 1 * 7 6 ^ 2 − 5 * 4 3', '1 7 6 * + 2 5 4 3 * − ^ −'],
      answer: 2,
      think: ['Pehle postfix se expression tree banao (stack se). Phir root → right → left padho.', 'New-order = preorder ka mirror = postorder ka bilkul <b>ulta</b>!'],
      steps: ['Postfix: 3 4 * 5 - 2 ^ 6 7 * 1 + -', 'Root → right → left = postorder (left → right → root) ka reverse.', 'Postfix ko ulta padho: − + 1 * 7 6 ^ 2 − 5 * 4 3', 'Answer = <b>C</b>'],
      trick: 'Root-Right-Left = Postorder ulta. Expression tree banane ki bhi zaroorat nahi, bas string reverse karo.'
    },
    {
      pyq: 'GATE CSE 2015', type: 'mcq', level: 'Easy',
      q: `The height of a tree is the length of the longest root-to-leaf path in it. The maximum and minimum number of nodes in a binary tree of height 5 are`,
      options: ['63 and 6, respectively', '64 and 5, respectively', '32 and 6, respectively', '31 and 5, respectively'],
      answer: 0,
      think: ['Max = perfect tree, min = line.'],
      steps: ['Max = 2<sup>5+1</sup> − 1 = 63.', 'Min = 5 + 1 = 6.', 'Answer = <b>A</b>'],
      trick: 'Height h (edges): max 2<sup>h+1</sup>−1, min h+1.'
    },
    {
      pyq: 'GATE CSE 2015', type: 'nat', level: 'Easy',
      q: `A binary tree T has 20 leaves. The number of nodes in T having two children is ______`,
      answer: 19,
      think: ['L = (2-children nodes) + 1. 1-child nodes ka koi farak nahi padta.'],
      steps: ['20 = I₂ + 1 → I₂ = 19. Answer = <b>19</b>'],
      trick: 'Har baar ek leaf ko 2 children do toh leaves +1 aur degree-2 nodes +1. Fark hamesha 1 rehta hai.'
    },
    {
      pyq: 'GATE CSE 2015', type: 'nat', level: 'Easy',
      q: `Consider a binary tree T that has 200 leaf nodes. Then the number of nodes in T that have exactly two children are ______`,
      answer: 199,
      think: ['Same formula: I₂ = L − 1.'],
      steps: ['200 − 1 = 199. Answer = <b>199</b>'],
      trick: 'Ek hi saal (2015) mein do set mein same concept. Formula yaad = 2 free marks.'
    },
    {
      pyq: 'GATE CSE 2014', type: 'nat', level: 'Medium',
      q: `Consider a rooted n node binary tree represented using pointers. The best upper bound on the time required to determine the number of subtrees having exactly 4 nodes is O(n<sup>a</sup> log<sup>b</sup> n). Then the value of a + 10b is ______`,
      answer: 1,
      think: ['Ek postorder traversal mein har node ka subtree size nikal sakte hain: size = left + right + 1.', 'Saath mein gino kitne ka size 4 hai.'],
      steps: ['Postorder, har node O(1) kaam. Total O(n).', 'n<sup>1</sup> log<sup>0</sup> n → a = 1, b = 0.', 'a + 10b = 1. Answer = <b>1</b>'],
      trick: 'Subtree se related koi bhi cheez (size, height, sum, count) = ek postorder = O(n).'
    },
    {
      pyq: 'GATE CSE 2012', type: 'mcq', level: 'Medium',
      q: `The height of a tree is defined as the number of edges on the longest path in the tree. The function shown in the pseudo-code below is invoked as height(root) to compute the height of a binary tree rooted at the tree pointer root.<pre><code>int height(treeptr n)
{ if(n == NULL) return -1;
  if(n -> left == NULL)
    if(n -> right == NULL) return 0;
    else return B1;   // Box 1
  else{h1 = height(n -> left);
    if(n -> right == NULL) return (1+h1);
    else{h2 = height(n -> right);
      return B2;  // Box 2
    }
  }
}</code></pre>The appropriate expressions for the two boxes B1 and B2 are:`,
      options: ['B1: (1 + height(n → right)); B2: (1 + max(h1, h2))', 'B1: (height(n → right)); B2: (1 + max(h1, h2))', 'B1: height(n → right); B2: max(h1, h2)', 'B1: (1 + height(n → right)); B2: max(h1, h2)'],
      answer: 0,
      think: ['Height = 1 + (bacchon mein sabse badi height). Har case mein "1 +" chahiye kyunki n se child tak ek edge hai.'],
      steps: ['B1: sirf right child hai → 1 + height(right).', 'B2: dono hain → 1 + max(h1, h2).', 'Answer = <b>A</b>'],
      trick: 'Doosri branch dekho: <code>return (1+h1)</code>. Same pattern har jagah lagega. Code khud hint deta hai.'
    },
    {
      pyq: 'GATE CSE 2011', type: 'mcq', level: 'Easy',
      q: `We are given a set of n distinct elements and an unlabeled binary tree with n nodes. In how many ways can we populate the tree with the given set so that it becomes a binary search tree?`,
      options: ['0', '1', 'n!', '(1/(n+1)) · <sup>2n</sup>C<sub>n</sub>'],
      answer: 1,
      think: ['Shape fix hai. BST ka inorder sorted hona chahiye.', 'Shape ka inorder sequence fix hai, aur usme sorted values ek hi tarike se bhari ja sakti hain.'],
      steps: ['Inorder mein nodes ko visit karo, aur 1st smallest, 2nd smallest ... daalte jao.', 'Ek hi tarika. Answer = <b>B</b>'],
      trick: 'Catalan (D) tab jab shape free ho. Shape fix + values fix = 1 BST.'
    },
    {
      pyq: 'GATE CSE 2010', type: 'mcq', level: 'Medium',
      q: `In a binary tree with n nodes, every node has an odd number of descendants. Every node is considered to be its own descendant. What is the number of nodes in the tree that have exactly one child?`,
      options: ['0', '1', '(n − 1)/2', 'n − 1'],
      answer: 0,
      think: ['Descendants (khud ko milake) = subtree size. Har subtree ka size odd.', 'Agar kisi node ka ek hi child ho: size = 1 + (child ka size) = 1 + odd = even. Contradiction!'],
      steps: ['Leaf: size 1 (odd) ✓.', '2 children: 1 + odd + odd = odd ✓.', '1 child: 1 + odd = even ✗. Aisa node ho hi nahi sakta.', 'Answer = <b>A</b> (0)'],
      trick: 'Odd/even wale sawal mein "1 + odd = even" jaisi parity lagao.'
    },
    {
      pyq: 'GATE CSE 2007', type: 'mcq', level: 'Easy',
      q: `The height of a binary tree is the maximum number of edges in any root to leaf path. The maximum number of nodes in a binary tree of height h is:`,
      options: ['2<sup>h</sup> − 1', '2<sup>h−1</sup> − 1', '2<sup>h+1</sup> − 1', '2<sup>h+1</sup>'],
      answer: 2,
      think: ['Perfect tree: levels 0 se h, har level pe 2<sup>level</sup>.'],
      steps: ['1 + 2 + 4 + ... + 2<sup>h</sup> = 2<sup>h+1</sup> − 1. Answer = <b>C</b>', 'Check: h = 0 → 1 node ✓.'],
      trick: 'h = 0 daal ke check karo: sirf C 1 deta hai.'
    },
    {
      pyq: 'GATE CSE 2007', type: 'mcq', level: 'Easy',
      q: `The maximum number of binary trees that can be formed with three unlabeled nodes is:`,
      options: ['1', '5', '4', '3'],
      answer: 1,
      think: ['Unlabeled = sirf shapes ginne hain = Catalan C₃.'],
      steps: ['Shapes: LL-line, LR-zigzag, RL-zigzag, RR-line, aur balanced (root + 2 children) = 5.', 'Answer = <b>B</b>'],
      trick: 'Unlabeled shapes = Catalan C<sub>n</sub>. Labeled trees = C<sub>n</sub> × n!.'
    },
    {
      pyq: 'GATE CSE 2007', type: 'mcq', level: 'Medium',
      q: `The inorder and preorder traversal of a binary tree are d b e a f c g and a b d e c f g, respectively.<br>The postorder traversal of the binary tree is:`,
      options: ['d e b f g c a', 'e d b g f c a', 'e d b f g c a', 'd e f g b c a'],
      answer: 0,
      think: ['Pre ka pehla = root a. Inorder mein a ke left {d, b, e}, right {f, c, g}.'],
      steps: ['Left: pre "b d e" → root b, left d, right e. Post: d e b.', 'Right: pre "c f g" → root c, left f, right g. Post: f g c.', 'Full post: d e b f g c a. Answer = <b>A</b>'],
      trick: 'Ye perfect tree hai (7 nodes). Postorder = har subtree ka (left, right, root).'
    },
    {
      pyq: 'GATE CSE 2007', type: 'mcq', level: 'Medium',
      q: `Consider the following C program segment where CellNode represents a node in a binary tree:<pre><code>struct CellNode {
  struct CellNode *leftChild;
  int element;
  struct CellNode *rightChild;
};

int GetValue (struct CellNode *ptr) {
  int value = 0;
  if (ptr != NULL) {
    if ((ptr->leftChild == NULL) &amp;&amp;
        (ptr->rightChild == NULL))
      value = 1;
    else
      value = value + GetValue(ptr->leftChild)
                    + GetValue(ptr->rightChild);
  }
  return(value);
}</code></pre>The value returned by GetValue when a pointer to the root of a binary tree is passed as its argument is:`,
      options: ['the number of nodes in the tree', 'the number of internal nodes in the tree', 'the number of leaf nodes in the tree', 'the height of the tree'],
      answer: 2,
      think: ['1 kab return hota hai? Sirf jab dono children NULL, yaani leaf.', 'Internal node khud kuch add nahi karta (value = 0 + children ka).'],
      steps: ['Leaf → 1. Internal → left + right. Toh total = leaves ki ginti.', 'Answer = <b>C</b>'],
      trick: 'Dekho "1" kahan add ho raha hai. Har node pe +1 = nodes count. Sirf leaf pe +1 = leaf count. max + 1 = height.'
    },
    {
      pyq: 'GATE CSE 2006', type: 'mcq', level: 'Medium',
      q: `A scheme for storing binary trees in an array X is as follows. Indexing of X starts at 1 instead of 0. The root is stored at X[1]. For a node stored at X[i], the left child, if any, is stored in X[2i] and the right child, if any, in X[2i + 1]. To be able to store any binary tree on n vertices the minimum size of X should be`,
      options: ['log<sub>2</sub> n', 'n', '2n + 1', '2<sup>n</sup> − 1'],
      answer: 3,
      think: ['"Any binary tree" = worst case = right-skewed line.', 'Right child index: 1 → 3 → 7 → 15 ... (2i + 1).'],
      steps: ['Right-skewed: indices 1, 3, 7, 15, ..., 2<sup>n</sup> − 1.', 'n-th node index 2<sup>n</sup> − 1. Answer = <b>D</b>'],
      trick: 'Array representation complete trees ke liye achha, skewed ke liye bahut barbaad (exponential).'
    },
    {
      pyq: 'GATE CSE 2004', type: 'mcq', level: 'Easy',
      q: `Consider the label sequences obtained by the following pairs of traversals on a labeled binary tree. Which of these pairs identify a tree uniquely?<ol type="I"><li>preorder and postorder</li><li>inorder and postorder</li><li>preorder and inorder</li><li>level order and postorder</li></ol>`,
      options: ['I only', 'II, III', 'III only', 'IV only'],
      answer: 1,
      think: ['Rule: inorder ke saath koi bhi ek (pre/post/level) = unique. Inorder ke bina = nahi (general tree mein).'],
      steps: ['I: pre + post, inorder nahi. ✗ (root ka ek child left ya right, pata nahi).', 'II, III: inorder hai. ✓', 'IV: inorder nahi. ✗', 'Answer = <b>B</b>'],
      trick: '<b>Inorder = left/right batata hai.</b> Uske bina left ya right ka faisla nahi ho sakta.'
    },
    {
      pyq: 'GATE CSE 2004', type: 'mcq', level: 'Medium',
      q: `Consider the following C program segment<pre><code>struct CellNode{
  struct CellNode *leftChild;
  int element;
  struct CellNode *rightChild;
};

int Dosomething (struct CellNode *ptr)
{
  int value = 0;
  if(ptr != NULL)
  {
    if (ptr -> leftChild != NULL)
      value = 1 + DoSomething (ptr -> leftChild);
    if (ptr -> rightChild != NULL)
      value = max(value, 1 + Dosomething (ptr -> rightChild));
  }
  return(value);
}</code></pre>The value returned by the function DoSomething when a pointer to the root of a non-empty tree is passed as argument is`,
      options: ['The number of leaf nodes in the tree', 'The number of nodes in the tree', 'The number of internal nodes in the tree', 'The height of the tree'],
      answer: 3,
      think: ['<code>max(left wala, 1 + right wala)</code> = 1 + max(child heights). Ye height ka formula hai.'],
      steps: ['Leaf → 0. Root + ek child → 1. Toh edges mein height.', 'Answer = <b>D</b>'],
      trick: '<b>max</b> dikha = height. <b>+</b> dikha = count.'
    },
    {
      pyq: 'GATE CSE 2002', type: 'mcq', level: 'Hard',
      q: `A weight-balanced tree is a binary tree in which for each node, the number of nodes in the left sub tree is at least half and at most twice the number of nodes in the right sub tree. The maximum possible height (number of nodes on the path from the root to the furthest leaf) of such a tree on n nodes is best described by which of the following?`,
      options: ['log<sub>2</sub> n', 'log<sub>4/3</sub> n', 'log<sub>3</sub> n', 'log<sub>3/2</sub> n'],
      answer: 3,
      think: ['Height max karne ke liye ek side ko jitna bada ho sake utna banao: left = 2 × right.', 'Toh bada side n ka 2/3 hissa. Har level pe n → (2/3)n.'],
      steps: ['n → 2n/3 → 4n/9 → ... → 1.', '(2/3)<sup>h</sup> n = 1 → h = log<sub>3/2</sub> n.', 'Answer = <b>D</b>'],
      trick: 'Har step pe size ×(fraction f) ghatta hai → height = log<sub>1/f</sub> n.'
    },
    {
      pyq: 'GATE CSE 2000', type: 'mcq', level: 'Easy',
      q: `Consider the following nested representation of binary trees: (X Y Z) indicates Y and Z are the left and right subtrees, respectively, of node X. Note that Y and Z may be NULL, or further nested. Which of the following represents a valid binary tree?`,
      options: ['(1 2 (4 5 6 7))', '(1 (2 3 4) 5 6) 7)', '(1 (2 3 4) (5 6 7))', '(1 (2 3 NULL) (4 5))'],
      answer: 2,
      think: ['Har bracket mein exactly 3 cheezein: root, left, right.'],
      steps: ['A: (4 5 6 7) mein 4 items. ✗', 'B: brackets balanced nahi. ✗', 'D: (4 5) mein sirf 2 items. ✗', 'C: (1 (2 3 4) (5 6 7)) sab 3-3. ✓ Answer = <b>C</b>'],
      trick: 'Har ( ) ke andar gino: 3 hone chahiye.'
    },
    {
      pyq: 'GATE CSE 2000', type: 'mcq', level: 'Medium',
      q: `Let LASTPOST, LASTIN and LASTPRE denote the last vertex visited in a postorder, inorder and preorder traversal respectively, of a complete binary tree. Which of the following is always true?`,
      options: ['LASTIN = LASTPOST', 'LASTIN = LASTPRE', 'LASTPRE = LASTPOST', 'None of the above'],
      answer: 3,
      think: ['Counter-example dhoondho. LASTPOST hamesha root. LASTIN = rightmost node. LASTPRE = sabse right-neeche ka leaf (ya last level ka).'],
      steps: ['Tree 1 (4 nodes): root R, children A, B; A ka left child C. LASTPOST = R, LASTIN = B, LASTPRE = B. Toh A (IN = POST) ✗ aur C (PRE = POST) ✗.', 'Tree 2 (6 nodes): root R; A ke children C, D; B ka left child E. LASTIN = B (rightmost), LASTPRE = E. Toh B (IN = PRE) ✗.', 'Koi bhi hamesha sach nahi. Answer = <b>D</b>'],
      trick: '"Always true" = ek counter-example kaafi hai. Chhote trees banao: 3 nodes, 4 nodes, 6 nodes.'
    },
    {
      pyq: 'GATE CSE 1996', type: 'mcq', level: 'Easy',
      q: `Which of the following sequences denotes the post order traversal sequence of the below tree?${drawTree(['a', ['b', ['c', ['g']], ['d']], ['e', ['f']]])}`,
      options: ['f e g c d b a', 'g c b d a f e', 'g c d b f e a', 'f e d g c b a'],
      answer: 2,
      think: ['Postorder: left, right, root. Root a hamesha last.'],
      steps: ['b ka subtree: c ka subtree (g, c), phir d, phir b → g c d b.', 'e ka subtree: f, e → f e.', 'Full: g c d b f e a. Answer = <b>C</b>'],
      trick: 'Postorder mein root last. Sirf C "a" pe khatam hota hai. 5 second.'
    },
    {
      pyq: 'GATE CSE 1995', type: 'mcq', level: 'Easy',
      q: `A binary tree T has n leaf nodes. The number of nodes of degree 2 in T is`,
      options: ['log<sub>2</sub> n', 'n − 1', 'n', '2<sup>n</sup>'],
      answer: 1,
      think: ['L = I₂ + 1 → I₂ = L − 1.'],
      steps: ['n − 1. Answer = <b>B</b>'],
      trick: 'Ye formula 1995, 2015 (×2), 2025, IT 2006 mein aaya. Sabse zyada poochha gaya tree formula.'
    },
    {
      pyq: 'GATE CSE 1991', type: 'nat', level: 'Medium',
      q: `The weighted external path length of the binary tree in figure is ______<br>(Figure: external nodes with weights 15 at depth 1; 9 and 10 at depth 3; 2, 4, 5, 7 at depth 4.)`,
      answer: 144,
      think: ['Weighted external path length = Σ (weight × depth) sirf external (square) nodes ka.'],
      steps: ['15 × 1 = 15.', '(9 + 10) × 3 = 57.', '(2 + 4 + 5 + 7) × 4 = 72.', 'Total = 15 + 57 + 72 = 144. Answer = <b>144</b>'],
      trick: 'Ye Huffman tree ka cost hai. Bade weights upar (kam depth), chhote neeche.'
    },
    {
      pyq: 'GATE CSE 1990', type: 'mcq', level: 'Medium',
      q: `The total external path length, EPL, of a binary tree with n external nodes is, EPL = Σ<sub>w</sub> I<sub>w</sub>, where I<sub>w</sub> is the path length of external node w),`,
      options: ['≤ n<sup>2</sup> always.', '≥ n log<sub>2</sub> n always.', 'Equal to n<sup>2</sup> always.', 'O(n) for some special trees.'],
      answer: 1,
      think: ['EPL sabse kam kab hoga? Jab tree balanced ho: har external node depth log n pe. Toh EPL ≥ n log n.'],
      steps: ['Balanced: n × log₂ n. Ye minimum hai.', 'Skewed: lagbhag n<sup>2</sup>/2, toh "≤ n<sup>2</sup>" bhi sahi lagta hai, par official key sirf B.', 'O(n) kabhi nahi ho sakta (min n log n). Answer = <b>B</b>'],
      trick: 'n leaves wale binary tree mein average leaf depth ≥ log₂ n. Ye sorting lower bound (n log n) ka base hai.'
    },
    {
      pyq: 'GATE CSE 1989', type: 'msq', level: 'Medium',
      q: `Which one of the following statements (s) is/are FALSE?`,
      options: ['Overlaying is used to run a program, which is longer than the address space of the computer.', 'Optimal binary search tree construction can be performed efficiently by using dynamic programming.', 'Depth first search cannot be used to find connected components of a graph.', 'Given the prefix and postfix walks over a binary tree, the binary tree can be uniquely constructed.'],
      answer: [0, 2, 3],
      think: ['FALSE wale chunne hain. Har ek ko check karo.'],
      steps: ['A: Overlay program ko <b>physical memory</b> se bada hone deta hai, address space se nahi. FALSE.', 'B: Optimal BST = classic DP. TRUE.', 'C: DFS se connected components aaram se milte hain. FALSE.', 'D: Pre + post se general binary tree unique nahi. FALSE.', 'Answer = <b>A, C, D</b>'],
      trick: 'Pre + post (bina inorder) = unique nahi. Ye 1987, 1989, 2004 sab mein poocha gaya.'
    },
    {
      pyq: 'GATE CSE 1987', type: 'mcq', level: 'Easy',
      q: `State whether the following statement is TRUE or FALSE:<br>It is possible to construct a binary tree uniquely whose pre-order and post-order traversals are given?`,
      options: ['TRUE', 'FALSE'],
      answer: 1,
      think: ['Counter-example: root A, ek child B. B left ho ya right, pre = A B, post = B A dono mein same.'],
      steps: ['Do alag trees, same pre aur post. Unique nahi. Answer = <b>FALSE</b>'],
      trick: 'Ek child wala node = left/right ka confusion. Inorder hi isse suljhaata hai.'
    },
    {
      pyq: 'GATE CSE 1987', type: 'mcq', level: 'Easy',
      q: `State whether the following statement is TRUE or FALSE:<br>If the number of leaves in a tree is not a power of 2, then the tree is not a binary tree.`,
      options: ['TRUE', 'FALSE'],
      answer: 1,
      think: ['Ek binary tree banao jiske 3 leaves ho.'],
      steps: ['Root ke 2 children, ek child ke 2 children: leaves = 3. 3 power of 2 nahi, phir bhi binary tree. Answer = <b>FALSE</b>'],
      trick: 'Power of 2 leaves sirf perfect binary tree mein zaroori. Har binary tree perfect nahi.'
    },
    {
      pyq: 'GATE IT 2008', type: 'mcq', level: 'Medium',
      q: `The following three are known to be the preorder, inorder and postorder sequences of a binary tree. But it is not known which is which.<ol type="I"><li>MBCAFHPYK</li><li>KAMCBYPFH</li><li>MABCKYFPH</li></ol>Pick the true statement from the following.`,
      options: ['I and II are preorder and inorder sequences, respectively', 'I and III are preorder and postorder sequences, respectively', 'II is the inorder sequence, but nothing more can be said about the other two sequences', 'II and III are the preorder and inorder sequences, respectively'],
      answer: 3,
      think: ['Preorder ka pehla = root = postorder ka last. Kaun sa pair aisa hai?', 'II ka pehla K, I ka last K. Toh II = pre, I = post. Bacha III = in.'],
      steps: ['Pre (II) first = K, post (I) last = K. ✓', 'Inorder (III) = MABCKYFPH. K ke left MABC, right YFPH. Consistent.', 'II = preorder, III = inorder. Answer = <b>D</b>'],
      trick: '<b>Pre ka first = Post ka last = root.</b> Is jodi ko dhoondho, teesra inorder.'
    },
    {
      pyq: 'GATE IT 2006', type: 'mcq', level: 'Easy',
      q: `In a binary tree, the number of internal nodes of degree 1 is 5, and the number of internal nodes of degree 2 is 10. The number of leaf nodes in the binary tree is`,
      options: ['10', '11', '12', '15'],
      answer: 1,
      think: ['Leaves = degree-2 nodes + 1. Degree-1 wale ignore.'],
      steps: ['10 + 1 = 11. Answer = <b>B</b>'],
      trick: '"5 nodes of degree 1" distractor hai. Formula mein unka koi role nahi.'
    },
    {
      pyq: 'GATE IT 2006', type: 'mcq', level: 'Easy',
      q: `An array X of n distinct integers is interpreted as a complete binary tree. The index of the first element of the array is 0. The index of the parent of element X[i], i ≠ 0, is?`,
      options: ['⌊i/2⌋', '⌈(i − 1)/2⌉', '⌈i/2⌉', '⌈i/2⌉ − 1'],
      answer: 3,
      think: ['0-based: children of p = 2p + 1, 2p + 2. Parent = ⌊(i − 1)/2⌋. Ye options mein seedha nahi hai, toh equivalent dhoondho.'],
      steps: ['i = 1 → parent 0. i = 2 → parent 0. i = 3 → 1. i = 4 → 1.', 'D: ⌈1/2⌉−1 = 0, ⌈2/2⌉−1 = 0, ⌈3/2⌉−1 = 1, ⌈4/2⌉−1 = 1. ✓', 'A: i = 1 → 0 ✓, i = 2 → 1 ✗.', 'Answer = <b>D</b>'],
      trick: 'Formula yaad nahi? i = 1, 2, 3, 4 daal ke options test karo.'
    },
    {
      pyq: 'GATE IT 2006', type: 'mcq', level: 'Easy',
      q: `An array X of n distinct integers is interpreted as a complete binary tree. The index of the first element of the array is 0. If the root node is at level 0, the level of element X[i], i ≠ 0, is`,
      options: ['⌊log<sub>2</sub> i⌋', '⌈log<sub>2</sub>(i + 1)⌉', '⌊log<sub>2</sub>(i + 1)⌋', '⌈log<sub>2</sub> i⌉'],
      answer: 2,
      think: ['0-based mein level 1 pe indices 1, 2; level 2 pe 3..6. i + 1 karo toh 1-based ban jaata hai, jahan level = ⌊log₂(index)⌋.'],
      steps: ['i = 1, 2 → i+1 = 2, 3 → ⌊log₂⌋ = 1 ✓.', 'i = 3 → 4 → 2 ✓. i = 6 → 7 → 2 ✓.', 'Answer = <b>C</b>'],
      trick: 'B galat: i = 3 → ⌈log₂ 4⌉ = 2 ✓, par i = 2 → ⌈log₂ 3⌉ = 2 ✗ (level 1 hona chahiye).'
    },
    {
      pyq: 'GATE IT 2005', type: 'mcq', level: 'Medium',
      q: `In a binary tree, for every node the difference between the number of nodes in the left and right subtrees is at most 2. If the height of the tree is h > 0, then the minimum number of nodes in the tree is`,
      options: ['2<sup>h−1</sup>', '2<sup>h−1</sup> + 1', '2<sup>h</sup> − 1', '2<sup>h</sup>'],
      answer: 1,
      think: ['Kam se kam nodes ke liye ek side ko height h−1 do (minimum nodes), doosri side ko usse 2 kam nodes.', 'Recurrence: N(h) = N(h−1) + (N(h−1) − 2) + 1 = 2N(h−1) − 1, base N(1) = 2.'],
      steps: ['N(1) = 2: root + 1 child. Formula B: 2<sup>0</sup> + 1 = 2 ✓.', 'N(2) = 2·2 − 1 = 3: root → child → grandchild (left 2, right 0, diff 2 ✓). B: 2 + 1 = 3 ✓.', 'N(3) = 2·3 − 1 = 5. B: 4 + 1 = 5 ✓.', 'Answer = <b>B</b>'],
      trick: 'Formula wale sawal: h = 1, 2, 3 ke chhote trees banao aur options mein daalo.'
    },
    {
      pyq: 'GATE IT 2004', type: 'mcq', level: 'Easy',
      q: `Which one of the following binary trees has its inorder and preorder traversals as BCAD and ABCD, respectively?<br>(A)${drawTree(['A', ['B'], ['C', ['D']]])}(B)${drawTree(['A', ['C', ['B']], ['D']])}(C)${drawTree(['A', ['B', ['C'], ['D']]])}(D)${drawTree(['A', ['B', null, ['C']], ['D']])}`,
      options: ['A', 'B', 'C', 'D'],
      answer: 3,
      think: ['Pre ka pehla A = root. Inorder BCAD mein A ke left {B, C}, right {D}.'],
      steps: ['Left pre = B C, in = B C → root B, C uska right child.', 'Right = D.', 'Tree: A(B(—, C), D). Answer = <b>D</b>'],
      trick: 'Inorder mein B pehle aur C baad mein, aur preorder mein bhi B pehle → C, B ka <b>right</b> child.'
    },
    {
      pyq: 'GATE IT 2008', type: 'mcq', level: 'Hard',
      q: `A binary tree with n > 1 nodes has n<sub>1</sub>, n<sub>2</sub> and n<sub>3</sub> nodes of degree one, two and three respectively. The degree of a node is defined as the number of its neighbours.<br>n<sub>3</sub> can be expressed as`,
      options: ['n<sub>1</sub> + n<sub>2</sub> − 1', 'n<sub>1</sub> − 2', '[(n<sub>1</sub> + n<sub>2</sub>)/2]', 'n<sub>2</sub> − 1'],
      answer: 1,
      think: ['Yahan degree = neighbours (parent bhi gina jaata hai). Tree ki tarah graph socho: edges = n − 1, aur Σ degree = 2 × edges.'],
      steps: ['n = n₁ + n₂ + n₃, edges = n − 1.', 'n₁ + 2n₂ + 3n₃ = 2(n₁ + n₂ + n₃ − 1).', 'n₁ + 2n₂ + 3n₃ = 2n₁ + 2n₂ + 2n₃ − 2 → n₃ = n₁ − 2.', 'Answer = <b>B</b>'],
      trick: '<b>Handshake lemma</b>: Σ degree = 2 × edges, aur tree mein edges = nodes − 1. Tree ke counting sawal isi se tootte hain.'
    },
    {
      pyq: 'GATE IT 2008', type: 'mcq', level: 'Hard',
      q: `A binary tree with n > 1 nodes has n<sub>1</sub>, n<sub>2</sub> and n<sub>3</sub> nodes of degree one, two and three respectively. The degree of a node is defined as the number of its neighbours.<br>Starting with the above tree, while there remains a node v of degree two in the tree, add an edge between the two neighbours of v and then remove v from the tree. How many edges will remain at the end of the process?`,
      options: ['2 · n<sub>1</sub> − 3', 'n<sub>2</sub> + 2 · n<sub>1</sub> − 2', 'n<sub>3</sub> − n<sub>2</sub>', 'n<sub>2</sub> + n<sub>1</sub> − 2'],
      answer: 0,
      think: ['Degree-2 node hatane se baaki nodes ki degree nahi badalti (dono neighbours ka ek edge gaya, ek aaya).', 'End mein sirf degree-1 aur degree-3 nodes bachenge. Tree hi rahega.'],
      steps: ['Bache nodes = n₁ + n₃ = n₁ + (n₁ − 2) = 2n₁ − 2. (Pichhle sawal se n₃ = n₁ − 2.)', 'Tree mein edges = nodes − 1 = 2n₁ − 3.', 'Answer = <b>A</b>'],
      trick: 'Linked questions mein pichhle ka answer agle mein use hota hai. n₃ = n₁ − 2 yahan kaam aaya.'
    }
  ]
});
