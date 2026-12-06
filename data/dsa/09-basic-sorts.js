addTopic({
  id: 'basic-sorts', subject: 'dsa', order: 9, group: 'Searching & Sorting', emoji: '🃏',
  title: 'Selection, Bubble & Insertion Sort',
  tagline: 'Teen seedhe-saade O(n²) sorts: kaun kab achha hai',
  story: `<p>Beta, teen kahaniyan suno.</p>
  <p><b>1. Selection:</b> PT teacher ko bachchon ko height ke order mein lagana hai. Woh poori line mein sabse <b>chhota</b> bachcha dhoondhte hain aur use sabse aage khada karte hain. Phir baaki mein se sabse chhota, doosre number par. Aise hi.</p>
  <p><b>2. Bubble:</b> Paani mein bulbule. Bada bulbula dheere-dheere <b>upar aa jaata hai</b>. Har round mein padosi aapas mein compare karte hain, bada aage khisak jaata hai, aur sabse bada aakhir tak "tair" jaata hai.</p>
  <p><b>3. Insertion:</b> Taash khelte ho? Haath mein patte sorted rakhte ho, naya patta aaya toh use <b>sahi jagah ghusa</b> dete ho, bade patte thoda khisak jaate hain.</p>`,
  sections: [
    {
      title: 'Selection Sort: sabse chhota chuno, aage rakho',
      html: `<pre><code>def selection_sort(a):
    n = len(a)
    for i in range(n - 1):
        m = i
        for j in range(i + 1, n):     # baaki mein minimum dhoondho
            if a[j] &lt; a[m]:
                m = j
        a[i], a[m] = a[m], a[i]       # ek swap per pass</code></pre>
<div class="stepper" data-id="sel"></div>
<ul><li>Comparisons <b>hamesha</b> n(n−1)/2, chahe array pehle se sorted ho. Best = worst = <b>Θ(n²)</b>.</li>
<li>Swaps max <b>n − 1</b> (sabse kam swaps wala sort!). Jab swap mehenga ho (bade records), tab achha.</li>
<li><b>Stable nahi</b> (lambi doori ka swap barabar values ka order bigaad sakta hai). In-place hai.</li></ul>`
    },
    {
      title: 'Bubble Sort: padosiyon ko compare karo, bada aage',
      html: `<pre><code>def bubble_sort(a):
    n = len(a)
    for i in range(n - 1):
        swapped = False
        for j in range(n - 1 - i):    # aakhri i pehle se sahi jagah
            if a[j] &gt; a[j + 1]:
                a[j], a[j + 1] = a[j + 1], a[j]
                swapped = True
        if not swapped:               # koi swap nahi = sorted, ruk jao
            break</code></pre>
<div class="stepper" data-id="bub"></div>
<ul><li>Har pass ke baad sabse bada bacha hua element <b>aakhir</b> mein pahunch jaata hai.</li>
<li>Worst/average <b>O(n²)</b>. Best (sorted + swapped flag) <b>O(n)</b>: ek pass, koi swap nahi.</li>
<li><b>Swaps = inversions</b> ki ginti. Stable ✔ (barabar ho toh swap nahi karte). In-place ✔.</li></ul>
<div class="kid"><b>Inversion</b> = ek jodi (i, j) jahan i &lt; j par a[i] &gt; a[j], yaani "ulti jodi". [3, 1, 2] mein (3,1) aur (3,2) → 2 inversions. Har adjacent swap exactly ek inversion theek karta hai!</div>`
    },
    {
      title: 'Insertion Sort: taash ke patte',
      html: `<pre><code>def insertion_sort(a):
    for i in range(1, len(a)):
        key = a[i]                    # naya patta
        j = i - 1
        while j &gt;= 0 and a[j] &gt; key:  # bade patte ek jagah right khiskao
            a[j + 1] = a[j]
            j -= 1
        a[j + 1] = key                # sahi jagah ghusa do</code></pre>
<div class="stepper" data-id="ins"></div>
<ul><li>Best (pehle se sorted) <b>O(n)</b>: har patta pehle se sahi jagah. Worst (ulta sorted) <b>O(n²)</b>.</li>
<li>Shifts (khiskaana) = <b>inversions</b>. Time = O(n + inversions). Isliye <b>almost sorted</b> data par sabse tez.</li>
<li>Stable ✔, in-place ✔, <b>online</b> ✔ (data aate-aate sort kar sakta hai).</li>
<li>Binary search se sahi jagah dhoondho toh comparisons O(n log n), par shifting abhi bhi O(n²).</li></ul>`
    },
    {
      title: 'Teeno ki comparison table (GATE ki jaan)',
      html: `<div class="tablewrap"><table class="t">
<tr><th></th><th>Best</th><th>Average</th><th>Worst</th><th>Swaps (worst)</th><th>Stable?</th><th>In-place?</th></tr>
<tr><td><b>Selection</b></td><td>n²</td><td>n²</td><td>n²</td><td><b>O(n)</b></td><td>✘</td><td>✔</td></tr>
<tr><td><b>Bubble</b> (with flag)</td><td><b>n</b></td><td>n²</td><td>n²</td><td>O(n²)</td><td>✔</td><td>✔</td></tr>
<tr><td><b>Insertion</b></td><td><b>n</b></td><td>n²</td><td>n²</td><td>O(n²) shifts</td><td>✔</td><td>✔</td></tr>
</table></div>
<div class="remember"><b>Stable</b> = barabar values apna purana order nahi badalti. Jaise do bachchon ke same marks: jo list mein pehle tha, sorted list mein bhi pehle. Yaad karne ka jugaad: "<b>Selection</b> chunav hai, chunav mein koi stable nahi rehta" 😄</div>`
    }
  ],
  steppers: {
    sel: {
      title: 'Selection sort: [29, 10, 14, 37, 13]',
      frames: [
        { arr: [29, 10, 14, 37, 13], note: 'Shuru.' },
        { arr: [29, 10, 14, 37, 13], hl: [0, 1], note: 'Pass 1: minimum = 10 (index 1). Index 0 se swap.' },
        { arr: [10, 29, 14, 37, 13], done: [0], hl: [1, 4], note: 'Pass 2: baaki [29,14,37,13] ka minimum = 13 (index 4). Index 1 se swap.' },
        { arr: [10, 13, 14, 37, 29], done: [0, 1], hl: [2], note: 'Pass 3: minimum = 14, apni jagah par hi hai.' },
        { arr: [10, 13, 14, 37, 29], done: [0, 1, 2], hl: [3, 4], note: 'Pass 4: [37, 29] ka minimum 29 → swap.' },
        { arr: [10, 13, 14, 29, 37], done: [0, 1, 2, 3, 4], note: 'Sorted! 4 passes, max 4 swaps.' }
      ]
    },
    bub: {
      title: 'Bubble sort pass 1: [5, 1, 4, 2, 8]',
      frames: [
        { arr: [5, 1, 4, 2, 8], hl: [0, 1], note: '5 &gt; 1 → swap' },
        { arr: [1, 5, 4, 2, 8], hl: [1, 2], note: '5 &gt; 4 → swap' },
        { arr: [1, 4, 5, 2, 8], hl: [2, 3], note: '5 &gt; 2 → swap' },
        { arr: [1, 4, 2, 5, 8], hl: [3, 4], note: '5 &lt; 8 → koi swap nahi' },
        { arr: [1, 4, 2, 5, 8], done: [4], note: 'Pass 1 khatam: 8 (sabse bada) aakhir mein. Pass 2 mein 4 aur 2 swap honge.' },
        { arr: [1, 2, 4, 5, 8], done: [0, 1, 2, 3, 4], note: 'Pass 2 ke baad sorted. Pass 3 mein koi swap nahi → ruk gaye. Total swaps = 4 = inversions.' }
      ]
    },
    ins: {
      title: 'Insertion sort: [4, 3, 2, 10, 12, 1]',
      frames: [
        { arr: [4, 3, 2, 10, 12, 1], done: [0], note: '[4] akela sorted hai.' },
        { arr: [3, 4, 2, 10, 12, 1], done: [0, 1], hl: [0], note: 'key=3: 4 khiska, 3 aage → [3,4]' },
        { arr: [2, 3, 4, 10, 12, 1], done: [0, 1, 2], hl: [0], note: 'key=2: 4, 3 khiske → [2,3,4]' },
        { arr: [2, 3, 4, 10, 12, 1], done: [0, 1, 2, 3], hl: [3], note: 'key=10: 4 se bada, wahin raho (sirf 1 comparison)' },
        { arr: [2, 3, 4, 10, 12, 1], done: [0, 1, 2, 3, 4], hl: [4], note: 'key=12: wahin' },
        { arr: [1, 2, 3, 4, 10, 12], done: [0, 1, 2, 3, 4, 5], hl: [0], note: 'key=1: sab 5 khiske, 1 sabse aage. Sorted!' }
      ]
    }
  },
  formulas: [
    'Teeno worst case <b>O(n²)</b>, comparisons max <b>n(n−1)/2</b>.',
    'Selection: comparisons hamesha n(n−1)/2, swaps ≤ <b>n−1</b>. Not stable.',
    'Bubble (flag ke saath) aur Insertion: <b>best O(n)</b> sorted input par.',
    '<b>Bubble swaps = Insertion shifts = inversions</b>. Max inversions = n(n−1)/2 (ulta array).',
    'Stable: Bubble ✔, Insertion ✔, Selection ✘. Teeno in-place.',
    'Almost sorted data → <b>Insertion</b>. Swap mehenga → <b>Selection</b>.',
    'Bubble ke k passes ke baad aakhri k elements final jagah par. Selection ke k passes ke baad pehle k.'
  ],
  traps: [
    'Selection sort ka best case bhi O(n²) hai (sorted input par bhi poora scan).',
    'Bubble sort bina swapped flag ke best case bhi O(n²).',
    'Insertion sort mein binary search lagao toh bhi worst O(n²) (shifting ki wajah se).',
    'Pass count karte waqt dekho: question "pass" kise bol raha hai.'
  ],
  questions: [
    {
      type: 'mcq', level: 'Easy',
      q: 'Selection sort (ascending, har pass mein minimum aage) <b>2 passes</b> ke baad [29, 10, 14, 37, 13] kaisa dikhega?',
      options: ['[10, 13, 14, 37, 29]', '[10, 14, 29, 37, 13]', '[10, 29, 14, 37, 13]', '[10, 13, 29, 37, 14]'],
      answer: 0,
      think: ['Har pass: baaki hisse ka minimum dhoondho, aage wale se swap.'],
      steps: ['Pass 1: min 10 ↔ 29 → [10, 29, 14, 37, 13]', 'Pass 2: [29, 14, 37, 13] ka min 13 ↔ 29 → [10, 13, 14, 37, 29]'],
      trick: 'k passes ke baad pehle k elements = sabse chhote k, sorted order mein. Option jhat se check karo.'
    },
    {
      type: 'mcq', level: 'Easy',
      q: 'Bubble sort (ascending) ka <b>pehla pass</b> [5, 1, 4, 2, 8] par chalaya. Result?',
      options: ['[1, 4, 2, 5, 8]', '[1, 2, 4, 5, 8]', '[1, 5, 4, 2, 8]', '[5, 1, 4, 2, 8]'],
      answer: 0,
      think: ['Ek pass = j = 0 se end tak adjacent compare + swap.'],
      steps: ['(5,1) swap → [1,5,4,2,8]', '(5,4) swap → [1,4,5,2,8]', '(5,2) swap → [1,4,2,5,8]', '(5,8) no swap'],
      trick: 'Pass 1 ke baad sabse bada aakhir mein, aur baaki ka relative order lagbhag same.'
    },
    {
      type: 'nat', level: 'Medium',
      q: 'Bubble sort array [3, 1, 2, 5, 4] ko sort karne mein kul kitne <b>swaps</b> karega?',
      answer: 3,
      think: ['Bubble swaps = inversions. Ulti jodiyan gino.'],
      steps: ['(3,1) ✔, (3,2) ✔, (5,4) ✔', 'Baaki sab sahi order mein', 'Inversions = 3 → swaps = 3'],
      trick: 'Har element ke liye gino: uske right mein kitne chhote hain. 3 → 2 (1, 2), 1 → 0, 2 → 0, 5 → 1 (4). Total 3.'
    },
    {
      type: 'nat', level: 'Medium',
      q: 'Insertion sort ulte sorted array [6, 5, 4, 3, 2, 1] par chalaya. Kitne element <b>shifts</b> (a[j+1] = a[j]) honge?',
      answer: 15,
      think: ['Shifts = inversions. Ulte array mein har jodi ulti hai.'],
      steps: ['Inversions = n(n−1)/2', '= 6 × 5 / 2 = 15'],
      trick: 'Ulta array = worst case = n(n−1)/2 inversions.'
    },
    {
      type: 'nat', level: 'Easy',
      q: 'n = 10 elements par selection sort kitne <b>comparisons</b> karega (input kaisa bhi ho)?',
      answer: 45,
      think: ['Selection sort input ki parwah nahi karta. Har pass mein baaki saare scan.'],
      steps: ['(n−1) + (n−2) + ... + 1 = n(n−1)/2', '10 × 9 / 2 = 45'],
      trick: 'Selection = "hamesha n(n−1)/2 comparisons, max n−1 swaps".'
    },
    {
      type: 'mcq', level: 'Easy',
      q: 'Data <b>lagbhag sorted</b> hai (sirf 2–3 elements galat jagah). Kaun sa sort sabse achha rahega?',
      options: ['Selection sort', 'Insertion sort', 'Bubble sort bina flag ke', 'Koi farak nahi'],
      answer: 1,
      think: ['Insertion ka time = O(n + inversions). Kam inversions → tez.'],
      steps: ['Selection: hamesha n²', 'Bubble bina flag: hamesha n²', 'Insertion: lagbhag O(n)'],
      trick: '"Almost sorted" padha → Insertion likho.'
    },
    {
      type: 'msq', level: 'Medium',
      q: 'Inmein se kaun se sorts (standard implementation mein) <b>stable</b> hain?',
      options: ['Bubble sort', 'Selection sort', 'Insertion sort', 'Quick sort'],
      answer: [0, 2],
      think: ['Stable = barabar elements ka order na badle.', 'Jo sirf padosiyon ko swap/shift karte hain aur barabar par nahi rukte, woh stable.'],
      steps: ['Bubble: sirf a[j] &gt; a[j+1] par swap → ✔', 'Selection: door ka swap → [2a, 2b, 1] → [1, 2b, 2a] ✘', 'Insertion: a[j] &gt; key par hi khiskata hai → ✔', 'Quick: partition mein door ke swaps → ✘'],
      trick: 'Stable: <b>Bubble, Insertion, Merge</b> ("BIM"). Unstable: Selection, Quick, Heap.'
    },
    {
      type: 'mcq', level: 'Medium',
      q: 'Kaun sa sort worst case mein <b>sabse kam swaps</b> karta hai?',
      options: ['Bubble sort', 'Insertion sort', 'Selection sort', 'Teeno barabar'],
      answer: 2,
      think: ['Har algorithm mein swap kab hota hai?'],
      steps: ['Selection: har pass mein ek swap → max n−1 = O(n)', 'Bubble: swaps = inversions → O(n²)', 'Insertion: shifts = inversions → O(n²)'],
      trick: 'Selection: "comparisons zyada, swaps kam".'
    }
  ]
});
