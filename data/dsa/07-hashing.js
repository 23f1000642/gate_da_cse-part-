addTopic({
  id: 'hashing', subject: 'dsa', order: 7, group: 'Basic Data Structures', emoji: '🔑',
  title: 'Hash Tables (Hashing)',
  tagline: 'Locker room: number se seedha apna locker, dhoondhna hi nahi padta',
  story: `<p>Beta, school ke locker room mein 100 locker hain. Agar har bachcha kahin bhi apna bag rakh de, toh dhoondhne mein poora din jayega. Toh principal ne rule banaya: <b>"Apne roll number ke aakhri do digit wale locker mein bag rakho."</b> Roll no. 2047 → locker 47. Ab bag dhoondhna = ek second!</p>
  <p>Yeh "aakhri do digit nikaalne" wala rule hai <b>hash function</b>. Aur lockers ki line hai <b>hash table</b>. Par ek din roll 1347 aur 2047 dono aaye... dono ko locker 47 chahiye! Isko kehte hain <b>collision</b>. Poora hashing ka chapter isi jhagde ko suljhaane ke baare mein hai.</p>`,
  sections: [
    {
      title: 'Hash function aur hash table',
      html: `<p>Hash table ek array hai size <b>m</b> ka. Key k ko index milta hai <b>h(k)</b> se. Sabse common: <b>h(k) = k mod m</b>.</p>
<div class="diagram"><svg viewBox="0 0 580 150">
 <text x="20" y="40" font-weight="700">key 47</text><text x="20" y="80" font-weight="700">key 12</text><text x="20" y="120" font-weight="700">key 27</text>
 <rect x="120" y="55" width="130" height="40" rx="8" class="box-a"/><text x="185" y="80" text-anchor="middle">h(k) = k mod 10</text>
 <path d="M80,36 L118,66 M80,76 L118,76 M80,116 L118,86" class="ln"/>
 ${Array.from({ length: 10 }, (_, i) => `<rect x="${290 + i * 26}" y="58" width="26" height="34" class="box-s"/><text x="${303 + i * 26}" y="80" text-anchor="middle" font-size="12">${i === 7 ? '47' : i === 2 ? '12' : ''}</text><text x="${303 + i * 26}" y="108" text-anchor="middle" class="small">${i}</text>`).join('')}
 <path d="M250,75 L285,75" class="ln-a"/>
 <text x="420" y="135" text-anchor="middle" fill="#c92a2a" font-weight="700">27 → 7: Collision! (47 pehle se)</text>
</svg></div>
<p>Achha hash function: tez ho, aur keys ko <b>barabar faila de</b>. m ko <b>prime</b> rakhna achha hota hai (pattern wali keys ek jagah jamaa nahi hoti).</p>
<div class="kid">Hashing ka sapna: search, insert, delete sab <b>O(1)</b> average. Worst case (sab ek hi jagah takraaye): O(n).</div>
<p><b>Load factor α = n / m</b> (kitni keys / kitne slots). α jitna bada, utni bheed, utne collisions.</p>`
    },
    {
      title: 'Collision ka ilaaj 1: Chaining (har locker mein ek thaila)',
      html: `<p>Har slot par ek <b>linked list</b> latka do. Jo bhi us slot par aaye, list mein jud jaaye.</p>
<div class="diagram"><svg viewBox="0 0 520 190">
 ${[0, 1, 2, 3].map(i => `<rect x="40" y="${20 + i * 40}" width="40" height="34" class="box-s"/><text x="60" y="${42 + i * 40}" text-anchor="middle">${i}</text>`).join('')}
 <path d="M80,37 L118,37" class="ln-a"/><rect x="120" y="22" width="50" height="30" rx="5" class="box-a"/><text x="145" y="42" text-anchor="middle">12</text>
 <path d="M170,37 L198,37" class="ln-a"/><rect x="200" y="22" width="50" height="30" rx="5" class="box-a"/><text x="225" y="42" text-anchor="middle">8</text>
 <path d="M80,117 L118,117" class="ln-a"/><rect x="120" y="102" width="50" height="30" rx="5" class="box-a"/><text x="145" y="122" text-anchor="middle">7</text>
 <path d="M170,117 L198,117" class="ln-a"/><rect x="200" y="102" width="50" height="30" rx="5" class="box-a"/><text x="225" y="122" text-anchor="middle">3</text>
 <path d="M250,117 L278,117" class="ln-a"/><rect x="280" y="102" width="50" height="30" rx="5" class="box-a"/><text x="305" y="122" text-anchor="middle">11</text>
 <text x="370" y="80" class="small">m = 4, h(k) = k mod 4</text><text x="370" y="100" class="small">12, 8 → slot 0</text><text x="370" y="120" class="small">7, 3, 11 → slot 3</text>
</svg></div>
<ul><li>Average chain length = α. Search average = <b>O(1 + α)</b>.</li>
<li>α &gt; 1 bhi chalega (table se zyada keys).</li>
<li>Worst case: sab ek chain mein → O(n).</li></ul>`
    },
    {
      title: 'Collision ka ilaaj 2: Open Addressing (agla khaali locker dhoondho)',
      html: `<p>Sab keys table ke andar hi rehti hain (α ≤ 1). Jagah bhari ho toh ek <b>probe sequence</b> ke hisaab se agla slot try karo. i = 0, 1, 2, ... attempt number hai.</p>
<div class="tablewrap"><table class="t">
<tr><th>Method</th><th>i-th probe</th><th>Problem</th></tr>
<tr><td><b>Linear probing</b></td><td>(h(k) + i) mod m</td><td><b>Primary clustering</b>: bhare slots ki lambi line ban jaati hai</td></tr>
<tr><td><b>Quadratic probing</b></td><td>(h(k) + c₁i + c₂i²) mod m</td><td>Secondary clustering (same h(k) wale same raasta lete hain)</td></tr>
<tr><td><b>Double hashing</b></td><td>(h₁(k) + i·h₂(k)) mod m</td><td>Sabse achha. h₂(k) kabhi 0 nahi hona chahiye</td></tr>
</table></div>
<div class="stepper" data-id="linear"></div>
<div class="remember">Open addressing mein delete karke slot ko <b>khaali (EMPTY)</b> mat karo! Search khaali slot dekh ke ruk jaati hai, toh aage wali keys "gum" ho jayengi. Use <b>DELETED (tombstone)</b> mark karo.</div>
<p>Expected probes (uniform hashing): unsuccessful search ≈ <b>1/(1−α)</b>, successful ≈ <b>(1/α)·ln(1/(1−α))</b>. α = 0.5 → unsuccessful mein ~2 probes, α = 0.9 → ~10.</p>`
    },
    {
      title: 'Python mein hashing: dict aur set',
      html: `<pre><code>marks = {"ram": 90, "shyam": 75}   # dict = hash table
marks["sita"] = 88                 # insert O(1) avg
print("ram" in marks)              # search O(1) avg  → True
seen = set([3, 1, 3, 2])           # {1, 2, 3}  duplicates gayab

# Key HASHABLE (immutable) honi chahiye:
d = {(1, 2): "tuple ok", "abc": "str ok"}
# d[[1, 2]] = "x"   # TypeError: list unhashable</code></pre>
<p>GATE-style use: "Do numbers jinka sum target ho" → set mein dekhte jao <code>target − x</code> pehle aaya kya. O(n) mein ho jaata hai, sorting ke bina.</p>
<pre><code>def has_pair(arr, target):
    seen = set()
    for x in arr:
        if target - x in seen:
            return True
        seen.add(x)
    return False</code></pre>`
    }
  ],
  steppers: {
    linear: {
      title: 'Linear probing: m = 10, h(k) = k mod 10. Insert 12, 22, 32, 5, 15, 25',
      frames: [
        { arr: ['', '', '', '', '', '', '', '', '', ''], note: 'Khaali table, size 10.' },
        { arr: ['', '', 12, '', '', '', '', '', '', ''], hl: [2], note: '12 mod 10 = 2 → slot 2 khaali → rakh do.' },
        { arr: ['', '', 12, 22, '', '', '', '', '', ''], hl: [3], note: '22 → 2 bhara → agla 3 → rakh do.' },
        { arr: ['', '', 12, 22, 32, '', '', '', '', ''], hl: [4], note: '32 → 2 bhara, 3 bhara, 4 khaali → rakh do. (Cluster ban raha hai!)' },
        { arr: ['', '', 12, 22, 32, 5, '', '', '', ''], hl: [5], note: '5 → slot 5 khaali → rakh do.' },
        { arr: ['', '', 12, 22, 32, 5, 15, '', '', ''], hl: [6], note: '15 → 5 bhara → 6.' },
        { arr: ['', '', 12, 22, 32, 5, 15, 25, '', ''], hl: [7], done: [2, 3, 4, 5, 6], note: '25 → 5, 6 bhare → 7. Slots 2–7 ek lambi line = <b>primary clustering</b>.' }
      ]
    }
  },
  formulas: [
    'h(k) = k mod m. m <b>prime</b> rakho. Load factor <b>α = n/m</b>.',
    'Chaining: average search <b>O(1 + α)</b>, α &gt; 1 chal sakta hai.',
    'Linear: (h + i) mod m → <b>primary</b> clustering. Quadratic: (h + i²) → <b>secondary</b>. Double: h₁ + i·h₂ → best.',
    'Open addressing: unsuccessful search ≈ <b>1/(1 − α)</b> probes.',
    'Open addressing delete → <b>tombstone</b>, empty nahi.',
    'Average O(1), worst O(n). Python dict/set keys immutable honi chahiye.'
  ],
  traps: [
    'Probing mein <b>mod m</b> lagana mat bhoolo: aakhri slot ke baad wapas 0.',
    'Quadratic probing i² hai: offsets 0, 1, 4, 9, 16... (1, 2, 3 nahi).',
    'Double hashing mein offset = i × h₂(k), h₂ ek baar nikaal ke baar-baar jodo.',
    'Chaining mein insert aksar list ke shuru mein hota hai (O(1)), question dekh ke.',
    'Hash table mein sorted order / min-max nikaalna O(n) hai. Woh kaam BST ka hai.'
  ],
  questions: [
    {
      type: 'nat', level: 'Easy',
      q: 'Hash table size 10, h(k) = k mod 10, <b>linear probing</b>. Keys order mein insert: 12, 22, 32, 5, 15, 25. Key 25 kis index par jayegi?',
      answer: 7,
      think: ['Har key ka h(k) nikaalo, bhara ho toh +1 karte jao.'],
      steps: ['12→2, 22→3, 32→4', '5→5, 15→5 bhara→6', '25→5 bhara, 6 bhara → 7'],
      trick: 'Table ki ek line kaagaz par bana lo, har insert par bharo. Upar lesson ka stepper bhi dekho.'
    },
    {
      type: 'nat', level: 'Easy',
      q: 'Hash table size 7, h(k) = k mod 7, <b>chaining</b>. Keys: 14, 21, 3, 10, 17, 24. Sabse lambi chain ki length kya hai?',
      answer: 4,
      think: ['Har key ka mod 7 nikaalo aur gino kaun sa slot sabse zyada baar aaya.'],
      steps: ['14→0, 21→0', '3→3, 10→3, 17→3, 24→3', 'Slot 3 mein 4 keys'],
      trick: 'k mod 7 jaldi: 7 ka sabse paas wala multiple ghatao. 24 − 21 = 3.'
    },
    {
      type: 'nat', level: 'Medium',
      q: 'm = 11, h(k) = k mod 11, <b>quadratic probing</b>: i-th probe = (h(k) + i²) mod 11. Keys 22, 33, 44 order mein insert. 44 kis index par jayegi?',
      answer: 4,
      think: ['Teeno ka h(k) = 0 hai. Offsets 0, 1, 4, 9...'],
      steps: ['22 → 0', '33 → 0 bhara → i=1: 0+1 = 1', '44 → 0 bhara, i=1 → 1 bhara, i=2 → 0+4 = 4 khaali', 'Answer 4'],
      trick: 'Quadratic = offsets ke squares: 0, 1, 4, 9, 16 (mod m).'
    },
    {
      type: 'nat', level: 'Medium',
      q: 'm = 13, double hashing: h₁(k) = k mod 13, h₂(k) = 7 − (k mod 7), i-th probe = (h₁(k) + i·h₂(k)) mod 13. Pehle 18 insert hua, phir 31. 31 kis index par jayegi?',
      answer: 9,
      think: ['Pehle 18 ki jagah nikaalo, phir 31 ka collision dekho.'],
      steps: ['18 mod 13 = 5 → 18 slot 5 par', '31 mod 13 = 5 → collision', 'h₂(31) = 7 − (31 mod 7) = 7 − 3 = 4', 'i=1: (5 + 4) mod 13 = 9 khaali → 9'],
      trick: 'h₂ ek "step size" hai. Collision par usi step se kood lagao.'
    },
    {
      type: 'nat', level: 'Medium',
      q: 'Open addressing hash table mein 50 slots mein se 25 bhare hain (uniform hashing maan lo). Ek <b>unsuccessful</b> search mein expected kitne probes lagenge?',
      answer: 2,
      think: ['α = n/m. Unsuccessful ≈ 1/(1 − α).'],
      steps: ['α = 25/50 = 0.5', '1/(1 − 0.5) = 2'],
      trick: 'Aadha bhara → 2 probes, 90% bhara → 10 probes. Isliye α ko 0.7 se neeche rakhte hain.'
    },
    {
      type: 'mcq', level: 'Easy',
      q: 'Kaun si collision technique <b>primary clustering</b> se sabse zyada pareshaan hoti hai?',
      options: ['Chaining', 'Linear probing', 'Quadratic probing', 'Double hashing'],
      answer: 1,
      think: ['Primary clustering = bhare slots ki lambi lagaatar line.', 'Kaun sa method ek-ek slot aage badhta hai?'],
      steps: ['Linear probing +1, +1 karta hai, toh bhare slots jud ke cluster banate hain', 'Jo bhi us cluster mein gire, cluster aur lamba karta hai'],
      trick: 'Linear → primary, Quadratic → secondary, Double → dono kam.'
    },
    {
      type: 'mcq', level: 'Medium',
      q: 'Linear probing wale table se ek key delete karte waqt slot ko "EMPTY" mark kar diya. Kya problem hogi?',
      options: ['Kuch nahi', 'Baad mein insert nahi ho payega', 'Us key ke baad probe hui keys search mein "nahi mili" aayengi', 'Table ka size badh jayega'],
      answer: 2,
      think: ['Search kab rukti hai? Key mile ya EMPTY slot mile.'],
      steps: ['Maan lo 22 slot 3 par hai kyunki 2 bhara tha (12)', '12 delete karke slot 2 EMPTY kar diya', 'Search(22): slot 2 EMPTY → ruk gaya → "not found" (galat!)', 'Isliye DELETED/tombstone mark karte hain'],
      trick: 'Open addressing mein EMPTY = "yahan se aage koi nahi". Jhooth mat bolo, tombstone lagao.'
    },
    {
      type: 'msq', level: 'Easy',
      q: 'Python dict mein inmein se kaun se <b>key</b> ban sakte hain?',
      options: ['[1, 2]', '(1, 2)', '"gate"', '{1: 2}'],
      answer: [1, 2],
      think: ['Key hashable honi chahiye, matlab immutable.'],
      steps: ['list → mutable → ✘', 'tuple → immutable → ✔', 'str → ✔', 'dict → mutable → ✘'],
      trick: 'Jo badal sakta hai, uska hash bhi badlega. Isliye mutable key mana.'
    }
  ]
});
