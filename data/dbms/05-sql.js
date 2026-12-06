addTopic({
  id: 'sql', subject: 'dbms', order: 105, group: 'DBMS: Query Languages', emoji: '🗃️',
  title: 'SQL: Queries, NULL, Nested Queries',
  tagline: 'Table do, query chalao, rows gino: GATE ka sabse pyaara khel',
  story: `<p>Beta, ek school register socho. Usme har bachche ki ek line hai: naam, class, marks. Principal sahab bolte hain: "Mujhe class 8 ke woh bachche batao jinke marks 80 se zyada hain." Tum ungli rakh ke har line padhte ho, shart dekhte ho, aur naam likh lete ho.</p>
  <p>SQL bas yahi hai. <b>FROM</b> = kaunsa register kholna hai. <b>WHERE</b> = har line pe shart. <b>SELECT</b> = kaunse column likhne hain. Computer ungli ki jagah loop chalata hai. GATE mein bhi aksar table de dete hain aur poochte hain "kitni rows aayengi". Toh hum bhi ungli waala tareeka hi seekhenge.</p>`,
  sections: [
    {
      title: 'Query ka dhancha aur chalne ka asli order',
      html: `<pre>SELECT   columns        -- 5. kya dikhana hai
FROM     tables         -- 1. kaunsi tables (kai hon toh cross product)
WHERE    row ki shart   -- 2. har row pe filter
GROUP BY columns        -- 3. groups banao
HAVING   group ki shart -- 4. groups pe filter
ORDER BY columns        -- 6. sort</pre>
<div class="remember">Likhte SELECT pehle hain, par chalta <b>FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY</b> hai. Isi order mein dimaag chalao.</div>
<p><b>FROM R, S</b> = R × S (har R row har S row ke saath). Agar WHERE mein join ki shart bhool gaye toh poora cross product bachta hai. GATE 2019 isi pe tha.</p>
<div class="kid">FROM mein do tables likhna = do registers ki har line ka jodi banana. 3 line × 2 line = 6 jodiyan. Columns jud jaate hain: 3 + 2 = 5.</div>`
    },
    {
      title: 'SQL bag hai, set nahi (duplicates!)',
      html: `<p>Relational algebra mein duplicates apne aap hat jaate hain. <b>SQL mein nahi</b>. SQL ka result ek "bag" (thaila) hai jisme ek hi cheez kai baar aa sakti hai.</p>
<ul><li>Duplicates hatane ke liye <b>SELECT DISTINCT</b> likhna padta hai.</li>
<li>Join karne se rows ka "guna" hota hai: R ki ek row se S ki 3 rows match hon toh woh R row 3 baar aayegi.</li>
<li><b>IN / EXISTS</b> sirf haan-na poochte hain, isliye R ki row ek hi baar aati hai, chahe S mein kitne bhi match hon.</li></ul>
<div class="remember">"WHERE a IN (SELECT a FROM S)" ≠ "FROM R, S WHERE R.a = S.a". Join mein duplicates badh sakte hain. Same banana ho toh S se pehle DISTINCT a nikaalo, phir join karo.</div>
<p>Table mein bhi duplicate rows ho sakti hain (agar primary key na ho). Index ke bina bhi SQL chalti hai. Ek table mein do columns ka naam same nahi ho sakta.</p>`
    },
    {
      title: 'Aggregates aur NULL',
      html: `<p>COUNT, SUM, AVG, MAX, MIN ek group ko ek number bana dete hain.</p>
<div class="tablewrap"><table class="t">
<tr><th>Function</th><th>NULL ke saath kya karta hai</th></tr>
<tr><td>COUNT(*)</td><td>Saari rows ginta hai, NULL wali bhi</td></tr>
<tr><td>COUNT(col)</td><td>Sirf woh rows jinme col NULL nahi</td></tr>
<tr><td>SUM, AVG, MAX, MIN</td><td><b>NULL ko ignore</b> karte hain (jaise woh row hai hi nahi)</td></tr>
</table></div>
<p>Example: marks = 10, 20, 30, NULL. Sabme +5 karo: 15, 25, 35, NULL (NULL + 5 = NULL). AVG = (15+25+35)/3 = <b>25</b>, 4 se divide nahi!</p>
<div class="kid">NULL matlab "pata nahi". Jo pata nahi uska average mein hissa kaise lein? Isliye usko chhod dete hain.</div>`
    },
    {
      title: 'GROUP BY aur HAVING',
      html: `<p>GROUP BY same value waali rows ko ek dabbe mein daal deta hai. Har dabbe se <b>ek</b> output row nikalti hai.</p>
<ul><li><b>WHERE</b> group banne se pehle rows chhaanta hai. <b>HAVING</b> baad mein poore groups chhaanta hai.</li>
<li>SELECT mein sirf woh columns aa sakte hain jo GROUP BY mein hain, ya aggregate ke andar hain. Warna <b>error</b>.</li>
<li>GROUP BY naam pe kiya aur do bachchon ka naam same hai, toh dono ek hi group mein! (GATE 2015)</li></ul>
<div class="remember">"WHERE sex = 'M' GROUP BY dept HAVING avg(salary) &gt; (select avg(salary) from Employee)": andar wali query <b>poori company</b> ka average hai (usme WHERE nahi lagta). Bahar ka avg sirf male employees ka hai, kyunki WHERE pehle chala.</div>
<p>Rows ginne ke liye trick: output rows = <b>kitne alag groups bache</b>.</p>`
    },
    {
      title: 'Nested queries: IN, EXISTS, ANY, ALL',
      html: `<div class="tablewrap"><table class="t">
<tr><th>Likha</th><th>Matlab</th><th>Subquery khaali ho toh</th></tr>
<tr><td>x IN (S)</td><td>x, S mein kahin hai</td><td>false</td></tr>
<tr><td>EXISTS (S)</td><td>S mein kam se kam ek row hai</td><td>false</td></tr>
<tr><td>NOT EXISTS (S)</td><td>S bilkul khaali hai</td><td>true</td></tr>
<tr><td>x &gt; ANY (S)</td><td>x, S ke <b>kisi ek</b> se bada (= x &gt; min)</td><td>false</td></tr>
<tr><td>x &gt; ALL (S)</td><td>x, S ke <b>har ek</b> se bada (= x &gt; max)</td><td><b>true</b> (!)</td></tr>
</table></div>
<div class="remember">"&gt; ALL (khaali set)" hamesha TRUE. Koi aisa nahi jisse haara, toh sabse jeeta. GATE 2012 aur 2017 dono ne isi pe phansaya.</div>
<p><b>Correlated subquery</b>: andar wali query bahar wali row (jaise S.sNo) ko use karti hai. Toh bahar ki har row ke liye andar wali dobara chalti hai. Haath se karte waqt bahar ki har row ke liye ek line mein andar ka result likho.</p>
<p><b>Ranking trick</b>: "kitne mujhse bade hain" &lt; 5 → main top 5 mein hoon. COUNT wali correlated query isi tarah rank nikaalti hai.</p>`
    },
    {
      title: '"Sab / har" wali queries: NOT EXISTS ... EXCEPT',
      html: `<p>SQL mein division (÷) nahi hai. "Jisne D01 ke <b>saare</b> courses liye" aise likhte hain:</p>
<pre>SELECT * FROM Student S WHERE NOT EXISTS (
   (SELECT cNo FROM Course WHERE dNo = 'D01')
   EXCEPT
   (SELECT cNo FROM Register WHERE sNo = S.sNo) )</pre>
<p>Padho aise: "D01 ke courses mein se tumhare liye hue courses hatao. Kuch nahi bacha? Matlab tumne sab liye."</p>
<p>Doosra roop: "NOT EXISTS (customer jiska rating GOOD nahi)" = <b>saare</b> customers GOOD.</p>
<div class="kid">"Koi aisa nahi jo fail hua" = "sab pass". Ye double negative hi "for all" banata hai.</div>`
    },
    {
      title: 'NULL aur teen-raasta logic (TRUE, FALSE, UNKNOWN)',
      html: `<p>NULL se koi bhi comparison (=, &lt;, &gt;, ≠) ka result <b>UNKNOWN</b> hai. WHERE sirf TRUE wali rows rakhta hai, UNKNOWN wali phenk deta hai.</p>
<ul><li>x = NULL kabhi true nahi. NULL check ke liye <b>IS NULL</b>.</li>
<li>NOT(UNKNOWN) = UNKNOWN. Par agar sawal kahe "NULL comparisons ko FALSE maano", toh NOT(FALSE) = TRUE ban jaata hai. Tab <b>x ≠ 5</b> (false) aur <b>NOT(x = 5)</b> (true) alag ho jaate hain.</li></ul>
<div class="remember">x ≠ 5 aur NOT(x = 5) NULL ke saath alag behave kar sakte hain. Baaki jagah same.</div>`
    },
    {
      title: 'Joins in SQL: inner, outer, natural',
      html: `<ul><li><b>INNER JOIN</b>: sirf match wali rows.</li>
<li><b>LEFT OUTER</b>: inner + left ki bina-partner rows (right side NULL).</li>
<li><b>RIGHT OUTER</b>: inner + right ki bina-partner rows.</li>
<li><b>FULL OUTER</b>: inner + dono taraf ki bina-partner rows = baaki teeno ka superset.</li>
<li><b>NATURAL JOIN</b>: same naam wale saare columns pe barabari. Do subqueries mein ek hi column common hai toh usi pe join hoga, aur duplicates guna ho jaate hain.</li></ul>
<div class="kid">Natural join rows ginne ki trick: har common value ke liye (left mein kitni) × (right mein kitni), phir sab jodo.</div>`
    },
    {
      title: 'Constraints: primary key, foreign key, cascade',
      html: `<ul><li><b>Primary key</b> NULL nahi ho sakti aur repeat nahi ho sakti.</li>
<li><b>Foreign key</b> NULL ho sakti hai (matlab "abhi kisi se juda nahi"). Par NULL ke alawa jo value ho woh parent table mein honi chahiye.</li>
<li>Foreign key ko parent ki <b>poori</b> primary key ko refer karna padta hai. Primary key (a, b) hai toh sirf a ko refer nahi kar sakte.</li>
<li><b>ON DELETE CASCADE</b>: parent row hatao toh usko refer karne wali child rows bhi hat jaati hain, aur ye <b>chain</b> mein aage chalta hai.</li></ul>
<div class="remember">Child ki FK ko NULL karna: allowed. Parent ki PK ko NULL karna: kabhi nahi.</div>`
    },
    {
      title: 'Index kab madad karta hai',
      html: `<ul><li><b>Hash index</b>: sirf barabari (=) ke liye. Range (&gt;, &lt;) mein bekaar.</li>
<li><b>B+ tree</b>: barabari aur range dono ke liye.</li></ul>
<p>Toh "rating &gt; 3.4" ke liye B+ tree chahiye; "Name = 'Comedy'" ke liye hash bhi chalega.</p>`
    }
  ],
  formulas: [
    'Chalne ka order: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY',
    'FROM R, S: rows = |R| × |S|, columns = cols(R) + cols(S)',
    'x &gt; ALL(∅) = TRUE, x &gt; ANY(∅) = FALSE, EXISTS(∅) = FALSE',
    'x &gt; ANY(S) ≡ x &gt; min(S); x &gt; ALL(S) ≡ x &gt; max(S)',
    'AVG/SUM/MAX/MIN/COUNT(col) NULL ignore; COUNT(*) sab ginta hai',
    'Selection estimate: |r| × P(shart), P(A ∨ B) = P(A) + P(B) − P(A)P(B)'
  ],
  traps: [
    'Andar wali subquery pe bahar ka WHERE nahi lagta. (SELECT avg(salary) FROM emp) poori company ka average hai.',
    'SQL duplicates nahi hatati. Join se rows guna ho sakti hain, IN se nahi.',
    'WHERE mein join ki shart nahi likhi toh cross product hai, rows bahut zyada.',
    'GROUP BY naam par hai toh same naam ke do log ek row ban jaate hain.',
    'SELECT mein GROUP BY se bahar ka column (bina aggregate) = syntax error.',
    'NULL + 5 = NULL, aur AVG NULL wali row ko denominator mein bhi nahi ginta.'
  ],
  questions: []
});
