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
  questions: []
});
