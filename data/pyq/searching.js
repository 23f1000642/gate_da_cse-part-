addPYQ('searching', {
  trend: `<p><b>Searching aur arrays ke 21 objective PYQs</b>. Binary search GATE DA mein <b>teen saal lagataar</b> aaya hai (2024, 2025, 2026)!</p>
<div class="tablewrap"><table class="t">
<tr><th>Pattern</th><th>Kitni baar</th><th>Example PYQs</th></tr>
<tr><td><b>Binary search: comparisons gino / recurrence / kab chalta hai</b></td><td>6</td><td><b>DA 2026, DA 2025, DS&amp;AI 2024</b>, CSE 2021, 2017, 2025</td></tr>
<tr><td><b>Galat binary search code: kab fail / kya fix</b></td><td>3</td><td>CSE 2008 (×2), 2014</td></tr>
<tr><td><b>Linear search average / random search expected</b></td><td>2</td><td>CSE 1996, 2002</td></tr>
<tr><td><b>Min + max ek saath</b> (3n/2 − 2 comparisons)</td><td>2</td><td>CSE 2014, 2021</td></tr>
<tr><td>Array address formula, lower-triangular index, Young tableau, find-replace bug</td><td>8</td><td>CSE 1994, 1998, 2000, 2005, 2013 (×2), 2015</td></tr>
</table></div>
<div class="remember">Binary search ke 3 number: worst comparisons (sorted array, n elements) = <b>⌊log₂ n⌋ + 1</b>. Recurrence <b>T(n) = T(n/2) + 1</b>. Sirf <b>sorted + random access (array)</b> pe chalta hai, linked list pe nahi.</div>
<div class="remember">Min aur max dono ek saath: jode banao, har jode mein 1 comparison, phir bada wala max se aur chhota wala min se. Total ≈ <b>⌈3n/2⌉ − 2</b>.</div>`,
  qs: [
    {
      pyq: 'GATE DA 2026', type: 'nat', level: 'Medium',
      q: `Let A be a sorted array containing 1000 distinct integers. You perform a recursive binary search on A to find an element y. Suppose each comparison checks whether the middle element computed during the current recursive step is equal to, less than, or greater than y.<br><br>The maximum number of comparisons that may have to be performed if y is not an element of A is ______ (Answer in integer)`,
      answer: 10,
      think: ['Yahan ek "comparison" = ek 3-way check (=, &lt;, >) per step. Toh comparisons = recursive steps.', 'Har step mein array aadha. Kitni baar aadha karein ki 0 bache?'],
      steps: ['1000 → 499/500 → 249/250 → 124/125 → 62 → 31 → 15 → 7 → 3 → 1 → 0.', 'Har step ek comparison. 1000 ke liye max steps = ⌊log₂ 1000⌋ + 1 = 9 + 1 = 10.', 'Answer = <b>10</b>'],
      trick: '2<sup>9</sup> = 512 ≤ 1000 &lt; 1024 = 2<sup>10</sup>. Toh 10 steps. Unsuccessful search hamesha poori depth tak jaata hai.'
    },
    {
      pyq: 'GATE DA 2025', type: 'msq', level: 'Easy',
      q: `For which of the following inputs does binary search take time O(log n) in the worst case?`,
      options: ['An array of n integers in any order', 'A linked list of n integers in any order', 'An array of n integers in increasing order', 'A linked list of n integers in increasing order'],
      answer: [2],
      think: ['Binary search ki do shartein: (1) data <b>sorted</b>, (2) middle pe <b>seedha jump</b> (random access).'],
      steps: ['A: sorted nahi. Galat answer bhi de sakta hai. ✗', 'B, D: linked list mein middle tak jaana O(n). ✗', 'C: sorted array. O(log n). ✓', 'Answer = <b>C</b>'],
      trick: 'Binary search = <b>sorted + array</b>. Dono mein se ek bhi gaya toh log n gaya.'
    },
    {
      pyq: 'GATE DS&AI 2024', type: 'mcq', level: 'Easy',
      q: `Let F(n) denote the maximum number of comparisons made while searching for an entry in a sorted array of size n using binary search.<br>Which ONE of the following options is TRUE?`,
      options: ['F(n) = F(⌊n/2⌋) + 1', 'F(n) = F(⌊n/2⌋) + F(⌈n/2⌉)', 'F(n) = F(⌊n/2⌋)', 'F(n) = F(n − 1) + 1'],
      answer: 0,
      think: ['Binary search: ek comparison (middle se), phir <b>sirf ek</b> aadhe mein jaao.'],
      steps: ['Ek comparison: +1.', 'Bacha hua aadha: worst case bada wala, size ⌊n/2⌋ (middle hata ke).', 'F(n) = F(⌊n/2⌋) + 1. Answer = <b>A</b>'],
      trick: 'B merge sort jaisa hai (dono halves). D linear search. Binary search = "ek half + 1".'
    },
    {
      pyq: 'GATE CSE 2025', type: 'mcq', level: 'Medium',
      q: `An array A of length n with distinct elements is said to be bitonic if there is an index 1 ≤ i ≤ n such that A[1..i] is sorted in the non-decreasing order and A[i + 1..n] is sorted in the non-increasing order.<br><br>Which ONE of the following represents the best possible asymptotic bound for the worst-case number of comparisons by an algorithm that searches for an element in a bitonic array A?`,
      options: ['Θ(n)', 'Θ(1)', 'Θ(log<sup>2</sup> n)', 'Θ(log n)'],
      answer: 3,
      think: ['Bitonic = pehle chadhai, phir utraai. Peak (max) dhoondh lo, phir dono taraf sorted hai.', 'Peak binary search se mil jaata hai: A[mid] &lt; A[mid+1] toh peak right mein, warna left mein.'],
      steps: ['Peak dhoondho: O(log n).', 'Left part (increasing) mein binary search: O(log n).', 'Right part (decreasing) mein binary search: O(log n).', 'Total 3 log n = Θ(log n). Answer = <b>D</b>'],
      trick: 'Constant baar binary search = abhi bhi Θ(log n). log<sup>2</sup> n tab hota jab binary search ke andar binary search hota.'
    },
    {
      pyq: 'GATE CSE 2021', type: 'mcq', level: 'Easy',
      q: `What is the worst-case number of arithmetic operations performed by recursive binary search on a sorted array of size n?`,
      options: ['Θ(√n)', 'Θ(log<sub>2</sub>(n))', 'Θ(n<sup>2</sup>)', 'Θ(n)'],
      answer: 1,
      think: ['Har recursive step mein constant arithmetic (mid = (low + high)/2, mid ± 1). Steps = log n.'],
      steps: ['log₂ n steps × O(1) = Θ(log n). Answer = <b>B</b>'],
      trick: 'Recursive ho ya iterative, binary search = Θ(log n) time. (Recursive mein space bhi log n.)'
    },
    {
      pyq: 'GATE CSE 2017', type: 'nat', level: 'Medium',
      q: `Let A be an array of 31 numbers consisting of a sequence of 0's followed by a sequence of 1's. The problem is to find the smallest index i such that A[i] is 1 by probing the minimum number of locations in A. The worst case number of probes performed by an optimal algorithm is ______`,
      answer: 5,
      think: ['Ye sorted array hai (0 0 ... 1 1). Pehla 1 dhoondhna = binary search for boundary.', 'Possible answers: index 1 se 31, ya "koi 1 nahi" = 32 outcomes.'],
      steps: ['Har probe outcomes ko aadha karta hai (0 mila toh right, 1 mila toh left).', '32 outcomes ke liye log₂ 32 = 5 probes.', 'Answer = <b>5</b>'],
      trick: 'Boundary search = binary search. Outcomes gino (n + 1), log₂ lo.'
    },
    {
      pyq: 'GATE CSE 2014', type: 'nat', level: 'Medium',
      q: `The minimum number of comparisons required to find the minimum and the maximum of 100 numbers is ______`,
      answer: 148,
      think: ['Alag alag dhoondho toh 99 + 99 = 198. Par jode (pairs) banake behtar ho sakta hai.', 'Har jode mein: aapas mein 1 comparison, bada max-candidate, chhota min-candidate.'],
      steps: ['50 jode: 50 comparisons.', '50 bade mein max: 49 comparisons.', '50 chhote mein min: 49 comparisons.', 'Total = 50 + 49 + 49 = 148. Answer = <b>148</b>'],
      trick: 'n even: 3n/2 − 2. n = 100 → 150 − 2 = 148.'
    },
    {
      pyq: 'GATE CSE 2021', type: 'mcq', level: 'Medium',
      q: `Let P be an array containing n integers. Let t be the lowest upper bound on the number of comparisons of the array elements, required to find the minimum and maximum values in an arbitrary array of n elements. Which one of the following choices is correct?`,
      options: ['t > 2n − 2', 't > 3⌈n/2⌉ and t ≤ 2n − 2', 't > n and t ≤ 3⌈n/2⌉', 't > ⌈log<sub>2</sub>(n)⌉ and t ≤ n'],
      answer: 2,
      think: ['Optimal min-max = ⌈3n/2⌉ − 2 (pair trick). Ye kis range mein aata hai?'],
      steps: ['t = ⌈3n/2⌉ − 2.', 't ≤ 3⌈n/2⌉ ✓ (thoda kam). t > n ✓ (n ≥ 5 ke liye, 1.5n − 2 > n).', 'Answer = <b>C</b>'],
      trick: 'Min-max ka magic number 1.5n. Woh n aur 2n ke beech hai.'
    },
    {
      pyq: 'GATE CSE 2014', type: 'mcq', level: 'Medium',
      q: `Consider the C function given below. Assume that the array listA contains n (> 0) elements, sorted in ascending order.<pre><code>int ProcessArray(int *listA, int x, int n)
{
  int i, j, k;
  i = 0;  j = n-1;
  do {
    k = (i+j)/2;
    if (x &lt;= listA[k]) j = k-1;
    if (listA[k] &lt;= x) i = k+1;
  }
  while (i &lt;= j);
  if (listA[k] == x) return(k);
  else return -1;
}</code></pre>Which one of the following statements about the function ProcessArray is CORRECT?`,
      options: ['It will run into an infinite loop when x is not in listA.', 'It is an implementation of binary search.', 'It will always find the maximum element in listA.', 'It will return −1 even when x is present in listA.'],
      answer: 1,
      think: ['Har step mein ya toh j ghatta hai ya i badhta hai (ya dono jab x = listA[k]). Toh range sikudti hai, loop khatam hoga.', 'x == listA[k] pe dono if chalte hain: i > j, loop ruk jaata hai, k sahi index pe.'],
      steps: ['Small test: listA = [1, 3, 5], x = 3. k = 1, 3 ≤ 3 → j = 0; 3 ≤ 3 → i = 2. i > j, stop. listA[1] = 3 → return 1. ✓', 'x = 4: k = 1, 4 > 3 → i = 2. k = 2, 4 ≤ 5 → j = 1. stop. listA[2] ≠ 4 → −1. ✓', 'Ye sahi binary search hai. Answer = <b>B</b>'],
      trick: 'Code dekh ke confuse ho toh 3-element array pe 2 test (present, absent) chalao.'
    },
    {
      pyq: 'GATE CSE 2008', type: 'mcq', level: 'Medium',
      q: `Consider the following C program that attempts to locate an element x in an array Y[ ] using binary search. The program is erroneous.<pre><code>f (int Y[10], int x) {
  int i, j, k;
  i = 0; j = 9;
  do {
    k = (i + j) / 2;
    if( Y[k] &lt; x) i = k; else j = k;
  } while(Y[k] != x) &amp;&amp; (i &lt; j));
  if(Y[k] == x) printf(" x is in the array ") ;
  else printf(" x is not in the array ") ;
}</code></pre>On which of the following contents of Y and x does the program fail?`,
      options: ['Y is [1 2 3 4 5 6 7 8 9 10] and x &lt; 10', 'Y is [1 3 5 7 9 11 13 15 17 19] and x &lt; 1', 'Y is [2 2 2 2 2 2 2 2 2 2] and x > 2', 'Y is [2 4 6 8 10 12 14 16 18 20] and 2 &lt; x &lt; 20 and x is even'],
      answer: 2,
      think: ['Bug: <code>i = k</code> (k+1 nahi). Jab i aur j padosi ho jaayein (j = i + 1), k = i hi aata hai. Agar Y[k] &lt; x toh i = k, kuch nahi badla. <b>Infinite loop</b>.', 'Ye tab hota hai jab x sabse bade element se bhi bada ho (i right ki taraf atak jaata hai).'],
      steps: ['C: sab 2, x > 2. Har baar Y[k] &lt; x → i = k. i = 8, j = 9 pe k = 8, i = 8 phir se. Loop kabhi nahi rukta. ✗', 'A, B, D: simulate karo, sab sahi jawab dete hain.', 'Answer = <b>C</b>'],
      trick: 'Binary search bug ka classic: <code>low = mid</code> (mid + 1 nahi) → do elements bache toh atak jaata hai.'
    },
    {
      pyq: 'GATE CSE 2008', type: 'mcq', level: 'Medium',
      q: `(Same erroneous program as previous question.)<pre><code>f (int Y[10], int x) {
  int i, j, k;
  i = 0; j = 9;
  do {
    k = (i + j) / 2;
    if( Y[k] &lt; x) i = k; else j = k;
  } while(Y[k] != x) &amp;&amp; (i &lt; j));
  if(Y[k] == x) printf(" x is in the array ") ;
  else printf(" x is not in the array ") ;
}</code></pre>The correction needed in the program to make it work properly is`,
      options: ['Change line 6 to: if (Y[k] &lt; x) i = k + 1; else j = k − 1;', 'Change line 6 to: if (Y[k] &lt; x) i = k − 1; else j = k + 1;', 'Change line 6 to: if (Y[k] &lt; x) i = k; else j = k;', 'Change line 7 to: } while ((Y[k] == x) &amp;&amp; (i &lt; j));'],
      answer: 0,
      think: ['Problem: range sikud nahi rahi. Fix: mid ko range se <b>bahar</b> karo.'],
      steps: ['Y[k] &lt; x → x right mein, k ke baad: i = k + 1.', 'Warna x left mein (ya k pe, par loop condition Y[k] != x pehle check karta hai): j = k − 1.', 'Answer = <b>A</b>'],
      trick: 'Standard binary search: <b>low = mid + 1, high = mid − 1</b>. Ye ratt lo.'
    },
    {
      pyq: 'GATE CSE 2002', type: 'mcq', level: 'Medium',
      q: `Consider the following algorithm for searching for a given number x in an unsorted array A[1..n] having n distinct values:<ol><li>Choose an i at random from 1..n</li><li>If A[i] = x, then Stop else Goto 1;</li></ol>Assuming that x is present in A, what is the expected number of comparisons made by the algorithm before it terminates?`,
      options: ['n', 'n − 1', '2n', 'n/2'],
      answer: 0,
      think: ['Har try mein success ka chance p = 1/n (random, repeat allowed). Ye geometric distribution hai.'],
      steps: ['Expected tries for first success = 1/p = n.', 'Answer = <b>A</b>'],
      trick: 'Geometric: success prob p → expected tries 1/p. (Dice pe 6 aane ke liye average 6 throws.)'
    },
    {
      pyq: 'GATE CSE 1996', type: 'mcq', level: 'Easy',
      q: `The average number of key comparisons required for a successful search for sequential search on n items is`,
      options: ['n/2', '(n − 1)/2', '(n + 1)/2', 'None of the above'],
      answer: 2,
      think: ['Element position 1, 2, ..., n pe barabar chance. Position i pe mila toh i comparisons.'],
      steps: ['Average = (1 + 2 + ... + n)/n = n(n + 1)/2n = (n + 1)/2. Answer = <b>C</b>'],
      trick: 'Average of 1..n = (n + 1)/2. n/2 jaal hai.'
    },
    {
      pyq: 'GATE CSE 2015', type: 'nat', level: 'Medium',
      q: `A Young tableau is a 2D array of integers increasing from left to right and from top to bottom. Any unfilled entries are marked with ∞, and hence there cannot be any entry to the right of, or below a ∞. The following Young tableau consists of unique entries.<div class="tablewrap"><table class="t"><tr><td>1</td><td>2</td><td>5</td><td>14</td></tr><tr><td>3</td><td>4</td><td>6</td><td>23</td></tr><tr><td>10</td><td>12</td><td>18</td><td>25</td></tr><tr><td>31</td><td>∞</td><td>∞</td><td>∞</td></tr></table></div>When an element is removed from a Young tableau, other elements should be moved into its place so that the resulting table is still a Young tableau (unfilled entries may be filled with a ∞). The minimum number of entries (other than 1) to be shifted, to remove 1 from the given Young tableau is ______`,
      answer: 5,
      think: ['Ye min-heap jaisa hai: 1 hatao, khaali jagah ko right aur neeche wale mein se <b>chhote</b> se bharo, aur khaali jagah aage badhao.'],
      steps: ['Hole (0,0): right 2, neeche 3 → 2 aaya. Hole (0,1).', 'Right 5, neeche 4 → 4 aaya. Hole (1,1).', 'Right 6, neeche 12 → 6 aaya. Hole (1,2).', 'Right 23, neeche 18 → 18 aaya. Hole (2,2).', 'Right 25, neeche ∞ → 25 aaya. Hole (2,3), right kuch nahi, neeche ∞ → ∞ bharo. Stop.', 'Shifts: 2, 4, 6, 18, 25 = 5. Answer = <b>5</b>'],
      trick: 'Young tableau delete = heap ka sift-down, sirf "right ya neeche, jo chhota".'
    },
    {
      pyq: 'GATE CSE 2013', type: 'mcq', level: 'Medium',
      q: `The procedure given below is required to find and replace certain characters inside an input character string supplied in array A. The characters to be replaced are supplied in array oldc, while their respective replacement characters are supplied in array newc. Array A has a fixed length of five characters, while arrays oldc and newc contain three characters each. However, the procedure is flawed.<pre><code>void find_and_replace (char *A, char *oldc, char *newc) {
  for (int i=0; i&lt;5; i++)
    for (int j=0; j&lt;3; j++)
      if (A[i] == oldc[j])
        A[i] = newc[j];
}</code></pre>The procedure is tested with the following four test cases.<ol><li>oldc = "abc", newc = "dab"</li><li>oldc = "cde", newc = "bcd"</li><li>oldc = "bca", newc = "cda"</li><li>oldc = "abc", newc = "bac"</li></ol>The tester now tests the program on all input strings of length five consisting of characters 'a', 'b', 'c', 'd' and 'e' with duplicates allowed. If the tester carries out this testing with the four test cases given above, how many test cases will be able to capture the flaw?`,
      options: ['Only one', 'Only two', 'Only three', 'All four'],
      answer: 1,
      think: ['Flaw kya hai? Replace karne ke baad loop <b>rukta nahi</b>. Naya character agar aage wale oldc[j] se match kare toh dobara replace ho jaata hai.', 'Toh flaw tab dikhega jab newc[j] = oldc[j\'] jahan j\' > j (baad mein check hone wala).'],
      steps: ['1: a→d, b→a, c→b. a→d: d oldc mein nahi. b→a: a ka index 0 &lt; 1, dobara nahi. c→b: b index 1 &lt; 2. Flaw nahi dikhta.', '2: c→b, d→c, e→d. b oldc mein nahi; c index 0 &lt; 1; d index 1 &lt; 2. Flaw nahi.', '3: b→c, c→d, a→a. b→c, phir j = 1 pe c→d! Galat. Flaw ✓.', '4: a→b, phir j = 1 pe b→a! Flaw ✓.', 'Do test cases. Answer = <b>B</b>'],
      trick: 'Chain replacement bug: dekho kya <b>newc[j] baad ke oldc mein</b> hai.'
    },
    {
      pyq: 'GATE CSE 2013', type: 'mcq', level: 'Medium',
      q: `(Same find_and_replace procedure and four test cases as previous question.)<ol><li>oldc = "abc", newc = "dab"</li><li>oldc = "cde", newc = "bcd"</li><li>oldc = "bca", newc = "cda"</li><li>oldc = "abc", newc = "bac"</li></ol>If array A is made to hold the string "abcde", which of the above four test cases will be successful in exposing the flaw in this procedure?`,
      options: ['None', '2 only', '3 and 4 only', '4 only'],
      answer: 2,
      think: ['Pichhle sawal mein flawed test cases 3 aur 4 the. Kya "abcde" mein woh characters hain jo chain trigger karein?'],
      steps: ['Test 3: A mein "b" hai → c → d (galat, sahi c hona chahiye). Exposed ✓.', 'Test 4: A mein "a" hai → b → a (galat, sahi b). Exposed ✓.', 'Answer = <b>C</b>'],
      trick: 'Linked questions: pehle wale ka answer doosre mein seedha kaam aata hai.'
    },
    {
      pyq: 'GATE CSE 2005', type: 'mcq', level: 'Easy',
      q: `A program P reads in 500 integers in the range [0, 100] representing the scores of 500 students. It then prints the frequency of each score above 50. What would be the best way for P to store the frequencies?`,
      options: ['An array of 50 numbers', 'An array of 100 numbers', 'An array of 500 numbers', 'A dynamically allocated array of 550 numbers'],
      answer: 0,
      think: ['Sirf 50 se upar ke scores chahiye: 51 se 100 = 50 alag values. Har value ki ek count.'],
      steps: ['count[score − 51]++ for score > 50. Array size 50. Answer = <b>A</b>'],
      trick: 'Frequency array ka size = alag possible values, students ki ginti nahi.'
    },
    {
      pyq: 'GATE CSE 2000', type: 'mcq', level: 'Easy',
      q: `An n × n array v is defined as follows:<br>v[i, j] = i − j for all i, j, 1 ≤ i ≤ n, 1 ≤ j ≤ n<br>The sum of the elements of the array v is`,
      options: ['0', 'n − 1', 'n<sup>2</sup> − 3n + 2', 'n<sup>2</sup>(n + 1)/2'],
      answer: 0,
      think: ['v[i, j] = i − j aur v[j, i] = j − i. Dono milake 0. Diagonal pe 0.'],
      steps: ['Har (i, j) ka jodidaar (j, i) cancel kar deta hai. Sum = 0. Answer = <b>A</b>'],
      trick: 'Antisymmetric matrix (v<sup>T</sup> = −v) ka sum hamesha 0.'
    },
    {
      pyq: 'GATE CSE 1998', type: 'mcq', level: 'Easy',
      q: `Let A be a two dimensional array declared as follows:<pre><code>A: array [1 .... 10] [1 ..... 15] of integer;</code></pre>Assuming that each integer takes one memory location, the array is stored in row-major order and the first element of the array is stored at location 100, what is the address of the element A[i][j]?`,
      options: ['15i + j + 84', '15j + i + 84', '10i + j + 89', '10j + i + 89'],
      answer: 0,
      think: ['Row-major: pehle poori row. Har row mein 15 elements. Indices 1 se shuru.'],
      steps: ['Address = base + ((i − 1) × 15 + (j − 1)) × 1.', '= 100 + 15i − 15 + j − 1 = 15i + j + 84. Answer = <b>A</b>'],
      trick: 'Check: A[1][1] → 15 + 1 + 84 = 100 ✓. Hamesha first element daal ke check karo.'
    },
    {
      pyq: 'GATE CSE 1994', type: 'mcq', level: 'Medium',
      q: `In a compact single dimensional array representation for lower triangular matrices (i.e all the elements above the diagonal are zero) of size n × n, non-zero elements, (i.e elements of lower triangle) of each row are stored one after another, starting from the first row, the index of the (i, j)<sup>th</sup> element of the lower triangular matrix in this new representation is:`,
      options: ['i + j', 'i + j − 1', '(j − 1) + i(i − 1)/2', 'i + j(j − 1)/2'],
      answer: 2,
      think: ['Row i se pehle kitne elements? Row 1 mein 1, row 2 mein 2, ..., row (i − 1) mein i − 1. Total i(i − 1)/2.', 'Row i ke andar (i, j) ka offset j − 1 (0-based).'],
      steps: ['Index (0-based) = i(i − 1)/2 + (j − 1). Answer = <b>C</b>', 'Check: (1, 1) → 0 + 0 = 0 ✓. (2, 1) → 1 + 0 = 1 ✓. (2, 2) → 2 ✓.'],
      trick: 'Lower triangular row-major: pehle ki rows ka triangle number + column offset.'
    },
    {
      pyq: 'GATE CSE 2005', type: 'mcq', level: 'Easy',
      q: `An Abstract Data Type (ADT) is:`,
      options: ['same as an abstract class', 'a data type that cannot be instantiated', 'a data type for which only the operations defined on it can be used, but none else', 'all of the above'],
      answer: 2,
      think: ['ADT = "kya kar sakte ho" (operations) batata hai, "kaise" (implementation) chhupata hai. Jaise Stack ADT: sirf push, pop, top.'],
      steps: ['Abstract class OOP ka concept hai, ADT nahi. ADT ka implementation instantiate hota hai.', 'Answer = <b>C</b>'],
      trick: 'ADT = interface + information hiding. Python mein list ko stack ki tarah use karo toh sirf append/pop.'
    }
  ]
});

