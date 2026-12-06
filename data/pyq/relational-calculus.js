addPYQ('relational-calculus', {
  trend: `<p><b>Relational calculus ke 15 objective PYQs (1998–2026)</b>. GATE DA 2026 ne TRC query chala ke rows ginwaayi (2 marks). CSE mein TRC ↔ RA translation sabse common.</p>
<div class="tablewrap"><table class="t">
<tr><th>Pattern</th><th>Kitni baar</th><th>Example PYQs</th></tr>
<tr><td><b>TRC ko RA / English mein badlo</b></td><td>8</td><td><b>DA 2026</b>, CSE 2026, 2025, 2013, 2009, 2007, 2004, 1999</td></tr>
<tr><td><b>Equivalence / transformation sahi-galat</b></td><td>2</td><td>CSE 2008, 1998</td></tr>
<tr><td><b>Safe query / expressive power</b></td><td>4</td><td>CSE 2017, 2002, 2001, IT 2006</td></tr>
<tr><td>Selection ka size estimate</td><td>1</td><td>IT 2007</td></tr>
</table></div>
<div class="remember">TRC padhne ka tareeka: pehle free variable (jo answer banega) pehchano. Phir ∃ ko "koi partner hai", ∀ ko "har ek ke liye" padho.</div>`,
  qs: [
    {
      pyq: 'GATE DA 2026', type: 'nat', level: 'Medium',
      q: `Let there be two relations X and Y as shown. X has three columns P, Q and R. Y has two columns P and S.<div class="tablewrap"><table class="t"><tr><th colspan="3">X</th><th></th><th colspan="2">Y</th></tr><tr><th>P</th><th>Q</th><th>R</th><th></th><th>P</th><th>S</th></tr><tr><td>P1</td><td>Q1</td><td>R1</td><td></td><td>P1</td><td>10</td></tr><tr><td>P2</td><td>Q2</td><td>R2</td><td></td><td>P1</td><td>15</td></tr><tr><td>P3</td><td>Q3</td><td>R2</td><td></td><td>P2</td><td>20</td></tr><tr><td></td><td></td><td></td><td></td><td>P3</td><td>1</td></tr></table></div>Consider that the following tuple relational calculus expression is evaluated.<br>{ t | t ∈ X ∧ ∃z ∈ X (t[P] = z[P]) ∧ ∃m ∈ Y (m[P] = t[P] ∧ m[S] &gt; 1) }<br>The number of tuples that will be returned is ______. (Answer in <b>integer</b>)`,
      answer: 2,
      think: ['t, X ki row hai. ∃z ∈ X (t[P] = z[P]) hamesha sach (z = t khud). Asli shart: Y mein same P wali koi row jiska S &gt; 1.'],
      steps: ['P1: Y mein (P1, 10) → 10 &gt; 1 ✔.', 'P2: (P2, 20) ✔.', 'P3: (P3, 1) → 1 &gt; 1 ✘.', 'Answer = <b>2</b> (X ki rows P1 aur P2)'],
      trick: 'Faltu shart (jo hamesha sach) pehchan ke hata do. ∃ = "koi ek bhi mil jaaye toh kaafi".'
    },
    {
      pyq: 'GATE CSE 2026', type: 'mcq', level: 'Medium',
      q: `Consider a relational database schema with two relations R(P, Q) and S(X, Y).<br>Let E = { ⟨u⟩ | ∃v ∃w (⟨u, v⟩ ∈ R ∧ ⟨v, w⟩ ∈ S) } be a tuple relational calculus expression.<br>Which one of the following relational algebraic expressions is equivalent to E?`,
      options: ['Π<sub>P</sub>(R ⋈<sub>R.P=S.X</sub> S)', 'Π<sub>P</sub>(S ⋈<sub>S.X=R.Q</sub> R)', 'Π<sub>P</sub>(R ⋈<sub>R.P=S.Y</sub> S)', 'Π<sub>P</sub>(S ⋈<sub>S.Y=R.Q</sub> R)'],
      answer: 1,
      think: ['⟨u, v⟩ ∈ R: u = P, v = Q. ⟨v, w⟩ ∈ S: v = X. Same v → R.Q = S.X. Answer u = P.'],
      steps: ['Join condition R.Q = S.X, project P.', 'Option B mein S.X = R.Q (join commutative). Answer = <b>B</b>'],
      trick: 'Same variable do jagah = join condition. Position se column pehchano.'
    },
    {
      pyq: 'GATE CSE 2025', type: 'mcq', level: 'Easy',
      q: `Consider two relations describing teams and players in a sports league:<br>teams(tid, tname): tid, tname are team-id and team-name, respectively<br>players(pid, pname, tid): pid, pname, and tid denote player-id, player-name and the team-id of the player, respectively<br>Which ONE of the following tuple relational calculus queries returns the name of the players who play for the team having tname as 'MI'?`,
      options: ['{ p.pname | p ∈ players ∧ ∃t (t ∈ teams ∧ p.tid = t.tid ∧ t.tname = \'MI\') }', '{ p.pname | p ∈ teams ∧ ∃t (t ∈ players ∧ p.tid = t.tid ∧ t.tname = \'MI\') }', '{ p.pname | p ∈ players ∧ ∃t (t ∈ teams ∧ t.tname = \'MI\') }', '{ p.pname | p ∈ teams ∧ ∃t (t ∈ players ∧ t.tname = \'MI\') }'],
      answer: 0,
      think: ['p ko players se aana chahiye (pname wahan hai). t teams se (tname wahan hai). Aur dono ko jodna hai: p.tid = t.tid.'],
      steps: ['B, D: p ∈ teams, par teams mein pname nahi. ✘', 'C: join condition nahi → agar MI team hai toh <b>saare</b> players aa jaayenge. ✘', 'Answer = <b>A</b>'],
      trick: 'Teen cheezein check karo: variable sahi table se, join condition hai, filter hai.'
    },
    {
      pyq: 'GATE CSE 2017', type: 'mcq', level: 'Medium',
      q: `Consider a database that has the relation schemas EMP(EmpId, EmpName, DeptId), and DEPT(DeptName, DeptId). Note that the DeptId can be permitted to be NULL in the relation EMP. Consider the following queries on the database expressed in tuple relational calculus.<br>I. { t | ∃u ∈ EMP(t[EmpName] = u[EmpName] ∧ ∀v ∈ DEPT(t[DeptId] ≠ v[DeptId])) }<br>II. { t | ∃u ∈ EMP(t[EmpName] = u[EmpName] ∧ ∃v ∈ DEPT(t[DeptId] ≠ v[DeptId])) }<br>III. { t | ∃u ∈ EMP(t[EmpName] = u[EmpName] ∧ ∃v ∈ DEPT(t[DeptId] = v[DeptId])) }<br>Which of the above queries are safe?`,
      options: ['I and II only', 'I and III only', 'II and III only', 'I, II and III'],
      answer: 3,
      think: ['Safe = answer finite. Teeno mein t[EmpName] = u[EmpName] (u ∈ EMP) hai, toh EmpName EMP se bandha hai. Par t ke doosre column (DeptId) ka kya? Key ke hisaab se sab safe maane gaye.'],
      steps: ['Teeno mein t, EMP ki ek row se juda hai, aur quantifiers EMP/DEPT pe hi chalte hain (finite).', 'Official answer: <b>D</b> (I, II, III)'],
      trick: 'Har variable kisi table (∈ R) se bandha hai aur ∀/∃ finite tables pe → safe.'
    },
    {
      pyq: 'GATE CSE 2013', type: 'mcq', level: 'Medium',
      q: `Consider the following relational schema.<br>Students(rollno: integer, sname: string)<br>Courses(courseno: integer, cname: string)<br>Registration(rollno: integer, courseno: integer, percent: real)<br>Which of the following queries are equivalent to this query in English? <i>"Find the distinct names of all students who score more than 90% in the course numbered 107"</i><br>I. SELECT DISTINCT S.sname FROM Students as S, Registration as R WHERE R.rollno=S.rollno AND R.courseno=107 AND R.percent &gt;90<br>II. ∏<sub>sname</sub>(σ<sub>courseno=107 ∧ percent&gt;90</sub>(Registration ⋈ Students))<br>III. { T | ∃S ∈ Students, ∃R ∈ Registration (S.rollno = R.rollno ∧ R.courseno = 107 ∧ R.percent &gt; 90 ∧ T.sname = S.sname) }<br>IV. { ⟨S<sub>N</sub>⟩ | ∃S<sub>R</sub> ∃R<sub>P</sub> (⟨S<sub>R</sub>, S<sub>N</sub>⟩ ∈ Students ∧ ⟨S<sub>R</sub>, 107, R<sub>P</sub>⟩ ∈ Registration ∧ R<sub>P</sub> &gt; 90) }`,
      options: ['I, II, III and IV', 'I, II and III only', 'I, II and IV only', 'II, III and IV only'],
      answer: 0,
      think: ['Charon mein same teen baatein dhoondho: rollno match, course 107, percent &gt; 90, aur naam distinct.'],
      steps: ['I: SQL DISTINCT ✔. II: natural join rollno pe ✔. III: TRC ✔. IV: DRC, same variable S<sub>R</sub> = join ✔.', 'Answer = <b>A</b>'],
      trick: 'DRC mein same variable do jagah = join. Constant (107) seedha position mein.'
    },
    {
      pyq: 'GATE CSE 2009', type: 'mcq', level: 'Hard',
      q: `Let R and S be relational schemes such that R = {a, b, c} and S = {c}. Now consider the following queries on the database:<br>1. π<sub>R−S</sub>(r) − π<sub>R−S</sub>(π<sub>R−S</sub>(r) × s − π<sub>R−S,S</sub>(r))<br>2. { t | t ∈ π<sub>R−S</sub>(r) ∧ ∀u ∈ s (∃v ∈ r (u = v[S] ∧ t = v[R − S])) }<br>3. { t | t ∈ π<sub>R−S</sub>(r) ∧ ∀v ∈ r (∃u ∈ s (u = v[S] ∧ t = v[R − S])) }<br>4. Select R.a, R.b From R, S Where R.c = S.c<br>Which of the above queries are equivalent?`,
      options: ['1 and 2', '1 and 3', '2 and 4', '3 and 4'],
      answer: 0,
      think: ['1 = division ka formula (r ÷ s). 2 = "s ki har u ke liye r mein (t, u) hai" = division.'],
      steps: ['1: π(r) − π((π(r) × s) − r) = r ÷ s.', '2: ∀u ∈ s ∃v ∈ r … = r ÷ s. ✔', '3: ∀v ∈ r (r ki har row) → bahut sakht, alag cheez.', '4: simple join, division nahi.', 'Answer = <b>A</b>'],
      trick: 'Division ka TRC: ∀ (divisor ki har row) ∃ (dividend mein match).'
    },
    {
      pyq: 'GATE CSE 2008', type: 'mcq', level: 'Easy',
      q: `Which of the following tuple relational calculus expression(s) is/are equivalent to ∀t ∈ r (P(t))?<br>I. ¬∃t ∈ r (P(t))<br>II. ∃t ∉ r (P(t))<br>III. ¬∃t ∈ r (¬P(t))<br>IV. ∃t ∉ r (¬P(t))`,
      options: ['I only', 'II only', 'III only', 'III and IV only'],
      answer: 2,
      think: ['"Sab P hain" = "koi aisa nahi jo P nahi".'],
      steps: ['∀t P(t) ≡ ¬∃t ¬P(t). Answer = <b>C</b> (III)'],
      trick: '∀ ko ∃ mein badlo: dono taraf ¬ lagao.'
    },
    {
      pyq: 'GATE CSE 2007', type: 'mcq', level: 'Medium',
      q: `Consider the relation <b>employee</b>(name, sex, supervisorName) with <i>name</i> as the key, <i>supervisorName</i> gives the name of the supervisor of the employee under consideration. What does the following Tuple Relational Calculus query produce?<br>{ e.name | employee(e) ∧ (∀x)[¬employee(x) ∨ x.supervisorName ≠ e.name ∨ x.sex = "male"] }`,
      options: ['Names of employees with a male supervisor.', 'Names of employees with no immediate male subordinates.', 'Names of employees with no immediate female subordinates.', 'Names of employees with a female supervisor.'],
      answer: 2,
      think: ['¬A ∨ ¬B ∨ C = (A ∧ B) ⇒ C. Yaani: "agar x employee hai aur x ka supervisor e hai, toh x male hai".'],
      steps: ['e ke saare subordinates male hain = e ka koi female subordinate nahi.', '(Jinke koi subordinate nahi, wo bhi aayenge, isliye "no female" sahi hai, "all male" nahi.)', 'Answer = <b>C</b>'],
      trick: '∀x (¬A ∨ ¬B ∨ C) → "A aur B ho toh C". Negative phrasing wala option chuno.'
    },
    {
      pyq: 'GATE CSE 2004', type: 'mcq', level: 'Easy',
      q: `Let R<sub>1</sub>(<u>A</u>, B, C) and R<sub>2</sub>(<u>D</u>, E) be two relation schema, where the primary keys are shown underlined, and let C be a foreign key in R<sub>1</sub> referring to R<sub>2</sub>. Suppose there is no violation of the above referential integrity constraint in the corresponding relation instances r<sub>1</sub> and r<sub>2</sub>. Which of the following relational algebra expressions would necessarily produce an empty relation?`,
      options: ['Π<sub>D</sub>(r<sub>2</sub>) − Π<sub>C</sub>(r<sub>1</sub>)', 'Π<sub>C</sub>(r<sub>1</sub>) − Π<sub>D</sub>(r<sub>2</sub>)', 'Π<sub>D</sub>(r<sub>1</sub> ⋈<sub>C≠D</sub> r<sub>2</sub>)', 'Π<sub>C</sub>(r<sub>1</sub> ⋈<sub>C=D</sub> r<sub>2</sub>)'],
      answer: 1,
      think: ['FK: C ki har value D mein hai. C ⊆ D.'],
      steps: ['C − D = ∅. Answer = <b>B</b>'],
      trick: 'Child FK − Parent PK = khaali. (CSE 2012 mein same sawal.)'
    },
    {
      pyq: 'GATE CSE 2002', type: 'mcq', level: 'Easy',
      q: `With regards to the expressive power of the formal relational query languages, which of the following statements is true?`,
      options: ['Relational algebra is more powerful than relational calculus', 'Relational algebra has the same power as relational calculus', 'Relational algebra has the same power as safe relational calculus', 'None of the above'],
      answer: 2,
      think: ['Unsafe calculus infinite cheezein bol sakta hai, RA nahi. Safe calculus = RA.'],
      steps: ['Answer = <b>C</b>'],
      trick: '"Safe" shabd wala option chuno.'
    },
    {
      pyq: 'GATE CSE 2001', type: 'mcq', level: 'Medium',
      q: `Which of the following relational calculus expression is not safe?`,
      options: ['{ t | ∃u ∈ R<sub>1</sub>(t[A] = u[A]) ∧ ¬∃s ∈ R<sub>2</sub>(t[A] = s[A]) }', '{ t | ∀u ∈ R<sub>1</sub>(u[A] = "x" ⇒ ∃s ∈ R<sub>2</sub>(t[A] = s[A] ∧ s[A] = u[A])) }', '{ t | ¬(t ∈ R<sub>1</sub>) }', '{ t | ∃u ∈ R<sub>1</sub>(t[A] = u[A]) ∧ ∃s ∈ R<sub>2</sub>(t[A] = s[A]) }'],
      answer: 2,
      think: ['"Jo R1 mein nahi" = baaki saari duniya. Infinite.'],
      steps: ['Answer = <b>C</b>'],
      trick: 'Akela ¬(t ∈ R) = unsafe.'
    },
    {
      pyq: 'GATE CSE 1999', type: 'mcq', level: 'Easy',
      q: `The relational algebra expression equivalent to the following tuple calculus expression: { t | t ∈ r ∧ (t[A] = 10 ∧ t[B] = 20) } is`,
      options: ['σ<sub>(A=10 ∨ B=20)</sub>(r)', 'σ<sub>(A=10)</sub>(r) ∪ σ<sub>(B=20)</sub>(r)', 'σ<sub>(A=10)</sub>(r) ∩ σ<sub>(B=20)</sub>(r)', 'σ<sub>(A=10)</sub>(r) − σ<sub>(B=20)</sub>(r)'],
      answer: 2,
      think: ['AND = intersection. OR = union.'],
      steps: ['Answer = <b>C</b>'],
      trick: '∧ → ∩, ∨ → ∪.'
    },
    {
      pyq: 'GATE CSE 1998', type: 'mcq', level: 'Medium',
      q: `Which of the following query transformations (i.e., replacing the l.h.s. expression by the r.h.s. expression) is incorrect? R1 and R2 are relations, C1 and C2 are selection conditions and A1 and A2 are attributes of R1.`,
      options: ['σ<sub>C1</sub>(σ<sub>C2</sub>(R1)) → σ<sub>C2</sub>(σ<sub>C1</sub>(R1))', 'σ<sub>C1</sub>(π<sub>A1</sub>(R1)) → π<sub>A1</sub>(σ<sub>C1</sub>(R1))', 'σ<sub>C1</sub>(R1 ∪ R2) → σ<sub>C1</sub>(R1) ∪ σ<sub>C1</sub>(R2)', 'π<sub>A1</sub>(σ<sub>C1</sub>(R1)) → σ<sub>C1</sub>(π<sub>A1</sub>(R1))'],
      answer: 3,
      think: ['D mein pehle project kar diya (sirf A1 bacha), phir C1 lagaya. Agar C1 kisi aur column pe hai toh wo column bacha hi nahi!'],
      steps: ['A, B, C hamesha sahi.', 'D: C1 ka column projection mein gayab ho sakta hai. Incorrect. Answer = <b>D</b>'],
      trick: 'σ ko π ke upar tabhi le jao jab condition ke columns π mein hon.'
    },
    {
      pyq: 'GATE IT 2006', type: 'mcq', level: 'Easy',
      q: `Which of the following relational query languages have the same expressive power?<br>I. Relational algebra<br>II. Tuple relational calculus restricted to safe expressions<br>III. Domain relational calculus restricted to safe expressions`,
      options: ['II and III only', 'I and II only', 'I and III only', 'I, II and III'],
      answer: 3,
      think: ['Codd ka theorem: RA = safe TRC = safe DRC.'],
      steps: ['Answer = <b>D</b>'],
      trick: 'Teeno barabar.'
    },
    {
      pyq: 'GATE IT 2007', type: 'mcq', level: 'Easy',
      q: `Consider a selection of the form σ<sub>A≤100</sub>(r), where r is a relation with 1000 tuples. Assume that the attribute values for A among the tuples are uniformly distributed in the interval [0, 500]. Which one of the following options is the best estimate of the number of tuples returned by the given selection query?`,
      options: ['50', '100', '150', '200'],
      answer: 3,
      think: ['Uniform → fraction = (100 − 0)/(500 − 0) = 1/5.'],
      steps: ['1000 × 1/5 = <b>200</b>. Answer = D'],
      trick: 'Selectivity = range ka hissa × total rows.'
    }
  ]
});
