addTopic({
  id: 'complexity', subject: 'dsa', order: 2, group: 'Foundation', emoji: '⏱️',
  title: 'Time Complexity (Big-O)',
  tagline: 'Algorithm kitna tez hai? Loops gin ke 30 second mein bata do',
  story: `<p>Beta, maan lo tumhe 1000 kitabon mein se ek kitab dhoondhni hai. Ek tareeka: ek-ek kitab uthao, dekho (1000 baar dekhna pad sakta hai). Doosra tareeka: kitabein naam ke order mein lagi hain, beech wali kholo, aadhi chhod do, phir aadhi... sirf 10 baar mein mil jayegi!</p>
  <p>Dono tareeke kaam karte hain, par ek <b>bahut tez</b> hai. Big-O isi cheez ko naapta hai: <b>input badhne par kaam kitni tezi se badhta hai</b>. Seconds nahi ginte, <b>steps ka pattern</b> ginte hain.</p>`,
  sections: [
    {
      title: 'Big-O kya hai? (seedhi bhasha mein)',
      html: `<p>Agar input size <b>n</b> hai, toh algorithm roughly kitne steps lega? Hum sirf <b>sabse bada term</b> rakhte hain aur constant hata dete hain.</p>
<pre><code>Steps = 3n² + 5n + 100   →   O(n²)
Steps = 7n + 2           →   O(n)
Steps = 500              →   O(1)</code></pre>
<div class="kid">Jab n bahut bada ho (jaise 10 lakh), toh n² ke saamne 5n aur 100 kuch bhi nahi. Jaise haathi ke saamne cheenti. Isliye sirf haathi (bada term) ginte hain.</div>
<h3>Teen bhai: O, Ω, Θ</h3>
<div class="tablewrap"><table class="t">
<tr><th>Symbol</th><th>Matlab</th><th>Desi example</th></tr>
<tr><td><b>O (Big-O)</b></td><td>Upper bound: isse zyada nahi</td><td>"School pahunchne mein <b>zyada se zyada</b> 30 min"</td></tr>
<tr><td><b>Ω (Omega)</b></td><td>Lower bound: isse kam nahi</td><td>"<b>Kam se kam</b> 10 min toh lagenge"</td></tr>
<tr><td><b>Θ (Theta)</b></td><td>Tight: dono taraf se same</td><td>"<b>Lagbhag exact</b> 20 min"</td></tr>
</table></div>`
    },
    {
      title: 'Growth ki seedhi (sabse slow se sabse fast badhne wala)',
      html: `<div class="diagram"><svg viewBox="0 0 560 230">
  <path d="M40,200 L540,200 M40,200 L40,15" class="ln"/>
  <text x="540" y="218" class="small" text-anchor="end">n →</text><text x="20" y="20" class="small">steps</text>
  <path d="M40,195 L540,195" stroke="#2b8a3e" stroke-width="2.5" fill="none"/><text x="545" y="192" class="small">1</text>
  <path d="M40,200 Q 120,170 540,160" stroke="#1864ab" stroke-width="2.5" fill="none"/><text x="545" y="160" class="small">log n</text>
  <path d="M40,200 L540,110" stroke="#e67700" stroke-width="2.5" fill="none"/><text x="545" y="112" class="small">n</text>
  <path d="M40,200 Q 300,170 470,20" stroke="#c92a2a" stroke-width="2.5" fill="none"/><text x="475" y="20" class="small">n log n</text>
  <path d="M40,200 Q 260,190 330,15" stroke="#862e9c" stroke-width="2.5" fill="none"/><text x="335" y="18" class="small">n²</text>
  <path d="M40,200 Q 200,198 220,15" stroke="#000" stroke-width="2.5" fill="none" stroke-dasharray="5 3"/><text x="200" y="14" class="small">2ⁿ</text>
</svg><div class="cap">Jo graph jitna jaldi upar bhaagta hai, woh utna slow algorithm hai.</div></div>
<div class="remember"><b>1 &lt; log n &lt; √n &lt; n &lt; n log n &lt; n² &lt; n³ &lt; 2ⁿ &lt; n! &lt; nⁿ</b><br>Yaad karne ka jugaad: "<b>Ek Log Root Ne Nalayak Square Cube ko Do Factory Nikali</b>"</div>
<p>Do functions compare karne ka pakka tareeka: dono ka <b>log</b> le lo. Jaise n^(log n) vs 2^n: log lene par (log n)² vs n → n bada, toh 2^n bada.</p>`
    },
    {
      title: 'Loops dekh ke complexity kaise nikaalein',
      html: `<div class="tablewrap"><table class="t">
<tr><th>Code pattern</th><th>Kitni baar chalega</th><th>Complexity</th></tr>
<tr><td><code>for i in range(n)</code></td><td>n</td><td>O(n)</td></tr>
<tr><td><code>i = 1; while i &lt; n: i *= 2</code></td><td>log₂n (dugna hota ja raha)</td><td>O(log n)</td></tr>
<tr><td><code>i = n; while i &gt; 1: i //= 2</code></td><td>log₂n (aadha ho raha)</td><td>O(log n)</td></tr>
<tr><td>Do nested loops, dono 0..n</td><td>n × n</td><td>O(n²)</td></tr>
<tr><td><code>for i in range(n): for j in range(i)</code></td><td>0+1+...+(n-1) = n(n-1)/2</td><td>O(n²)</td></tr>
<tr><td>Bahar n, andar <code>j *= 2</code> tak n</td><td>n × log n</td><td>O(n log n)</td></tr>
<tr><td><code>i = 2; while i &lt; n: i = i*i</code></td><td>log log n</td><td>O(log log n)</td></tr>
</table></div>
<div class="kid">Loop variable <b>+1</b> ho raha hai → n baar. <b>×2</b> ho raha hai → log n baar. <b>square</b> ho raha hai → log log n baar. Nested loops → multiply karo. Ek ke baad ek loops → add karo (bada wala jeetega).</div>`
    },
    {
      title: 'Recursion ki complexity: Recurrence relations',
      html: `<p>Recursive function ka time ek equation se likhte hain. Kuch equations itni common hain ki inhe ratt lo (samajh ke):</p>
<div class="tablewrap"><table class="t">
<tr><th>Recurrence</th><th>Kahan aata hai</th><th>Answer</th></tr>
<tr><td>T(n) = T(n/2) + 1</td><td>Binary search</td><td>O(log n)</td></tr>
<tr><td>T(n) = T(n-1) + 1</td><td>Linear recursion (factorial)</td><td>O(n)</td></tr>
<tr><td>T(n) = 2T(n/2) + n</td><td>Merge sort, best-case quicksort</td><td>O(n log n)</td></tr>
<tr><td>T(n) = T(n-1) + n</td><td>Worst-case quicksort, selection sort</td><td>O(n²)</td></tr>
<tr><td>T(n) = 2T(n/2) + 1</td><td>Tree traversal, max of array (D&amp;C)</td><td>O(n)</td></tr>
<tr><td>T(n) = 2T(n-1) + 1</td><td>Tower of Hanoi</td><td>O(2ⁿ)</td></tr>
</table></div>
<h3>Master Theorem (shortcut) for T(n) = aT(n/b) + f(n)</h3>
<p>Compare karo <b>n^(log_b a)</b> ko <b>f(n)</b> se:</p>
<ul><li>n^(log_b a) bada → answer <b>Θ(n^(log_b a))</b> (pattiyan jeet gayi)</li>
<li>Dono barabar → answer <b>Θ(f(n) · log n)</b></li>
<li>f(n) bada → answer <b>Θ(f(n))</b> (jad jeet gayi)</li></ul>
<div class="diagram"><svg viewBox="0 0 520 190">
 <rect x="215" y="10" width="90" height="28" rx="6" class="box-a"/><text x="260" y="29" text-anchor="middle">n</text>
 <rect x="120" y="62" width="80" height="28" rx="6" class="box-s"/><text x="160" y="81" text-anchor="middle">n/2</text>
 <rect x="320" y="62" width="80" height="28" rx="6" class="box-s"/><text x="360" y="81" text-anchor="middle">n/2</text>
 <rect x="60" y="114" width="70" height="28" rx="6" class="box-s"/><text x="95" y="133" text-anchor="middle">n/4</text>
 <rect x="160" y="114" width="70" height="28" rx="6" class="box-s"/><text x="195" y="133" text-anchor="middle">n/4</text>
 <rect x="290" y="114" width="70" height="28" rx="6" class="box-s"/><text x="325" y="133" text-anchor="middle">n/4</text>
 <rect x="390" y="114" width="70" height="28" rx="6" class="box-s"/><text x="425" y="133" text-anchor="middle">n/4</text>
 <path d="M240,38 L170,62 M280,38 L350,62 M150,90 L100,114 M170,90 L190,114 M350,90 L330,114 M370,90 L420,114" class="ln"/>
 <text x="490" y="29" class="small">= n</text><text x="490" y="81" class="small">= n</text><text x="490" y="133" class="small">= n</text>
 <text x="260" y="175" text-anchor="middle" class="small">2T(n/2)+n: har level ka total kaam n, levels = log n → n log n</text>
</svg></div>`
    }
  ],
  formulas: [
    '<b>1 &lt; log n &lt; √n &lt; n &lt; n log n &lt; n² &lt; 2ⁿ &lt; n! &lt; nⁿ</b>',
    'Loop var +1 → n; ×2 → log n; square → log log n. Nested → multiply, sequential → add.',
    '1+2+...+n = n(n+1)/2 = O(n²). 1+2+4+...+n = 2n-1 = O(n). log 1 + ... + log n = log n! = Θ(n log n).',
    'T(n)=T(n/2)+1 → log n; 2T(n/2)+n → n log n; T(n-1)+n → n²; 2T(n/2)+1 → n; 2T(n-1)+1 → 2ⁿ.',
    'Master: n^(log_b a) vs f(n). Bada jeetta hai, barabar ho toh × log n.',
    'Do functions compare karne ho toh dono ka log lo.'
  ],
  traps: [
    '2^(n+1) = 2·2ⁿ = O(2ⁿ) ✔, par 2^(2n) = 4ⁿ ≠ O(2ⁿ) ✘.',
    'log(n²) = 2 log n = Θ(log n), par (log n)² bada hai log n se.',
    'Big-O sirf upper bound hai: n = O(n²) bhi sahi hai (loose bound).',
    'Andar wala loop <code>range(i)</code> ho toh bhi total O(n²) hi hai (n²/2 → constant hatao).',
    'Base of log matter nahi karta Big-O mein: log₂n aur log₁₀n same order ke hain.'
  ],
  questions: [
    {
      type: 'mcq', level: 'Easy',
      q: `Is code ki time complexity kya hai?<pre><code>for i in range(n):
    j = 1
    while j &lt; n:
        j = j * 2</code></pre>`,
      options: ['O(n)', 'O(log n)', 'O(n log n)', 'O(n²)'],
      answer: 2,
      think: ['Bahar ka loop kitni baar? n.', 'Andar j double ho raha hai → log n baar.', 'Nested → multiply.'],
      steps: ['Outer: n iterations', 'Inner: j = 1,2,4,...,< n → ~log₂n iterations', 'Total = n × log n = O(n log n)'],
      trick: '×2 dikha → log n. Nested → guna karo.'
    },
    {
      type: 'nat', level: 'Easy',
      q: `<pre><code>i = 1
count = 0
while i &lt; 1000:
    i = i * 3
    count += 1
print(count)</code></pre>Output kya hoga?`,
      answer: 7,
      think: ['i teen-teen guna badh raha hai: 1, 3, 9, 27...', 'Gino kitni baar condition i < 1000 sach thi.'],
      steps: ['i ki values loop ke shuru mein: 1, 3, 9, 27, 81, 243, 729 → saari < 1000 → 7 baar loop chala', 'Ab i = 2187, condition false', 'count = 7'],
      trick: 'Answer = ⌈log₃1000⌉ = 7 (kyunki 3⁶=729 < 1000 ≤ 3⁷). Exact count chahiye toh list likh do, safe rehta hai.'
    },
    {
      type: 'nat', level: 'Easy',
      q: `n = 10 ho toh <code>x += 1</code> kitni baar chalega?<pre><code>x = 0
for i in range(n):
    for j in range(i):
        x += 1</code></pre>`,
      answer: 45,
      think: ['Andar ka loop i baar chalta hai, i = 0 se 9.', 'Total = 0+1+2+...+9.'],
      steps: ['Sum = 0+1+...+(n-1) = n(n-1)/2', '= 10 × 9 / 2 = 45'],
      trick: 'range(i) wala nested loop → n(n-1)/2. range(i+1) hota → n(n+1)/2.'
    },
    {
      type: 'msq', level: 'Medium',
      q: 'Kaun se statements <b>sahi</b> hain?',
      options: ['n² = O(n³)', '2^(n+1) = O(2ⁿ)', '2^(2n) = O(2ⁿ)', 'log(n²) = Θ(log n)'],
      answer: [0, 1, 3],
      think: ['O matlab "isse zyada nahi badhta".', 'Har option ko simplify karo.'],
      steps: ['A: n² n³ se slow badhta hai → sahi', 'B: 2^(n+1) = 2·2ⁿ, constant 2 hata do → sahi', 'C: 2^(2n) = 4ⁿ, ratio 4ⁿ/2ⁿ = 2ⁿ → infinity → galat', 'D: log n² = 2 log n → sahi'],
      trick: 'Exponent ke andar ka constant (2n) matter karta hai, bahar ka (2·2ⁿ) nahi.'
    },
    {
      type: 'mcq', level: 'Medium',
      q: 'T(n) = 2T(n/2) + n, T(1) = 1. Toh T(n) = ?',
      options: ['Θ(n)', 'Θ(n log n)', 'Θ(n²)', 'Θ(log n)'],
      answer: 1,
      think: ['Pehchano: yeh merge sort ki recurrence hai.', 'Ya Master theorem: a=2, b=2 → n^(log₂2) = n, f(n) = n → barabar.'],
      steps: ['n^(log_b a) = n¹ = n', 'f(n) = n → dono barabar → case 2', 'T(n) = Θ(n log n)'],
      trick: 'Har level par kaam n, levels log n → n log n. Tree draw karke dekho.'
    },
    {
      type: 'mcq', level: 'Hard',
      q: 'Inhe badhte order (slowest growth pehle) mein lagao: f1 = n^(log n), f2 = 2ⁿ, f3 = n¹⁰, f4 = n!',
      options: ['f3, f1, f2, f4', 'f1, f3, f2, f4', 'f3, f2, f1, f4', 'f3, f1, f4, f2'],
      answer: 0,
      think: ['Sabka log le lo, phir compare karna aasaan hai.'],
      steps: ['log f3 = 10 log n', 'log f1 = (log n)²', 'log f2 = n (base 2)', 'log f4 = log n! ≈ n log n', 'Order: 10 log n < (log n)² < n < n log n → f3, f1, f2, f4'],
      trick: '"Log le lo, ladai khatam." Polynomial < n^(log n) < exponential < factorial.'
    },
    {
      type: 'mcq', level: 'Medium',
      q: `Complexity?<pre><code>i = 2
while i &lt; n:
    i = i * i</code></pre>`,
      options: ['O(log n)', 'O(log log n)', 'O(√n)', 'O(n)'],
      answer: 1,
      think: ['i square ho raha hai: 2, 4, 16, 256, 65536...', 'i = 2^(2^k). Kab n tak pahunchega?'],
      steps: ['k steps ke baad i = 2^(2^k)', '2^(2^k) ≥ n → 2^k ≥ log n → k ≥ log log n', 'O(log log n)'],
      trick: '+1 → n, ×2 → log n, square → log log n.'
    }
  ]
});
