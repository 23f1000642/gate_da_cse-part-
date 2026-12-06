addTopic({
  id: 'relational-algebra', subject: 'dbms', order: 103, group: 'DBMS: Query Languages', emoji: '🧮',
  title: 'Relational Algebra aur Joins',
  tagline: 'Tables pe chhanni, kainchi aur gond: σ, π, ⋈, −, ÷',
  story: `<p>Beta, maa ke paas chawal ki bori hai. Kankad nikaalne ke liye <b>chhanni</b> chalati hai (sirf achhe daane bachte hain). Ye hai <b>selection σ</b>: rows chhaanti hai.</p>
  <p>Phir maa sabzi ka sirf kaam ka hissa <b>kaat</b> leti hai (dandi phenk di). Ye hai <b>projection π</b>: columns kaatti hai. Aur do cheezon ko <b>jodna</b> (daal + chawal) hai <b>join ⋈</b>. Relational algebra bas yahi chhote-chhote auzaar hain. Har auzaar ek table leta hai, ek nayi table deta hai. Inhe jod-jod ke koi bhi sawal pooch sakte ho.</p>`,
  sections: [
    {
      title: 'Basic operators (6 ki team)',
      html: `<div class="tablewrap"><table class="t">
<tr><th>Operator</th><th>Kaam</th><th>Example</th></tr>
<tr><td><b>σ</b> selection</td><td>Rows chhaanto (condition se)</td><td>σ<sub>age &gt; 14</sub>(Student)</td></tr>
<tr><td><b>π</b> projection</td><td>Columns chuno, <b>duplicates hata do</b></td><td>π<sub>name</sub>(Student)</td></tr>
<tr><td><b>×</b> cross product</td><td>Har row × har row</td><td>m rows × n rows = mn rows</td></tr>
<tr><td><b>∪</b> union</td><td>Dono ki rows (union-compatible chahiye)</td><td>R ∪ S</td></tr>
<tr><td><b>−</b> difference</td><td>R mein hai, S mein nahi</td><td>R − S</td></tr>
<tr><td><b>ρ</b> rename</td><td>Table/column ka naya naam</td><td>ρ<sub>T(a, b)</sub>(R)</td></tr>
</table></div>
<p>Baaki sab inse bante hain: <b>∩</b> = R − (R − S). <b>Join</b> = σ(×). <b>Division</b> = π, ×, − se.</p>
<div class="remember">Relational algebra <b>set</b> pe chalta hai: π ke baad duplicates hat jaate hain. SQL ka SELECT duplicates rakhta hai (jab tak DISTINCT na ho).</div>
<div class="kid">Relational algebra mein <b>sum, count, average</b> (aggregate) nahi hai, aur <b>transitive closure</b> ("kahan-kahan tak pahunch sakte ho") bhi nahi. Ye do cheezein yaad rakho, GATE ne 3 baar poochha hai.</div>`
    },
    {
      title: 'Joins ki family',
      html: `<div class="tablewrap"><table class="t">
<tr><th>Join</th><th>Kya karta hai</th></tr>
<tr><td>Theta join R ⋈<sub>θ</sub> S</td><td>σ<sub>θ</sub>(R × S)</td></tr>
<tr><td>Equi join</td><td>θ mein sirf "="</td></tr>
<tr><td><b>Natural join</b> R ⋈ S</td><td>Same naam wale saare columns pe "=", aur woh column ek hi baar</td></tr>
<tr><td>Left outer join (⟕)</td><td>Natural join + R ki bachi rows (S wale columns NULL)</td></tr>
<tr><td>Right outer (⟖) / Full outer (⟗)</td><td>Same, S ki / dono ki bachi rows</td></tr>
<tr><td>Semi join R ⋉ S</td><td>R ki sirf wo rows jinka S mein partner hai (sirf R ke columns)</td></tr>
</table></div>
<p><b>Size ke sawal</b>: R ki m rows, S ki n rows.</p>
<ul><li>Cross product: exactly mn. Koi bhi join: <b>0 se mn</b>.</li>
<li>Natural join common column pe agar wo <b>S ki key</b> hai → har R row max ek partner → max <b>m</b>.</li>
<li>Agar common column R mein FK hai jo S ki key ko refer kare (aur NOT NULL) → exactly m.</li>
<li>Koi common column nahi → natural join = cross product.</li></ul>`
    },
    {
      title: 'Division ÷ ("sab ke saath" wale sawal)',
      html: `<p>"Wo students jinhone <b>saare</b> courses kiye", "wo customer jinke <b>har</b> branch mein loan hain" → <b>division</b>.</p>
<div class="tablewrap"><table class="t"><tr><th colspan="2">Enrol (name, course)</th><th></th><th>Courses</th></tr>
<tr><td>Asha</td><td>DB</td><td></td><td>DB</td></tr><tr><td>Asha</td><td>AI</td><td></td><td>AI</td></tr><tr><td>Ravi</td><td>DB</td><td></td><td></td></tr></table></div>
<p>Enrol ÷ Courses = {Asha} (Ravi ne AI nahi kiya).</p>
<div class="remember">R(A, B) ÷ S(B) = π<sub>A</sub>(R) − π<sub>A</sub>( (π<sub>A</sub>(R) × S) − R ). Matlab: "sab possible jodiyan" mein se jo asal mein nahi hain, unke A ko hata do.</div>
<div class="kid">Expression mein "(kuch) × (sab) − (asal)" dikhe → ye "kisi ek ke saath missing" dhoondh raha hai. Phir use total se ghatao toh "sab ke saath" mil jaata hai.</div>`
    },
    {
      title: 'Expression padhne ka topper tareeka',
      html: `<ol><li><b>Andar se bahar</b> padho. Har step pe likho: "ye table kya rakhti hai?"</li>
<li><b>A − B</b> wale sawal: B ko "jo nahi chahiye" padho. Jaise: "saari ladkiyan − (jinke marks kisi ladke se kam ya barabar)" = jinke marks <b>sab</b> ladkon se zyada.</li>
<li><b>Self join</b> (ρ se copy) + condition age &gt; age1 → "kisi se bada" → sab ko chhod ke jo sabse chhote hain.</li>
<li>Sawal mein table di ho → <b>chhoti table bana ke chalao</b>. Dimaag pe bharosa mat karo.</li></ol>
<p><b>Optimization rules</b>: σ ko jitna jaldi ho sake neeche (join se pehle) le jao. σ<sub>F1</sub>(σ<sub>F2</sub>(r)) = σ<sub>F1 ∧ F2</sub>(r). π<sub>A1</sub>(π<sub>A2</sub>(r)) = π<sub>A1</sub>(r) agar A1 ⊆ A2.</p>
<p><b>π ke baad σ</b> tabhi chal sakta hai jab condition wale columns projection mein bache hon.</p>`
    },
    {
      title: 'Join ki cost (nested loop)',
      html: `<p>Do tables, m aur n rows, b<sub>r</sub> aur b<sub>s</sub> blocks.</p>
<ul><li><b>Record nested loop</b> (outer R): b<sub>r</sub> + (rows of R) × b<sub>s</sub>.</li>
<li><b>Block nested loop</b> (outer R): b<sub>r</sub> + b<sub>r</sub> × b<sub>s</sub>.</li></ul>
<div class="remember">Outer loop mein <b>chhoti</b> table rakho (kam rows / kam blocks). Dono formula try karke minimum lo.</div>`
    }
  ],
  formulas: [
    'Basic: σ, π, ×, ∪, −, ρ. Derived: ∩, ⋈, ÷.',
    'R ∩ S = R − (R − S).',
    'Join size: 0 se m·n. Common column S ki key → max m.',
    'Division = π<sub>A</sub>(R) − π<sub>A</sub>((π<sub>A</sub>(R) × S) − R).',
    'RA mein aggregate (SUM, COUNT) aur transitive closure nahi hote.',
    'SQL SELECT = π (duplicates ke saath). SQL WHERE = σ.'
  ],
  traps: [
    'SQL ka SELECT = projection π hai, selection σ nahi!',
    'π duplicate hatata hai: rows ginne wale sawal mein dhyan.',
    'Outer join mein NULL wali rows bhi ginti mein aati hain.',
    'Natural join mein <b>saare</b> same-naam columns pe match hota hai, sirf ek pe nahi.',
    'Division mein "kam se kam ek" aur "sab" ka fark samjho.'
  ],
  questions: []
});
