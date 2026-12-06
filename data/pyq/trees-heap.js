addPYQ('trees', {
  trend: `<h3>Heap aur AVL: 33 PYQs</h3>
<div class="tablewrap"><table class="t">
<tr><th>Pattern</th><th>Kitni baar</th><th>Example PYQs</th></tr>
<tr><td><b>Kaun sa array valid heap hai</b> (parent ≥ children check)</td><td>6</td><td>CSE 2006, 2009, 2011, 2023, IT 2006</td></tr>
<tr><td><b>Insert / delete ke baad heap kaisa dikhega</b></td><td>6</td><td>CSE 2004, 2005, 2009, 2014, 2015, 2006 (3-ary)</td></tr>
<tr><td><b>Heap operations ki complexity</b> (build O(n), min in max-heap, delete(i), find max)</td><td>11</td><td>CSE 2003, 2006, 2007, 2015, 2016, 2021, 2023, IT 2004</td></tr>
<tr><td><b>Ginti waale NAT</b> (kitne heaps, height, depth, min swaps, comparisons)</td><td>7</td><td>CSE 1996, 2015, 2016, 2018, 2020, 2024, 2025</td></tr>
<tr><td><b>AVL height / insert cost / unbalanced nodes</b></td><td>4</td><td>CSE 1996, 2009, 2020, IT 2008</td></tr>
</table></div>
<div class="remember">Heap ke 4 formula jo 70% sawal maar dete hain: (1) index i (1 se shuru) ka parent ⌊i/2⌋, children 2i, 2i+1. (2) n nodes ki height ⌊log₂n⌋. (3) leaves = ⌈n/2⌉, aur max-heap ka minimum hamesha leaf mein. (4) Build-heap O(n), insert/delete O(log n).</div>`,
  qs: [
    {
      pyq: 'GATE CSE 2025', type: 'nat', level: 'Easy',
      q: `The height of any rooted tree is defined as the maximum number of edges in the path from the root node to any leaf node.<br><br>Suppose a Min-Heap T stores 32 keys. The height of T is ______ (Answer in integer)`,
      answer: 5,
      think: ['Heap hamesha <b>complete binary tree</b> hota hai. Toh height fix hai: ⌊log₂ n⌋.', 'Levels gino: level 0 pe 1, level 1 pe 2, ... level h pe 2<sup>h</sup> nodes.'],
      steps: ['Level 0 se 4 tak bharne mein 1+2+4+8+16 = 31 nodes.', '32nd key ko level 5 pe jaana padega.', 'Height = ⌊log₂ 32⌋ = 5. Answer = <b>5</b>'],
      trick: '2 ki power pe dhyan: 31 nodes = height 4, par 32 nodes = height 5. Ek node se height badal gayi!'
    },
    {
      pyq: 'GATE CSE 2024', type: 'mcq', level: 'Medium',
      q: `Consider a binary min-heap containing 105 distinct elements. Let k be the index (in the underlying array) of the maximum element stored in the heap. The number of possible values of k is`,
      options: ['53', '52', '27', '1'],
      answer: 0,
      think: ['Min-heap mein maximum kahan ho sakta hai? Uska koi child nahi ho sakta (child usse bada hona chahiye, jo possible nahi). Toh max sirf <b>leaf</b> mein.', 'Aur har leaf pe max aa sakta hai. Toh answer = leaves ki ginti.'],
      steps: ['n nodes ke heap mein leaves = n − ⌊n/2⌋ = ⌈n/2⌉.', '105 − 52 = 53. (Index 53 se 105 tak, 1-based.)', 'Answer = <b>A</b> (53)'],
      trick: 'Min-heap ka max (ya max-heap ka min) = koi bhi leaf. Leaves = ⌈n/2⌉.'
    },
    {
      pyq: 'GATE CSE 2023', type: 'mcq', level: 'Easy',
      q: `Which one of the following sequences when stored in an array at locations A[1], ..., A[10] forms a max-heap?`,
      options: ['23, 17, 10, 6, 13, 14, 1, 5, 7, 12', '23, 17, 14, 7, 13, 10, 1, 5, 6, 12', '23, 17, 14, 6, 13, 10, 1, 5, 7, 15', '23, 14, 17, 1, 10, 13, 16, 12, 7, 5'],
      answer: 1,
      think: ['Tree banane ki zaroorat nahi. Sirf rule check karo: A[i] ≥ A[2i] aur A[i] ≥ A[2i+1].', 'Har option mein jaldi galti dhoondho, ek galti mili toh option out.'],
      steps: ['A: A[3] = 10, uska child A[6] = 14. 10 &lt; 14. Out.', 'C: A[5] = 13, child A[10] = 15. Out.', 'D: A[4] = 1, child A[8] = 12. Out.', 'B: 23≥17,14; 17≥7,13; 14≥10,1; 7≥5,6; 13≥12. Sab sahi. Answer = <b>B</b>'],
      trick: 'Pehle <b>last ke elements</b> check karo (A[4], A[5] vs A[8..10]). GATE wahin galti chhupaata hai.'
    },
    {
      pyq: 'GATE CSE 2023', type: 'mcq', level: 'Easy',
      q: `Let A be a priority queue for maintaining a set of elements. Suppose A is implemented using a max-heap data structure. The operation EXTRACT-MAX(A) extracts and deletes the maximum element from A. The operation INSERT(A, key) inserts a new element key in A. The properties of a max-heap are preserved at the end of each of these operations.<br><br>When A contains n elements, which one of the following statements about the worst case running time of these two operations is TRUE?`,
      options: ['Both EXTRACT-MAX(A) and INSERT(A, key) run in O(1).', 'Both EXTRACT-MAX(A) and INSERT(A, key) run in O(log(n)).', 'EXTRACT-MAX(A) runs in O(1) whereas INSERT(A, key) runs in O(n).', 'EXTRACT-MAX(A) runs in O(1) whereas INSERT(A, key) runs in O(log(n)).'],
      answer: 1,
      think: ['Max <b>dekhna</b> O(1) hai, par <b>nikaalna</b> (extract) mein heap theek karna padta hai.', 'Dono operations ek root-to-leaf raste pe chalte hain. Rasta lamba kitna? Height = log n.'],
      steps: ['Extract-max: root hatao, last element root pe rakho, neeche sift-down karo. O(log n).', 'Insert: last mein daalo, upar sift-up karo. O(log n).', 'Answer = <b>B</b>'],
      trick: 'Heap: find-max O(1), insert O(log n), extract O(log n), build O(n). Ye chaar line ratt lo.'
    },
    {
      pyq: 'GATE CSE 2021', type: 'mcq', level: 'Easy',
      q: `Let H be a binary min-heap consisting of n elements implemented as an array. What is the worst case time complexity of an optimal algorithm to find the maximum element in H?`,
      options: ['Θ(1)', 'Θ(log n)', 'Θ(n)', 'Θ(n log n)'],
      answer: 2,
      think: ['Min-heap ka max kisi bhi leaf mein ho sakta hai. Leaves kitni? n/2.', 'Leaves aapas mein koi order nahi rakhti, toh sab dekhni padengi.'],
      steps: ['n/2 leaves ko scan karo: n/2 − 1 comparisons.', 'n/2 = Θ(n). Answer = <b>C</b>'],
      trick: 'Heap sirf upar-neeche ka order rakhta hai, left-right ka nahi. Isliye "ulta" extreme dhoondhna Θ(n).'
    },
    {
      pyq: 'GATE CSE 2020', type: 'nat', level: 'Medium',
      q: `Consider the array representation of a binary min-heap containing 1023 elements. The minimum number of comparisons required to find the maximum in the heap is ______`,
      answer: 511,
      think: ['Max sirf leaves mein hai. 1023 = 2<sup>10</sup> − 1, yaani perfect tree.', 'k elements mein max dhoondhne ke liye k − 1 comparisons.'],
      steps: ['Leaves = ⌈1023/2⌉ = 512.', 'Comparisons = 512 − 1 = 511.', 'Answer = <b>511</b>'],
      trick: 'Leaves = ⌈n/2⌉, aur max nikalna = leaves − 1. Bas.'
    },
    {
      pyq: 'GATE CSE 2019', type: 'mcq', level: 'Medium',
      q: `Consider the following statements:<ol type="I"><li>The smallest element in a max-heap is always at a leaf node</li><li>The second largest element in a max-heap is always a child of a root node</li><li>A max-heap can be constructed from a binary search tree in Θ(n) time</li><li>A binary search tree can be constructed from a max-heap in Θ(n) time</li></ol>Which of the above statements are TRUE?`,
      options: ['I, II and III', 'I, II and IV', 'I, III and IV', 'II, III and IV'],
      answer: 0,
      think: ['I, II heap ki property se seedhe nikalte hain.', 'III vs IV: kis direction mein "sorting" chahiye? BST se sorted list O(n) mein milti hai (inorder). Heap se BST banana = sort karna = n log n.'],
      steps: ['I: min ka koi child chhota nahi ho sakta, toh leaf. True.', 'II: second largest ka parent sirf max ho sakta hai, jo root hai. True.', 'III: BST ka inorder = sorted array (O(n)). Ulta sorted (descending) array apne aap max-heap hai. True.', 'IV: heap se BST = sorting, Ω(n log n). False.', 'Answer = <b>A</b>'],
      trick: '"Sorted data" ki taraf jaana mehenga (n log n), sorted data se kuch banana sasta (n).'
    },
    {
      pyq: 'GATE CSE 2018', type: 'nat', level: 'Hard',
      q: `The number of possible min-heaps containing each value from {1, 2, 3, 4, 5, 6, 7} exactly once is ______`,
      answer: 80,
      think: ['7 nodes = perfect tree: root, aur do subtrees 3-3 nodes ke.', 'Root pe hamesha 1 (min). Baaki 6 mein se koi bhi 3 left mein ja sakte hain.', 'Har 3-node subtree ka chhota-wala root banega, baaki do children kisi bhi order mein: 2 tarike.'],
      steps: ['Root = 1, fixed.', 'Left subtree ke liye 6 mein se 3 chuno: C(6,3) = 20.', 'Har 3-node subtree: 2 heaps. Left × right = 2 × 2 = 4.', 'Total = 20 × 4 = 80. Answer = <b>80</b>'],
      trick: 'Formula: H(n) = C(n−1, L) × H(L) × H(R). H(1) = 1, H(2) = 1, H(3) = 2, H(7) = 80.'
    },
    {
      pyq: 'GATE CSE 2016', type: 'nat', level: 'Medium',
      q: `A complete binary min-heap is made by including each integer in [1, 1023] exactly once. The depth of a node in the heap is the length of the path from the root of the heap to that node. Thus, the root is at depth 0. The maximum depth at which integer 9 can appear is ______`,
      answer: 8,
      think: ['Min-heap mein root se 9 tak ka rasta hamesha <b>badhta</b> hai. Us raste pe 9 se chhote numbers hi aa sakte hain.', '9 se chhote kitne? 1 se 8, yaani 8 numbers. Sab ek line mein rakho: 1 → 2 → ... → 8 → 9.'],
      steps: ['Depth 0 pe 1, depth 1 pe 2, ..., depth 7 pe 8.', 'Toh 9 depth 8 pe aa sakta hai.', 'Tree ki height 9 hai (1023 nodes), toh depth 8 allowed hai. Answer = <b>8</b>'],
      trick: 'Value k ki max depth = k − 1 (agar tree itna gehra ho). Min depth = ⌊log₂ k⌋ jaisa kuch nahi, wo alag sawal hai.'
    },
    {
      pyq: 'GATE CSE 2016', type: 'mcq', level: 'Medium',
      q: `An operator delete(i) for a binary heap data structure is to be designed to delete the item in the i-th node. Assume that the heap is implemented in an array and i refers to the i-th index of the array. If the heap tree has depth d (number of edges on the path from the root to the farthest leaf), then what is the time complexity to re-fix the heap efficiently after the removal of the element?`,
      options: ['O(1)', 'O(d) but not O(1)', 'O(2<sup>d</sup>) but not O(d)', 'O(d 2<sup>d</sup>) but not O(2<sup>d</sup>)'],
      answer: 1,
      think: ['Delete(i): last element ko i pe rakho. Ab woh ya toh upar jaayega ya neeche, ek hi raste pe.', 'Rasta lamba kitna? Max d.'],
      steps: ['Last element ko A[i] pe copy, size ghatao.', 'Agar parent se bada (max-heap) toh sift-up, warna sift-down. Dono O(d).', 'O(1) mein nahi ho sakta (worst case mein d swaps). Answer = <b>B</b>'],
      trick: 'Heap ka koi bhi single fix = ek rasta = O(height) = O(d) = O(log n).'
    },
    {
      pyq: 'GATE CSE 2015', type: 'mcq', level: 'Easy',
      q: `Consider a max heap, represented by the array: 40, 30, 20, 10, 15, 16, 17, 8, 4.<div class="tablewrap"><table class="t"><tr><td>Array index</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td></tr><tr><td>Value</td><td>40</td><td>30</td><td>20</td><td>10</td><td>15</td><td>16</td><td>17</td><td>8</td><td>4</td></tr></table></div>Now consider that a value 35 is inserted into this heap. After insertion, the new heap is`,
      options: ['40, 30, 20, 10, 15, 16, 17, 8, 4, 35', '40, 35, 20, 10, 30, 16, 17, 8, 4, 15', '40, 30, 20, 10, 35, 16, 17, 8, 4, 15', '40, 35, 20, 10, 15, 16, 17, 8, 4, 30'],
      answer: 1,
      think: ['Insert = last mein rakho (index 10), phir parent se compare karke upar chadhao.', 'Parent of i = ⌊i/2⌋.'],
      steps: ['35 index 10 pe. Parent index 5 = 15. 35 > 15, swap. Ab 35 index 5 pe, 15 index 10 pe.', 'Parent index 2 = 30. 35 > 30, swap. 35 index 2, 30 index 5.', 'Parent index 1 = 40. 35 &lt; 40, ruko.', 'Array: 40, 35, 20, 10, 30, 16, 17, 8, 4, 15. Answer = <b>B</b>'],
      trick: 'Sift-up sirf <b>ek raste</b> ko chhoota hai: 10 → 5 → 2 → 1. Baaki indices (3, 4, 6, 7, 8, 9) same rahenge. Isse option jaldi match karo.'
    },
    {
      pyq: 'GATE CSE 2015', type: 'mcq', level: 'Medium',
      q: `Consider a complete binary tree where the left and right subtrees of the root are max-heaps. The lower bound for the number of operations to convert the tree to a heap is`,
      options: ['Ω(log n)', 'Ω(n)', 'Ω(n log n)', 'Ω(n<sup>2</sup>)'],
      answer: 0,
      think: ['Sirf root galat hai, neeche sab theek. Toh sirf root ko neeche sift-down karna hai (max-heapify ek baar).', 'Root ek rasta neeche jaayega: height = log n.'],
      steps: ['Max-heapify(root): har level pe bade child se swap.', 'Worst case root ko leaf tak jaana pade: log n swaps.', 'Answer = <b>A</b>'],
      trick: '"Sirf root galat" = ek heapify = log n. "Sab galat" = build heap = n.'
    },
    {
      pyq: 'GATE CSE 2015', type: 'mcq', level: 'Easy',
      q: `Consider the following array of elements.<br>⟨89, 19, 50, 17, 12, 15, 2, 5, 7, 11, 6, 9, 100⟩<br>The minimum number of interchanges needed to convert it into a max-heap is`,
      options: ['4', '5', '2', '3'],
      answer: 3,
      think: ['Kaun galat jagah hai? 100 bilkul last mein (index 13) hai, aur max-heap mein use root pe jaana chahiye.', 'Baaki sab pehle se theek hai, toh bas 100 ko upar chadhao aur swaps gino.'],
      steps: ['100 index 13. Parent ⌊13/2⌋ = 6 (value 15). Swap 1.', 'Index 6 ka parent 3 (value 50). Swap 2.', 'Index 3 ka parent 1 (value 89). Swap 3. Ab 100 root.', 'Baaki check: 50 index 6 pe, children 9 (index 12) aur kuch nahi. Theek. Answer = <b>D</b> (3)'],
      trick: 'Pehle "kaun galat hai" dhoondho. Aksar ek hi element galat hota hai, aur swaps = uska raste ki lambai.'
    },
    {
      pyq: 'GATE CSE 2014', type: 'mcq', level: 'Medium',
      q: `A priority queue is implemented as a Max-Heap. Initially, it has 5 elements. The level-order traversal of the heap is: 10, 8, 5, 3, 2. Two new elements 1 and 7 are inserted into the heap in that order. The level-order traversal of the heap after the insertion of the elements is:`,
      options: ['10, 8, 7, 3, 2, 1, 5', '10, 8, 7, 2, 3, 1, 5', '10, 8, 7, 1, 2, 3, 5', '10, 8, 7, 5, 3, 2, 1'],
      answer: 0,
      think: ['Level-order = array order. Insert = end mein daalo + sift-up.'],
      steps: ['Insert 1 → index 6, parent index 3 = 5. 1 &lt; 5, wahin raho. [10, 8, 5, 3, 2, 1]', 'Insert 7 → index 7, parent index 3 = 5. 7 > 5, swap. [10, 8, 7, 3, 2, 1, 5]. Parent index 1 = 10, ruko.', 'Answer = <b>A</b>'],
      trick: 'Ye exact sawal GATE 2005 mein bhi aaya tha. Option D sorted hai, par heap sorted nahi hota. Sorted-dikhne-wale option pe shak karo.'
    },
    {
      pyq: 'GATE CSE 2011', type: 'mcq', level: 'Easy',
      q: `A max-heap is a heap where the value of each parent is greater than or equal to the value of its children. Which of the following is a max-heap?<br>(A)${drawTree(['10', ['8', ['4'], ['5', ['1']]], ['6', null, ['2']]])}(B)${drawTree(['10', ['8', ['4'], ['5']], ['6', ['1'], ['2']]])}(C)${drawTree(['10', ['5', ['4'], ['8']], ['6', ['2'], ['1']]])}(D)${drawTree(['5', ['2', ['1'], ['4']], ['8', ['6'], ['10']]])}`,
      options: ['A', 'B', 'C', 'D'],
      answer: 1,
      think: ['Heap ke do rule: (1) shape complete binary tree (har level left se bhara), (2) parent ≥ children.', 'Pehle shape check karo, phir values.'],
      steps: ['A: 5 ke neeche 1 hai jabki 6 ka left khaali. Shape complete nahi. Out.', 'C: 5 ka child 8. 5 &lt; 8. Out.', 'D: root 5, child 8. Out. (Ye BST hai, heap nahi.)', 'B: shape perfect, 10≥8,6; 8≥4,5; 6≥1,2. Answer = <b>B</b>'],
      trick: 'Heap = <b>shape + order</b>. GATE ek option mein shape todta hai, ek mein order. Dono check karo.'
    },
    {
      pyq: 'GATE CSE 2009', type: 'mcq', level: 'Easy',
      q: `Consider a binary max-heap implemented using an array. Which one of the following array represents a binary max-heap?`,
      options: ['{25, 12, 16, 13, 10, 8, 14}', '{25, 14, 13, 16, 10, 8, 12}', '{25, 14, 16, 13, 10, 8, 12}', '{25, 14, 12, 13, 10, 8, 16}'],
      answer: 2,
      think: ['Index 1 se: A[i] ≥ A[2i], A[2i+1]. 7 elements, toh i = 1, 2, 3 check karo.'],
      steps: ['A: A[2] = 12 &lt; A[4] = 13. Out.', 'B: A[3] = 13 &lt; A[6]? 8 theek, par A[2] = 14 &lt; A[4] = 16. Out.', 'D: A[3] = 12 &lt; A[7] = 16. Out.', 'C: 25≥14,16; 14≥13,10; 16≥8,12. Answer = <b>C</b>'],
      trick: 'Sirf pehle ⌊n/2⌋ indices (internal nodes) check karne hain.'
    },
    {
      pyq: 'GATE CSE 2009', type: 'mcq', level: 'Medium',
      q: `Consider a binary max-heap implemented using an array. What is the content of the array after two delete operations on {25, 14, 16, 13, 10, 8, 12}?`,
      options: ['{14, 13, 12, 10, 8}', '{14, 12, 13, 8, 10}', '{14, 13, 8, 12, 10}', '{14, 13, 12, 8, 10}'],
      answer: 3,
      think: ['Delete = root hatao, <b>last element</b> root pe, phir bade child se swap karte hue neeche.', 'Do baar karna hai. Har step ke baad array likho.'],
      steps: ['Delete 1: 12 root pe → [12, 14, 16, 13, 10, 8]. Bada child 16 → swap → [16, 14, 12, 13, 10, 8]. 12 ka child 8, theek.', 'Delete 2: 8 root pe → [8, 14, 12, 13, 10]. Bada child 14 → [14, 8, 12, 13, 10]. 8 ke children 13, 10 → bada 13 → [14, 13, 12, 8, 10].', 'Answer = <b>D</b>'],
      trick: 'Option A sorted hai (jaal!). Delete ke baad array aksar "almost sorted" dikhta hai, par exact simulation karo.'
    },
    {
      pyq: 'GATE CSE 2007', type: 'mcq', level: 'Medium',
      q: `Consider the process of inserting an element into a Max Heap, where the Max Heap is represented by an array. Suppose we perform a binary search on the path from the new leaf to the root to find the position for the newly inserted element, the number of comparisons performed is:`,
      options: ['Θ(log<sub>2</sub> n)', 'Θ(log<sub>2</sub> log<sub>2</sub> n)', 'Θ(n)', 'Θ(n log<sub>2</sub> n)'],
      answer: 1,
      think: ['Leaf se root tak ka rasta already sorted hai (heap property). Lambai = log n.', 'Sorted list of size log n pe binary search = log(log n) comparisons.'],
      steps: ['Path length = log₂ n elements.', 'Binary search = log₂(path length) = log₂ log₂ n.', 'Sirf <b>comparisons</b> poochhe hain (swaps/shifts nahi). Answer = <b>B</b>'],
      trick: 'Binary search on X items = log X. Yahan X = log n, toh log log n. Sawal mein "comparisons" word pe dhyan.'
    },
    {
      pyq: 'GATE CSE 2006', type: 'mcq', level: 'Easy',
      q: `In a binary max heap containing n numbers, the smallest element can be found in time`,
      options: ['O(n)', 'O(log n)', 'O(log log n)', 'O(1)'],
      answer: 0,
      think: ['Min kisi bhi leaf mein. Leaves n/2. Sab dekhni padengi.'],
      steps: ['n/2 leaves scan = O(n). Answer = <b>A</b>'],
      trick: 'Same idea: CSE 2006, 2020, 2021 teeno mein. Heap ka "ulta" extreme = Θ(n).'
    },
    {
      pyq: 'GATE CSE 2006', type: 'mcq', level: 'Medium',
      q: `A 3-ary max heap is like a binary max heap, but instead of 2 children, nodes have 3 children. A 3-ary heap can be represented by an array as follows: The root is stored in the first location, a[0], nodes in the next level, from left to right, is stored from a[1] to a[3]. The nodes from the second level of the tree from left to right are stored from a[4] location onward. An item x can be inserted into a 3-ary heap containing n items by placing x in the location a[n] and pushing it up the tree to satisfy the heap property.<br><br>Which one of the following is a valid sequence of elements in an array representing 3-ary max heap?`,
      options: ['1, 3, 5, 6, 8, 9', '9, 6, 3, 1, 8, 5', '9, 3, 6, 8, 5, 1', '9, 5, 6, 8, 3, 1'],
      answer: 3,
      think: ['0-indexed 3-ary: children of i = 3i+1, 3i+2, 3i+3. Parent of i = ⌊(i−1)/3⌋.', '6 elements: root a[0] ke children a[1..3], a[1] ke children a[4], a[5].'],
      steps: ['A: root 1 sabse chhota. Out.', 'B: a[1] = 6 ke children a[4] = 8. 6 &lt; 8. Out.', 'C: a[1] = 3, children 5, 1. 3 &lt; 5. Out.', 'D: 9 ≥ 5, 6, 8; a[1] = 5 ≥ 3, 1. Valid. Answer = <b>D</b>'],
      trick: 'k-ary heap (0-index): children of i = ki+1 ... ki+k, parent = ⌊(i−1)/k⌋.'
    },
    {
      pyq: 'GATE CSE 2006', type: 'mcq', level: 'Medium',
      q: `(Linked to previous question) A 3-ary max heap with array 9, 5, 6, 8, 3, 1 is given. Suppose the elements 7, 2, 10 and 4 are inserted, in that order, into this valid 3-ary max heap. Which one of the following is the sequence of items in the array representing the resultant heap?`,
      options: ['10, 7, 9, 8, 3, 1, 5, 2, 6, 4', '10, 9, 8, 7, 6, 5, 4, 3, 2, 1', '10, 9, 4, 5, 7, 6, 8, 2, 1, 3', '10, 8, 6, 9, 7, 2, 3, 4, 1, 5'],
      answer: 0,
      think: ['Har insert: end mein rakho, parent ⌊(i−1)/3⌋ se compare, bada ho toh swap.'],
      steps: ['Start: [9, 5, 6, 8, 3, 1]', 'Insert 7 at a[6], parent a[1] = 5 → swap → [9, 7, 6, 8, 3, 1, 5]. Parent a[0] = 9, ruko.', 'Insert 2 at a[7], parent a[2] = 6. Ruko. [9, 7, 6, 8, 3, 1, 5, 2]', 'Insert 10 at a[8], parent a[2] = 6 → swap → a[2] = 10, a[8] = 6. Parent a[0] = 9 → swap. [10, 7, 9, 8, 3, 1, 5, 2, 6]', 'Insert 4 at a[9], parent a[2] = 9. Ruko. Final: [10, 7, 9, 8, 3, 1, 5, 2, 6, 4]. Answer = <b>A</b>'],
      trick: 'Option B pura sorted hai, D mein 8 > 6 pe gadbad. Simulation 1 minute ka hai, karo.'
    },
    {
      pyq: 'GATE CSE 2005', type: 'mcq', level: 'Medium',
      q: `A priority queue is implemented as a Max-Heap. Initially, it has 5 elements. The level-order traversal of the heap is: 10, 8, 5, 3, 2. Two new elements 1 and 7 are inserted into the heap in that order. The level-order traversal of the heap after the insertion of the elements is:`,
      options: ['10, 8, 7, 5, 3, 2, 1', '10, 8, 7, 2, 3, 1, 5', '10, 8, 7, 1, 2, 3, 5', '10, 8, 7, 3, 2, 1, 5'],
      answer: 3,
      think: ['Wahi sawal jo 2014 mein dobara aaya. Insert 1: index 6, parent 5 (bada) → wahin. Insert 7: index 7, parent 5 → swap.'],
      steps: ['[10, 8, 5, 3, 2] → insert 1 → [10, 8, 5, 3, 2, 1]', 'Insert 7 → [10, 8, 5, 3, 2, 1, 7] → 7 > 5 swap → [10, 8, 7, 3, 2, 1, 5]', 'Answer = <b>D</b>'],
      trick: 'Options ka order dono saal alag hai. Answer value se match karo, letter se nahi.'
    },
    {
      pyq: 'GATE CSE 2004', type: 'mcq', level: 'Easy',
      q: `The elements 32, 15, 20, 30, 12, 25, 16 are inserted one by one in the given order into a maxHeap. The resultant maxHeap is<br>(A)${drawTree(['32', ['30', ['15'], ['12']], ['25', ['20'], ['16']]])}(B)${drawTree(['32', ['25', ['12'], ['15']], ['30', ['20'], ['16']]])}(C)${drawTree(['32', ['30', ['15'], ['12']], ['25', ['16'], ['20']]])}(D)${drawTree(['32', ['25', ['12'], ['15']], ['30', ['16'], ['20']]])}`,
      options: ['A', 'B', 'C', 'D'],
      answer: 0,
      think: ['One-by-one insert (build-heap nahi!). Har insert ke baad sift-up.'],
      steps: ['32 → [32]; 15 → [32, 15]; 20 → [32, 15, 20].', '30 at index 4, parent 15 → swap → [32, 30, 20, 15]. Parent 32, ruko.', '12 at index 5, parent 30 → ruko. [32, 30, 20, 15, 12]', '25 at index 6, parent 20 → swap → [32, 30, 25, 15, 12, 20].', '16 at index 7, parent 25 → ruko. Final [32, 30, 25, 15, 12, 20, 16]. Answer = <b>A</b>'],
      trick: '"Inserted one by one" = har element pe sift-up. "Build heap" = bottom-up heapify. Dono ka result alag ho sakta hai!'
    },
    {
      pyq: 'GATE CSE 2003', type: 'mcq', level: 'Medium',
      q: `In a min-heap with n elements with the smallest element at the root, the 7<sup>th</sup> smallest element can be found in time`,
      options: ['Θ(n log n)', 'Θ(n)', 'Θ(log n)', 'Θ(1)'],
      answer: 3,
      think: ['7th smallest root se kitna door ho sakta hai? Uske upar wale sab usse chhote hain, aur sirf 6 chhote hain. Toh depth ≤ 6.', 'Depth 6 tak ke nodes: 2<sup>7</sup> − 1 = 127. Ye n pe depend nahi karta!'],
      steps: ['Top 7 levels (max 127 nodes) mein 7th smallest pakka hai.', '127 nodes mein 7th smallest dhoondhna = constant kaam.', 'Answer = <b>D</b> Θ(1)'],
      trick: 'k-th smallest jahan k <b>constant</b> hai = Θ(1) (sirf top k levels dekho). k = n/2 jaisa ho toh alag kahaani.'
    },
    {
      pyq: 'GATE CSE 2001', type: 'mcq', level: 'Easy',
      q: `Consider any array representation of an n element binary heap where the elements are stored from index 1 to index n of the array. For the element stored at index i of the array (i ≤ n), the index of the parent is`,
      options: ['i − 1', '⌊i/2⌋', '⌈i/2⌉', '(i + 1)/2'],
      answer: 1,
      think: ['1-based: children of i are 2i aur 2i+1. Ulta karo: dono ko 2 se divide karke floor → i.'],
      steps: ['Index 2 aur 3 ka parent 1: ⌊2/2⌋ = 1, ⌊3/2⌋ = 1. ✓', 'Ceil lagaate toh ⌈3/2⌉ = 2, galat.', 'Answer = <b>B</b>'],
      trick: '1-based: parent ⌊i/2⌋. 0-based: parent ⌊(i−1)/2⌋, children 2i+1, 2i+2. Exam mein index base zaroor dekho.'
    },
    {
      pyq: 'GATE CSE 1996', type: 'mcq', level: 'Easy',
      q: `The minimum number of interchanges needed to convert the array<br>89, 19, 40, 17, 12, 10, 2, 5, 7, 11, 6, 9, 70<br>into a max-heap is`,
      options: ['0', '1', '2', '3'],
      answer: 2,
      think: ['Galat element dhoondho: 70 last (index 13) pe hai. Baaki sab theek.'],
      steps: ['70 index 13, parent index 6 = 10. Swap 1.', 'Index 6 ka parent index 3 = 40. 70 > 40, swap 2.', 'Index 3 ka parent index 1 = 89. Ruko.', 'Answer = <b>C</b> (2)'],
      trick: '2015 ka sawal isi ka bhai hai (100 last mein, 3 swaps). Element ki value dekho, wahi decide karta hai kitna upar chadhega.'
    },
    {
      pyq: 'GATE IT 2006', type: 'mcq', level: 'Easy',
      q: `Which of the following sequences of array elements forms a heap?`,
      options: ['{23, 17, 14, 6, 13, 10, 1, 12, 7, 5}', '{23, 17, 14, 6, 13, 10, 1, 5, 7, 12}', '{23, 17, 14, 7, 13, 10, 1, 5, 6, 12}', '{23, 17, 14, 7, 13, 10, 1, 12, 5, 7}'],
      answer: 2,
      think: ['1-based max-heap check. Index 4 ke children 8, 9; index 5 ka child 10.'],
      steps: ['A: A[4] = 6 &lt; A[8] = 12. Out.', 'B: A[4] = 6 &lt; A[9] = 7. Out.', 'D: A[4] = 7 &lt; A[8] = 12. Out.', 'C: 7 ≥ 5, 6; 13 ≥ 12. Answer = <b>C</b>'],
      trick: 'Ye 2023 wale sawal ka purana roop hai. Neeche ke levels se check shuru karo.'
    },
    {
      pyq: 'GATE IT 2006', type: 'mcq', level: 'Easy',
      q: `An array X of n distinct integers is interpreted as a complete binary tree. The index of the first element of the array is 0. If only the root node does not satisfy the heap property, the algorithm to convert the complete binary tree into a heap has the best asymptotic time complexity of`,
      options: ['O(n)', 'O(log n)', 'O(n log n)', 'O(n log log n)'],
      answer: 1,
      think: ['Sirf root galat = ek heapify call = height jitna kaam.'],
      steps: ['Heapify(0): root ko bade child se swap karte hue neeche. Max log n levels.', 'Answer = <b>B</b>'],
      trick: '2015 Set 2 mein same idea (Ω(log n)).'
    },
    {
      pyq: 'GATE IT 2004', type: 'mcq', level: 'Medium',
      q: `An array of integers of size n can be converted into a heap by adjusting the heaps rooted at each internal node of the complete binary tree starting at the node ⌊(n − 1)/2⌋, and doing this adjustment up to the root node (root node is at index 0) in the order ⌊(n − 1)/2⌋, ⌊(n − 3)/2⌋, ..., 0. The time required to construct a heap in this manner is`,
      options: ['O(log n)', 'O(n)', 'O(n log log n)', 'O(n log n)'],
      answer: 1,
      think: ['Ye bottom-up build-heap hai. Pehli nazar mein lagta hai n/2 heapify × log n = n log n.', 'Par neeche ke nodes (jo zyada hain) bahut kam neeche jaate hain. Sum karne pe O(n) aata hai.'],
      steps: ['Height h pe ⌈n/2<sup>h+1</sup>⌉ nodes, har ek O(h) kaam.', 'Total = Σ h · n/2<sup>h+1</sup> = n · Σ h/2<sup>h+1</sup> = n · 1 = O(n).', 'Answer = <b>B</b>'],
      trick: 'Build-heap = O(n) (ye yaad rakho, derivation nahi poochte). n inserts one-by-one = O(n log n).'
    },
    {
      pyq: 'GATE CSE 2020', type: 'mcq', level: 'Medium',
      q: `What is the worst case time complexity of inserting n<sup>2</sup> elements into an AVL-tree with n elements initially?`,
      options: ['Θ(n<sup>4</sup>)', 'Θ(n<sup>2</sup>)', 'Θ(n<sup>2</sup> log n)', 'Θ(n<sup>3</sup>)'],
      answer: 2,
      think: ['AVL balanced hai, toh har insert O(log size). Size max n + n<sup>2</sup>.'],
      steps: ['Ek insert = O(log(n<sup>2</sup> + n)) = O(2 log n) = O(log n).', 'n<sup>2</sup> inserts = n<sup>2</sup> × log n.', 'Answer = <b>C</b>'],
      trick: 'log(n<sup>2</sup>) = 2 log n = Θ(log n). Power log ke andar se bahar aa ke constant ban jaati hai.'
    },
    {
      pyq: 'GATE CSE 2009', type: 'mcq', level: 'Medium',
      q: `What is the maximum height of any AVL-tree with 7 nodes? Assume that the height of a tree with a single node is 0.`,
      options: ['2', '3', '4', '5'],
      answer: 1,
      think: ['Max height ke liye AVL ko jitna "patla" ho sake utna banao. Minimum nodes for height h: N(h) = N(h−1) + N(h−2) + 1.', 'N(0) = 1, N(1) = 2.'],
      steps: ['N(2) = 2 + 1 + 1 = 4.', 'N(3) = 4 + 2 + 1 = 7.', 'N(4) = 7 + 4 + 1 = 12 > 7.', 'Toh 7 nodes se height 3 tak ja sakte hain. Answer = <b>B</b>'],
      trick: 'AVL min nodes: 1, 2, 4, 7, 12, 20, 33, 54 ... (Fibonacci − 1 jaisa). Table ratt lo, sawal 15 second.'
    },
    {
      pyq: 'GATE CSE 1996', type: 'mcq', level: 'Medium',
      q: `In the balanced binary tree in the below figure, how many nodes will become unbalanced when a node is inserted as a child of the node "g"?${drawTree(['a', ['b', ['c', ['g']], ['d']], ['e', ['f']]])}`,
      options: ['1', '3', '7', '8'],
      answer: 1,
      think: ['Naya node g ke neeche aaya. Height sirf g ke <b>ancestors</b> ki badlegi: c, b, a.', 'Har ancestor pe balance factor (left height − right height) nikalo.'],
      steps: ['c: left height 2 (g aur naya), right 0. BF = 2. Unbalanced.', 'b: left (c) height 3, right (d) height 1. BF = 2. Unbalanced.', 'a: left (b) height 4, right (e) height 2. BF = 2. Unbalanced.', 'Teen nodes. Answer = <b>B</b>'],
      trick: 'Insert ke baad sirf <b>root tak ke raste</b> ke nodes ka balance badalta hai. Baaki ko dekhna hi mat.'
    },
    {
      pyq: 'GATE IT 2008', type: 'mcq', level: 'Easy',
      q: `Which of the following is TRUE?`,
      options: ['The cost of searching an AVL tree is Θ(log n) but that of a binary search tree is O(n)', 'The cost of searching an AVL tree is Θ(log n) but that of a complete binary tree is Θ(n log n)', 'The cost of searching a binary search tree is O(log n) but that of an AVL tree is Θ(n)', 'The cost of searching an AVL tree is Θ(n log n) but that of a binary search tree is O(n)'],
      answer: 0,
      think: ['AVL = hamesha balanced = height log n. Plain BST skewed (ek line) ho sakta hai = height n.'],
      steps: ['AVL search Θ(log n). BST worst O(n).', 'Answer = <b>A</b>'],
      trick: 'BST ki problem = skew. AVL ka kaam = skew rokna. Search cost = height.'
    }
  ]
});
