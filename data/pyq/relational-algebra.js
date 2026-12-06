addPYQ('relational-algebra', {
  trend: `<p><b>Relational algebra aur joins ke 34 objective PYQs (1998–2026)</b>. GATE DA ka <b>sabse pakka DBMS topic</b>: DS&amp;AI 2024, DA 2025 (×2), DA 2026 sab ne poocha. Aksar table di hoti hai aur rows ginni hoti hain.</p>
<div class="tablewrap"><table class="t">
<tr><th>Pattern</th><th>Kitni baar</th><th>Example PYQs</th></tr>
<tr><td><b>Table di hai, query chalao, rows gino</b></td><td>8</td><td><b>DA 2026</b>, <b>DA 2025</b>, CSE 2024, 2019, 2017, 2015, 2012, IT 2005</td></tr>
<tr><td><b>Expression kya karta hai</b> (English meaning)</td><td>8</td><td><b>DA 2025</b>, <b>DS&amp;AI 2024</b>, CSE 2022, 2021, 2014, 2007, 2004, 2003</td></tr>
<tr><td><b>Equivalence / optimization</b></td><td>7</td><td>CSE 2018, 2015, 2014, 2008, 2001, 1998, IT 2007</td></tr>
<tr><td><b>Join size (max/min tuples)</b></td><td>5</td><td>CSE 2010, 2005, 2004, 1999, IT 2006</td></tr>
<tr><td>RA se kya nahi ho sakta / join cost</td><td>6</td><td>CSE 2024, 2014, 2001, 2000, IT 2005 (×2)</td></tr>
</table></div>
<div class="remember">Topper ka tareeka: table wale sawal mein <b>har step ki chhoti table kaagaz pe banao</b>. Join karte waqt har row ke liye partner dhoondho, ek-ek karke.</div>
<div class="remember">"Saare / har / every" = division. "A − B" = "A mein se jo B wali shart pe fail hue".</div>`,
  qs: [
    {
      pyq: 'GATE DA 2026', type: 'mcq', level: 'Medium',
      q: `Consider the given relations X, Y and Z. The relation X has three columns P, Q and R. The relation Y has three columns P, Q and S. The relation Z has two columns P and T.<div class="tablewrap"><table class="t"><tr><th colspan="3">X</th><th></th><th colspan="3">Y</th><th></th><th colspan="2">Z</th></tr><tr><th>P</th><th>Q</th><th>R</th><th></th><th>P</th><th>Q</th><th>S</th><th></th><th>P</th><th>T</th></tr><tr><td>P1</td><td>Q1</td><td>R1</td><td></td><td>P1</td><td>Q1</td><td>2</td><td></td><td>P1</td><td>T1</td></tr><tr><td>P2</td><td>Q2</td><td>R2</td><td></td><td>P1</td><td>Q2</td><td>5</td><td></td><td>P3</td><td>T2</td></tr><tr><td>P3</td><td>Q3</td><td>R2</td><td></td><td>P2</td><td>Q1</td><td>6</td><td></td><td>P4</td><td>T3</td></tr><tr><td></td><td></td><td></td><td></td><td>P3</td><td>Q3</td><td>1</td><td></td><td>P4</td><td>NULL</td></tr></table></div>Consider the relational algebra expression<br>π<sub>P,R,S</sub>[ (σ<sub>(Q=Q3 ∨ R=R2)</sub>(X ⋈ Y)) ⋈ (σ<sub>(S&gt;1)</sub>(Y ⋈ Z)) ]<br>where ⋈ denotes natural join operation.<br>Which of the following options is the correct output for the given expression?`,
      options: ['Two rows (P1, R1, 2) and (P1, R1, 5)', 'Three rows (P1, R1, 2), (P1, R1, 5) and (P2, R2, 6)', 'One row (P1, R1, 2)', 'Zero rows'],
      answer: 3,
      think: ['Do alag hisse hain. Dono ki chhoti tables banao, phir unka natural join. Dhyan: final join <b>P, Q aur S</b> teeno pe hoga (common columns).'],
      steps: ['X ⋈ Y (P, Q pe): (P1, Q1, R1, 2), (P3, Q3, R2, 1). (P2, Q2) ka Y mein partner nahi.', 'σ(Q = Q3 ∨ R = R2): sirf (P3, Q3, R2, 1).', 'Y ⋈ Z (P pe): (P1, Q1, 2, T1), (P1, Q2, 5, T1), (P3, Q3, 1, T2). σ(S &gt; 1): (P1, Q1, 2, T1), (P1, Q2, 5, T1).', 'Left mein sirf P3, right mein sirf P1 → koi match nahi.', 'Answer = <b>D</b> (zero rows)'],
      trick: 'Final join se pehle dono taraf ke P values dekho. Koi common nahi → 0. Pura join banane ki zarurat nahi.'
    },
    {
      pyq: 'GATE DA 2025', type: 'nat', level: 'Medium',
      q: `Consider the following tables, Loan and Borrower, of a bank.<div class="tablewrap"><table class="t"><tr><th>loan_number</th><th>branch_name</th><th>amount</th><th></th><th>customer_name</th><th>loan_num</th></tr><tr><td>L11</td><td>Banjara Hills</td><td>90000</td><td></td><td>Anand</td><td>L11</td></tr><tr><td>L14</td><td>Kondapur</td><td>50000</td><td></td><td>Karteek</td><td>L11</td></tr><tr><td>L15</td><td>SR Nagar</td><td>40000</td><td></td><td>Karteek</td><td>L14</td></tr><tr><td>L22</td><td>SR Nagar</td><td>25000</td><td></td><td>Ankita</td><td>L15</td></tr><tr><td>L23</td><td>Balanagar</td><td>80000</td><td></td><td>Gopal</td><td>L19</td></tr><tr><td>L25</td><td>Kondapur</td><td>70000</td><td></td><td>Karteek</td><td>L22</td></tr><tr><td>L19</td><td>SR Nagar</td><td>65000</td><td></td><td>Karteek</td><td>L23</td></tr><tr><td></td><td></td><td></td><td></td><td>Sunil</td><td>L23</td></tr><tr><td></td><td></td><td></td><td></td><td>Sunil</td><td>L25</td></tr></table></div>Query: π<sub>branch_name, customer_name</sub>(Loan ⋈ Borrower) ÷ π<sub>branch_name</sub>(Loan) where ⋈ denotes natural join.<br>The number of tuples returned by the above relational algebra query is ______ (Answer in integer)`,
      answer: 1,
      think: ['÷ = "saari branches mein loan wala customer". Branches: Banjara Hills, Kondapur, SR Nagar, Balanagar (4).', 'Har customer ke liye uski branches ki list banao.'],
      steps: ['Anand: L11 → Banjara Hills. (1 branch)', 'Karteek: L11 Banjara Hills, L14 Kondapur, L22 SR Nagar, L23 Balanagar → saari 4! ✔', 'Ankita: SR Nagar. Gopal: SR Nagar. Sunil: Balanagar, Kondapur.', 'Sirf Karteek. Answer = <b>1</b>'],
      trick: 'Division = har candidate ki list vs required list. Sabse zyada rows wale candidate ko pehle check karo.'
    },
    {
      pyq: 'GATE DA 2025', type: 'mcq', level: 'Easy',
      q: `Consider the following three relations:<br>Car (model, year, <u>serial</u>, color)<br>Make (maker, <u>model</u>)<br>Own (<u>owner</u>, <u>serial</u>)<br>A tuple in Car represents a specific car of a given model, made in a given year, with a serial number and a color. A tuple in Make specifies that a maker company makes cars of a certain model. A tuple in Own specifies that an owner owns the car with a given serial number. Keys are underlined; (owner, serial) together form key for Own. (⋈ denotes natural join)<br>π<sub>owner</sub>(Own ⋈ (σ<sub>color="red"</sub>(Car ⋈ (σ<sub>maker="ABC"</sub> Make))))<br>Which one of the following options describes what the above expression computes?`,
      options: ['All owners of a red car, a car made by ABC, or a red car made by ABC', 'All owners of more than one car, where at least one car is red and made by ABC', 'All owners of a red car made by ABC', 'All red cars made by ABC'],
      answer: 2,
      think: ['Andar se bahar: ABC ke models → unki cars → red wali → unke owners. Har join "aur" (AND) hai, "ya" (OR) nahi.'],
      steps: ['σ<sub>maker=ABC</sub>(Make) = ABC ke models.', 'Car ⋈ … = ABC ki cars. σ<sub>red</sub> = ABC ki red cars.', 'Own ⋈ … aur π<sub>owner</sub> = in cars ke owners.', 'Answer = <b>C</b>'],
      trick: 'Join + selection = AND. OR ke liye union (∪) chahiye hota.'
    },
    {
      pyq: 'GATE DS&AI 2024', type: 'mcq', level: 'Easy',
      q: `Consider a database that includes the following relations:<br>Defender(name, rating, side, goals)<br>Forward(name, rating, assists, goals)<br>Team(name, club, price)<br>Which ONE of the following relational algebra expressions checks that every name occurring in Team appears in either Defender or Forward, where φ denotes the empty set?`,
      options: ['Π<sub>name</sub>(Team) \\ (Π<sub>name</sub>(Defender) ∩ Π<sub>name</sub>(Forward)) = φ', '(Π<sub>name</sub>(Defender) ∩ Π<sub>name</sub>(Forward)) \\ Π<sub>name</sub>(Team) = φ', 'Π<sub>name</sub>(Team) \\ (Π<sub>name</sub>(Defender) ∪ Π<sub>name</sub>(Forward)) = φ', '(Π<sub>name</sub>(Defender) ∪ Π<sub>name</sub>(Forward)) \\ Π<sub>name</sub>(Team) = φ'],
      answer: 2,
      think: ['"Team ⊆ (Defender ya Forward)". "Ya" = union. "A ⊆ B" = A − B = khaali.'],
      steps: ['Team − (Defender ∪ Forward) = φ. Answer = <b>C</b>', 'A mein ∩ hai (dono mein hona zaroori, galat). B, D ulta subset check karte hain.'],
      trick: 'A ⊆ B ⇔ A − B = ∅. Pehle "kaun kiske andar" tay karo.'
    },
    {
      pyq: 'GATE CSE 2024', type: 'nat', level: 'Easy',
      q: `Consider the following two relations, R(A, B) and S(A, C):<div class="tablewrap"><table class="t"><tr><th>R.A</th><th>R.B</th><th></th><th>S.A</th><th>S.C</th></tr><tr><td>10</td><td>20</td><td></td><td>10</td><td>90</td></tr><tr><td>20</td><td>30</td><td></td><td>30</td><td>45</td></tr><tr><td>30</td><td>40</td><td></td><td>40</td><td>80</td></tr><tr><td>30</td><td>50</td><td></td><td></td><td></td></tr><tr><td>50</td><td>95</td><td></td><td></td><td></td></tr></table></div>The total number of tuples obtained by evaluating the following expression σ<sub>B&lt;C</sub>(R ⋈<sub>R.A=S.A</sub> S) is ______.`,
      answer: 2,
      think: ['Pehle join (A same), phir B &lt; C check.'],
      steps: ['Join: (10, 20, 90), (30, 40, 45), (30, 50, 45).', 'B &lt; C: 20 &lt; 90 ✔, 40 &lt; 45 ✔, 50 &lt; 45 ✘.', 'Answer = <b>2</b>'],
      trick: 'Join ke baad rows likho, phir condition.'
    },
    {
      pyq: 'GATE CSE 2024', type: 'mcq', level: 'Medium',
      q: `The relation schema, Person (pid, city), describes the city of residence for every person uniquely identified by pid. The following relational algebra operators are available: selection, projection, cross product, and rename.<br>To find the list of cities where at least 3 persons reside, using the above operators, the minimum number of cross product operations that must be used is`,
      options: ['1', '2', '3', '4'],
      answer: 1,
      think: ['COUNT nahi hai. Toh "3 alag log same city mein" dikhane ke liye table ki 3 copies chahiye: p1, p2, p3 with same city aur alag pids.'],
      steps: ['3 copies jodne ke liye 2 cross products: P1 × P2 × P3.', 'σ(city same ∧ pid1 ≠ pid2 ∧ pid1 ≠ pid3 ∧ pid2 ≠ pid3), phir π<sub>city</sub>.', 'Answer = <b>B</b>'],
      trick: '"At least k" bina count ke = k copies = k − 1 cross products.'
    },
    {
      pyq: 'GATE CSE 2022', type: 'msq', level: 'Medium',
      q: `Consider the following three relations in a relational database.<br>Employee(<u>eId</u>, Name), Brand(<u>bId</u>, bName), Own(<u>eId</u>, <u>bId</u>)<br>Which of the following relational algebra expressions return the set of eIds who own all the brands?`,
      options: ['Π<sub>eId</sub>(Π<sub>eId,bId</sub>(Own) / Π<sub>bId</sub>(Brand))', 'Π<sub>eId</sub>(Own) − Π<sub>eId</sub>((Π<sub>eId</sub>(Own) × Π<sub>bId</sub>(Brand)) − Π<sub>eId,bId</sub>(Own))', 'Π<sub>eId</sub>(Π<sub>eId,bId</sub>(Own) / Π<sub>bId</sub>(Own))', 'Π<sub>eId</sub>((Π<sub>eId</sub>(Own) × Π<sub>bId</sub>(Own)) / Π<sub>bId</sub>(Brand))'],
      answer: [0, 1],
      think: ['"All brands" = division by Brand ki list. B division ka expanded formula hai.'],
      steps: ['A: Own ÷ Brand. ✔', 'B: division ka formula (all − missing). ✔', 'C: Own ki bIds se divide → koi brand jo kisi ke paas nahi, wo chhoot jaayega. ✘', 'D: × ke baad har eId ke paas har bId → sab eIds. ✘', 'Answer = <b>A, B</b>'],
      trick: 'Divisor hamesha "required poori list" ho (Brand), na ki jo already Own mein hai.'
    },
    {
      pyq: 'GATE CSE 2021', type: 'mcq', level: 'Medium',
      q: `The following relation records the age of 500 employees of a company, where empNo (indicating the employee number) is the key:<br>empAge(<u>empNo</u>, age)<br>Consider the following relational algebra expression:<br>Π<sub>empNo</sub>(empAge ⋈<sub>(age &gt; age1)</sub> ρ<sub>empNo1, age1</sub>(empAge))<br>What does the above expression generate?`,
      options: ['Employee numbers of only those employees whose age is the maximum', 'Employee numbers of only those employees whose age is more than the age of exactly one other employee', 'Employee numbers of all employees whose age is not the minimum', 'Employee numbers of all employees whose age is the minimum'],
      answer: 2,
      think: ['Self join: employee jiski age kisi <b>doosre</b> se zyada hai. Kaun bachega bahar? Jo kisi se bada nahi = sabse chhote.'],
      steps: ['Jinke liye koi age1 &lt; age exist karta hai → wo minimum age wale nahi hain.', 'Answer = <b>C</b>'],
      trick: '"Kisi se bada" = "minimum nahi". "Kisi se bada nahi" (difference se) = minimum.'
    },
    {
      pyq: 'GATE CSE 2019', type: 'nat', level: 'Medium',
      q: `Consider the following relations P(X, Y, Z), Q(X, Y, T) and R(Y, V).<div class="tablewrap"><table class="t"><tr><th colspan="3">P</th><th></th><th colspan="3">Q</th><th></th><th colspan="2">R</th></tr><tr><th>X</th><th>Y</th><th>Z</th><th></th><th>X</th><th>Y</th><th>T</th><th></th><th>Y</th><th>V</th></tr><tr><td>X1</td><td>Y1</td><td>Z1</td><td></td><td>X2</td><td>Y1</td><td>2</td><td></td><td>Y1</td><td>V1</td></tr><tr><td>X1</td><td>Y1</td><td>Z2</td><td></td><td>X1</td><td>Y2</td><td>5</td><td></td><td>Y3</td><td>V2</td></tr><tr><td>X2</td><td>Y2</td><td>Z2</td><td></td><td>X1</td><td>Y1</td><td>6</td><td></td><td>Y2</td><td>V3</td></tr><tr><td>X2</td><td>Y4</td><td>Z4</td><td></td><td>X3</td><td>Y3</td><td>1</td><td></td><td>Y2</td><td>V2</td></tr></table></div>How many tuples will be returned by the following relational algebra query?<br>Π<sub>X</sub>(σ<sub>(P.Y=R.Y ∧ R.V=V2)</sub>(P × R)) − Π<sub>X</sub>(σ<sub>(Q.Y=R.Y ∧ Q.T&gt;2)</sub>(Q × R))`,
      answer: 1,
      think: ['Do hisse alag nikalo, phir minus.'],
      steps: ['Pehla: R mein V2 wale Y: Y3, Y2. P mein Y = Y2 ya Y3: (X2, Y2, Z2) → {X2}.', 'Doosra: Q mein T &gt; 2: (X1, Y2, 5), (X1, Y1, 6). Y2, Y1 dono R mein hain → {X1}.', '{X2} − {X1} = {X2}. Answer = <b>1</b>'],
      trick: 'Projection ke baad set hota hai: duplicates gino mat.'
    },
    {
      pyq: 'GATE CSE 2018', type: 'mcq', level: 'Medium',
      q: `Consider the relations r(A, B) and s(B, C), where s.B is a primary key and r.B is a foreign key referencing s.B. Consider the query<br>Q: r ⋈ (σ<sub>B&lt;5</sub>(s))<br>Let LOJ denote the natural left outer-join operation. Assume that r and s contain no null values.<br>Which of the following is NOT equivalent to Q?`,
      options: ['σ<sub>B&lt;5</sub>(r ⋈ s)', 'σ<sub>B&lt;5</sub>(r LOJ s)', 'r LOJ (σ<sub>B&lt;5</sub>(s))', 'σ<sub>B&lt;5</sub>(r) LOJ s'],
      answer: 2,
      think: ['Q = r ki wo rows jinka B &lt; 5. Ab dekho kis option mein r ki B ≥ 5 wali rows bhi (NULL ke saath) aa jaati hain.'],
      steps: ['A: same as Q. B: FK hai, toh har r row ka partner hai, LOJ = join, phir B &lt; 5. Same.', 'C: r LOJ (chhota s): r ki B ≥ 5 wali rows bhi aayengi (C = NULL). Extra rows → NOT equivalent.', 'D: pehle r filter, phir LOJ (sabka partner) = Q.', 'Answer = <b>C</b>'],
      trick: 'Left outer join left table ki <b>saari</b> rows rakhta hai. Filter LOJ ke baad lagao, pehle nahi (right side pe).'
    },
    {
      pyq: 'GATE CSE 2017', type: 'nat', level: 'Easy',
      q: `Consider a database that has the relation schema CR(StudentName, CourseName). An instance of the schema CR is as given below.<div class="tablewrap"><table class="t"><tr><th>Student</th><th>Courses</th></tr><tr><td>SA</td><td>CA, CB, CC</td></tr><tr><td>SB</td><td>CB, CC</td></tr><tr><td>SC</td><td>CA, CB, CC</td></tr><tr><td>SD</td><td>CA, CB, CC, CD</td></tr><tr><td>SE</td><td>CD, CA, CB</td></tr><tr><td>SF</td><td>CA, CB, CC</td></tr></table></div><small>(Original table mein har (Student, Course) alag row hai; yahan saaf dikhne ke liye group kiya hai.)</small><br>The following query is made on the database.<br>T1 ← π<sub>CourseName</sub>(σ<sub>StudentName=SA</sub>(CR))<br>T2 ← CR ÷ T1<br>The number of rows in T2 is ______.`,
      answer: 4,
      think: ['T1 = SA ke courses = {CA, CB, CC}. T2 = jinhone ye teeno kiye.'],
      steps: ['SA ✔, SB (CA nahi) ✘, SC ✔, SD ✔ (extra CD chalta hai), SE (CC nahi) ✘, SF ✔.', 'Answer = <b>4</b>'],
      trick: 'Division mein extra courses chalte hain, kam nahi.'
    },
    {
      pyq: 'GATE CSE 2015', type: 'mcq', level: 'Easy',
      q: `SELECT operation in SQL is equivalent to`,
      options: ['The selection operation in relational algebra', 'The selection operation in relational algebra, except that SELECT in SQL retains duplicates', 'The projection operation in relational algebra', 'The projection operation in relational algebra, except that SELECT in SQL retains duplicates'],
      answer: 3,
      think: ['SQL SELECT columns chunta hai → projection. Aur SQL duplicates rakhta hai.'],
      steps: ['Answer = <b>D</b>'],
      trick: 'Naam ka jaal: SQL SELECT = π, SQL WHERE = σ.'
    },
    {
      pyq: 'GATE CSE 2015', type: 'mcq', level: 'Medium',
      q: `Consider two relations R<sub>1</sub>(A, B) with the tuples (1, 5), (3, 7) and R<sub>2</sub>(A, C) = (1, 7), (4, 9).<br>Assume that R(A, B, C) is the full natural outer join of R<sub>1</sub> and R<sub>2</sub>. Consider the following tuples of the form (A, B, C):<br>a = (1, 5, null), b = (1, null, 7), c = (3, null, 9), d = (4, 7, null), e = (1, 5, 7), f = (3, 7, null), g = (4, null, 9).<br>Which one of the following statements is correct?`,
      options: ['R contains a, b, e, f, g but not c, d.', 'R contains all a, b, c, d, e, f, g.', 'R contains e, f, g but not a, b.', 'R contains e but not f, g.'],
      answer: 2,
      think: ['A pe join. A = 1 dono mein → (1, 5, 7). A = 3 sirf R1 mein → (3, 7, null). A = 4 sirf R2 mein → (4, null, 9).'],
      steps: ['R = {e, f, g}.', 'a, b nahi (A = 1 ka match mila, toh null wali row nahi banti).', 'Answer = <b>C</b>'],
      trick: 'Full outer join = matched rows + dono taraf ki bachi rows (NULL padding).'
    },
    {
      pyq: 'GATE CSE 2014', type: 'mcq', level: 'Easy',
      q: `What is the optimized version of the relation algebra expression π<sub>A1</sub>(π<sub>A2</sub>(σ<sub>F1</sub>(σ<sub>F2</sub>(r)))), where A1, A2 are sets of attributes in r with A1 ⊂ A2 and F1, F2 are Boolean expressions based on the attributes in r?`,
      options: ['π<sub>A1</sub>(σ<sub>(F1∧F2)</sub>(r))', 'π<sub>A1</sub>(σ<sub>(F1∨F2)</sub>(r))', 'π<sub>A2</sub>(σ<sub>(F1∧F2)</sub>(r))', 'π<sub>A2</sub>(σ<sub>(F1∨F2)</sub>(r))'],
      answer: 0,
      think: ['Do selection lagatar = dono shart (AND). Do projection lagatar = chhota wala (A1).'],
      steps: ['σ<sub>F1</sub>σ<sub>F2</sub> = σ<sub>F1∧F2</sub>. π<sub>A1</sub>π<sub>A2</sub> = π<sub>A1</sub>.', 'Answer = <b>A</b>'],
      trick: 'Cascading σ → AND. Cascading π → sabse bahar wala.'
    },
    {
      pyq: 'GATE CSE 2014', type: 'mcq', level: 'Medium',
      q: `Consider the relational schema given below, where <b>eId</b> of the relation <b>dependent</b> is a foreign key referring to <b>empId</b> of the relation <b>employee</b>. Assume that every employee has at least one associated dependent in the <b>dependent</b> relation.<br>employee (empId, empName, empAge)<br>dependent (depId, eId, depName, depAge)<br>Consider the following relational algebra query:<br>Π<sub>empId</sub>(employee) − Π<sub>empId</sub>(employee ⋈<sub>(empId = eID) ∧ (empAge ≤ depAge)</sub> dependent)<br>The above query evaluates to the set of empIds of employees whose age is greater than that of`,
      options: ['some dependent.', 'all dependents.', 'some of his/her dependents.', 'all of his/her dependents.'],
      answer: 3,
      think: ['Ghataya ja raha hai: wo employees jinka koi apna dependent unse bada ya barabar. Bache: jinke <b>saare apne</b> dependents chhote.'],
      steps: ['empId = eId → "apne" dependents.', 'Minus → "kisi ek se bhi chhota/barabar nahi" → "sab se bade".', 'Answer = <b>D</b>'],
      trick: 'All − (kam se kam ek fail) = sab pass.'
    },
    {
      pyq: 'GATE CSE 2008', type: 'mcq', level: 'Medium',
      q: `Let R and S be two relations with the following schema R(<u>P</u>, <u>Q</u>, R1, R2, R3), S(<u>P</u>, <u>Q</u>, S1, S2) where {P, Q} is the key for both schemas. Which of the following queries are equivalent?<br>I. Π<sub>P</sub>(R ⋈ S)<br>II. Π<sub>P</sub>(R) ⋈ Π<sub>P</sub>(S)<br>III. Π<sub>P</sub>(Π<sub>P,Q</sub>(R) ∩ Π<sub>P,Q</sub>(S))<br>IV. Π<sub>P</sub>(Π<sub>P,Q</sub>(R) − (Π<sub>P,Q</sub>(R) − Π<sub>P,Q</sub>(S)))`,
      options: ['Only I and II', 'Only I and III', 'Only I, II and III', 'Only I, III and IV'],
      answer: 3,
      think: ['I: (P, Q) dono mein same → P. II: sirf P match, Q alag ho sakta hai → zyada results.'],
      steps: ['I = III: (P, Q) jo dono mein hain.', 'IV: R − (R − S) = R ∩ S → III jaisa.', 'II: R mein (1, a), S mein (1, b) → II deta hai 1, baaki nahi. Alag.', 'Answer = <b>D</b>'],
      trick: 'A − (A − B) = A ∩ B. Chhota counter-example II ko tod deta hai.'
    },
    {
      pyq: 'GATE CSE 2007', type: 'mcq', level: 'Medium',
      q: `Information about a collection of students is given by the relation studInfo(<u>studId</u>, name, sex). The relation enroll(studId, courseId) gives which student has enrolled for (or taken) what course(s). Assume that every course is taken by at least one male and at least one female student. What does the following relational algebra expression represent?<br>π<sub>courseId</sub>((π<sub>studId</sub>(σ<sub>sex="female"</sub>(studInfo)) × π<sub>courseId</sub>(enroll)) − enroll)`,
      options: ['Courses in which all the female students are enrolled.', 'Courses in which a proper subset of female students are enrolled.', 'Courses in which only male students are enrolled.', 'None of the above'],
      answer: 1,
      think: ['(Saari ladkiyan × saare courses) − enroll = (ladki, course) jodiyan jo enrol <b>nahi</b> hain. Course nikalo → wo courses jahan <b>koi ek ladki missing</b> hai.'],
      steps: ['Course mein kam se kam ek ladki hai (given), aur kam se kam ek missing hai → ladkiyon ka proper subset.', 'Answer = <b>B</b>'],
      trick: '"(Sab × sab) − asal" = missing jodiyan. Ye division ka aadha hissa hai.'
    },
    {
      pyq: 'GATE CSE 2004', type: 'mcq', level: 'Medium',
      q: `Consider the relation Student (<u>name</u>, sex, marks), where the primary key is shown underlined, pertaining to students in a class that has at least one boy and one girl. What does the following relational algebra expression produce? (Note: ρ is the rename operator).<br>π<sub>name</sub>{σ<sub>sex=female</sub>(Student)} − π<sub>name</sub>(Student ⋈<sub>(sex=female ∧ x=male ∧ marks≤m)</sub> ρ<sub>n,x,m</sub>(Student))`,
      options: ['names of girl students with the highest marks', 'names of girl students with more marks than some boy student', 'names of girl students with marks not less than some boy student', 'names of girl students with more marks than all the boy students'],
      answer: 3,
      think: ['Ghatao: wo ladkiyan jinke marks kisi ladke se ≤. Bachi: jinke marks har ladke se zyada.'],
      steps: ['Answer = <b>D</b>'],
      trick: 'Same pattern as CSE 2014: all − (kisi ek pe fail) = sab pe pass.'
    },
    {
      pyq: 'GATE CSE 2003', type: 'mcq', level: 'Easy',
      q: `Consider the following SQL query<br><b>Select distinct</b> a<sub>1</sub>, a<sub>2</sub>, …, a<sub>n</sub><br><b>from</b> r<sub>1</sub>, r<sub>2</sub>, …, r<sub>m</sub><br><b>where</b> P<br>For an arbitrary predicate P, this query is equivalent to which of the following relational algebra expressions?`,
      options: ['Π<sub>a1,…,an</sub>σ<sub>P</sub>(r<sub>1</sub> × r<sub>2</sub> × ⋯ × r<sub>m</sub>)', 'Π<sub>a1,…,an</sub>σ<sub>P</sub>(r<sub>1</sub> ⋈ r<sub>2</sub> ⋈ ⋯ ⋈ r<sub>m</sub>)', 'Π<sub>a1,…,an</sub>σ<sub>P</sub>(r<sub>1</sub> ∪ r<sub>2</sub> ∪ ⋯ ∪ r<sub>m</sub>)', 'Π<sub>a1,…,an</sub>σ<sub>P</sub>(r<sub>1</sub> ∩ r<sub>2</sub> ∩ ⋯ ∩ r<sub>m</sub>)'],
      answer: 0,
      think: ['FROM mein comma = cross product. WHERE = σ. SELECT DISTINCT = π.'],
      steps: ['Answer = <b>A</b>'],
      trick: 'SQL ka basic dhancha: π(σ(×)).'
    },
    {
      pyq: 'GATE CSE 2001', type: 'mcq', level: 'Medium',
      q: `Suppose the adjacency relation of vertices in a graph is represented in a table Adj(X, Y). Which of the following queries cannot be expressed by a relational algebra expression of constant length?`,
      options: ['List all vertices adjacent to a given vertex', 'List all vertices which have self loops', 'List all vertices which belong to cycles of less than three vertices', 'List all vertices reachable from a given vertex'],
      answer: 3,
      think: ['Reachable = transitive closure. Path kitna lamba hoga pata nahi, toh joins ki ginti fixed nahi.'],
      steps: ['A: σ. B: σ<sub>X=Y</sub>. C: ek self join. Sab fixed length.', 'D: unbounded joins. Answer = <b>D</b>'],
      trick: 'RA mein recursion / transitive closure nahi.'
    },
    {
      pyq: 'GATE CSE 2001', type: 'mcq', level: 'Easy',
      q: `Let r and s be two relations over the relation schemes R and S respectively, and let A be an attribute in R. The relational algebra expression σ<sub>A=a</sub>(r ⋈ s) is always equal to`,
      options: ['σ<sub>A=a</sub>(r)', 'r', 'σ<sub>A=a</sub>(r) ⋈ s', 'None of the above'],
      answer: 2,
      think: ['A sirf r ka attribute hai. Toh filter join se pehle r pe laga sakte ho (selection push-down).'],
      steps: ['Answer = <b>C</b>'],
      trick: 'σ ko us table ke paas le jao jiske attributes use kar raha hai.'
    },
    {
      pyq: 'GATE CSE 2000', type: 'mcq', level: 'Easy',
      q: `Given the relations employee (name, salary, dept-no), and department (dept-no, dept-name, address), which of the following queries cannot be expressed using the basic relational algebra operations (σ, π, ×, ⋈, ∪, ∩, −)?`,
      options: ['Department address of every employee', 'Employees whose name is the same as their department name', 'The sum of all employees\' salaries', 'All employees of a given department'],
      answer: 2,
      think: ['Sum = aggregate. Basic RA mein nahi.'],
      steps: ['Answer = <b>C</b>'],
      trick: 'SUM, COUNT, AVG = RA se bahar.'
    },
    {
      pyq: 'GATE CSE 1998', type: 'mcq', level: 'Easy',
      q: `Given two union compatible relations R<sub>1</sub>(A, B) and R<sub>2</sub>(C, D), what is the result of the operation R<sub>1</sub> ⋈<sub>A=C ∧ B=D</sub> R<sub>2</sub>?`,
      options: ['R<sub>1</sub> ∪ R<sub>2</sub>', 'R<sub>1</sub> × R<sub>2</sub>', 'R<sub>1</sub> − R<sub>2</sub>', 'R<sub>1</sub> ∩ R<sub>2</sub>'],
      answer: 3,
      think: ['Dono columns barabar → wahi rows jo dono mein same hain.'],
      steps: ['Answer = <b>D</b> (intersection)'],
      trick: 'Saare columns pe equi join = intersection.'
    },
    {
      pyq: 'GATE CSE 1999', type: 'mcq', level: 'Easy',
      q: `Consider the join of a relation R with a relation S. If R has m tuples and S has n tuples then the maximum and minimum sizes of the join respectively are`,
      options: ['m + n and 0', 'mn and 0', 'm + n and |m − n|', 'mn and m + n'],
      answer: 1,
      think: ['Max: har row har row se match (cross product). Min: koi match nahi.'],
      steps: ['Answer = <b>B</b>'],
      trick: 'Join: 0 se mn.'
    },
    {
      pyq: 'GATE CSE 2012', type: 'mcq', level: 'Medium',
      q: `Consider the following relations A, B and C:<div class="tablewrap"><table class="t"><tr><th colspan="3">A</th><th></th><th colspan="3">B</th><th></th><th colspan="3">C</th></tr><tr><th>ID</th><th>Name</th><th>Age</th><th></th><th>ID</th><th>Name</th><th>Age</th><th></th><th>ID</th><th>Phone</th><th>Area</th></tr><tr><td>12</td><td>Arun</td><td>60</td><td></td><td>15</td><td>Shreya</td><td>24</td><td></td><td>10</td><td>2200</td><td>02</td></tr><tr><td>15</td><td>Shreya</td><td>24</td><td></td><td>25</td><td>Hari</td><td>40</td><td></td><td>99</td><td>2100</td><td>01</td></tr><tr><td>99</td><td>Rohit</td><td>11</td><td></td><td>98</td><td>Rohit</td><td>20</td><td></td><td></td><td></td><td></td></tr><tr><td></td><td></td><td></td><td></td><td>99</td><td>Rohit</td><td>11</td><td></td><td></td><td></td><td></td></tr></table></div>How many tuples does the result of the following relational algebra expression contain? Assume that the schema of A ∪ B is the same as that of A.<br>(A ∪ B) ⋈<sub>A.Id&gt;40 ∨ C.Id&lt;15</sub> C`,
      options: ['7', '4', '5', '9'],
      answer: 0,
      think: ['Union mein duplicates hat-te hain. Phir har C row ke liye count karo.'],
      steps: ['A ∪ B: 12, 15, 99, 25, 98 → 5 rows (Shreya 15 aur Rohit 99 dono mein the).', 'C row Id 10: C.Id &lt; 15 sach → saari 5 rows match.', 'C row Id 99: sirf A.Id &gt; 40 wale: 99, 98 → 2.', 'Total = 7. Answer = <b>A</b>'],
      trick: 'OR condition mein har right row ke liye alag gino.'
    },
    {
      pyq: 'GATE CSE 2010', type: 'mcq', level: 'Medium',
      q: `The following functional dependencies hold for relations R(A, B, C) and S(B, D, E).<br>B → A<br>A → C<br>The relation R contains 200 tuples and the relation S contains 100 tuples. What is the maximum number of tuples possible in the natural join R ⋈ S?`,
      options: ['100', '200', '300', '2000'],
      answer: 0,
      think: ['Common column B. B → A → C, toh R mein B key hai (har B ki ek hi row).'],
      steps: ['S ki har row (koi bhi B) R mein max ek row se match.', 'Max = 100. Answer = <b>A</b>'],
      trick: 'Join column ek taraf key ho → max = doosri table ki rows.'
    },
    {
      pyq: 'GATE CSE 2005', type: 'mcq', level: 'Medium',
      q: `Let r be a relation instance with schema R = (A, B, C, D). We define r<sub>1</sub> = π<sub>A,B,C</sub>(r) and r<sub>2</sub> = π<sub>A,D</sub>(r). Let s = r<sub>1</sub> * r<sub>2</sub> where * denotes natural join. Given that the decomposition of r into r<sub>1</sub> and r<sub>2</sub> is lossy, which one of the following is TRUE?`,
      options: ['s ⊂ r', 'r ∪ s = r', 'r ⊂ s', 'r * s = s'],
      answer: 2,
      think: ['Lossy join = wapas jodne pe <b>extra (nakli) rows</b> aati hain, asli rows kabhi nahi khoti.'],
      steps: ['r ⊆ s hamesha. Lossy → strictly r ⊂ s.', 'Answer = <b>C</b>'],
      trick: '"Lossy" ka matlab information khoti hai, rows nahi. Rows toh badh jaati hain.'
    },
    {
      pyq: 'GATE CSE 2004', type: 'mcq', level: 'Easy',
      q: `Consider the following relation schema pertaining to a students database:<br>Students (<u>rollno</u>, name, address)<br>Enroll (<u>rollno, courseno</u>, coursename)<br>where the primary keys are shown underlined. The number of tuples in the Student and Enroll tables are 120 and 8 respectively. What are the maximum and minimum number of tuples that can be present in (Student * Enroll), where '*' denotes natural join?`,
      options: ['8, 8', '120, 8', '960, 8', '960, 120'],
      answer: 0,
      think: ['Join rollno pe. rollno Students ki key hai → har Enroll row max ek Student se. Aur Enroll ka rollno Students ko refer karta hai (FK) → exactly ek.'],
      steps: ['Har Enroll row exactly ek match → 8 rows hamesha.', 'Answer = <b>A</b>'],
      trick: 'FK ⋈ PK = exactly child ki rows.'
    },
    {
      pyq: 'GATE IT 2006', type: 'mcq', level: 'Easy',
      q: `Consider the relations r<sub>1</sub>(P, Q, R) and r<sub>2</sub>(R, S, T) with primary keys P and R respectively. The relation r<sub>1</sub> contains 2000 tuples and r<sub>2</sub> contains 2500 tuples. The maximum size of the join r<sub>1</sub> ⋈ r<sub>2</sub> is :`,
      options: ['2000', '2500', '4500', '5000'],
      answer: 0,
      think: ['Common column R, jo r2 ki key hai. Har r1 row max ek r2 row se.'],
      steps: ['Max = 2000. Answer = <b>A</b>'],
      trick: 'Join column jiski key hai, doosri table ki size = max.'
    },
    {
      pyq: 'GATE CSE 2014', type: 'mcq', level: 'Medium',
      q: `Consider a join (relation algebra) between relations r(R) and s(S) using the nested loop method. There are 3 buffers each of size equal to disk block size, out of which one buffer is reserved for intermediate results. Assuming size(r(R)) &lt; size(s(S)), the join will have fewer number of disk block accesses if`,
      options: ['relation r(R) is in the outer loop.', 'relation s(S) is in the outer loop.', 'join selection factor between r(R) and s(S) is more than 0.5.', 'join selection factor between r(R) and s(S) is less than 0.5.'],
      answer: 0,
      think: ['Block nested loop: cost = b<sub>outer</sub> + b<sub>outer</sub> × b<sub>inner</sub>. Pehla term chhota chahiye → chhoti table outer.'],
      steps: ['Answer = <b>A</b>'],
      trick: 'Outer loop mein chhoti table.'
    },
    {
      pyq: 'GATE IT 2005', type: 'mcq', level: 'Medium',
      q: `A database table T<sub>1</sub> has 2000 records and occupies 80 disk blocks. Another table T<sub>2</sub> has 400 records and occupies 20 disk blocks. These two tables have to be joined as per a specified join condition that needs to be evaluated for every pair of records from these two tables. The memory buffer space available can hold exactly one block of records for T<sub>1</sub> and one block of records for T<sub>2</sub> simultaneously at any point in time. No index is available on either table.<br>If Nested-loop join algorithm is employed to perform the join, with the most appropriate choice of table to be used in outer loop, the number of block accesses required for reading the data are`,
      options: ['800000', '40080', '32020', '100'],
      answer: 2,
      think: ['Record nested loop: outer ke har <b>record</b> ke liye inner ke saare blocks. Dono choices try karo.'],
      steps: ['T1 outer: 80 + 2000 × 20 = 40080.', 'T2 outer: 20 + 400 × 80 = 32020.', 'Minimum = 32020. Answer = <b>C</b>'],
      trick: 'Kam records wali table outer (yahan T2).'
    },
    {
      pyq: 'GATE IT 2005', type: 'mcq', level: 'Medium',
      q: `For the same tables (T<sub>1</sub>: 2000 records, 80 blocks; T<sub>2</sub>: 400 records, 20 blocks; buffer = one block of each), if, instead of Nested-loop join, Block nested-loop join is used, again with the most appropriate choice of table in the outer loop, the reduction in number of block accesses required for reading the data will be`,
      options: ['0', '30400', '38400', '798400'],
      answer: 1,
      think: ['Block nested loop: outer ke har <b>block</b> ke liye inner ke saare blocks.'],
      steps: ['T2 outer: 20 + 20 × 80 = 1620. (T1 outer: 80 + 80 × 20 = 1680.)', 'Best = 1620. Pehle wala best = 32020.', 'Reduction = 32020 − 1620 = <b>30400</b>. Answer = B'],
      trick: 'Block NL = b<sub>r</sub> + b<sub>r</sub> × b<sub>s</sub>.'
    },
    {
      pyq: 'GATE IT 2007', type: 'mcq', level: 'Medium',
      q: `Consider the following relation schemas: b-Schema = (b-name, b-city, assets), a-Schema = (a-num, b-name, bal), d-Schema = (c-name, a-number). Let branch, account and depositor be respectively instances of the above schemas. Assume that account and depositor relations are much bigger than the branch relation.<br>Consider the following query:<br>Π<sub>c-name</sub>(σ<sub>b-city="Agra" ∧ bal&lt;0</sub>(branch ⋈ (account ⋈ depositor)))<br>Which one of the following queries is the most efficient version of the above query?`,
      options: ['Π<sub>c-name</sub>(σ<sub>bal&lt;0</sub>(σ<sub>b-city="Agra"</sub> branch ⋈ account) ⋈ depositor)', 'Π<sub>c-name</sub>(σ<sub>b-city="Agra"</sub> branch ⋈ (σ<sub>bal&lt;0</sub> account ⋈ depositor))', 'Π<sub>c-name</sub>((σ<sub>b-city="Agra"</sub> branch ⋈ σ<sub>b-city="Agra" ∧ bal&lt;0</sub> account) ⋈ depositor)', 'Π<sub>c-name</sub>(σ<sub>b-city="Agra"</sub> branch ⋈ (σ<sub>b-city="Agra" ∧ bal&lt;0</sub> account ⋈ depositor))'],
      answer: 0,
      think: ['Chhoti table (branch) ko pehle filter karo aur pehle join karo. Do badi tables (account, depositor) ko aapas mein pehle join karna mehenga.'],
      steps: ['A: Agra branches (bahut kam) ⋈ account → chhota result → σ bal &lt; 0 → phir depositor. Sabse sasta.', 'B, D: account ⋈ depositor pehle (do badi tables). Mehenga.', 'C, D: account pe b-city condition lagana galat hai (account mein b-city column hi nahi).', 'Answer = <b>A</b>'],
      trick: 'Filter early, chhoti table pehle join karo, badi-badi ka join baad mein.'
    },
    {
      pyq: 'GATE IT 2005', type: 'mcq', level: 'Hard',
      q: `A table 'student' with schema (roll, name, hostel, marks), and another table 'hobby' with schema (roll, hobbyname) contains records as shown below:<div class="tablewrap"><table class="t"><tr><th>Roll</th><th>Hostel</th><th>Marks</th><th>Hobbies</th></tr><tr><td>1798</td><td>7</td><td>95</td><td>chess, music</td></tr><tr><td>2154</td><td>5</td><td>68</td><td>music</td></tr><tr><td>2369</td><td>7</td><td>86</td><td>swimming</td></tr><tr><td>2581</td><td>6</td><td>92</td><td>cricket</td></tr><tr><td>2643</td><td>5</td><td>78</td><td>chess, hockey</td></tr><tr><td>2711</td><td>8</td><td>72</td><td>volleyball</td></tr><tr><td>2872</td><td>5</td><td>92</td><td>football</td></tr><tr><td>2926</td><td>5</td><td>94</td><td>cricket</td></tr><tr><td>2959</td><td>7</td><td>88</td><td>photography</td></tr><tr><td>3125</td><td>5</td><td>82</td><td>music, chess</td></tr></table></div><small>(Names chhod diye; hobby table mein har (roll, hobby) alag row hai.)</small><br>The following SQL query is executed on the above tables:<pre>select hostel
from student natural join hobby
where marks &gt;= 75 and roll between 2000 and 3000;</pre>Relations S and H with the same schema as those of these two tables respectively contain the same information as tuples. A new relation S' is obtained by the following relational algebra operation:<br>S' = Π<sub>hostel</sub>((σ<sub>s.roll=H.roll</sub>(σ<sub>marks&gt;75 and roll&gt;2000 and roll&lt;3000</sub>(S)) × (H))<br>The difference between the number of rows output by the SQL statement and the number of tuples in S' is`,
      options: ['6', '4', '2', '0'],
      answer: 1,
      think: ['SQL duplicates rakhta hai, RA (π) duplicates hata deta hai. Bas yahi fark ginna hai.'],
      steps: ['SQL: roll 2000–3000, marks ≥ 75: 2369 (1 hobby), 2581 (1), 2643 (2), 2872 (1), 2926 (1), 2959 (1) → 7 rows.', 'RA: same students, hostels = {7, 6, 5} → 3 tuples.', 'Difference = 7 − 3 = <b>4</b>. Answer = B'],
      trick: 'SQL = bag (duplicates), RA = set. Har hobby ek alag row banati hai SQL mein.'
    }
  ]
});
