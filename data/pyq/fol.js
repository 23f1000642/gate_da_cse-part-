addPYQ('fol', {
  trend: `<p><b>First order logic ke 29 PYQs (2003–2026)</b>. CSE ka pakka topic, 2025 mein 2, 2026 mein 1. GATE DA mein abhi seedha nahi aaya, par DA syllabus mein "predicate logic" likha hai, toh tayyar raho. Do hi pattern zyada: <b>English → formula</b> aur <b>kaunsa formula valid hai</b>.</p>
<div class="tablewrap"><table class="t">
<tr><th>Pattern</th><th>Kitni baar</th><th>Example PYQs</th></tr>
<tr><td><b>English → formula</b></td><td>13</td><td>CSE 2026, 2025, 2014 (×2), 2013, 2012, 2011, 2010, 2009, 2007, 2006, 2005, 2004</td></tr>
<tr><td><b>Valid / tautology / NOT valid</b></td><td>9</td><td>CSE 2025, 2020, 2016, 2015, 2003, IT 2005, 2007, 2008, 2006</td></tr>
<tr><td><b>Equivalence / negation</b></td><td>3</td><td>CSE 2009, IT 2004, IT 2008</td></tr>
<tr><td><b>Kya imply hota hai / models</b></td><td>4</td><td>CSE 2023, 2018, 2017, 2003</td></tr>
</table></div>
<div class="remember">Topper ka tareeka: (1) "All/every" dikha → ∀ aur →. (2) "Some/there is" → ∃ aur ∧. (3) Options mein jo is niyam ko tode, kaat do. Aksar 2 option seedhe kat jaate hain.</div>`,
  qs: [
    {
      pyq: 'GATE CSE 2026 Set 2', type: 'mcq', level: 'Medium',
      q: `For two different persons x and y, the predicate M(x, y) denotes that x knows y. Consider the following statement.<br>There is a person who does not know anyone else, but that person is known by everyone else.<br>Which one of the following expressions represents the above statement?`,
      options: ['(∃y)(∀x)((x ≠ y) → (M(x, y) ∧ ¬M(y, x)))', '(∀y)(∃x)((x ≠ y) → (M(x, y) ∧ ¬M(y, x)))', '(∃y)(∃x)((x ≠ y) → (M(x, y) ∧ ¬M(y, x)))', '(∀y)(∀x)((x ≠ y) → (M(x, y) ∧ ¬M(y, x)))'],
      answer: 0,
      think: ['"There is a person" (y) → ∃y pehle. "Everyone else" (x) → ∀x uske andar.'],
      steps: ['∃y: woh khaas insaan.', '∀x ≠ y: x usko jaanta hai (M(x, y)) aur woh x ko nahi jaanta (¬M(y, x)).', 'Answer = <b>A</b>'],
      trick: 'Quantifiers ka order English ke order jaisa: pehle "there is", phir "everyone".'
    },
    {
      pyq: 'GATE CSE 2025 Set 1', type: 'msq', level: 'Hard',
      q: `Which of the following predicate logic formulae/formula is/are CORRECT representation(s) of the statement: "Everyone has exactly one mother"?<br>The meanings of the predicates used are:<br>mother(y, x): y is the mother of x<br>noteq(x, y): x and y are not equal`,
      options: ['∀x∃y∃z(mother(y, x) ∧ ¬mother(z, x))', '∀x∃y[mother(y, x) ∧ ∀z(noteq(z, y) → ¬mother(z, x))]', '∀x∀y[mother(y, x) → ∃z(mother(z, x) ∧ ¬noteq(z, y))]', '∀x∃y[mother(y, x) ∧ ¬∃z(noteq(z, y) ∧ mother(z, x))]'],
      answer: [1, 3],
      think: ['"Exactly one" = (1) kam se kam ek maa y hai, (2) y ke alawa koi aur maa nahi.'],
      steps: [
        'A: "koi z jo maa nahi" → ye toh hamesha sach, uniqueness nahi kehta ✘',
        'B: maa y hai, aur har z ≠ y maa nahi ✔',
        'C: "agar y maa hai toh ek z = y maa hai" → kuch nahi kehta (maa ho hi na, tab bhi sach) ✘',
        'D: maa y hai, aur aisa koi z nahi jo y se alag ho aur maa ho ✔ (B ka hi doosra roop)',
        'Answer = <b>B, D</b>'
      ],
      trick: '∀z(A → ¬B) ≡ ¬∃z(A ∧ B). B aur D twins hain.'
    },
    {
      pyq: 'GATE CSE 2025 Set 2', type: 'mcq', level: 'Easy',
      q: `Let P(x) be an arbitrary predicate over the domain of natural numbers. Which ONE of the following statements is TRUE?`,
      options: ['(P(0) ∧ (∀x[P(x) ⇒ P(x + 1)])) ⇒ (∀x P(x))', '(P(0) ∧ (∀x[P(x) ⇒ P(x − 1)])) ⇒ (∀x P(x))', '(P(1000) ∧ (∀x[P(x) ⇒ P(x − 1)])) ⇒ (∀x P(x))', '(P(1000) ∧ (∀x[P(x) ⇒ P(x + 1)])) ⇒ (∀x P(x))'],
      answer: 0,
      think: ['Ye mathematical induction hai: 0 se shuru, aur har kadam aage.'],
      steps: ['A: P(0), P(0) → P(1) → P(2) → … sab ✔', 'B: neeche jaata hai, 0 se aage kuch nahi.', 'C: 1000 se neeche → sirf 0..1000.', 'D: 1000 se upar → 0..999 chhoot gaye.', 'Answer = <b>A</b>'],
      trick: 'Domino: pehla (0) girao aur har domino agle ko giraye.'
    },
    {
      pyq: 'GATE CSE 2023', type: 'msq', level: 'Hard',
      q: `Geetha has a conjecture about integers, which is of the form ∀x(P(x) ⟹ ∃yQ(x, y)), where P is a statement about integers, and Q is a statement about pairs of integers. Which of the following (one or more) option(s) would imply Geetha's conjecture?`,
      options: ['∃x(P(x) ∧ ∀yQ(x, y))', '∀x∀yQ(x, y)', '∃y∀x(P(x) ⟹ Q(x, y))', '∃x(P(x) ∧ ∃yQ(x, y))'],
      answer: [1, 2],
      think: ['Conjecture: "har x jisme P hai, uske liye koi y". Kaunsa option har x ke liye ye guarantee karta hai?'],
      steps: [
        'A: sirf ek x ke baare mein → baaki x ka pata nahi ✘',
        'B: har x, har y ke liye Q → toh har x ke liye koi y bhi ✔',
        'C: ek fixed y₀ jo har P wale x ke liye kaam kare → ∃y (wahi y₀) ✔ (∃y∀x ⇒ ∀x∃y)',
        'D: sirf ek x ✘',
        'Answer = <b>B, C</b>'
      ],
      trick: '"Har x ke liye" chahiye toh option mein ∀x hona zaruri (ya ∃y∀x jo usse bhi taakatwar).'
    },
    {
      pyq: 'GATE CSE 2020', type: 'mcq', level: 'Medium',
      q: `Which one of the following predicate formulae is NOT logically valid?<br>Note that W is a predicate formula without any free occurrence of x.`,
      options: ['∀x(p(x) ∨ W) ≡ ∀x p(x) ∨ W', '∃x(p(x) ∧ W) ≡ ∃x p(x) ∧ W', '∀x(p(x) → W) ≡ ∀x p(x) → W', '∃x(p(x) → W) ≡ ∀x p(x) → W'],
      answer: 2,
      think: ['→ ko ¬ ∨ mein badlo, phir quantifier andar le jao.'],
      steps: ['∀x(p(x) → W) = ∀x(¬p(x) ∨ W) = (∀x ¬p(x)) ∨ W = ¬∃x p(x) ∨ W = ∃x p(x) → W.', 'Toh ∀ nahi, ∃ aana chahiye → C galat.', 'D: ∃x(¬p ∨ W) = ¬∀x p ∨ W = ∀x p → W ✔', 'Answer = <b>C</b>'],
      trick: '→ ke left se quantifier bahar aaye toh palat jaata hai: ∀ ↔ ∃.'
    },
    {
      pyq: 'GATE CSE 2018', type: 'mcq', level: 'Hard',
      q: `Consider the first-order logic sentence<br>φ ≡ ∃s ∃t ∃u ∀v ∀w ∀x ∀y ψ(s, t, u, v, w, x, y)<br>where ψ(s, t, u, v, w, x, y) is a quantifier-free first-order logic formula using only predicate symbols, and possibly equality, but no function symbols. Suppose φ has a model with a universe containing 7 elements.<br>Which one of the following statements is necessarily true?`,
      options: ['There exists at least one model of φ with universe of size less than or equal to 3', 'There exists no model of φ with universe of size less than or equal to 3', 'There exists no model of φ with universe of size of greater than 7', 'Every model of φ has a universe of size equal to 7'],
      answer: 0,
      think: ['∃s∃t∃u ne 3 witnesses chune. ∀ wala hissa chhoti duniya mein bhi sach rahega (kam cheezein check karni hain).'],
      steps: ['7 element model mein s, t, u ke witnesses a, b, c lo.', 'Sirf {a, b, c} wali chhoti duniya banao (predicates wahi). Function symbols nahi hain, toh ye valid sub-model hai.', '∀v∀w∀x∀y ab kam elements pe hai → pehle sach tha toh ab bhi sach.', 'Toh ≤ 3 size ka model hai → <b>A</b>'],
      trick: '∃* ∀* form: ∃ ki ginti jitna chhota model hamesha milta hai.'
    },
    {
      pyq: 'GATE CSE 2017 Set 1', type: 'mcq', level: 'Medium',
      q: `Consider the first-order logic sentence F: ∀x(∃yR(x, y)). Assuming non-empty logical domains, which of the sentences below are implied by F?<br>I. ∃y(∃xR(x, y))<br>II. ∃y(∀xR(x, y))<br>III. ∀y(∃xR(x, y))<br>IV. ¬∃x(∀y¬R(x, y))`,
      options: ['IV only', 'I and IV only', 'II only', 'II and III only'],
      answer: 1,
      think: ['F: har x ka koi partner y. Ab har option ko F se nikaalne ki koshish.'],
      steps: ['I: domain non-empty → koi x, uska y → R(x, y) ✔', 'II: ek hi y sabka → zyada taakatwar ✘', 'III: har y ka koi x → alag baat ✘', 'IV: ¬∃x∀y¬R = ∀x∃yR = F ✔', 'Answer = <b>B</b>'],
      trick: 'Negation push karke dekho, kabhi option original hi nikal aata hai (IV).'
    },
    {
      pyq: 'GATE CSE 2016 Set 2', type: 'mcq', level: 'Medium',
      q: `Which one of the following well-formed formulae in predicate calculus is NOT valid?`,
      options: ['(∀x p(x) ⟹ ∀x q(x)) ⟹ (∃x ¬p(x) ∨ ∀x q(x))', '(∃x p(x) ∨ ∃x q(x)) ⟹ ∃x(p(x) ∨ q(x))', '∃x(p(x) ∧ q(x)) ⟹ (∃x p(x) ∧ ∃x q(x))', '∀x(p(x) ∨ q(x)) ⟹ (∀x p(x) ∨ ∀x q(x))'],
      answer: 3,
      think: ['∀ AND pe batta hai, OR pe nahi.'],
      steps: ['D counter: domain {1, 2}, p = sirf 1, q = sirf 2. Har x pe p ∨ q ✔, par ∀p ✘, ∀q ✘.', 'A: → ko ¬ ∨ likha (¬∀p = ∃¬p) → valid. B, C valid.', 'Answer = <b>D</b>'],
      trick: '"Har bachcha ya to ladka ya ladki" ≠ "sab ladke ya sab ladkiyan".'
    },
    {
      pyq: 'GATE CSE 2015 Set 2', type: 'mcq', level: 'Medium',
      q: `Which one of the following well-formed formulae is a tautology?`,
      options: ['∀x ∃y R(x, y) ↔ ∃y ∀x R(x, y)', '(∀x [∃y R(x, y) → S(x, y)]) → ∀x∃y S(x, y)', '[∀x ∃y (P(x, y) → R(x, y))] ↔ [∀x ∃y (¬P(x, y) ∨ R(x, y))]', '∀x ∀y P(x, y) → ∀x ∀y P(y, x)'],
      answer: 2,
      think: ['C mein sirf P → R ko ¬P ∨ R likha hai. Ye seedha equivalence.'],
      steps: ['A: ∀∃ aur ∃∀ barabar nahi ✘', 'C: A → B ≡ ¬A ∨ B, dono taraf same → tautology ✔', 'Answer = <b>C</b>'],
      trick: 'D bhi valid dikhta hai, par GATE ka official answer C hai (D mein variables ka naam badalna "tautology" ki category ka sawal nahi maana gaya). Exam mein sabse saaf wala chuno.'
    },
    {
      pyq: 'GATE CSE 2014 Set 3', type: 'mcq', level: 'Easy',
      q: `The CORRECT formula for the sentence, "not all Rainy days are Cold" is`,
      options: ['∀d(Rainy(d) ∧ ~Cold(d))', '∀d(~Rainy(d) → Cold(d))', '∃d(~Rainy(d) → Cold(d))', '∃d(Rainy(d) ∧ ~Cold(d))'],
      answer: 3,
      think: ['"Not all A are B" = "koi A hai jo B nahi".'],
      steps: ['∃d (Rainy ∧ ¬Cold) → <b>D</b>'],
      trick: '¬∀(A → B) = ∃(A ∧ ¬B).'
    },
    {
      pyq: 'GATE CSE 2014 Set 1', type: 'mcq', level: 'Easy',
      q: `Consider the statement "Not all that glitters is gold". Predicate glitters(x) is true if x glitters and predicate gold(x) is true if x is gold. Which one of the following logical formulae represents the above statement?`,
      options: ['∀x: glitters(x) ⇒ ¬gold(x)', '∀x: gold(x) ⇒ glitters(x)', '∃x: gold(x) ∧ ¬glitters(x)', '∃x: glitters(x) ∧ ¬gold(x)'],
      answer: 3,
      think: ['Wahi pattern: not all A are B.'],
      steps: ['∃x (glitters ∧ ¬gold) → <b>D</b>'],
      trick: 'A = "koi chamakti cheez gold nahi" (zyada sakht, galat).'
    },
    {
      pyq: 'GATE CSE 2013', type: 'mcq', level: 'Easy',
      q: `What is the logical translation of the following statement?<br>"None of my friends are perfect."`,
      options: ['∃x(F(x) ∧ ¬P(x))', '∃x(¬F(x) ∧ P(x))', '∃x(¬F(x) ∧ ¬P(x))', '¬∃x(F(x) ∧ P(x))'],
      answer: 3,
      think: ['"None" = aisa koi nahi.'],
      steps: ['Aisa koi x nahi jo friend bhi ho aur perfect bhi → ¬∃x(F ∧ P) → <b>D</b>'],
      trick: '"None of A is B" = ¬∃(A ∧ B) = ∀(A → ¬B).'
    },
    {
      pyq: 'GATE CSE 2012', type: 'mcq', level: 'Easy',
      q: `What is the correct translation of the following statement into mathematical logic?<br>"Some real numbers are rational"`,
      options: ['∃x(real(x) ∨ rational(x))', '∀x(real(x) → rational(x))', '∃x(real(x) ∧ rational(x))', '∃x(rational(x) → real(x))'],
      answer: 2,
      think: ['"Some" → ∃ aur ∧.'],
      steps: ['<b>C</b>'],
      trick: '∃ ke saath → (option D) hamesha shak ki nazar se dekho.'
    },
    {
      pyq: 'GATE CSE 2011', type: 'mcq', level: 'Medium',
      q: `Which one of the following options is CORRECT given three positive integers x, y and z, and a predicate<br>P(x) = ¬(x = 1) ∧ ∀y(∃z(x = y ∗ z) ⇒ (y = x) ∨ (y = 1))`,
      options: ['P(x) being true means that x is a prime number', 'P(x) being true means that x is a number other than 1', 'P(x) is always true irrespective of the value of x', 'P(x) being true means that x has exactly two factors other than 1 and x'],
      answer: 0,
      think: ['∃z(x = y·z) = "y, x ko divide karta hai".'],
      steps: ['x ≠ 1, aur x ka har divisor y ya toh x hai ya 1.', 'Ye prime ki definition → <b>A</b>'],
      trick: 'Formula ko hissa-hissa English mein padho.'
    },
    {
      pyq: 'GATE CSE 2010', type: 'mcq', level: 'Medium',
      q: `Suppose the predicate F(x, y, t) is used to represent the statement that person x can fool person y at time t.<br>Which one of the statements below expresses best the meaning of the formula ∀x∃y∃t(¬F(x, y, t))?`,
      options: ['Everyone can fool some person at some time', 'No one can fool everyone all the time', 'Everyone cannot fool some person all the time', 'No one can fool some person at some time'],
      answer: 1,
      think: ['∀x∃y∃t¬F = ¬∃x∀y∀t F.'],
      steps: ['¬∃x∀y∀t F = "aisa koi nahi jo sabko, har waqt bewakoof bana sake".', 'Answer = <b>B</b>'],
      trick: 'Negation bahar nikaalo, phir English padhna aasaan.'
    },
    {
      pyq: 'GATE CSE 2009', type: 'mcq', level: 'Easy',
      q: `Which one of the following is the most appropriate logical formula to represent the statement?<br>"Gold and silver ornaments are precious".<br>G(x): x is a gold ornament, S(x): x is a silver ornament, P(x): x is precious`,
      options: ['∀x(P(x) ⟹ (G(x) ∧ S(x)))', '∀x((G(x) ∧ S(x)) ⟹ P(x))', '∃x((G(x) ∧ S(x)) ⟹ P(x))', '∀x((G(x) ∨ S(x)) ⟹ P(x))'],
      answer: 3,
      think: ['Koi ornament ek saath gold aur silver nahi. "Gold and silver" = gold ho ya silver.'],
      steps: ['∀x((G ∨ S) → P) → <b>D</b>'],
      trick: 'B mein G ∧ S kabhi sach nahi → formula bekaar (hamesha sach).'
    },
    {
      pyq: 'GATE CSE 2009', type: 'mcq', level: 'Easy',
      q: `Consider the following well-formed formulae:<br>I. ¬∀x(P(x))<br>II. ¬∃x(P(x))<br>III. ¬∃x(¬P(x))<br>IV. ∃x(¬P(x))<br>Which of the above are equivalent?`,
      options: ['I and III', 'I and IV', 'II and III', 'II and IV'],
      answer: 1,
      think: ['¬∀ = ∃¬.'],
      steps: ['I = ∃x¬P = IV → <b>B</b>'],
      trick: 'III = ∀P, II = ∀¬P. Sab alag.'
    },
    {
      pyq: 'GATE CSE 2007', type: 'mcq', level: 'Easy',
      q: `Let Graph(x) be a predicate which denotes that x is a graph. Let Connected(x) be a predicate which denotes that x is connected. Which of the following first order logic sentences DOES NOT represent the statement: "Not every graph is connected"`,
      options: ['¬∀x (Graph(x) ⟹ Connected(x))', '∃x (Graph(x) ∧ ¬Connected(x))', '¬∀x (¬Graph(x) ∨ Connected(x))', '∀x (Graph(x) ⟹ ¬Connected(x))'],
      answer: 3,
      think: ['A, B, C teeno "not all" ke roop hain. D "koi graph connected nahi" kehta hai.'],
      steps: ['D zyada sakht (sab disconnected) → represent nahi karta → <b>D</b>'],
      trick: '"Not every" ≠ "every … not".'
    },
    {
      pyq: 'GATE CSE 2006', type: 'mcq', level: 'Medium',
      q: `Which one of the first order predicate calculus statements given below correctly expresses the following English statement?<br>Tigers and lions attack if they are hungry or threatened.`,
      options: ['∀x[(tiger(x) ∧ lion(x)) → (hungry(x) ∨ threatened(x)) → attacks(x)]', '∀x[(tiger(x) ∨ lion(x)) → (hungry(x) ∨ threatened(x)) ∧ attacks(x)]', '∀x[(tiger(x) ∨ lion(x)) → attacks(x) → (hungry(x) ∨ threatened(x))]', '∀x[(tiger(x) ∨ lion(x)) → (hungry(x) ∨ threatened(x)) → attacks(x)]'],
      answer: 3,
      think: ['Koi janwar tiger aur lion dono nahi → "tigers and lions" = tiger ∨ lion. "Attack if hungry" = hungry → attack.'],
      steps: ['A: tiger ∧ lion kabhi sach nahi ✘', 'B: har tiger hamesha attack karta hai ✘', 'C: arrow ulta ✘', 'D ✔'],
      trick: 'English "and" jab category jode toh logic mein OR.'
    },
    {
      pyq: 'GATE CSE 2005', type: 'mcq', level: 'Easy',
      q: `What is the first order predicate calculus statement equivalent to the following?<br>"Every teacher is liked by some student"`,
      options: ['∀(x)[teacher(x) → ∃(y)[student(y) → likes(y, x)]]', '∀(x)[teacher(x) → ∃(y)[student(y) ∧ likes(y, x)]]', '∃(y)∀(x)[teacher(x) → [student(y) ∧ likes(y, x)]]', '∀(x)[teacher(x) ∧ ∃(y)[student(y) → likes(y, x)]]'],
      answer: 1,
      think: ['"Every" → ∀ aur →. "Some" → ∃ aur ∧.'],
      steps: ['∀x(teacher → ∃y(student ∧ likes(y, x))) → <b>B</b>'],
      trick: 'C: ek hi student sabko pasand kare (zyada sakht).'
    },
    {
      pyq: 'GATE CSE 2004', type: 'mcq', level: 'Easy',
      q: `Identify the correct translation into logical notation of the following assertion.<br>Some boys in the class are taller than all the girls<br>Note: taller(x, y) is true if x is taller than y.`,
      options: ['(∃x)(boy(x) → (∀y)(girl(y) ∧ taller(x, y)))', '(∃x)(boy(x) ∧ (∀y)(girl(y) ∧ taller(x, y)))', '(∃x)(boy(x) → (∀y)(girl(y) → taller(x, y)))', '(∃x)(boy(x) ∧ (∀y)(girl(y) → taller(x, y)))'],
      answer: 3,
      think: ['"Some boy" → ∃ ∧. "All girls" → ∀ →.'],
      steps: ['∃x(boy(x) ∧ ∀y(girl(y) → taller(x, y))) → <b>D</b>'],
      trick: 'Har quantifier ko apna sahi connective do.'
    },
    {
      pyq: 'GATE CSE 2003', type: 'mcq', level: 'Medium',
      q: `Which of the following is a valid first order formula? (Here α and β are first order formulae with x as their only free variable)`,
      options: ['((∀x)[α] ⇒ (∀x)[β]) ⇒ (∀x)[α ⇒ β]', '(∀x)[α] ⇒ (∃x)[α ∧ β]', '((∀x)[α ∨ β] ⇒ (∃x)[α]) ⇒ (∀x)[α]', '(∀x)[α ⇒ β] ⇒ (((∀x)[α]) ⇒ (∀x)[β])'],
      answer: 3,
      think: ['Agar har x pe α → β, aur har x pe α, toh har x pe β (modus ponens har x pe).'],
      steps: ['D valid ✔. A ulta (counter-example mil jaata hai). B: β kahin sach na ho toh toot-ta hai.', 'Answer = <b>D</b>'],
      trick: '∀ andar ke → ko bahar baant sakta hai, ulta nahi.'
    },
    {
      pyq: 'GATE CSE 2003', type: 'mcq', level: 'Hard',
      q: `Consider the following formula and its two interpretations I<sub>1</sub> and I<sub>2</sub>.<br>α: (∀x)[P<sub>x</sub> ⇔ (∀y)[Q<sub>xy</sub> ⇔ ¬Q<sub>yy</sub>]] ⇒ (∀x)[¬P<sub>x</sub>]<br>I<sub>1</sub>: Domain: the set of natural numbers; P<sub>x</sub> = 'x is a prime number'; Q<sub>xy</sub> = 'y divides x'<br>I<sub>2</sub>: same as I<sub>1</sub> except that P<sub>x</sub> = 'x is a composite number'.<br>Which of the following statements is true?`,
      options: ['I<sub>1</sub> satisfies α, I<sub>2</sub> does not', 'I<sub>2</sub> satisfies α, I<sub>1</sub> does not', 'Neither I<sub>1</sub> nor I<sub>2</sub> satisfies α', 'Both I<sub>1</sub> and I<sub>2</sub> satisfies α'],
      answer: 3,
      think: ['(∀y)[Q<sub>xy</sub> ⇔ ¬Q<sub>yy</sub>] mein y = x daalo. Kya hota hai?'],
      steps: [
        'y = x: Q<sub>xx</sub> ⇔ ¬Q<sub>xx</sub> → hamesha jhooth. Toh ∀y[…] hamesha F (kisi bhi interpretation mein).',
        'Left side ban gaya: ∀x[P<sub>x</sub> ⇔ F] = ∀x ¬P<sub>x</sub>.',
        'α = (∀x¬P<sub>x</sub>) ⇒ (∀x¬P<sub>x</sub>) → hamesha sach (valid).',
        'Dono interpretations satisfy karti hain → <b>D</b>'
      ],
      trick: 'Ye "barber paradox" jaisa hai. Self-reference daalo, contradiction milegi, formula valid ban jaata hai.'
    },
    {
      pyq: 'GATE IT 2008', type: 'mcq', level: 'Medium',
      q: `Which of the following first order formulae is logically valid? Here α(x) is a first order formula with x as a free variable, and β is a first order formula with no free variable.`,
      options: ['[β → (∃x, α(x))] → [∀x, β → α(x)]', '[∃x, β → α(x)] → [β → (∀x, α(x))]', '[(∃x, α(x)) → β] → [∀x, α(x) → β]', '[(∀x, α(x)) → β] → [∀x, α(x) → β]'],
      answer: 2,
      think: ['Yaad karo: ∀x(α(x) → β) ≡ (∃x α(x)) → β.'],
      steps: ['C ka left aur right equivalent hain → X → X valid ✔', 'D: (∀xα) → β kamzor hai, ∀x(α → β) nahi deta.', 'Answer = <b>C</b>'],
      trick: '→ ke left mein ∃ = bahar ∀.'
    },
    {
      pyq: 'GATE IT 2008', type: 'mcq', level: 'Medium',
      q: `Which of the following is the negation of [∀x, α → (∃y, β → (∀u, ∃v, y))]`,
      options: ['[∃x, α → (∀y, β → (∃u, ∀v, y))]', '[∃x, α → (∀y, β → (∃u, ∀v, ¬y))]', '[∀x, ¬α → (∃y, ¬β → (∀u, ∃v, ¬y))]', '[∃x, α ∧ (∀y, β ∧ (∃u, ∀v, ¬y))]'],
      answer: 3,
      think: ['¬(A → B) = A ∧ ¬B. Har quantifier palto.'],
      steps: ['¬∀x(α → …) = ∃x(α ∧ ¬…).', '¬∃y(β → …) = ∀y(β ∧ ¬…).', '¬∀u∃v y = ∃u∀v ¬y.', 'Answer = <b>D</b>'],
      trick: 'Negation ke baad → bach hi nahi sakta. Jis option mein → hai, kaat do.'
    },
    {
      pyq: 'GATE IT 2007', type: 'mcq', level: 'Medium',
      q: `Which one of these first-order logic formulae is valid?`,
      options: ['∀x(P(x) ⟹ Q(x)) ⟹ (∀xP(x) ⟹ ∀xQ(x))', '∃x(P(x) ∨ Q(x)) ⟹ (∃xP(x) ⟹ ∃xQ(x))', '∃x(P(x) ∧ Q(x)) ⟺ (∃xP(x) ∧ ∃xQ(x))', '∀x∃yP(x, y) ⟹ ∃y∀xP(x, y)'],
      answer: 0,
      think: ['A wahi famous valid formula hai.'],
      steps: ['A ✔. C: ⟸ taraf galat. D: ∀∃ se ∃∀ nahi.', 'Answer = <b>A</b>'],
      trick: '∀ distribute over → (ek taraf) = valid.'
    },
    {
      pyq: 'GATE IT 2006', type: 'mcq', level: 'Medium',
      q: `Consider the following first order logic formula in which R is a binary relation symbol.<br>∀x∀y(R(x, y) ⟹ R(y, x))<br>The formula is`,
      options: ['satisfiable and valid', 'satisfiable and so is its negation', 'unsatisfiable but its negation is valid', 'satisfiable but its negation is unsatisfiable'],
      answer: 1,
      think: ['Ye "R symmetric hai" kehta hai. Kuch relations symmetric, kuch nahi.'],
      steps: ['R = "=" lo → sach → satisfiable.', 'R = "&lt;" lo → jhooth → negation sach → negation bhi satisfiable.', 'Answer = <b>B</b>'],
      trick: 'Valid = har R pe sach. Ek counter R mila → not valid.'
    },
    {
      pyq: 'GATE IT 2005', type: 'mcq', level: 'Medium',
      q: `Let P(x) and Q(x) be arbitrary predicates. Which of the following statements is always TRUE?`,
      options: ['((∀x(P(x) ∨ Q(x)))) ⟹ ((∀xP(x)) ∨ (∀xQ(x)))', '(∀x(P(x) ⟹ Q(x))) ⟹ ((∀xP(x)) ⟹ (∀xQ(x)))', '(∀x(P(x)) ⟹ ∀x(Q(x))) ⟹ (∀x(P(x) ⟹ Q(x)))', '(∀x(P(x)) ⟺ (∀x(Q(x)))) ⟹ (∀x(P(x) ⟺ Q(x)))'],
      answer: 1,
      think: ['Phir wahi: ∀x(P → Q) ⇒ (∀P → ∀Q).'],
      steps: ['B ✔. A: ∀ OR pe nahi batta. C, D: ulte.', 'Answer = <b>B</b>'],
      trick: 'Ye formula 3 baar aa chuka hai (2003, IT 2005, IT 2007). Ratt lo.'
    },
    {
      pyq: 'GATE IT 2004', type: 'mcq', level: 'Medium',
      q: `Let a(x, y), b(x, y) and c(x, y) be three statements with variables x and y chosen from some universe. Consider the following statement:<br>(∃x)(∀y)[(a(x, y) ∧ b(x, y)) ∧ ¬c(x, y)]<br>Which one of the following is its equivalent?`,
      options: ['(∀x)(∃y)[(a(x, y) ∨ b(x, y)) → c(x, y)]', '(∃x)(∀y)[(a(x, y) ∨ b(x, y)) ∧ ¬c(x, y)]', '¬(∀x)(∃y)[(a(x, y) ∧ b(x, y)) → c(x, y)]', '¬(∀x)(∃y)[(a(x, y) ∨ b(x, y)) → c(x, y)]'],
      answer: 2,
      think: ['A ∧ ¬c = ¬(A → c). Phir ¬ ko bahar le jao.'],
      steps: ['∃x∀y ¬[(a ∧ b) → c] = ¬∀x∃y[(a ∧ b) → c] → <b>C</b>'],
      trick: 'D mein ∧ ki jagah ∨ hai, ek letter ka farak. Dhyan se.'
    }
  ]
});
