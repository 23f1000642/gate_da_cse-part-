addTopic({
  id: 'searching', subject: 'dsa', order: 8, group: 'Searching & Sorting', emoji: '🔍',
  title: 'Linear Search & Binary Search',
  tagline: 'Ek-ek karke dhoondho, ya dictionary ki tarah beech se kholo',
  story: `<p>Beta, tumhe dictionary mein "Mango" dhoondhna hai. Kya tum pehle page se ek-ek shabd padhoge? Nahi na! Tum beech se kholte ho: "P" aaya, Mango toh pehle hai, toh baayein aadha. Phir uska beech... Har baar aadhi dictionary <b>phenk</b> dete ho.</p>
  <p>Pehla tareeka <b>Linear Search</b> hai (kisi bhi list par chalega, par dheema). Doosra <b>Binary Search</b> (sirf <b>sorted</b> list par, par bijli ki tarah tez). 10 lakh shabdon mein linear 10 lakh baar dekh sakta hai, binary sirf <b>20 baar</b>!</p>`,
  sections: [
    {
      title: 'Linear Search',
      html: `<pre><code>def linear_search(a, x):
    for i in range(len(a)):
        if a[i] == x:
            return i
    return -1</code></pre>
<div class="tablewrap"><table class="t">
<tr><th>Case</th><th>Comparisons</th></tr>
<tr><td>Best (pehla hi mil gaya)</td><td>1 → O(1)</td></tr>
<tr><td>Worst (aakhri ya nahi mila)</td><td>n → O(n)</td></tr>
<tr><td>Average (key mile, har jagah barabar chance)</td><td>(1+2+...+n)/n = <b>(n+1)/2</b></td></tr>
</table></div>
<div class="kid">Linear search ka fayda: sorting nahi chahiye, linked list par bhi chalta hai. Nuksaan: dheema.</div>`
    },
    {
      title: 'Binary Search: har baar aadha phenko',
      html: `<p>Shart: <b>array sorted</b> ho aur kisi bhi index par seedha ja sako (random access).</p>
<pre><code>def binary_search(a, x):
    low, high = 0, len(a) - 1
    while low &lt;= high:              # &lt;= zaroori!
        mid = (low + high) // 2
        if a[mid] == x:
            return mid
        elif a[mid] &lt; x:
            low = mid + 1              # left aadha phenko
        else:
            high = mid - 1             # right aadha phenko
    return -1</code></pre>
<div class="stepper" data-id="bs"></div>
<div class="remember">Har step mein size aadha: n → n/2 → n/4 → ... → 1. Steps = log₂n. <b>Max comparisons = ⌊log₂n⌋ + 1</b>. Recurrence: T(n) = T(n/2) + 1 = O(log n).</div>
<div class="tablewrap"><table class="t">
<tr><th>n</th><th>Linear (worst)</th><th>Binary (worst)</th></tr>
<tr><td>16</td><td>16</td><td>5</td></tr>
<tr><td>1,000</td><td>1,000</td><td>10</td></tr>
<tr><td>10,00,000</td><td>10,00,000</td><td>20</td></tr>
</table></div>`
    },
    {
      title: 'Binary search ka decision tree',
      html: `<p>Binary search ke saare possible raaston ko tree mein dikha sakte hain. Root = pehla mid. Har comparison ek level neeche. 7 elements [10, 20, 30, 40, 50, 60, 70]:</p>
${drawGraph([['40', 260, 30], ['20', 150, 90], ['60', 370, 90], ['10', 95, 150], ['30', 205, 150], ['50', 315, 150], ['70', 425, 150]], [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]], 520, 180, 'Kisi bhi element tak max 3 comparisons (height + 1). 50 dhoondhne mein: 40, 60, 50.')}
<p>Isse average bhi nikaal sakte ho: (1×1 + 2×2 + 3×4) / 7 = 17/7 ≈ 2.43 comparisons (successful search).</p>`
    },
    {
      title: 'Variants jo GATE mein aate hain',
      html: `<h3>Pehli occurrence (duplicates ho toh)</h3>
<pre><code>def first(a, x):
    lo, hi, ans = 0, len(a) - 1, -1
    while lo &lt;= hi:
        mid = (lo + hi) // 2
        if a[mid] == x:
            ans = mid
            hi = mid - 1     # mil gaya, par left mein aur ho sakta hai
        elif a[mid] &lt; x:
            lo = mid + 1
        else:
            hi = mid - 1
    return ans</code></pre>
<p>x ki <b>ginti</b> = last(x) − first(x) + 1, O(log n) mein.</p>
<h3>Python ka bisect</h3>
<pre><code>import bisect
a = [1, 2, 2, 2, 5]
bisect.bisect_left(a, 2)   # 1  (pehli jagah jahan 2 daal sakte)
bisect.bisect_right(a, 2)  # 4  (aakhri 2 ke baad)
# count of 2 = 4 - 1 = 3</code></pre>
<div class="kid">Binary search sirf "number dhoondhna" nahi hai. Jahan bhi answer ek <b>sorted / monotonic</b> range mein ho (jaise "sabse chhota x jiske liye condition true"), wahan aadha-aadha karke dhoondh sakte ho.</div>`
    }
  ],
  steppers: {
    bs: {
      title: '[3, 8, 15, 21, 30, 42, 57, 63, 77] mein 63 dhoondho',
      frames: [
        { arr: [3, 8, 15, 21, 30, 42, 57, 63, 77], note: 'low = 0, high = 8' },
        { arr: [3, 8, 15, 21, 30, 42, 57, 63, 77], hl: [4], note: 'mid = (0+8)//2 = 4, a[4] = 30 &lt; 63 → low = 5 (left aadha phenk diya)' },
        { arr: [3, 8, 15, 21, 30, 42, 57, 63, 77], dim: [0, 1, 2, 3, 4], hl: [6], note: 'low=5, high=8, mid = 6, a[6] = 57 &lt; 63 → low = 7' },
        { arr: [3, 8, 15, 21, 30, 42, 57, 63, 77], dim: [0, 1, 2, 3, 4, 5, 6], hl: [7], note: 'low=7, high=8, mid = 7, a[7] = 63 → <b>mil gaya!</b> Sirf 3 comparisons.' },
        { arr: [3, 8, 15, 21, 30, 42, 57, 63, 77], done: [7], dim: [0, 1, 2, 3, 4, 5, 6, 8], note: 'Answer: index 7. Linear search ko 8 comparisons lagte.' }
      ]
    }
  },
  formulas: [
    'Linear: best 1, worst n, average (successful) <b>(n+1)/2</b>. O(n).',
    'Binary: sirf <b>sorted + random access</b>. O(log n). Max comparisons = <b>⌊log₂n⌋ + 1</b>.',
    'mid = (low + high) // 2. Loop <b>while low &lt;= high</b>. Updates: mid+1 / mid−1.',
    'Binary search recurrence T(n) = T(n/2) + 1.',
    'Count of x in sorted array = last − first + 1 (dono binary search se).',
    'bisect_left = pehli position ≥ x, bisect_right = pehli position &gt; x.'
  ],
  traps: [
    '<code>while low &lt; high</code> likha (with high = n−1, return inside) toh aakhri bacha element check nahi hoga.',
    '<code>low = mid</code> (bina +1) likha toh infinite loop ho sakta hai.',
    'Linked list par binary search O(n) hai (middle tak pahunchna hi O(n)).',
    'Unsorted array par binary search galat answer de sakta hai.',
    'Comparisons count karte waqt question ki definition dekho: "==" aur "&lt;" ko 1 gina ya 2?'
  ],
  questions: []
});
