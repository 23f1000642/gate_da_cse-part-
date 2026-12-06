addPYQ('complexity', {
  trend: `<p><b>Complexity ke 62 objective PYQs (1994–2026)</b>: asymptotic notation, code ka time nikalna, aur recurrences. DA mein ye alag sawal kam aata hai, par har DS/sorting sawal ke andar chhupa hota hai. CSE mein har saal 2-3 sawal.</p>
<div class="tablewrap"><table class="t">
<tr><th>Pattern</th><th>Kitni baar</th><th>Example PYQs</th></tr>
<tr><td><b>Functions ko growth ke order mein lagao</b> / O, Ω, Θ sahi-galat</td><td>18</td><td>CSE 2026, 2023, 2022, 2021, 2017, 2015 (×2), 2012, 2011, 2008, 2005, 2003, 2001, 2000, 1996, 1994, IT 2004, 2008</td></tr>
<tr><td><b>Code / loop ka time (ya value) nikalo</b></td><td>20</td><td>CSE 2026, 2024, 2023, 2019, 2017 (×2), 2015 (×3), 2014, 2010, 2008 (×4), 2007 (×2), 2006, 2004 (×2)</td></tr>
<tr><td><b>Recurrence solve karo</b> (master theorem, substitution, √n wale)</td><td>24</td><td>CSE 2026 (×2), 2025, 2024 (×2), 2021 (×2), 2020, 2017, 2016, 2014, 2012, 2009, 2007, 2006, 2004, 2002 (×2), 1997, 1996, 1994, IT 2004, 2005, 2008</td></tr>
</table></div>
<div class="remember"><b>Growth ki seedhi</b> (chhote se bada): 1 &lt; log log n &lt; log n &lt; (log n)<sup>k</sup> &lt; n<sup>ε</sup> &lt; n &lt; n log n &lt; n² &lt; n<sup>log n</sup> &lt; 2<sup>n</sup> &lt; n! &lt; n<sup>n</sup>. Do functions compare karne ka topper tareeka: dono ka <b>log</b> le lo.</div>
<div class="remember"><b>Master theorem</b>: T(n) = aT(n/b) + f(n). n<sup>log<sub>b</sub>a</sup> nikalo aur f(n) se compare karo. Jo bada, wahi jeeta. Barabar → × log n.</div>
<div class="remember"><b>√n wale recurrence</b> (T(√n)): n = 2<sup>m</sup> rakh do. √n = 2<sup>m/2</sup>, toh recurrence m/2 wala ban jaata hai. Answer mein m = log n wapas daalo.</div>`,
  qs: [
    {
      pyq: 'GATE CSE 2026', type: 'mcq', level: 'Easy',
      q: `Consider the following functions, where n is a positive integer.<br>n<sup>1/3</sup>, log(n), log(n!), 2<sup>log(n)</sup><br>Which one of the following options lists the functions in increasing order of asymptotic growth rate?<br>Note: Assume the base of log to be 2.`,
      options: ['log(n), n<sup>1/3</sup>, 2<sup>log(n)</sup>, log(n!)', 'n<sup>1/3</sup>, log(n), log(n!), 2<sup>log(n)</sup>', 'log(n), n<sup>1/3</sup>, log(n!), 2<sup>log(n)</sup>', '2<sup>log(n)</sup>, n<sup>1/3</sup>, log(n), log(n!)'],
      answer: 0,
      think: ['Har function ko simple roop mein badlo. 2<sup>log₂ n</sup> = n. log(n!) = Θ(n log n) (Stirling).'],
      steps: ['log n &lt; n<sup>1/3</sup> (koi bhi power log se badi).', 'n<sup>1/3</sup> &lt; n = 2<sup>log n</sup>.', 'n &lt; n log n = log(n!).', 'Order: log n, n<sup>1/3</sup>, 2<sup>log n</sup>, log(n!). Answer = <b>A</b>'],
      trick: '2<sup>log₂ n</sup> = n aur log(n!) = n log n. Ye do conversions GATE mein baar baar aate hain.'
    },
    {
      pyq: 'GATE CSE 2026', type: 'mcq', level: 'Medium',
      q: `Consider the following recurrence relations:<br>For all n &gt; 1,<br>T<sub>1</sub>(n) = 4T<sub>1</sub>(n/2) + T<sub>2</sub>(n)<br>T<sub>2</sub>(n) = 5T<sub>2</sub>(n/4) + Θ(log<sub>2</sub> n)<br>Assume that for all n ≤ 1, T<sub>1</sub>(n) = 1 and T<sub>2</sub>(n) = 1.<br>Which one of the following options is correct?`,
      options: ['T<sub>1</sub>(n) = Θ(n²)', 'T<sub>1</sub>(n) = Θ(n² log<sub>2</sub> n)', 'T<sub>1</sub>(n) = Θ(n<sup>log₄5</sup>)', 'T<sub>1</sub>(n) = Θ(n<sup>log₄5</sup> log<sub>2</sub> n)'],
      answer: 0,
      think: ['Pehle andar wala (T<sub>2</sub>) solve karo, phir use T<sub>1</sub> mein f(n) ki tarah daalo.'],
      steps: ['T<sub>2</sub>: a = 5, b = 4 → n<sup>log₄5</sup> ≈ n<sup>1.16</sup>. f = log n chhota. T<sub>2</sub> = Θ(n<sup>1.16</sup>).', 'T<sub>1</sub>: a = 4, b = 2 → n<sup>log₂4</sup> = n². f = n<sup>1.16</sup> chhota.', 'T<sub>1</sub> = Θ(n²). Answer = <b>A</b>'],
      trick: 'log₄5 ≈ 1.16 (kyunki 4<sup>1</sup> = 4, 4<sup>1.5</sup> = 8). Approximate value se compare karna fast hai.'
    },
    {
      pyq: 'GATE CSE 2026', type: 'msq', level: 'Easy',
      q: `Which of the following can be recurrence relation(s) corresponding to an algorithm with time complexity Θ(n)?`,
      options: ['T(n) = T(n − 1) + 1, T(1) = 1', 'T(n) = 2T(n/2) + 1, T(1) = 1', 'T(n) = 2T(n/2) + n, T(1) = 1', 'T(n) = T(n − 1) + n, T(1) = 1'],
      answer: [0, 1],
      think: ['Har ek ko jaldi solve karo. Ye sab "standard" recurrences hain, yaad hone chahiye.'],
      steps: ['A: 1 + 1 + … n baar = Θ(n). ✔', 'B: master: n<sup>log₂2</sup> = n, f = 1 chhota → Θ(n). ✔', 'C: merge sort → Θ(n log n). ✘', 'D: 1 + 2 + … + n = Θ(n²). ✘', 'Answer = <b>A, B</b>'],
      trick: '5 standard recurrences ratt lo: T(n−1)+1 = n, T(n−1)+n = n², 2T(n/2)+1 = n, 2T(n/2)+n = n log n, T(n/2)+1 = log n.'
    },
    {
      pyq: 'GATE CSE 2026', type: 'mcq', level: 'Medium',
      q: `Consider an array A of integers of size n. The indices of A run from 1 to n. An algorithm is to be designed to check whether A satisfies the condition given below.<br>∀i, j ∈ {1, …, n − 1} such that i &gt; j, (A[i + 1] − A[i]) &gt; (A[j + 1] − A[j])<br>Which one of the following gives the worst case time complexity of the fastest algorithm that can be designed for the problem?`,
      options: ['Θ(n)', 'Θ(log(n))', 'Θ(n log(n))', 'Θ(n²)'],
      answer: 0,
      think: ['D[i] = A[i + 1] − A[i] likho. Condition kehti hai: i &gt; j → D[i] &gt; D[j]. Matlab D strictly increasing hai.', 'Strictly increasing check karne ke liye sirf padosi compare karo.'],
      steps: ['D banao: n − 1 subtractions.', 'Check D[k + 1] &gt; D[k] har k ke liye: n − 2 comparisons.', 'Har element dekhna zaroori hai, toh Θ(n) se kam nahi. Answer = <b>A</b>'],
      trick: '"Saare pairs i &gt; j" dekh ke Θ(n²) mat socho. Transitivity se sirf adjacent pairs kaafi hain.'
    },
    {
      pyq: 'GATE CSE 2025', type: 'mcq', level: 'Medium',
      q: `Consider the following recurrence relation:<br>T(n) = 2T(n − 1) + n2<sup>n</sup> for n &gt; 0, T(0) = 1<br>Which ONE of the following options is CORRECT?`,
      options: ['T(n) = Θ(n²2<sup>n</sup>)', 'T(n) = Θ(n2<sup>n</sup>)', 'T(n) = Θ((log n)²2<sup>n</sup>)', 'T(n) = Θ(4<sup>n</sup>)'],
      answer: 0,
      think: ['2T(n − 1) wala pattern dekho → dono taraf 2<sup>n</sup> se divide karo. Recurrence simple ho jaayega.'],
      steps: ['S(n) = T(n)/2<sup>n</sup>. Toh S(n) = S(n − 1) + n.', 'S(n) = 1 + 2 + … + n = Θ(n²).', 'T(n) = 2<sup>n</sup> · Θ(n²). Answer = <b>A</b>'],
      trick: 'T(n) = aT(n − 1) + f(n) → a<sup>n</sup> se divide karo. Sum wala recurrence ban jaata hai.'
    },
    {
      pyq: 'GATE CSE 2024', type: 'mcq', level: 'Easy',
      q: `Let T(n) be the recurrence relation defined as follows:<br>T(0) = 1, T(1) = 2, and T(n) = 5T(n − 1) − 6T(n − 2) for n ≥ 2<br>Which one of the following statements is TRUE?`,
      options: ['T(n) = Θ(2<sup>n</sup>)', 'T(n) = Θ(n2<sup>n</sup>)', 'T(n) = Θ(3<sup>n</sup>)', 'T(n) = Θ(n3<sup>n</sup>)'],
      answer: 0,
      think: ['Linear recurrence → characteristic equation. Par initial values se check karo ki kaunsa root bachta hai. Yahi jaal hai.'],
      steps: ['r² − 5r + 6 = 0 → r = 2, 3. T(n) = a·2<sup>n</sup> + b·3<sup>n</sup>.', 'T(0): a + b = 1. T(1): 2a + 3b = 2. → b = 0, a = 1.', 'T(n) = 2<sup>n</sup>. Answer = <b>A</b>', 'Check: T(2) = 10 − 6 = 4 = 2². ✔'],
      trick: 'Bade root (3) ko answer maan lena sabse bada jaal hai. 2-3 values nikal ke pattern dekho: 1, 2, 4, 8…'
    },
    {
      pyq: 'GATE CSE 2024', type: 'mcq', level: 'Medium',
      q: `Consider the following recurrence relation:<br>T(n) = √n · T(√n) + n for n ≥ 1, and T(n) = 1 for n = 1.<br>Which one of the following options is CORRECT?`,
      options: ['T(n) = Θ(n log log n)', 'T(n) = Θ(n log n)', 'T(n) = Θ(n² log n)', 'T(n) = Θ(n² log log n)'],
      answer: 0,
      think: ['√n · T(√n) dekh ke dono taraf n se divide karo.'],
      steps: ['T(n)/n = T(√n)/√n + 1. S(n) = T(n)/n rakho.', 'S(n) = S(√n) + 1 → kitni baar √ lene se n, 2 tak aata hai? log log n baar.', 'S(n) = Θ(log log n) → T(n) = Θ(n log log n). Answer = <b>A</b>'],
      trick: 'S(n) = S(√n) + 1 = log log n. Ye yaad rakho, bahut baar aata hai.'
    },
    {
      pyq: 'GATE CSE 2024', type: 'mcq', level: 'Easy',
      q: `Given an integer array of size N, we want to check if the array is sorted (in either ascending or descending order). An algorithm solves this problem by making a single pass through the array and comparing each element of the array only with its adjacent elements. The worst-case time complexity of this algorithm is`,
      options: ['both O(N) and Ω(N)', 'O(N) but not Ω(N)', 'Ω(N) but not O(N)', 'neither O(N) nor Ω(N)'],
      answer: 0,
      think: ['Single pass = N − 1 comparisons worst case mein. Toh exactly Θ(N).'],
      steps: ['Worst case: poora array dekhna padta hai → ~N comparisons.', 'Θ(N) = O(N) aur Ω(N) dono. Answer = <b>A</b>'],
      trick: 'Θ = O + Ω dono. Worst case exact pata ho toh dono sahi.'
    },
    {
      pyq: 'GATE CSE 2023', type: 'msq', level: 'Easy',
      q: `Let f and g be functions of natural numbers given by f(n) = n and g(n) = n². Which of the following statements is/are TRUE?`,
      options: ['f ∈ O(g)', 'f ∈ Ω(g)', 'f ∈ o(g)', 'f ∈ Θ(g)'],
      answer: [0, 2],
      think: ['n vs n². Limit f/g = 1/n → 0. Matlab f bahut chhota.'],
      steps: ['Limit 0 → f = o(g) (strictly chhota) aur isliye f = O(g) bhi.', 'Ω aur Θ galat (n, n² jitna bada nahi).', 'Answer = <b>A, C</b>'],
      trick: 'Limit f/g: 0 → o aur O. ∞ → ω aur Ω. Constant → Θ, O, Ω teeno.'
    },
    {
      pyq: 'GATE CSE 2023', type: 'msq', level: 'Medium',
      q: `Consider functions Function_1 and Function_2 expressed in pseudocode as follows:<pre>Function_1
  while n &gt; 1 do
    for i = 1 to n do
      x = x + 1;
    end for
    n = ⌊n/2⌋;
  end while

Function_2
  for i = 1 to 100 * n do
    x = x + 1;
  end for</pre>Let f<sub>1</sub>(n) and f<sub>2</sub>(n) denote the number of times the statement "x = x + 1" is executed in Function_1 and Function_2, respectively.<br>Which of the following statements is/are TRUE?`,
      options: ['f<sub>1</sub>(n) ∈ Θ(f<sub>2</sub>(n))', 'f<sub>1</sub>(n) ∈ o(f<sub>2</sub>(n))', 'f<sub>1</sub>(n) ∈ ω(f<sub>2</sub>(n))', 'f<sub>1</sub>(n) ∈ O(n)'],
      answer: [0, 3],
      think: ['Function_1: n, phir n/2, phir n/4 … ka sum. Ye geometric series hai, log n se multiply mat karna!'],
      steps: ['f<sub>1</sub> = n + n/2 + n/4 + … ≈ 2n = Θ(n).', 'f<sub>2</sub> = 100n = Θ(n).', 'Dono Θ(n) → A sahi, D sahi. B, C galat.', 'Answer = <b>A, D</b>'],
      trick: 'Outer loop log n baar chale par inner loop har baar aadha ho → total Θ(n), n log n nahi.'
    },
    {
      pyq: 'GATE CSE 2022', type: 'mcq', level: 'Medium',
      q: `Which one of the following statements is TRUE for all positive functions f(n)?`,
      options: ['f(n²) = θ(f(n)²), when f(n) is a polynomial', 'f(n²) = o(f(n)²)', 'f(n²) = O(f(n)²), when f(n) is an exponential function', 'f(n²) = Ω(f(n)²)'],
      answer: 0,
      think: ['Har option pe ek chhota example daalo: f = n<sup>d</sup> (polynomial), f = 2<sup>n</sup> (exponential), f = 2<sup>−n</sup> (decreasing).'],
      steps: ['A: f = n<sup>d</sup>. f(n²) = n<sup>2d</sup>, f(n)² = n<sup>2d</sup>. Barabar → Θ. ✔', 'C: f = 2<sup>n</sup>. f(n²) = 2<sup>n²</sup>, f(n)² = 2<sup>2n</sup>. 2<sup>n²</sup> bahut bada → O galat.', 'B: polynomial pe dono barabar hain, toh o (strictly chhota) galat.', 'D: f = 2<sup>−n</sup>: f(n²) = 2<sup>−n²</sup> &lt; 2<sup>−2n</sup>. Ω galat.', 'Answer = <b>A</b>'],
      trick: '"All functions" wale sawal mein 3 test functions: n<sup>d</sup>, 2<sup>n</sup>, 1/n type. Koi ek bhi toda toh statement galat.'
    },
    {
      pyq: 'GATE CSE 2021', type: 'mcq', level: 'Medium',
      q: `Consider the following three functions.<br>f<sub>1</sub> = 10<sup>n</sup>, f<sub>2</sub> = n<sup>log n</sup>, f<sub>3</sub> = n<sup>√n</sup><br>Which one of the following options arranges the functions in the increasing order of asymptotic growth rate?`,
      options: ['f<sub>3</sub>, f<sub>2</sub>, f<sub>1</sub>', 'f<sub>2</sub>, f<sub>1</sub>, f<sub>3</sub>', 'f<sub>1</sub>, f<sub>2</sub>, f<sub>3</sub>', 'f<sub>2</sub>, f<sub>3</sub>, f<sub>1</sub>'],
      answer: 3,
      think: ['Teeno ka log lo. Exponent compare karna aasaan hai.'],
      steps: ['log f<sub>1</sub> = n log 10 ≈ 3.3n.', 'log f<sub>2</sub> = log n · log n = (log n)².', 'log f<sub>3</sub> = √n · log n.', '(log n)² &lt; √n log n &lt; 3.3n. Order: f<sub>2</sub>, f<sub>3</sub>, f<sub>1</sub>. Answer = <b>D</b>'],
      trick: 'Exponential functions compare karne ka ek hi tareeka: log lo.'
    },
    {
      pyq: 'GATE CSE 2021', type: 'mcq', level: 'Medium',
      q: `Consider the following recurrence relation.<br>T(n) = T(n/2) + T(2n/5) + 7n if n &gt; 0; T(n) = 1 if n = 0<br>Which one of the following options is correct?`,
      options: ['T(n) = Θ(n<sup>5/2</sup>)', 'T(n) = Θ(n log n)', 'T(n) = Θ(n)', 'T(n) = Θ((log n)<sup>5/2</sup>)'],
      answer: 2,
      think: ['Do alag size ke tukde. Recursion tree socho: har level pe kitna kaam?'],
      steps: ['Level 0: 7n. Level 1: 7(n/2 + 2n/5) = 7(0.9n).', 'Har level 0.9 guna. Sum = 7n(1 + 0.9 + 0.81 + …) = 7n × 10 = 70n.', 'T(n) = Θ(n). Answer = <b>C</b>'],
      trick: 'T(an) + T(bn) + cn: agar a + b &lt; 1 → Θ(n). a + b = 1 → Θ(n log n).'
    },
    {
      pyq: 'GATE CSE 2021', type: 'mcq', level: 'Medium',
      q: `For constants a ≥ 1 and b &gt; 1, consider the following recurrence defined on the non-negative integers:<br>T(n) = a · T(n/b) + f(n)<br>Which one of the following options is correct about the recurrence T(n)?`,
      options: ['If f(n) is n log<sub>2</sub>(n), then T(n) is Θ(n log<sub>2</sub>(n))', 'If f(n) is n/log<sub>2</sub>(n), then T(n) is Θ(log<sub>2</sub>(n))', 'If f(n) is O(n<sup>log<sub>b</sub>(a)−ε</sup>) for some ε &gt; 0, then T(n) is Θ(n<sup>log<sub>b</sub>(a)</sup>)', 'If f(n) is Θ(n<sup>log<sub>b</sub>(a)</sup>), then T(n) is Θ(n<sup>log<sub>b</sub>(a)</sup>)'],
      answer: 2,
      think: ['Ye seedha master theorem ke 3 cases ka test hai.'],
      steps: ['C: Case 1 bilkul yahi hai. f polynomially chhota → T = Θ(n<sup>log<sub>b</sub>a</sup>). ✔', 'D: Case 2 mein × log n aata hai. ✘', 'A: a, b pe depend karta hai (a = 4, b = 2 pe n² aayega). ✘', 'B: T(n) ≥ f(n) = n/log n, toh log n ho hi nahi sakta. ✘', 'Answer = <b>C</b>'],
      trick: 'Case 1: f chhota → n<sup>log<sub>b</sub>a</sup>. Case 2: barabar → × log n. Case 3: f bada → f(n).'
    },
    {
      pyq: 'GATE CSE 2020', type: 'mcq', level: 'Medium',
      q: `For parameters a and b, both of which are ω(1), T(n) = T(n<sup>1/a</sup>) + 1, and T(b) = 1. Then T(n) is`,
      options: ['Θ(log<sub>a</sub> log<sub>b</sub> n)', 'Θ(log<sub>ab</sub> n)', 'Θ(log<sub>b</sub> log<sub>a</sub> n)', 'Θ(log<sub>2</sub> log<sub>2</sub> n)'],
      answer: 0,
      think: ['Har step pe n ki a-th root. Kitne steps mein n, b ban jaata hai?'],
      steps: ['k steps ke baad: n<sup>1/a<sup>k</sup></sup> = b.', 'Log<sub>b</sub> lo: (1/a<sup>k</sup>) log<sub>b</sub> n = 1 → a<sup>k</sup> = log<sub>b</sub> n.', 'k = log<sub>a</sub>(log<sub>b</sub> n). Answer = <b>A</b>'],
      trick: 'T(√n) + 1 = log log n ka general roop: root a → bahar log<sub>a</sub>, stop b → andar log<sub>b</sub>.'
    },
    {
      pyq: 'GATE CSE 2019', type: 'mcq', level: 'Medium',
      q: `There are n unsorted arrays: A<sub>1</sub>, A<sub>2</sub>, …, A<sub>n</sub>. Assume that n is odd. Each of A<sub>1</sub>, A<sub>2</sub>, …, A<sub>n</sub> contains n distinct elements. There are no common elements between any two arrays. The worst-case time complexity of computing the median of the medians of A<sub>1</sub>, A<sub>2</sub>, …, A<sub>n</sub> is`,
      options: ['O(n)', 'O(n log n)', 'O(n²)', 'Ω(n² log n)'],
      answer: 2,
      think: ['Unsorted array ka median = linear time selection, O(n). Sort karne ki zarurat nahi.'],
      steps: ['n arrays × O(n) median each = O(n²).', 'n medians ka median: O(n).', 'Total O(n²). Answer = <b>C</b>'],
      trick: 'Median / k-th smallest = O(n) (median of medians algorithm). Sort (n log n) ka jaal mat lo.'
    },
    {
      pyq: 'GATE CSE 2017', type: 'mcq', level: 'Easy',
      q: `Consider the following functions from positive integers to real numbers:<br>10, √n, n, log<sub>2</sub> n, 100/n.<br>The CORRECT arrangement of the above functions in increasing order of asymptotic complexity is:`,
      options: ['log<sub>2</sub> n, 100/n, 10, √n, n', '100/n, 10, log<sub>2</sub> n, √n, n', '10, 100/n, √n, log<sub>2</sub> n, n', '100/n, log<sub>2</sub> n, 10, √n, n'],
      answer: 1,
      think: ['100/n ghatta hai (n badhe toh chhota). 10 constant. Baaki badhte hain.'],
      steps: ['100/n → 0, toh sabse chhota.', 'Phir constant 10.', 'Phir log n &lt; √n &lt; n.', 'Answer = <b>B</b>'],
      trick: 'Ghatne wala function (1/n) constant se bhi chhota hota hai.'
    },
    {
      pyq: 'GATE CSE 2017', type: 'mcq', level: 'Medium',
      q: `Consider the following C function<pre>int fun(int n) {
  int i, j;
  for(i=1; i&lt;=n; i++) {
    for (j=1; j&lt;n; j+=i) {
      printf("%d %d", i, j);
    }
  }
}</pre>Time complexity of <i>fun</i> in terms of Θ notation is`,
      options: ['Θ(n√n)', 'Θ(n²)', 'Θ(n log n)', 'Θ(n² log n)'],
      answer: 2,
      think: ['Inner loop j ko i se badhata hai. Toh inner loop ~n/i baar.'],
      steps: ['Total = n/1 + n/2 + n/3 + … + n/n = n(1 + 1/2 + … + 1/n).', 'Harmonic series = Θ(log n).', 'Total = Θ(n log n). Answer = <b>C</b>'],
      trick: 'Σ n/i = n log n (harmonic). j += i dikhe toh turant harmonic socho.'
    },
    {
      pyq: 'GATE CSE 2017', type: 'mcq', level: 'Easy',
      q: `Match the algorithms with their time complexities:<div class="tablewrap"><table class="t"><tr><th>Algorithms</th><th>Time Complexity</th></tr><tr><td>P. Tower of Hanoi with n disks</td><td>i. Θ(n²)</td></tr><tr><td>Q. Binary Search given n sorted numbers</td><td>ii. Θ(n log n)</td></tr><tr><td>R. Heap sort given n numbers at the worst case</td><td>iii. Θ(2<sup>n</sup>)</td></tr><tr><td>S. Addition of two n × n matrices</td><td>iv. Θ(log n)</td></tr></table></div>`,
      options: ['P→(iii) Q→(iv) R→(i) S→(ii)', 'P→(iv) Q→(iii) R→(i) S→(ii)', 'P→(iii) Q→(iv) R→(ii) S→(i)', 'P→(iv) Q→(iii) R→(ii) S→(i)'],
      answer: 2,
      think: ['Sabse pakka: Tower of Hanoi = 2<sup>n</sup>, binary search = log n. Isse B, D kat gaye.'],
      steps: ['Heap sort = n log n → (ii). Matrix addition = n² cells → (i).', 'P-iii, Q-iv, R-ii, S-i. Answer = <b>C</b>'],
      trick: 'n × n matrix add = n² (har cell ek baar). Multiply = n³.'
    },
    {
      pyq: 'GATE CSE 2017', type: 'mcq', level: 'Medium',
      q: `Consider the recurrence function<br>T(n) = 2T(√n) + 1 for n &gt; 2; T(n) = 2 for 0 &lt; n ≤ 2<br>Then T(n) in terms of Θ notation is`,
      options: ['Θ(log log n)', 'Θ(log n)', 'Θ(√n)', 'Θ(n)'],
      answer: 1,
      think: ['T(√n) → n = 2<sup>m</sup> rakho.'],
      steps: ['n = 2<sup>m</sup>: T(2<sup>m</sup>) = 2T(2<sup>m/2</sup>) + 1. S(m) = 2S(m/2) + 1.', 'Master: S(m) = Θ(m).', 'm = log n → T(n) = Θ(log n). Answer = <b>B</b>'],
      trick: '2T(√n) + 1 = log n. T(√n) + 1 = log log n. Dono ka fark "2" hai, dhyan se padho.'
    },
    {
      pyq: 'GATE CSE 2016', type: 'nat', level: 'Medium',
      q: `The given diagram shows the flowchart for a recursive function A(n). Assume that all statements, except for the recursive calls, have O(1) time complexity. If the worst case time complexity of this function is O(n<sup>α</sup>), then the least possible value (accurate up to two decimal positions) of α is ______.<br><br><b>Flowchart (text mein):</b> Start → A(n/2) → decision. Ek raasta: A(n/2) → Return. Doosra raasta: A(n/2) → A(n/2) → decision. Wahan se ek raasta Return, doosra A(n/2) → decision → (A(n/2) → Return) ya Return.`,
      answer: 2.32,
      think: ['Worst case = woh raasta jisme sabse zyada A(n/2) calls hon. Flowchart pe ungli rakh ke gino.'],
      steps: ['Sabse lamba raasta: A(n/2) [1] → A(n/2), A(n/2) [2, 3] → A(n/2) [4] → A(n/2) [5] → Return.', 'T(n) = 5T(n/2) + O(1).', 'α = log₂5 ≈ <b>2.32</b>'],
      trick: 'Flowchart recurrence: worst path pe calls gino = a. Phir n<sup>log<sub>b</sub>a</sup>.'
    },
    {
      pyq: 'GATE CSE 2015', type: 'mcq', level: 'Medium',
      q: `Consider the equality Σ<sub>i=0</sub><sup>n</sup> i³ = X and the following choices for X:<br>I. Θ(n⁴)<br>II. Θ(n⁵)<br>III. O(n⁵)<br>IV. Ω(n³)<br>The equality above remains correct if X is replaced by`,
      options: ['Only I', 'Only II', 'I or III or IV but not II', 'II or III or IV but not I'],
      answer: 2,
      think: ['Σ i³ = (n(n + 1)/2)² ≈ n⁴/4. Toh exact Θ(n⁴).'],
      steps: ['Θ(n⁴) ✔. O(n⁵) ✔ (upper bound, loose chalta hai). Ω(n³) ✔ (lower bound, loose chalta hai).', 'Θ(n⁵) ✘ (Θ tight hona chahiye).', 'Answer = <b>C</b>'],
      trick: 'Σ i<sup>k</sup> = Θ(n<sup>k+1</sup>). O upar se loose chalta hai, Ω neeche se, Θ sirf exact.'
    },
    {
      pyq: 'GATE CSE 2015', type: 'mcq', level: 'Medium',
      q: `Let f(n) = n and g(n) = n<sup>(1 + sin n)</sup>, where n is a positive integer. Which of the following statements is/are correct?<br>I. f(n) = O(g(n))<br>II. f(n) = Ω(g(n))`,
      options: ['Only I', 'Only II', 'Both I and II', 'Neither I nor II'],
      answer: 3,
      think: ['sin n −1 se 1 ke beech jhoolta hai. Toh g kabhi n⁰ = 1, kabhi n² ke paas.'],
      steps: ['Jab sin n ≈ −1: g ≈ 1, f = n bada. f = O(g) toota.', 'Jab sin n ≈ 1: g ≈ n², f chhota. f = Ω(g) toota.', 'Answer = <b>D</b>'],
      trick: 'Oscillating function (sin, cos, (−1)<sup>n</sup>) wale sawal mein aksar "neither".'
    },
    {
      pyq: 'GATE CSE 2015', type: 'mcq', level: 'Medium',
      q: `Consider the following recursive C function.<pre>void get(int n)
{
  if (n&lt;1) return;
  get(n-1);
  get(n-3);
  printf("%d", n);
}</pre>If get(6) function is being called in main() then how many times will the get() function be invoked before returning to the main()?`,
      options: ['15', '25', '35', '45'],
      answer: 1,
      think: ['C(n) = get(n) ke total calls (khud ko milake). C(n) = 1 + C(n − 1) + C(n − 3), aur n &lt; 1 pe C = 1.', 'Chhote se bada table bharo.'],
      steps: ['C(−2) = C(−1) = C(0) = 1.', 'C(1) = 1 + C(0) + C(−2) = 3. C(2) = 1 + 3 + 1 = 5. C(3) = 1 + 5 + 1 = 7.', 'C(4) = 1 + 7 + 3 = 11. C(5) = 1 + 11 + 5 = 17. C(6) = 1 + 17 + 7 = <b>25</b>.', 'Answer = <b>B</b>'],
      trick: 'Recursion call count = 1 + children ke counts. Neeche se table (DP style) bharo, tree mat banao.'
    },
    {
      pyq: 'GATE CSE 2015', type: 'mcq', level: 'Easy',
      q: `An unordered list contains n distinct elements. The number of comparisons to find an element in this list that is neither maximum nor minimum is`,
      options: ['Θ(n log n)', 'Θ(n)', 'Θ(log n)', 'Θ(1)'],
      answer: 3,
      think: ['Koi bhi 3 elements lo. Unka middle na max ho sakta hai na min (poori list ka bhi).'],
      steps: ['Pehle 3 elements compare karo (3 comparisons), middle wala answer.', 'Constant → Θ(1). Answer = <b>D</b>'],
      trick: '"Koi ek" chahiye, "sab" nahi → constant time aksar.'
    },
    {
      pyq: 'GATE CSE 2015', type: 'mcq', level: 'Medium',
      q: `An algorithm performs (log N)<sup>1/2</sup> find operations, N insert operations, (log N)<sup>1/2</sup> delete operations, and (log N)<sup>1/2</sup> decrease-key operations on a set of data items with keys drawn from a linearly ordered set. For a delete operation, a pointer is provided to the record that must be deleted. For the decrease-key operation, a pointer is provided to the record that has its key decreased. Which one of the following data structures is the most suited for the algorithm to use, if the goal is to achieve the best total asymptotic complexity considering all the operations?`,
      options: ['Unsorted array', 'Min-heap', 'Sorted array', 'Sorted doubly linked list'],
      answer: 0,
      think: ['Sabse zyada operations kaunse hain? <b>N inserts</b>. Baaki sirf √log N. Toh insert sabse sasta hona chahiye.'],
      steps: ['Unsorted array: insert O(1) × N = N. Find O(N) × √log N = N√log N. Delete/decrease (pointer diya) O(1). Total N√log N.', 'Min-heap: insert log N × N = N log N. Zyada.', 'Sorted array / list: insert O(N) × N = N². Bahut zyada.', 'Answer = <b>A</b>'],
      trick: 'Operations ki ginti × har ek ki cost, table bana ke jodo. Jo operation sabse zyada baar hai, use sasta rakho.'
    },
    {
      pyq: 'GATE CSE 2014', type: 'mcq', level: 'Easy',
      q: `Which one of the following correctly determines the solution of the recurrence relation with T(1) = 1?<br>T(n) = 2T(n/2) + log n`,
      options: ['Θ(n)', 'Θ(n log n)', 'Θ(n²)', 'Θ(log n)'],
      answer: 0,
      think: ['Master: n<sup>log₂2</sup> = n vs f = log n.'],
      steps: ['log n, n se polynomially chhota → Case 1.', 'T(n) = Θ(n). Answer = <b>A</b>'],
      trick: 'f(n) = log n ya constant ho aur a = b → hamesha Θ(n).'
    },
    {
      pyq: 'GATE CSE 2014', type: 'mcq', level: 'Medium',
      q: `Consider the following pseudo code. What is the total number of multiplications to be performed?<pre>D = 2
for i = 1 to n do
  for j = i to n do
    for k = j + 1 to n do
      D = D * 3</pre>`,
      options: ['Half of the product of the 3 consecutive integers.', 'One-third of the product of the 3 consecutive integers.', 'One-sixth of the product of the 3 consecutive integers.', 'None of the above.'],
      answer: 2,
      think: ['Gino ki kitne (i, j, k) triples hain jahan i ≤ j &lt; k ≤ n. Chhota n leke check karo.'],
      steps: ['n = 3 pe gino: (1,1,2), (1,1,3), (1,2,3), (2,2,3) → 4 multiplications.', 'C: (2 · 3 · 4)/6 = 4. ✔ (3 consecutive integers n − 1, n, n + 1).', 'General: count = (n − 1)n(n + 1)/6. Answer = <b>C</b>'],
      trick: 'Nested loops ki ginti: n = 2 ya 3 daal ke options check karo. Formula derive karne se tez.'
    },
    {
      pyq: 'GATE CSE 2012', type: 'mcq', level: 'Easy',
      q: `Let W(n) and A(n) denote respectively, the worst case and average case running time of an algorithm executed on an input of size n. Which of the following is <b>ALWAYS TRUE</b>?`,
      options: ['A(n) = Ω(W(n))', 'A(n) = Θ(W(n))', 'A(n) = O(W(n))', 'A(n) = o(W(n))'],
      answer: 2,
      think: ['Average kabhi worst se zyada nahi ho sakta.'],
      steps: ['A(n) ≤ W(n) → A = O(W). Answer = <b>C</b>', 'B galat: quicksort mein A = n log n, W = n². D galat: linear search mein dono Θ(n).'],
      trick: 'Best ≤ Average ≤ Worst. Isliye Average = O(Worst) hamesha.'
    },
    {
      pyq: 'GATE CSE 2012', type: 'mcq', level: 'Easy',
      q: `The recurrence relation capturing the optimal execution time of the <i>Towers of Hanoi</i> problem with n discs is`,
      options: ['T(n) = 2T(n − 2) + 2', 'T(n) = 2T(n − 1) + n', 'T(n) = 2T(n/2) + 1', 'T(n) = 2T(n − 1) + 1'],
      answer: 3,
      think: ['n discs: upar ke n − 1 ko beech wale pe le jao, sabse badi ek move, phir n − 1 ko upar le aao.'],
      steps: ['T(n − 1) + 1 + T(n − 1) = 2T(n − 1) + 1. Answer = <b>D</b>', 'Solution: 2<sup>n</sup> − 1 moves.'],
      trick: 'Hanoi = 2T(n − 1) + 1 = 2<sup>n</sup> − 1.'
    },
    {
      pyq: 'GATE CSE 2011', type: 'mcq', level: 'Easy',
      q: `Which of the given options provides the increasing order of asymptotic complexity of functions f<sub>1</sub>, f<sub>2</sub>, f<sub>3</sub> and f<sub>4</sub>?<br>f<sub>1</sub>(n) = 2<sup>n</sup>, f<sub>2</sub>(n) = n<sup>3/2</sup>, f<sub>3</sub>(n) = n log<sub>2</sub> n, f<sub>4</sub>(n) = n<sup>log₂ n</sup>`,
      options: ['f<sub>3</sub>, f<sub>2</sub>, f<sub>4</sub>, f<sub>1</sub>', 'f<sub>3</sub>, f<sub>2</sub>, f<sub>1</sub>, f<sub>4</sub>', 'f<sub>2</sub>, f<sub>3</sub>, f<sub>1</sub>, f<sub>4</sub>', 'f<sub>2</sub>, f<sub>3</sub>, f<sub>4</sub>, f<sub>1</sub>'],
      answer: 0,
      think: ['n log n vs n<sup>1.5</sup>: divide by n → log n vs √n. √n bada.', 'n<sup>log n</sup> vs 2<sup>n</sup>: log lo → (log n)² vs n. n bada.'],
      steps: ['n log n &lt; n<sup>1.5</sup> &lt; n<sup>log n</sup> &lt; 2<sup>n</sup>.', 'Answer = <b>A</b>'],
      trick: 'n<sup>log n</sup> = 2<sup>(log n)²</sup> → polynomial se bada, 2<sup>n</sup> se chhota (quasi-polynomial).'
    },
    {
      pyq: 'GATE CSE 2010', type: 'mcq', level: 'Easy',
      q: `Two alternative packages A and B are available for processing a database having 10<sup>k</sup> records. Package A requires 0.0001n² time units and package B requires 10n log<sub>10</sub> n time units to process n records. What is the smallest value of k for which package B will be preferred over A?`,
      options: ['12', '10', '6', '5'],
      answer: 2,
      think: ['B preferred jab B ka time A se kam ho. n = 10<sup>k</sup> daalo.'],
      steps: ['10 · n · k &lt; 10<sup>−4</sup> · n² → 10<sup>5</sup> · k &lt; n = 10<sup>k</sup>.', 'k = 5: 5 × 10<sup>5</sup> &lt; 10<sup>5</sup>? Nahi.', 'k = 6: 6 × 10<sup>5</sup> &lt; 10<sup>6</sup>? Haan.', 'Answer = <b>C</b>'],
      trick: 'Options se ulta check karo, chhote option se shuru.'
    },
    {
      pyq: 'GATE CSE 2009', type: 'mcq', level: 'Easy',
      q: `The running time of an algorithm is represented by the following recurrence relation:<br>T(n) = n if n ≤ 3; T(n) = T(n/3) + cn otherwise<br>Which one of the following represents the time complexity of the algorithm?`,
      options: ['Θ(n)', 'Θ(n log n)', 'Θ(n²)', 'Θ(n² log n)'],
      answer: 0,
      think: ['cn + cn/3 + cn/9 + … geometric series.'],
      steps: ['Sum = cn × 1/(1 − 1/3) = 1.5cn = Θ(n). Answer = <b>A</b>'],
      trick: 'T(n/b) + n (sirf ek call) → hamesha Θ(n).'
    },
    {
      pyq: 'GATE CSE 2008', type: 'mcq', level: 'Medium',
      q: `Consider the following functions:<br>f(n) = 2<sup>n</sup>, g(n) = n!, h(n) = n<sup>log n</sup><br>Which of the following statements about the asymptotic behavior of f(n), g(n) and h(n) is true?`,
      options: ['f(n) = O(g(n)); g(n) = O(h(n))', 'f(n) = Ω(g(n)); g(n) = O(h(n))', 'g(n) = O(f(n)); h(n) = O(f(n))', 'h(n) = O(f(n)); g(n) = Ω(f(n))'],
      answer: 3,
      think: ['Order pehle tay karo: log lo. log h = (log n)², log f = n, log g ≈ n log n.'],
      steps: ['h &lt; f &lt; g.', 'D: h = O(f) ✔, g = Ω(f) ✔.', 'A mein g = O(h) galat. B, C bhi order ke ulat.', 'Answer = <b>D</b>'],
      trick: 'Pehle order likho (h &lt; f &lt; g), phir har option mein O = "chhota ya barabar", Ω = "bada ya barabar" padho.'
    },
    {
      pyq: 'GATE CSE 2008', type: 'mcq', level: 'Medium',
      q: `The minimum number of comparisons required to determine if an integer appears more than n/2 times in a sorted array of n integers is`,
      options: ['Θ(n)', 'Θ(log n)', 'Θ(log* n)', 'Θ(1)'],
      answer: 1,
      think: ['Agar koi number n/2 se zyada baar hai, toh sorted array mein wo <b>beech wale index</b> pe zaroor hoga. Bas usi ko check karna hai.'],
      steps: ['x = A[n/2] lo.', 'Binary search se x ki pehli occurrence i dhoondho: O(log n).', 'Check A[i + n/2] == x: O(1).', 'Total Θ(log n). Answer = <b>B</b>'],
      trick: 'Sorted + "kitni baar aata hai" → binary search for first/last occurrence.'
    },
    {
      pyq: 'GATE CSE 2008', type: 'mcq', level: 'Easy',
      q: `We have a binary heap on n elements and wish to insert n more elements (not necessarily one after another) into this heap. The total time required for this is`,
      options: ['Θ(log n)', 'Θ(n)', 'Θ(n log n)', 'Θ(n²)'],
      answer: 1,
      think: ['"Not necessarily one after another" → saare 2n elements ek saath leke build-heap chala sakte hain.'],
      steps: ['Naye n elements array ke end mein daalo: O(n).', 'Build-heap on 2n elements: O(2n) = Θ(n). Answer = <b>B</b>'],
      trick: 'Build-heap = O(n), n inserts ek-ek = O(n log n). "Not one after another" padhte hi build-heap.'
    },
    {
      pyq: 'GATE CSE 2008', type: 'mcq', level: 'Medium',
      q: `Consider the following C functions:<pre>int f1(int n) {
  if(n == 0 || n == 1) return n;
  else return (2 * f1(n-1) + 3 * f1(n-2));
}
int f2(int n) {
  int i;
  int X[N], Y[N], Z[N];
  X[0] = Y[0] = Z[0] = 0;
  X[1] = 1; Y[1] = 2; Z[1] = 3;
  for(i = 2; i &lt;= n; i++){
    X[i] = Y[i-1] + Z[i-2];
    Y[i] = 2 * X[i];
    Z[i] = 3 * X[i];
  }
  return X[n];
}</pre>The running time of f1(n) and f2(n) are`,
      options: ['Θ(n) and Θ(n)', 'Θ(2<sup>n</sup>) and Θ(n)', 'Θ(n) and Θ(2<sup>n</sup>)', 'Θ(2<sup>n</sup>) and Θ(2<sup>n</sup>)'],
      answer: 1,
      think: ['f1 do recursive calls karta hai (Fibonacci jaisa) → exponential. f2 ek loop → linear.'],
      steps: ['f1: T(n) = T(n − 1) + T(n − 2) + c → exponential, Θ(2<sup>n</sup>) option.', 'f2: ek for loop, n baar → Θ(n).', 'Answer = <b>B</b>'],
      trick: 'Same kaam recursion mein (bina memo) = exponential, loop/DP mein = linear.'
    },
    {
      pyq: 'GATE CSE 2008', type: 'mcq', level: 'Medium',
      q: `For the same functions f1 and f2 as in the previous question (f1(n) = 2·f1(n − 1) + 3·f1(n − 2) with f1(0) = 0, f1(1) = 1; f2 computes the same values iteratively), f1(8) and f2(8) return the values`,
      options: ['1661 and 1640', '59 and 59', '1640 and 1640', '1640 and 1661'],
      answer: 2,
      think: ['f2 mein X[i] = Y[i − 1] + Z[i − 2] = 2X[i − 1] + 3X[i − 2]. Yahi f1 ka formula hai. Toh dono same value denge.', 'Ab sirf table bharo.'],
      steps: ['0, 1, 2, 7, 20, 61, 182, 547, 1640 (har term = 2 × pichla + 3 × usse pichla).', 'f1(8) = f2(8) = 1640. Answer = <b>C</b>'],
      trick: 'Dono same nikle toh A, D turant out. Phir 8 terms ka table.'
    },
    {
      pyq: 'GATE CSE 2007', type: 'mcq', level: 'Medium',
      q: `What is the time complexity of the following recursive function?<pre>int DoSomething (int n) {
  if (n &lt;= 2)
    return 1;
  else
    return (DoSomething (floor (sqrt(n))) + n);
}</pre>`,
      options: ['Θ(n²)', 'Θ(n log<sub>2</sub> n)', 'Θ(log<sub>2</sub> n)', 'Θ(log<sub>2</sub> log<sub>2</sub> n)'],
      answer: 3,
      think: ['"+ n" value mein jud raha hai, time mein nahi! Time ke liye: ek call, O(1) kaam. T(n) = T(√n) + 1.'],
      steps: ['T(n) = T(√n) + 1 → n = 2<sup>m</sup>: S(m) = S(m/2) + 1 = log m.', 'T(n) = Θ(log log n). Answer = <b>D</b>'],
      trick: 'Return value mein "+ n" ≠ time mein "+ n". Value aur time alag cheezein hain.'
    },
    {
      pyq: 'GATE CSE 2007', type: 'mcq', level: 'Medium',
      q: `An array of n numbers is given, where n is an even number. The maximum as well as the minimum of these n numbers needs to be determined. Which of the following is <b>TRUE</b> about the number of comparisons needed?`,
      options: ['At least 2n − c comparisons, for some constant c are needed.', 'At most 1.5n − 2 comparisons are needed.', 'At least n log<sub>2</sub> n comparisons are needed.', 'None of the above'],
      answer: 1,
      think: ['Pair trick: do-do elements ke jode banao. Jode mein chhota min ka candidate, bada max ka candidate.'],
      steps: ['n/2 jode, har jode mein 1 comparison: n/2.', 'n/2 chhote mein min: n/2 − 1. n/2 bade mein max: n/2 − 1.', 'Total = 3n/2 − 2. Answer = <b>B</b>'],
      trick: 'Max + min saath mein = ⌈3n/2⌉ − 2 comparisons.'
    },
    {
      pyq: 'GATE CSE 2007', type: 'mcq', level: 'Easy',
      q: `Consider the following C program segment:<pre>int IsPrime (n)
{
  int i, n;
  for (i=2; i&lt;=sqrt(n); i++)
    if (n%i == 0)
      {printf("Not Prime \\n"); return 0;}
  return 1;
}</pre>Let T(n) denote number of times the <i>for</i> loop is executed by the program on input n. Which of the following is TRUE?`,
      options: ['T(n) = O(√n) and T(n) = Ω(√n)', 'T(n) = O(√n) and T(n) = Ω(1)', 'T(n) = O(n) and T(n) = Ω(√n)', 'None of the above'],
      answer: 1,
      think: ['Best case: n even → pehli iteration (i = 2) mein return. Worst case: n prime → √n iterations.'],
      steps: ['Upper bound O(√n), lower bound Ω(1).', 'Answer = <b>B</b>'],
      trick: 'Early return wala loop → Ω(1) best case. Ω(√n) tabhi jab har input pe √n chale.'
    },
    {
      pyq: 'GATE CSE 2006', type: 'mcq', level: 'Medium',
      q: `Consider the following C-program fragment in which i, j and n are integer variables.<pre>for (i = n, j = 0; i &gt; 0; i /= 2, j += i);</pre>Let val(j) denote the value stored in the variable j after termination of the for loop. Which one of the following is true?`,
      options: ['val(j) = Θ(log n)', 'val(j) = Θ(√n)', 'val(j) = Θ(n)', 'val(j) = Θ(n log n)'],
      answer: 2,
      think: ['Sawal j ki <b>value</b> pooch raha hai, time nahi. j mein i ki values jud rahi hain: n/2, n/4, …'],
      steps: ['j = n/2 + n/4 + n/8 + … + 1 ≈ n.', 'val(j) = Θ(n). Answer = <b>C</b>'],
      trick: 'Loop log n baar chalta hai (time), par value geometric sum = Θ(n). Sawal dhyan se padho.'
    },
    {
      pyq: 'GATE CSE 2006', type: 'mcq', level: 'Medium',
      q: `Consider the following recurrence:<br>T(n) = 2T(√n) + 1, T(1) = 1<br>Which one of the following is true?`,
      options: ['T(n) = Θ(log log n)', 'T(n) = Θ(log n)', 'T(n) = Θ(√n)', 'T(n) = Θ(n)'],
      answer: 1,
      think: ['n = 2<sup>m</sup> rakho.'],
      steps: ['S(m) = 2S(m/2) + 1 → Θ(m).', 'm = log n → Θ(log n). Answer = <b>B</b>'],
      trick: '2T(√n) + 1 = Θ(log n). (CSE 2017 mein same sawal dobara aaya.)'
    },
    {
      pyq: 'GATE CSE 2005', type: 'mcq', level: 'Easy',
      q: `Suppose T(n) = 2T(n/2) + n, T(0) = T(1) = 1<br>Which one of the following is FALSE?`,
      options: ['T(n) = O(n²)', 'T(n) = Θ(n log n)', 'T(n) = Ω(n²)', 'T(n) = O(n log n)'],
      answer: 2,
      think: ['Merge sort recurrence = Θ(n log n). Ab har option check karo.'],
      steps: ['O(n²) ✔ (upper bound). Θ(n log n) ✔. O(n log n) ✔.', 'Ω(n²): n log n, n² jitna bada nahi. FALSE. Answer = <b>C</b>'],
      trick: 'FALSE pooche toh tick lagao jo sahi hain, bacha hua answer.'
    },
    {
      pyq: 'GATE CSE 2004', type: 'mcq', level: 'Medium',
      q: `Let A[1, …, n] be an array storing a bit (1 or 0) at each location, and f(m) is a function whose time complexity is Θ(m). Consider the following program fragment written in a C like language:<pre>counter = 0;
for (i=1; i&lt;=n; i++)
{
  if (a[i] == 1) counter++;
  else {f (counter); counter = 0;}
}</pre>The complexity of this program fragment is`,
      options: ['Ω(n²)', 'Ω(n log n) and O(n²)', 'Θ(n)', 'o(n)'],
      answer: 2,
      think: ['f(counter) ka cost = counter. Counter sirf 1s ginta hai aur f ke baad 0 ho jaata hai. Toh saare f calls ka total = total 1s ≤ n.'],
      steps: ['Loop: n iterations, har ek O(1) → n.', 'Saare f calls ka total ≤ n (har 1 sirf ek baar gina jaata hai).', 'Total = Θ(n). Answer = <b>C</b>'],
      trick: 'Amortized socho: har element kitni baar kaam karwata hai? Ek baar → Θ(n).'
    },
    {
      pyq: 'GATE CSE 2004', type: 'mcq', level: 'Easy',
      q: `The time complexity of the following C function is (assume n &gt; 0)<pre>int recursive (int n) {
  if(n == 1)
    return (1);
  else
    return (recursive (n-1) + recursive (n-1));
}</pre>`,
      options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(2<sup>n</sup>)'],
      answer: 3,
      think: ['Do calls, dono n − 1 pe. T(n) = 2T(n − 1) + 1.'],
      steps: ['Har level pe calls double: 1, 2, 4, … 2<sup>n−1</sup>.', 'Total ≈ 2<sup>n</sup>. Answer = <b>D</b>'],
      trick: '2T(n − 1) + c = 2<sup>n</sup>. (Agar ek call ka result variable mein rakh ke 2 se multiply karte toh O(n) hota.)'
    },
    {
      pyq: 'GATE CSE 2004', type: 'mcq', level: 'Easy',
      q: `The recurrence equation<br>T(1) = 1<br>T(n) = 2T(n − 1) + n, n ≥ 2<br>evaluates to`,
      options: ['2<sup>n+1</sup> − n − 2', '2<sup>n</sup> − n', '2<sup>n+1</sup> − 2n − 2', '2<sup>n</sup> + n'],
      answer: 0,
      think: ['Exact formula maanga hai. Solve mat karo, values daalo!'],
      steps: ['T(1) = 1, T(2) = 2 + 2 = 4, T(3) = 8 + 3 = 11.', 'A: n = 2 → 8 − 2 − 2 = 4 ✔. n = 3 → 16 − 3 − 2 = 11 ✔.', 'B: n = 2 → 2 ✘. C: n = 2 → 2 ✘. D: n = 2 → 6 ✘.', 'Answer = <b>A</b>'],
      trick: 'Exact closed form wale options → n = 1, 2, 3 daal ke check. 30 second ka kaam.'
    },
    {
      pyq: 'GATE CSE 2003', type: 'mcq', level: 'Easy',
      q: `Consider the following three claims:<br>I. (n + k)<sup>m</sup> = Θ(n<sup>m</sup>) where k and m are constants<br>II. 2<sup>n+1</sup> = O(2<sup>n</sup>)<br>III. 2<sup>2n+1</sup> = O(2<sup>n</sup>)<br>Which of the following claims are correct?`,
      options: ['I and II', 'I and III', 'II and III', 'I, II, and III'],
      answer: 0,
      think: ['Constant multiply/add chalta hai, par exponent ke andar multiply nahi.'],
      steps: ['I: (n + k)<sup>m</sup> ka leading term n<sup>m</sup>. ✔', 'II: 2<sup>n+1</sup> = 2 · 2<sup>n</sup>. Constant factor. ✔', 'III: 2<sup>2n+1</sup> = 2 · 4<sup>n</sup>. 4<sup>n</sup> / 2<sup>n</sup> = 2<sup>n</sup> → ∞. ✘', 'Answer = <b>A</b>'],
      trick: '2<sup>n+c</sup> = O(2<sup>n</sup>), par 2<sup>cn</sup> ≠ O(2<sup>n</sup>) (c &gt; 1).'
    },
    {
      pyq: 'GATE CSE 2002', type: 'mcq', level: 'Medium',
      q: `The solution to the recurrence equation T(2<sup>k</sup>) = 3T(2<sup>k−1</sup>) + 1, T(1) = 1 is`,
      options: ['2<sup>k</sup>', '(3<sup>k+1</sup> − 1)/2', '3<sup>log₂k</sup>', '2<sup>log₃k</sup>'],
      answer: 1,
      think: ['S(k) = T(2<sup>k</sup>) likho. S(k) = 3S(k − 1) + 1, S(0) = 1. Values daalo.'],
      steps: ['S(0) = 1, S(1) = 4, S(2) = 13.', 'B: k = 0 → (3 − 1)/2 = 1 ✔. k = 1 → (9 − 1)/2 = 4 ✔. k = 2 → 26/2 = 13 ✔.', 'Answer = <b>B</b>'],
      trick: 'Values daalo. 1 + 3 + 9 + … + 3<sup>k</sup> = (3<sup>k+1</sup> − 1)/2.'
    },
    {
      pyq: 'GATE CSE 2002', type: 'mcq', level: 'Easy',
      q: `The running time of the following algorithm<br><b>Procedure</b> A(n)<br>If n ≤ 2 return (1) else return (A(⌈√n⌉));<br>is best described by`,
      options: ['O(n)', 'O(log n)', 'O(log log n)', 'O(1)'],
      answer: 2,
      think: ['T(n) = T(√n) + 1.'],
      steps: ['n → √n → n<sup>1/4</sup> → … → 2. Steps = log log n.', 'Answer = <b>C</b>'],
      trick: 'T(√n) + 1 = log log n.'
    },
    {
      pyq: 'GATE CSE 2001', type: 'mcq', level: 'Easy',
      q: `Let f(n) = n² log n and g(n) = n(log n)<sup>10</sup> be two positive functions of n. Which of the following statements is correct?`,
      options: ['f(n) = O(g(n)) and g(n) ≠ O(f(n))', 'g(n) = O(f(n)) and f(n) ≠ O(g(n))', 'f(n) ≠ O(g(n)) and g(n) ≠ O(f(n))', 'f(n) = O(g(n)) and g(n) = O(f(n))'],
      answer: 1,
      think: ['Dono ko n log n se divide karo: f → n, g → (log n)<sup>9</sup>.'],
      steps: ['n vs (log n)<sup>9</sup>: koi bhi power of log, n se chhota.', 'g chhota → g = O(f), f ≠ O(g). Answer = <b>B</b>'],
      trick: '(log n)<sup>100</sup> bhi n<sup>0.001</sup> se chhota hai (bade n pe).'
    },
    {
      pyq: 'GATE CSE 2000', type: 'mcq', level: 'Medium',
      q: `Consider the following functions<br>f(n) = 3n<sup>√n</sup><br>g(n) = 2<sup>√n log₂ n</sup><br>h(n) = n!<br>Which of the following is true?`,
      options: ['h(n) is O(f(n))', 'h(n) is O(g(n))', 'g(n) is not O(f(n))', 'f(n) is O(g(n))'],
      answer: 3,
      think: ['g ko simplify karo: 2<sup>√n log n</sup> = (2<sup>log n</sup>)<sup>√n</sup> = n<sup>√n</sup>.'],
      steps: ['g = n<sup>√n</sup>, f = 3n<sup>√n</sup> = 3g. Constant factor → f = O(g) aur g = O(f).', 'h = n! ≈ n<sup>n</sup>, sabse bada.', 'Answer = <b>D</b>'],
      trick: '2<sup>a log n</sup> = n<sup>a</sup>. Ye conversion yaad rakho.'
    },
    {
      pyq: 'GATE CSE 1997', type: 'mcq', level: 'Easy',
      q: `Let T(n) be the function defined by T(1) = 1, T(n) = 2T(⌊n/2⌋) + √n for n ≥ 2.<br>Which of the following statements is true?`,
      options: ['T(n) = O(√n)', 'T(n) = O(n)', 'T(n) = O(log n)', 'None of the above'],
      answer: 1,
      think: ['Master: n<sup>log₂2</sup> = n vs f = √n.'],
      steps: ['√n chhota → Case 1 → Θ(n). Answer = <b>B</b>'],
      trick: 'a = b aur f(n) = n<sup>k</sup>, k &lt; 1 → Θ(n).'
    },
    {
      pyq: 'GATE CSE 1996', type: 'mcq', level: 'Easy',
      q: `The recurrence relation T(1) = 2, T(n) = 3T(n/4) + n has the solution T(n) equal to`,
      options: ['O(n)', 'O(log n)', 'O(n<sup>3/4</sup>)', 'None of the above'],
      answer: 0,
      think: ['n<sup>log₄3</sup> ≈ n<sup>0.79</sup> vs f = n.'],
      steps: ['f = n bada → Case 3 → Θ(n). Answer = <b>A</b>'],
      trick: 'a &lt; b (yahan 3 &lt; 4) aur f = n → hamesha Θ(n).'
    },
    {
      pyq: 'GATE CSE 1996', type: 'mcq', level: 'Easy',
      q: `Which of the following is false?`,
      options: ['100n log n = O(n log n / 100)', '√(log n) = O(log log n)', 'If 0 &lt; x &lt; y then n<sup>x</sup> = O(n<sup>y</sup>)', '2<sup>n</sup> ≠ O(nk)'],
      answer: 1,
      think: ['B: √(log n) vs log log n. m = log n rakho: √m vs log m. √m bada.'],
      steps: ['A: constants ignore → ✔. C: chhoti power → ✔. D: exponential, polynomial nahi → ✔.', 'B: √(log n) bada hai log log n se, toh O galat. Answer = <b>B</b>'],
      trick: 'Substitution: log n = m. Phir √m vs log m clear.'
    },
    {
      pyq: 'GATE CSE 1994', type: 'msq', level: 'Medium',
      q: `Consider the following two functions:<br>g<sub>1</sub>(n) = n³ for 0 ≤ n ≤ 10,000; n² for n &gt; 10,000<br>g<sub>2</sub>(n) = n for 0 ≤ n ≤ 100; n³ for n &gt; 100<br>Which of the following is true?`,
      options: ['g<sub>1</sub>(n) is O(g<sub>2</sub>(n))', 'g<sub>1</sub>(n) is O(n³)', 'g<sub>2</sub>(n) is O(g<sub>1</sub>(n))', 'g<sub>2</sub>(n) is O(n)'],
      answer: [0, 1],
      think: ['Asymptotic = bade n pe kya hota hai. Chhote n wale cases ignore karo.'],
      steps: ['Bade n pe g<sub>1</sub> = n², g<sub>2</sub> = n³.', 'n² = O(n³) → A ✔, B ✔.', 'n³ ≠ O(n²) → C ✘. n³ ≠ O(n) → D ✘.', 'Answer = <b>A, B</b>'],
      trick: 'Piecewise function mein sirf "n &gt; kuch" wala piece dekho.'
    },
    {
      pyq: 'GATE CSE 1994', type: 'mcq', level: 'Easy',
      q: `The recurrence relation that arises in relation with the complexity of binary search is:`,
      options: ['T(n) = 2T(n/2) + k, k is a constant', 'T(n) = T(n/2) + k, k is a constant', 'T(n) = T(n/2) + log n', 'T(n) = T(n/2) + n'],
      answer: 1,
      think: ['Binary search: ek comparison, phir aadhe mein se <b>ek</b> hi tukde mein jaate hain.'],
      steps: ['T(n) = T(n/2) + O(1). Answer = <b>B</b>'],
      trick: 'Binary search = T(n/2) + 1 = log n. Merge sort = 2T(n/2) + n.'
    },
    {
      pyq: 'GATE IT 2004', type: 'mcq', level: 'Medium',
      q: `Let f(n), g(n) and h(n) be functions defined for positive integers such that f(n) = O(g(n)), g(n) ≠ O(f(n)), g(n) = O(h(n)), and h(n) = O(g(n)).<br>Which one of the following statements is FALSE?`,
      options: ['f(n) + g(n) = O(h(n) + h(n))', 'f(n) = O(h(n))', 'h(n) ≠ O(f(n))', 'f(n)h(n) ≠ O(g(n)h(n))'],
      answer: 3,
      think: ['Sab ko ek line mein rakho: f &lt; g, g = h (Θ). Toh f &lt; g ≈ h.', 'Example: f = n, g = h = n².'],
      steps: ['A: n + n² = O(2n²) ✔. B: n = O(n²) ✔. C: n² ≠ O(n) ✔.', 'D: f·h = n³, g·h = n⁴. n³ = O(n⁴), toh "≠" galat. FALSE. Answer = <b>D</b>'],
      trick: 'Abstract O-sawal mein concrete functions rakh do (f = n, g = h = n²). Har option ek second mein.'
    },
    {
      pyq: 'GATE IT 2004', type: 'mcq', level: 'Easy',
      q: `Consider a list of recursive algorithms and a list of recurrence relations as shown below. Each recurrence relation corresponds to exactly one algorithm and is used to derive the time complexity of the algorithm.<div class="tablewrap"><table class="t"><tr><th>Recursive Algorithm</th><th>Recurrence Relation</th></tr><tr><td>P. Binary search</td><td>I. T(n) = T(n − k) + T(k) + cn</td></tr><tr><td>Q. Merge sort</td><td>II. T(n) = 2T(n − 1) + 1</td></tr><tr><td>R. Quick sort</td><td>III. T(n) = 2T(n/2) + cn</td></tr><tr><td>S. Tower of Hanoi</td><td>IV. T(n) = T(n/2) + 1</td></tr></table></div>Which of the following is the correct match between the algorithms and their recurrence relations?`,
      options: ['P-II, Q-III, R-IV, S-I', 'P-IV, Q-III, R-I, S-II', 'P-III, Q-II, R-IV, S-I', 'P-IV, Q-II, R-I, S-III'],
      answer: 1,
      think: ['Binary search = T(n/2) + 1 (IV). Sirf B, D bache.'],
      steps: ['Merge sort = 2T(n/2) + cn (III). Sirf B mein.', 'Quick sort = pivot se k aur n − k tukde (I). Hanoi = 2T(n − 1) + 1 (II).', 'Answer = <b>B</b>'],
      trick: 'Quick sort ka general recurrence T(k) + T(n − k) + cn. Unequal split = quick sort.'
    },
    {
      pyq: 'GATE IT 2005', type: 'mcq', level: 'Easy',
      q: `Let T(n) be a function defined by the recurrence T(n) = 2T(n/2) + √n for n ≥ 2 and T(1) = 1<br>Which of the following statements is <b>TRUE</b>?`,
      options: ['T(n) = Θ(log n)', 'T(n) = Θ(√n)', 'T(n) = Θ(n)', 'T(n) = Θ(n log n)'],
      answer: 2,
      think: ['n<sup>log₂2</sup> = n vs √n.'],
      steps: ['√n chhota → Θ(n). Answer = <b>C</b>'],
      trick: 'CSE 1997 ka same sawal. Master theorem Case 1.'
    },
    {
      pyq: 'GATE IT 2008', type: 'mcq', level: 'Easy',
      q: `Arrange the following functions in increasing asymptotic order:<br>a. n<sup>1/3</sup><br>b. e<sup>n</sup><br>c. n<sup>7/4</sup><br>d. n log<sup>9</sup> n<br>e. 1.0000001<sup>n</sup>`,
      options: ['a, d, c, e, b', 'd, a, c, e, b', 'a, c, d, e, b', 'a, c, d, b, e'],
      answer: 0,
      think: ['Polynomial pehle, exponential baad mein. Exponentials mein base compare karo.'],
      steps: ['n<sup>1/3</sup> &lt; n log⁹ n (≈ n<sup>1+ε</sup>) &lt; n<sup>1.75</sup>.', 'Phir 1.0000001<sup>n</sup> &lt; e<sup>n</sup> (chhota base).', 'a, d, c, e, b. Answer = <b>A</b>'],
      trick: '1.0000001<sup>n</sup> bhi har polynomial se bada hai (bade n pe). Exponential = base &gt; 1, bas.'
    },
    {
      pyq: 'GATE IT 2008', type: 'mcq', level: 'Medium',
      q: `When n = 2<sup>2k</sup> for some k ≥ 0, the recurrence relation T(n) = √2 · T(n/2) + √n, T(1) = 1 evaluates to :`,
      options: ['√n (log n + 1)', '√n log n', '√n log √n', 'n log √n'],
      answer: 0,
      think: ['Exact answer chahiye. n = 1 daalo: T(1) = 1. Sirf A ye deta hai.'],
      steps: ['n = 1: A → 1 × (0 + 1) = 1 ✔. B → 0 ✘. C → 0 ✘. D → 0 ✘.', 'Proper tareeka: T(n)/√n = T(n/2)/√(n/2) + 1 → S(n) = S(n/2) + 1 = log n + 1.', 'Answer = <b>A</b>'],
      trick: 'Base case daal ke options check karna sabse tez filter hai.'
    }
  ]
});
