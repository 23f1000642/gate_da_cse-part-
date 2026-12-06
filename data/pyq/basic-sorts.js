addPYQ('basic-sorts', {
  trend: `<p><b>Basic sorting (selection, bubble, insertion) aur general sorting ke 24 objective PYQs</b>. GATE DA ne 2024, 2025, 2026 teeno saal yahan se poocha.</p>
<div class="tablewrap"><table class="t">
<tr><th>Pattern</th><th>Kitni baar</th><th>Example PYQs</th></tr>
<tr><td><b>Passes / swaps / comparisons simulate karo</b> (kitne pass mein sorted, kitne swap)</td><td>6</td><td><b>DA 2026, DS&amp;AI 2024</b>, CSE 2025, 2021, 2016</td></tr>
<tr><td><b>Inversions</b> (insertion sort ka time = n + inversions)</td><td>3</td><td><b>DA 2025</b>, CSE 2003 (×2)</td></tr>
<tr><td><b>Kaun sa sort kitne swaps / best/worst case</b></td><td>8</td><td>CSE 2006, 2007, 2009, 2013, 2016 (×2), 1990, 1998</td></tr>
<tr><td>Stable sort, radix sort, k-way merge, lower bound, misc</td><td>8</td><td>CSE 1991, 1992, 1999, 2005, 2024, 2025, IT 2005, IT 2008</td></tr>
</table></div>
<div class="remember">Ratt lo: <b>Selection</b> = swaps kam (max n − 1), comparisons hamesha n²/2. <b>Bubble</b> (early-exit ke saath) = sorted input pe n. <b>Insertion</b> = sorted input pe n, aur time = Θ(n + inversions). Comparison sort ka lower bound = Ω(n log n).</div>`,
  qs: [
    {
      pyq: 'GATE DA 2026', type: 'msq', level: 'Medium',
      q: `Consider the problem of sorting the given array in ascending order:<br>P = [1, 2, 3, 5, 4]<br><br>Consider two sorting algorithms Bubble Sort (BS) and Insertion Sort (IS).<br>Let N1 be the total number of comparisons done by BS on the elements of P and N2 be the total number of comparisons done by IS on the elements of P.<br><br>Which of the following options is/are correct?`,
      options: ['N1 = 10, N2 = 4', 'N1 > N2', 'IS on P will perform only one swap', 'Both BS and IS on P will make at least one unnecessary comparison (i.e., comparing elements that are already in correct order)'],
      answer: [1, 2, 3],
      think: ['Array lagbhag sorted hai, sirf ek inversion (5, 4). Dono algorithms ko step by step chalao aur comparisons gino.'],
      steps: ['IS: 2 ko 1 se (1), 3 ko 2 se (1), 5 ko 3 se (1), 4 ko 5 se (swap) phir 3 se (2). N2 = 5. Swap sirf 1.', 'BS pass 1: (1,2), (2,3), (3,5), (5,4) swap → 4 comparisons. Pass 2: 3 comparisons, koi swap nahi → ruk jao. N1 = 7 (bina early-exit ke 10).', 'A: N2 = 4 galat (5 hai). ✗', 'B: 7 (ya 10) > 5. ✓', 'C: ✓. D: (1,2) jaise comparisons bekaar hain, dono karte hain. ✓', 'Answer = <b>B, C, D</b>'],
      trick: 'Insertion sort comparisons ≈ (n − 1) + inversions. Bubble sort kam se kam ek poora extra pass karta hai confirm karne ke liye.'
    },
    {
      pyq: 'GATE DA 2025', type: 'msq', level: 'Easy',
      q: `Suppose that insertion sort is applied to the array [1, 3, 5, 7, 9, 11, x, 15, 13] and it takes exactly two swaps to sort the array. Select all possible values of x.`,
      options: ['10', '12', '14', '16'],
      answer: [0, 2],
      think: ['Insertion sort mein swaps = <b>inversions</b> (ulte jode). (15, 13) toh pehle se ek inversion hai. Ek aur chahiye.'],
      steps: ['x = 10: (11, 10) aur (15, 13) = 2. ✓', 'x = 12: 11 &lt; 12 &lt; 15, sirf (15, 13) = 1. ✗', 'x = 14: (14, 13) aur (15, 13) = 2. ✓', 'x = 16: (16, 15), (16, 13), (15, 13) = 3. ✗', 'Answer = <b>A, C</b>'],
      trick: '<b>Insertion sort swaps = inversions.</b> Ye ek line poora sawal solve kar deti hai.'
    },
    {
      pyq: 'GATE DS&AI 2024', type: 'mcq', level: 'Medium',
      q: `Consider the following sorting algorithms:<ol type="i"><li>Bubble sort</li><li>Insertion sort</li><li>Selection sort</li></ol>Which ONE among the following choices of sorting algorithms sorts the numbers in the array [4, 3, 2, 1, 5] in increasing order after exactly two passes over the array?`,
      options: ['(i) only', '(iii) only', '(i) and (iii) only', '(ii) and (iii) only'],
      answer: 1,
      think: ['Har algorithm ke 2 pass chala ke dekho. Pass ka matlab: bubble mein ek poori sweep, insertion mein ek element insert, selection mein ek min dhoondh ke swap.'],
      steps: ['Bubble: pass 1 → [3, 2, 1, 4, 5], pass 2 → [2, 1, 3, 4, 5]. Sorted nahi. ✗', 'Insertion: 3 insert → [3, 4, 2, 1, 5], 2 insert → [2, 3, 4, 1, 5]. ✗', 'Selection: min 1 ko 4 se swap → [1, 3, 2, 4, 5], min 2 ko 3 se swap → [1, 2, 3, 4, 5]. ✓', 'Answer = <b>B</b>'],
      trick: 'Selection sort ek pass mein ek element ko <b>final jagah</b> bhej deta hai (aage se). Jab array mein "jodiyaan ulti" ho, selection jaldi theek karta hai.'
    },
    {
      pyq: 'GATE CSE 2025', type: 'nat', level: 'Easy',
      q: `The pseudocode of a function fun() is given below:<pre><code>fun(int A[0,....,n-1]) {
  for i=0 to n-2
    for j=0 to n-i-2
      if (A[j]>A[j+1])
        then swap A[j] and A[j+1]
}</code></pre>Let A[0, ..., 29] be an array storing 30 distinct integers in descending order. The number of swap operations that will be performed, if the function fun() is called with A[0, ..., 29] as argument, is ______ (Answer in integer)`,
      answer: 435,
      think: ['Ye bubble sort hai. Bubble sort mein har swap ek inversion theek karta hai. Descending array mein <b>har jodi</b> ulti hai.'],
      steps: ['Inversions = C(30, 2) = 30 × 29 / 2 = 435.', 'Swaps = 435. Answer = <b>435</b>'],
      trick: 'Bubble aur insertion dono: swaps = inversions. Reverse sorted = n(n − 1)/2.'
    },
    {
      pyq: 'GATE CSE 2025', type: 'mcq', level: 'Easy',
      q: `Consider an unordered list of N distinct integers.<br>What is the minimum number of element comparisons required to find an integer in the list that is NOT the largest in the list?`,
      options: ['1', 'N − 1', 'N', '2N − 1'],
      answer: 0,
      think: ['Koi bhi do numbers uthao. Chhota wala pakka largest nahi hai.'],
      steps: ['1 comparison. Answer = <b>A</b>'],
      trick: 'Ye CSE 2021 ke BST wale sawal (max se chhota element, O(1)) ka bhai hai.'
    },
    {
      pyq: 'GATE CSE 2024', type: 'nat', level: 'Medium',
      q: `Let A be an array containing integer values. The distance of A is defined as the minimum number of elements in A that must be replaced with another integer so that the resulting array is sorted in non-decreasing order. The distance of the array [2, 5, 3, 1, 4, 2, 6] is ______`,
      answer: 3,
      think: ['Jo elements rakhne hain, woh pehle se non-decreasing order mein hone chahiye. Toh zyada se zyada rakho = <b>longest non-decreasing subsequence (LNDS)</b>.', 'Replace = n − LNDS.'],
      steps: ['LNDS dhoondho: 2, 3, 4, 6 (length 4). Ya 2, 3, 4, 6. 5 nahi milta.', 'Distance = 7 − 4 = 3. Answer = <b>3</b>'],
      trick: '"Minimum badlo taaki sorted ho" = n − (longest sorted subsequence).'
    },
    {
      pyq: 'GATE CSE 2021', type: 'mcq', level: 'Easy',
      q: `Consider the following array.<div class="tablewrap"><table class="t"><tr><td>23</td><td>32</td><td>45</td><td>69</td><td>72</td><td>73</td><td>89</td><td>97</td></tr></table></div>Which algorithm out of the following options uses the least number of comparisons (among the array elements) to sort the above array in ascending order?`,
      options: ['Selection sort', 'Mergesort', 'Insertion sort', 'Quicksort using the last element as pivot'],
      answer: 2,
      think: ['Array pehle se sorted hai. Kaun sa algorithm sorted input pe sabse kam kaam karta hai?'],
      steps: ['Insertion: har element sirf pichhle se ek comparison → n − 1 = 7.', 'Selection: hamesha n(n − 1)/2 = 28.', 'Merge: ~n log n / 2 ≈ 12.', 'Quick (last pivot, sorted): worst case 28.', 'Answer = <b>C</b>'],
      trick: 'Sorted ya almost-sorted input = <b>insertion sort</b> jeetega.'
    },
    {
      pyq: 'GATE CSE 2016', type: 'mcq', level: 'Easy',
      q: `The worst case running times of <i>Insertion sort</i>, <i>Merge sort</i> and <i>Quick sort</i>, respectively are:`,
      options: ['Θ(n log n), Θ(n log n) and Θ(n<sup>2</sup>)', 'Θ(n<sup>2</sup>), Θ(n<sup>2</sup>) and Θ(n log n)', 'Θ(n<sup>2</sup>), Θ(n log n) and Θ(n log n)', 'Θ(n<sup>2</sup>), Θ(n log n) and Θ(n<sup>2</sup>)'],
      answer: 3,
      think: ['Table yaad: insertion worst n², merge hamesha n log n, quick worst n².'],
      steps: ['Answer = <b>D</b>'],
      trick: 'Merge sort ka koi bura case nahi (hamesha n log n). Quick sort ka average n log n par worst n².'
    },
    {
      pyq: 'GATE CSE 2016', type: 'mcq', level: 'Medium',
      q: `Assume that the algorithms considered here sort the input sequences in ascending order. If the input is already in the ascending order, which of the following are TRUE?<ol type="I"><li>Quicksort runs in Θ(n<sup>2</sup>) time</li><li>Bubblesort runs in Θ(n<sup>2</sup>) time</li><li>Mergesort runs in Θ(n) time</li><li>Insertion sort runs in Θ(n) time</li></ol>`,
      options: ['I and II only', 'I and III only', 'II and IV only', 'I and IV only'],
      answer: 3,
      think: ['Sorted input pe har algorithm ka behaviour.'],
      steps: ['I: first/last element pivot ke saath sorted input = worst case Θ(n²). ✓', 'II: bubble sort (swap flag ke saath) sorted pe Θ(n). ✗', 'III: merge sort hamesha Θ(n log n). ✗', 'IV: insertion sorted pe Θ(n). ✓', 'Answer = <b>D</b>'],
      trick: 'Sorted input: insertion = best, quick (naive pivot) = worst. Ye contrast GATE ko bahut pasand hai.'
    },
    {
      pyq: 'GATE CSE 2013', type: 'mcq', level: 'Easy',
      q: `Which one of the following is the tightest upper bound that represents the number of swaps required to sort n numbers using selection sort?`,
      options: ['O(log n)', 'O(n)', 'O(n log n)', 'O(n<sup>2</sup>)'],
      answer: 1,
      think: ['Selection sort har pass mein sirf <b>ek swap</b> karta hai (min ko uski jagah).'],
      steps: ['n − 1 passes → max n − 1 swaps = O(n). Answer = <b>B</b>'],
      trick: 'Selection: comparisons n², swaps n. Isliye jab swap mehenga ho (badi records), selection achha.'
    },
    {
      pyq: 'GATE CSE 2009', type: 'mcq', level: 'Easy',
      q: `What is the number of swaps required to sort n elements using selection sort, in the worst case?`,
      options: ['Θ(n)', 'Θ(n log n)', 'Θ(n<sup>2</sup>)', 'Θ(n<sup>2</sup> log n)'],
      answer: 0,
      think: ['Wahi baat: ek pass, ek swap.'],
      steps: ['n − 1 swaps = Θ(n). Answer = <b>A</b>'],
      trick: '2009 aur 2013 dono mein same sawal. Selection sort = Θ(n) swaps.'
    },
    {
      pyq: 'GATE CSE 2007', type: 'mcq', level: 'Easy',
      q: `Which of the following sorting algorithms has the lowest worse-case complexity?`,
      options: ['Merge sort', 'Bubble sort', 'Quick sort', 'Selection sort'],
      answer: 0,
      think: ['Worst case: merge n log n, baaki teeno n².'],
      steps: ['Answer = <b>A</b>'],
      trick: 'Worst case n log n wale: merge sort, heap sort. Baaki basic sorts n².'
    },
    {
      pyq: 'GATE CSE 2006', type: 'mcq', level: 'Easy',
      q: `Which one of the following in place sorting algorithms needs the minimum number of swaps?`,
      options: ['Quick sort', 'Insertion sort', 'Selection sort', 'Heap sort'],
      answer: 2,
      think: ['Selection sort: max n − 1 swaps. Baaki sab n log n ya n² swaps tak.'],
      steps: ['Answer = <b>C</b>'],
      trick: 'Minimum swaps = selection sort. GATE ne ye 3 baar poocha (2006, 2009, 2013).'
    },
    {
      pyq: 'GATE CSE 2005', type: 'mcq', level: 'Hard',
      q: `Suppose there are ⌈log n⌉ sorted lists of ⌊n/log n⌋ elements each. The time complexity of producing a sorted list of all these elements is: (Hint: Use a heap data structure)`,
      options: ['O(n log log n)', 'Θ(n log n)', 'Ω(n log n)', 'Ω(n<sup>3/2</sup>)'],
      answer: 0,
      think: ['k-way merge: k lists ke pehle elements ka min-heap banao (size k). Har baar min nikalo, us list ka agla daalo.', 'Yahan k = log n.'],
      steps: ['Har element ke liye ek heap operation: O(log k) = O(log log n).', 'Total n elements → O(n log log n). Answer = <b>A</b>'],
      trick: 'k sorted lists merge = O(n log k). k = log n daalo.'
    },
    {
      pyq: 'GATE CSE 2003', type: 'mcq', level: 'Easy',
      q: `The usual Θ(n<sup>2</sup>) implementation of Insertion Sort to sort an array uses linear search to identify the position where an element is to be inserted into the already sorted part of the array. If, instead, we use binary search to identify the position, the worst case running time will`,
      options: ['remain Θ(n<sup>2</sup>)', 'become Θ(n(log n)<sup>2</sup>)', 'become Θ(n log n)', 'become Θ(n)'],
      answer: 0,
      think: ['Binary search se <b>jagah dhoondhna</b> tez ho gaya (log n). Par element ko jagah pe daalne ke liye baaki elements ko <b>khiskaana</b> padta hai, woh abhi bhi O(n).'],
      steps: ['Har insert: log n comparisons + O(n) shifts.', 'n inserts × O(n) shift = Θ(n²). Answer = <b>A</b>'],
      trick: 'Binary insertion sort: comparisons n log n, par <b>shifts</b> n². Time = n².'
    },
    {
      pyq: 'GATE CSE 2003', type: 'mcq', level: 'Medium',
      q: `In a permutation a<sub>1</sub> ... a<sub>n</sub>, of n distinct integers, an inversion is a pair (a<sub>i</sub>, a<sub>j</sub>) such that i &lt; j and a<sub>i</sub> > a<sub>j</sub>.<br>What would be the worst case time complexity of the Insertion Sort algorithm, if the inputs are restricted to permutations of 1...n with at most n inversions?`,
      options: ['Θ(n<sup>2</sup>)', 'Θ(n log n)', 'Θ(n<sup>1.5</sup>)', 'Θ(n)'],
      answer: 3,
      think: ['Insertion sort time = Θ(n + inversions).'],
      steps: ['Inversions ≤ n → time = Θ(n + n) = Θ(n). Answer = <b>D</b>'],
      trick: 'Insertion sort = n + I. Inversions kam toh insertion sort fast.'
    },
    {
      pyq: 'GATE CSE 2003', type: 'mcq', level: 'Medium',
      q: `In a permutation a<sub>1</sub> ... a<sub>n</sub>, of n distinct integers, an inversion is a pair (a<sub>i</sub>, a<sub>j</sub>) such that i &lt; j and a<sub>i</sub> > a<sub>j</sub>.<br>If all permutations are equally likely, what is the expected number of inversions in a randomly chosen permutation of 1...n?`,
      options: ['n(n − 1)/2', 'n(n − 1)/4', 'n(n + 1)/4', '2n⌈log<sub>2</sub> n⌉'],
      answer: 1,
      think: ['Total jode C(n, 2). Har jodi ke ulta hone ka chance 1/2 (symmetry).'],
      steps: ['Expected = C(n, 2) × 1/2 = n(n − 1)/4. Answer = <b>B</b>'],
      trick: 'Linearity of expectation: har jodi ka indicator, probability 1/2.'
    },
    {
      pyq: 'GATE CSE 1999', type: 'mcq', level: 'Easy',
      q: `A sorting technique is called stable if`,
      options: ['it takes O(n log n) time', 'it maintains the relative order of occurrence of non-distinct elements', 'it uses divide and conquer paradigm', 'it takes O(n) space'],
      answer: 1,
      think: ['Stable = barabar values ka order na badle. Jaise do students ke 90 marks hain, roll number order bacha rahe.'],
      steps: ['Answer = <b>B</b>'],
      trick: 'Stable: bubble, insertion, merge. Unstable: selection, quick, heap.'
    },
    {
      pyq: 'GATE CSE 1998', type: 'mcq', level: 'Easy',
      q: `Give the correct matching for the following pairs:<div class="tablewrap"><table class="t"><tr><td>(A)</td><td>O(log n)</td><td>(P)</td><td>Selection</td></tr><tr><td>(B)</td><td>O(n)</td><td>(Q)</td><td>Insertion sort</td></tr><tr><td>(C)</td><td>O(n log n)</td><td>(R)</td><td>Binary search</td></tr><tr><td>(D)</td><td>O(n<sup>2</sup>)</td><td>(S)</td><td>Merge sort</td></tr></table></div>`,
      options: ['A-R B-P C-Q D-S', 'A-R B-P C-S D-Q', 'A-P B-R C-S D-Q', 'A-P B-S C-R D-Q'],
      answer: 1,
      think: ['"Selection" yahan k-th smallest select karna hai (median of medians O(n)), selection sort nahi.'],
      steps: ['log n → binary search (R). n → selection (P). n log n → merge sort (S). n² → insertion sort (Q).', 'Answer = <b>B</b>'],
      trick: 'Pehle pakka match: log n = binary search (R). Sirf A, B bache. Merge sort = n log n → B.'
    },
    {
      pyq: 'GATE CSE 1992', type: 'mcq', level: 'Medium',
      q: `Following algorithm(s) can be used to sort n in the range [1 ... n<sup>3</sup>] in O(n) time`,
      options: ['Heap sort', 'Quick sort', 'Merge sort', 'Radix sort'],
      answer: 3,
      think: ['Comparison sorts (heap, quick, merge) kabhi n log n se neeche nahi ja sakte.', 'Radix sort: numbers ko base n mein likho. n³ tak ke numbers = 3 digits base n. Har digit pass O(n).'],
      steps: ['3 passes × O(n + n) = O(n). Answer = <b>D</b>'],
      trick: 'Range n<sup>k</sup> (k constant) = radix sort base n = O(kn) = O(n).'
    },
    {
      pyq: 'GATE CSE 1991', type: 'nat', level: 'Medium',
      q: `The minimum number of comparisons required to sort 5 elements is ______`,
      answer: 7,
      think: ['Comparison sort lower bound: ⌈log₂(n!)⌉.'],
      steps: ['5! = 120. log₂ 120 ≈ 6.9. Ceil = 7.', 'Aur 7 comparisons se 5 elements sort ho bhi jaate hain (Ford-Johnson). Answer = <b>7</b>'],
      trick: 'Decision tree mein n! leaves chahiye. Height ≥ log₂ n!.'
    },
    {
      pyq: 'GATE CSE 1990', type: 'mcq', level: 'Easy',
      q: `The complexity of comparison based sorting algorithms is:`,
      options: ['Θ(n log n)', 'Θ(n)', 'Θ(n<sup>2</sup>)', 'Θ(n√n)'],
      answer: 0,
      think: ['Best possible comparison sort = Θ(n log n) (lower bound bhi, aur merge sort achieve bhi karta hai).'],
      steps: ['Answer = <b>A</b>'],
      trick: 'log(n!) ≈ n log n (Stirling). Isliye lower bound n log n.'
    },
    {
      pyq: 'GATE IT 2008', type: 'mcq', level: 'Medium',
      q: `If we use Radix Sort to sort n integers in the range (n<sup>k/2</sup>, n<sup>k</sup>], for some k > 0 which is independent of n, the time taken would be?`,
      options: ['Θ(n)', 'Θ(kn)', 'Θ(n log n)', 'Θ(n<sup>2</sup>)'],
      answer: 2,
      think: ['Official answer ke peeche soch: radix sort ko digits mein todne ka base agar constant (jaise 2 ya 10) maana jaaye, toh digits = log(n<sup>k</sup>) = k log n.'],
      steps: ['Digits = k log n (constant base), har pass O(n).', 'Total = O(kn log n) = Θ(n log n) (k constant). Answer = <b>C</b>'],
      trick: 'Ye sawal base pe depend karta hai: base n lo toh Θ(kn) bhi bolte. Official key C hai, ye yaad rakho.'
    },
    {
      pyq: 'GATE IT 2005', type: 'mcq', level: 'Hard',
      q: `Let a and b be two sorted arrays containing n integers each, in non-decreasing order. Let c be a sorted array containing 2n integers obtained by merging the two arrays a and b. Assuming the arrays are indexed starting from 0, consider the following four statements<ol type="I"><li>a[i] ≥ b[i] ⇒ c[2i] ≥ a[i]</li><li>a[i] ≥ b[i] ⇒ c[2i] ≥ b[i]</li><li>a[i] ≥ b[i] ⇒ c[2i] ≤ a[i]</li><li>a[i] ≥ b[i] ⇒ c[2i] ≤ b[i]</li></ol>Which of the following is TRUE?`,
      options: ['only I and II', 'only I and IV', 'only II and III', 'only III and IV'],
      answer: 2,
      think: ['a[i] se chhote ya barabar kitne elements pakke hain? a[0..i−1] (i elements) aur b[0..i] (i + 1 elements, kyunki b[i] ≤ a[i]). Total 2i + 1 elements ≤ a[i]. Toh c[2i] ≤ a[i].', 'b[i] se bade ya barabar: a[i..n−1] (n − i) aur b[i+1..] (n − i − 1). Isse c[2i] ≥ b[i] nikalta hai.'],
      steps: ['III: c[2i] ≤ a[i] ✓ (2i + 1 elements a[i] se chhote ya barabar).', 'II: c[2i] ≥ b[i] ✓ (b[i] se chhote sirf a[0..i−1] aur b[0..i−1] ho sakte hain, max 2i).', 'Example: a = [5], b = [1], i = 0: c = [1, 5]. c[0] = 1. I: 1 ≥ 5 ✗. IV: 1 ≤ 1 ✓ yahan, par a = [5, 6], b = [1, 2], i = 1: c[2] = 5, IV: 5 ≤ 2 ✗.', 'Answer = <b>C</b>'],
      trick: 'Chhote examples pe options todo. Abstract proof se pehle 2-element arrays try karo.'
    }
  ]
});
