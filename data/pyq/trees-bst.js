addPYQ('trees', {
  trend: `<h3>Binary Search Tree: 34 PYQs</h3>
<div class="tablewrap"><table class="t">
<tr><th>Pattern</th><th>Kitni baar</th><th>Example PYQs</th></tr>
<tr><td><b>Ek traversal diya, doosra nikalo</b> (preorder → postorder, valid preorder)</td><td>8</td><td>CSE 1997, 2005, 2013, 2017, 2020, IT 2005</td></tr>
<tr><td><b>Insert sequence se tree banao</b> (height, level, path length, subtree size)</td><td>6</td><td>CSE 1996, 2003, 2004, 2015, 2025</td></tr>
<tr><td><b>Complexity</b> (insert/delete/search, range query, BST rebuild)</td><td>9</td><td>CSE 2003, 2008, 2012, 2013, 2015, 2020, 2021</td></tr>
<tr><td><b>Ginti</b> (kitne BST, kitne insert orders, Catalan number)</td><td>6</td><td>CSE 2003, 2005, 2016, IT 2007, IT 2008</td></tr>
<tr><td><b>Search path valid hai ya nahi</b></td><td>3</td><td>IT 2006, IT 2008</td></tr>
</table></div>
<div class="remember">BST ka ek hi mantra: <b>inorder = sorted</b>. Preorder diya hai? Use sort karo, inorder mil gaya. Ab pre + in se tree banao, ya seedha "root, chhote wale, bade wale" recursion lagao.</div>
<div class="remember">Search path check: har step pe ek <b>range (low, high)</b> rakho. Agla node range se bahar gaya toh path invalid.</div>`,
  qs: [
    {
      pyq: 'GATE CSE 2025', type: 'msq', level: 'Easy',
      q: `Which of the following statement(s) is/are TRUE for any binary search tree (BST) having n distinct integers?`,
      options: ['The maximum length of a path from the root node to any other node is (n − 1).', 'An inorder traversal will always produce a sorted sequence of elements.', 'Finding an element takes O(log<sub>2</sub> n) time in the worst case.', 'Every BST is also a Min-Heap.'],
      answer: [0, 1],
      think: ['"Any BST" bola hai, balanced nahi. Toh skewed (ek line wala) BST bhi count hoga.'],
      steps: ['A: skewed BST mein root se last node tak n − 1 edges. Isse lamba ho nahi sakta. True.', 'B: BST ki definition hi yahi hai. True.', 'C: skewed BST mein search O(n). False.', 'D: BST mein right child root se bada, left chhota. Min-heap mein dono bade chahiye. False.', 'Answer = <b>A, B</b>'],
      trick: 'BST ke sawal mein "worst case" ya "any BST" dikhe toh <b>skewed tree</b> socho.'
    },
    {
      pyq: 'GATE CSE 2025', type: 'nat', level: 'Easy',
      q: `Suppose the values 10, −4, 15, 30, 20, 5, 60, 19 are inserted in that order into an initially empty binary search tree. Let T be the resulting binary search tree. The number of edges in the path from the node containing 19 to the root node of T is ______ (Answer in integer)`,
      answer: 4,
      think: ['19 ko insert karte waqt jo raasta liya, wahi root tak ka path hai. Sirf 19 ka raasta trace karo, poora tree banana zaroori nahi.'],
      steps: ['19 vs 10: bada → right (15).', '19 vs 15: bada → right (30).', '19 vs 30: chhota → left (20).', '19 vs 20: chhota → left. Yahan 19 baitha.', 'Path: 10 → 15 → 30 → 20 → 19. Edges = 4. Answer = <b>4</b>'],
      trick: 'Depth of x = jitne comparisons insert ke waqt hue. Sirf zaroori nodes trace karo.'
    },
    {
      pyq: 'GATE CSE 2024', type: 'mcq', level: 'Easy',
      q: `You are given a set V of distinct integers. A binary search tree T is created by inserting all elements of V one by one, starting with an empty tree. The tree T follows the convention that, at each node, all values stored in the left subtree of the node are smaller than the value stored at the node. You are not aware of the sequence in which these values were inserted into T, and you do not have access to T.<br>Which one of the following statements is TRUE?`,
      options: ['Inorder traversal of T can be determined from V', 'Root node of T can be determined from V', 'Preorder traversal of T can be determined from V', 'Postorder traversal of T can be determined from V'],
      answer: 0,
      think: ['Insert order nahi pata, toh tree ka shape nahi pata. Shape pe depend karne wali cheezein (root, pre, post) nahi nikal sakti.', 'Par inorder kisi bhi BST ka sorted hi hota hai, shape jo bhi ho.'],
      steps: ['Inorder = sort(V). Hamesha pata. True.', 'Root = pehla inserted element, pata nahi. Pre/post bhi shape pe depend. False.', 'Answer = <b>A</b>'],
      trick: 'BST mein shape-independent cheez sirf ek: <b>inorder = sorted</b>.'
    },
    {
      pyq: 'GATE CSE 2022', type: 'nat', level: 'Medium',
      q: `Suppose a binary search tree with 1000 distinct elements is also a complete binary tree. The tree is stored using the array representation of binary heap trees. Assuming that the array indices start with 0, the 3<sup>rd</sup> largest element of the tree is stored at index ______`,
      answer: 509,
      think: ['Largest = rightmost node. 2nd, 3rd largest uske aas-paas, reverse inorder (right, root, left) mein.', '0-based: left child 2i+1, right child 2i+2. 1000 nodes: indices 0..999. Height 9 (2<sup>9</sup> = 512 ≤ 1000 &lt; 1024).'],
      steps: ['Root se right-right-right: 0 → 2 → 6 → 14 → 30 → 62 → 126 → 254 → 510. 510 ka right = 1022 > 999, nahi hai. 510 ka left = 1021, nahi hai. Toh 510 = largest (leaf).', '2nd largest = 510 ka parent = 254. (510 ka left subtree khaali.)', '3rd largest = 254 ke left subtree ka max. 254 ka left = 509. 509 ke children 1019, 1020 > 999, nahi hain. Toh 509.', 'Answer = <b>509</b>'],
      trick: 'k-th largest = reverse inorder ka k-th node. Rightmost path pe chalo, aur khaali children ko array size se check karo.'
    },
    {
      pyq: 'GATE CSE 2021', type: 'mcq', level: 'Medium',
      q: `A binary search tree T contains n distinct elements. What is the time complexity of picking an element in T that is smaller than the maximum element in T?`,
      options: ['Θ(n log n)', 'Θ(n)', 'Θ(log n)', 'Θ(1)'],
      answer: 3,
      think: ['Max dhoondhna nahi hai, sirf <b>koi bhi</b> element jo max se chhota ho.', 'Root aur uska ek child dekho: do alag numbers mein chhota wala max nahi ho sakta!'],
      steps: ['Root aur uske kisi child ko lo (n ≥ 2). Dono mein jo chhota hai, woh max nahi hai.', 'Sirf 2 nodes dekhe. Θ(1). Answer = <b>D</b>'],
      trick: '"Koi ek element jo X nahi hai" type sawal = 2 elements uthao aur compare karo = O(1).'
    },
    {
      pyq: 'GATE CSE 2020', type: 'mcq', level: 'Medium',
      q: `In a balanced binary search tree with n elements, what is the worst case time complexity of reporting all elements in range [a, b]? Assume that the number of reported elements is k.`,
      options: ['Θ(log n)', 'Θ(log n + k)', 'Θ(k log n)', 'Θ(n log k)'],
      answer: 1,
      think: ['Do kaam: (1) a ko dhoondho, (2) wahan se inorder chalte jao jab tak b paar na ho.', 'Pehla kaam log n, doosra har reported element pe O(1) (amortized).'],
      steps: ['Search a: Θ(log n).', 'Inorder successor walk k elements tak: Θ(k) (kul milake).', 'Total Θ(log n + k). Answer = <b>B</b>'],
      trick: 'Output size k ho toh answer mein k zaroor aayega. "log n + k" = dhoondhne ka + batane ka.'
    },
    {
      pyq: 'GATE CSE 2020', type: 'mcq', level: 'Easy',
      q: `The preorder traversal of a binary search tree is 15, 10, 12, 11, 20, 18, 16, 19. Which one of the following is the postorder traversal of the tree?`,
      options: ['10, 11, 12, 15, 16, 18, 19, 20', '11, 12, 10, 16, 19, 18, 20, 15', '20, 19, 18, 16, 15, 12, 11, 10', '19, 16, 18, 20, 11, 12, 10, 15'],
      answer: 1,
      think: ['Preorder ka pehla = root (15). Usse chhote (10, 12, 11) left subtree, bade (20, 18, 16, 19) right subtree.', 'Har subtree pe yahi rule recursively. Postorder = left, right, root.'],
      steps: ['Root 15. Left pre = 10, 12, 11. Right pre = 20, 18, 16, 19.', 'Left: root 10, right side 12 (12 ka left 11). Post = 11, 12, 10.', 'Right: root 20, left 18 (18 ke children 16, 19). Post = 16, 19, 18, 20.', 'Postorder = 11, 12, 10, 16, 19, 18, 20, 15. Answer = <b>B</b>'],
      trick: 'Postorder ka <b>last element = root</b>. Sirf B aur D 15 pe khatam hote hain. D mein 19 pehle aaya, par 19 right subtree ka hai, left wale (10, 11, 12) pehle aane chahiye. B bachta hai.'
    },
    {
      pyq: 'GATE CSE 2017', type: 'mcq', level: 'Easy',
      q: `Let T be a binary search tree with 15 nodes. The minimum and maximum possible heights of T are:<br><i>Note: The height of a tree with a single node is 0.</i>`,
      options: ['4 and 15 respectively.', '3 and 14 respectively.', '4 and 14 respectively.', '3 and 15 respectively.'],
      answer: 1,
      think: ['Min height: tree ko perfect (bhara hua) banao. Max height: ek line (skewed).'],
      steps: ['15 = 2<sup>4</sup> − 1, perfect tree of height 3.', 'Skewed: 15 nodes, 14 edges, height 14.', 'Answer = <b>B</b>'],
      trick: 'Min height = ⌈log₂(n+1)⌉ − 1, max height = n − 1. (Height single node = 0 convention.)'
    },
    {
      pyq: 'GATE CSE 2017', type: 'mcq', level: 'Medium',
      q: `The pre-order traversal of a binary search tree is given by 12, 8, 6, 2, 7, 9, 10, 16, 15, 19, 17, 20. Then the post-order traversal of this tree is`,
      options: ['2, 6, 7, 8, 9, 10, 12, 15, 16, 17, 19, 20', '2, 7, 6, 10, 9, 8, 15, 17, 20, 19, 16, 12', '7, 2, 6, 8, 9, 10, 20, 17, 19, 15, 16, 12', '7, 6, 2, 10, 9, 8, 15, 16, 17, 20, 19, 12'],
      answer: 1,
      think: ['Root 12. Left = 8, 6, 2, 7, 9, 10. Right = 16, 15, 19, 17, 20. Recursively split.'],
      steps: ['Left subtree root 8: left {6, 2, 7}, right {9, 10}. 6 ke children 2, 7. 9 ka right 10.', 'Left post: 2, 7, 6, 10, 9, 8.', 'Right subtree root 16: left 15, right {19, 17, 20}. 19 ke children 17, 20.', 'Right post: 15, 17, 20, 19, 16.', 'Full: 2, 7, 6, 10, 9, 8, 15, 17, 20, 19, 16, 12. Answer = <b>B</b>'],
      trick: 'A sorted hai = inorder hai, postorder nahi. Postorder ka pehla element = leftmost leaf (yahan 2).'
    },
    {
      pyq: 'GATE CSE 2016', type: 'nat', level: 'Hard',
      q: `The number of ways in which the numbers 1, 2, 3, 4, 5, 6, 7 can be inserted in an empty binary search tree, such that the resulting tree has height 6, is ______<br><br>Note: The height of a tree with a single node is 0.`,
      answer: 64,
      think: ['7 nodes, height 6 = <b>poori line</b> (skewed). Har node ka sirf ek child.', 'Line tab banti hai jab har step pe bache hue numbers ka ya toh <b>min</b> ya <b>max</b> insert ho.'],
      steps: ['Pehla insert: 1 ya 7 (bache hue ka min ya max): 2 choices.', 'Har agle step pe bhi 2 choices (bache hue ka min ya max), last ek ke liye sirf 1.', '6 steps × 2 choices = 2<sup>6</sup> = 64.', 'Answer = <b>64</b>'],
      trick: 'n elements ka skewed BST banane ke tarike = 2<sup>n−1</sup>.'
    },
    {
      pyq: 'GATE CSE 2015', type: 'mcq', level: 'Easy',
      q: `Which of the following is/are correct inorder traversal sequence(s) of binary search tree(s)?<ol type="I"><li>3, 5, 7, 8, 15, 19, 25</li><li>5, 8, 9, 12, 10, 15, 25</li><li>2, 7, 10, 8, 14, 16, 20</li><li>4, 6, 7, 9, 18, 20, 25</li></ol>`,
      options: ['I and IV only', 'II and III only', 'II and IV only', 'II only'],
      answer: 0,
      think: ['BST ka inorder = sorted (increasing). Bas check karo kaun sorted hai.'],
      steps: ['I: sorted. ✓', 'II: 12, 10 ulta. ✗', 'III: 10, 8 ulta. ✗', 'IV: sorted. ✓', 'Answer = <b>A</b>'],
      trick: 'Inorder of BST = sorted. 5 second ka sawal.'
    },
    {
      pyq: 'GATE CSE 2015', type: 'mcq', level: 'Easy',
      q: `What are the worst-case complexities of insertion and deletion of a key in a binary search tree?`,
      options: ['Θ(log n) for both insertion and deletion', 'Θ(n) for both insertion and deletion', 'Θ(n) for insertion and Θ(log n) for deletion', 'Θ(log n) for insertion and Θ(n) for deletion'],
      answer: 1,
      think: ['Plain BST (balanced nahi likha). Worst case = skewed = height n.'],
      steps: ['Insert aur delete dono ko height tak chalna padta hai. Θ(n).', 'Answer = <b>B</b>'],
      trick: '"Binary search tree" (balanced nahi) ka worst case hamesha n. "Balanced BST / AVL" ka log n.'
    },
    {
      pyq: 'GATE CSE 2015', type: 'mcq', level: 'Easy',
      q: `While inserting the elements 71, 65, 84, 69, 67, 83 in an empty binary search tree (BST) in the sequence shown, the element in the lowest level is`,
      options: ['65', '67', '69', '83'],
      answer: 1,
      think: ['Tree banao, har node ki depth likho.'],
      steps: ['71 root. 65 left (d1). 84 right (d1).', '69: &lt;71 → 65 → >65 → 65 ka right (d2).', '67: &lt;71 → 65 → >65 → 69 → &lt;69 → 69 ka left (d3).', '83: >71 → 84 → &lt;84 → 84 ka left (d2).', 'Sabse neeche 67. Answer = <b>B</b>'],
      trick: 'Jo element sabse zyada "zig-zag" karta hai (65 aur 71 ke beech wale), woh neeche jaata hai.'
    },
    {
      pyq: 'GATE CSE 2014', type: 'nat', level: 'Medium',
      q: `Suppose we have a balanced binary search tree T holding n numbers. We are given two numbers L and H and wish to sum up all the numbers in T that lie between L and H. Suppose there are m such numbers in T. If the tightest upper bound on the time to compute the sum is O(n<sup>a</sup> log<sup>b</sup> n + m<sup>c</sup> log<sup>d</sup> n), the value of a + 10b + 100c + 1000d is ______`,
      answer: 110,
      think: ['Ye range query hai (2020 jaisa). Time = log n (L dhoondhna) + m (inorder walk).', 'Ab O(log n + m) ko diye gaye form mein fit karo.'],
      steps: ['log n = n<sup>0</sup> log<sup>1</sup> n → a = 0, b = 1.', 'm = m<sup>1</sup> log<sup>0</sup> n → c = 1, d = 0.', 'a + 10b + 100c + 1000d = 0 + 10 + 100 + 0 = 110.', 'Answer = <b>110</b>'],
      trick: 'Range query in balanced BST = O(log n + m). Ye formula 2014 aur 2020 dono mein aaya.'
    },
    {
      pyq: 'GATE CSE 2013', type: 'mcq', level: 'Medium',
      q: `The preorder traversal sequence of a binary search tree is 30, 20, 10, 15, 25, 23, 39, 35, 42. Which one of the following is the postorder traversal sequence of the same tree?`,
      options: ['10, 20, 15, 23, 25, 35, 42, 39, 30', '15, 10, 25, 23, 20, 42, 35, 39, 30', '15, 20, 10, 23, 25, 42, 35, 39, 30', '15, 10, 23, 25, 20, 35, 42, 39, 30'],
      answer: 3,
      think: ['Root 30. Left {20, 10, 15, 25, 23}, right {39, 35, 42}.'],
      steps: ['Left root 20: left {10, 15} (10 ka right 15), right {25, 23} (25 ka left 23).', 'Left post: 15, 10, 23, 25, 20.', 'Right root 39: children 35, 42. Post: 35, 42, 39.', 'Full: 15, 10, 23, 25, 20, 35, 42, 39, 30. Answer = <b>D</b>'],
      trick: 'Har subtree ka postorder uske root pe khatam hota hai. Left part "…, 20" pe khatam hona chahiye: sirf D aur B. B mein 25 ke baad 23, galat order.'
    },
    {
      pyq: 'GATE CSE 2013', type: 'mcq', level: 'Easy',
      q: `Which one of the following is the tightest upper bound that represents the time complexity of inserting an object into a binary search tree of n nodes?`,
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
      answer: 2,
      think: ['Plain BST, worst skewed. Tightest upper bound worst case ko cover kare.'],
      steps: ['Skewed BST mein insert ko n nodes paar karne padte hain. O(n).', 'Answer = <b>C</b>'],
      trick: 'Upper bound = worst case. Plain BST worst = n.'
    },
    {
      pyq: 'GATE CSE 2012', type: 'mcq', level: 'Medium',
      q: `The worst case running time to search for an element in a balanced binary search tree with n2<sup>n</sup> elements is`,
      options: ['Θ(n log n)', 'Θ(n2<sup>n</sup>)', 'Θ(n)', 'Θ(log n)'],
      answer: 2,
      think: ['Balanced BST search = log(elements). Yahan elements = n·2<sup>n</sup>.'],
      steps: ['log(n · 2<sup>n</sup>) = log n + n log 2 = log n + n.', 'Bada term n. Θ(n). Answer = <b>C</b>'],
      trick: 'log(2<sup>n</sup>) = n. Power wala term log ke andar sabse bada hota hai.'
    },
    {
      pyq: 'GATE CSE 2008', type: 'mcq', level: 'Medium',
      q: `You are given the postorder traversal, P, of a binary search tree on the n elements 1, 2, ..., n. You have to determine the unique binary search tree that has P as its postorder traversal. What is the time complexity of the most efficient algorithm for doing this?`,
      options: ['Θ(log n)', 'Θ(n)', 'Θ(n log n)', 'None of the above, as the tree cannot be uniquely determined'],
      answer: 1,
      think: ['BST ka inorder hamesha pata hai (1..n). Postorder + inorder = unique tree. Toh D galat.', 'Kitni jaldi? Postorder ko ulta padho aur range (low, high) ke saath insert karo: har element ek baar.'],
      steps: ['Inorder = 1, 2, ..., n (free).', 'Postorder ke end se: root, phir right subtree, phir left. Har node ke liye allowed range rakho, O(1) per node.', 'Total Θ(n). Answer = <b>B</b>'],
      trick: 'BST + koi ek traversal (pre ya post) = unique tree, O(n) mein (range trick se). Plain insert karte toh O(n<sup>2</sup>) worst.'
    },
    {
      pyq: 'GATE CSE 2005', type: 'mcq', level: 'Easy',
      q: `Postorder traversal of a given binary search tree, T produces the following sequence of keys<br>10, 9, 23, 22, 27, 25, 15, 50, 95, 60, 40, 29<br>Which one of the following sequences of keys can be the result of an in-order traversal of the tree T?`,
      options: ['9, 10, 15, 22, 23, 25, 27, 29, 40, 50, 60, 95', '9, 10, 15, 22, 40, 50, 60, 95, 23, 25, 27, 29', '29, 15, 9, 10, 25, 22, 23, 27, 40, 60, 50, 95', '95, 50, 60, 40, 27, 23, 22, 25, 10, 9, 15, 29'],
      answer: 0,
      think: ['Postorder dekhne ki zaroorat hi nahi. BST ka inorder = sorted.'],
      steps: ['Sirf A sorted hai. Answer = <b>A</b>'],
      trick: 'Traversal jitna bhi lamba diya ho, BST inorder = sort karo. Lamba sawal, chhota answer.'
    },
    {
      pyq: 'GATE CSE 2005', type: 'mcq', level: 'Easy',
      q: `How many distinct binary search trees can be created out of 4 distinct keys?`,
      options: ['5', '14', '24', '42'],
      answer: 1,
      think: ['n keys ke BST = Catalan number C<sub>n</sub> = (2n)! / ((n+1)! n!).'],
      steps: ['C<sub>4</sub> = 8! / (5! · 4!) = 40320 / (120 × 24) = 14.', 'Answer = <b>B</b>'],
      trick: 'Catalan: 1, 1, 2, 5, 14, 42, 132 (n = 0, 1, 2, 3, 4, 5, 6). Ratt lo.'
    },
    {
      pyq: 'GATE CSE 2004', type: 'mcq', level: 'Easy',
      q: `The following numbers are inserted into an empty binary search tree in the given order: 10, 1, 3, 5, 15, 12, 16. What is the height of the binary search tree (the height is the maximum distance of a leaf node from the root)?`,
      options: ['2', '3', '4', '6'],
      answer: 1,
      think: ['Tree banao: sabse lambi chain dhoondho.'],
      steps: ['10 root. 1 left. 3: 1 ka right. 5: 3 ka right.', '15 right. 12: 15 ka left. 16: 15 ka right.', 'Longest: 10 → 1 → 3 → 5 = 3 edges. Answer = <b>B</b>'],
      trick: 'Ek hi direction mein lagataar badhte numbers (1, 3, 5) chain banate hain.'
    },
    {
      pyq: 'GATE CSE 2004', type: 'mcq', level: 'Hard',
      q: `A program takes as input a balanced binary search tree with n leaf nodes and computes the value of a function g(x) for each node x. If the cost of computing g(x) is:<br>min(number of leaf-nodes in left-subtree of x, number of leaf-nodes in right-subtree of x)<br>Then the worst-case time complexity of the program is?`,
      options: ['Θ(n)', 'Θ(n log n)', 'Θ(n<sup>2</sup>)', 'Θ(n<sup>2</sup> log n)'],
      answer: 1,
      think: ['Balanced tree mein left aur right mein lagbhag barabar leaves. Toh har node ka cost ≈ uske leaves ka aadha.', 'Ek level ke saare nodes milake n leaves cover karte hain.'],
      steps: ['Root: cost n/2. Level 1: 2 nodes × n/4 = n/2. Har level ≈ n/2.', 'Levels = log n.', 'Total = (n/2) × log n = Θ(n log n). Answer = <b>B</b>'],
      trick: 'Balanced tree pe "har level ka total = n" wala pattern = n log n. Merge sort jaisa.'
    },
    {
      pyq: 'GATE CSE 2003', type: 'mcq', level: 'Easy',
      q: `Suppose the numbers 7, 5, 1, 8, 3, 6, 0, 9, 4, 2 are inserted in that order into an initially empty binary search tree. The binary search tree uses the usual ordering on natural numbers. What is the in-order traversal sequence of the resultant tree?`,
      options: ['7 5 1 0 3 2 4 6 8 9', '0 2 4 3 1 6 5 9 8 7', '0 1 2 3 4 5 6 7 8 9', '9 8 6 4 2 3 0 1 5 7'],
      answer: 2,
      think: ['Tree banana hi nahi hai. BST inorder = sorted.'],
      steps: ['Sorted: 0 1 2 3 4 5 6 7 8 9. Answer = <b>C</b>'],
      trick: 'Option A preorder hai, B postorder hai. GATE baaki traversals bhi options mein daal deta hai confuse karne ke liye.'
    },
    {
      pyq: 'GATE CSE 2003', type: 'mcq', level: 'Medium',
      q: `Let T(n) be the number of different binary search trees on n distinct elements. Then T(n) = Σ<sub>k=1</sub><sup>n</sup> T(k − 1) T(x), where x is`,
      options: ['n − k + 1', 'n − k', 'n − k − 1', 'n − k − 2'],
      answer: 1,
      think: ['k-th smallest element ko root banao. Usse chhote k − 1 elements left mein, bade wale right mein.', 'Bade kitne? n − k (root ko chhod ke).'],
      steps: ['Left: k − 1 elements → T(k − 1) tarike.', 'Right: n − 1 − (k − 1) = n − k elements → T(n − k).', 'x = n − k. Answer = <b>B</b>'],
      trick: 'Left + right + root = n. Toh (k − 1) + x + 1 = n → x = n − k.'
    },
    {
      pyq: 'GATE CSE 2003', type: 'mcq', level: 'Easy',
      q: `A data structure is required for storing a set of integers such that each of the following operations can be done in O(log n) time, where n is the number of elements in the set.<ol type="I"><li>Deletion of the smallest element</li><li>Insertion of an element if it is not already present in the set</li></ol>Which of the following data structures can be used for this purpose?`,
      options: ['A heap can be used but not a balanced binary search tree', 'A balanced binary search tree can be used but not a heap', 'Both balanced binary search tree and heap can be used', 'Neither balanced search tree nor heap can be used'],
      answer: 1,
      think: ['Chhupi hui shart: "if it is not already present". Insert se pehle <b>search</b> karna padega.', 'Heap mein search O(n). Balanced BST mein O(log n).'],
      steps: ['Delete-min: heap O(log n), balanced BST O(log n). Dono theek.', 'Insert-if-absent: heap mein pehle search O(n). Fail. BST mein O(log n).', 'Answer = <b>B</b>'],
      trick: 'Heap search mein kamzor hai. Sawal mein "already present" / "find" dikhe toh heap out.'
    },
    {
      pyq: 'GATE CSE 1997', type: 'mcq', level: 'Medium',
      q: `A binary search tree contains the value 1, 2, 3, 4, 5, 6, 7, 8. The tree is traversed in pre-order and the values are printed out. Which of the following sequences is a valid output?`,
      options: ['5 3 1 2 4 7 8 6', '5 3 1 2 6 4 8 7', '5 3 2 4 1 6 7 8', '5 3 1 2 4 7 6 8'],
      answer: 3,
      think: ['Preorder mein root ke baad pehle saare chhote, phir saare bade. Ye rule har subtree pe lagao.'],
      steps: ['Root 5: chhote {3, 1, 2, 4}, bade baaki. Sab options yahan theek.', 'A: right part 7 8 6. Root 7, 8 bada, phir 6 chhota, par chhote pehle aane chahiye. ✗', 'B: 5 3 1 2 6: 6 > 5 aaya, toh left khatam, par phir 4 aaya (&lt; 5). ✗', 'C: 3 ke baad 2 4 1: 4 > 3 aaya toh 3 ka left khatam, phir 1 &lt; 3. ✗', 'D: 5 [3 [1 [2]] [4]] [7 [6] [8]]. Valid. Answer = <b>D</b>'],
      trick: 'Valid preorder check: root ke baad ek baar bada number aaya, toh us subtree mein chhota dobara nahi aa sakta.'
    },
    {
      pyq: 'GATE CSE 1996', type: 'mcq', level: 'Easy',
      q: `A binary search tree is generated by inserting in order the following integers:<br>50, 15, 62, 5, 20, 58, 91, 3, 8, 37, 60, 24<br>The number of nodes in the left subtree and right subtree of the root respectively is`,
      options: ['(4, 7)', '(7, 4)', '(8, 3)', '(3, 8)'],
      answer: 1,
      think: ['Root = pehla element 50. Bas gino kitne 50 se chhote, kitne bade.'],
      steps: ['Chhote: 15, 5, 20, 3, 8, 37, 24 = 7.', 'Bade: 62, 58, 91, 60 = 4.', 'Answer = <b>B</b> (7, 4)'],
      trick: 'Subtree size ke liye tree banane ki zaroorat nahi, root se compare karke gino.'
    },
    {
      pyq: 'GATE IT 2005', type: 'mcq', level: 'Easy',
      q: `The numbers 1, 2, ..., n are inserted in a binary search tree in some order. In the resulting tree, the right subtree of the root contains p nodes. The first number to be inserted in the tree must be`,
      options: ['p', 'p + 1', 'n − p', 'n − p + 1'],
      answer: 2,
      think: ['Pehla inserted = root. Root se bade p numbers hain (right subtree).', '1..n mein jisse bade exactly p hain, woh n − p hai.'],
      steps: ['Root r ke baad r+1, ..., n = n − r numbers. n − r = p → r = n − p.', 'Answer = <b>C</b>'],
      trick: 'Chhota example: n = 5, p = 2. Right mein {4, 5}, root 3 = 5 − 2. ✓'
    },
    {
      pyq: 'GATE IT 2005', type: 'mcq', level: 'Easy',
      q: `A binary search tree contains the numbers 1, 2, 3, 4, 5, 6, 7, 8. When the tree is traversed in pre-order and the values in each node printed out, the sequence of values obtained is 5, 3, 1, 2, 4, 6, 8, 7. If the tree is traversed in post-order, the sequence obtained would be`,
      options: ['8, 7, 6, 5, 4, 3, 2, 1', '1, 2, 3, 4, 8, 7, 6, 5', '2, 1, 4, 3, 6, 7, 8, 5', '2, 1, 4, 3, 7, 8, 6, 5'],
      answer: 3,
      think: ['Root 5. Left {3, 1, 2, 4}, right {6, 8, 7}.'],
      steps: ['Left: 3 → left 1 (1 ka right 2), right 4. Post: 2, 1, 4, 3.', 'Right: 6 → right 8 → left 7. Post: 7, 8, 6.', 'Full: 2, 1, 4, 3, 7, 8, 6, 5. Answer = <b>D</b>'],
      trick: 'C aur D sirf right part mein alag. 6 → 8 → 7 chain ka postorder neeche se upar: 7, 8, 6.'
    },
    {
      pyq: 'GATE IT 2006', type: 'mcq', level: 'Medium',
      q: `Suppose that we have numbers between 1 and 100 in a binary search tree and want to search for the number 55. Which of the following sequences CANNOT be the sequence of nodes examined?`,
      options: ['{10, 75, 64, 43, 60, 57, 55}', '{90, 12, 68, 34, 62, 45, 55}', '{9, 85, 47, 68, 43, 57, 55}', '{79, 14, 72, 56, 16, 53, 55}'],
      answer: 2,
      think: ['Range trick: shuru mein (1, 100). Har node pe agar node &lt; 55 toh low = node, warna high = node. Agla node range ke andar hona chahiye.'],
      steps: ['C: 9 → (9, 100). 85 → (9, 85). 47 → (47, 85). 68 → (47, 68). 43? 43 &lt; 47, range se bahar! ✗', 'A, B, D sab range mein rehte hain (check kar lo).', 'Answer = <b>C</b>'],
      trick: 'Search path mein range hamesha <b>sikudti</b> hai. Koi number range ke bahar = invalid.'
    },
    {
      pyq: 'GATE IT 2007', type: 'mcq', level: 'Hard',
      q: `When searching for the key value 60 in a binary search tree, nodes containing the key values 10, 20, 40, 50, 70, 80, 90 are traversed, not necessarily in the order given. How many different orders are possible in which these key values can occur on the search path from the root to the node containing the value 60?`,
      options: ['35', '64', '128', '5040'],
      answer: 0,
      think: ['60 se chhote (10, 20, 40, 50) path pe <b>badhte</b> order mein aayenge (har baar low upar jaata hai).', '60 se bade (70, 80, 90) <b>ghatte</b> order mein aayenge.', 'Dono groups ka andar ka order fix. Sirf ye chunna hai ki 7 positions mein se kaun si 4 chhote walon ki.'],
      steps: ['Chhote ka order fix: 10, 20, 40, 50. Bade ka fix: 90, 80, 70.', '7 slots mein se 4 chhote walon ke liye: C(7, 4) = 35.', 'Answer = <b>A</b>'],
      trick: 'Do fixed-order lists ko interleave karne ke tarike = C(m + n, m).'
    },
    {
      pyq: 'GATE IT 2008', type: 'mcq', level: 'Medium',
      q: `A Binary Search Tree (BST) stores values in the range 37 to 573. Consider the following sequence of keys.<ol type="I"><li>81, 537, 102, 439, 285, 376, 305</li><li>52, 97, 121, 195, 242, 381, 472</li><li>142, 248, 520, 386, 345, 270, 307</li><li>550, 149, 507, 395, 463, 402, 270</li></ol>Suppose the BST has been unsuccessfully searched for key 273. Which all of the above sequences list nodes in the order in which we could have encountered them in the search?`,
      options: ['II and III only', 'I and III only', 'III and IV only', 'III only'],
      answer: 3,
      think: ['Range trick with key 273.'],
      steps: ['I: 81 (low), 537 (high), 102 (low), 439 (high), 285 (high = 285), 376 > 285. ✗', 'II: 52, 97, 121, 195, 242 sab &lt; 273 (low badhta), 381 (high), 472 > 381. ✗', 'III: 142 (low), 248 (low), 520 (high), 386, 345 (high ghatta), 270 (low), 307 (high). Sab range mein. ✓', 'IV: 550 (high), 149 (low), 507, 395 (high), 463 > 395. ✗', 'Answer = <b>D</b> (III only)'],
      trick: 'Key se bade numbers path pe hamesha ghatte jaane chahiye, chhote badhte. Bas yahi check.'
    },
    {
      pyq: 'GATE IT 2008', type: 'mcq', level: 'Medium',
      q: `A Binary Search Tree (BST) stores values in the range 37 to 573. Consider the following sequence of keys.<ol type="I"><li>81, 537, 102, 439, 285, 376, 305</li><li>52, 97, 121, 195, 242, 381, 472</li><li>142, 248, 520, 386, 345, 270, 307</li><li>550, 149, 507, 395, 463, 402, 270</li></ol>Which of the following statements is TRUE?`,
      options: ['I, II and IV are inorder sequences of three different BSTs', 'I is a preorder sequence of some BST with 439 as the root', 'II is an inorder sequence of some BST where 121 is the root and 52 is a leaf', 'IV is a postorder sequence of some BST with 149 as the root'],
      answer: 2,
      think: ['Inorder sorted hona chahiye. Preorder ka pehla = root. Postorder ka last = root.'],
      steps: ['A: I aur IV sorted nahi. ✗', 'B: I ka pehla 81, root 81 hoga, 439 nahi. ✗', 'D: IV ka last 270, root 270 hoga. ✗', 'C: II sorted hai, toh inorder. 121 ko root banao: left {52, 97}, 97 root aur 52 uska left leaf ho sakta hai. ✓ Answer = <b>C</b>'],
      trick: 'Pre → first = root. Post → last = root. In (BST) → sorted. Teen line, chaar option khatam.'
    },
    {
      pyq: 'GATE IT 2008', type: 'mcq', level: 'Easy',
      q: `How many distinct BSTs can be constructed with 3 distinct keys?`,
      options: ['4', '5', '6', '9'],
      answer: 1,
      think: ['Catalan C<sub>3</sub> = 6! / (4! 3!) = 5.'],
      steps: ['Root 1: right mein {2, 3} ke 2 shapes. Root 2: 1 shape. Root 3: 2 shapes. Total 5.', 'Answer = <b>B</b>'],
      trick: '6 (= 3!) insert orders hain par 2 orders (2,1,3 aur 2,3,1) same tree dete hain. Isliye 5.'
    }
  ]
});
