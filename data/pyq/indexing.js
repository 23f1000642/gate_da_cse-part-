(function () {
  const pre = s => `<pre>${s}</pre>`;
  addPYQ('indexing', {
    trend: `<p><b>Indexing aur B/B+ tree ke 36 objective PYQs (1998–2026)</b>. GATE DA ne 2026 mein <b>do</b> sawal diye (order calculation + B+ tree insertion). DS&amp;AI 2024 ka index wala sawal SQL topic mein hai. Pattern: <b>formula se number nikaalo</b> ya <b>tree pe insert karke dekho</b>.</p>
<div class="tablewrap"><table class="t">
<tr><th>Pattern</th><th>Kitni baar</th><th>Example PYQs</th></tr>
<tr><td><b>Order / keys per node nikaalo</b></td><td>8</td><td><b>DA 2026</b>, CSE 2017, 2015, 2007, 2004, 2002, IT 2004, IT 2006</td></tr>
<tr><td><b>Tree pe insert/delete, kya badla</b></td><td>8</td><td><b>DA 2026</b>, CSE 2025 (×2), 2009, 2008, 2003, IT 2007 (×2)</td></tr>
<tr><td><b>Index blocks / disk access gino</b></td><td>5</td><td>CSE 2023, 2021, 2020, 2015, 2008</td></tr>
<tr><td><b>Theory</b>: clustered, dense/sparse, B vs B+, kyun</td><td>15</td><td>CSE 2026, 2024 (×2), 2019, 2016, 2015, 2013, 2011, 2010, 2008, 2005, 2000, 1999, 1998, IT 2005</td></tr>
</table></div>
<div class="remember">Topper ka tareeka (order wale sawal): pehle likho node mein <b>kya kya</b> hai (kitne pointers, kitni keys, data pointer hai ya nahi). Phir inequality, phir floor. 30 second ka kaam.</div>
<div class="remember">Insertion wale sawal: kaagaz pe tree banao, sirf woh raasta jahan key ja rahi hai. Overflow → split → parent overflow? → aur split.</div>`,
    qs: [
      {
        pyq: 'GATE DA 2026', type: 'nat', level: 'Easy',
        q: `In a relational database, a B+ Tree Index is to be constructed for a relation on a key field. In a B+ Tree, a Node Pointer points to a sub-tree and a Data Record Pointer points to a block of database records.<br>Let, Node size = 4096 bytes, Node Pointer size = 10 bytes, Search Key Field size = 11 bytes and Data Record Pointer size = 12 bytes.<br>The maximum number of Node Pointers that can be present in a non-leaf node of the B+ Tree is ____. (Answer in integer)`,
        answer: 195,
        think: ['B+ tree ka non-leaf node: sirf node pointers aur keys. Data record pointer <b>nahi</b> (woh sirf leaves mein). Toh 12 bytes wala number yahan jaal hai.'],
        steps: ['p node pointers + (p − 1) keys: 10p + 11(p − 1) ≤ 4096.', '21p ≤ 4107 → p ≤ 195.57.', 'p = <b>195</b>'],
        trick: 'B+ internal mein data pointer ka size use kiya toh 33p wala galat answer aayega. Sawal ne jaan-bujh ke diya hai.'
      },
      {
        pyq: 'GATE DA 2026', type: 'mcq', level: 'Medium',
        q: `Consider a B+ Tree where the maximum number of key values in each leaf node is 2 and the maximum number of pointers in each non-leaf node is 3. Let the content of the B+ Tree be as shown in the figure.
${pre('            [ 5 | 8 ]\n          /     |     \\\n   [1 | 5] → [7 | 8] → [9 | 12] → NULL')}
Which of the following options denotes the key value(s) stored in the root node after inserting a key value 3 in the given B+ Tree?`,
        options: ['5', '8', '3 and 5', '3, 5 and 8'],
        answer: 0,
        think: ['Leaf mein max 2 keys, root mein max 2 keys (3 pointers). 3 kahan jaayega, aur kya kya tootega?'],
        steps: [
          '3 &lt; 5 → pehli leaf [1, 5] → [1, 3, 5]: 3 keys → overflow → split.',
          'Split: [1, 3] aur [5] (ya [1] aur [3, 5]). Ek nayi separator key root mein jaati hai.',
          'Root ab [3, 5, 8] (ya [1, 5, 8]): 3 keys, max 2 → root bhi toota.',
          'Beech wali key <b>5</b> upar nayi root banti hai. Dono taraf baaki keys.',
          'Answer = <b>A</b> (root = 5)'
        ],
        trick: 'Root bhara hua tha aur pehli leaf bhi bhari thi. Dono tootenge, aur beech wala (5) hi upar jaayega chahe leaf kaise bhi toote.'
      },
      {
        pyq: 'GATE CSE 2026 Set 2', type: 'mcq', level: 'Medium',
        q: `An index in a DBMS is said to be dense if an index entry appears for every search-key value in the indexed file. Otherwise it is called a sparse index. Consider the following two statements.<br>S1: A hash index must be a dense index<br>S2: A B<sup>+</sup> tree index can be a sparse index<br>Which one of the following options is correct?`,
        options: ['Both S1 and S2 are true', 'Both S1 and S2 are false', 'S1 is true and S2 is false', 'S1 is false and S2 is true'],
        answer: 0,
        think: ['Sparse index tabhi chalta hai jab data sorted ho: "is block ka pehla 40, agla 60, toh 50 isi block mein".'],
        steps: ['S1: hash mein koi order nahi. Jo value index mein nahi, uska block andaza nahi laga sakte → dense hona padega ✔', 'S2: data file B+ tree key pe sorted (clustered) ho toh leaves mein sirf har block ki ek entry rakh sakte hain → sparse possible ✔', 'Answer = <b>A</b>'],
        trick: 'Order hai → sparse possible. Order nahi → sirf dense.'
      },
      {
        pyq: 'GATE CSE 2025 Set 1', type: 'msq', level: 'Medium',
        q: `Consider the following B<sup>+</sup> tree with 5 nodes, in which a node can store at most 3 key values. The value 23 is now inserted in the B<sup>+</sup> tree. Which of the following options(s) is/are CORRECT?
${pre('                 [ 6 | 12 | 19 ]\n        /         |          |         \\\n  [1 | 4 | 5]  [7 | 9 | 10]  [13 | 15 | 17]  [20 | 21 | 22]')}`,
        options: ['None of the nodes will split.', 'At least one node will split and redistribute.', 'The total number of nodes will remain same.', 'The height of the tree will increase.'],
        answer: [1, 3],
        think: ['Har node full (3 keys). 23 sabse aakhri leaf mein jaayega.'],
        steps: ['Leaf [20, 21, 22] + 23 → 4 keys → split → [20, 21] [22, 23], 22 parent mein.', 'Root [6, 12, 19] + 22 → 4 keys → split → nayi root.', 'Nodes badhe (A, C galat). Height +1 (D sahi). Split hua (B sahi).', 'Answer = <b>B, D</b>'],
        trick: 'Raaste ka har node full → root tak split → height badhegi.'
      },
      {
        pyq: 'GATE CSE 2025 Set 2', type: 'nat', level: 'Hard',
        q: `In a B<sup>+</sup>-tree where each node can hold at most four key values, a root to leaf path consists of the following nodes:<br>A = (49, 77, 83, −), B = (7, 19, 33, 44), C = (20*, 22*, 25*, 26*)<br>The *-marked keys signify that these are data entries in a leaf.<br>Assume that a pointer between keys k<sub>1</sub> and k<sub>2</sub> points to a subtree containing keys in [k<sub>1</sub>, k<sub>2</sub>), and that when a leaf is created, the smallest key in it is copied up into its parent.<br>A record with key value 23 is inserted into the B<sup>+</sup>-tree.<br>The smallest key value in the parent of the leaf that contains 25* is ____. (Answer in integer)`,
        answer: 33,
        think: ['C full hai, B full hai. Dono tootenge. 25* wali leaf ka naya parent kaun banega?'],
        steps: [
          'C + 23 = 20, 22, 23, 25, 26 → split. Nayi leaf ki smallest key upar copy: [20, 22] | [23, 25, 26] → 23 upar (ya [20, 22, 23] | [25, 26] → 25 upar).',
          'B + 23 = 7, 19, 23, 33, 44 → 5 keys → split, beech wali (23) A mein jaati hai: [7, 19] aur [33, 44].',
          '25* wali leaf keys ≥ 23 wali taraf hai → parent = [33, 44].',
          'Smallest key = <b>33</b> (dono split choices mein same)'
        ],
        trick: 'Internal split mein beech wali key upar <b>move</b> hoti hai (neeche nahi rehti). Toh right node 33 se shuru.'
      },
      {
        pyq: 'GATE CSE 2024 Set 2', type: 'msq', level: 'Easy',
        q: `Which of the following file organizations is/are I/O efficient for the scan operation in DBMS?`,
        options: ['Sorted', 'Heap', 'Unclustered tree index', 'Unclustered hash index'],
        answer: [0, 1],
        think: ['Scan = saare records padhna. Line se blocks padhe toh sasta. Har record pe alag block toh mehenga.'],
        steps: ['Sorted aur heap: blocks ek ke baad ek → har block ek baar ✔', 'Unclustered index se: har record shayad alag block mein → records jitne I/O ✘', 'Answer = <b>A, B</b>'],
        trick: 'Unclustered = bikhra hua. Scan ke liye bekaar.'
      },
      {
        pyq: 'GATE CSE 2024 Set 1', type: 'mcq', level: 'Easy',
        q: `In a B<sup>+</sup> tree, the requirement of at least half-full (50%) node occupancy is relaxed for which one of the following cases?`,
        options: ['Only the root node', 'All leaf nodes', 'All internal nodes', 'Only the leftmost leaf node'],
        answer: 0,
        think: ['Shuruat mein tree mein ek hi key ho sakti hai. Woh kahan rehti hai?'],
        steps: ['Root ko chhoot: min 1 key (leaf ho toh) ya min 2 children.', 'Answer = <b>A</b>'],
        trick: 'Root = raja, rules se bahar.'
      },
      {
        pyq: 'GATE CSE 2023', type: 'nat', level: 'Medium',
        q: `Consider a database of fixed-length records, stored as an ordered file. The database has 25,000 records, with each record being 100 bytes, of which the primary key occupies 15 bytes. The data file is block-aligned in that each data record is fully contained within a block. The database is indexed by a primary index file, which is also stored as a block-aligned ordered file. (Index entry = block anchor primary key + block pointer, one entry per data block.)<br>Suppose the block size of the file system is 1024 bytes, and a pointer to a block occupies 5 bytes. The system uses binary search on the index file to search for a record with a given key. You may assume that a binary search on an index file of b blocks takes ⌈log<sub>2</sub> b⌉ block accesses in the worst case.<br>Given a key, the number of block accesses required to identify the block in the data file that may contain a record with the key, in the worst case, is ____.`,
        answer: 6,
        think: ['Primary index = sparse = har data block ki ek entry. Pehle data blocks gino, phir index blocks, phir log.'],
        steps: [
          'Records per block = ⌊1024/100⌋ = 10 → data blocks = 25000/10 = 2500.',
          'Index entries = 2500, entry size = 15 + 5 = 20 → ⌊1024/20⌋ = 51 per block.',
          'Index blocks = ⌈2500/51⌉ = 50.',
          '⌈log₂ 50⌉ = <b>6</b> (sirf block "identify" karna hai, padhna nahi, toh +1 nahi)'
        ],
        trick: 'Sawal ke aakhri shabd padho: "identify the block" → data block access nahi gina.'
      },
      {
        pyq: 'GATE CSE 2021 Set 2', type: 'nat', level: 'Medium',
        q: `A data file consisting of 1,50,000 student-records is stored on a hard disk with block size of 4096 bytes. The data file is sorted on the primary key RollNo. The size of a record pointer for this disk is 7 bytes. Each student-record has a candidate key attribute called ANum of size 12 bytes. Suppose an index file with records consisting of two fields, ANum value and the record pointer the corresponding student record, is built and stored on the same disk. Assume that the records of data file and index file are not split across disk blocks. The number of blocks in the index file is ____`,
        answer: 698,
        think: ['File RollNo pe sorted hai, index ANum pe → secondary index → dense → har record ki entry.'],
        steps: ['Entry = 12 + 7 = 19 bytes → ⌊4096/19⌋ = 215 per block.', 'Blocks = ⌈150000/215⌉ = ⌈697.67⌉ = <b>698</b>'],
        trick: 'Sort kis pe hai aur index kis pe? Alag → dense.'
      },
      {
        pyq: 'GATE CSE 2020', type: 'nat', level: 'Medium',
        q: `Consider a database implemented using B<sup>+</sup> tree for file indexing and installed on a disk drive with block size of 4 KB. The size of search key is 12 bytes and the size of tree/disk pointer is 8 bytes. Assume that the database has one million records. Also assume that no node of the B<sup>+</sup> tree and no records are present initially in main memory. Consider that each record fits into one disk block. The minimum number of disk accesses required to retrieve any record in the database is ____`,
        answer: 4,
        think: ['Order nikaalo, phir dekho kitne levels mein 10 lakh pointers fit honge, phir +1 record ke liye.'],
        steps: ['8p + 12(p − 1) ≤ 4096 → 20p ≤ 4108 → p = 205.', '205² = 42,025 &lt; 10⁶ &lt; 205³ ≈ 8.6 × 10⁶ → 3 levels.', '3 (tree) + 1 (record block) = <b>4</b>'],
        trick: 'Fanout 100 se zyada ho toh 10 lakh records ke liye 3 levels hi kaafi.'
      },
      {
        pyq: 'GATE CSE 2017 Set 2', type: 'nat', level: 'Easy',
        q: `In a B<sup>+</sup> Tree, if the search-key value is 8 bytes long, the block size is 512 bytes and the pointer size is 2 B, then the maximum order of the B<sup>+</sup> Tree is ____`,
        answer: 52,
        think: ['Order = max pointers in internal node.'],
        steps: ['2p + 8(p − 1) ≤ 512 → 10p ≤ 520 → p = <b>52</b>'],
        trick: 'Exact divide hua (520/10). Phir bhi floor hi lo.'
      },
      {
        pyq: 'GATE CSE 2016 Set 2', type: 'mcq', level: 'Easy',
        q: `B+ Trees are considered BALANCED because.`,
        options: ['The lengths of the paths from the root to all leaf nodes are all equal.', 'The lengths of the paths from the root to all leaf nodes differ from each other by at most 1.', 'The number of children of any two non-leaf sibling nodes differ by at most 1.', 'The number of records in any two leaf nodes differ by at most 1.'],
        answer: 0,
        think: ['B+ tree upar (root) se badhta hai, toh saari leaves hamesha ek hi level pe.'],
        steps: ['Answer = <b>A</b> (B option AVL tree ki definition jaisa hai)'],
        trick: 'AVL: "at most 1 farak". B+: "bilkul barabar".'
      },
      {
        pyq: 'GATE CSE 2015 Set 3', type: 'nat', level: 'Easy',
        q: `Consider a B<sup>+</sup> tree in which the search key is 12 bytes long, block size is 1024 bytes, record pointer is 10 bytes long and the block pointer is 8 bytes long. The maximum number of keys that can be accommodated in each non-leaf node of the tree is ____.`,
        answer: 50,
        think: ['Non-leaf = block pointers + keys. Record pointer (10) ka kaam nahi. Aur "keys" poocha hai, pointers nahi.'],
        steps: ['8p + 12(p − 1) ≤ 1024 → 20p ≤ 1036 → p = 51.', 'Keys = p − 1 = <b>50</b>'],
        trick: 'Do jaal ek saath: record pointer ignore karo, aur keys = order − 1.'
      },
      {
        pyq: 'GATE CSE 2015 Set 2', type: 'nat', level: 'Medium',
        q: `With reference to the B<sup>+</sup> tree index of order 1 shown below, the minimum number of nodes (including the Root node) that must be fetched in order to satisfy the following query. "Get all records with a search key greater than or equal to 7 and less than 15" is ____.
${pre('                    [9]\n               /          \\\n            [5]           [13 | 17]\n           /   \\         /    |     \\\n      [1|3] ↔ [5|7] ↔ [9|11] ↔ [13|15] ↔ [17]')}`,
        answer: 5,
        think: ['Range query: root se 7 wali leaf tak utro, phir leaf links pe chalo jab tak 15 na mile.'],
        steps: ['Root [9] → 7 &lt; 9 → [5] → 7 ≥ 5 → leaf [5|7]. (3 nodes)', 'Link se [9|11] (4), phir [13|15] (5). 15 mila, "less than 15" toh ruk jao.', 'Total = <b>5</b>'],
        trick: 'Range query mein upar ek baar hi jaate ho, baaki leaf list.'
      },
      {
        pyq: 'GATE CSE 2015 Set 1', type: 'mcq', level: 'Easy',
        q: `A file is organized so that the ordering of the data records is the same as or close to the ordering of data entries in some index. Then that index is called`,
        options: ['Dense', 'Sparse', 'Clustered', 'Unclustered'],
        answer: 2,
        think: ['Definition wala sawal.'],
        steps: ['Data ka order = index ka order → <b>Clustered</b> → C'],
        trick: 'Cluster = jhund, ek saath.'
      },
      {
        pyq: 'GATE CSE 2013', type: 'mcq', level: 'Easy',
        q: `An index is clustered, if`,
        options: ['it is on a set of fields that form a candidate key', 'it is on a set of fields that include the primary key', 'the data records of the file are organized in the same order as the data entries of the index', 'the data records of the file are organized not in the same order as the data entries of the index'],
        answer: 2,
        think: ['Clustered ka key ya primary key se lena dena nahi. Sirf order.'],
        steps: ['Answer = <b>C</b>'],
        trick: 'Clustered = same order.'
      },
      {
        pyq: 'GATE CSE 2011', type: 'mcq', level: 'Easy',
        q: `Consider a relational table r with sufficient number of records, having attributes A<sub>1</sub>, A<sub>2</sub>, …, A<sub>n</sub> and let 1 ≤ p ≤ n. Two queries Q1 and Q2 are given below.<br>Q1: π<sub>A1,…,Ap</sub>(σ<sub>Ap = c</sub>(r)) where c is a constant<br>Q2: π<sub>A1,…,Ap</sub>(σ<sub>c1 ≤ Ap ≤ c2</sub>(r)) where c1 and c2 are constants.<br>The database can be configured to do ordered indexing on A<sub>p</sub> or hashing on A<sub>p</sub>. Which of the following statements is TRUE?`,
        options: ['Ordered indexing will always outperform hashing for both queries', 'Hashing will always outperform ordered indexing for both queries', 'Hashing will outperform ordered indexing on Q1, but not on Q2', 'Hashing will outperform ordered indexing on Q2, but not on Q1'],
        answer: 2,
        think: ['Q1 = barabari. Q2 = range.'],
        steps: ['Barabari → hash O(1) jaisa, best.', 'Range → hash kaam nahi aata, ordered index chahiye.', 'Answer = <b>C</b>'],
        trick: '= → hash, range → B+ tree.'
      },
      {
        pyq: 'GATE CSE 2010', type: 'mcq', level: 'Easy',
        q: `Consider a B<sup>+</sup>-tree in which the maximum number of keys in a node is 5. What is the minimum number of keys in any non-root node?`,
        options: ['1', '2', '3', '4'],
        answer: 1,
        think: ['Max keys 5 → order 6. Min children ⌈6/2⌉.'],
        steps: ['Min children = 3 → min keys = 3 − 1 = <b>2</b> → B'],
        trick: 'Max keys m → min keys ⌈(m+1)/2⌉ − 1.'
      },
      {
        pyq: 'GATE CSE 2009', type: 'mcq', level: 'Medium',
        q: `The following key values are inserted into a B<sup>+</sup>-tree in which order of the internal nodes is 3, and that of the leaf nodes is 2, in the sequence given below. The order of internal nodes is the maximum number of tree pointers in each node, and the order of leaf nodes is the maximum number of data items that can be stored in it. The B<sup>+</sup>-tree is initially empty<br>10, 3, 6, 8, 4, 2, 1<br>The maximum number of times leaf nodes would get split up as a result of these insertions is`,
        options: ['2', '3', '4', '5'],
        answer: 2,
        think: ['Leaf mein max 2. Teesra aaya → split. "Maximum" poocha hai, toh jahan choice ho wahan aisa split chuno jo aage aur split karaye.'],
        steps: [
          '10, 3 → [3, 10]. 6 → [3, 6, 10] → split #1 → [3] [6, 10].',
          '8 → [6, 8, 10] → split #2 → [6] [8, 10].',
          '4 → [3, 4]. 2 → [2, 3, 4] → split #3 → [2, 3] [4] (aisa chuno taaki 1 ke liye jagah na rahe).',
          '1 → [1, 2, 3] → split #4.',
          'Total = <b>4</b> → C'
        ],
        trick: 'Max wale sawal mein split ke baad nayi key jis taraf aane wali hai, us taraf ko bhara hua chhodo.'
      },
      {
        pyq: 'GATE CSE 2008', type: 'mcq', level: 'Medium',
        q: `A B-tree of order 4 is built from scratch by 10 successive insertions. What is the maximum number of node splitting operations that may take place?`,
        options: ['3', '4', '5', '6'],
        answer: 2,
        think: ['Order 4 → max 3 keys. 4th key aate hi split. Badhte order mein daalo aur split mein left ko chhota rakho.'],
        steps: [
          '1, 2, 3 → [1, 2, 3]. 4 → split #1: root [2], [1] [3, 4].',
          '5 → [3, 4, 5]. 6 → split #2: root [2, 4], leaf [5, 6].',
          '7 → [5, 6, 7]. 8 → split #3: root [2, 4, 6], leaf [7, 8].',
          '9 → [7, 8, 9]. 10 → leaf split #4, 8 root mein → root [2, 4, 6, 8] overflow → split #5.',
          'Total = <b>5</b> → C'
        ],
        trick: 'Badhte order mein insert = har baar sabse right wala node bharta hai. Splits jaldi jaldi.'
      },
      {
        pyq: 'GATE CSE 2008', type: 'mcq', level: 'Medium',
        q: `Consider a file of 16384 records. Each record is 32 bytes long and its key field is of size 6 bytes. The file is ordered on a non-key field, and the file organization is unspanned. The file is stored in a file system with block size 1024 bytes, and the size of a block pointer is 10 bytes. If the secondary index is built on the key field of the file, and a multi-level index scheme is used to store the secondary index, the number of first-level and second-level blocks in the multi-level index are respectively`,
        options: ['8 and 0', '128 and 6', '256 and 4', '512 and 5'],
        answer: 2,
        think: ['Secondary index → dense → pehle level mein har record ki entry.'],
        steps: ['Entry = 6 + 10 = 16 → 1024/16 = 64 per block.', 'Level 1: 16384/64 = 256 blocks.', 'Level 2: 256 entries (har level-1 block ki ek) / 64 = 4 blocks.', 'Answer = <b>C</b>'],
        trick: 'Level 2 se aage har level sparse: entries = pichhle level ke blocks.'
      },
      {
        pyq: 'GATE CSE 2008', type: 'mcq', level: 'Easy',
        q: `A clustering index is defined on the fields which are of type`,
        options: ['non-key and ordering', 'non-key and non-ordering', 'key and ordering', 'key and non-ordering'],
        answer: 0,
        think: ['Key + ordering wala = primary index. Non-key + ordering = clustering.'],
        steps: ['Answer = <b>A</b>'],
        trick: 'Primary (key, sorted), Clustering (non-key, sorted), Secondary (sorted nahi).'
      },
      {
        pyq: 'GATE CSE 2007', type: 'mcq', level: 'Easy',
        q: `The order of a leaf node in a B<sup>+</sup>-tree is the maximum number of (value, data record pointer) pairs it can hold. Given that the block size is 1K bytes, data record pointer is 7 bytes long, the value field is 9 bytes long and a block pointer is 6 bytes long, what is the order of the leaf node?`,
        options: ['63', '64', '67', '68'],
        answer: 0,
        think: ['Leaf = n (value + data pointer) + 1 next-leaf block pointer.'],
        steps: ['16n + 6 ≤ 1024 → n ≤ 63.6 → <b>63</b> → A'],
        trick: 'Leaf ka "next" pointer bhoolna mat. Bhoole toh 64 aa jaata hai (jaal).'
      },
      {
        pyq: 'GATE CSE 2005', type: 'mcq', level: 'Easy',
        q: `Which of the following is a key factor for preferring B<sup>+</sup>-trees to binary search trees for indexing database relations?`,
        options: ['Database relations have a large number of records', 'Database relations are sorted on the primary key', 'B<sup>+</sup>-trees require less memory than binary search trees', 'Data transfer from disks is in blocks'],
        answer: 3,
        think: ['Disk ek baar mein pura block deta hai. Usme ek key rakhna barbaadi.'],
        steps: ['Ek node = ek block, usme saikdon keys → chapta tree → kam disk reads.', 'Answer = <b>D</b>'],
        trick: 'B+ tree ka janm hi "block" ki wajah se hua.'
      },
      {
        pyq: 'GATE CSE 2004', type: 'mcq', level: 'Easy',
        q: `The order of an internal node in a B<sup>+</sup> tree index is the maximum number of children it can have. Suppose that a child pointer takes 6 bytes, the search field value takes 14 bytes, and the block size is 512 bytes. What is the order of the internal node?`,
        options: ['24', '25', '26', '27'],
        answer: 2,
        think: ['p pointers, p − 1 keys.'],
        steps: ['6p + 14(p − 1) ≤ 512 → 20p ≤ 526 → p = <b>26</b> → C'],
        trick: 'Formula: p = ⌊(B + K) / (P + K)⌋ = ⌊526/20⌋.'
      },
      {
        pyq: 'GATE CSE 2003', type: 'mcq', level: 'Medium',
        q: `Consider the following 2-3-4 tree (i.e., B-tree with a minimum degree of two) in which each data item is a letter. The usual alphabetical ordering of letters is used in constructing the tree.
${pre('              [ L | P | U ]\n        /       |       |       \\\n   [B H I]     [N]     [Q T]   [V X Z]')}
What is the result of inserting G in the above tree?<br>A: root [P]; children [G L] and [U]; leaves [B], [H I], [N], [Q T], [V X Z]<br>B: root [P]; children [H L] and [U]; leaves [B G], [I], [N], [Q T], [V X Z]<br>C: root [I P U]; leaves [B G H], [L N], [Q T], [V X Z]<br>D: None of the above`,
        options: ['Option A tree', 'Option B tree', 'Option C tree', 'None of the above'],
        answer: 1,
        think: ['2-3-4 tree mein neeche jaate hue jo bhi <b>full</b> node mile, usko pehle hi tod do (top-down split).'],
        steps: [
          'Root [L P U] full → todo: P upar nayi root, [L] aur [U] bache.',
          'G &lt; P → [L] ki taraf. G &lt; L → leaf [B H I], ye bhi full → todo: H upar → [H L], leaves [B] aur [I].',
          'G: H se chhota → [B] mein → [B G].',
          'Answer = <b>B</b>'
        ],
        trick: 'Full node ka beech wala (3 mein se doosra) upar jaata hai: LPU → P, BHI → H.'
      },
      {
        pyq: 'GATE CSE 2002', type: 'mcq', level: 'Easy',
        q: `A B<sup>+</sup>-tree index is to be built on the Name attribute of the relation STUDENT. Assume that all the student names are of length 8 bytes, disk blocks are of size 512 bytes, and index pointers are of size 4 bytes. Given the scenario, what would be the best choice of the degree (i.e. number of pointers per node) of the B<sup>+</sup>-tree?`,
        options: ['16', '42', '43', '44'],
        answer: 2,
        think: ['Degree = max pointers jo block mein fit hon.'],
        steps: ['4p + 8(p − 1) ≤ 512 → 12p ≤ 520 → p = <b>43</b> → C'],
        trick: '44 se 528 bytes ho jaate, block se bada.'
      },
      {
        pyq: 'GATE CSE 2000', type: 'mcq', level: 'Easy',
        q: `B<sup>+</sup>-trees are preferred to binary trees in databases because`,
        options: ['Disk capacities are greater than memory capacities', 'Disk access is much slower than memory access', 'Disk data transfer rates are much less than memory data transfer rates', 'Disks are more reliable than memory'],
        answer: 1,
        think: ['Asli dard kya hai? Har disk access (seek) bahut slow. Kam levels = kam access.'],
        steps: ['Answer = <b>B</b>'],
        trick: 'B+ tree = disk access ginti kam karne ki machine.'
      },
      {
        pyq: 'GATE CSE 1999', type: 'mcq', level: 'Easy',
        q: `Which of the following is correct?`,
        options: ['B-trees are for storing data on disk and B<sup>+</sup> trees are for main memory.', 'Range queries are faster on B<sup>+</sup> trees.', 'B-trees are for primary indexes and B<sup>+</sup> trees are for secondary indexes.', 'The height of a B<sup>+</sup> tree is independent of the number of records.'],
        answer: 1,
        think: ['B+ tree ki khaasiyat: leaves linked list mein.'],
        steps: ['Range: pehli leaf dhoondho, phir list pe chalo → fast.', 'Answer = <b>B</b>'],
        trick: 'D galat: height = log N, records pe depend karti hai.'
      },
      {
        pyq: 'GATE CSE 2019', type: 'mcq', level: 'Easy',
        q: `Which one of the following statements is NOT correct about the B<sup>+</sup> tree data structure used for creating an index of a relational database table?`,
        options: ['B<sup>+</sup> Tree is a height-balanced tree', 'Non-leaf nodes have pointers to data records', 'Key values in each node are kept in sorted order', 'Each leaf node has a pointer to the next leaf node'],
        answer: 1,
        think: ['B+ internal nodes sirf raasta dikhate hain.'],
        steps: ['Data pointers sirf leaves mein. B galat → <b>B</b>'],
        trick: 'Internal mein data pointer = B tree, B+ nahi.'
      },
      {
        pyq: 'GATE CSE 1998', type: 'mcq', level: 'Medium',
        q: `There are five records in a database.
<div class="tablewrap"><table class="t"><tr><th>Name</th><th>Age</th><th>Occupation</th><th>Category</th></tr><tr><td>Rama</td><td>27</td><td>CON</td><td>A</td></tr><tr><td>Abdul</td><td>22</td><td>ENG</td><td>A</td></tr><tr><td>Jennifer</td><td>28</td><td>DOC</td><td>B</td></tr><tr><td>Maya</td><td>32</td><td>SER</td><td>D</td></tr><tr><td>Dev</td><td>24</td><td>MUS</td><td>C</td></tr></table></div>
There is an index file associated with this and it contains the values 1, 3, 2, 5 and 4. Which one of the fields is the index built from?`,
        options: ['Age', 'Name', 'Occupation', 'Category'],
        answer: 2,
        think: ['Index = records ko us field ke sorted order mein, record number ke roop mein. Har field se sort karke dekho kaunsa 1, 3, 2, 5, 4 deta hai.'],
        steps: ['Records 1–5: Rama, Abdul, Jennifer, Maya, Dev.', 'Occupation sorted: CON (1), DOC (3), ENG (2), MUS (5), SER (4) → 1, 3, 2, 5, 4 ✔', 'Age: 22 (2), 24 (5)… → 2 se shuru, galat.', 'Answer = <b>C</b>'],
        trick: 'Pehla number 1 hai → jis field mein Rama sabse chhota/pehla ho. Sirf Occupation (CON) mein.'
      },
      {
        pyq: 'GATE IT 2007', type: 'mcq', level: 'Medium',
        q: `Consider the B<sup>+</sup> tree in the adjoining figure, where each node has at most two keys and three links.
${pre('                 [K40]\n              /         \\\n          [K30]         [K50]\n         /     \\       /     \\\n   [K10|K20]  [K30]  [K40]   [K50]')}
Keys K15 and then K25 are inserted into this tree in that order. Exactly how many of the following nodes (disregarding the links) will be present in the tree after the two insertions?<br>[K30 | K50], &nbsp; [K25 | K30], &nbsp; [K20 | K25], &nbsp; [K15 | K20]`,
        options: ['1', '2', '3', '4'],
        answer: 0,
        think: ['Ek-ek karke insert karo. Leaf mein max 2 keys.'],
        steps: [
          'K15 → leaf [K10, K20] → [K10, K15, K20] overflow → [K10, K15] aur [K20]. K20 parent mein → [K20, K30].',
          'K25 → K20 ≤ K25 &lt; K30 → leaf [K20] → [K20, K25]. Koi split nahi.',
          'Final: root [K40]; [K20 | K30] → [K10 | K15], [K20 | K25], [K30]; [K50] → [K40], [K50].',
          'Diye gaye nodes mein sirf [K20 | K25] hai → <b>1</b> → A'
        ],
        trick: 'Har insert ke baad poora tree dobara likho. Andaaze se nodes match mat karo.'
      },
      {
        pyq: 'GATE IT 2007', type: 'mcq', level: 'Hard',
        q: `Consider the B<sup>+</sup> tree in the adjoining figure, where each node has at most two keys and three links.
${pre('                 [K40]\n              /         \\\n          [K30]         [K50]\n         /     \\       /     \\\n   [K10|K20]  [K30]  [K40]   [K50]')}
Keys K15 and then K25 are inserted into this tree in that order. Now the key K50 is deleted from the B<sup>+</sup> tree resulting after the two insertions made earlier. Consider the following statements about the B<sup>+</sup> tree resulting after this deletion.<br>i. The height of the tree remains the same.<br>ii. The node [K20] (disregarding the links) is present in the tree.<br>iii. The root node remains unchanged (disregarding the links).<br>Which one of the following options is true?`,
        options: ['Statements (i) and (ii) are true', 'Statements (ii) and (iii) are true', 'Statements (iii) and (i) are true', 'All the statements are false'],
        answer: 0,
        think: ['Pichhle sawal ka tree lo. K50 hatao, phir underflow theek karo: pehle sibling se udhaar, nahi mila toh merge.'],
        steps: [
          'Tree: root [K40]; left [K20 | K30] (3 bachche), right [K50] → [K40], [K50].',
          'K50 hatao → leaf khaali → [K40] ke saath merge → right internal node ka sirf ek bachcha → underflow.',
          'Left internal [K20 | K30] ke paas 3 bachche hain → ek udhaar do: leaf [K30] right mein jaata hai, K40 root se neeche, K30 root mein upar.',
          'Naya: root [K30]; left [K20] → [K10 | K15], [K20 | K25]; right [K40] → [K30], [K40].',
          'Height same (i ✔), [K20] node hai (ii ✔), root badla (iii ✘) → <b>A</b>'
        ],
        trick: 'Pehle udhaar (redistribute), merge sirf tab jab sibling ke paas faltu na ho. Udhaar mein root ki key ghoomti hai.'
      },
      {
        pyq: 'GATE IT 2006', type: 'mcq', level: 'Easy',
        q: `In a database file structure, the search key field is 9 bytes long, the block size is 512 bytes, a record pointer is 7 bytes and a block pointer is 6 bytes. The largest possible order of a non-leaf node in a B<sup>+</sup> tree implementing this file structure is`,
        options: ['23', '24', '34', '44'],
        answer: 2,
        think: ['Non-leaf: block pointers + keys. Record pointer nahi.'],
        steps: ['6p + 9(p − 1) ≤ 512 → 15p ≤ 521 → p = <b>34</b> → C'],
        trick: 'Record pointer jod diya toh 23 (jaal option A).'
      },
      {
        pyq: 'GATE IT 2005', type: 'mcq', level: 'Medium',
        q: `A B-Tree used as an index for a large database table has four levels including the root node. If a new key is inserted in this index, then the maximum number of nodes that could be newly created in the process are`,
        options: ['5', '4', '3', '2'],
        answer: 0,
        think: ['Worst case: raaste ka har node full. Har level pe ek split (ek naya node), aur root tootne pe ek nayi root.'],
        steps: ['4 levels → 4 splits → 4 naye nodes.', 'Root toota → nayi root +1.', 'Total = <b>5</b> → A'],
        trick: 'h levels → max h + 1 naye nodes.'
      },
      {
        pyq: 'GATE IT 2004', type: 'mcq', level: 'Easy',
        q: `Consider a table T in a relational database with a key field K. A B-tree of order p is used as an access structure on K, where p denotes the maximum number of tree pointers in a B-tree index node. Assume that K is 10 bytes long; disk block size is 512 bytes; each data pointer P<sub>D</sub> is 8 bytes long and each block pointer P<sub>B</sub> is 5 bytes long. In order for each B-tree node to fit in a single disk block, the maximum value of p is`,
        options: ['20', '22', '23', '32'],
        answer: 2,
        think: ['B tree (B+ nahi): har node mein key ke saath data pointer bhi.'],
        steps: ['5p + (p − 1)(10 + 8) ≤ 512 → 23p ≤ 530 → p = <b>23</b> → C'],
        trick: 'Sawal mein "B-tree" likha hai ya "B+ tree", ye pehle dekho. Formula wahi se badalta hai.'
      }
    ]
  });
})();
