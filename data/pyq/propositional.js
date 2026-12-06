addPYQ('propositional', {
  trend: `<p><b>Propositional logic ke 28 PYQs (1997–2024)</b>, jisme 3 logical reasoning wale bhi. GATE DA: <b>DS&amp;AI 2024</b> (tautology MSQ). CSE mein lagbhag har saal ek. Sab 1-mark type, jaldi hone wale.</p>
<div class="tablewrap"><table class="t">
<tr><th>Pattern</th><th>Kitni baar</th><th>Example PYQs</th></tr>
<tr><td><b>Tautology / valid / satisfiable check</b></td><td>10</td><td><b>DS&amp;AI 2024</b>, CSE 2021 (×2), 2014, 2006, 2005, 2004, 2003, 2001, 1997</td></tr>
<tr><td><b>English → formula</b></td><td>6</td><td>CSE 2024, 2017, 2014, 2002, 1998, 2016</td></tr>
<tr><td><b>Equivalence / kaunsa barabar</b></td><td>5</td><td>CSE 2017, 2015, 2014, 2009, 2008</td></tr>
<tr><td><b>Valid argument / implies / value</b></td><td>4</td><td>CSE 2017, 2016, 2000, IT 2004</td></tr>
<tr><td>Logical reasoning (English puzzles)</td><td>3</td><td>CSE 2015 (×2), 2012</td></tr>
</table></div>
<div class="remember">Topper ka tareeka: tautology ke liye <b>"F kab hoga?"</b> socho. → ke liye left = T, right = F zabardasti karo. Contradiction mila → tautology. 8 rows ki table ki zarurat nahi.</div>`,
  qs: [
    {
      pyq: 'GATE DS&AI 2024', type: 'msq', level: 'Easy',
      q: `Let x and y be two propositions. Which of the following statements is a tautology /are tautologies?`,
      options: ['(¬x ∧ y) ⇒ (y ⇒ x)', '(x ∧ ¬y) ⇒ (¬x ⇒ y)', '(¬x ∧ y) ⇒ (¬x ⇒ y)', '(x ∧ ¬y) ⇒ (y ⇒ x)'],
      answer: [1, 2, 3],
      think: ['Har option mein left side ko T maano (x, y fix ho jaate hain), phir right side dekho.'],
      steps: [
        'A: left T → x = F, y = T. Right: y ⇒ x = T ⇒ F = F → F ho sakta hai ✘',
        'B: x = T, y = F. Right: ¬x ⇒ y = F ⇒ F = T ✔',
        'C: x = F, y = T. Right: T ⇒ T = T ✔',
        'D: x = T, y = F. Right: F ⇒ T = T ✔',
        'Answer = <b>B, C, D</b>'
      ],
      trick: 'Left side ek hi row deta hai (∧ wala). Bas us row pe right side check karo.'
    },
    {
      pyq: 'GATE CSE 2024 Set 2', type: 'mcq', level: 'Easy',
      q: `Let p and q be the following propositions:<br>p: Fail grade can be given.<br>q: Student scores more than 50% marks.<br>Consider the statement: "Fail grade cannot be given when student scores more than 50% marks."<br>Which one of the following is the CORRECT representation of the above statement in propositional logic?`,
      options: ['q → ¬p', 'q → p', 'p → q', '¬p → q'],
      answer: 0,
      think: ['"X when Y" = "agar Y toh X".'],
      steps: ['Agar 50% se zyada (q), toh fail nahi de sakte (¬p) → q → ¬p → <b>A</b>'],
      trick: '"when/if" ke baad wala hissa arrow ke left mein.'
    },
    {
      pyq: 'GATE CSE 2021 Set 1', type: 'mcq', level: 'Easy',
      q: `Let p and q be two propositions. Consider the following two formulae in propositional logic.<br>S<sub>1</sub>: (¬p ∧ (p ∨ q)) → q<br>S<sub>2</sub>: q → (¬p ∧ (p ∨ q))<br>Which one of the following choices is correct?`,
      options: ['Both S<sub>1</sub> and S<sub>2</sub> are tautologies.', 'S<sub>1</sub> is a tautology but S<sub>2</sub> is not a tautology', 'S<sub>1</sub> is not a tautology but S<sub>2</sub> is a tautology', 'Neither S<sub>1</sub> nor S<sub>2</sub> is a tautology'],
      answer: 1,
      think: ['¬p ∧ (p ∨ q) simplify karo.'],
      steps: ['¬p ∧ (p ∨ q) = ¬p ∧ q.', 'S1: (¬p ∧ q) → q: hamesha T ✔', 'S2: q → (¬p ∧ q): p = T, q = T pe T → F ✘', 'Answer = <b>B</b>'],
      trick: '(A ∧ q) → q hamesha tautology (simplification).'
    },
    {
      pyq: 'GATE CSE 2021 Set 2', type: 'msq', level: 'Medium',
      q: `Choose the correct choice(s) regarding the following propositional logic assertion S:<br>S: ((P ∧ Q) → R) → ((P ∧ Q) → (Q → R))`,
      options: ['S is neither a tautology nor a contradiction', 'S is a tautology', 'S is a contradiction', 'The antecedent of S is logically equivalent to the consequent of S'],
      answer: [1, 3],
      think: ['Exportation: (A ∧ B) → C ≡ A → (B → C). Right side ko ulta use karo.'],
      steps: ['(P ∧ Q) → (Q → R) ≡ (P ∧ Q ∧ Q) → R ≡ (P ∧ Q) → R.', 'Toh antecedent ≡ consequent ✔ (D)', 'X → X hamesha T → tautology ✔ (B)', 'Answer = <b>B, D</b>'],
      trick: 'Q dobara AND karne se kuch nahi badalta (Q ∧ Q = Q).'
    },
    {
      pyq: 'GATE CSE 2017 Set 1', type: 'mcq', level: 'Easy',
      q: `The statement (¬p) ⇒ (¬q) is logically equivalent to which of the statements below?<br>I. p ⇒ q<br>II. q ⇒ p<br>III. (¬q) ∨ p<br>IV. (¬p) ∨ q`,
      options: ['I only', 'I and IV only', 'II only', 'II and III only'],
      answer: 3,
      think: ['Contrapositive aur ¬A ∨ B roop.'],
      steps: ['¬p ⇒ ¬q ≡ q ⇒ p (contrapositive) ✔ II', '≡ ¬q ∨ p ✔ III', 'Answer = <b>D</b>'],
      trick: 'Dono ¬ hatao aur arrow palat do.'
    },
    {
      pyq: 'GATE CSE 2017 Set 1', type: 'mcq', level: 'Medium',
      q: `Let p, q and r be propositions and the expression (p → q) → r be a contradiction. Then, the expression (r → p) → q is`,
      options: ['a tautology', 'a contradiction', 'always TRUE when p is FALSE', 'always TRUE when q is TRUE'],
      answer: 3,
      think: ['Contradiction = hamesha F. (A) → r F tabhi jab A = T aur r = F.'],
      steps: ['r = F hamesha, aur p → q = T.', 'r → p = F → p = T.', 'Toh (r → p) → q = T → q = q.', 'q TRUE ho toh TRUE → <b>D</b>'],
      trick: 'Contradiction diya ho toh usse variables ki values nikaal lo, phir doosra expression simplify.'
    },
    {
      pyq: 'GATE CSE 2017 Set 2', type: 'mcq', level: 'Medium',
      q: `Let p, q, r denote the statements "It is raining", "It is cold", and "It is pleasant", respectively. Then the statement "It is not raining and it is pleasant, and it is not pleasant only if it is raining and it is cold" is represented by`,
      options: ['(¬p ∧ r) ∧ (¬r → (p ∧ q))', '(¬p ∧ r) ∧ ((p ∧ q) → ¬r)', '(¬p ∧ r) ∨ ((p ∧ q) → ¬r)', '(¬p ∧ r) ∨ (r → (p ∧ q))'],
      answer: 0,
      think: ['Do hisse "and" se jude. Doosra hissa "A only if B" = A → B.'],
      steps: ['"not raining and pleasant" = ¬p ∧ r.', '"not pleasant only if raining and cold" = ¬r → (p ∧ q).', 'Dono AND → <b>A</b>'],
      trick: '"only if" ke baad wala (p ∧ q) arrow ke right mein.'
    },
    {
      pyq: 'GATE CSE 2016 Set 1', type: 'nat', level: 'Medium',
      q: `Let p, q, r, s represents the following propositions.<br>p: x ∈ {8, 9, 10, 11, 12}<br>q: x is a composite number.<br>r: x is a perfect square.<br>s: x is a prime number.<br>The integer x ≥ 2 which satisfies ¬((p ⇒ q) ∧ (¬r ∨ ¬s)) is ____.`,
      answer: 11,
      think: ['De Morgan: ¬(A ∧ B) = ¬A ∨ ¬B. Pehle sabse seedha raasta dekho.'],
      steps: ['¬(p ⇒ q) ∨ (r ∧ s).', 'r ∧ s: perfect square aur prime ek saath → impossible.', 'Toh ¬(p ⇒ q) = p ∧ ¬q: set mein ho aur composite na ho.', '{8, 9, 10, 11, 12} mein sirf 11 → <b>11</b>'],
      trick: '¬(p ⇒ q) = p ∧ ¬q. Ratt lo.'
    },
    {
      pyq: 'GATE CSE 2016 Set 2', type: 'nat', level: 'Easy',
      q: `Consider the following expressions:<br>i. false<br>ii. Q<br>iii. true<br>iv. P ∨ Q<br>v. ¬Q ∨ P<br>The number of expressions given above that are logically implied by P ∧ (P ⇒ Q) is ____.`,
      answer: 4,
      think: ['P ∧ (P ⇒ Q) = P ∧ Q (modus ponens). Ab dekho P = Q = T pe kaun T hai.'],
      steps: ['P ∧ Q tabhi T jab P = T, Q = T.', 'Us row pe: false ✘, Q ✔, true ✔, P ∨ Q ✔, ¬Q ∨ P ✔.', 'Answer = <b>4</b>'],
      trick: 'Jab premise sirf ek row pe T ho, bas wahi row check karo.'
    },
    {
      pyq: 'GATE CSE 2015 Set 1', type: 'mcq', level: 'Easy',
      q: `Which one of the following is NOT equivalent to p ↔ q?`,
      options: ['(¬p ∨ q) ∧ (p ∨ ¬q)', '(¬p ∨ q) ∧ (q → p)', '(¬p ∧ q) ∨ (p ∧ ¬q)', '(¬p ∧ ¬q) ∨ (p ∧ q)'],
      answer: 2,
      think: ['p ↔ q = "dono same". C kehta hai "dono alag".'],
      steps: ['C = XOR = ¬(p ↔ q) → <b>C</b>'],
      trick: '↔ = (T,T) ya (F,F). Jo option (T,F)/(F,T) bole woh ulta.'
    },
    {
      pyq: 'GATE CSE 2014 Set 1', type: 'mcq', level: 'Medium',
      q: `Which one of the following propositional logic formulas is TRUE when exactly two of p, q and r are TRUE?`,
      options: ['((p ↔ q) ∧ r) ∨ (p ∧ q ∧ ¬r)', '(¬(p ↔ q) ∧ r) ∨ (p ∧ q ∧ ¬r)', '((p → q) ∧ r) ∨ (p ∧ q ∧ ¬r)', '(¬(p ↔ q) ∧ r) ∧ (p ∧ q ∧ ¬r)'],
      answer: 1,
      think: ['Teen cases: (p, q) = T, r = F; ya r = T aur p, q mein se exactly ek T.'],
      steps: ['"p, q mein exactly ek" = ¬(p ↔ q). Saath mein r.', '"p, q dono, r nahi" = p ∧ q ∧ ¬r.', 'OR → <b>B</b>'],
      trick: 'A mein p ↔ q ∧ r: p = q = r = T (teeno) pe bhi T → galat.'
    },
    {
      pyq: 'GATE CSE 2014 Set 2', type: 'mcq', level: 'Medium',
      q: `Which one of the following Boolean expressions is NOT a tautology?`,
      options: ['((a → b) ∧ (b → c)) → (a → c)', '(a → c) → (~b → (a ∧ c))', '(a ∧ b ∧ c) → (c ∨ a)', 'a → (b → a)'],
      answer: 1,
      think: ['Har option ko F banane ki koshish karo.'],
      steps: ['B: a = F, c = F → a → c = T. b = F → ~b = T, a ∧ c = F → right F. Poora T → F = F.', 'Toh B tautology nahi → <b>B</b>'],
      trick: 'A = hypothetical syllogism, C = simplification, D = "a sach hai toh kuch bhi → a". Teeno famous tautologies.'
    },
    {
      pyq: 'GATE CSE 2014 Set 3', type: 'mcq', level: 'Easy',
      q: `Consider the following statements:<br>P: Good mobile phones are not cheap<br>Q: Cheap mobile phones are not good<br>L: P implies Q<br>M: Q implies P<br>N: P is equivalent to Q<br>Which one of the following about L, M, and N is CORRECT?`,
      options: ['Only L is TRUE.', 'Only M is TRUE.', 'Only N is TRUE.', 'L, M and N are TRUE.'],
      answer: 3,
      think: ['P = good → ¬cheap. Q = cheap → ¬good. Ye ek dusre ke contrapositive hain.'],
      steps: ['Contrapositive equivalent hote hain → P ≡ Q.', 'Toh L, M, N teeno sach → <b>D</b>'],
      trick: 'Equivalent ⇒ dono taraf imply.'
    },
    {
      pyq: 'GATE CSE 2009', type: 'mcq', level: 'Medium',
      q: `The binary operation □ is defined as follows<br>P = T, Q = T: T; P = T, Q = F: T; P = F, Q = T: F; P = F, Q = F: T<br>Which one of the following is equivalent to P ∨ Q?`,
      options: ['¬Q □ ¬P', 'P □ ¬Q', '¬P □ Q', '¬P □ ¬Q'],
      answer: 1,
      think: ['□ sirf (F, T) pe F. Ye Q → P jaisa hai.'],
      steps: ['P □ Q ≡ Q → P ≡ P ∨ ¬Q.', 'P □ ¬Q ≡ ¬Q → P ≡ Q ∨ P ✔', 'Answer = <b>B</b>'],
      trick: 'Pehle □ ko kisi jaane-pehchaane operator mein badlo.'
    },
    {
      pyq: 'GATE CSE 2008', type: 'mcq', level: 'Easy',
      q: `P and Q are two propositions. Which of the following logical expressions are equivalent?<br>I. P ∨ ¬Q<br>II. ¬(¬P ∧ Q)<br>III. (P ∧ Q) ∨ (P ∧ ¬Q) ∨ (¬P ∧ ¬Q)<br>IV. (P ∧ Q) ∨ (P ∧ ¬Q) ∨ (¬P ∧ Q)`,
      options: ['Only I and II', 'Only I, II and III', 'Only I, II and IV', 'All of I, II, III and IV'],
      answer: 1,
      think: ['P ∨ ¬Q sirf (P = F, Q = T) pe F.'],
      steps: ['II: De Morgan → P ∨ ¬Q ✔', 'III: (F, T) wali row chhod ke baaki teeno → P ∨ ¬Q ✔', 'IV: (F, F) chhoda → P ∨ Q ✘', 'Answer = <b>B</b>'],
      trick: 'Minterms ginke dekho: kaunsi row gayab hai.'
    },
    {
      pyq: 'GATE CSE 2006', type: 'mcq', level: 'Medium',
      q: `Consider the following propositional statements:<br>P1: ((A ∧ B) → C) ≡ ((A → C) ∧ (B → C))<br>P2: ((A ∨ B) → C) ≡ ((A → C) ∨ (B → C))<br>Which one of the following is true?`,
      options: ['P1 is a tautology, but not P2', 'P2 is a tautology, but not P1', 'P1 and P2 are both tautologies', 'Both P1 and P2 are not tautologies'],
      answer: 3,
      think: ['Sahi niyam: left AND → right OR, left OR → right AND. Yahan dono ulte likhe hain.'],
      steps: ['(A ∧ B) → C ≡ (A → C) ∨ (B → C), ∧ nahi. P1 galat.', '(A ∨ B) → C ≡ (A → C) ∧ (B → C), ∨ nahi. P2 galat.', 'Answer = <b>D</b>'],
      trick: 'A = T, B = F, C = F daal ke P1 check: left T, right F. Toot gaya.'
    },
    {
      pyq: 'GATE CSE 2005', type: 'mcq', level: 'Medium',
      q: `Let P, Q, and R be three atomic propositional assertions. Let X denote (P ∨ Q) → R and Y denote (P → R) ∨ (Q → R). Which one of the following is a tautology?`,
      options: ['X ≡ Y', 'X → Y', 'Y → X', '¬Y → X'],
      answer: 1,
      think: ['X = (P → R) ∧ (Q → R). Y = (P → R) ∨ (Q → R).'],
      steps: ['A ∧ B → A ∨ B hamesha sach.', 'X → Y tautology → <b>B</b>'],
      trick: 'AND (zyada sakht) → OR (naram) hamesha.'
    },
    {
      pyq: 'GATE CSE 2004', type: 'mcq', level: 'Medium',
      q: `The following propositional statement is (P ⇒ (Q ∨ R)) ⇒ ((P ∧ Q) ⇒ R)`,
      options: ['satisfiable but not valid', 'valid', 'a contradiction', 'None of the above'],
      answer: 0,
      think: ['F banane ki koshish: right F chahiye → P = T, Q = T, R = F.'],
      steps: ['Tab left: T ⇒ (T ∨ F) = T. Toh T ⇒ F = F → valid nahi.', 'Sab F (P = F) pe T → satisfiable.', 'Answer = <b>A</b>'],
      trick: 'Ek F row mili = not valid. Ek T row mili = satisfiable.'
    },
    {
      pyq: 'GATE CSE 2003', type: 'mcq', level: 'Medium',
      q: `The following resolution rule is used in logic programming.<br>Derive clause (P ∨ Q) from clauses (P ∨ R), (Q ∨ ¬R)<br>Which of the following statements related to this rule is FALSE?`,
      options: ['((P ∨ R) ∧ (Q ∨ ¬R)) ⇒ (P ∨ Q) is logically valid', '(P ∨ Q) ⇒ ((P ∨ R) ∧ (Q ∨ ¬R)) is logically valid', '(P ∨ Q) is satisfiable if and only if (P ∨ R) ∧ (Q ∨ ¬R) is satisfiable', '(P ∨ Q) ⇒ FALSE if and only if both P and Q are unsatisfiable'],
      answer: 1,
      think: ['Resolution ek taraf ka hai: premises se conclusion. Ulta nahi.'],
      steps: ['A: resolution sahi → valid.', 'B: P = T, Q = F, R = T: P ∨ Q = T, par Q ∨ ¬R = F → B toota → FALSE statement.', 'Answer = <b>B</b>'],
      trick: 'Conclusion se premises wapas nahi milte.'
    },
    {
      pyq: 'GATE CSE 2002', type: 'mcq', level: 'Easy',
      q: `"If X then Y unless Z" is represented by which of the following formulas in propositional logic? ("¬" is negation, "∧" is conjunction, and "→" is implication)`,
      options: ['(X ∧ ¬Z) → Y', '(X ∧ Y) → ¬Z', 'X → (Y ∧ ¬Z)', '(X → Y) ∧ ¬Z'],
      answer: 0,
      think: ['"Unless Z" = "jab tak Z nahi". Toh shart: X ho aur Z na ho.'],
      steps: ['(X ∧ ¬Z) → Y → <b>A</b>'],
      trick: '"A unless B" = ¬B → A.'
    },
    {
      pyq: 'GATE CSE 2001', type: 'mcq', level: 'Easy',
      q: `Consider two well-formed formulas in propositional logic<br>F<sub>1</sub>: P ⇒ ¬P<br>F<sub>2</sub>: (P ⇒ ¬P) ∨ (¬P ⇒ P)<br>Which one of the following statements is correct?`,
      options: ['F<sub>1</sub> is satisfiable, F<sub>2</sub> is valid', 'F<sub>1</sub> unsatisfiable, F<sub>2</sub> is satisfiable', 'F<sub>1</sub> is unsatisfiable, F<sub>2</sub> is valid', 'F<sub>1</sub> and F<sub>2</sub> are both satisfiable'],
      answer: 0,
      think: ['P ⇒ ¬P = ¬P ∨ ¬P = ¬P.'],
      steps: ['F1 = ¬P → P = F pe T → satisfiable.', '¬P ⇒ P = P. F2 = ¬P ∨ P = T hamesha → valid.', 'Answer = <b>A</b>'],
      trick: 'D bhi technically sach lagta hai, par A zyada sahi/poora hai (F2 valid).'
    },
    {
      pyq: 'GATE CSE 2000', type: 'mcq', level: 'Medium',
      q: `Let a, b, c, d be propositions. Assume that the equivalence a ⇔ (b ∨ ¬b) and b ⇔ c hold. Then the truth-value of the formula (a ∧ b) → (a ∧ c) ∨ d is always`,
      options: ['True', 'False', 'Same as the truth-value of b', 'Same as the truth-value of d'],
      answer: 0,
      think: ['b ∨ ¬b = T, toh a = T. b ⇔ c, toh c = b.'],
      steps: ['(T ∧ b) → (T ∧ b) ∨ d = b → (b ∨ d) = T hamesha.', 'Answer = <b>A</b>'],
      trick: 'X → X ∨ kuch bhi = tautology.'
    },
    {
      pyq: 'GATE CSE 1998', type: 'mcq', level: 'Easy',
      q: `What is the converse of the following assertion?<br>I stay only if you go`,
      options: ['I stay if you go', 'If I stay then you go', 'If you do not go then I do not stay', 'If I do not stay then you go'],
      answer: 0,
      think: ['Original: stay → go. Converse: go → stay.'],
      steps: ['go → stay = "If you go, I stay" = "I stay if you go" → <b>A</b>'],
      trick: 'B original hai, C contrapositive. Converse = arrow palto.'
    },
    {
      pyq: 'GATE CSE 1997', type: 'mcq', level: 'Easy',
      q: `Which of the following propositions is a tautology?`,
      options: ['(p ∨ q) → p', 'p ∨ (q → p)', 'p ∨ (p → q)', 'p → (p → q)'],
      answer: 2,
      think: ['→ ko ¬ ∨ mein badlo.'],
      steps: ['C: p ∨ ¬p ∨ q = T ✔', 'B: p ∨ ¬q ∨ p = p ∨ ¬q, p = F, q = T pe F.', 'Answer = <b>C</b>'],
      trick: 'Jahan p aur ¬p dono aa jaayein OR mein, wahi tautology.'
    },
    {
      pyq: 'GATE IT 2004', type: 'mcq', level: 'Hard',
      q: `Let p, q, r and s be four primitive statements. Consider the following arguments:<br>P: [(¬p ∨ q) ∧ (r → s) ∧ (p ∨ r)] → (¬s → q)<br>Q: [(¬p ∧ q) ∧ [q → (p → r)]] → ¬r<br>R: [[(q ∧ r) → p] ∧ (¬q ∨ p)] → r<br>S: [p ∧ (p → r) ∧ (q ∨ ¬r)] → q<br>Which of the above arguments are valid?`,
      options: ['P and Q only', 'P and R only', 'P and S only', 'P, Q, R and S'],
      answer: 2,
      think: ['Har argument ke liye conclusion F maano aur dekho premises T ho sakte hain kya.'],
      steps: [
        'P: p → q, r → s, p ∨ r ⇒ q ∨ s (constructive dilemma). ¬s → q = s ∨ q ✔ valid.',
        'Q: ¬p ∧ q. p = F → (p → r) = T. r = T rakh do → premises T, conclusion ¬r = F → invalid.',
        'R: sab F: (q ∧ r) → p = T, ¬q ∨ p = T, r = F → invalid.',
        'S: p = T → r = T → ¬r = F → q = T. Conclusion q T ✔ valid.',
        'Answer = <b>C</b>'
      ],
      trick: 'Invalid dikhane ke liye ek row kaafi. "Sab F" wali row pehle try karo.'
    },
    {
      pyq: 'GATE CSE 2015 Set 3', type: 'mcq', level: 'Hard',
      q: `In a room there are only two types of people, namely Type 1 and Type 2. Type 1 people always tell the truth and Type 2 people always lie. You give a fair coin to a person in that room, without knowing which type he is from and tell him to toss it and hide the result from you till you ask for it. Upon asking the person replies the following<br>"The result of the toss is head if and only if I am telling the truth"<br>Which of the following options is correct?`,
      options: ['The result is head', 'The result is tail', 'If the person is of Type 2, then the result is tail', 'If the person is of Type 1, then the result is head'],
      answer: 0,
      think: ['Statement S = (H ↔ T), jahan T = "main sach bol raha hoon". Dono type ke liye alag socho.'],
      steps: [
        'Type 1: S sach, T sach → H ↔ T sach → H sach → head.',
        'Type 2: S jhooth, T jhooth → H ↔ F jhooth → H sach → head.',
        'Dono case head → <b>A</b>'
      ],
      trick: 'Aise puzzles mein "X ↔ main sach bol raha" hamesha X ko sach bana deta hai.'
    },
    {
      pyq: 'GATE CSE 2015 Set 2', type: 'mcq', level: 'Easy',
      q: `Consider the following two statements.<br>S<sub>1</sub>: If a candidate is known to be corrupt, then he will not be elected<br>S<sub>2</sub>: If a candidate is kind, he will be elected<br>Which one of the following statements follows from S<sub>1</sub> and S<sub>2</sub> as per sound inference rules of logic?`,
      options: ['If a person is known to be corrupt, he is kind', 'If a person is not known to be corrupt, he is not kind', 'If a person is kind, he is not known to be corrupt', 'If a person is not kind, he is not known to be corrupt'],
      answer: 2,
      think: ['S1 ka contrapositive: elected → not corrupt. Phir chain.'],
      steps: ['kind → elected (S2), elected → not corrupt (S1 contrapositive).', 'kind → not corrupt → <b>C</b>'],
      trick: 'Chain banane ke liye ek ka contrapositive lo taaki beech ka term match ho.'
    },
    {
      pyq: 'GATE CSE 2012', type: 'mcq', level: 'Easy',
      q: `Consider the following logical inferences.<br>I<sub>1</sub>: If it rains then the cricket match will not be played. The cricket match was played. Inference: There was no rain.<br>I<sub>2</sub>: If it rains then the cricket match will not be played. It did not rain. Inference: The cricket match was played.<br>Which of the following is TRUE?`,
      options: ['Both I<sub>1</sub> and I<sub>2</sub> are correct inferences', 'I<sub>1</sub> is correct but I<sub>2</sub> is not a correct inference', 'I<sub>1</sub> is not correct but I<sub>2</sub> is a correct inference', 'Both I<sub>1</sub> and I<sub>2</sub> are not correct inferences'],
      answer: 1,
      think: ['I1 = modus tollens. I2 = inverse (galat).'],
      steps: ['I1: rain → ¬played, played → ¬rain ✔', 'I2: ¬rain se played nahi nikalta (match kisi aur wajah se ruk sakta hai) ✘', 'Answer = <b>B</b>'],
      trick: 'Q ka ulta → P ka ulta: sahi. P ka ulta → Q ka ulta: galat.'
    }
  ]
});
