addPYQ('hashing', {
  trend: `<p><b>Hashing ke 24 objective PYQs (1989–2026)</b>. GATE DA ne 2024 aur 2025 dono mein hashing poocha hai.</p>
<div class="tablewrap"><table class="t">
<tr><th>Pattern</th><th>Kitni baar</th><th>Example PYQs</th></tr>
<tr><td><b>Linear probing simulate karo</b> (final table, kis slot mein, kaun sa order possible)</td><td>9</td><td><b>DA 2025</b>, CSE 2026, 2010 (×2), 2009, 2007, IT 2005, IT 2008, 1989</td></tr>
<tr><td><b>Chaining</b> (chain length, max/min/avg)</td><td>3</td><td>CSE 2026, 2014, 2004</td></tr>
<tr><td><b>Double hashing</b> probe nikalo</td><td>2</td><td>CSE 2020, 2025</td></tr>
<tr><td><b>Probability / load factor / expected probes</b></td><td>6</td><td><b>DS&amp;AI 2024</b>, CSE 2022, 2015, 2014, IT 2007, 1996</td></tr>
<tr><td>Hash function ki quality, universal hashing, dynamic hashing</td><td>4</td><td>CSE 2023, 2021, 2015, IT 2006</td></tr>
</table></div>
<div class="remember">Topper ka tareeka: hashing ke 60% sawal <b>table bana ke simulate</b> karne ke hain. Har key ke liye h(k) likho, collision ho toh agla khaali slot (linear probing) ya h₁ + i·h₂ (double hashing). Dimaag mein mat karo.</div>
<div class="remember">Formula: load factor α = n/m. Chaining mein expected chain length = α. Open addressing (uniform hashing) mein unsuccessful search/insert ≤ 1/(1 − α) probes.</div>`,
  qs: [
    {
      pyq: 'GATE DS&AI 2024', type: 'mcq', level: 'Easy',
      q: `Consider performing uniform hashing on an open address hash table with load factor α = n/m &lt; 1, where n elements are stored in the table with m slots. The expected number of probes in an unsuccessful search is at most 1/(1 − α).<br>Inserting an element in this hash table requires at most ______ probes, on average.`,
      options: ['ln(1/(1 − α))', '1/(1 − α)', '1 + α/2', '1/(1 + α)'],
      answer: 1,
      think: ['Insert karne ke liye kya karte hain? Khaali slot dhoondhte hain. Ye bilkul unsuccessful search jaisa hai (jab tak khaali slot na mile, probe karte raho).'],
      steps: ['Insert = unsuccessful search + ek write.', 'Toh insert ke probes ≤ 1/(1 − α). Answer = <b>B</b>'],
      trick: 'Insert = unsuccessful search. Successful search = (1/α) ln(1/(1 − α)) (option A jaisa dikhne wala jaal).'
    },
    {
      pyq: 'GATE DA 2025', type: 'mcq', level: 'Easy',
      q: `Consider a hash table of size 10 with indices {0, 1, ..., 9}, with the hash function<br>h(x) = 3x (mod 10)<br>where linear probing is used to handle collisions. The hash table is initially empty and then the following sequence of keys is inserted into the hash table: 1, 4, 5, 6, 14, 15. The indices where the keys 14 and 15 are stored are, respectively`,
      options: ['2 and 5', '2 and 6', '4 and 5', '4 and 6'],
      answer: 3,
      think: ['Har key ka h(x) = 3x mod 10 nikalo, collision pe agla khaali slot.'],
      steps: ['1 → 3. 4 → 12 mod 10 = 2. 5 → 15 mod 10 = 5. 6 → 18 mod 10 = 8.', '14 → 42 mod 10 = 2 (bhara, 4 ne liya). Agla 3 (bhara, 1). Agla 4 khaali → 14 at 4.', '15 → 45 mod 10 = 5 (bhara, 5 ne liya). Agla 6 khaali → 15 at 6.', 'Answer = <b>D</b> (4 and 6)'],
      trick: 'Table banao: index | key. 6 keys, 30 second. Option A, B wahi hain jo collision ignore karke aate.'
    },
    {
      pyq: 'GATE CSE 2026', type: 'msq', level: 'Easy',
      q: `Consider a hash table P[0, 1, ..., 10] that is initially empty. The hash table is maintained using open addressing with linear probing. The hash function used is h(x) = (x + 7) mod 11.<br>Consider the following sequence of insertions performed on P: 1, 13, 22, 15, 11, 24<br>Which of the following positions in the hash table is/are empty after these insertions are performed?`,
      options: ['0', '10', '2', '1'],
      answer: [2],
      think: ['Simulate. Wrap-around yaad rakho: 10 ke baad 0.'],
      steps: ['1 → 8. 13 → 20 mod 11 = 9. 22 → 29 mod 11 = 7.', '15 → 22 mod 11 = 0. 11 → 18 mod 11 = 7 (bhara) → 8 (bhara) → 9 (bhara) → 10 khaali → 11 at 10.', '24 → 31 mod 11 = 9 → 10 → 0 → 1 khaali → 24 at 1.', 'Bhare: 0, 1, 7, 8, 9, 10. Khaali: 2–6. Options mein sirf 2. Answer = <b>C</b>'],
      trick: 'Linear probing mein <b>clusters</b> bante hain (7–10, 0–1 ek lambi line). Wrap-around pe dhyan.'
    },
    {
      pyq: 'GATE CSE 2026', type: 'nat', level: 'Easy',
      q: `The keys 5, 28, 19, 15, 26, 33, 12, 17, 10 are inserted into a hash table using the hash function h(k) = k mod 9. The collisions are resolved by chaining. After all the keys are inserted, the length of the longest chain is ______ (answer in integer)`,
      answer: 3,
      think: ['Har key ka mod 9 nikalo, same wale ek chain mein.'],
      steps: ['5 → 5, 28 → 1, 19 → 1, 15 → 6, 26 → 8, 33 → 6, 12 → 3, 17 → 8, 10 → 1.', 'Slot 1: 28, 19, 10 (3). Slot 6: 2. Slot 8: 2.', 'Longest = 3. Answer = <b>3</b>'],
      trick: 'mod 9 jaldi: digits ka sum mod 9. 28 → 2+8 = 10 → 1. ✓'
    },
    {
      pyq: 'GATE CSE 2025', type: 'nat', level: 'Medium',
      q: `In a double hashing scheme, h<sub>1</sub>(k) = k mod 11 and h<sub>2</sub>(k) = 1 + (k mod 7) are the auxiliary hash functions. The size m of the hash table is 11. The hash function for the i-th probe in the open address table is [h<sub>1</sub>(k) + i·h<sub>2</sub>(k)] mod m. The following keys are inserted in the given order: 63, 50, 25, 79, 67, 24.<br><br>The slot at which key 24 gets stored is ______ (Answer in integer)`,
      answer: 10,
      think: ['Har key ke liye pehle h₁. Collision ho toh i = 1, 2, ... se h₁ + i·h₂.', 'Pehle saari pichhli keys ki jagah pakki karo, phir 24.'],
      steps: ['63 → 63 mod 11 = 8. 50 → 6. 25 → 3. 79 → 2.', '67 → 67 mod 11 = 1. Khaali → 1.', '24 → h₁ = 2 (bhara, 79). h₂ = 1 + 24 mod 7 = 1 + 3 = 4.', 'i = 1: (2 + 4) mod 11 = 6 (bhara, 50). i = 2: (2 + 8) mod 11 = 10. Khaali!', 'Answer = <b>10</b>'],
      trick: 'Double hashing mein step size h₂(k) har key ka alag hai. Ek baar nikaal ke jodte jao: 2 → 6 → 10 → 3 ...'
    },
    {
      pyq: 'GATE CSE 2023', type: 'mcq', level: 'Easy',
      q: `An algorithm has to store several keys generated by an adversary in a hash table. The adversary is malicious who tries to maximize the number of collisions. Let k be the number of keys, m be the number of slots in the hash table, and k > m.<br>Which one of the following is the best hashing strategy to counteract the adversary?`,
      options: ['Division method, i.e., use the hash function h(k) = k mod m.', 'Multiplication method, i.e., use the hash function h(k) = ⌊m(kA − ⌊kA⌋)⌋, where A is a carefully chosen constant.', 'Universal hashing method.', 'If k is a prime number, use Division method. Otherwise, use Multiplication method.'],
      answer: 2,
      think: ['Fixed hash function ho toh dushman (adversary) use jaan ke saari keys ek slot mein bhej sakta hai.', 'Bachav: function ko <b>random</b> chuno, runtime pe. Dushman ko pata hi nahi kaun sa function hai.'],
      steps: ['A, B, D sab fixed (deterministic) functions. Adversary inhe tod sakta hai.', 'Universal hashing: family se random function, expected collisions kam. Answer = <b>C</b>'],
      trick: '"Adversary / malicious input" dikhe = <b>randomization</b> (universal hashing, randomized quicksort).'
    },
    {
      pyq: 'GATE CSE 2022', type: 'mcq', level: 'Easy',
      q: `Suppose we are given n keys, m hash table slots, and two simple uniform hash functions h<sub>1</sub> and h<sub>2</sub>. Further suppose our hashing scheme uses h<sub>1</sub> for the odd keys and h<sub>2</sub> for the even keys. What is the expected number of keys in a slot?`,
      options: ['m/n', 'n/m', '2n/m', 'n/(2m)'],
      answer: 1,
      think: ['Dono functions uniform hain. Odd key ho ya even, har slot mein jaane ki probability 1/m hi hai.'],
      steps: ['Har key ka kisi slot mein jaane ka chance = 1/m.', 'n keys → expected n/m. Answer = <b>B</b>'],
      trick: 'Uniform hashing = har slot barabar. Expected per slot = load factor α = n/m. Do functions ka chakkar distractor hai.'
    },
    {
      pyq: 'GATE CSE 2021', type: 'mcq', level: 'Hard',
      q: `Consider a <i>dynamic</i> hashing approach for 4-bit integer keys:<ol><li>There is a main hash table of size 4.</li><li>The 2 least significant bits of a key is used to index into the main hash table.</li><li>Initially, the main hash table entries are empty.</li><li>Thereafter, when more keys are hashed into it, to resolve collisions, the set of all keys corresponding to a main hash table entry is organized as a binary tree that grows on demand.</li><li>First, the 3<sup>rd</sup> least significant bit is used to divide the keys into left and right subtrees.</li><li>To resolve more collisions, each node of the binary tree is further sub-divided into left and right subtrees based on the 4<sup>th</sup> least significant bit.</li><li>A split is done only if it is needed, i.e., only when there is a collision.</li></ol>Consider the following state of the hash table:<br>• Entry 00: empty<br>• Entry 01: split on bit 3; the 0-side holds one key; the 1-side is split again on bit 4 into two keys<br>• Entry 10: split on bit 3 into two keys (one on each side)<br>• Entry 11: one key<br><br>Which of the following sequences of key insertions can cause the above state of the hash table (assume the keys are in decimal notation)?`,
      options: ['5, 9, 4, 13, 10, 7', '9, 5, 10, 6, 7, 1', '10, 9, 6, 7, 5, 13', '9, 5, 13, 6, 10, 14'],
      answer: 2,
      think: ['Har key ko 4-bit binary mein likho. Last 2 bits = bucket. 3rd bit (right se) = left/right. 4th bit = aage ka split.', 'Required: 00 mein 0 keys, 01 mein 3 keys (ek ka bit3 = 0, do ka bit3 = 1 jinke bit4 alag), 10 mein 2 keys (bit3 alag), 11 mein 1 key.'],
      steps: ['A: 4 = 0100 → bucket 00. Par 00 khaali chahiye. ✗', 'B: bucket 01 mein 9 (1001), 5 (0101), 1 (0001). Bit3: 9 → 0, 1 → 0, 5 → 1. Yaani 0-side pe do keys, jabki chahiye 1-side pe do. ✗', 'D: 14 = 1110 aur 10 = 1010, 6 = 0110 → bucket 10 mein 3 keys. ✗', 'C: 10 = 1010, 6 = 0110 → bucket 10, bit3: 0 aur 1 ✓. 9 = 1001 (bit3 0), 5 = 0101 (bit3 1, bit4 0), 13 = 1101 (bit3 1, bit4 1) → bucket 01 ✓. 7 = 0111 → bucket 11 ✓.', 'Answer = <b>C</b>'],
      trick: 'Pehle sirf <b>bucket count</b> match karo (00:0, 01:3, 10:2, 11:1). Zyaadatar options yahin out ho jaate hain.'
    },
    {
      pyq: 'GATE CSE 2020', type: 'nat', level: 'Easy',
      q: `Consider a double hashing scheme in which the primary hash function is h<sub>1</sub>(k) = k mod 23, and the secondary hash function is h<sub>2</sub>(k) = 1 + (k mod 19). Assume that the table size is 23. Then the address returned by probe 1 in the probe sequence (assume that the probe sequence begins at probe 0) for key value k = 90 is ______`,
      answer: 13,
      think: ['Probe i ka address = (h₁ + i·h₂) mod 23. Probe 1 matlab i = 1.'],
      steps: ['h₁(90) = 90 mod 23 = 90 − 69 = 21.', 'h₂(90) = 1 + (90 mod 19) = 1 + 14 = 15.', 'Probe 1: (21 + 15) mod 23 = 36 mod 23 = 13. Answer = <b>13</b>'],
      trick: '"Probe 0 se shuru" = probe 0 hi h₁ hai. Probe 1 = pehla collision ke baad wala.'
    },
    {
      pyq: 'GATE CSE 2015', type: 'mcq', level: 'Medium',
      q: `Which one of the following hash functions on integers will distribute keys most uniformly over 10 buckets numbered 0 to 9 for i ranging from 0 to 2020?`,
      options: ['h(i) = i<sup>2</sup> mod 10', 'h(i) = i<sup>3</sup> mod 10', 'h(i) = (11 * i<sup>2</sup>) mod 10', 'h(i) = (12 * i<sup>2</sup>) mod 10'],
      answer: 1,
      think: ['mod 10 sirf last digit pe depend karta hai. Last digit 0–9 ke liye har function ki value dekho.', 'Jo function 10 alag values de, woh uniform.'],
      steps: ['i² ki last digit: 0, 1, 4, 9, 6, 5, 6, 9, 4, 1 → sirf {0, 1, 4, 5, 6, 9} (6 buckets).', '11·i² mod 10 = i² mod 10 (11 ≡ 1). Same 6.', '12·i² → aur kam (3 values).', 'i³ ki last digit: 0, 1, 8, 7, 4, 5, 6, 3, 2, 9 → saare 10 alag! Answer = <b>B</b>'],
      trick: 'Squares kabhi 2, 3, 7, 8 pe khatam nahi hote. Cubes har digit pe khatam hote hain.'
    },
    {
      pyq: 'GATE CSE 2015', type: 'nat', level: 'Easy',
      q: `Given that hash table T with 25 slots that stores 2000 elements, the load factor α for T is ______`,
      answer: 80,
      think: ['α = n/m.'],
      steps: ['2000 / 25 = 80. Answer = <b>80</b>'],
      trick: 'Chaining mein α > 1 ho sakta hai (har chain mein average 80).'
    },
    {
      pyq: 'GATE CSE 2014', type: 'mcq', level: 'Easy',
      q: `Consider a hash table with 9 slots. The hash function is h(k) = k mod 9. The collisions are resolved by chaining. The following 9 keys are inserted in the order: 5, 28, 19, 15, 20, 33, 12, 17, 10. The maximum, minimum, and average chain lengths in the hash table, respectively, are`,
      options: ['3, 0, and 1', '3, 3, and 3', '4, 0, and 1', '3, 0, and 2'],
      answer: 0,
      think: ['mod 9 nikalo aur gino.'],
      steps: ['5 → 5, 28 → 1, 19 → 1, 15 → 6, 20 → 2, 33 → 6, 12 → 3, 17 → 8, 10 → 1.', 'Slot 1: 3 keys. Kai slots khaali (0, 4, 7): min 0.', 'Average = 9 keys / 9 slots = 1. Answer = <b>A</b>'],
      trick: 'Average chain length = n/m hamesha, ginti ki zaroorat nahi. Sirf max aur min nikalo.'
    },
    {
      pyq: 'GATE CSE 2014', type: 'mcq', level: 'Medium',
      q: `Consider a hash table with 100 slots. Collisions are resolved using chaining. Assuming simple uniform hashing, what is the probability that the first 3 slots are unfilled after the first 3 insertions?`,
      options: ['(97 × 97 × 97)/100<sup>3</sup>', '(99 × 98 × 97)/100<sup>3</sup>', '(97 × 96 × 95)/100<sup>3</sup>', '(97 × 96 × 95)/(3! × 100<sup>3</sup>)'],
      answer: 0,
      think: ['Chaining hai, toh har insertion independent hai: koi bhi key kisi bhi slot mein ja sakti hai (bhare hue mein bhi).', 'Ek key pehle 3 slots mein na jaaye: 97/100.'],
      steps: ['Har insert ke liye 97/100. Teen independent inserts.', '(97/100)³. Answer = <b>A</b>'],
      trick: 'Chaining = independent (with replacement). Option B/C tab hote jab slots bharne ke baad hat jaate (open addressing jaisa).'
    },
    {
      pyq: 'GATE CSE 2010', type: 'mcq', level: 'Medium',
      q: `A hash table of length 10 uses open addressing with hash function h(k) = k mod 10, and linear probing. After inserting 6 values into an empty hash table, the table is as shown below<div class="tablewrap"><table class="t"><tr><td>0</td><td></td></tr><tr><td>1</td><td></td></tr><tr><td>2</td><td>42</td></tr><tr><td>3</td><td>23</td></tr><tr><td>4</td><td>34</td></tr><tr><td>5</td><td>52</td></tr><tr><td>6</td><td>46</td></tr><tr><td>7</td><td>33</td></tr><tr><td>8</td><td></td></tr><tr><td>9</td><td></td></tr></table></div>Which one of the following choices gives a possible order in which the key values could have been inserted in the table?`,
      options: ['46, 42, 34, 52, 23, 33', '34, 42, 23, 52, 33, 46', '46, 34, 42, 23, 52, 33', '42, 46, 33, 23, 34, 52'],
      answer: 2,
      think: ['Kaun apni "ghar" wali jagah pe hai, kaun khisak ke aaya? 42 (ghar 2), 23 (ghar 3), 34 (ghar 4) apni jagah. 52 (ghar 2) slot 5 mein, 46 (ghar 6) apni jagah, 33 (ghar 3) slot 7 mein.', 'Toh 42, 23, 34 pehle aane chahiye 52 se. Aur 46 pehle aana chahiye 33 se (warna 33 slot 6 le leta). 52 bhi 33 se pehle (warna 33 slot 5 le leta).'],
      steps: ['A: 46, 42, 34, 52 → 52 ghar 2 bhara, 3 khaali → 52 at 3. ✗ (52 slot 5 mein hona chahiye)', 'B: 34, 42, 23, 52 (→ 5), 33 (3,4,5 bhare → 6). ✗ (46 ki jagah 33)', 'D: 42, 46, 33 (→ 3). ✗', 'C: 46 → 6, 34 → 4, 42 → 2, 23 → 3, 52 → 2,3,4 bhare → 5, 33 → 3..6 bhare → 7. ✓', 'Answer = <b>C</b>'],
      trick: 'Khisakne wale key se pehle uske raste ke saare slots bhar chuke hone chahiye. Ye "pehle kaun" ki shart likho.'
    },
    {
      pyq: 'GATE CSE 2010', type: 'mcq', level: 'Hard',
      q: `A hash table of length 10 uses open addressing with hash function h(k) = k mod 10, and linear probing. After inserting 6 values into an empty hash table, the table is as shown below<div class="tablewrap"><table class="t"><tr><td>0</td><td></td></tr><tr><td>1</td><td></td></tr><tr><td>2</td><td>42</td></tr><tr><td>3</td><td>23</td></tr><tr><td>4</td><td>34</td></tr><tr><td>5</td><td>52</td></tr><tr><td>6</td><td>46</td></tr><tr><td>7</td><td>33</td></tr><tr><td>8</td><td></td></tr><tr><td>9</td><td></td></tr></table></div>How many different insertion sequences of the key values using the same hash function and linear probing will result in the hash table shown above?`,
      options: ['10', '20', '30', '40'],
      answer: 2,
      think: ['Shartein (pichhle sawal se): 42, 23, 34 sab 52 se pehle. 52 aur 46 dono 33 se pehle. 33 last hi aayega (use 3, 4, 5, 6 sab bhare chahiye).', 'Toh 33 hamesha last. Baaki 5 (42, 23, 34, 52, 46) mein: 52 ko 42, 23, 34 ke baad aana hai; 46 kahin bhi.'],
      steps: ['33 last: fixed.', '42, 23, 34, 52 ka order: 52 last of these four, baaki 3 kisi bhi order mein: 3! = 6.', '46 ko in 4 ke beech 5 jagah mein se kahin bhi daalo: 5.', 'Total = 6 × 5 = 30. Answer = <b>C</b>'],
      trick: 'Pehle "fixed" cheezein (33 last) hatao, phir "free" element (46) ki jagah gino.'
    },
    {
      pyq: 'GATE CSE 2009', type: 'mcq', level: 'Easy',
      q: `The keys 12, 18, 13, 2, 3, 23, 5 and 15 are inserted into an initially empty hash table of length 10 using open addressing with hash function h(k) = k mod 10 and linear probing. What is the resultant hash table?<br>(A) 2:2, 3:23, 5:15, 8:18 &nbsp; (B) 2:12, 3:13, 5:5, 8:18 &nbsp; (C) 2:12, 3:13, 4:2, 5:3, 6:23, 7:5, 8:18, 9:15 &nbsp; (D) 2:{2,12}, 3:{13,3,23}, 5:{5,15}, 8:18`,
      options: ['A', 'B', 'C', 'D'],
      answer: 2,
      think: ['Open addressing = har slot mein ek hi key, aur sab 8 keys table mein honi chahiye.', 'A, B mein sirf 4 keys hain. D chaining hai. Toh C, par simulate karke confirm.'],
      steps: ['12 → 2, 18 → 8, 13 → 3.', '2 → 2, 3 bhare → 4. 3 → 3, 4 bhare → 5. 23 → 3..5 bhare → 6. 5 → 5, 6 bhare → 7. 15 → 5..8 bhare → 9.', 'Answer = <b>C</b>'],
      trick: 'Open addressing mein n keys = n bhare slots. Keys gino, galat options apne aap kat jaate hain.'
    },
    {
      pyq: 'GATE CSE 2007', type: 'mcq', level: 'Easy',
      q: `Consider a hash table of size seven, with starting index zero, and a hash function (3x + 4) mod 7. Assuming the hash table is initially empty, which of the following is the contents of the table when the sequence 1, 3, 8, 10 is inserted into the table using closed hashing? Note that − denotes an empty location in the table.`,
      options: ['8, −, −, −, −, −, 10', '1, 8, 10, −, −, −, 3', '1, −, −, −, −, −, 3', '1, 10, 8, −, −, −, 3'],
      answer: 1,
      think: ['"Closed hashing" = open addressing (table ke andar hi). Linear probing maan ke chalo.'],
      steps: ['1 → 7 mod 7 = 0. 3 → 13 mod 7 = 6.', '8 → 28 mod 7 = 0 (bhara) → 1. 10 → 34 mod 7 = 6 (bhara) → 0 (bhara) → 1 (bhara) → 2.', 'Table: 1, 8, 10, −, −, −, 3. Answer = <b>B</b>'],
      trick: '<b>Closed hashing = open addressing</b> (naam ulte hain!). Open hashing = chaining.'
    },
    {
      pyq: 'GATE CSE 2004', type: 'mcq', level: 'Easy',
      q: `Given the following input (4322, 1334, 1471, 9679, 1989, 6171, 6173, 4199) and the hash function x mod 10, which of the following statements are true?<ol type="I"><li>9679, 1989, 4199 hash to the same value</li><li>1471, 6171 hash to the same value</li><li>All elements hash to the same value</li><li>Each element hashes to a different value</li></ol>`,
      options: ['I only', 'II only', 'I and II only', 'III or IV'],
      answer: 2,
      think: ['mod 10 = last digit.'],
      steps: ['9679, 1989, 4199 → 9. I ✓.', '1471, 6171 → 1. II ✓.', 'III, IV clearly ✗.', 'Answer = <b>C</b>'],
      trick: 'mod 10 = aakhri digit. 5 second.'
    },
    {
      pyq: 'GATE CSE 1996', type: 'mcq', level: 'Easy',
      q: `An advantage of chained hash table (external hashing) over the open addressing scheme is`,
      options: ['Worst case complexity of search operations is less', 'Space used is less', 'Deletion is easier', 'None of the above'],
      answer: 2,
      think: ['Open addressing mein delete karna mushkil: slot khaali kar diya toh baad wali keys ka search toot jaata hai (tombstone lagana padta hai).', 'Chaining mein bas linked list se node hatao.'],
      steps: ['A: dono ka worst case O(n). ✗', 'B: chaining mein pointers ka extra space. ✗', 'C: ✓. Answer = <b>C</b>'],
      trick: 'Open addressing delete = "DELETED" marker (tombstone). Chaining delete = list se hatao.'
    },
    {
      pyq: 'GATE CSE 1989', type: 'mcq', level: 'Medium',
      q: `A hash table with ten buckets with one slot per bucket is shown below. The symbols S1 to S7 initially entered using a hashing function with linear probing. The maximum number of comparisons needed in searching an item that is not present is<div class="tablewrap"><table class="t"><tr><td>0</td><td>S7</td></tr><tr><td>1</td><td>S1</td></tr><tr><td>2</td><td></td></tr><tr><td>3</td><td>S4</td></tr><tr><td>4</td><td>S2</td></tr><tr><td>5</td><td></td></tr><tr><td>6</td><td>S5</td></tr><tr><td>7</td><td></td></tr><tr><td>8</td><td>S6</td></tr><tr><td>9</td><td>S3</td></tr></table></div>`,
      options: ['4', '5', '6', '3'],
      answer: 1,
      think: ['Unsuccessful search tab rukta hai jab khaali slot mile. Sabse lamba bhara hua cluster dhoondho (wrap-around ke saath).'],
      steps: ['Clusters: 8, 9, 0, 1 (wrap ke saath, 4 bhare) phir 2 khaali.', 'Slot 8 se shuru: 8, 9, 0, 1 compare (4), phir slot 2 khaali dekh ke confirm (5th).', 'Answer = <b>B</b> (5)'],
      trick: 'Max unsuccessful comparisons = (sabse lamba cluster) + 1 (khaali slot check). Wrap-around mat bhoolna.'
    },
    {
      pyq: 'GATE IT 2008', type: 'mcq', level: 'Easy',
      q: `Consider a hash table of size 11 that uses open addressing with linear probing. Let h(k) = k mod 11 be the hash function used. A sequence of records with keys<br>43 36 92 87 11 4 71 13 14<br>is inserted into an initially empty hash table, the bins of which are indexed from zero to ten. What is the index of the bin into which the last record is inserted?`,
      options: ['3', '4', '6', '7'],
      answer: 3,
      think: ['Simulate, mod 11.'],
      steps: ['43 → 10. 36 → 3. 92 → 4. 87 → 10 (bhara) → 0. 11 → 0 (bhara) → 1. 4 → 4 (bhara) → 5.', '71 → 71 mod 11 = 5 (bhara) → 6. 13 → 2. 14 → 3 (bhara) → 4 → 5 → 6 → 7.', 'Answer = <b>D</b> (7)'],
      trick: 'mod 11 jaldi: 11 ke multiples (11, 22, ..., 88) yaad rakho.'
    },
    {
      pyq: 'GATE IT 2007', type: 'mcq', level: 'Medium',
      q: `Consider a hash function that distributes keys uniformly. The hash table size is 20. After hashing of how many keys will the probability that any new key hashed collides with an existing one exceed 0.5?`,
      options: ['5', '6', '7', '10'],
      answer: 1,
      think: ['Ye birthday problem hai. k keys daalne ke baad "kahin na kahin collision ho chuka" ki probability = 1 − P(sab alag).', 'P(sab alag) = (20/20)(19/20)(18/20)...'],
      steps: ['5 keys: 1 × 0.95 × 0.90 × 0.85 × 0.80 = 0.581. Collision prob = 0.419 &lt; 0.5.', '6 keys: 0.581 × 0.75 = 0.436. Collision prob = 0.564 > 0.5. ✓', 'Answer = <b>B</b> (6)'],
      trick: 'Birthday paradox: m slots mein ≈ √(2m ln 2) ≈ 1.18√m keys pe 50% collision. √20 × 1.18 ≈ 5.3 → 6.'
    },
    {
      pyq: 'GATE IT 2006', type: 'mcq', level: 'Easy',
      q: `Which of the following statement(s) is TRUE?<ol type="I"><li>A hash function takes a message of arbitrary length and generates a fixed length code.</li><li>A hash function takes a message of fixed length and generates a code of variable length.</li><li>A hash function may give the same hash value for distinct messages.</li></ol>`,
      options: ['I only', 'II and III only', 'I and III only', 'II only'],
      answer: 2,
      think: ['Hash = kisi bhi lambai ka input → fixed size output. Output kam values ka hai, input anant, toh collision hona tay hai (pigeonhole).'],
      steps: ['I ✓, II ✗ (ulta), III ✓ (collision).', 'Answer = <b>C</b>'],
      trick: 'Pigeonhole: inputs > outputs → do inputs ka same hash zaroor.'
    },
    {
      pyq: 'GATE IT 2005', type: 'mcq', level: 'Easy',
      q: `A hash table contains 10 buckets and uses linear probing to resolve collisions. The key values are integers and the hash function used is key % 10. If the values 43, 165, 62, 123, 142 are inserted in the table, in what location would the key value 142 be inserted?`,
      options: ['2', '3', '4', '6'],
      answer: 3,
      think: ['Simulate.'],
      steps: ['43 → 3. 165 → 5. 62 → 2. 123 → 3 (bhara) → 4.', '142 → 2 (bhara) → 3 → 4 → 5 (sab bhare) → 6.', 'Answer = <b>D</b> (6)'],
      trick: 'Ek cluster (2–5) ban gaya. 142 cluster ke end ke baad baithega.'
    }
  ]
});
