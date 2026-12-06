addTopic({
  id: 'normalization', subject: 'dbms', order: 106, group: 'DBMS: Normalization', emoji: '🧹',
  title: 'Functional Dependencies aur Normalization',
  tagline: 'Closure nikaalo, key dhoondho, normal form pehchano: DBMS ka sabse scoring hissa',
  story: `<p>Beta, ek school ki register socho jisme har line mein likha hai: roll no, naam, class teacher ka naam, class teacher ka phone. Class 8 mein 40 bachche hain toh teacher ka phone <b>40 baar</b> likha hai. Kal phone badla toh 40 jagah badalna padega. Ek jagah bhool gaye toh register jhooth bolne lagega.</p>
  <p>Iska ilaaj: teacher ki alag chhoti register banao, jisme har teacher ek baar. Bachchon wali register mein sirf class likho. Isi "todne" ko <b>normalization</b> kehte hain. Aur kahan todna hai, ye <b>functional dependencies</b> (FD) batati hain: "class pata hai toh teacher pata hai".</p>`,
  sections: [
    {
      title: 'Functional dependency (FD) kya hai',
      html: `<p><b>X → Y</b> matlab: agar do rows mein X same hai toh Y bhi same hona chahiye. "X jaano, Y apne aap pata."</p>
<ul><li>Roll_no → Naam (ek roll no ka ek hi naam).</li>
<li>Naam → Roll_no zaruri nahi (do "Raj" ho sakte hain).</li></ul>
<p><b>Table se FD check karna</b>: X ki har value ke liye dekho, Y ek hi hai? Ek bhi jodi aisi mili jisme X same aur Y alag → FD <b>tooti</b>.</p>
<div class="remember">Ek instance se sirf ye pakka keh sakte ho ki koi FD <b>nahi</b> hai (counter-example mil gaya). Ki FD <b>hai</b>, ye ek instance se pakka nahi kehte, kyunki kal nayi row aa sakti hai.</div>
<p><b>Trivial FD</b>: Y ⊆ X, jaise {P, S} → {S}. Ye hamesha sach hai.</p>`
    },
    {
      title: 'Armstrong ke niyam',
      html: `<div class="tablewrap"><table class="t">
<tr><th>Niyam</th><th>Kya kehta hai</th></tr>
<tr><td>Reflexivity</td><td>Y ⊆ X → X → Y</td></tr>
<tr><td>Augmentation</td><td>X → Y → XZ → YZ (dono taraf kuch bhi jodo)</td></tr>
<tr><td>Transitivity</td><td>X → Y, Y → Z → X → Z</td></tr>
<tr><td>Union (nikaala hua)</td><td>X → Y, X → Z → X → YZ</td></tr>
<tr><td>Decomposition</td><td>X → YZ → X → Y aur X → Z</td></tr>
<tr><td>Pseudo-transitivity</td><td>X → Y, WY → Z → WX → Z</td></tr>
</table></div>
<div class="remember">Galat niyam (jaal): <b>XY → Z se X → Z nahi nikalta</b>. Left side ko todna mana hai. Right side ko todna allowed hai.</div>`
    },
    {
      title: 'Attribute closure X⁺: sabse kaam ka tool',
      html: `<p>X⁺ = X se jo kuch bhi pata chal sakta hai. Tareeka:</p>
<ol><li>Shuru mein result = X.</li><li>Har FD A → B dekho. Agar A poora result mein hai toh B jod do.</li><li>Jab tak kuch naya jud raha hai, dohraate raho.</li></ol>
<p><b>Example</b>: AB → CD, AF → D, DE → F, C → G, F → E, G → A. {C, F}⁺ = C, F → G (C → G) → E (F → E) → A (G → A) → D (AF → D) = {A, C, D, E, F, G}.</p>
<div class="kid">Closure = dominoes. Pehla girao, jo jo gir sakta hai sab girta jaata hai.</div>
<p><b>Kya X → Y nikalta hai?</b> Bas X⁺ nikaalo aur dekho Y usme hai ya nahi. Har "kaunsi FD implied hai" sawal isi se hota hai.</p>`
    },
    {
      title: 'Keys dhoondhne ki topper trick',
      html: `<ul><li><b>Super key</b>: K⁺ = saare attributes.</li><li><b>Candidate key</b>: minimal super key (koi attribute hatao toh super key nahi rehti).</li>
<li><b>Prime attribute</b>: kisi bhi candidate key ka hissa.</li></ul>
<div class="remember">Jo attribute kisi FD ke <b>right side pe kabhi nahi</b> aata, woh <b>har</b> candidate key mein hoga. Wahi se shuru karo.</div>
<p><b>Example</b>: CH → G, A → BC, B → CFH, E → A, F → EG (attributes ABCDEFGH). D kahin right side pe nahi → har key mein D. A⁺ = ABCEFGH (sirf D nahi) → AD key. Isi tarah BD, ED, FD bhi keys. CH⁺ chhota hai. Kul <b>4</b> keys.</p>
<p><b>Superkeys ginna</b>: agar sirf ek key K hai aur n attributes hain, superkeys = 2<sup>n − |K|</sup>. Do keys hon toh inclusion-exclusion: |A| + |B| − |A ∩ B|.</p>`
    },
    {
      title: 'Minimal (canonical) cover',
      html: `<ol><li>Right side ko ek-ek attribute mein todo (X → AB = X → A, X → B).</li>
<li>Left side se faltu attribute hatao: XY → Z mein agar X⁺ mein Z hai toh Y faltu.</li>
<li>Puri FD faltu hai? Use hata ke baaki se closure nikaalo. Phir bhi mil gayi toh hata do.</li></ol>
<p>Example: V → W, VW → X, Y → VX, Y → Z. VW → X mein W faltu (V → W) → V → X. Y → X faltu (Y → V → X). Bacha: V → W, V → X, Y → V, Y → Z.</p>`
    },
    {
      title: 'Normal forms: seedhi seedhi',
      html: `<div class="tablewrap"><table class="t">
<tr><th>Form</th><th>Shart</th><th>Kya mana hai</th></tr>
<tr><td>1NF</td><td>Har cell mein ek atomic value</td><td>Set/list wali cell (jaise courses = {DS, OS})</td></tr>
<tr><td>2NF</td><td>1NF + koi <b>partial dependency</b> nahi</td><td>Key ka <b>tukda</b> → non-prime attribute</td></tr>
<tr><td>3NF</td><td>Har non-trivial X → A mein: X super key hai <b>ya</b> A prime hai</td><td>Non-key → non-prime (transitive)</td></tr>
<tr><td>BCNF</td><td>Har non-trivial X → A mein: X super key hai</td><td>Left side super key nahi, chahe A prime ho</td></tr>
</table></div>
<div class="remember">Check karne ka order: (1) saari candidate keys nikaalo. (2) Prime attributes likho. (3) Har FD pe poocho: left side super key hai? Haan → theek. Nahi → right side prime hai? Haan → 3NF theek par BCNF fail. Nahi → left side key ka tukda hai? Haan → 2NF fail. Nahi → 3NF fail.</div>
<ul><li>BCNF ⊂ 3NF ⊂ 2NF ⊂ 1NF (har BCNF wala 3NF bhi hai).</li>
<li>Do attributes wali har relation BCNF mein hoti hai.</li>
<li>Saari keys single attribute ki hon → partial dependency ho hi nahi sakti → kam se kam 2NF.</li>
<li>Saare attributes prime hon → kam se kam 3NF (par BCNF zaruri nahi).</li></ul>
<p><b>Classic</b>: R(A, B, C), AB → C, C → A. Keys AB, BC. C → A: C super key nahi, par A prime → 3NF haan, BCNF nahi.</p>`
    },
    {
      title: 'Decomposition: lossless join',
      html: `<p>Table ko R1 aur R2 mein toda. Wapas join karne pe <b>bilkul wahi</b> table aani chahiye, extra jhoothi rows nahi.</p>
<div class="remember">Lossless shart: <b>R1 ∩ R2 → R1</b> ya <b>R1 ∩ R2 → R2</b>. Yaani common attributes kisi ek tukde ki super key hon.</div>
<p>Common attribute hi na ho → join = cross product → <b>lossy</b>. Jaise R(A, B, C, D), A → B, C → D ko (A, B) aur (C, D) mein toda: koi common nahi → lossy.</p>
<p>Kai tukde hon toh do-do karke jodo. Har baar common attributes check karo.</p>`
    },
    {
      title: 'Decomposition: dependency preserving',
      html: `<p>Har original FD ko tukdon ki FDs se hi check kar pao (bina join kiye). Har tukde mein jo FDs pure andar aati hain unka union lo, uska closure original jaisa hona chahiye.</p>
<p>Agar preserve nahi hui toh har insert pe FD check karne ke liye tables ko <b>join</b> karna padega. (GATE DA 2025 ne yahi poocha.)</p>
<div class="tablewrap"><table class="t">
<tr><th></th><th>Lossless</th><th>Dependency preserving</th></tr>
<tr><td>3NF tak todna</td><td>Hamesha possible</td><td>Hamesha possible (saath mein)</td></tr>
<tr><td>BCNF tak todna</td><td>Hamesha possible</td><td><b>Hamesha nahi</b></td></tr>
</table></div>
<p>BCNF decomposition ke baad FDs ki wajah se redundancy <b>zero</b> hoti hai. Isliye do decompositions mein kaun BCNF hai pehchanna ho toh <b>BCNF definition</b> se check karo.</p>`
    },
    {
      title: 'Multivalued dependency aur 4NF (thoda sa)',
      html: `<p><b>A →→ B</b>: A ki ek value ke saath B ki values ka ek set judta hai, jo baaki columns se independent hai. (Ek teacher ke kai subjects aur kai hobbies, aapas mein koi lena-dena nahi.)</p>
<ul><li>Har FD ek MVD bhi hai: A → B ⇒ A →→ B.</li><li>MVD se FD nahi nikalti.</li><li>4NF = BCNF + koi non-trivial MVD jiska left side super key na ho.</li></ul>`
    },
    {
      title: 'Teen level ka schema',
      html: `<div class="tablewrap"><table class="t">
<tr><th>Level</th><th>Kya hai</th></tr>
<tr><td>External schema</td><td>Views (har user ko jo dikhe)</td></tr>
<tr><td>Logical (conceptual) schema</td><td>Relations, tables aur unke columns</td></tr>
<tr><td>Physical schema</td><td>File organization, indexes, disk pe kaise rakha</td></tr>
</table></div>`
    }
  ],
  formulas: [
    'X → Y implied hai ⇔ Y ⊆ X⁺',
    'K super key ⇔ K⁺ = R',
    'Right side pe kabhi na aane wala attribute har key mein hota hai',
    'Ek key K, n attributes: superkeys = 2<sup>n − |K|</sup>',
    'Lossless: (R1 ∩ R2) → R1 ya (R1 ∩ R2) → R2',
    '3NF: X super key YA A prime. BCNF: X super key (bas)',
    'X, Y non-empty, disjoint FDs on n attributes: 3<sup>n</sup> − 2·2<sup>n</sup> + 1'
  ],
  traps: [
    'XY → Z se X → Z ya Y → Z nahi nikalta.',
    'Partial dependency sirf tab jab right side non-prime ho.',
    'Prime attribute right side pe ho toh 3NF bach jaata hai, BCNF nahi.',
    'Ek instance se FD "hai" nahi kehte, sirf "nahi hai" keh sakte ho.',
    'Highest normal form poocha ho toh saari candidate keys pehle nikaalo. Ek key bhool gaye toh prime attributes galat aayenge.',
    'BCNF mein lossless + dependency preserving decomposition hamesha possible nahi.'
  ],
  questions: []
});
