addPYQ('merge-quick', {
  trend: `<p><b>Merge sort aur quick sort ke 19 objective PYQs</b>. GATE DA 2024 aur 2026 dono mein quick sort aaya.</p>
<div class="tablewrap"><table class="t">
<tr><th>Pattern</th><th>Kitni baar</th><th>Example PYQs</th></tr>
<tr><td><b>Quick sort ka recurrence / worst case</b> (pivot kaisa hai?)</td><td>9</td><td><b>DA 2026</b>, CSE 2001, 2006, 2008, 2009, 2014, 2015, 1987, 1996</td></tr>
<tr><td><b>Quick sort simulate</b> (comparisons, swaps, probability)</td><td>4</td><td><b>DS&amp;AI 2024</b>, CSE 2014, 2015, 2019</td></tr>
<tr><td><b>Merge sort passes / merges / time scaling</b></td><td>4</td><td>CSE 2026, 2015, 2012, 1999</td></tr>
<tr><td><b>Merging cost</b> (m + n, optimal merge order)</td><td>2</td><td>CSE 1995, 2014</td></tr>
</table></div>
<div class="remember">Quick sort ka dil: <b>pivot kitna balanced split deta hai</b>. Koi bhi constant fraction split (1/4 : 3/4, 1/5 : 4/5) = Θ(n log n). Sirf jab split (0 : n − 1) ho, tab Θ(n²). Sorted input + first/last pivot = sabse bura.</div>
<div class="remember">Merge sort: hamesha Θ(n log n), T(n) = 2T(n/2) + n. Do sorted lists (m, n) merge = m + n − 1 comparisons (worst).</div>`,
  qs: [
    {
      pyq: 'GATE DA 2026', type: 'mcq', level: 'Medium',
      q: `Consider that the quick sort algorithm is used to sort an array of n distinct randomly ordered elements. In every call, the pivot is chosen as the first element of the current subarray.<br><br>Let T(n) denote the expected time to sort the array. Assume that the time to partition is linear in the size of the current subarray.<br><br>Which of the following recurrence relations correctly represents T(n) in this scenario?`,
      options: ['T(n) = T(1) + T(n − 1) + O(n)', 'T(n) = T(n/4) + T(3n/4) + O(n)', 'T(n) = 2T(n/2) + O(n)', 'T(n) = (1/n) Σ<sub>k=0</sub><sup>n−1</sup> [T(k) + T(n − k − 1)] + O(n)'],
      answer: 3,
      think: ['"Expected" time maanga hai, aur input random hai. Toh pivot ki final position 0 se n − 1 tak kuch bhi ho sakti hai, har ek barabar chance (1/n).', 'Pivot position k pe gaya: left k elements, right n − k − 1. Sab k ka average lo.'],
      steps: ['A: worst case (hamesha sabse chhota pivot). Expected nahi.', 'B, C: ek fixed split maan liya. Expected ka exact recurrence nahi.', 'D: har k ke liye 1/n probability × [T(k) + T(n − k − 1)] + partition O(n). Ye exact expected recurrence hai. Answer = <b>D</b>'],
      trick: '"Expected" / "average" dikhe = <b>sab cases ka average (1/n Σ)</b>. "Worst" dikhe = T(n − 1) + n.'
    },
    {
      pyq: 'GATE DS&AI 2024', type: 'nat', level: 'Medium',
      q: `Consider sorting the following array of integers in ascending order using an inplace Quicksort algorithm that uses the last element as the pivot.<div class="tablewrap"><table class="t"><tr><td>60</td><td>70</td><td>80</td><td>90</td><td>100</td></tr></table></div>The minimum number of swaps performed during this Quicksort is ______`,
      answer: 0,
      think: ['Array pehle se sorted hai. Last element (sabse bada) pivot, uske left mein sab chhote. Kisi ko hilaana hi nahi.', '"Minimum" bola hai, toh aisi partition implementation maano jo element ko khud se swap na kare.'],
      steps: ['Pivot 100: sab chhote, pehle se left mein. Pivot apni jagah pe. 0 swaps.', 'Recursively [60, 70, 80, 90] ke liye bhi same. Har level 0 swaps.', 'Answer = <b>0</b>'],
      trick: 'Sorted input pe quick sort <b>comparisons</b> zyada (n²) karta hai, par <b>swaps</b> zaroori nahi. Sawal kya gin raha hai, dhyan se padho.'
    },
    {
      pyq: 'GATE CSE 2019', type: 'nat', level: 'Medium',
      q: `An array of 25 distinct elements is to be sorted using quicksort. Assume that the pivot element is chosen uniformly at random. The probability that the pivot element gets placed in the worst possible location in the first round of partitioning (rounded off to 2 decimal places) is ______`,
      answer: 0.08,
      think: ['Worst location = sabse kinaare (pivot sabse chhota ya sabse bada). Do elements aise hain.'],
      steps: ['P = 2/25 = 0.08. Answer = <b>0.08</b>'],
      trick: 'Worst pivot = min ya max = 2 out of n.'
    },
    {
      pyq: 'GATE CSE 2015', type: 'mcq', level: 'Easy',
      q: `Which one of the following is the recurrence equation for the worst case time complexity of the quick sort algorithm for sorting n (≥ 2) numbers? In the recurrence equations given in the options below, c is a constant.`,
      options: ['T(n) = 2T(n/2) + cn', 'T(n) = T(n − 1) + T(1) + cn', 'T(n) = 2T(n − 1) + cn', 'T(n) = T(n/2) + cn'],
      answer: 1,
      think: ['Worst case: pivot ek taraf sirf 1 element (ya 0), doosri taraf baaki n − 1.'],
      steps: ['T(n) = T(n − 1) + T(1) + cn → Θ(n²). Answer = <b>B</b>'],
      trick: 'Worst split = (1, n − 1). Best split = (n/2, n/2).'
    },
    {
      pyq: 'GATE CSE 2015', type: 'mcq', level: 'Medium',
      q: `Suppose you are provided with the following function declaration in the C programming language.<pre><code>int partition(int a[], int n);</code></pre>The function treats the first element of a[] as a pivot and rearranges the array so that all elements less than or equal to the pivot is in the left part of the array, and all elements greater than the pivot is in the right part. In addition, it moves the pivot so that the pivot is the last element of the left part. The return value is the number of elements in the left part.<br>The following partially given function in the C programming language is used to find the k<sup>th</sup> smallest element in an array a[] of size n using the partition function. We assume k ≤ n.<pre><code>int kth_smallest (int a[], int n, int k)
{
  int left_end = partition (a, n);
  if (left_end+1==k) {
    return a[left_end];
  }
  if (left_end+1 > k) {
    return kth_smallest (____________);
  } else {
    return kth_smallest (____________);
  }
}</code></pre>The missing arguments lists are respectively`,
      options: ['(a, left_end, k) and (a + left_end + 1, n − left_end − 1, k − left_end − 1)', '(a, left_end, k) and (a, n − left_end − 1, k − left_end − 1)', '(a + left_end + 1, n − left_end − 1, k − left_end − 1) and (a, left_end, k)', '(a, n − left_end − 1, k − left_end − 1) and (a, left_end, k)'],
      answer: 0,
      think: ['Pivot index left_end pe hai (0-based), toh woh (left_end + 1)-th smallest hai.', 'k chhota hai → left part mein dhoondho (pivot ko chhod ke, size left_end). k bada → right part mein, jo a + left_end + 1 se shuru hota hai, aur k ko adjust karo.'],
      steps: ['Left: kth_smallest(a, left_end, k). k same rahega.', 'Right: array a + left_end + 1 se, size n − left_end − 1, aur ab k − (left_end + 1) th dhoondho.', 'Answer = <b>A</b>'],
      trick: 'Right half mein jaate waqt <b>teen cheezein</b> badalti hain: start pointer, size, aur k. Left mein sirf size.'
    },
    {
      pyq: 'GATE CSE 2014', type: 'mcq', level: 'Medium',
      q: `Let P be quicksort program to sort numbers in ascending order using the first element as the pivot. Let t<sub>1</sub> and t<sub>2</sub> be the number of comparisons made by P for the inputs [1 2 3 4 5] and [4 1 5 3 2] respectively. Which one of the following holds?`,
      options: ['t<sub>1</sub> = 5', 't<sub>1</sub> &lt; t<sub>2</sub>', 't<sub>1</sub> > t<sub>2</sub>', 't<sub>1</sub> = t<sub>2</sub>'],
      answer: 2,
      think: ['Sorted input + first element pivot = worst case.'],
      steps: ['t₁: 4 + 3 + 2 + 1 = 10.', 't₂: pivot 4 → 4 comparisons, split [1, 3, 2] aur [5]. Pivot 1 → 2 comparisons, [3, 2]. Pivot 3 → 1. Total 7.', 't₁ > t₂. Answer = <b>C</b>'],
      trick: 'Sorted input pe naive quick sort hamesha sabse zyada comparisons karta hai.'
    },
    {
      pyq: 'GATE CSE 2014', type: 'mcq', level: 'Easy',
      q: `You have an array of n elements. Suppose you implement quicksort by always choosing the central element of the array as the pivot. Then the tightest upper bound for the worst case performance is`,
      options: ['O(n<sup>2</sup>)', 'O(n log n)', 'Θ(n log n)', 'O(n<sup>3</sup>)'],
      answer: 0,
      think: ['Central <b>position</b> ka element, central <b>value</b> (median) nahi. Adversary aisa input bana sakta hai jahan beech wala element hamesha min ho.'],
      steps: ['Worst case abhi bhi (1, n − 1) split. O(n²). Answer = <b>A</b>'],
      trick: 'Pivot = median (value) → n log n. Pivot = middle position → worst abhi bhi n².'
    },
    {
      pyq: 'GATE CSE 2009', type: 'mcq', level: 'Medium',
      q: `In quick-sort, for sorting n elements, the (n/4)<sup>th</sup> smallest element is selected as pivot using an O(n) time algorithm. What is the worst case time complexity of the quick sort?`,
      options: ['Θ(n)', 'Θ(n log n)', 'Θ(n<sup>2</sup>)', 'Θ(n<sup>2</sup> log n)'],
      answer: 1,
      think: ['Split hamesha n/4 : 3n/4. Constant fraction!'],
      steps: ['T(n) = T(n/4) + T(3n/4) + O(n).', 'Recursion tree ki depth log<sub>4/3</sub> n, har level O(n). Total Θ(n log n). Answer = <b>B</b>'],
      trick: 'Koi bhi constant ratio split (1 : 3, 1 : 9, 1 : 99) = Θ(n log n). Sirf base log ka badalta hai.'
    },
    {
      pyq: 'GATE CSE 2008', type: 'mcq', level: 'Easy',
      q: `Consider the Quicksort algorithm. Suppose there is a procedure for finding a pivot element which splits the list into two sub-lists each of which contains at least one-fifth of the elements. Let T(n) be the number of comparisons required to sort n elements. Then`,
      options: ['T(n) ≤ 2T(n/5) + n', 'T(n) ≤ T(n/5) + T(4n/5) + n', 'T(n) ≤ 2T(4n/5) + n', 'T(n) ≤ 2T(n/2) + n'],
      answer: 1,
      think: ['Har side mein kam se kam n/5. Toh worst split n/5 : 4n/5.'],
      steps: ['T(n) ≤ T(n/5) + T(4n/5) + n. Answer = <b>B</b>'],
      trick: 'Split ke dono hisse jodne pe n aana chahiye: n/5 + 4n/5 = n ✓. A (2n/5) aur C (8n/5) galat.'
    },
    {
      pyq: 'GATE CSE 2006', type: 'mcq', level: 'Easy',
      q: `The median of n elements can be found in O(n) time. Which one of the following is correct about the complexity of quick sort, in which median is selected as pivot?`,
      options: ['Θ(n)', 'Θ(n log n)', 'Θ(n<sup>2</sup>)', 'Θ(n<sup>3</sup>)'],
      answer: 1,
      think: ['Median pivot = perfect half split. Median dhoondhna O(n), partition O(n).'],
      steps: ['T(n) = 2T(n/2) + O(n) = Θ(n log n). Answer = <b>B</b>'],
      trick: 'Median pivot quick sort = merge sort jaisa recurrence.'
    },
    {
      pyq: 'GATE CSE 2001', type: 'mcq', level: 'Easy',
      q: `Randomized quicksort is an extension of quicksort where the pivot is chosen randomly. What is the worst case complexity of sorting n numbers using Randomized quicksort?`,
      options: ['O(n)', 'O(n log n)', 'O(n<sup>2</sup>)', 'O(n!)'],
      answer: 2,
      think: ['Random pivot se <b>expected</b> n log n hota hai. Par worst case mein badkismati se har baar min/max chuna ja sakta hai.'],
      steps: ['Worst case abhi bhi O(n²). Answer = <b>C</b>'],
      trick: 'Randomized = expected achha, worst wahi. "Worst" word pe dhyan.'
    },
    {
      pyq: 'GATE CSE 1996', type: 'mcq', level: 'Medium',
      q: `Quick-sort is run on two inputs shown below to sort in ascending order taking first element as pivot<ol type="i"><li>1, 2, 3, ..., n</li><li>n, n − 1, n − 2, ..., 2, 1</li></ol>Let C<sub>1</sub> and C<sub>2</sub> be the number of comparisons made for the inputs (i) and (ii) respectively. Then,`,
      options: ['C<sub>1</sub> &lt; C<sub>2</sub>', 'C<sub>1</sub> > C<sub>2</sub>', 'C<sub>1</sub> = C<sub>2</sub>', 'we cannot say anything for arbitrary n'],
      answer: 2,
      think: ['Dono mein first element ya toh min hai ya max. Dono worst case: split (0, n − 1).'],
      steps: ['C₁ = C₂ = n(n − 1)/2. Answer = <b>C</b>'],
      trick: 'Sorted aur reverse sorted dono naive quick sort ke liye barabar bure.'
    },
    {
      pyq: 'GATE CSE 1987', type: 'mcq', level: 'Easy',
      q: `Let P be a quicksort program to sort numbers in ascending order. Let t<sub>1</sub> and t<sub>2</sub> be the time taken by the program for the inputs [1 2 3 4] and [5 4 3 2 1], respectively. Which of the following holds?`,
      options: ['t<sub>1</sub> = t<sub>2</sub>', 't<sub>1</sub> > t<sub>2</sub>', 't<sub>1</sub> &lt; t<sub>2</sub>', 't<sub>1</sub> = t<sub>2</sub> + 5 log 5'],
      answer: 2,
      think: ['Dono worst case type input hain (sorted / reverse). Par t₂ wale mein 5 elements, t₁ mein sirf 4.'],
      steps: ['t₁ ≈ 4·3/2 = 6 comparisons, t₂ ≈ 5·4/2 = 10.', 't₁ &lt; t₂. Answer = <b>C</b>'],
      trick: 'Jaal: size alag hai! Pehle size dekho, phir order.'
    },
    {
      pyq: 'GATE CSE 2026', type: 'nat', level: 'Medium',
      q: `Consider an array A = [10, 7, 8, 19, 41, 35, 25, 31]. Suppose the merge sort algorithm is executed on array A to sort it in increasing order. The merge sort algorithm will carry out a total of 7 merge operations.<br><br>A merge operation on sorted left array L and sorted right array R is said to be void if the output of the merge operation is the elements of array L followed by the elements of array R.<br><br>The number of void merge operations among these 7 merge operations is ______ (answer in integer)`,
      answer: 3,
      think: ['Void merge = L ka last ≤ R ka first (kuch mix nahi hua). Har merge ke liye ye check karo.'],
      steps: ['Level 1 (pairs): [10 | 7] ✗, [8 | 19] ✓ void, [41 | 35] ✗, [25 | 31] ✓ void.', 'Level 2: [7, 10 | 8, 19]: 10 > 8 ✗. [35, 41 | 25, 31]: ✗.', 'Level 3: [7, 8, 10, 19 | 25, 31, 35, 41]: 19 ≤ 25 ✓ void.', 'Total = 3. Answer = <b>3</b>'],
      trick: 'Void check sirf ek comparison: <b>max(L) ≤ min(R)</b>.'
    },
    {
      pyq: 'GATE CSE 2015', type: 'mcq', level: 'Medium',
      q: `Assume that a mergesort algorithm in the worst case takes 30 seconds for an input of size 64. Which of the following most closely approximates the maximum input size of a problem that can be solved in 6 minutes?`,
      options: ['256', '512', '1024', '2048'],
      answer: 1,
      think: ['Time = c · n log n. Pehle c nikalo, phir 360 seconds ke liye n.'],
      steps: ['30 = c · 64 · 6 → c = 30/384.', '360 = c · n log n → n log n = 360 × 384/30 = 4608.', 'n = 512: 512 × 9 = 4608 ✓. Answer = <b>B</b>'],
      trick: 'Time 12 guna hua. n log n 12 guna karne ke liye n ≈ 8 guna (8 × 9/6 = 12). 64 × 8 = 512.'
    },
    {
      pyq: 'GATE CSE 2012', type: 'mcq', level: 'Medium',
      q: `A list of n strings, each of length n, is sorted into lexicographic order using the merge-sort algorithm. The worst case running time of this computation is`,
      options: ['O(n log n)', 'O(n<sup>2</sup> log n)', 'O(n<sup>2</sup> + log n)', 'O(n<sup>2</sup>)'],
      answer: 1,
      think: ['Merge sort n log n <b>comparisons</b> karta hai. Par yahan ek comparison = do strings compare = O(n) (character by character).'],
      steps: ['Comparisons = O(n log n). Har comparison O(n).', 'Total O(n² log n). Answer = <b>B</b>'],
      trick: 'Jab elements bade ho (strings, records), comparison ki cost se multiply karo.'
    },
    {
      pyq: 'GATE CSE 1999', type: 'mcq', level: 'Easy',
      q: `If one uses straight two-way merge sort algorithm to sort the following elements in ascending order:<br>20, 47, 15, 8, 9, 4, 40, 30, 12, 17<br>then the order of these elements after second pass of the algorithm is:`,
      options: ['8, 9, 15, 20, 47, 4, 12, 17, 30, 40', '8, 15, 20, 47, 4, 9, 30, 40, 12, 17', '15, 20, 47, 4, 8, 9, 12, 30, 40, 17', '4, 8, 9, 15, 20, 47, 12, 17, 30, 40'],
      answer: 1,
      think: ['Straight (bottom-up) merge sort: pass 1 mein size-1 runs ke jode merge (size 2), pass 2 mein size 2 ke jode merge (size 4).'],
      steps: ['Pass 1: [20, 47] [8, 15] [4, 9] [30, 40] [12, 17].', 'Pass 2: [8, 15, 20, 47] [4, 9, 30, 40] [12, 17].', 'Answer = <b>B</b>'],
      trick: 'Pass k ke baad har block size 2<sup>k</sup> ka sorted. Pass 2 → blocks of 4.'
    },
    {
      pyq: 'GATE CSE 2014', type: 'nat', level: 'Medium',
      q: `Suppose P, Q, R, S, T are sorted sequences having lengths 20, 24, 30, 35, 50 respectively. They are to be merged into a single sequence by merging together two sequences at a time. The number of comparisons that will be needed in the worst case by the optimal algorithm for doing this is ______`,
      answer: 358,
      think: ['Optimal = har baar <b>do sabse chhote</b> merge karo (Huffman jaisa).', 'Do lists (m, n) merge karne mein worst m + n − 1 comparisons.'],
      steps: ['20 + 24 = 44 → 43 comparisons. Lists: 30, 35, 44, 50.', '30 + 35 = 65 → 64. Lists: 44, 50, 65.', '44 + 50 = 94 → 93. Lists: 65, 94.', '65 + 94 = 159 → 158.', 'Total = 43 + 64 + 93 + 158 = 358. Answer = <b>358</b>'],
      trick: 'Optimal merge = greedy: sabse chhote do. Har merge mein "−1" mat bhoolna.'
    },
    {
      pyq: 'GATE CSE 1995', type: 'mcq', level: 'Easy',
      q: `For merging two sorted lists of sizes m and n into a sorted list of size m + n, we require comparisons of`,
      options: ['O(m)', 'O(n)', 'O(m + n)', 'O(log m + log n)'],
      answer: 2,
      think: ['Har comparison ek element output mein bhejta hai. m + n elements.'],
      steps: ['Worst m + n − 1 = O(m + n). Answer = <b>C</b>'],
      trick: 'Merge = do pointers, har step ek aage. Linear.'
    }
  ]
});
