addTopic({
  id: 'merge-quick', subject: 'dsa', order: 10, group: 'Searching & Sorting', emoji: '✂️',
  title: 'Divide & Conquer: Merge Sort & Quick Sort',
  tagline: 'Bada kaam todo, chhote kaam karo, phir jodo',
  story: `<p>Beta, ek raja ke paas 1000 sainik the, unhe height ke order mein lagaana tha. Raja ne socha, "Main akela kyun karoon?" Usne fauj ko <b>do hisson</b> mein baanta, do senapatiyon ko diya. Senapatiyon ne bhi aadha-aadha karke aage diya... jab tak har tukdi mein <b>sirf 1 sainik</b> bacha (jo apne aap sorted hai!). Phir wapas aate waqt har senapati ne apni do sorted tukdiyon ko <b>jod</b> (merge) diya.</p>
  <p>Yahi hai <b>Divide &amp; Conquer</b>: <b>todo (divide)</b>, <b>jeeto (conquer: chhote hisse solve karo)</b>, <b>jodo (combine)</b>. Merge sort mein jodne mein mehnat hai; Quick sort mein todne mein.</p>`,
  sections: [
    {
      title: 'Merge Sort: aadha-aadha karo, phir sorted jodo',
      html: `<div class="diagram"><svg viewBox="0 0 560 300">
 <rect x="150" y="10" width="260" height="30" rx="6" class="box-s"/><text x="280" y="30" text-anchor="middle">38 27 43 3 9 82 10 1</text>
 <rect x="60" y="60" width="160" height="30" rx="6" class="box-s"/><text x="140" y="80" text-anchor="middle">38 27 43 3</text>
 <rect x="340" y="60" width="160" height="30" rx="6" class="box-s"/><text x="420" y="80" text-anchor="middle">9 82 10 1</text>
 <rect x="20" y="110" width="90" height="30" rx="6" class="box-s"/><text x="65" y="130" text-anchor="middle">38 27</text>
 <rect x="160" y="110" width="90" height="30" rx="6" class="box-s"/><text x="205" y="130" text-anchor="middle">43 3</text>
 <rect x="310" y="110" width="90" height="30" rx="6" class="box-s"/><text x="355" y="130" text-anchor="middle">9 82</text>
 <rect x="450" y="110" width="90" height="30" rx="6" class="box-s"/><text x="495" y="130" text-anchor="middle">10 1</text>
 <text x="280" y="160" text-anchor="middle" class="small">↓ todte gaye (divide)  ·  ab jodna shuru (merge) ↓</text>
 <rect x="20" y="170" width="90" height="30" rx="6" class="box-a"/><text x="65" y="190" text-anchor="middle">27 38</text>
 <rect x="160" y="170" width="90" height="30" rx="6" class="box-a"/><text x="205" y="190" text-anchor="middle">3 43</text>
 <rect x="310" y="170" width="90" height="30" rx="6" class="box-a"/><text x="355" y="190" text-anchor="middle">9 82</text>
 <rect x="450" y="170" width="90" height="30" rx="6" class="box-a"/><text x="495" y="190" text-anchor="middle">1 10</text>
 <rect x="60" y="215" width="160" height="30" rx="6" class="box-a"/><text x="140" y="235" text-anchor="middle">3 27 38 43</text>
 <rect x="340" y="215" width="160" height="30" rx="6" class="box-a"/><text x="420" y="235" text-anchor="middle">1 9 10 82</text>
 <rect x="150" y="260" width="260" height="30" rx="6" class="box-g"/><text x="280" y="280" text-anchor="middle" font-weight="700">1 3 9 10 27 38 43 82</text>
 <path d="M240,40 L150,60 M320,40 L410,60 M120,90 L70,110 M160,90 L200,110 M400,90 L360,110 M440,90 L490,110" class="ln"/>
</svg><div class="cap">Upar: todna. Neeche: do sorted hisson ko jodna. log₂8 = 3 levels.</div></div>
<pre><code>def merge_sort(a):
    if len(a) &lt;= 1:
        return a
    mid = len(a) // 2
    L = merge_sort(a[:mid])
    R = merge_sort(a[mid:])
    return merge(L, R)

def merge(L, R):
    out, i, j = [], 0, 0
    while i &lt; len(L) and j &lt; len(R):
        if L[i] &lt;= R[j]:          # &lt;= se stable rehta hai
            out.append(L[i]); i += 1
        else:
            out.append(R[j]); j += 1
    out += L[i:] + R[j:]           # jo bacha, chipka do
    return out</code></pre>
<div class="remember">Do sorted lists (size m aur n) merge karne mein: <b>max comparisons = m + n − 1</b>, <b>min = min(m, n)</b> (jab ek list poori doosri se chhoti ho).</div>
<ul><li>T(n) = 2T(n/2) + n → <b>Θ(n log n)</b> best, average, worst, teeno mein!</li>
<li>Extra space <b>O(n)</b> (in-place nahi). <b>Stable ✔</b>.</li>
<li>Linked list sort karne ke liye best (random access nahi chahiye). External sorting (badi files) mein bhi.</li></ul>`
    },
    {
      title: 'Quick Sort: pivot chuno, chhote left, bade right',
      html: `<p>Ek element chuno: <b>pivot</b>. Array ko aise rearrange karo ki pivot se chhote left mein, bade right mein, aur pivot apni <b>final</b> jagah par. Isko <b>partition</b> kehte hain. Phir left aur right ko alag se quick sort karo. Jodne ki zaroorat hi nahi!</p>
<pre><code>def partition(a, lo, hi):          # Lomuto: pivot = aakhri element
    p = a[hi]
    i = lo - 1                     # i = "chhoton ki deewar"
    for j in range(lo, hi):
        if a[j] &lt;= p:
            i += 1
            a[i], a[j] = a[j], a[i]
    a[i + 1], a[hi] = a[hi], a[i + 1]
    return i + 1                   # pivot ki final jagah

def quick_sort(a, lo, hi):
    if lo &lt; hi:
        q = partition(a, lo, hi)
        quick_sort(a, lo, q - 1)
        quick_sort(a, q + 1, hi)</code></pre>
<div class="stepper" data-id="part"></div>`
    },
    {
      title: 'Quick sort ka best, average, worst case',
      html: `<div class="tablewrap"><table class="t">
<tr><th>Case</th><th>Kab hota hai</th><th>Recurrence</th><th>Time</th></tr>
<tr><td>Best</td><td>Pivot hamesha beech mein (aadha-aadha)</td><td>2T(n/2) + n</td><td>O(n log n)</td></tr>
<tr><td>Average</td><td>Random input</td><td>~1.39 n log n</td><td>O(n log n)</td></tr>
<tr><td>Worst</td><td>Pivot hamesha sabse chhota/bada. Jaise <b>sorted ya ulta sorted</b> array + first/last pivot, ya <b>saare barabar</b> (Lomuto)</td><td>T(n−1) + n</td><td><b>O(n²)</b></td></tr>
</table></div>
<div class="kid">Agar pivot hamesha 1:9 ke ratio mein baante (ya koi bhi fixed ratio), toh bhi O(n log n) hi hai! Bas log ka base badalta hai. Worst tab hai jab ek taraf <b>0</b> element jaaye.</div>
<ul><li>In-place ✔ (sirf recursion stack: avg O(log n), worst O(n)). <b>Stable ✘</b>.</li>
<li>Worst se bachne ke liye: <b>random pivot</b> ya median-of-three.</li>
<li>Practice mein bahut tez (cache-friendly, chhota constant).</li></ul>
<h3>Merge vs Quick: ek nazar</h3>
<div class="tablewrap"><table class="t">
<tr><th></th><th>Merge Sort</th><th>Quick Sort</th></tr>
<tr><td>Mehnat kahan</td><td>Combine (merge)</td><td>Divide (partition)</td></tr>
<tr><td>Worst</td><td>n log n</td><td>n²</td></tr>
<tr><td>Extra space</td><td>O(n)</td><td>O(log n) stack</td></tr>
<tr><td>Stable</td><td>✔</td><td>✘</td></tr>
</table></div>
<p>Python ka <code>sorted()</code> / <code>list.sort()</code> = <b>Timsort</b> (merge + insertion ka mixture): O(n log n), stable.</p>`
    }
  ],
  steppers: {
    part: {
      title: 'Lomuto partition: [7, 2, 1, 8, 6, 3, 5, 4], pivot = 4 (laal border)',
      frames: [
        { arr: [7, 2, 1, 8, 6, 3, 5, 4], pivot: 7, note: 'pivot = 4, i = −1 (abhi koi chhota nahi mila)' },
        { arr: [7, 2, 1, 8, 6, 3, 5, 4], pivot: 7, hl: [0], note: 'j=0: 7 &gt; 4 → kuch nahi' },
        { arr: [2, 7, 1, 8, 6, 3, 5, 4], pivot: 7, hl: [0, 1], done: [0], note: 'j=1: 2 ≤ 4 → i=0, swap a[0]↔a[1]' },
        { arr: [2, 1, 7, 8, 6, 3, 5, 4], pivot: 7, hl: [1, 2], done: [0, 1], note: 'j=2: 1 ≤ 4 → i=1, swap a[1]↔a[2]' },
        { arr: [2, 1, 7, 8, 6, 3, 5, 4], pivot: 7, hl: [3, 4], done: [0, 1], note: 'j=3: 8 &gt; 4, j=4: 6 &gt; 4 → kuch nahi' },
        { arr: [2, 1, 3, 8, 6, 7, 5, 4], pivot: 7, hl: [2, 5], done: [0, 1, 2], note: 'j=5: 3 ≤ 4 → i=2, swap a[2]↔a[5]' },
        { arr: [2, 1, 3, 8, 6, 7, 5, 4], pivot: 7, hl: [6], done: [0, 1, 2], note: 'j=6: 5 &gt; 4 → kuch nahi' },
        { arr: [2, 1, 3, 4, 6, 7, 5, 8], pivot: 3, done: [3], note: 'Aakhir: swap a[i+1]=a[3] ↔ pivot. <b>4 apni final jagah (index 3) par!</b> Left mein sab ≤ 4, right mein sab &gt; 4.' }
      ]
    }
  },
  formulas: [
    'Merge sort: <b>Θ(n log n)</b> har case, space O(n), stable.',
    'Merge (m, n): max comparisons <b>m + n − 1</b>, min <b>min(m, n)</b>.',
    'Merge sort mein merge calls = n − 1, levels = log₂n.',
    'Quick sort: best/avg O(n log n), <b>worst O(n²)</b> (sorted input + first/last pivot).',
    'Koi bhi fixed ratio split (1:9) → phir bhi O(n log n).',
    'Partition ke baad pivot apni <b>final sorted position</b> par hota hai.',
    'Stable: Merge ✔, Quick ✘. In-place: Quick ✔, Merge ✘.'
  ],
  traps: [
    'Quick sort ka worst case <b>sorted</b> input par aata hai (random input par nahi).',
    'Merge sort ka best case bhi n log n hai (insertion sort jaisa O(n) nahi).',
    'Partition question mein pivot <b>kaunsa</b> hai (first/last) aur scheme (Lomuto/Hoare) dhyan se padho.',
    'Saare elements barabar → Lomuto quicksort O(n²).'
  ],
  questions: [
    {
      type: 'nat', level: 'Easy',
      q: 'Do sorted lists, size 5 aur 7, ko merge karne mein <b>worst case</b> mein kitne comparisons lagenge?',
      answer: 11,
      think: ['Har comparison ke baad ek element output mein jaata hai.', 'Worst: jab dono lists aakhir tak chalti rahein.'],
      steps: ['Total elements = 12', 'Aakhri element bina comparison ke chala jaata hai', 'Max = m + n − 1 = 11'],
      trick: 'Worst = m + n − 1, Best = min(m, n).'
    },
    {
      type: 'nat', level: 'Easy',
      q: 'Do sorted lists, size 4 aur 6, ko merge karne mein <b>kam se kam</b> kitne comparisons lagenge?',
      answer: 4,
      think: ['Best case: chhoti list ke saare elements doosri list ke pehle element se bhi chhote.'],
      steps: ['Jaise [1,2,3,4] aur [10..15]', 'Har chhota element 10 se compare → 4 comparisons', 'Chhoti list khatam, baaki chipka do'],
      trick: 'Best = min(m, n).'
    },
    {
      type: 'mcq', level: 'Medium',
      q: 'Lomuto partition (pivot = aakhri element) [7, 2, 1, 8, 6, 3, 5, 4] par chalaya. Partition ke baad array?',
      options: ['[2, 1, 3, 4, 6, 7, 5, 8]', '[1, 2, 3, 4, 5, 6, 7, 8]', '[2, 1, 3, 4, 8, 6, 7, 5]', '[3, 2, 1, 4, 7, 8, 6, 5]'],
      answer: 0,
      think: ['i = chhoton ki deewar. Har a[j] ≤ pivot par i++ aur swap.', 'Aakhir mein pivot ko i+1 par.'],
      steps: ['j=1 (2): swap → [2,7,1,8,6,3,5,4]', 'j=2 (1): swap → [2,1,7,8,6,3,5,4]', 'j=5 (3): swap a[2]↔a[5] → [2,1,3,8,6,7,5,4]', 'Final: a[3]↔a[7] → [2,1,3,4,6,7,5,8]'],
      trick: 'Option B poora sorted hai, woh partition nahi ho sakta (sirf ek pass). Elimination se bhi jaldi pahunchoge.'
    },
    {
      type: 'mcq', level: 'Easy',
      q: 'Quick sort (pivot = pehla element) kis input par <b>sabse slow</b> chalta hai?',
      options: ['Random array', 'Pehle se sorted array', 'Saare alag numbers', 'Aadha sorted, aadha random'],
      answer: 1,
      think: ['Worst = har baar pivot sabse chhota/bada → ek taraf 0 elements.'],
      steps: ['Sorted array mein pehla element = minimum', 'Partition: left 0, right n−1', 'T(n) = T(n−1) + n = O(n²)'],
      trick: '"Sorted + first/last pivot" = quick sort ka dushman.'
    },
    {
      type: 'nat', level: 'Medium',
      q: '8 elements par top-down merge sort chalaya. <code>merge()</code> function kitni baar call hoga?',
      answer: 7,
      think: ['Har merge do tukdon ko ek karta hai. 8 tukdon (single elements) se 1 banana hai.'],
      steps: ['Level 1: 4 merges (8 → 4 pairs)', 'Level 2: 2 merges', 'Level 3: 1 merge', 'Total = 7 = n − 1'],
      trick: 'Har merge tukdon ki ginti 1 kam karta hai. n se 1 tak → n − 1 merges.'
    },
    {
      type: 'mcq', level: 'Hard',
      q: 'Quick sort mein pivot hamesha array ko <b>1 : 9</b> ke ratio mein baant-ta hai. Time complexity?',
      options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(n² log n)'],
      answer: 1,
      think: ['T(n) = T(n/10) + T(9n/10) + n.', 'Recursion tree mein har level ka kaam ≤ n, depth kitni?'],
      steps: ['Har level par total kaam ≤ n', 'Sabse lamba raasta: n → 9n/10 → 81n/100 ... depth = log_(10/9) n = O(log n)', 'Total = O(n log n)'],
      trick: 'Koi bhi <b>constant ratio</b> split = n log n. Worst sirf tab jab ek taraf constant (0 ya 1) elements.'
    },
    {
      type: 'msq', level: 'Medium',
      q: 'Kaun se statements sahi hain?',
      options: ['Merge sort worst case mein O(n log n) hai', 'Merge sort in-place hai (O(1) extra space)', 'Merge sort stable hai', 'Quick sort average case mein O(n log n) hai'],
      answer: [0, 2, 3],
      think: ['Merge aur Quick ki table yaad karo.'],
      steps: ['A ✔', 'B ✘ merge ke liye O(n) extra array chahiye', 'C ✔ (L[i] &lt;= R[j] par left pehle)', 'D ✔'],
      trick: 'Merge: "har case n log n, par jagah khaata hai". Quick: "jagah nahi khaata, par worst mein n²".'
    },
    {
      type: 'nat', level: 'Easy',
      q: '16 elements ke merge sort mein recursion tree ke kitne <b>merge levels</b> honge?',
      answer: 4,
      think: ['Har level par tukdon ka size dugna hota hai: 1 → 2 → 4 → 8 → 16.'],
      steps: ['log₂16 = 4'],
      trick: 'Levels = log₂n, har level par kaam n → total n log n.'
    }
  ]
});
