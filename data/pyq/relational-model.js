addPYQ('relational-model', {
  trend: `<p><b>Keys, relational model aur referential integrity ke 15 objective PYQs (1997–2026)</b>. GATE DA ne 2025 aur 2026 dono mein yahan se poocha (candidate key, foreign key, NULL rules).</p>
<div class="tablewrap"><table class="t">
<tr><th>Pattern</th><th>Kitni baar</th><th>Example PYQs</th></tr>
<tr><td><b>Candidate / super key nikalo ya gino</b></td><td>7</td><td><b>DA 2026</b>, CSE 2026, 2014 (×3), 2011, 2005</td></tr>
<tr><td><b>Foreign key: kaunsa operation violate karega / cascade</b></td><td>6</td><td><b>DA 2026</b>, CSE 2021, 2017, 2012, 2005, 1997</td></tr>
<tr><td>NULL, degree, PK rules</td><td>2</td><td><b>DA 2025</b>, CSE 2023</td></tr>
</table></div>
<div class="remember">Candidate key ka 30-second tareeka: jo attribute kisi FD ke right side mein nahi, wo har key mein. Usse shuru karke closure nikalo.</div>`,
  qs: [
    {
      pyq: 'GATE DA 2026', type: 'mcq', level: 'Medium',
      q: `Let R(A, B, C, D, E) be a relational schema with functional dependency set F = {A → BC, CD → E, E → A}.<br>Which of the following statements is correct?`,
      options: ['AD, ED and CD are the only candidate keys of R.', 'AD and ED are the only candidate keys of R.', 'A, E and CD are the only candidate keys of R.', 'A and CD are the only candidate keys of R.'],
      answer: 0,
      think: ['D kisi FD ke right side mein nahi hai → D har key mein hoga. C aur D options turant galat (A akela key nahi).', 'Ab D ke saath ek-ek attribute jod ke closure nikalo.'],
      steps: ['AD<sup>+</sup>: A → BC, phir CD → E. = ABCDE ✔', 'ED<sup>+</sup>: E → A → BC. = ABCDE ✔', 'CD<sup>+</sup>: CD → E → A → B. = ABCDE ✔', 'BD<sup>+</sup> = BD ✘. Toh keys: AD, CD, ED. Answer = <b>A</b>'],
      trick: 'RHS mein na aane wala attribute (D) dhoondho. Options mein jo D ke bina key bata rahe hain, turant kaato.'
    },
    {
      pyq: 'GATE DA 2026', type: 'msq', level: 'Easy',
      q: `Consider two relations r and s defined on the relational schemas R(A, B) and S(E, C), respectively. A is the primary key of R and E is a foreign key of S referencing A in R.<br>Which of the following operations will <b>NEVER</b> violate the foreign key constraint?`,
      options: ['Inserting records into relation r', 'Deleting records from relation s', 'Deleting records from relation r', 'Inserting records into relation s'],
      answer: [0, 1],
      think: ['r = parent (referenced), s = child (referencing). Violation tab hota hai jab child kisi aisi cheez ko point kare jo parent mein nahi.'],
      steps: ['Parent mein insert: naya A aaya, koi problem nahi. ✔ Never.', 'Child se delete: ek pointer kam hua, koi problem nahi. ✔ Never.', 'Parent se delete: koi s row usko point kar rahi ho sakti hai. ✘', 'Child mein insert: E aisa ho sakta hai jo r mein nahi. ✘', 'Answer = <b>A, B</b>'],
      trick: 'Parent: insert safe, delete risky. Child: delete safe, insert risky.'
    },
    {
      pyq: 'GATE DA 2025', type: 'msq', level: 'Medium',
      q: `Consider the following two relations, named Customer and Person, in a database:<pre>Person (
  aadhaar CHAR(12) PRIMARY KEY,
  name VARCHAR(32));

Customer (
  name VARCHAR(32),
  email VARCHAR(32) PRIMARY KEY,
  phone CHAR(10),
  aadhaar CHAR(12),
  FOREIGN KEY (aadhaar) REFERENCES Person(aadhaar));</pre>Which of the following statements is/are correct?`,
      options: ['aadhaar is a candidate key in the Customer relation', 'phone can be NULL in the Customer relation', 'aadhaar is a candidate key in the Person relation', 'aadhaar can be NULL in the Person relation'],
      answer: [1, 2],
      think: ['Har constraint ko shabdon mein padho: Customer mein aadhaar sirf FK hai (UNIQUE nahi likha). Person mein aadhaar PRIMARY KEY hai.'],
      steps: ['A: Customer mein aadhaar UNIQUE nahi, ek aadhaar ke do customers (do emails) ho sakte hain. ✘', 'B: phone pe NOT NULL nahi likha → NULL ho sakta hai. ✔', 'C: Person mein PK → candidate key. ✔', 'D: PK kabhi NULL nahi. ✘', 'Answer = <b>B, C</b>'],
      trick: 'Foreign key ≠ unique. PK = unique + NOT NULL. Jo constraint likha nahi, wo hai nahi.'
    },
    {
      pyq: 'GATE CSE 2026', type: 'nat', level: 'Medium',
      q: `Consider a relational database schema with a relation R(A, B, C, D). If {A, B} and {A, C} are the only two candidate keys of the relation R, then the number of superkeys of relation R is ______. (answer in integer)`,
      answer: 6,
      think: ['Super key = jisme AB ya AC ho. Matlab A zaroor, aur B ya C mein se kam se kam ek.'],
      steps: ['A fixed. {B, C} mein se kam se kam ek: {B}, {C}, {B, C} → 3 tareeke.', 'D ho ya na ho: × 2.', 'Total = 3 × 2 = <b>6</b>', 'Inclusion-exclusion se check: AB wale = 2² = 4, AC wale = 4, ABC wale = 2. 4 + 4 − 2 = 6 ✔'],
      trick: '|AB wale| + |AC wale| − |dono wale|. Har case = 2<sup>(bache attributes)</sup>.'
    },
    {
      pyq: 'GATE CSE 2023', type: 'mcq', level: 'Easy',
      q: `Which one of the options given below refers to the degree (or arity) of a relation in relational database systems?`,
      options: ['Number of attributes of its relation schema.', 'Number of tuples stored in the relation.', 'Number of entries in the relation.', 'Number of distinct domains of its relation schema.'],
      answer: 0,
      think: ['Degree = columns. Cardinality = rows.'],
      steps: ['Answer = <b>A</b>'],
      trick: 'Degree = "D" for "Dimensions across" (columns). Cardinality = count of rows.'
    },
    {
      pyq: 'GATE CSE 2021', type: 'mcq', level: 'Easy',
      q: `Consider the following statements S1 and S2 about the relational data model:<br>S1: A relation scheme can have at most one foreign key.<br>S2: A foreign key in a relation scheme R cannot be used to refer to tuples of R.<br>Which one of the following choices is correct?`,
      options: ['Both S1 and S2 are true', 'S1 is true and S2 is false', 'S1 is false and S2 is true', 'Both S1 and S2 are false'],
      answer: 3,
      think: ['Real example socho: Enrolment table mein student_id aur course_id dono FK. Employee(manager_id) apni hi table ko refer karta hai.'],
      steps: ['S1 galat: kai foreign keys ho sakti hain.', 'S2 galat: self-referencing FK (manager_id → emp_id) bilkul chalta hai.', 'Answer = <b>D</b>'],
      trick: 'Employee-manager example yaad rakho: self-reference.'
    },
    {
      pyq: 'GATE CSE 2017', type: 'nat', level: 'Medium',
      q: `Consider the following tables T1 and T2.<div class="tablewrap"><table class="t"><tr><th colspan="2">T1</th><th></th><th colspan="2">T2</th></tr><tr><th>P</th><th>Q</th><th></th><th>R</th><th>S</th></tr><tr><td>2</td><td>2</td><td></td><td>2</td><td>2</td></tr><tr><td>3</td><td>8</td><td></td><td>8</td><td>3</td></tr><tr><td>7</td><td>3</td><td></td><td>3</td><td>2</td></tr><tr><td>5</td><td>8</td><td></td><td>9</td><td>7</td></tr><tr><td>6</td><td>9</td><td></td><td>5</td><td>7</td></tr><tr><td>8</td><td>5</td><td></td><td>7</td><td>2</td></tr><tr><td>9</td><td>8</td><td></td><td></td><td></td></tr></table></div>In table T1 <b>P</b> is the primary key and <b>Q</b> is the foreign key referencing <b>R</b> in table T2 with on-delete cascade and on-update cascade. In table T2, <b>R</b> is the primary key and <b>S</b> is the foreign key referencing <b>P</b> in table T1 with on-delete set NULL and on-update cascade. In order to delete record ⟨3, 8⟩ from the table T1, the number of additional records that need to be deleted from table T1 is ______.`,
      answer: 0,
      think: ['T1 se P = 3 delete ho raha hai. Kaun P = 3 ko point karta hai? T2 ka S. Aur us rule mein "set NULL" hai, delete nahi.'],
      steps: ['T2 mein S = 3 wali row: (8, 3). On-delete SET NULL → (8, NULL). Koi T2 row delete nahi hui.', 'T2 se kuch delete nahi hua, toh T1 mein cascade shuru hi nahi hota.', 'Additional T1 deletes = <b>0</b>'],
      trick: 'Har FK ka rule alag padho. Chain tabhi chalti hai jab rule CASCADE ho.'
    },
    {
      pyq: 'GATE CSE 2014', type: 'nat', level: 'Easy',
      q: `The maximum number of superkeys for the relation schema R(E, F, G, H) with E as the key is ______.`,
      answer: 8,
      think: ['E zaroor, baaki 3 (F, G, H) ho ya na ho.'],
      steps: ['2³ = <b>8</b>'],
      trick: 'Ek single key, n attributes → 2<sup>n−1</sup> super keys.'
    },
    {
      pyq: 'GATE CSE 2014', type: 'nat', level: 'Easy',
      q: `Given an instance of the STUDENTS relation as shown below<div class="tablewrap"><table class="t"><tr><th>StudentID</th><th>StudentName</th><th>StudentEmail</th><th>StudentAge</th><th>CPI</th></tr><tr><td>2345</td><td>Shankar</td><td>shankar@math</td><td>X</td><td>9.4</td></tr><tr><td>1287</td><td>Swati</td><td>swati@ee</td><td>19</td><td>9.5</td></tr><tr><td>7853</td><td>Shankar</td><td>shankar@cse</td><td>19</td><td>9.4</td></tr><tr><td>9876</td><td>Swati</td><td>swati@mech</td><td>18</td><td>9.3</td></tr><tr><td>8765</td><td>Ganesh</td><td>ganesh@civil</td><td>19</td><td>8.7</td></tr></table></div>For (StudentName, StudentAge) to be a key for this instance, the value X should NOT be equal to ______.`,
      answer: 19,
      think: ['Doosra Shankar ki age 19 hai. Agar X bhi 19, toh (Shankar, 19) do baar.'],
      steps: ['X ≠ <b>19</b>'],
      trick: 'Key = koi do rows same combination nahi.'
    },
    {
      pyq: 'GATE CSE 2014', type: 'mcq', level: 'Easy',
      q: `A <i>prime attribute</i> of a relation scheme R is an attribute that appears`,
      options: ['in all candidate keys of R', 'in some candidate key of R', 'in a foreign key of R', 'only in the primary key of R'],
      answer: 1,
      think: ['Definition: kisi bhi ek candidate key ka hissa.'],
      steps: ['Answer = <b>B</b>'],
      trick: 'Prime = "some" candidate key. Normalization (2NF, 3NF) mein ye definition bahut kaam aati hai.'
    },
    {
      pyq: 'GATE CSE 2011', type: 'mcq', level: 'Easy',
      q: `Consider a relational table with a single record for each registered student with the following attributes:<ol><li>Registration_Num: Unique registration number for each registered student</li><li>UID: Unique identity number, unique at the national level for each citizen</li><li>BankAccount_Num: Unique account number at the bank. A student can have multiple accounts or joint accounts. This attribute stores the primary account number.</li><li>Name: Name of the student</li><li>Hostel_Room: Room number of the hostel</li></ol>Which of the following options is <b>INCORRECT</b>?`,
      options: ['BankAccount_Num is a candidate key', 'Registration_Num can be a primary key', 'UID is a candidate key if all students are from the same country', 'If S is a super key such that S ∩ UID is NULL then S ∪ UID is also a superkey'],
      answer: 0,
      think: ['"Joint accounts" padhte hi samjho: do students ka same account number ho sakta hai. Toh unique nahi.'],
      steps: ['A: joint account → do rows same BankAccount_Num → key nahi. INCORRECT.', 'B, C sahi. D: super key mein kuch bhi jodo, super key hi rehti hai.', 'Answer = <b>A</b>'],
      trick: 'Super key + koi bhi attribute = super key. "Joint/shared" shabd = uniqueness tooti.'
    },
    {
      pyq: 'GATE CSE 2005', type: 'mcq', level: 'Medium',
      q: `Consider a relation scheme R = (A, B, C, D, E, H) on which the following functional dependencies hold: {A → B, BC → D, E → C, D → A}. What are the candidate keys R?`,
      options: ['AE, BE', 'AE, BE, DE', 'AEH, BEH, BCH', 'AEH, BEH, DEH'],
      answer: 3,
      think: ['E aur H kisi FD ke right side mein nahi → har key mein. Toh A, B options (H ke bina) turant out.'],
      steps: ['EH<sup>+</sup> = E, H, C. A, B, D nahi mile.', 'AEH: A → B, E → C, BC → D. Sab ✔', 'BEH: E → C, BC → D, D → A. Sab ✔', 'DEH: D → A → B, E → C. Sab ✔', 'BCH mein E nahi → galat. Answer = <b>D</b>'],
      trick: 'Must-attributes (E, H) pehle. Phir A, B, D ek "cycle" mein hain (A → B, BC → D, D → A), toh teeno mein se koi bhi kaam karega.'
    },
    {
      pyq: 'GATE CSE 2012', type: 'mcq', level: 'Medium',
      q: `Suppose R<sub>1</sub>(<u>A</u>, B) and R<sub>2</sub>(<u>C</u>, D) are two relation schemas. Let r<sub>1</sub> and r<sub>2</sub> be the corresponding relation instances. B is a foreign key that refers to C in R<sub>2</sub>. If data in r<sub>1</sub> and r<sub>2</sub> satisfy referential integrity constraints, which of the following is <b>ALWAYS TRUE</b>?`,
      options: ['Π<sub>B</sub>(r<sub>1</sub>) − Π<sub>C</sub>(r<sub>2</sub>) = ∅', 'Π<sub>C</sub>(r<sub>2</sub>) − Π<sub>B</sub>(r<sub>1</sub>) = ∅', 'Π<sub>B</sub>(r<sub>1</sub>) = Π<sub>C</sub>(r<sub>2</sub>)', 'Π<sub>B</sub>(r<sub>1</sub>) − Π<sub>C</sub>(r<sub>2</sub>) ≠ ∅'],
      answer: 0,
      think: ['FK ka matlab: B ki har value C mein hai. Yaani B ⊆ C.'],
      steps: ['B ⊆ C → B − C = ∅. ✔ (A)', 'C − B = ∅ zaroori nahi (C mein extra values ho sakti hain).', 'Answer = <b>A</b>'],
      trick: 'Foreign key values ⊆ referenced key values. Set difference child − parent = khaali.'
    },
    {
      pyq: 'GATE CSE 2005', type: 'mcq', level: 'Medium',
      q: `The following table has two attributes A and C where A is the primary key and C is the foreign key referencing A with on-delete cascade.<div class="tablewrap"><table class="t"><tr><th>A</th><th>C</th></tr><tr><td>2</td><td>4</td></tr><tr><td>3</td><td>4</td></tr><tr><td>4</td><td>3</td></tr><tr><td>5</td><td>2</td></tr><tr><td>7</td><td>2</td></tr><tr><td>9</td><td>5</td></tr><tr><td>6</td><td>4</td></tr></table></div>The set of all tuples that must be additionally deleted to preserve referential integrity when the tuple (2, 4) is deleted is:`,
      options: ['(3, 4) and (6, 4)', '(5, 2) and (7, 2)', '(5, 2), (7, 2) and (9, 5)', '(3, 4), (4, 3) and (6, 4)'],
      answer: 2,
      think: ['A = 2 gaya. Jo rows C = 2 rakhti hain (2 ko point karti hain), wo cascade se jaayengi. Phir unki A values ke liye repeat.'],
      steps: ['A = 2 delete → C = 2 wali: (5, 2), (7, 2).', 'A = 5 delete → C = 5 wali: (9, 5). A = 7 → C = 7 wali: koi nahi.', 'A = 9 → C = 9 wali: koi nahi. Ruk gaye.', 'Answer = <b>C</b>'],
      trick: 'Deleted row ki <b>A</b> value ko <b>C</b> column mein dhoondho (ulta nahi). (2, 4) ka 4 kisi kaam ka nahi.'
    },
    {
      pyq: 'GATE CSE 1997', type: 'mcq', level: 'Easy',
      q: `Let R(a, b, c) and S(d, e, f) be two relations in which d is the foreign key of S that refers to the primary key of R. Consider the following four operations R and S<br>I. Insert into R<br>II. Insert into S<br>III. Delete from R<br>IV. Delete from S<br>Which of the following can cause violation of the referential integrity constraint above?`,
      options: ['Both I and IV', 'Both II and III', 'All of these', 'None of these'],
      answer: 1,
      think: ['R parent, S child.'],
      steps: ['Insert into S (child) aur delete from R (parent) risky. II aur III.', 'Answer = <b>B</b>'],
      trick: 'DA 2026 mein bilkul yahi sawal ulta poocha gaya ("never violate").'
    }
  ]
});
