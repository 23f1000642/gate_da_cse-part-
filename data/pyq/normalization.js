(function () {
  const tb = (head, rows) => `<div class="tablewrap"><table class="t"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;

  addPYQ('normalization', {
    trend: `<p><b>FD aur normalization ke 52 objective PYQs (1997–2026)</b>. CSE mein lagbhag har saal 1–2 sawal. GATE DA ne bhi pakad liya: <b>DA 2025 (×2)</b>, <b>DS&amp;AI 2024</b>. Sabse zyada <b>closure se FD/key nikaalo</b> aur <b>normal form pehchano</b> aate hain.</p>
<div class="tablewrap"><table class="t">
<tr><th>Pattern</th><th>Kitni baar</th><th>Example PYQs</th></tr>
<tr><td><b>Closure: kaunsi FD nikalti hai / key kya hai</b></td><td>16</td><td><b>DA 2025</b>, <b>DS&amp;AI 2024</b>, CSE 2026 (×2), 2024, 2021, 2017, 2015, 2014 (×2), 2013, 2006, 1999, IT 2005, 2006, 2007</td></tr>
<tr><td><b>Highest normal form batao</b></td><td>14</td><td>CSE 2025 (×2), 2018, 2016, 2013, 2009, 2008, 2004, 2003, 1999, 1997, IT 2008, 2005, 2004</td></tr>
<tr><td><b>Theory statements</b> (true/false)</td><td>9</td><td>CSE 2026, 2024, 2022, 2020, 2012, 2007, 2005, 2002, 1998</td></tr>
<tr><td><b>Decomposition</b>: lossless / dependency preserving</td><td>7</td><td><b>DA 2025</b>, CSE 2021, 2019, 2002, 2001 (×2), IT 2008</td></tr>
<tr><td>Superkeys / FDs ginna</td><td>3</td><td>CSE 2024, 2022, 2016</td></tr>
<tr><td>Table se FD check, schema levels</td><td>3</td><td>CSE 2026, 2002, 2000</td></tr>
</table></div>
<div class="remember">Topper ka tareeka: kaagaz pe FDs likho, phir <b>"right side pe kabhi nahi aaye"</b> attributes gol karo. Wahi key ka core hai. Uska closure nikaalo. 80% sawal yahin khatam.</div>
<div class="remember">Normal form wale sawal mein <b>har FD pe teen sawal</b>: left side super key? right side prime? left side key ka tukda?</div>`,
    qs: [
      {
        pyq: 'GATE DA 2025', type: 'msq', level: 'Medium',
        q: `Consider a database relation R with attributes ABCDEFG, and having the following functional dependencies:<br>A → BCEF, &nbsp; E → DG, &nbsp; BC → A<br>Which of the following statements is/are correct?`,
        options: ['A is the only candidate key of R', 'A, BC are the candidate keys of R', 'A, BC, E are the candidate keys of R', 'Relation R is not in Boyce-Codd Normal Form (BCNF)'],
        answer: [1, 3],
        think: ['Har left side ka closure nikaalo: A, E, BC. Jiska closure poora ABCDEFG ho, woh key.'],
        steps: [
          'A⁺ = A, B, C, E, F → (E → DG) D, G = ABCDEFG → A key ✔',
          'BC⁺ = B, C → A → phir sab = ABCDEFG → BC key ✔ (B⁺, C⁺ akele chhote hain, toh minimal).',
          'E⁺ = E, D, G → key nahi.',
          'E → DG: E super key nahi → BCNF toota ✔',
          'Answer = <b>B, D</b>'
        ],
        trick: 'Jo left side kisi key ko wapas paida kare (BC → A, aur A key hai), woh bhi key hai.'
      },
      {
        pyq: 'GATE DA 2025', type: 'mcq', level: 'Easy',
        q: `If a relational decomposition is not dependency-preserving, which one of the following relational operators will be executed more frequently in order to maintain the dependencies?`,
        options: ['Selection', 'Projection', 'Join', 'Set union'],
        answer: 2,
        think: ['FD kisi ek tukde mein poori nahi baithi. Toh check kaise karoge? Tukdon ko wapas jodna padega.'],
        steps: ['FD X → Y ke attributes alag-alag tables mein hain.', 'Har insert/update pe FD check karne ke liye tables ko <b>join</b> karna padega.', 'Answer = <b>C</b>'],
        trick: 'Dependency preserve nahi = check ke liye join.'
      },
      {
        pyq: 'GATE DS&AI 2024', type: 'msq', level: 'Medium',
        q: `Given the relational schema R = (U, V, W, X, Y, Z) and the set of functional dependencies:<br>{U → V, U → W, WX → Y, WX → Z, V → X}<br>Which of the following functional dependencies can be derived from the above set?`,
        options: ['VW → YZ', 'WX → YZ', 'VW → U', 'VW → Y'],
        answer: [0, 1, 3],
        think: ['Har option ke left side ka closure nikaalo. Right side usme hai toh derive hoti hai.'],
        steps: ['VW⁺ = V, W → X (V → X) → Y, Z (WX → YZ) = VWXYZ. U nahi aaya.', 'A: YZ ⊆ VW⁺ ✔. D: Y ✔. C: U ✘.', 'B: WX → Y aur WX → Z ka union ✔', 'Answer = <b>A, B, D</b>'],
        trick: 'U kisi bhi right side pe nahi hai → U ko koi derive nahi kar sakta (khud U ke alawa).'
      },
      {
        pyq: 'GATE CSE 2026 Set 1', type: 'msq', level: 'Easy',
        q: `In the context of relational database normalization, which of the following statements is/are true?`,
        options: ['It is always possible to obtain a dependency-preserving 3NF decomposition of a relation', 'It is always possible to obtain a dependency-preserving 1NF decomposition of a relation', 'It is not always possible to obtain a dependency-preserving BCNF decomposition of a relation', 'It is not always possible to obtain a dependency-preserving 2NF decomposition of a relation'],
        answer: [0, 1, 2],
        think: ['Yaad rakho: 3NF tak hamesha lossless + dependency preserving mil jaata hai. BCNF mein nahi.'],
        steps: ['A: 3NF synthesis hamesha dependency preserving ✔', 'B: 1NF to relation khud hi hai, kuch todna nahi ✔', 'C: BCNF mein kabhi kabhi FD toot jaati hai (AB → C, C → A) ✔', 'D: 3NF possible hai toh 2NF bhi (3NF ⊂ 2NF) → "not always" galat ✘', 'Answer = <b>A, B, C</b>'],
        trick: '3NF possible ⇒ usse kamzor har form bhi possible.'
      },
      {
        pyq: 'GATE CSE 2026 Set 1', type: 'msq', level: 'Easy',
        q: `Let P, Q, R and S be the attributes of a relation in a relational schema. Let X → Y indicate functional dependency in the context of a relational database, where X, Y ⊆ {P, Q, R, S}.<br>Which of the following options is/are always true?`,
        options: ['If ({P, Q} → {R} and {P} → {R}), then {Q} → {R}', 'If {P, Q} → {R}, then ({P} → {R} or {Q} → {R})', 'If ({P} → {R} and {Q} → {S}), then {P, Q} → {R, S}', 'If {P} → {R}, then {P, Q} → {R}'],
        answer: [2, 3],
        think: ['Left side todna mana hai, left side badhana allowed hai.'],
        steps: ['A: P → R se Q ke baare mein kuch pata nahi ✘', 'B: left side todna ✘', 'C: PQ → R (augment), PQ → S (augment), union → PQ → RS ✔', 'D: left mein Q jodna (augmentation) ✔', 'Answer = <b>C, D</b>'],
        trick: 'Zyada jaanoge toh kam nahi jaanoge: X → Y ⇒ XZ → Y hamesha.'
      },
      {
        pyq: 'GATE CSE 2026 Set 2', type: 'mcq', level: 'Medium',
        q: `In the context of schema normalization in relational DBMS, consider a set F of functional dependencies. The set of all functional dependencies implied by F is called the closure of F. To compute the closure of F, Armstrong's Axioms can be applied. Consider X, Y, and Z as sets of attributes over a relational schema. The three rules of Armstrong's Axioms are described as follows.<br>Reflexivity: If Y ⊆ X, then X → Y<br>Augmentation: If X → Y, then XZ → YZ for any Z<br>Transitivity: If X → Y and Y → Z, then X → Z<br>The additional rule of Union is defined as follows.<br>Union: If X → Y and X → Z, then X → YZ<br>It can be proved that the additional rule of Union is also implied by the three rules of Armstrong's Axioms. Listed below are four combinations of these three rules. Which one of these combinations is both necessary and sufficient for the proof?`,
        options: ['Reflexivity, Augmentation, and Transitivity', 'Reflexivity and Augmentation', 'Transitivity', 'Augmentation and Transitivity'],
        answer: 3,
        think: ['Khud proof likho aur dekho kaunse niyam lage.'],
        steps: ['X → Y ko X se augment: X → XY.', 'X → Z ko Y se augment: XY → YZ.', 'Transitivity: X → XY → YZ ⇒ X → YZ.', 'Sirf augmentation + transitivity lage → <b>D</b>'],
        trick: 'Proof mein jo niyam use hi nahi hua (reflexivity) woh "necessary" nahi.'
      },
      {
        pyq: 'GATE CSE 2026 Set 2', type: 'mcq', level: 'Easy',
        q: `In the context of DBMS, consider the two sets T and S given below.<br>T: I: Logical schema, II: Physical schema, III: External schema<br>S: L: Views, M: File organization and indexes, N: Relations<br>Which one of the following is the correct match from T to S?`,
        options: ['I − L, II − M, III − N', 'I − M, II − L, III − N', 'I − N, II − M, III − L', 'I − N, II − L, III − M'],
        answer: 2,
        think: ['Teen level: user kya dekhta hai (external), tables kya hain (logical), disk pe kaise (physical).'],
        steps: ['Logical → Relations (N).', 'Physical → File organization, indexes (M).', 'External → Views (L).', 'Answer = <b>C</b>'],
        trick: 'External = bahar wala user = view.'
      },
      {
        pyq: 'GATE CSE 2025 Set 2', type: 'msq', level: 'Medium',
        q: `Consider the following relational schema along with all the functional dependencies that hold on them.<br>R1(A, B, C, D, E): {D → E, EA → B, EB → C}<br>R2(A, B, C, D): {A → D, A → B, C → A}<br>Which of the following statement(s) is/are TRUE?`,
        options: ['R1 is in 3NF', 'R2 is in 3NF', 'R1 is NOT in 3NF', 'R2 is NOT in 3NF'],
        answer: [2, 3],
        think: ['Dono ki keys nikaalo (right side pe na aane wale attributes se), phir har FD ko 3NF test pe chadhao.'],
        steps: [
          'R1: A, D right side pe nahi. AD⁺ = A, D, E, B, C → key AD. Prime = A, D.',
          'R1 mein D → E: D super key nahi, E non-prime → 3NF fail (balki 2NF bhi fail, D key ka tukda hai).',
          'R2: C right side pe nahi. C⁺ = C, A, D, B → key C. Prime = C.',
          'R2 mein A → D: A super key nahi, D non-prime → 3NF fail (transitive C → A → D).',
          'Answer = <b>C, D</b>'
        ],
        trick: 'Ek hi buri FD kaafi hai normal form todne ke liye.'
      },
      {
        pyq: 'GATE CSE 2025 Set 1', type: 'msq', level: 'Easy',
        q: `Consider a relational schema team(name, city, owner), with functional dependencies {name → city, name → owner}.<br>The relation team is decomposed into two relations, t1(name, city) and t2(name, owner). Which of the following statement(s) is/are TRUE?`,
        options: ['The relation team is NOT in BCNF.', 'The relations t1 and t2 are in BCNF.', 'The decomposition constitutes a lossless join.', 'The relation team is NOT in 3NF.'],
        answer: [1, 2],
        think: ['name key hai. Dono FDs ka left side key hai.'],
        steps: ['team: name⁺ = sab → name key, dono FDs ka left super key → BCNF. A, D galat.', 't1, t2: do attributes → BCNF ✔', 'Common = name, aur name t1 ki key → lossless ✔', 'Answer = <b>B, C</b>'],
        trick: 'Do attribute wali relation hamesha BCNF.'
      },
      {
        pyq: 'GATE CSE 2024 Set 1', type: 'msq', level: 'Easy',
        q: `Which of the following statements about a relation R in first normal form (1NF) is/are TRUE?`,
        options: ['R can have a multi-attribute key', 'R cannot have a foreign key', 'R cannot have a composite attribute', 'R cannot have more than one candidate key'],
        answer: [0, 2],
        think: ['1NF sirf itna kehta hai: har cell mein ek atomic value.'],
        steps: ['A: key kitne bhi attributes ki ho sakti hai ✔', 'B: foreign key ka 1NF se lena dena nahi ✘', 'C: composite attribute (jaise address = street + city) atomic nahi → 1NF mein nahi ✔', 'D: kai candidate keys ho sakti hain ✘', 'Answer = <b>A, C</b>'],
        trick: '1NF = atomic. Bas.'
      },
      {
        pyq: 'GATE CSE 2024 Set 1', type: 'msq', level: 'Medium',
        q: `The symbol → indicates functional dependency in the context of a relational database. Which of the following options is/are TRUE?`,
        options: ['(X, Y) → (Z, W) implies X → (Z, W)', '(X, Y) → (Z, W) implies (X, Y) → Z', '((X, Y) → Z and W → Y) implies (X, W) → Z', '(X → Y and Y → Z) implies X → Z'],
        answer: [1, 2, 3],
        think: ['Left todna mana, right todna allowed. Pseudo-transitivity yaad karo.'],
        steps: ['A: left side toda ✘', 'B: right side toda (decomposition) ✔', 'C: W → Y ko X se augment: XW → XY → Z ✔ (pseudo-transitivity)', 'D: transitivity ✔', 'Answer = <b>B, C, D</b>'],
        trick: 'Shaq ho toh closure: {X, W}⁺ = X, W, Y (W → Y), Z (XY → Z).'
      },
      {
        pyq: 'GATE CSE 2024 Set 2', type: 'nat', level: 'Medium',
        q: `A functional dependency F: X → Y is termed as a useful functional dependency if and only if it satisfies all the following three conditions:<br>• X is not the empty set.<br>• Y is not the empty set.<br>• Intersection of X and Y is the empty set.<br>For a relation R with 4 attributes, the total number of possible useful functional dependencies is ____.`,
        answer: 50,
        think: ['Har attribute ke 3 option: X mein jaaye, Y mein jaaye, ya kahin nahi. Disjoint apne aap ho gaya.'],
        steps: ['Kul tareeke = 3<sup>4</sup> = 81.', 'X khaali (har attribute Y ya kahin nahi) = 2<sup>4</sup> = 16. Y khaali = 16.', 'Dono khaali = 1 (do baar ghata, ek baar jodo).', '81 − 16 − 16 + 1 = <b>50</b>'],
        trick: 'Formula: 3<sup>n</sup> − 2·2<sup>n</sup> + 1.'
      },
      {
        pyq: 'GATE CSE 2022', type: 'nat', level: 'Easy',
        q: `Consider a relation R(A, B, C, D, E) with the following three functional dependencies.<br>AB → C; BC → D; C → E;<br>The number of superkeys in the relation R is ____.`,
        answer: 8,
        think: ['A aur B kisi right side pe nahi → har key mein. AB⁺ check karo.'],
        steps: ['AB⁺ = A, B, C, D, E → AB hi akeli candidate key.', 'Superkey = AB + baaki C, D, E ka koi bhi subset = 2<sup>3</sup> = <b>8</b>'],
        trick: '2<sup>n − |key|</sup> = 2<sup>5−2</sup>.'
      },
      {
        pyq: 'GATE CSE 2022', type: 'mcq', level: 'Easy',
        q: `In a relational data model, which one of the following statements is TRUE?`,
        options: ['A relation with only two attributes is always in BCNF.', 'If all attributes of a relation are prime attributes, then the relation is in BCNF.', 'Every relation has at least one non-prime attribute.', 'BCNF decompositions preserve functional dependencies.'],
        answer: 0,
        think: ['Har option ke liye counter-example socho.'],
        steps: ['A: R(A, B): ya toh A → B (A key) ya B → A (B key) ya dono keys ya AB key. Har case BCNF ✔', 'B: R(A, B, C), AB → C, C → A: sab prime, par BCNF nahi ✘', 'C: R(A, B) key AB: koi non-prime nahi ✘', 'D: BCNF hamesha preserve nahi karta ✘', 'Answer = <b>A</b>'],
        trick: 'AB → C, C → A = har "BCNF nahi" wale sawal ka favourite example.'
      },
      {
        pyq: 'GATE CSE 2021 Set 1', type: 'mcq', level: 'Medium',
        q: `Consider the relation R(P, Q, S, T, X, Y, Z, W) with the following functional dependencies.<br>PQ → X; P → YX; Q → Y; Y → ZW<br>Consider the decomposition of the relation R into the constituent relations according to the following two decomposition schemes.<br>D<sub>1</sub>: R = [(P, Q, S, T); (P, T, X); (Q, Y); (Y, Z, W)]<br>D<sub>2</sub>: R = [(P, Q, S); (T, X); (Q, Y); (Y, Z, W)]<br>Which one of the following options is correct?`,
        options: ['D<sub>1</sub> is a lossless decomposition, but D<sub>2</sub> is a lossy decomposition', 'D<sub>1</sub> is a lossy decomposition, but D<sub>2</sub> is a lossless decomposition', 'Both D<sub>1</sub> and D<sub>2</sub> are lossless decompositions', 'Both D<sub>1</sub> and D<sub>2</sub> are lossy decompositions'],
        answer: 0,
        think: ['Tukdon ko do-do karke jodo. Har baar common attributes kisi ek tukde ki key hone chahiye.'],
        steps: [
          'D1: (Y,Z,W) + (Q,Y): common Y, Y → ZW → lossless → (Q,Y,Z,W).',
          '+ (P,Q,S,T): common Q, Q → YZW → lossless → (P,Q,S,T,Y,Z,W).',
          '+ (P,T,X): common P,T. P → X ⇒ PT → X, PT key of (P,T,X) → lossless. D1 ✔',
          'D2: (T, X) mein T aur X kisi aur tukde mein hain hi nahi (T sirf yahan, X sirf yahan) → common kuch nahi → cross product → lossy.',
          'Answer = <b>A</b>'
        ],
        trick: 'Jis tukde ka koi bhi attribute baaki tukdon se common nahi, woh decomposition ko seedha lossy bana deta hai.'
      },
      {
        pyq: 'GATE CSE 2021 Set 2', type: 'msq', level: 'Easy',
        q: `Suppose the following functional dependencies hold on a relation U with attributes P, Q, R, S, and T:<br>P → QR<br>RS → T<br>Which of the following functional dependencies can be inferred from the above functional dependencies?`,
        options: ['PS → T', 'R → T', 'P → R', 'PS → Q'],
        answer: [0, 2, 3],
        think: ['Har left side ka closure.'],
        steps: ['PS⁺ = P, S, Q, R → T (RS → T) → A ✔, D ✔', 'R⁺ = R → T nahi ✘', 'P⁺ = P, Q, R → C ✔', 'Answer = <b>A, C, D</b>'],
        trick: 'RS → T se R → T kabhi nahi (left todna mana).'
      },
      {
        pyq: 'GATE CSE 2020', type: 'mcq', level: 'Medium',
        q: `Consider a relational table R that is in 3NF, but not in BCNF. Which one of the following statements is TRUE?`,
        options: ['R has a nontrivial functional dependency X → A, where X is not a superkey and A is a prime attribute.', 'R has a nontrivial functional dependency X → A, where X is not a superkey and A is a non-prime attribute and X is not a proper subset of any key.', 'R has a nontrivial functional dependency X → A, where X is not a superkey and A is a non-prime attribute and X is a proper subset of some key.', 'A cell in R holds a set instead of an atomic value.'],
        answer: 0,
        think: ['3NF aur BCNF mein farak ek hi jagah: right side prime ho toh 3NF maaf karta hai, BCNF nahi.'],
        steps: ['BCNF fail → koi X → A jahan X super key nahi.', '3NF pass → woh tabhi chal sakta hai jab A prime ho.', 'B = transitive (3NF fail), C = partial (2NF fail), D = 1NF fail.', 'Answer = <b>A</b>'],
        trick: '3NF − BCNF = "non-key → prime".'
      },
      {
        pyq: 'GATE CSE 2019', type: 'mcq', level: 'Medium',
        q: `Let the set of functional dependencies F = {QR → S, R → P, S → Q} hold on a relation schema X = (PQRS). X is not in BCNF. Suppose X is decomposed into two schemas Y and Z, where Y = (PR) and Z = (QRS).<br>Consider the two statements given below.<br>I. Both Y and Z are in BCNF<br>II. Decomposition of X into Y and Z is dependency preserving and lossless<br>Which of the above statements is/are correct?`,
        options: ['Both I and II', 'I only', 'II only', 'Neither I nor II'],
        answer: 2,
        think: ['Har tukde mein kaunsi FDs aati hain? Z mein QR → S aur S → Q dono hain. Woh AB → C, C → A wala pattern hai!'],
        steps: [
          'Y(P, R): R → P, do attributes → BCNF.',
          'Z(Q, R, S): QR → S, S → Q. Keys: QR, RS. S → Q mein S super key nahi → Z BCNF nahi. I galat.',
          'Lossless: Y ∩ Z = R, R → P, R Y ki key ✔',
          'Preserve: R → P (Y mein), QR → S aur S → Q (Z mein) → sab preserved ✔. II sahi.',
          'Answer = <b>C</b>'
        ],
        trick: 'Z = (QRS) with QR → S, S → Q: ye wahi famous "3NF par BCNF nahi" relation hai.'
      },
      {
        pyq: 'GATE CSE 2018', type: 'mcq', level: 'Medium',
        q: `Consider the following four relational schemas. For each schema, all non-trivial functional dependencies are listed. The underlined attributes are the respective primary keys.<br><b>Schema I</b>: Registration(<u>rollno</u>, courses). Field 'courses' is a set-valued attribute containing the set of courses a student has registered for. Non-trivial FD: rollno → courses<br><b>Schema II</b>: Registration(<u>rollno, courseid</u>, email). FDs: rollno, courseid → email; email → rollno<br><b>Schema III</b>: Registration(<u>rollno, courseid</u>, marks, grade). FDs: rollno, courseid → marks, grade; marks → grade<br><b>Schema IV</b>: Registration(<u>rollno, courseid</u>, credit). FDs: rollno, courseid → credit; courseid → credit<br>Which one of the relational schemas above is in 3NF but not in BCNF?`,
        options: ['Schema I', 'Schema II', 'Schema III', 'Schema IV'],
        answer: 1,
        think: ['Har schema ko jaldi se label lagao: 1NF fail? 2NF fail? 3NF fail? BCNF fail?'],
        steps: [
          'I: set-valued attribute → 1NF hi nahi.',
          'II: email → rollno. Keys: (rollno, courseid) aur (email, courseid). rollno prime → 3NF ✔, email super key nahi → BCNF ✘. Yahi chahiye.',
          'III: marks → grade, non-key → non-prime → 3NF fail.',
          'IV: courseid → credit, key ka tukda → 2NF fail.',
          'Answer = <b>B</b>'
        ],
        trick: 'Right side mein key ka hissa (rollno) dikhe → 3NF-not-BCNF ka shak.'
      },
      {
        pyq: 'GATE CSE 2017 Set 1', type: 'mcq', level: 'Medium',
        q: `The following functional dependencies hold true for the relational schema R{V, W, X, Y, Z}:<br>V → W<br>VW → X<br>Y → VX<br>Y → Z<br>Which of the following is irreducible equivalent for this set of functional dependencies?`,
        options: ['V → W, V → X, Y → V, Y → Z', 'V → W, W → X, Y → V, Y → Z', 'V → W, V → X, Y → V, Y → X, Y → Z', 'V → W, W → X, Y → V, Y → X, Y → Z'],
        answer: 0,
        think: ['Minimal cover ke teen step: right todo, left se faltu hatao, faltu FD hatao.'],
        steps: ['Right todo: Y → V, Y → X.', 'VW → X: V⁺ = V, W, phir X → W faltu → V → X.', 'Y → X: Y → V → X se nikal aata hai → faltu.', 'Bacha: V → W, V → X, Y → V, Y → Z → <b>A</b>'],
        trick: 'C aur D mein Y → X hai (faltu) → "irreducible" nahi. B mein W → X hai jo original se nikalta hi nahi.'
      },
      {
        pyq: 'GATE CSE 2016 Set 1', type: 'mcq', level: 'Easy',
        q: `Which of the following is NOT a superkey in a relational schema with attributes V, W, X, Y, Z and primary key V Y?`,
        options: ['VXYZ', 'VWXZ', 'VWXY', 'VWXYZ'],
        answer: 1,
        think: ['Super key = jisme poori primary key (V aur Y dono) ho.'],
        steps: ['VWXZ mein Y nahi → super key nahi.', 'Answer = <b>B</b>'],
        trick: 'Bas dekho kis option mein key ka koi attribute missing hai.'
      },
      {
        pyq: 'GATE CSE 2016 Set 1', type: 'mcq', level: 'Medium',
        q: `A database of research articles in a journal uses the following schema.<br>(VOLUME, NUMBER, STARTPAGE, ENDPAGE, TITLE, YEAR, PRICE)<br>The primary key is (VOLUME, NUMBER, STARTPAGE, ENDPAGE) and the following functional dependencies exist in the schema.<br>(VOLUME, NUMBER, STARTPAGE, ENDPAGE) → TITLE<br>(VOLUME, NUMBER) → YEAR<br>(VOLUME, NUMBER, STARTPAGE, ENDPAGE) → PRICE<br>The database is redesigned to use the following schemas<br>(VOLUME, NUMBER, STARTPAGE, ENDPAGE, TITLE, PRICE)<br>(VOLUME, NUMBER, YEAR)<br>Which is the weakest normal form that the new database satisfies, but the old one does not?`,
        options: ['1NF', '2NF', '3NF', 'BCNF'],
        answer: 1,
        think: ['Purane mein kya galat tha? (VOLUME, NUMBER) key ka tukda hai aur YEAR use pe depend karta hai.'],
        steps: ['Purana: partial dependency → 2NF fail (1NF pass).', 'Naya: dono tables mein har FD ka left key hai → BCNF tak sab pass.', 'Sabse kamzor form jo naya pass aur purana fail kare = <b>2NF</b> → B'],
        trick: '"Weakest" = purane ne pehli baar jo form fail kiya.'
      },
      {
        pyq: 'GATE CSE 2015 Set 3', type: 'mcq', level: 'Easy',
        q: `Consider the relation X(P, Q, R, S, T, U) with the following set of functional dependencies<br>F = { {P, R} → {S, T}, {P, S, U} → {Q, R} }<br>Which of the following is the trivial functional dependency in F⁺, where F⁺ is closure to F?`,
        options: ['{P, R} → {S, T}', '{P, R} → {R, T}', '{P, S} → {S}', '{P, S, U} → {Q}'],
        answer: 2,
        think: ['Trivial = right side, left side ka subset.'],
        steps: ['{S} ⊆ {P, S} → trivial.', 'Answer = <b>C</b>'],
        trick: 'B mein T left mein nahi → trivial nahi (sirf R common hai).'
      },
      {
        pyq: 'GATE CSE 2014 Set 1', type: 'mcq', level: 'Easy',
        q: `Consider the relation scheme R = (E, F, G, H, I, J, K, L, M, N) and the set of functional dependencies<br>{ {E, F} → {G}, {F} → {I, J}, {E, H} → {K, L}, {K} → {M}, {L} → {N} }<br>on R. What is the key for R?`,
        options: ['{E, F}', '{E, F, H}', '{E, F, H, K, L}', '{E}'],
        answer: 1,
        think: ['E, F, H kisi right side pe nahi → key mein zaroor.'],
        steps: ['{E, F, H}⁺ = E, F, H, G, I, J, K, L, M, N = sab.', 'Minimal hai (E, F, H teeno zaruri) → <b>B</b>'],
        trick: 'Right side pe na aane wale attributes ka set hi agar sab de de, toh wahi akeli key.'
      },
      {
        pyq: 'GATE CSE 2014 Set 1', type: 'mcq', level: 'Medium',
        q: `Given the following two statements:<br>S1: Every table with two single-valued attributes is in 1NF, 2NF, 3NF and BCNF.<br>S2: AB → C, D → E, E → C is a minimal cover for the set of functional dependencies AB → C, D → E, AB → E, E → C.<br>Which one of the following is CORRECT?`,
        options: ['S1 is TRUE and S2 is FALSE.', 'Both S1 and S2 are TRUE.', 'S1 is FALSE and S2 is TRUE.', 'Both S1 and S2 are FALSE.'],
        answer: 0,
        think: ['S2 check: jo FD hata di (AB → E) woh baaki se nikalti hai kya?'],
        steps: ['S1: do attributes → BCNF → sab forms ✔', 'S2: AB⁺ (AB → C, D → E, E → C se) = A, B, C. E nahi aaya. AB → E kho gayi → equivalent nahi → FALSE.', 'Answer = <b>A</b>'],
        trick: 'Minimal cover ko original ke barabar hona chahiye. Hatai hui FD closure se wapas aani chahiye.'
      },
      {
        pyq: 'GATE CSE 2013', type: 'mcq', level: 'Medium',
        q: `Relation R has eight attributes ABCDEFGH. Fields of R contain only atomic values. F = {CH → G, A → BC, B → CFH, E → A, F → EG} is a set of functional dependencies (FDs) so that F⁺ is exactly the set of FDs that hold for R.<br>How many candidate keys does the relation R have?`,
        options: ['3', '4', '5', '6'],
        answer: 1,
        think: ['D kisi right side pe nahi → har key mein D. Ab D ke saath kaun ek attribute baaki sab deta hai?'],
        steps: ['A⁺ = A, B, C, F, H, E, G (sab except D) → AD key.', 'B⁺ = B, C, F, H, E, G, A → BD key.', 'E⁺ = E, A, … → ED key. F⁺ = F, E, G, A, … → FD key.', 'C⁺, G⁺, H⁺ chhote, CH⁺ = CHG bhi chhota.', 'Keys: AD, BD, ED, FD = <b>4</b> → B'],
        trick: 'A → B → F → E → A ek chakkar hai. Chakkar ka har member ek hi jitna taakatwar.'
      },
      {
        pyq: 'GATE CSE 2013', type: 'mcq', level: 'Medium',
        q: `Relation R has eight attributes ABCDEFGH. Fields of R contain only atomic values. F = {CH → G, A → BC, B → CFH, E → A, F → EG} is a set of functional dependencies (FDs) so that F⁺ is exactly the set of FDs that hold for R.<br>The relation R is`,
        options: ['in 1NF, but not in 2NF.', 'in 2NF, but not in 3NF.', 'in 3NF, but not in BCNF.', 'in BCNF.'],
        answer: 0,
        think: ['Keys AD, BD, ED, FD (pichhle sawal se). Prime = A, B, D, E, F. Non-prime = C, G, H.'],
        steps: ['A → BC: A key AD ka tukda, C non-prime → partial dependency.', '2NF fail. Atomic values → 1NF pass.', 'Answer = <b>A</b>'],
        trick: 'Key ka tukda → non-prime mila, wahin ruk jao: 2NF gaya.'
      },
      {
        pyq: 'GATE CSE 2012', type: 'mcq', level: 'Easy',
        q: `Which of the following is TRUE?`,
        options: ['Every relation in 3NF is also in BCNF', 'A relation R is in 3NF if every non-prime attribute of R is fully functionally dependent on every key of R', 'Every relation in BCNF is also in 3NF', 'No relation can be in both BCNF and 3NF'],
        answer: 2,
        think: ['BCNF sabse sakht. Sakht pass → naram bhi pass.'],
        steps: ['BCNF ⊂ 3NF → C ✔', 'B 2NF ki definition hai, 3NF ki nahi.', 'Answer = <b>C</b>'],
        trick: 'Normal forms matryoshka gudiya jaise: BCNF andar, 3NF uske bahar.'
      },
      {
        pyq: 'GATE CSE 2009', type: 'mcq', level: 'Medium',
        q: `Consider the following relational schema:<br>Suppliers(<u>sid:integer</u>, sname:string, city:string, street:string)<br>Parts(<u>pid:integer</u>, pname:string, color:string)<br>Catalog(<u>sid:integer, pid:integer</u>, cost:real)<br>Assume that, in the suppliers relation above, each supplier and each street within a city has unique name, and (sname, city) forms a candidate key. No other functional dependencies are implied other than those implied by primary and candidate keys. Which one of the following is TRUE about the above schema?`,
        options: ['The schema is in BCNF', 'The schema is in 3NF but not in BCNF', 'The schema is in 2NF but not in 3NF', 'The schema is not in 2NF'],
        answer: 0,
        think: ['"Sirf keys se aane wali FDs hain." Matlab har FD ka left side key hai.'],
        steps: ['Suppliers: sid → sab, (sname, city) → sab. Dono keys.', 'Parts, Catalog: sirf primary key se FDs.', 'Har left side super key → <b>BCNF</b> → A'],
        trick: 'Jab sawal kahe "only key FDs", answer seedha BCNF.'
      },
      {
        pyq: 'GATE CSE 2008', type: 'mcq', level: 'Medium',
        q: `Consider the following relational schemes for a library database:<br>Book (Title, Author, Catalog_no, Publisher, Year, Price)<br>Collection(Title, Author, Catalog_no)<br>with the following functional dependencies:<br>I. Title Author → Catalog_no<br>II. Catalog_no → Title Author Publisher Year<br>III. Publisher Title Year → Price<br>Assume {Author, Title} is the key for both schemes. Which of the following statements is true?`,
        options: ['Both Book and Collection are in BCNF', 'Both Book and Collection are in 3NF only', 'Book is in 2NF and Collection in 3NF', 'Both Book and Collection are in 2NF only'],
        answer: 2,
        think: ['Book ki keys: {Title, Author} aur Catalog_no. FD III ka left side kya hai?'],
        steps: [
          'Book: Publisher Title Year → Price. Left side super key nahi, Price non-prime → 3NF fail.',
          'Kya partial hai? Left side kisi key ka tukda nahi (Publisher, Year key mein nahi) → 2NF theek. Book = 2NF.',
          'Collection(Title, Author, Catalog_no): Title Author ↔ Catalog_no, sab keys → BCNF (toh 3NF bhi).',
          'Option C: Book 2NF, Collection 3NF ✔ (sabse sahi bachta option) → <b>C</b>'
        ],
        trick: 'Collection BCNF hai, aur BCNF ⊂ 3NF, toh "Collection in 3NF" sach hai.'
      },
      {
        pyq: 'GATE CSE 2007', type: 'mcq', level: 'Medium',
        q: `Which one of the following statements is FALSE?`,
        options: ['Any relation with two attributes is in BCNF', 'A relation in which every key has only one attribute is in 2NF', 'A prime attribute can be transitively dependent on a key in a 3NF relation', 'A prime attribute can be transitively dependent on a key in a BCNF relation'],
        answer: 3,
        think: ['3NF prime attribute ko maaf karta hai, BCNF nahi.'],
        steps: ['A sach. B sach (single attribute key ka tukda hi nahi hota).', 'C sach: 3NF mein X → A allowed agar A prime.', 'D: BCNF mein har left side super key, transitive dependency ho hi nahi sakti → FALSE.', 'Answer = <b>D</b>'],
        trick: 'BCNF mein "transitive" shabd dikhe toh galat.'
      },
      {
        pyq: 'GATE CSE 2006', type: 'mcq', level: 'Medium',
        q: `The following functional dependencies are given:<br>AB → CD, AF → D, DE → F, C → G, F → E, G → A<br>Which one of the following options is false?`,
        options: ['{CF}⁺ = {ACDEFG}', '{BG}⁺ = {ABCDG}', '{AF}⁺ = {ACDEFG}', '{AB}⁺ = {ABCDG}'],
        answer: 2,
        think: ['Charon closure nikaalo. Jo match na kare woh false.'],
        steps: ['CF⁺: C, F → G → E → A → D (AF) = ACDEFG ✔', 'BG⁺: B, G → A → C, D (AB) = ABCDG ✔', 'AF⁺: A, F → D → E (F → E) = ADEF. C nahi aata ✘', 'AB⁺: A, B → C, D → G = ABCDG ✔', 'Answer = <b>C</b>'],
        trick: 'C sirf AB se aata hai. Jis set mein B nahi aur C nahi, usme C kabhi nahi aayega.'
      },
      {
        pyq: 'GATE CSE 2005', type: 'mcq', level: 'Easy',
        q: `Which one of the following statements about normal forms is FALSE?`,
        options: ['BCNF is stricter than 3NF', 'Lossless, dependency-preserving decomposition into 3NF is always possible', 'Lossless, dependency-preserving decomposition into BCNF is always possible', 'Any relation with two attributes is in BCNF'],
        answer: 2,
        think: ['BCNF ki kamzori: dependency preservation guarantee nahi.'],
        steps: ['R(A, B, C), AB → C, C → A. BCNF ke liye todo toh AB → C toot jaati hai.', 'Answer = <b>C</b>'],
        trick: '3NF = dono guarantee. BCNF = sirf lossless guarantee.'
      },
      {
        pyq: 'GATE CSE 2004', type: 'mcq', level: 'Medium',
        q: `The relation scheme Student Performance (name, courseNo, rollNo, grade) has the following functional dependencies:<br>name, courseNo → grade<br>rollNo, courseNo → grade<br>name → rollNo<br>rollNo → name<br>The highest normal form of this relation scheme is`,
        options: ['2NF', '3NF', 'BCNF', '4NF'],
        answer: 1,
        think: ['name ↔ rollNo. Toh keys do: (name, courseNo) aur (rollNo, courseNo). Prime = name, rollNo, courseNo.'],
        steps: ['name → rollNo: name super key nahi, par rollNo prime → 3NF theek, BCNF fail.', 'rollNo → name: same.', 'grade wali FDs ka left key hai.', 'Highest = <b>3NF</b> → B'],
        trick: 'Do attribute ek dusre ko determine karein aur dono keys mein hon → 3NF par BCNF nahi.'
      },
      {
        pyq: 'GATE CSE 2003', type: 'mcq', level: 'Medium',
        q: `Consider the following functional dependencies in a database.<br>Date_of_Birth → Age; Age → Eligibility; Name → Roll_number; Roll_number → Name; Course_number → Course_name; Course_number → Instructor; (Roll_number, Course_number) → Grade<br>The relation (Roll_number, Name, Date_of_birth, Age) is`,
        options: ['in second normal form but not in third normal form', 'in third normal form but not in BCNF', 'in BCNF', 'in none of the above'],
        answer: 3,
        think: ['Sirf in 4 attributes wali FDs lo: Roll ↔ Name, DOB → Age. Key?'],
        steps: ['DOB kisi right side pe nahi (in 4 mein) → key mein. Roll/Name mein se ek chahiye.', 'Keys: (Roll, DOB), (Name, DOB).', 'DOB → Age: DOB key ka tukda, Age non-prime → partial → 2NF fail.', 'Answer = <b>D</b> (sirf 1NF)'],
        trick: 'Option mein "1NF" na ho aur 2NF fail ho, toh "none of the above".'
      },
      {
        pyq: 'GATE CSE 2002', type: 'mcq', level: 'Easy',
        q: `Relation R with an associated set of functional dependencies, F, is decomposed into BCNF. The redundancy (arising out of functional dependencies) in the resulting set of relations is`,
        options: ['Zero', 'More than zero but less than that of an equivalent 3NF decomposition', 'Proportional to the size of F⁺', 'Indeterminate'],
        answer: 0,
        think: ['BCNF ka maqsad hi FD wali redundancy khatam karna hai.'],
        steps: ['BCNF mein har FD ka left side key → koi value FD ki wajah se repeat nahi hoti.', 'Answer = <b>A</b>'],
        trick: 'BCNF = FD redundancy zero. (MVD wali redundancy alag baat, woh 4NF.)'
      },
      {
        pyq: 'GATE CSE 2002', type: 'mcq', level: 'Medium',
        q: `Relation R is decomposed using a set of functional dependencies, F, and relation S is decomposed using another set of functional dependencies, G. One decomposition is definitely BCNF, the other is definitely 3NF, but it is not known which is which. To make a guaranteed identification, which one of the following tests should be used on the decompositions? (Assume that the closures of F and G are available).`,
        options: ['Dependency-preservation', 'Lossless-join', 'BCNF definition', '3NF definition'],
        answer: 2,
        think: ['Kaunsa test sirf ek ko pass karega? Dono lossless hain. 3NF test dono pass karenge (BCNF bhi 3NF hai).'],
        steps: ['Lossless: dono pass → bekaar.', 'Dependency preservation: BCNF bhi kabhi preserve kar sakta hai → guarantee nahi.', '3NF definition: dono pass → bekaar.', 'BCNF definition: jo pass kare woh BCNF wala → <b>C</b>'],
        trick: 'Sakht wala test lagao, naram wala dono pass kar jaayenge.'
      },
      {
        pyq: 'GATE CSE 2002', type: 'mcq', level: 'Easy',
        q: `From the following instance of a relation schema R(A, B, C), we can conclude that:
${tb(['A', 'B', 'C'], [[1, 1, 1], [1, 1, 0], [2, 3, 2], [2, 3, 2]])}`,
        options: ['A functionally determines B and B functionally determines C', 'A functionally determines B and B does not functionally determine C', 'B does not functionally determine C', 'A does not functionally determine B and B does not functionally determine C'],
        answer: 2,
        think: ['Instance se sirf "FD nahi hai" pakka keh sakte ho. "FD hai" nahi.'],
        steps: ['B = 1 pe C = 1 aur 0 → B → C <b>tooti</b>. Ye pakka.', 'A → B is instance mein dikh raha hai, par schema ke liye conclude nahi kar sakte.', 'Answer = <b>C</b>'],
        trick: '"Conclude" shabd = sirf counter-example wali baat pakki.'
      },
      {
        pyq: 'GATE CSE 2001', type: 'mcq', level: 'Medium',
        q: `R(A, B, C, D) is a relation. Which of the following does not have a lossless join, dependency preserving BCNF decomposition?`,
        options: ['A → B, B → CD', 'A → B, B → C, C → D', 'AB → C, C → AD', 'A → BCD'],
        answer: 2,
        think: ['AB → C, C → A pattern dhoondho.'],
        steps: ['C: keys AB, BC. C → AD: C super key nahi → BCNF fail.', 'Todo (C, A, D) aur (B, C): AB → C kisi tukde mein nahi → preserve nahi. Koi aur tareeka bhi nahi bachata.', 'Baaki options chain jaise hain, aaram se BCNF + preserve ho jaate hain.', 'Answer = <b>C</b>'],
        trick: 'Jahan right side ka attribute key ka hissa ho (C → A, A key AB mein), wahi BCNF + preservation mushkil.'
      },
      {
        pyq: 'GATE CSE 2001', type: 'mcq', level: 'Easy',
        q: `Consider a schema R(A, B, C, D) and functional dependencies A → B and C → D. Then the decomposition of R into R<sub>1</sub>(A, B) and R<sub>2</sub>(C, D) is`,
        options: ['dependency preserving and lossless join', 'lossless join but not dependency preserving', 'dependency preserving but not lossless join', 'not dependency preserving and not lossless join'],
        answer: 2,
        think: ['Dono FDs apne-apne tukde mein hain. Common attribute?'],
        steps: ['A → B R1 mein, C → D R2 mein → preserving ✔', 'R1 ∩ R2 = ∅ → join = cross product → lossy.', 'Answer = <b>C</b>'],
        trick: 'Common khaali = hamesha lossy.'
      },
      {
        pyq: 'GATE CSE 2000', type: 'mcq', level: 'Easy',
        q: `Given the following relation instance.
${tb(['X', 'Y', 'Z'], [[1, 4, 2], [1, 5, 3], [1, 6, 3], [3, 2, 2]])}
Which of the following functional dependencies are satisfied by the instance?`,
        options: ['XY → Z and Z → Y', 'YZ → X and Y → Z', 'YZ → X and X → Z', 'XZ → Y and Y → X'],
        answer: 1,
        think: ['Har FD ke left side ki values dekho: repeat hoti hain? Agar haan, right same hai?'],
        steps: ['Y ki values 4, 5, 6, 2: sab alag → Y → kuch bhi satisfy. Toh Y → Z ✔, YZ → X ✔.', 'Z → Y: Z = 2 pe Y = 4, 2 ✘. X → Z: X = 1 pe Z = 2, 3 ✘. XZ → Y: (1, 3) pe Y = 5, 6 ✘.', 'Answer = <b>B</b>'],
        trick: 'Jis column ki saari values alag hain, woh is instance mein sabko determine karta hai.'
      },
      {
        pyq: 'GATE CSE 1999', type: 'mcq', level: 'Easy',
        q: `Let R = (A, B, C, D, E, F) be a relation scheme with the following dependencies C → F, E → A, EC → D, A → B. Which one of the following is a key for R?`,
        options: ['CD', 'EC', 'AE', 'AC'],
        answer: 1,
        think: ['C aur E kisi right side pe nahi.'],
        steps: ['EC⁺ = E, C, F, A, D, B = sab → <b>B</b>'],
        trick: 'Right side pe kabhi na aane wale attributes ka set seedha answer.'
      },
      {
        pyq: 'GATE CSE 1999', type: 'mcq', level: 'Medium',
        q: `Consider the schema R = (S, T, U, V) and the dependencies S → T, T → U, U → V and V → S. Let R = (R1 and R2) be a decomposition such that R1 ∩ R2 ≠ ∅. The decomposition is`,
        options: ['not in 2NF', 'in 2NF but not 3NF', 'in 3NF but not in 2NF', 'in both 2NF and 3NF'],
        answer: 3,
        think: ['S → T → U → V → S ek gol chakkar hai. Har ek attribute akela hi sab determine karta hai.'],
        steps: ['Har attribute candidate key hai.', 'Kisi bhi tukde mein har FD ka left side ek key hai → BCNF → 2NF aur 3NF dono.', 'Answer = <b>D</b>'],
        trick: 'Chakkar mein har member key. Sab single attribute keys → partial ho hi nahi sakti.'
      },
      {
        pyq: 'GATE CSE 1998', type: 'mcq', level: 'Easy',
        q: `Which normal form is considered adequate for normal relational database design?`,
        options: ['2NF', '5NF', '4NF', '3NF'],
        answer: 3,
        think: ['Practical design mein 3NF: redundancy kaafi kam, aur lossless + dependency preserving hamesha possible.'],
        steps: ['Answer = <b>D</b> (3NF)'],
        trick: '3NF = sweet spot.'
      },
      {
        pyq: 'GATE CSE 1997', type: 'mcq', level: 'Easy',
        q: `For a database relation R(a, b, c, d), where the domains a, b, c, d include only atomic values, only the following functional dependencies and those that can be inferred from them hold<br>a → c<br>b → d<br>This relation is`,
        options: ['in first normal form but not in second normal form', 'in second normal form but not in first normal form', 'in third normal form', 'none of the above'],
        answer: 0,
        think: ['a, b right side pe nahi → key ab.'],
        steps: ['Key = ab. a → c: key ka tukda → non-prime c → partial.', 'Atomic → 1NF. Partial → 2NF fail.', 'Answer = <b>A</b>'],
        trick: 'B to ho hi nahi sakta: 2NF bina 1NF ke kabhi nahi.'
      },
      {
        pyq: 'GATE IT 2008', type: 'mcq', level: 'Medium',
        q: `Let R(A, B, C, D) be a relational schema with the following functional dependencies: A → B, B → C, C → D and D → B. The decomposition of R into (A, B), (B, C), (B, D)`,
        options: ['gives a lossless join, and is dependency preserving', 'gives a lossless join, but is not dependency preserving', 'does not give a lossless join, but is dependency preserving', 'does not give a lossless join and is not dependency preserving'],
        answer: 0,
        think: ['B → C → D → B chakkar hai, toh B, C, D sab ek dusre ko determine karte hain.'],
        steps: [
          'Lossless: (B, C) + (B, D): common B, B → C → B ki key → (B, C, D). Phir + (A, B): common B, B key of (B, C, D) → lossless ✔',
          'Preserve: A → B (AB mein), B → C (BC mein), D → B (BD mein). C → D? BC mein C → B, BD mein B → D → C → D nikal aaya ✔',
          'Answer = <b>A</b>'
        ],
        trick: 'Jo FD seedhe kisi tukde mein na dikhe, usko tukdon ki FDs se chain karke dhoondho.'
      },
      {
        pyq: 'GATE IT 2008', type: 'mcq', level: 'Medium',
        q: `Let R(A, B, C, D, E, P, G) be a relational schema in which the following functional dependencies are known to hold: AB → CD, DE → P, C → E, P → C and B → G. The relational schema R is`,
        options: ['in BCNF', 'in 3NF, but not in BCNF', 'in 2NF, but not in 3NF', 'not in 2NF'],
        answer: 3,
        think: ['A, B right side pe nahi. AB⁺ = sab? Phir B → G dekho.'],
        steps: ['AB⁺ = A, B, C, D, G, E, P → key AB.', 'B → G: B key ka tukda, G non-prime → partial → 2NF fail.', 'Answer = <b>D</b>'],
        trick: 'Pehle key ke tukde wali FDs dhoondho. Mili toh baaki check karne ki zarurat nahi.'
      },
      {
        pyq: 'GATE IT 2007', type: 'mcq', level: 'Medium',
        q: `Consider the following implications relating to functional and multivalued dependencies given below, which may or may not be correct.<br>i. if A →→ B and A →→ C then A → BC<br>ii. if A → B and A → C then A →→ BC<br>iii. if A →→ BC and A → B then A → C<br>iv. if A → BC and A → B then A →→ C<br>Exactly how many of the above implications are valid?`,
        options: ['0', '1', '2', '3'],
        answer: 2,
        think: ['Har FD ek MVD hai. Par MVD se FD nahi banti.'],
        steps: ['i: sirf MVDs se FD nahi ✘', 'ii: A → BC (union) ⇒ A →→ BC ✔', 'iii: A →→ BC se A → C nahi nikalta ✘', 'iv: A → BC ⇒ A → C ⇒ A →→ C ✔', 'Valid = <b>2</b> → C'],
        trick: 'FD → MVD: haan. MVD → FD: nahi.'
      },
      {
        pyq: 'GATE IT 2006', type: 'mcq', level: 'Easy',
        q: `Consider a relation R with five attributes V, W, X, Y, and Z. The following functional dependencies hold: VY → W, WX → Z, and ZY → V.<br>Which of the following is a candidate key for R?`,
        options: ['VXZ', 'VXY', 'VWXY', 'VWXYZ'],
        answer: 1,
        think: ['X, Y kisi right side pe nahi → har key mein.'],
        steps: ['XY⁺ = XY (aage nahi badhta).', 'VXY⁺ = V, X, Y → W (VY) → Z (WX) = sab. Minimal ✔', 'C, D super keys hain par minimal nahi. A mein Y nahi.', 'Answer = <b>B</b>'],
        trick: 'Candidate key = minimal. Bade sets wale options (VWXY, VWXYZ) super key hain, candidate nahi.'
      },
      {
        pyq: 'GATE IT 2005', type: 'mcq', level: 'Easy',
        q: `A table has fields F1, F2, F3, F4, F5 with the following functional dependencies<br>F1 → F3, F2 → F4, (F1 . F2) → F5<br>In terms of Normalization, this table is in`,
        options: ['1NF', '2NF', '3NF', 'None of these'],
        answer: 0,
        think: ['Key = F1 F2. F1 → F3 kya hai?'],
        steps: ['F1 key ka tukda, F3 non-prime → partial → 2NF fail.', 'Answer = <b>A</b> (1NF)'],
        trick: 'Composite key + ek tukde se FD = 1NF pe atak gaya.'
      },
      {
        pyq: 'GATE IT 2005', type: 'mcq', level: 'Medium',
        q: `In a schema with attributes A, B, C, D and E following set of functional dependencies are given<br>A → B, A → C, CD → E, B → D, E → A<br>Which of the following functional dependencies is NOT implied by the above set?`,
        options: ['CD → AC', 'BD → CD', 'BC → CD', 'AC → BC'],
        answer: 1,
        think: ['Har left side ka closure.'],
        steps: ['CD⁺ = C, D, E, A, B → AC ✔', 'BD⁺ = B, D. Aage kuch nahi (CD → E ke liye C chahiye). CD nahi ✘', 'BC⁺ = B, C, D → E → A → CD ✔', 'AC⁺ = sab → BC ✔', 'Answer = <b>B</b>'],
        trick: 'Jis closure mein "A" pahunch jaaye, woh sab de deta hai (A → B, C → …). BD kabhi A tak nahi pahunchta.'
      },
      {
        pyq: 'GATE IT 2004', type: 'mcq', level: 'Medium',
        q: `A relation Empdtl is defined with attributes empcode (unique), name, street, city, state and pincode. For any pincode, there is only one city and state. Also, for any given street, city and state, there is just one pincode. In normalization terms, Empdtl is a relation in`,
        options: ['1NF only', '2NF and hence also in 1NF', '3NF and hence also in 2NF and 1NF', 'BCNF and hence also in 3NF, 2NF and 1NF'],
        answer: 1,
        think: ['Key = empcode (single attribute). Phir pincode → city, state dekho.'],
        steps: ['Single attribute key → partial ho hi nahi sakti → 2NF ✔', 'pincode → city: pincode super key nahi, city non-prime → transitive → 3NF fail.', 'Answer = <b>B</b>'],
        trick: 'Single key = 2NF free mein. Ab sirf non-key → non-key dhoondho.'
      }
    ]
  });
})();