addPYQ('trees', {
  qs: [
    {
      pyq: 'GATE CSE 2025', type: 'mcq', level: 'Medium',
      q: `A meld operation on two instances of a data structure combines them into one single instance of the same data structure. Consider the following data structures:<br>P. Unsorted doubly linked list with pointers to the head node and tail node of the list.<br>Q. Min-heap implemented using an array.<br>R. Binary Search Tree.<br>Which ONE of the following options gives the worst-case time complexities for meld operation on instances of size n of these data structures?`,
      options: ['P: Θ(1), Q: Θ(n), R: Θ(n)', 'P: Θ(1), Q: Θ(n log n), R: Θ(n)', 'P: Θ(n), Q: Θ(n log n), R: Θ(n<sup>2</sup>)', 'P: Θ(1), Q: Θ(n), R: Θ(n log n)'],
      answer: 0,
      think: ['Har structure ke liye socho "do ko jodne ka sabse tez tareeka".'],
      steps: ['P: tail1->next = head2, tail update. Θ(1).', 'Q: dono arrays ko jodo (2n) aur build-heap: Θ(n).', 'R: dono BST ka inorder (sorted lists), merge karke sorted list (Θ(n)), us se balanced BST (Θ(n)). Θ(n).', 'Answer = <b>A</b>'],
      trick: 'Heap aur BST dono ka meld = "flatten + rebuild" = Θ(n). n log n tab jab ek-ek insert karte.'
    }
  ]
});
