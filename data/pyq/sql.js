(function () {
  const tb = (cap, head, rows) => `<div class="tablewrap"><table class="t">${cap ? `<tr><th colspan="${head.length}">${cap}</th></tr>` : ''}<tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
  const code = s => `<pre>${s}</pre>`;

  addPYQ('sql', {
    trend: `<p><b>SQL ke 43 objective PYQs (1999–2026)</b>. DBMS mein sabse zyada sawal yahin se aate hain. GATE DA ne <b>har saal</b> poocha: DS&amp;AI 2024 (×2), DA 2025, DA 2026 (×2). Pattern ekdum saaf hai: <b>table di hai, query chalao, number likho</b>.</p>
<div class="tablewrap"><table class="t">
<tr><th>Pattern</th><th>Kitni baar</th><th>Example PYQs</th></tr>
<tr><td><b>Table + query → rows gino / value batao</b> (NAT)</td><td>18</td><td><b>DA 2026</b>, <b>DA 2025</b>, <b>DS&amp;AI 2024</b>, CSE 2025, 2023, 2022, 2020, 2019, 2017 (×2), 2016, 2015, 2012, 2011 (×2), 2010, IT 2004, IT 2006</td></tr>
<tr><td><b>Query ka English matlab</b> (NOT EXISTS, ALL, COUNT trick)</td><td>11</td><td>CSE 2021, 2014 (×2), 2007, 2005, 2004, 2003, IT 2005, IT 2008, 2006 (×2)</td></tr>
<tr><td><b>Kaunsi query sahi hai</b> (MSQ, kai options)</td><td>4</td><td><b>DA 2026</b>, CSE 2025, 2015, 2014</td></tr>
<tr><td>NULL, duplicates, outer join, constraints</td><td>8</td><td>CSE 2018, 2014, 2001, 2000 (×2), 1999, IT 2004 (×2)</td></tr>
<tr><td>Index / estimate</td><td>2</td><td><b>DS&amp;AI 2024</b>, CSE 2021</td></tr>
</table></div>
<div class="remember">Topper ka tareeka: (1) pehle andar wali subquery ka result alag se likho. (2) Phir bahar ki har row pe ungli rakh ke shart check karo. (3) GROUP BY ho toh groups gino, rows nahi.</div>
<div class="remember">Teen sabse bade jaal: <b>&gt; ALL(khaali) = TRUE</b>, <b>AVG NULL ko ignore karta hai</b>, aur <b>WHERE mein join shart nahi toh cross product</b>.</div>`,
    qs: [
      {
        pyq: 'GATE DA 2026', type: 'msq', level: 'Medium',
        q: `Consider a table Employee(EmpID, TeamID), where the column EmpID (ID of an employee) is the primary key. The column TeamID denotes the team ID of the team of which the employee is a member. TeamID is a NOT NULL column.<br>We want to display the size of the team (denoted as TeamSize) in which each employee is a member by using SQL. As an example, the desired output for the given Employee table is also shown.
${tb('Employee', ['EmpID', 'TeamID'], [[1, 8], [2, 8], [3, 8], [4, 7], [5, 7], [6, 9]])}
${tb('Output', ['EmpID', 'TeamSize'], [[1, 3], [2, 3], [3, 3], [4, 2], [5, 2], [6, 1]])}
Which of the following is/are correct?`,
        options: [
          code('SELECT E.EmpID, B.TeamSize\nFROM Employee AS E, (SELECT TeamID, COUNT(TeamID) AS\nTeamSize FROM Employee GROUP BY TeamID) AS B\nWHERE E.TeamID = B.TeamID'),
          code('SELECT A.EmpID, COUNT(B.TeamID) AS TeamSize\nFROM Employee AS A, Employee AS B\nWHERE A.TeamID = B.TeamID AND A.EmpID = B.EmpID\nGROUP BY A.EmpID'),
          code('SELECT B.EmpID, B.TeamSize\nFROM (SELECT EmpID, COUNT(TeamID) AS TeamSize\nFROM Employee GROUP BY EmpID) AS B'),
          code('SELECT A.EmpID, B.TeamSize\nFROM Employee AS A, (SELECT COUNT(TeamID) AS TeamSize FROM\nEmployee GROUP BY TeamID) AS B\nWHERE A.TeamID = B.TeamID')
        ],
        answer: [0],
        think: ['Team ka size = TeamID pe GROUP BY karke COUNT. Phir har employee ko uski team ke count se jodna hai. Har option mein dekho: group kis pe hua, aur jodne ke liye TeamID bacha hai ya nahi.'],
        steps: [
          '<b>A</b>: andar B = {(8,3), (7,2), (9,1)}. Har E row apni TeamID se match → (1,3), (2,3), (3,3), (4,2), (5,2), (6,1). Sahi ✔',
          '<b>B</b>: A.EmpID = B.EmpID bhi likh diya, toh har employee sirf khud se judta hai → har count 1. Galat ✘',
          '<b>C</b>: GROUP BY EmpID. EmpID primary key hai, har group mein ek row → sab 1. Galat ✘',
          '<b>D</b>: subquery mein sirf TeamSize select kiya, TeamID nahi. Toh bahar B.TeamID exist hi nahi karta → error. Galat ✘',
          'Answer = <b>A</b> only'
        ],
        trick: 'Self-join wale option mein agar primary key pe bhi barabari laga di, toh join "khud se khud" ban jaata hai: count hamesha 1.'
      },
      {
        pyq: 'GATE DA 2026', type: 'nat', level: 'Medium',
        q: `Let Account be a relation as shown.
${tb('Account', ['AccNo', 'Balance'], [['A1', 5000], ['A2', 5000], ['A3', 10000], ['A4', 15000], ['A5', 18000]])}
Consider the given SQL query.
${code('SELECT AccNo FROM Account AS A\nWHERE (SELECT COUNT(*) FROM Account AS B\n       WHERE A.Balance &lt; B.Balance) &gt;= (SELECT COUNT(*)\n       FROM Account AS C WHERE A.Balance &gt; C.Balance)')}
The number of rows returned by the SQL query is ____. (Answer in integer)`,
        answer: 3,
        think: ['Har account A ke liye do ginti: kitne mujhse <b>ameer</b> (B) aur kitne mujhse <b>gareeb</b> (C). Row tab aayegi jab ameer ≥ gareeb.'],
        steps: [
          'Balances: 5000, 5000, 10000, 15000, 18000.',
          'A1 (5000): ameer 3, gareeb 0 → 3 ≥ 0 ✔',
          'A2 (5000): same → ✔',
          'A3 (10000): ameer 2 (15000, 18000), gareeb 2 (dono 5000) → 2 ≥ 2 ✔',
          'A4 (15000): ameer 1, gareeb 3 → ✘',
          'A5 (18000): ameer 0, gareeb 4 → ✘',
          'Answer = <b>3</b>'
        ],
        trick: 'Ye "median ya usse neeche" wale log hain. Strict &lt; aur &gt; hai, toh barabar balance wale kisi ginti mein nahi aate.'
      },
      {
        pyq: 'GATE DA 2025', type: 'nat', level: 'Easy',
        q: `On a relation named Loan of a bank:
${tb('Loan', ['loan_number', 'branch_name', 'amount'], [['L11', 'Banjara Hills', 90000], ['L14', 'Kondapur', 50000], ['L15', 'SR Nagar', 40000], ['L22', 'SR Nagar', 25000], ['L23', 'Balanagar', 80000], ['L25', 'Kondapur', 70000], ['L19', 'SR Nagar', 65000]])}
the following SQL query is executed.
${code("SELECT L1.loan_number\nFROM Loan L1\nWHERE L1.amount &gt; (SELECT MAX (L2.amount)\n                   FROM Loan L2\n                   WHERE L2.branch_name = 'SR Nagar');")}
The number of rows returned by the query is ____ (Answer in integer).`,
        answer: 3,
        think: ['Andar wali query ek number deti hai: SR Nagar ka sabse bada loan. Phir bas gino kitne loans usse bade hain.'],
        steps: ['SR Nagar amounts: 40000, 25000, 65000 → MAX = 65000.', 'Amount &gt; 65000: L11 (90000), L23 (80000), L25 (70000).', 'Answer = <b>3</b>'],
        trick: '"&gt; MAX(...)" = "&gt; ALL(...)". Pehle number nikaalo, phir ek line mein filter.'
      },
      {
        pyq: 'GATE DS&AI 2024', type: 'nat', level: 'Easy',
        q: `Consider the following two tables named Raider and Team in a relational database maintained by a Kabaddi league. The attribute ID in table Team references the primary key of the Raider table, ID.
${tb('Raider', ['ID', 'Name', 'Raids', 'RaidPoints'], [[1, 'Arjun', 200, 250], [2, 'Ankush', 190, 219], [3, 'Sunil', 150, 200], [4, 'Reza', 150, 190], [5, 'Pratham', 175, 220], [6, 'Gopal', 193, 215]])}
${tb('Team', ['City', 'ID', 'BidPoints'], [['Jaipur', 2, 200], ['Patna', 3, 195], ['Hyderabad', 5, 175], ['Jaipur', 1, 250], ['Patna', 4, 200], ['Jaipur', 6, 200]])}
The SQL query described below is executed on this database:
${code('SELECT *\nFROM Raider, Team\nWHERE Raider.ID = Team.ID AND City = "Jaipur" AND\n      RaidPoints &gt; 200;')}
The number of rows returned by this query is ____.`,
        answer: 3,
        think: ['Team se Jaipur wali rows uthao, unki ID se Raider dhoondho, phir RaidPoints check karo.'],
        steps: ['Jaipur: ID 2, 1, 6.', 'ID 2 Ankush 219 &gt; 200 ✔; ID 1 Arjun 250 ✔; ID 6 Gopal 215 ✔.', 'Answer = <b>3</b>'],
        trick: 'Sabse chhoti filter (City) pehle lagao, sirf 3 rows bachti hain. Poora join banane ki zarurat nahi.'
      },
      {
        pyq: 'GATE DS&AI 2024', type: 'msq', level: 'Medium',
        q: `An OTT company is maintaining a large disk-based relational database of different movies with the following schema:<br>Movie (ID, CustomerRating)<br>Genre (ID, Name)<br>Movie_Genre (MovieID, GenreID)<br>Consider the following SQL query on the relation database above:
${code('SELECT *\nFROM Movie, Genre, Movie_Genre\nWHERE\n  Movie.CustomerRating &gt; 3.4 AND\n  Genre.Name = "Comedy" AND\n  Movie_Genre.MovieID = Movie.ID AND\n  Movie_Genre.GenreID = Genre.ID;')}
This SQL query can be sped up using which of the following indexing options?`,
        options: ['B<sup>+</sup> tree on all the attributes.', 'Hash index on Genre.Name and B<sup>+</sup> tree on the remaining attributes.', 'Hash index on Movie.CustomerRating and B<sup>+</sup> tree on the remaining attributes.', 'Hash index on all the attributes.'],
        answer: [0, 1],
        think: ['Har shart ka type dekho: barabari (=) ya range (&gt;)? Hash sirf = mein kaam aata hai. B<sup>+</sup> tree dono mein.'],
        steps: [
          'CustomerRating &gt; 3.4 → <b>range</b>. Isko B<sup>+</sup> tree chahiye. Hash bekaar.',
          'Name = "Comedy" aur join ki shartein → <b>barabari</b>. Hash ya B<sup>+</sup> dono chalenge.',
          'A: sab B<sup>+</sup> → sab shartein theek ✔',
          'B: Name pe hash (= ke liye theek), baaki B<sup>+</sup> (rating ki range bhi) ✔',
          'C: rating pe hash → range query mein kaam nahi aata ✘',
          'D: sab hash → rating range phir bekaar ✘',
          'Answer = <b>A, B</b>'
        ],
        trick: 'Range wale column pe hash dikhe toh option kaat do.'
      },
      {
        pyq: 'GATE CSE 2025 Set 1', type: 'nat', level: 'Easy',
        q: `Consider the following database tables of a sports league.<br>player (pid, pname, age), team (tid, tname, city, cid), coach (cid, cname), members (pid, tid)<br>An instance of the table and an SQL query are given.
${tb('player', ['pid', 'pname', 'age'], [[1, 'Jasprit', 31], [2, 'Atharva', 24], [3, 'Ishan', 26], [4, 'Axar', 30]])}
${tb('coach', ['cid', 'cname'], [[101, 'Ricky'], [102, 'Mark'], [103, 'Trevor']])}
${tb('team', ['tid', 'tname', 'city', 'cid'], [[10, 'MI', 'Mumbai', 102], [20, 'DC', 'Delhi', 101], [30, 'PK', 'Mohali', 103]])}
${tb('members', ['pid', 'tid'], [[1, 10], [2, 30], [3, 10], [4, 20]])}
${code("SELECT MIN (P.age)\nFROM player P\nWHERE P.pid IN (\n  SELECT M.pid\n  FROM team T, coach C, members M\n  WHERE C.cname = 'Mark'\n    AND T.cid = C.cid\n    AND M.tid = T.tid\n)")}
The value returned by the given SQL query is ____. (Answer in integer)`,
        answer: 26,
        think: ['Chain pakdo: coach ka naam → cid → team → members → players → unki min age.'],
        steps: ['Mark → cid 102.', 'cid 102 → team tid 10 (MI).', 'tid 10 ke members: pid 1, 3.', 'Ages: Jasprit 31, Ishan 26 → MIN = <b>26</b>'],
        trick: 'Join chain ko teer se likho: Mark → 102 → 10 → {1, 3} → min(31, 26).'
      },
      {
        pyq: 'GATE CSE 2025 Set 2', type: 'msq', level: 'Easy',
        q: `Consider the following relational schema:<br>Students (<u>rollno: integer</u>, name: string, age: integer, cgpa: real)<br>Courses (<u>courseno: integer</u>, cname: string, credits: integer)<br>Enrolled (<u>rollno: integer, courseno: integer</u>, grade: string)<br>Which of the following options is/are correct SQL query/queries to retrieve the names of the students enrolled in course number (i.e., courseno) 1470?`,
        options: [
          code('SELECT S.name\nFROM Students S\nWHERE EXISTS (SELECT * FROM Enrolled E\n      WHERE E.courseno = 1470\n      AND E.rollno = S.rollno);'),
          code('SELECT S.name\nFROM Students S\nWHERE SIZEOF (SELECT * FROM Enrolled E\n      WHERE E.courseno = 1470\n      AND E.rollno = S.rollno) &gt; 0;'),
          code('SELECT S.name\nFROM Students S\nWHERE 0 &lt; (SELECT COUNT(*)\n      FROM Enrolled E\n      WHERE E.courseno = 1470\n      AND E.rollno = S.rollno);'),
          code('SELECT S.name\nFROM Students S NATURAL JOIN Enrolled E\nWHERE E.courseno = 1470;')
        ],
        answer: [0, 2, 3],
        think: ['Teen cheezein dekho: (1) logic sahi hai? (2) SQL mein aisa function hai bhi? (3) Natural join kis column pe hoga?'],
        steps: [
          'A: EXISTS = "kam se kam ek enrolment 1470 mein" ✔',
          'B: SQL mein <b>SIZEOF</b> naam ka koi function nahi → invalid ✘',
          'C: COUNT(*) &gt; 0 = EXISTS jaisa hi ✔',
          'D: Students aur Enrolled mein common column sirf rollno hai, toh natural join rollno pe hi hoga ✔',
          'Answer = <b>A, C, D</b>'
        ],
        trick: 'NATURAL JOIN wale option mein hamesha common column names gin lo. Ek hi common (rollno) → sahi join.'
      },
      {
        pyq: 'GATE CSE 2023', type: 'nat', level: 'Easy',
        q: `Consider the following table named Student in a relational database. The primary key of this table is rollNum.
${tb('Student', ['rollNum', 'name', 'gender', 'marks'], [[1, 'Naman', 'M', 62], [2, 'Aliya', 'F', 70], [3, 'Aliya', 'F', 80], [4, 'James', 'M', 82], [5, 'Swati', 'F', 65]])}
The SQL query below is executed on this database.
${code("SELECT *\nFROM Student\nWHERE gender = 'F' AND\n      marks &gt; 65;")}
The number of rows returned by the query is ____.`,
        answer: 2,
        think: ['Seedha filter. Bas strict &gt; ka dhyan.'],
        steps: ['F: Aliya 70, Aliya 80, Swati 65.', '&gt; 65: 70 ✔, 80 ✔, 65 ✘ (barabar hai, bada nahi).', 'Answer = <b>2</b>'],
        trick: 'Same naam do baar hai par SELECT * hai aur rollNum alag, toh dono rows alag ginti mein.'
      },
      {
        pyq: 'GATE CSE 2022', type: 'nat', level: 'Medium',
        q: `Consider the relational database with the following four schemas and their respective instances.<br>Student(sNo, sName, dNo), Dept(dNo, dName), Course(cNo, cName, dNo), Register(sNo, cNo)
${tb('Student', ['sNo', 'sName', 'dNo'], [['S01', 'James', 'D01'], ['S02', 'Rocky', 'D01'], ['S03', 'Jackson', 'D02'], ['S04', 'Jane', 'D01'], ['S05', 'Milli', 'D02']])}
${tb('Dept', ['dNo', 'dName'], [['D01', 'CSE'], ['D02', 'EEE']])}
${tb('Course', ['cNo', 'cName', 'dNo'], [['C11', 'DS', 'D01'], ['C12', 'OS', 'D01'], ['C21', 'DE', 'D02'], ['C22', 'PT', 'D02'], ['C23', 'CV', 'D03']])}
${tb('Register', ['sNo', 'cNo'], [['S01', 'C11'], ['S01', 'C12'], ['S02', 'C11'], ['S03', 'C21'], ['S03', 'C22'], ['S03', 'C23'], ['S04', 'C11'], ['S04', 'C12'], ['S05', 'C11'], ['S05', 'C21']])}
${code('SELECT * FROM Student AS S WHERE NOT EXIST\n  (SELECT cNo FROM Course WHERE dNo = "D01"\n   EXCEPT\n   SELECT cNo FROM Register WHERE sNo = S.sNo)')}
The number of rows returned by the above SQL query is ____.`,
        answer: 2,
        think: ['NOT EXISTS (A EXCEPT B) = "A ka har element B mein hai" = division. Matlab: jisne D01 ke <b>saare</b> courses register kiye.'],
        steps: ['D01 courses = {C11, C12}.', 'S01: {C11, C12} ✔', 'S02: {C11} → C12 bacha ✘', 'S03: D01 ka koi nahi ✘', 'S04: {C11, C12} ✔', 'S05: {C11, C21} → C12 bacha ✘', 'Answer = <b>2</b>'],
        trick: 'Student ka apna dNo kuch bhi ho, sirf Register dekhna hai. Har student ke liye "D01 set minus mera set" khaali hai ya nahi.'
      },
      {
        pyq: 'GATE CSE 2021 Set 2', type: 'mcq', level: 'Easy',
        q: `The relation scheme given below is used to store information about the employees of a company, where empId is the key and deptId indicates the department to which the employee is assigned. Each employee is assigned to exactly one department.<br>emp(<u>empId</u>, name, gender, salary, deptId)<br>Consider the following SQL query:
${code('select deptId, count(*)\nfrom emp\nwhere gender = "female" and salary &gt; (select avg(salary) from emp)\ngroup by deptId;')}
The above query gives, for each department in the company, the number of female employees whose salary is greater than the average salary of`,
        options: ['employees in the department', 'employees in the company', 'female employees in the department', 'female employees in the company'],
        answer: 1,
        think: ['Subquery ko alag se padho. Usme koi WHERE nahi, koi correlation nahi. Toh woh kya average deta hai?'],
        steps: ['(select avg(salary) from emp) = poori company ke <b>saare</b> employees ka average. Bahar ka gender filter isme nahi ghusta.', 'Bahar: female + salary &gt; company average, phir dept-wise count.', 'Answer = <b>B</b>'],
        trick: 'Subquery mein bahar ki table ka alias (jaise e.deptId) nahi dikha → woh poori table pe chalti hai.'
      },
      {
        pyq: 'GATE CSE 2021 Set 1', type: 'nat', level: 'Medium',
        q: `A relation r(A, B) in a relational database has 1200 tuples. The attribute A has integer values ranging from 6 to 20, and the attribute B has integer values ranging from 1 to 20. Assume that the attributes A and B are independently distributed.<br>The estimated number of tuples in the output of σ<sub>(A&gt;10) ∨ (B=18)</sub>(r) is ____.`,
        answer: [819, 820],
        think: ['Ye probability ka sawal hai. Har shart ki probability nikaalo (values uniform maan ke), phir OR ka formula.'],
        steps: [
          'A ke values 6..20 = 15. A &gt; 10 → 11..20 = 10. P(A&gt;10) = 10/15 = 2/3.',
          'B ke values 1..20 = 20. P(B = 18) = 1/20.',
          'Independent: P(OR) = 2/3 + 1/20 − (2/3)(1/20) = 0.6667 + 0.05 − 0.0333 = 0.6833.',
          '1200 × 0.6833 = <b>820</b>'
        ],
        trick: 'OR = 1 − (dono fail). P(A≤10) = 1/3, P(B≠18) = 19/20. 1 − 19/60 = 41/60. 1200 × 41/60 = 820. Ekdum clean.'
      },
      {
        pyq: 'GATE CSE 2020', type: 'mcq', level: 'Easy',
        q: `Consider a relational database containing the following schemas.
${tb('Catalogue', ['<u>sno</u>', '<u>pno</u>', 'cost'], [['S1', 'P1', 150], ['S1', 'P2', 50], ['S1', 'P3', 100], ['S2', 'P4', 200], ['S2', 'P5', 250], ['S3', 'P1', 250], ['S3', 'P2', 150], ['S3', 'P5', 300], ['S3', 'P4', 250]])}
${tb('Suppliers', ['<u>sno</u>', 'sname', 'location'], [['S1', 'M/s Royal furniture', 'Delhi'], ['S2', 'M/s Balaji furniture', 'Bangalore'], ['S3', 'M/s Premium furniture', 'Chennai']])}
${tb('Parts', ['<u>pno</u>', 'pname', 'part_spec'], [['P1', 'Table', 'Wood'], ['P2', 'Chair', 'Wood'], ['P3', 'Table', 'Steel'], ['P4', 'Almirah', 'Steel'], ['P5', 'Almirah', 'Wood']])}
The primary key of each table is indicated by underlining the constituent fields.
${code("SELECT s.sno, s.sname\nFROM Suppliers s, Catalogue c\nWHERE s.sno = c.sno AND\n  cost &gt; (SELECT AVG (cost)\n          FROM Catalogue\n          WHERE pno = 'P4'\n          GROUP BY pno);")}
The number of rows returned by the above SQL query is`,
        options: ['4', '5', '0', '2'],
        answer: 0,
        think: ['Pehle P4 ka average nikaalo. Phir Catalogue ki har row (join ke baad bhi har row alag rahegi, DISTINCT nahi hai).'],
        steps: ['P4: 200, 250 → AVG = 225.', 'cost &gt; 225: S2-P5 250, S3-P1 250, S3-P5 300, S3-P4 250 → 4 rows.', 'DISTINCT nahi likha, toh S3 teen baar aayega. Rows = <b>4</b> → A'],
        trick: 'SQL bag hai: "kitne suppliers" nahi, "kitni rows" poocha hai. DISTINCT na ho toh repeat bhi gino.'
      },
      {
        pyq: 'GATE CSE 2019', type: 'nat', level: 'Medium',
        q: `A relational database contains two tables Student and Performance as shown below:
${tb('Student', ['Roll_no', 'Student_name'], [[1, 'Amit'], [2, 'Priya'], [3, 'Vinit'], [4, 'Rohan'], [5, 'Smita']])}
${tb('Performance', ['Roll_no', 'Subject_code', 'Marks'], [[1, 'A', 86], [1, 'B', 95], [1, 'C', 90], [2, 'A', 89], [2, 'C', 92], [3, 'C', 80]])}
The primary key of the Student table is Roll_no. For the performance table, the columns Roll_no. and Subject_code together form the primary key. Consider the SQL query given below:
${code('SELECT S.Student_name, sum(P.Marks)\nFROM Student S, Performance P\nWHERE P.Marks &gt; 84\nGROUP BY S.Student_name;')}
The number of rows returned by the above SQL query is ____`,
        answer: 5,
        think: ['WHERE mein S aur P ko jodne ki shart (S.Roll_no = P.Roll_no) hai hi nahi! Toh ye cross product hai.'],
        steps: ['P mein Marks &gt; 84: 86, 95, 90, 89, 92 → 5 rows.', 'Cross product: har student × 5 rows. Har student ka naam bachta hai.', 'GROUP BY naam: 5 alag naam → <b>5</b> rows (har ek ka sum 452).'],
        trick: 'Pehle WHERE mein join ki shart dhoondho. Nahi mili → cross product → saare naam aayenge (bas filter ke baad P khaali na ho).'
      },
      {
        pyq: 'GATE CSE 2018', type: 'mcq', level: 'Easy',
        q: `Consider the following two tables and four queries in SQL.<br>Book (isbn, bname), Stock(isbn, copies)<br>Query 1: SELECT B.isbn, S.copies FROM Book B INNER JOIN Stock S ON B.isbn=S.isbn;<br>Query 2: SELECT B.isbn, S.copies FROM Book B LEFT OUTER JOIN Stock S ON B.isbn=S.isbn;<br>Query 3: SELECT B.isbn, S.copies FROM Book B RIGHT OUTER JOIN Stock S ON B.isbn=S.isbn<br>Query 4: SELECT B.isbn, S.copies FROM Book B FULL OUTER JOIN Stock S ON B.isbn=S.isbn<br>Which one of the queries above is certain to have an output that is a superset of the outputs of the other three queries?`,
        options: ['Query 1', 'Query 2', 'Query 3', 'Query 4'],
        answer: 3,
        think: ['Full outer = inner + left ke bache + right ke bache. Isme sab aa gaya.'],
        steps: ['Left outer ⊇ inner. Right outer ⊇ inner.', 'Full outer ⊇ left outer aur ⊇ right outer.', 'Answer = <b>D</b>'],
        trick: 'Full = sabka baap.'
      },
      {
        pyq: 'GATE CSE 2017 Set 2', type: 'nat', level: 'Medium',
        q: `Consider the following database table named top_scorer.
${tb('top_scorer', ['player', 'country', 'goals'], [['Klose', 'Germany', 16], ['Ronaldo', 'Brazil', 15], ['G Muller', 'Germany', 14], ['Fontaine', 'France', 13], ['Pele', 'Brazil', 12], ['Klinsmann', 'Germany', 11], ['Kocsis', 'Hungary', 11], ['Batistuta', 'Argentina', 10], ['Cubillas', 'Peru', 10], ['Lato', 'Poland', 10], ['Lineker', 'England', 10], ['T Muller', 'Germany', 10], ['Rahn', 'Germany', 10]])}
Consider the following SQL query:
${code("SELECT ta.player FROM top_scorer AS ta\nWHERE ta.goals &gt; ALL (SELECT tb.goals\n    FROM top_scorer AS tb\n    WHERE tb.country = 'Spain')\nAND ta.goals &gt; ANY (SELECT tc.goals\n    FROM top_scorer AS tc\n    WHERE tc.country = 'Germany')")}
The number of tuples returned by the above SQL query is ____`,
        answer: 7,
        think: ['Table mein Spain hai hi nahi! &gt; ALL (khaali) = TRUE. Toh sirf doosri shart bachi.'],
        steps: ['Spain wali subquery khaali → pehli shart sab ke liye TRUE.', 'Germany goals: 16, 14, 11, 10, 10. &gt; ANY = &gt; min = &gt; 10.', 'Goals &gt; 10: Klose, Ronaldo, G Muller, Fontaine, Pele, Klinsmann, Kocsis.', 'Answer = <b>7</b>'],
        trick: '&gt; ALL(∅) = TRUE, &gt; ANY(∅) = FALSE. Ye ratt lo, har saal kahin na kahin aata hai.'
      },
      {
        pyq: 'GATE CSE 2017 Set 1', type: 'nat', level: 'Easy',
        q: `Consider a database that has the relation schema EMP (EmpId, EmpName, and DeptName). An instance of the schema EMP and a SQL query on it are given below:
${tb('EMP', ['EmpId', 'EmpName', 'DeptName'], [[1, 'XYA', 'AA'], [2, 'XYB', 'AA'], [3, 'XYC', 'AA'], [4, 'XYD', 'AA'], [5, 'XYE', 'AB'], [6, 'XYF', 'AB'], [7, 'XYG', 'AB'], [8, 'XYH', 'AC'], [9, 'XYI', 'AC'], [10, 'XYJ', 'AC'], [11, 'XYK', 'AD'], [12, 'XYL', 'AD'], [13, 'XYM', 'AE']])}
${code('SELECT AVG(EC.Num)\nFROM EC\nWHERE (DeptName, Num) IN\n  (SELECT DeptName, COUNT(EmpId) AS\n          EC(DeptName, Num)\n   FROM EMP\n   GROUP BY DeptName)')}
The output of executing the SQL query is ____.`,
        answer: 2.6,
        think: ['Syntax ajeeb hai par matlab saaf: EC = har department ki employee count. Phir un counts ka average.'],
        steps: ['AA 4, AB 3, AC 3, AD 2, AE 1.', 'Average = (4+3+3+2+1)/5 = 13/5 = <b>2.6</b>'],
        trick: 'Shortcut: kul employees ÷ kul departments = 13 ÷ 5.'
      },
      {
        pyq: 'GATE CSE 2016 Set 2', type: 'nat', level: 'Medium',
        q: `Consider the following database table named water_schemes:
${tb('water_schemes', ['scheme_no', 'district_name', 'capacity'], [[1, 'Ajmer', 20], [1, 'Bikaner', 10], [2, 'Bikaner', 10], [3, 'Bikaner', 20], [1, 'Churu', 10], [2, 'Churu', 20], [1, 'Dungargarh', 10]])}
The number of tuples returned by the following SQL query is ____.
${code('with total (name, capacity) as\n  select district_name, sum (capacity)\n  from water_schemes\n  group by district_name\nwith total_avg (capacity) as\n  select avg (capacity)\n  from total\nselect name\n  from total, total_avg\n  where total.capacity ≥ total_avg.capacity')}`,
        answer: 2,
        think: ['WITH = temporary table. Pehle total banao (district ka sum), phir uska average, phir compare.'],
        steps: ['total: Ajmer 20, Bikaner 40, Churu 30, Dungargarh 10.', 'total_avg = (20+40+30+10)/4 = 25.', '≥ 25: Bikaner, Churu → <b>2</b>'],
        trick: 'Average districts ke totals ka hai, schemes ka nahi. (Schemes ka avg 100/7 ≈ 14.3 hota, galat.)'
      },
      {
        pyq: 'GATE CSE 2015 Set 3', type: 'mcq', level: 'Easy',
        q: `Consider the following relation<br>Cinema(theater, address, capacity)<br>Which of the following options will be needed at the end of the SQL query<br>SELECT P1.address<br>FROM Cinema P1<br>such that it always finds the addresses of theaters with maximum capacity?`,
        options: ['WHERE P1.capacity &gt;= All (select P2.capacity from Cinema P2)', 'WHERE P1.capacity &gt;= Any (select P2.capacity from Cinema P2)', 'WHERE P1.capacity &gt; All (select max(P2.capacity) from Cinema P2)', 'WHERE P1.capacity &gt; Any (select max(P2.capacity) from Cinema P2)'],
        answer: 0,
        think: ['Maximum = jo <b>sabse</b> bada ya barabar ho. "Sab" = ALL, aur khud se bhi compare hoga toh ≥ chahiye.'],
        steps: ['A: ≥ har capacity → wahi max hai ✔', 'B: ≥ kisi ek → har theater (khud se barabar) ✘', 'C, D: &gt; max → koi bhi nahi (max khud se bada nahi) ✘', 'Answer = <b>A</b>'],
        trick: 'Subquery mein khud bhi shaamil hai, toh strict &gt; kabhi max nahi dega.'
      },
      {
        pyq: 'GATE CSE 2015 Set 1', type: 'nat', level: 'Easy',
        q: `Consider the following relation:
${tb('Student', ['Roll_No', 'Student_Name'], [[1, 'Raj'], [2, 'Rohit'], [3, 'Raj']])}
${tb('Performance', ['Roll_No', 'Course', 'Marks'], [[1, 'Math', 80], [1, 'English', 70], [2, 'Math', 75], [3, 'English', 80], [2, 'Physics', 65], [3, 'Math', 80]])}
Consider the following SQL query.
${code('SELECT S.Student_Name, Sum(P.Marks)\nFROM Student S, Performance P\nWHERE S.Roll_No = P.Roll_No\nGROUP BY S.Student_Name')}
The number of rows that will be returned by the SQL query is ____.`,
        answer: 2,
        think: ['GROUP BY <b>naam</b> pe hai, roll no pe nahi. Do "Raj" ek hi group.'],
        steps: ['Naam: Raj (roll 1, 3), Rohit (roll 2).', 'Groups: Raj, Rohit → <b>2</b> rows (Raj ka sum 310, Rohit 140).'],
        trick: 'Output rows = GROUP BY column ki alag values.'
      },
      {
        pyq: 'GATE CSE 2014 Set 3', type: 'mcq', level: 'Easy',
        q: `Consider the following relational schema:<br>employee (empId, empName, empDept)<br>customer (custId, custName, salesRepId, rating)<br>salesRepId is a foreign key referring to empId of the employee relation. Assume that each employee makes a sale to at least one customer. What does the following query return?
${code("SELECT empName FROM employee E\nWHERE NOT EXISTS (SELECT custId\n  FROM customer C\n  WHERE C.salesRepId = E.empId\n  AND C.rating &lt;&gt; 'GOOD');")}`,
        options: ['Names of all the employees with at least one of their customers having a ‘GOOD’ rating.', 'Names of all the employees with at most one of their customers having a ‘GOOD’ rating.', 'Names of all the employees with none of their customers having a ‘GOOD’ rating.', 'Names of all the employees with all their customers having a ‘GOOD’ rating.'],
        answer: 3,
        think: ['Andar: "mera aisa customer jo GOOD nahi". NOT EXISTS: aisa koi nahi.'],
        steps: ['"Koi bhi customer non-GOOD nahi" = "saare customers GOOD".', 'Answer = <b>D</b>'],
        trick: 'NOT EXISTS (… &lt;&gt; X) = "sab X". Double negative = for all.'
      },
      {
        pyq: 'GATE CSE 2014 Set 2', type: 'mcq', level: 'Medium',
        q: `SQL allows duplicate tuples in relations, and correspondingly defines the multiplicity of tuples in the result of joins. Which one of the following queries always gives the same answer as the nested query shown below:<br><code>select * from R where a in (select S.a from S)</code>`,
        options: ['select R.* from R, S where R.a=S.a', 'select distinct R.* from R,S where R.a=S.a', 'select R.* from R,(select distinct a from S) as S1 where R.a=S1.a', 'select R.* from R,S where R.a=S.a and is unique R'],
        answer: 2,
        think: ['IN query mein R ki har row utni hi baar aati hai jitni R mein hai (S mein kitne bhi match hon). Join mein S ke matches se guna hota hai.'],
        steps: ['A: S mein a=5 do baar → R ki row do baar. Galat.', 'B: DISTINCT se R ke apne duplicates bhi hat jaate. Galat.', 'C: S se pehle distinct a → har R row ka max ek partner → multiplicity same ✔', 'D: valid SQL nahi.', 'Answer = <b>C</b>'],
        trick: 'Semi-join (IN) = join with distinct right side.'
      },
      {
        pyq: 'GATE CSE 2014 Set 1', type: 'mcq', level: 'Medium',
        q: `Given the following schema:<br>employees(emp-id, first-name, last-name, hire-date, dept-id, salary)<br>departments(dept-id, dept-name, manager-id, location-id)<br>You want to display the last names and hire dates of all latest hires in their respective departments in the location ID 1700. You issue the following query:
${code('SQL&gt; SELECT last-name, hire-date\n  FROM employees\n  WHERE (dept-id, hire-date) IN\n  (SELECT dept-id, MAX(hire-date)\n   FROM employees JOIN departments USING(dept-id)\n   WHERE location-id = 1700\n   GROUP BY dept-id);')}
What is the outcome?`,
        options: ['It executes but does not give the correct result', 'It executes and gives the correct result.', 'It generates an error because of pairwise comparison.', 'It generates an error because of the GROUP BY clause cannot be used with table joins in a sub-query.'],
        answer: 1,
        think: ['Andar: location 1700 ke har dept ki latest hire date. Bahar: jinka (dept, date) us list mein ho.'],
        steps: ['Tuple comparison (a, b) IN (…) SQL mein allowed hai.', 'Join ke saath GROUP BY bhi allowed hai.', 'Pair match karne se doosre dept ka same-date wala galti se nahi aata.', 'Answer = <b>B</b>'],
        trick: 'Agar sirf hire-date IN hota toh doosre dept ke log bhi aa jaate. Pair (dept, date) isliye sahi hai.'
      },
      {
        pyq: 'GATE CSE 2014 Set 1', type: 'mcq', level: 'Medium',
        q: `Given the following statements:<br>S1: A foreign key declaration can always be replaced by an equivalent check assertion in SQL.<br>S2: Given the table R(a, b, c) where a and b together form the primary key, the following is a valid table definition.
${code('CREATE TABLE S (\n  a INTEGER,\n  d INTEGER,\n  e INTEGER,\n  PRIMARY KEY (d),\n  FOREIGN KEY (a) references R)')}
Which one of the following statements is CORRECT?`,
        options: ['S1 is TRUE and S2 is FALSE', 'Both S1 and S2 are TRUE', 'S1 is FALSE and S2 is TRUE', 'Both S1 and S2 are FALSE'],
        answer: 3,
        think: ['FK ka kaam sirf check nahi, ON DELETE CASCADE jaise actions bhi. Aur FK ko poori primary key refer karni chahiye.'],
        steps: ['S1: CHECK sirf insert/update pe shart dekhta hai. FK ke cascade actions CHECK se nahi bante (aur CHECK mein subquery zyada tar DBs allow nahi karte) → FALSE.', 'S2: R ki primary key (a, b) hai. Sirf a ko refer karna invalid → FALSE.', 'Answer = <b>D</b>'],
        trick: 'Composite key ka aadha refer karna = FK galat.'
      },
      {
        pyq: 'GATE CSE 2012', type: 'mcq', level: 'Medium',
        q: `Consider the following relations A, B and C:
${tb('A', ['Id', 'Name', 'Age'], [[12, 'Arun', 60], [15, 'Shreya', 24], [99, 'Rohit', 11]])}
${tb('B', ['Id', 'Name', 'Age'], [[15, 'Shreya', 24], [25, 'Hari', 40], [98, 'Rohit', 20], [99, 'Rohit', 11]])}
${tb('C', ['Id', 'Phone', 'Area'], [[10, 2200, '02'], [99, 2100, '01']])}
How many tuples does the result of the following SQL query contain?
${code("SELECT A.Id\nFROM A\nWHERE A.Age &gt; ALL (SELECT B.Age\n                   FROM B\n                   WHERE B.Name = 'Arun')")}`,
        options: ['4', '3', '0', '1'],
        answer: 1,
        think: ['Arun table A mein hai, par subquery <b>B</b> pe hai. B mein Arun nahi!'],
        steps: ['Subquery khaali set.', '&gt; ALL(∅) = TRUE, har row ke liye.', 'A ki teeno rows → <b>3</b> → B'],
        trick: 'Hamesha check karo subquery kis table pe hai. Naam dekh ke phisalna mat.'
      },
      {
        pyq: 'GATE CSE 2011', type: 'mcq', level: 'Medium',
        q: `Database table by name Loan_Records is given below.
${tb('Loan_Records', ['Borrower', 'Bank_Manager', 'Loan_Amount'], [['Ramesh', 'Sunderajan', '10000.00'], ['Suresh', 'Ramgopal', '5000.00'], ['Mahesh', 'Sunderajan', '7000.00']])}
What is the output of the following SQL query?
${code('SELECT count(*)\nFROM (\n  (SELECT Borrower, Bank_Manager FROM Loan_Records) AS S\n  NATURAL JOIN\n  (SELECT Bank_Manager, Loan_Amount FROM Loan_Records) AS T\n);')}`,
        options: ['3', '9', '5', '6'],
        answer: 2,
        think: ['S aur T mein common column sirf Bank_Manager. Har manager ke liye (S mein kitne) × (T mein kitne).'],
        steps: ['Sunderajan: S mein 2, T mein 2 → 4.', 'Ramgopal: 1 × 1 = 1.', 'Total = <b>5</b> → C'],
        trick: 'Natural join count = Σ (left count × right count) har common value ke liye.'
      },
      {
        pyq: 'GATE CSE 2011', type: 'mcq', level: 'Medium',
        q: `Consider a database table T containing two columns X and Y each of type integer. After the creation of the table, one record (X=1, Y=1) is inserted in the table.<br>Let MX and MY denote the respective maximum values of X and Y among all records in the table at any point in time. Using MX and MY, new records are inserted in the table 128 times with X and Y values being MX+1, 2*MY+1 respectively. It may be noted that each time after the insertion, values of MX and MY change.<br>What will be the output of the following SQL query after the steps mentioned above are carried out?<br><code>SELECT Y FROM T WHERE X=7;</code>`,
        options: ['127', '255', '129', '257'],
        answer: 0,
        think: ['Pattern banao: X ek-ek badhta hai, Y double + 1.'],
        steps: ['(1,1), (2,3), (3,7), (4,15), (5,31), (6,63), (7,127).', 'Y = 2<sup>X</sup> − 1 → X = 7 pe 127 → A'],
        trick: '2·Y + 1 baar-baar = 2<sup>n</sup> − 1 series.'
      },
      {
        pyq: 'GATE CSE 2010', type: 'mcq', level: 'Easy',
        q: `A relational schema for a train reservation database is given below.<br>passenger(pid, pname, age)<br>reservation(pid, class, tid)
${tb('Passenger', ['pid', 'pname', 'Age'], [[0, 'Sachine', 65], [1, 'Rahul', 66], [2, 'Sourav', 67], [3, 'Anil', 69]])}
${tb('Reservation', ['pid', 'class', 'tid'], [[0, 'AC', 8200], [1, 'AC', 8201], [2, 'SC', 8201], [5, 'AC', 8203], [1, 'SC', 8204], [3, 'AC', 8202]])}
What pids are returned by the following SQL query for the above instance of the tables?
${code("SELECT pid\nFROM Reservation\nWHERE class = 'AC' AND\n  EXISTS (SELECT *\n          FROM Passenger\n          WHERE age &gt; 65 AND\n          Passenger.pid = Reservation.pid)")}`,
        options: ['1, 0', '1, 2', '1, 3', '1, 5'],
        answer: 2,
        think: ['AC reservations lo. Har ek ke liye check: woh passenger table mein hai aur age &gt; 65?'],
        steps: ['AC: pid 0, 1, 5, 3.', '0: age 65, &gt;65 nahi ✘. 1: 66 ✔. 5: passenger mein hai hi nahi ✘. 3: 69 ✔.', 'Answer = <b>1, 3</b> → C'],
        trick: '65 &gt; 65 false hai. Strict sign pe hamesha ruko.'
      },
      {
        pyq: 'GATE CSE 2007', type: 'mcq', level: 'Medium',
        q: `Consider the table employee(empId, name, department, salary) and the two queries Q1, Q2 below. Assuming that department 5 has more than one employee, and we want to find the employees who get higher salary than anyone in the department 5, which one of the statements is TRUE for any arbitrary employee table?<br>Q1:
${code('Select e.empId\nFrom employee e\nWhere not exists\n  (Select * From employee s Where s.department = "5" and s.salary &gt;= e.salary)')}
Q2:
${code('Select e.empId\nFrom employee e\nWhere e.salary &gt; Any\n  (Select distinct salary From employee s Where s.department = "5")')}`,
        options: ['Q1 is the correct query', 'Q2 is the correct query', 'Both Q1 and Q2 produce the same answer', 'Neither Q1 nor Q2 is the correct query'],
        answer: 0,
        think: ['"Higher than anyone in dept 5" = dept 5 ke <b>har</b> employee se zyada.'],
        steps: ['Q1: "dept 5 mein koi aisa nahi jiski salary ≥ meri" = main sabse zyada ✔', 'Q2: &gt; ANY = kisi ek se zyada (min se zyada) ✘', 'Answer = <b>A</b>'],
        trick: 'English "anyone" ka matlab yahan "sab", par SQL ka ANY = "koi ek". Jaal!'
      },
      {
        pyq: 'GATE CSE 2006', type: 'mcq', level: 'Medium',
        q: `Consider the relation enrolled (student, course) in which (student, course) is the primary key, and the relation paid (student, amount) where student is the primary key. Assume no null values and no foreign keys or integrity constraints.<br>Given the following four queries:<br>Query1: select student from enrolled where student in (select student from paid)<br>Query2: select student from paid where student in (select student from enrolled)<br>Query3: select E.student from enrolled E, paid P where E.student = P.student<br>Query4: select student from paid where exists (select * from enrolled where enrolled.student = paid.student)<br>Which one of the following statements is correct?`,
        options: ['All queries return identical row sets for any database', 'Query2 and Query4 return identical row sets for all databases but there exist databases for which Query3 and Query2 return different row sets', 'There exist databases for which Query3 returns strictly fewer rows than Query2', 'There exist databases for which Query4 will encounter an integrity violation at runtime'],
        answer: 1,
        think: ['Kaunsi query kis table se rows nikaal rahi hai? enrolled mein ek student kai baar (har course ke liye), paid mein ek baar.'],
        steps: ['Q2, Q4: paid se, har student ek baar → same.', 'Q1, Q3: enrolled se, student jitne courses utni baar.', 'Ek student 2 courses mein → Q3 mein 2 rows, Q2 mein 1. Alag ✔', 'C ulta hai (Q3 kabhi kam nahi). D: constraints hi nahi.', 'Answer = <b>B</b>'],
        trick: 'Rows kis table se aa rahi hain (FROM mein kaun) wahi multiplicity tay karta hai.'
      },
      {
        pyq: 'GATE CSE 2006', type: 'mcq', level: 'Hard',
        q: `Consider the relation account (customer, balance) where the customer is a primary key and there are no null values. We would like to rank customers according to decreasing balance. The customer with the largest balance gets rank 1. Ties are not broken but ranks are skipped: if exactly two customers have the largest balance they each get rank 1 and rank 2 is not assigned.<br>Query1:
${code('select A.customer, count(B.customer)\nfrom account A, account B\nwhere A.balance &lt;= B.balance\ngroup by A.customer')}
Query2:
${code('select A.customer, 1+count(B.customer)\nfrom account A, account B\nwhere A.balance &lt; B.balance\ngroup by A.customer')}
Consider these statements about Query1 and Query2.<br>1. Query1 will produce the same row set as Query2 for some but not all databases.<br>2. Both Query1 and Query2 are a correct implementation of the specification<br>3. Query1 is a correct implementation of the specification but Query2 is not<br>4. Neither Query1 nor Query2 is a correct implementation of the specification<br>5. Assigning rank with a pure relational query takes less time than scanning in decreasing balance order assigning ranks using ODBC.<br>Which two of the above statements are correct?`,
        options: ['2 and 5', '1 and 3', '1 and 4', '3 and 5'],
        answer: 2,
        think: ['Chhota example lo: balances 100, 100, 50. Sahi ranks: 1, 1, 3.'],
        steps: [
          'Query1 (≥ walon ki ginti, khud bhi): 100 → 2, 100 → 2, 50 → 3. Top waale ko 2 mila, chahiye 1 → galat.',
          'Query2 (1 + mujhse ameer): 50 → 1+2 = 3 ✔. Par top waalon ke liye koi B nahi jiska balance zyada → WHERE ke baad unki koi row hi nahi → group nahi banta → <b>top customer gayab</b>. Galat.',
          'Toh statement 4 sahi. Kabhi dono same (jaise sab balance alag ho toh bhi Q2 top ko chhodta hai, par khaali table pe dono khaali) → statement 1 sahi.',
          'Answer = <b>C</b> (1 and 4)'
        ],
        trick: 'Count wali query mein "jiska koi partner nahi" uski row group by se pehle hi mar jaati hai. COUNT 0 kabhi nahi aata aise join mein.'
      },
      {
        pyq: 'GATE CSE 2005', type: 'mcq', level: 'Easy',
        q: `The relation book (title, price) contains the titles and prices of different books. Assuming that no two books have the same price, what does the following SQL query list?
${code('select title\nfrom book as B\nwhere (select count(*)\n       from book as T\n       where T.price &gt; B.price) &lt; 5')}`,
        options: ['Titles of the four most expensive books', 'Title of the fifth most inexpensive book', 'Title of the fifth most expensive book', 'Titles of the five most expensive books'],
        answer: 3,
        think: ['Count = kitni books mujhse mehengi. Sabse mehengi ke liye 0, doosri ke liye 1, … paanchvi ke liye 4.'],
        steps: ['Count &lt; 5 → count 0, 1, 2, 3, 4 → top 5 books.', 'Answer = <b>D</b>'],
        trick: '"Mujhse upar &lt; k" = top k.'
      },
      {
        pyq: 'GATE CSE 2004', type: 'mcq', level: 'Easy',
        q: `The employee information in a company is stored in the relation<br>Employee (name, sex, salary, deptName)<br>Consider the following SQL query
${code("Select deptName\nFrom Employee\nWhere sex = 'M'\nGroup by deptName\nHaving avg(salary) &gt;\n  (select avg (salary) from Employee)")}
It returns the names of the department in which`,
        options: ['the average salary is more than the average salary in the company', 'the average salary of male employees is more than the average salary of all male employees in the company', 'the average salary of male employees is more than the average salary of employees in the same department', 'the average salary of male employees is more than the average salary in the company'],
        answer: 3,
        think: ['WHERE pehle chalta hai, toh groups mein sirf male hain. Subquery mein koi WHERE nahi → poori company.'],
        steps: ['Bahar avg = dept ke male employees ka avg.', 'Andar avg = poori company (sab genders) ka avg.', 'Answer = <b>D</b>'],
        trick: 'Har avg ke saath poocho: "kiska?" Bahar wale pe WHERE laga, andar wale pe nahi.'
      },
      {
        pyq: 'GATE CSE 2003', type: 'mcq', level: 'Easy',
        q: `Consider the set of relations shown below and the SQL query that follows.<br>Students: (Roll_number, Name, Date_of_birth)<br>Courses: (Course_number, Course_name, Instructor)<br>Grades: (Roll_number, Course_number, Grade)
${code("Select distinct Name\nfrom Students, Courses, Grades\nwhere Students.Roll_number = Grades.Roll_number\n  and Courses.Instructor = 'Korth'\n  and Courses.Course_number = Grades.Course_number\n  and Grades.Grade = 'A'")}
Which of the following sets is computed by the above query?`,
        options: ['Names of students who have got an A grade in all courses taught by Korth', 'Names of students who have got an A grade in all courses', 'Names of students who have got an A grade in at least one of the courses taught by Korth', 'None of the above'],
        answer: 2,
        think: ['Simple join + filter. "All" ke liye NOT EXISTS ya division chahiye hota, yahan nahi hai.'],
        steps: ['Ek bhi (student, Korth course, A) row mili toh naam aa gaya.', 'Answer = <b>C</b>'],
        trick: 'Join = "kam se kam ek". "Saare" kabhi seedhe join se nahi aata.'
      },
      {
        pyq: 'GATE CSE 2001', type: 'mcq', level: 'Hard',
        q: `Consider a relation geq which represents "greater than or equal to", that is, (x, y) ∈ geq only if y ≥ x.
${code('create table geq\n(\n  ib integer not null,\n  ub integer not null,\n  primary key ib,\n  foreign key (ub) references geq on delete cascade\n);')}
Which of the following is possible if tuple (x, y) is deleted?`,
        options: ['A tuple (z, w) with z &gt; y is deleted', 'A tuple (z, w) with z &gt; x is deleted', 'A tuple (z, w) with w &lt; x is deleted', 'The deletion of (x, y) is prohibited'],
        answer: 2,
        think: ['ub, geq ke ib (primary key) ko refer karta hai. (x, y) hataya toh woh saari rows hategi jinka ub = x. Aur cascade aage chain mein chalta hai.'],
        steps: [
          '(x, y) delete → rows (z, x) delete jinka ub = x. Inme z ≤ x (kyunki ub ≥ ib).',
          'Ab (z, x) delete → rows (z′, z) delete jinka ub = z. Yahan ub = z, aur z &lt; x ho sakta hai.',
          'Toh aisi row (z′, w) delete ho sakti hai jiska w &lt; x → C possible.',
          'A, B: jo bhi delete hota hai uska ib ≤ x, toh z &gt; x ya z &gt; y nahi ho sakta. D: cascade hai, mana nahi hota.',
          'Answer = <b>C</b>'
        ],
        trick: 'Cascade chain mein hamesha "chhote" ki taraf jaata hai: x → z ≤ x → z′ ≤ z …'
      },
      {
        pyq: 'GATE CSE 2000', type: 'mcq', level: 'Medium',
        q: `In SQL, relations can contain null values, and comparisons with null values are treated as unknown. Suppose all comparisons with a null value are treated as false. Which of the following pairs is not equivalent?`,
        options: ['x = 5, not(not(x = 5))', 'x = 5, x &gt; 4 and x &lt; 6, where x is an integer', 'x ≠ 5, not(x = 5)', 'none of the above'],
        answer: 2,
        think: ['x = NULL lo aur har pair ko dono taraf evaluate karo, "NULL comparison = false" maan ke.'],
        steps: ['A: x=5 → F. not(not(F)) → F. Same.', 'B: F aur (F and F) = F. Same.', 'C: x ≠ 5 → F. not(x = 5) = not(F) = <b>T</b>. Alag!', 'Answer = <b>C</b>'],
        trick: 'Jab "false" maan lo toh NOT usko true bana deta hai. Isliye sirf "≠ vs not =" toot-ta hai.'
      },
      {
        pyq: 'GATE CSE 2000', type: 'mcq', level: 'Medium',
        q: `Given relations r(w, x) and s(y, z) the result of<br><code>select distinct w, x from r, s</code><br>is guaranteed to be same as r, provided`,
        options: ['r has no duplicates and s is non-empty', 'r and s have no duplicates', 's has no duplicates and r is non-empty', 'r and s have the same number of tuples'],
        answer: 0,
        think: ['r × s ke baad w, x lo aur distinct karo. Kab ye r wapas deta hai?'],
        steps: ['s khaali → r × s khaali → result khaali ≠ r. Toh s non-empty chahiye.', 'DISTINCT r ke apne duplicates bhi hata dega. Toh r mein duplicates nahi hone chahiye.', 'Answer = <b>A</b>'],
        trick: 'Cross product mein khaali table sab kuch khaa jaati hai: |r × ∅| = 0.'
      },
      {
        pyq: 'GATE CSE 1999', type: 'mcq', level: 'Easy',
        q: `Which of the following is/are correct?`,
        options: ['An SQL query automatically eliminates duplicates', 'An SQL query will not work if there are no indexes on the relations', 'SQL permits attribute names to be repeated in the same relation', 'None of the above'],
        answer: 3,
        think: ['Teeno basic facts check karo.'],
        steps: ['A: SQL duplicates nahi hatati (DISTINCT chahiye) ✘', 'B: index sirf speed ke liye, bina index bhi chalti hai ✘', 'C: ek table mein same naam ke do columns nahi ✘', 'Answer = <b>D</b>'],
        trick: 'SQL = bag. Index = speed, correctness nahi.'
      },
      {
        pyq: 'GATE IT 2008', type: 'mcq', level: 'Medium',
        q: `Consider the following relational schema:<br>Student(<u>school-id, sch-roll-no</u>, sname, saddress)<br>School(<u>school-id</u>, sch-name, sch-address, sch-phone)<br>Enrolment(<u>school-id, sch-roll-no</u>, erollno, examname)<br>ExamResult(<u>erollno, examname</u>, marks)<br>What does the following SQL query output?
${code('SELECT sch-name, COUNT (*)\nFROM School C, Enrolment E, ExamResult R\nWHERE E.school-id = C.school-id\nAND\nE.examname = R.examname AND E.erollno = R.erollno\nAND\nR.marks = 100 AND E.school-id IN (SELECT school-id\n                      FROM student\n                      GROUP BY school-id\n                      HAVING COUNT (*) &gt; 200)\nGROUP By school-id')}`,
        options: ['for each school with more than 200 students appearing in exams, the name of the school and the number of 100s scored by its students', 'for each school with more than 200 students in it, the name of the school and the number of 100s scored by its students', 'for each school with more than 200 students in it, the name of the school and the number of its students scoring 100 in at least one exam', 'nothing; the query has a syntax error'],
        answer: 3,
        think: ['Pehle GROUP BY rule check karo: SELECT ke columns GROUP BY mein hain?'],
        steps: ['SELECT mein sch-name hai, par GROUP BY sirf school-id pe hai.', 'sch-name na GROUP BY mein, na aggregate mein → standard SQL mein error.', 'Answer = <b>D</b>'],
        trick: 'Lambi query dekh ke ghabrao mat. Pehle 5 second ka syntax check: SELECT vs GROUP BY.'
      },
      {
        pyq: 'GATE IT 2006', type: 'mcq', level: 'Easy',
        q: `Consider a database with three relation instances shown below. The primary keys for the Drivers and Cars relation are did and cid respectively and the records are stored in ascending order of these primary keys as given in the tables. No indexing is available in the database.
${tb('D: Drivers', ['did', 'dname', 'rating', 'age'], [[22, 'Karthikeyan', 7, 25], [29, 'Salman', 1, 33], [31, 'Boris', 8, 55], [32, 'Amoldt', 8, 25], [58, 'Schumacher', 10, 35], [64, 'Sachin', 7, 35], [71, 'Senna', 10, 16], [74, 'Sachin', 9, 35], [85, 'Rahul', 3, 25], [95, 'Ralph', 3, 53]])}
${tb('R: Reserves', ['did', 'Cid', 'day'], [[22, 101, '10-10-06'], [22, 102, '10-10-06'], [22, 103, '08-10-06'], [22, 104, '07-10-06'], [31, 102, '10-11-16'], [31, 103, '06-11-16'], [31, 104, '12-11-16'], [64, 101, '05-09-06'], [64, 102, '08-09-06'], [74, 103, '08-09-06']])}
${tb('C: Cars', ['Cid', 'Cname', 'colour'], [[101, 'Renault', 'blue'], [102, 'Renault', 'red'], [103, 'Ferrari', 'green'], [104, 'Jaguar', 'red']])}
What is the output of the following SQL query?
${code("select D.dname\nfrom Drivers D\nwhere D.did in (\n  select R.did\n  from Cars C, Reserves R\n  where R.cid = C.cid and C.colour = 'red'\n  intersect\n  select R.did\n  from Cars C, Reserves R\n  where R.cid = C.cid and C.colour = 'green'\n)")}`,
        options: ['Karthikeyan, Boris', 'Sachin, Salman', 'Karthikeyan, Boris, Sachin', 'Schumacher, Senna'],
        answer: 0,
        think: ['Red car wale drivers ka set, green car wale drivers ka set, dono ka common.'],
        steps: ['Red cars: 102, 104 → drivers {22, 31, 64}.', 'Green car: 103 → drivers {22, 31, 74}.', 'Common: {22, 31} → Karthikeyan, Boris → A'],
        trick: 'Dhyan: 64 aur 74 dono ka naam "Sachin" hai par did alag. Intersect did pe hai, naam pe nahi.'
      },
      {
        pyq: 'GATE IT 2005', type: 'mcq', level: 'Medium',
        q: `In an inventory management system implemented at a trading corporation, there are several tables designed to hold all the information. Amongst these, the following two tables hold information on which items are supplied by which suppliers, and which warehouse keeps which items along with the stock-level of these items.<br>Supply = (supplierid, itemcode)<br>Inventory = (itemcode, warehouse, stocklevel)<br>For a specific information required by the management, following SQL query has been written
${code("Select distinct STMP.supplierid\nFrom Supply as STMP\nWhere not unique (Select ITMP.supplierid\n                  From Inventory, Supply as ITMP\n                  Where STMP.supplierid = ITMP.supplierid\n                  And ITMP.itemcode = Inventory.itemcode\n                  And Inventory.warehouse = 'Nagpur');")}
For the warehouse at Nagpur, this query will find all suppliers who`,
        options: ['do not supply any item', 'supply exactly one item', 'supply one or more items', 'supply two or more items'],
        answer: 3,
        think: ['UNIQUE(subquery) = subquery mein koi duplicate row nahi. NOT UNIQUE = kam se kam ek row do baar.'],
        steps: ['Subquery har Nagpur item ke liye ek baar supplierid deti hai.', 'Do ya zyada items → same supplierid do baar → NOT UNIQUE true.', '0 ya 1 item → unique → false.', 'Answer = <b>D</b>'],
        trick: 'UNIQUE(khaali) = TRUE, UNIQUE(ek row) = TRUE. Duplicate ke liye kam se kam 2 chahiye.'
      },
      {
        pyq: 'GATE IT 2004', type: 'mcq', level: 'Easy',
        q: `A relational database contains two tables student and department in which student table has columns roll_no, name and dept_id and department table has columns dept_id and dept_name. The following insert statements were executed successfully to populate the empty tables:
${code("Insert into department values (1, 'Mathematics')\nInsert into department values (2, 'Physics')\nInsert into student values (1, 'Navin', 1)\nInsert into student values (2, 'Mukesh', 2)\nInsert into student values (3, 'Gita', 1)")}
How many rows and columns will be retrieved by the following SQL statement?<br><code>Select * from student, department</code>`,
        options: ['0 row and 4 columns', '3 rows and 4 columns', '3 rows and 5 columns', '6 rows and 5 columns'],
        answer: 3,
        think: ['Koi WHERE nahi → cross product. SELECT * mein dono tables ke saare columns (dept_id do baar).'],
        steps: ['Rows = 3 × 2 = 6.', 'Columns = 3 + 2 = 5.', 'Answer = <b>D</b>'],
        trick: 'Cross product: rows guna, columns jod.'
      },
      {
        pyq: 'GATE IT 2004', type: 'mcq', level: 'Easy',
        q: `A table T1 in a relational database has the following rows and columns:
${tb('T1', ['Roll no.', 'Marks'], [[1, 10], [2, 20], [3, 30], [4, 'NULL']])}
The following sequence of SQL statements was successfully executed on table T1.
${code('Update T1 set marks = marks + 5\nSelect avg(marks) from T1')}
What is the output of the select statement?`,
        options: ['18.75', '20', '25', 'Null'],
        answer: 2,
        think: ['NULL + 5 = NULL. AVG NULL ko na upar ginta na neeche.'],
        steps: ['Update ke baad: 15, 25, 35, NULL.', 'AVG = (15 + 25 + 35) / 3 = 75 / 3 = <b>25</b> → C'],
        trick: '18.75 = 75/4 wala jaal hai. AVG mein NULL wali row denominator mein nahi aati.'
      },
      {
        pyq: 'GATE IT 2004', type: 'mcq', level: 'Easy',
        q: `Consider two tables in a relational database with columns and rows as follows:
${tb('Student', ['Roll_no', 'Name', 'Dept_id'], [[1, 'ABC', 1], [2, 'DEF', 1], [3, 'GHI', 2], [4, 'JKL', 3]])}
${tb('Department', ['Dept_id', 'Dept_name'], [[1, 'A'], [2, 'B'], [3, 'C']])}
Roll_no is the primary key of the Student table, Dept_id is the primary key of the Department table and Student.Dept_id is a foreign key from Department.Dept_id<br>What will happen if we try to execute the following two SQL statements?<br>i. update Student set Dept_id = Null where Roll_no = 1<br>ii. update Department set Dept_id = Null where Dept_id = 1`,
        options: ['Both i and ii will fail', 'i will fail but ii will succeed', 'i will succeed but ii will fail', 'Both i and ii will succeed'],
        answer: 2,
        think: ['i: foreign key ko NULL karna. ii: primary key ko NULL karna.'],
        steps: ['i: FK NULL ho sakti hai ("abhi kisi dept mein nahi") → succeed.', 'ii: Primary key kabhi NULL nahi → fail.', 'Answer = <b>C</b>'],
        trick: 'PK = NOT NULL + UNIQUE. FK = NULL allowed.'
      }
    ]
  });
})();
