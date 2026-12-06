addTopic({
  id: 'indexing', subject: 'dbms', order: 107, group: 'DBMS: Storage & Indexing', emoji: '📇',
  title: 'Indexing, B Tree aur B+ Tree',
  tagline: 'Kitaab ke peeche wali "index" jaisa: seedha sahi panne pe pahuncho',
  story: `<p>Beta, 1000 panne ki kitaab mein "photosynthesis" dhoondhna hai. Ek tareeka: pehle panne se padhna shuru karo (bahut der). Doosra: kitaab ke peeche <b>index</b> dekho, "photosynthesis ... page 412", seedha wahan jao.</p>
  <p>Database bhi yahi karta hai. Data disk pe <b>blocks</b> (panno) mein rakha hai. Disk se ek block laana bahut mehenga hai, RAM se hazaron guna dheema. Isliye pura khel ye hai: <b>kitne kam blocks padh ke record mil jaaye</b>. Index aur B+ tree isi ke liye bane hain.</p>`,
  sections: [
    {
      title: 'Block, record aur blocking factor',
      html: `<ul><li><b>Blocking factor</b> = ek block mein kitne records = ⌊block size ÷ record size⌋ (unspanned: record do blocks mein nahi bantta).</li>
<li>Records ke liye blocks = ⌈records ÷ blocking factor⌉.</li>
<li>Index entry = (key, pointer). Uska size = key + pointer.</li></ul>
<p><b>Example</b>: 25,000 records, har ek 100 bytes, block 1024 bytes → bf = 10 → 2500 data blocks.</p>
<div class="kid">Floor (⌊ ⌋) jab "kitne fit honge". Ceil (⌈ ⌉) jab "kitne dabbe chahiye".</div>`
    },
    {
      title: 'Index ke prakaar',
      html: `<div class="tablewrap"><table class="t">
<tr><th>Index</th><th>Kis field pe</th><th>Data file sorted?</th><th>Dense / sparse</th></tr>
<tr><td><b>Primary</b></td><td>Key (ordering field)</td><td>Haan, isi key pe</td><td>Sparse: har <b>block</b> ki ek entry</td></tr>
<tr><td><b>Clustering</b></td><td>Non-key, ordering field</td><td>Haan, isi field pe</td><td>Sparse: har alag value ki ek entry</td></tr>
<tr><td><b>Secondary</b></td><td>Koi bhi doosra field</td><td>Is field pe nahi</td><td>Dense: har <b>record</b> ki ek entry</td></tr>
</table></div>
<ul><li><b>Dense</b>: har search-key value ki entry. <b>Sparse</b>: kuch hi values ki (har block ka pehla record, "block anchor").</li>
<li><b>Clustered index</b>: data records usi order mein (ya kareeb) rakhe hain jis order mein index entries.</li>
<li>Secondary index hamesha dense hota hai, kyunki data us order mein nahi hai.</li>
<li>Hash index bhi dense hota hai (order nahi hai, toh "beech wali" values ka andaza nahi laga sakte).</li></ul>`
    },
    {
      title: 'Multilevel index aur search cost',
      html: `<p>Index file khud bahut badi ho toh uska bhi index banao. Har level pe entries ÷ (entries per block).</p>
<p><b>Example</b>: 16384 records, secondary index (dense), entry = 6 + 10 = 16 bytes, block 1024 → 64 entries/block. Level 1 = 16384 ÷ 64 = <b>256</b> blocks. Level 2 = 256 ÷ 64 = <b>4</b> blocks. Level 3 = 1 block.</p>
<div class="remember">Single-level sorted index pe binary search: ⌈log₂ b⌉ block accesses (b = index blocks). Data block mila toh +1 use padhne ke liye.</div>
<p><b>Hashing vs ordered index</b>: barabari (A = c) ke liye hash best. Range (c₁ ≤ A ≤ c₂) ke liye ordered index (B+ tree).</p>
<p><b>Poori table scan</b>: sorted aur heap file mein blocks line se padhte hain → I/O efficient. Unclustered index se scan = har record pe naya random block → bahut mehenga.</p>`
    },
    {
      title: 'B tree aur B+ tree ka dhancha',
      html: `<ul><li>Dono <b>balanced</b>: root se har leaf tak raasta barabar lamba.</li>
<li>Ek node = ek disk block. Ek node mein bahut saare keys → tree bahut chapta (kam levels) → kam disk access. Isliye binary tree nahi, B+ tree.</li>
<li><b>B tree</b>: har node mein key ke saath data pointer bhi.</li>
<li><b>B+ tree</b>: internal nodes mein <b>sirf keys aur child pointers</b> (raasta dikhane ke liye). Saare data pointers <b>leaves</b> mein. Leaves ek linked list mein jude → range query fast.</li></ul>
<div class="kid">B+ tree = railway station ke board. Upar ke board sirf "platform 1–5 is taraf" batate hain. Asli train (data) platform (leaf) pe hai, aur platforms ek line mein jude hain.</div>`
    },
    {
      title: 'Order nikaalna (sabse zyada aane wala calculation)',
      html: `<div class="tablewrap"><table class="t">
<tr><th>Node</th><th>Kya hota hai</th><th>Shart</th></tr>
<tr><td>B+ internal (order p)</td><td>p child pointers, p − 1 keys</td><td>p·P + (p − 1)·K ≤ B</td></tr>
<tr><td>B+ leaf (order n)</td><td>n (key, data pointer) + 1 next-leaf pointer</td><td>n·(K + D) + P ≤ B</td></tr>
<tr><td>B tree node (order p)</td><td>p child pointers, p − 1 (key + data pointer)</td><td>p·P + (p − 1)·(K + D) ≤ B</td></tr>
</table></div>
<p>(B = block size, K = key, P = block/tree pointer, D = data/record pointer.)</p>
<p><b>Example</b>: key 12, pointer 8, block 4096 → 8p + 12(p − 1) ≤ 4096 → 20p ≤ 4108 → p = 205.</p>
<div class="remember">Hamesha neeche round karo (floor). Sawal "keys" pooche toh p − 1, "pointers/order" pooche toh p. Ye farak sabse bada jaal hai.</div>`
    },
    {
      title: 'Kitne levels? Minimum disk access',
      html: `<p>Fanout p wale tree mein h levels ke neeche max p<sup>h</sup> pointers. Records N hon toh levels = ⌈log<sub>p</sub> N⌉ (lagbhag).</p>
<p><b>Example</b>: p = 205, N = 10 lakh. 205² = 42,025 (kam), 205³ ≈ 86 lakh (kaafi) → 3 index levels + 1 data block = <b>4</b> disk accesses.</p>
<p><b>Occupancy</b>: har non-root node kam se kam aadha bhara: order p ho toh min ⌈p/2⌉ children, yaani min ⌈p/2⌉ − 1 keys. <b>Root</b> ko ye chhoot hai (min 2 children, ya leaf ho toh 1 key).</p>`
    },
    {
      title: 'Insertion aur split',
      html: `<ol><li>Sahi leaf dhoondho, wahan key daalo.</li>
<li>Leaf overflow → do mein todo. <b>B+ leaf</b> mein right half ki pehli key parent mein <b>copy</b> hoti hai (leaf mein bhi rehti hai).</li>
<li>Internal node overflow → todo, beech wali key parent mein <b>move</b> (upar chali jaati hai).</li>
<li>Root toota → nayi root → height +1. Tree sirf upar se badhta hai, isliye hamesha balanced.</li></ol>
<p>h levels wale tree mein ek insert se max h splits + 1 nayi root = <b>h + 1</b> naye nodes.</p>
<p><b>Range query</b> (7 ≤ key &lt; 15): root se pehli leaf tak utro, phir leaf list pe chalte jao jab tak 15 na aa jaaye.</p>`
    }
  ],
  formulas: [
    'Blocking factor = ⌊B ÷ R⌋, blocks = ⌈N ÷ bf⌉',
    'Binary search on b index blocks = ⌈log₂ b⌉ (+1 data block)',
    'B+ internal: p·P + (p − 1)·K ≤ B',
    'B+ leaf: n·(K + D) + P ≤ B',
    'B tree: p·P + (p − 1)·(K + D) ≤ B',
    'Min keys (non-root) = ⌈p/2⌉ − 1, min children = ⌈p/2⌉',
    'Access for record = (index levels) + 1'
  ],
  traps: [
    'Order (pointers) aur max keys (order − 1) mein farak. Sawal dhyan se padho.',
    'B+ internal node mein data pointer nahi hota. B tree ke har node mein hota hai.',
    'Secondary index dense hota hai: entries = records, blocks nahi.',
    'Primary index sparse: entries = data blocks.',
    'Hash index range query mein bekaar.',
    'Root ko half-full rule se chhoot hai.'
  ],
  questions: []
});
