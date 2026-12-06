addTopic({
  id: 'trees', subject: 'dsa', order: 6, group: 'Basic Data Structures', emoji: '🌳',
  title: 'Trees: Binary Tree, BST, Heap',
  tagline: 'Khaandaan ka family tree: dada, papa, bachche',
  story: `<p>Beta, apne khaandaan ka <b>family tree</b> socho. Sabse upar <b>dada ji</b> (root). Unke bachche, phir unke bachche. Jinke koi bachche nahi, woh <b>leaf</b> (patti). Har insaan ka sirf <b>ek</b> papa hota hai, par bachche kai ho sakte hain.</p>
  <p>Computer mein bhi tree aisa hi hai, bas ulta latka hua: root upar, pattiyan neeche. Folder ke andar folder, company ka org chart, HTML page, sab trees hain. Aur jab har node ke <b>zyada se zyada 2 bachche</b> hon, toh use <b>Binary Tree</b> kehte hain.</p>`,
  sections: [
    {
      title: 'Tree ki bhasha (terminology)',
      html: `${drawGraph([['A', 260, 30], ['B', 160, 90], ['C', 360, 90], ['D', 110, 150], ['E', 210, 150], ['F', 410, 150, 'box-g']], [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5]], 520, 180, 'A = root. D, E, F = leaves. B aur C = A ke children. Height = 2 (edges mein).')}
<div class="tablewrap"><table class="t">
<tr><th>Shabd</th><th>Matlab</th><th>Upar wale tree mein</th></tr>
<tr><td>Root</td><td>Sabse upar, koi parent nahi</td><td>A</td></tr>
<tr><td>Leaf</td><td>Koi child nahi</td><td>D, E, F</td></tr>
<tr><td>Internal node</td><td>Kam se kam ek child</td><td>A, B, C</td></tr>
<tr><td>Depth (node ki)</td><td>Root se us node tak edges</td><td>depth(E) = 2</td></tr>
<tr><td>Height (tree ki)</td><td>Root se sabse door leaf tak edges</td><td>2</td></tr>
<tr><td>Degree</td><td>Kitne children</td><td>deg(B) = 2, deg(C) = 1</td></tr>
</table></div>
<div class="remember">GATE mein height kabhi <b>edges</b> mein, kabhi <b>nodes/levels</b> mein hoti hai. Question mein definition dekho. Is app mein: <b>akele root ki height = 0</b> (edges).</div>`
    },
    {
      title: 'Binary tree ki properties (formulas jo seedhe marks dete hain)',
      html: `<ul>
<li>Level i par max nodes = <b>2^i</b> (root level 0).</li>
<li>Height h ke tree mein max nodes = <b>2^(h+1) − 1</b>. Min nodes = h + 1 (seedhi line).</li>
<li>n nodes ho toh min height = <b>⌈log₂(n+1)⌉ − 1</b>, max height = n − 1.</li>
<li>n nodes ke tree mein edges = <b>n − 1</b> (har node ka ek parent, root ka nahi).</li>
<li>⭐ <b>Leaves = (2 bachchon wale nodes) + 1</b>. Yaani n₀ = n₂ + 1.</li>
</ul>
<div class="kid">n₀ = n₂ + 1 kyun? Ek node se shuru karo (1 leaf). Kisi leaf ko 2 bachche do: woh leaf nahi raha (−1), 2 nayi leaves (+2), net +1 leaf, aur ek naya n₂. Har baar dono saath badhte hain!</div>
<h3>Binary tree ke types</h3>
<div class="tablewrap"><table class="t">
<tr><th>Type</th><th>Pehchaan</th></tr>
<tr><td>Full (strict)</td><td>Har node ke 0 ya 2 children (1 nahi)</td></tr>
<tr><td>Complete</td><td>Saare levels bhare, sirf aakhri level left se right bhara (heap aisa hota hai)</td></tr>
<tr><td>Perfect</td><td>Saare levels poore bhare: nodes = 2^(h+1) − 1</td></tr>
<tr><td>Skewed</td><td>Sab ek hi taraf, linked list jaisa (height n−1)</td></tr>
</table></div>`
    },
    {
      title: 'Traversals: Preorder, Inorder, Postorder, Level-order',
      html: `<p>Tree ke har node ko ek baar visit karne ke 4 tareeke. Pehle teen mein bas yeh farak hai ki <b>Root (N)</b> kab aata hai:</p>
<div class="tablewrap"><table class="t">
<tr><th>Naam</th><th>Order</th><th>Upar wale tree (A–F) par</th></tr>
<tr><td><b>Pre</b>order</td><td><b>N</b> L R (root pehle)</td><td>A B D E C F</td></tr>
<tr><td><b>In</b>order</td><td>L <b>N</b> R (root beech mein)</td><td>D B E A C F</td></tr>
<tr><td><b>Post</b>order</td><td>L R <b>N</b> (root aakhir mein)</td><td>D E B F C A</td></tr>
<tr><td>Level-order</td><td>Level by level (queue se, BFS)</td><td>A B C D E F</td></tr>
</table></div>
<pre><code>def inorder(node):
    if node:
        inorder(node.left)
        print(node.val)      # N beech mein
        inorder(node.right)</code></pre>
<h3>Haath se traversal karne ki "jhanda (flag)" trick</h3>
<p>Tree ke bahar se pencil ghumao, root ke left se shuru karke anticlockwise. Har node par teen jagah jhanda lagao: <b>left side</b> (pre), <b>neeche</b> (in), <b>right side</b> (post). Pencil jis order mein jhande chhooti hai, wahi traversal!</p>
<h3>Traversal se tree wapas banana</h3>
<ul><li><b>Inorder + Preorder</b> ya <b>Inorder + Postorder</b> → tree unique ban jaata hai.</li>
<li>Preorder + Postorder → unique <b>nahi</b> (sirf full binary tree ke liye ho jaata hai).</li></ul>
<p>Tareeka: Preorder ka pehla (ya postorder ka aakhri) = root. Inorder mein root dhoondho: uske left wale = left subtree, right wale = right subtree. Repeat.</p>`
    },
    {
      title: 'Binary Search Tree (BST): chhota left, bada right',
      html: `<p>BST ek binary tree hai jismein har node ke liye: <b>left subtree ke saare values chhote</b>, <b>right ke saare bade</b>. Jaise library ki almari, jismein "is kitab se pehle wale left mein, baad wale right mein".</p>
${drawGraph([['50', 260, 30], ['30', 160, 90], ['70', 360, 90], ['20', 110, 150], ['40', 210, 150], ['60', 310, 150], ['80', 410, 150], ['35', 180, 205, 'box-g']], [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6], [4, 7]], 520, 230, 'Insert order: 50, 30, 70, 20, 40, 60, 80, 35. Naya 35: 50 se chhota (left) → 30 se bada (right) → 40 se chhota (left).')}
<pre><code>def insert(root, key):
    if root is None:
        return Node(key)
    if key &lt; root.val:
        root.left = insert(root.left, key)
    else:
        root.right = insert(root.right, key)
    return root

def search(root, key):
    while root and root.val != key:
        root = root.left if key &lt; root.val else root.right
    return root</code></pre>
<div class="remember">BST ka <b>inorder hamesha sorted</b> hota hai. Isliye preorder/postorder diya ho toh, numbers sort karke inorder mil jaata hai, aur tree ban jaata hai.</div>
<h3>Complexity = O(height)</h3>
<p>Balanced BST: h ≈ log n → search/insert/delete <b>O(log n)</b>. Sorted order mein insert kiya (1,2,3,4...) toh skewed → h = n−1 → <b>O(n)</b>. (AVL / Red-Black trees khud ko balance rakhte hain, hamesha O(log n).)</p>
<h3>Delete ke 3 case</h3>
<ol><li><b>Leaf</b>: seedha hata do.</li><li><b>Ek child</b>: child ko upar le aao.</li><li><b>Do children</b>: <b>inorder successor</b> (right subtree ka sabse chhota) ya inorder predecessor (left ka sabse bada) se value replace karo, phir use delete karo.</li></ol>
<p>n alag keys se kitne alag BST ban sakte hain? <b>Catalan number</b>: 1, 2, 5, 14, 42 (n = 1..5).</p>`
    },
    {
      title: 'Heap: sabse chhota (ya bada) hamesha upar',
      html: `<p><b>Min-heap</b> = complete binary tree jismein har parent apne bachchon se <b>chhota ya barabar</b>. Toh root = minimum. (Max-heap ulta.) Heap BST nahi hai: left/right mein koi order nahi, sirf parent-child ka.</p>
<p>Complete hone ki wajah se heap ko <b>array</b> mein rakhte hain, pointers ki zaroorat nahi:</p>
<div class="remember">0-indexed array: node i ke <b>children = 2i+1, 2i+2</b>, <b>parent = (i−1)//2</b>. (1-indexed: children 2i, 2i+1, parent i//2.)</div>
${drawGraph([['1', 260, 30], ['3', 170, 90], ['8', 350, 90], ['5', 120, 150]], [[0, 1], [0, 2], [1, 3]], 520, 175, 'Min-heap array: [1, 3, 8, 5]. Index 1 (3) ke child = index 3 (5).')}
<div class="tablewrap"><table class="t">
<tr><th>Operation</th><th>Kaise</th><th>Time</th></tr>
<tr><td>find-min</td><td>arr[0]</td><td>O(1)</td></tr>
<tr><td>insert</td><td>Aakhir mein daalo, parent se chhota ho toh upar swap (bubble-up)</td><td>O(log n)</td></tr>
<tr><td>delete-min</td><td>Root ko aakhri element se replace, phir neeche swap (heapify-down)</td><td>O(log n)</td></tr>
<tr><td>build-heap (n elements)</td><td>Neeche se upar heapify</td><td><b>O(n)</b> (O(n log n) nahi!)</td></tr>
<tr><td>Heap sort</td><td>build + n baar delete</td><td>O(n log n)</td></tr>
</table></div>
<pre><code>import heapq          # Python ka heapq = min-heap
h = []
for x in [7, 2, 9, 4]:
    heapq.heappush(h, x)
print(heapq.heappop(h))   # 2
print(h[0])               # 4 (naya minimum)</code></pre>`
    }
  ],
  formulas: [
    'Max nodes, height h: <b>2^(h+1) − 1</b>. Level i par max <b>2^i</b>.',
    '<b>n₀ = n₂ + 1</b> (leaves = do-bachchon-wale + 1). Edges = n − 1.',
    'Pre = <b>N</b>LR, In = L<b>N</b>R, Post = LR<b>N</b>. "Naam mein jahan Pre/In/Post, wahan Node".',
    'Tree unique banane ke liye <b>inorder zaroori</b> (pre ya post ke saath).',
    'BST inorder = sorted. Search/insert/delete = O(h): balanced O(log n), skewed O(n).',
    'Distinct BSTs / binary tree shapes with n nodes = Catalan: 1, 2, 5, 14, 42.',
    'Heap (0-index): children 2i+1, 2i+2; parent (i−1)//2. Insert/delete O(log n), <b>build O(n)</b>.'
  ],
  traps: [
    'Height edges mein hai ya levels mein? Formula 1 se badal jaata hai.',
    'Heap ka inorder sorted nahi hota. Sirf BST ka hota hai.',
    'Build-heap O(n) hai, n baar insert karke banao toh O(n log n).',
    'BST delete (2 children) mein successor = <b>right</b> subtree ka <b>minimum</b>.',
    'Preorder + postorder se tree unique nahi (jab tak full binary tree na ho).'
  ],
  questions: []
});
