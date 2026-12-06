addPYQ('er-model', {
  trend: `<p><b>ER model ke 13 objective PYQs (2004–2026)</b>. GATE DA 2026 ne 2 marks ka "minimum tables" sawal poocha. CSE mein lagbhag har 2-3 saal mein ek. Sabse zyada poocha gaya: <b>ER se minimum kitni tables</b>.</p>
<div class="tablewrap"><table class="t">
<tr><th>Pattern</th><th>Kitni baar</th><th>Example PYQs</th></tr>
<tr><td><b>Minimum tables / kaunsi table mein kya</b></td><td>7</td><td><b>DA 2026</b>, CSE 2017, 2015, 2008 (×2), 2005, IT 2004</td></tr>
<tr><td><b>Weak entity, participation, cardinality ka matlab</b></td><td>4</td><td>CSE 2024, 2020, 2018, 2012</td></tr>
<tr><td>Attribute kahan jaaye / schema levels</td><td>2</td><td>CSE 2026, IT 2005</td></tr>
</table></div>
<div class="remember">Tables ginne ka formula: entities + M:N relationships + multivalued attributes. 1:N aur 1:1 merge ho jaate hain.</div>`,
  qs: [
    {
      pyq: 'GATE DA 2026', type: 'nat', level: 'Medium',
      q: `Consider an ER model with the entities E1 (A<sub>11</sub>, A<sub>12</sub>, A<sub>13</sub>) and E2 (A<sub>21</sub>, A<sub>22</sub>, A<sub>23</sub>), where, A<sub>11</sub>, A<sub>12</sub>, A<sub>13</sub> are the attributes of E1, and A<sub>21</sub>, A<sub>22</sub>, A<sub>23</sub> are the attributes of E2. Let A<sub>22</sub> be a multi-valued attribute. A<sub>11</sub> and A<sub>21</sub> are the primary keys of E1 and E2, respectively.<br>Let R12 be a many-to-many relationship between E1 and E2. Participation of both E1 and E2 in R12 is total.<br>The minimum number of relations required to convert the ER model into relational model (assuming there is no other functional dependency) where each relation is in third normal form (3NF) is ______. (Answer in integer)`,
      answer: 4,
      think: ['Formula: entities + M:N relationships + multivalued attributes.', 'Total participation dekh ke M:N ko merge karne ka mann karega. Mat karo! M:N kabhi merge nahi hota.'],
      steps: ['E1(A11, A12, A13) → 1.', 'E2(A21, A23) → 1.', 'A22 multivalued → E2_A22(A21, A22) → 1.', 'R12 M:N → R12(A11, A21) → 1.', 'Total = <b>4</b>'],
      trick: 'Total participation sirf 1:1 / 1:N mein merge ka faisla badalti hai. M:N = hamesha alag table.'
    },
    {
      pyq: 'GATE CSE 2026', type: 'mcq', level: 'Easy',
      q: `In the context of DBMS, consider the two sets T and S given below.<div class="tablewrap"><table class="t"><tr><th>T</th><th>S</th></tr><tr><td>I: Logical schema</td><td>L: Views</td></tr><tr><td>II: Physical schema</td><td>M: File organization and indexes</td></tr><tr><td>III: External schema</td><td>N: Relations</td></tr></table></div>Which one of the following is the correct match from T to S?`,
      options: ['I − L, II − M, III − N', 'I − M, II − L, III − N', 'I − N, II − M, III − L', 'I − N, II − L, III − M'],
      answer: 2,
      think: ['Teen levels: user kya dekhta hai (external), tables kaisi hain (logical), disk pe kaise rakha (physical).'],
      steps: ['Logical → relations (N). Physical → files, indexes (M). External → views (L).', 'Answer = <b>C</b>'],
      trick: 'External = "eyes" of user = views. Physical = disk.'
    },
    {
      pyq: 'GATE CSE 2024', type: 'mcq', level: 'Easy',
      q: `In the context of owner and weak entity sets in the ER (Entity-Relationship) data model, which one of the following statements is TRUE?`,
      options: ['The weak entity set MUST have total participation in the identifying relationship', 'The owner entity set MUST have total participation in the identifying relationship', 'Both weak and owner entity sets MUST have total participation in the identifying relationship', 'Neither weak entity set nor owner entity set MUST have total participation in the identifying relationship'],
      answer: 0,
      think: ['Weak entity apne owner ke bina pehchana hi nahi ja sakta. Toh har weak entity ko owner se juda hona padega.', 'Owner ka koi weak entity na ho, chalta hai (employee jiske bachche nahi).'],
      steps: ['Weak → total. Owner → partial ho sakta hai.', 'Answer = <b>A</b>'],
      trick: 'Bachcha (weak) bina papa (owner) ke nahi. Papa bina bachche ke ho sakte hain.'
    },
    {
      pyq: 'GATE CSE 2020', type: 'mcq', level: 'Easy',
      q: `Which one of the following is used to represent the supporting many-one relationships of a weak entity set in an entity-relationship diagram?`,
      options: ['Diamonds with double/bold border', 'Rectangles with double/bold border', 'Ovals with double/bold border', 'Ovals that contain underlined identifiers'],
      answer: 0,
      think: ['Relationship = diamond. Weak entity ko support karne wala (identifying) relationship = double diamond.'],
      steps: ['Answer = <b>A</b>. (Double rectangle = weak entity khud, double oval = multivalued attribute.)'],
      trick: 'Double rectangle = weak entity, double diamond = identifying relationship, double oval = multivalued.'
    },
    {
      pyq: 'GATE CSE 2018', type: 'mcq', level: 'Medium',
      q: `In an Entity-Relationship (ER) model, suppose R is a many-to-one relationship from entity set E1 to entity set E2. Assume that E1 and E2 participate totally in R and that the cardinality of E1 is greater than the cardinality of E2.<br>Which one of the following is true about R?`,
      options: ['Every entity in E1 is associated with exactly one entity in E2', 'Some entity in E1 is associated with more than one entity in E2', 'Every entity in E2 is associated with exactly one entity in E1', 'Every entity in E2 is associated with at most one entity in E1'],
      answer: 0,
      think: ['Many-to-one E1 → E2: har E1 entity <b>zyada se zyada ek</b> E2 se. Total participation: <b>kam se kam ek</b>. Dono milake: exactly one.'],
      steps: ['A sahi: at most one + at least one = exactly one.', 'B: many-to-one mein E1 ek se zyada E2 se nahi jud sakta. ✘', 'C, D: E1 zyada hain E2 se, toh kisi E2 ke paas kai E1 honge. ✘', 'Answer = <b>A</b>'],
      trick: 'Cardinality = "at most", total participation = "at least". Dono = "exactly".'
    },
    {
      pyq: 'GATE CSE 2017', type: 'mcq', level: 'Medium',
      q: `An ER model of a database consists of entity types A and B. These are connected by a relationship R which does not have its own attribute. Under which one of the following conditions, can the relational table for R be merged with that of A?`,
      options: ['Relationship R is one-to-many and the participation of A in R is total', 'Relationship R is one-to-many and the participation of A in R is partial', 'Relationship R is many-to-one and the participation of A in R is total', 'Relationship R is many-to-one and the participation of A in R is partial'],
      answer: 2,
      think: ['R ko A mein merge karne ka matlab: A ki har row mein ek column (B ki key). Ye tabhi chalega jab har A ka <b>ek hi</b> B ho → A "many" side pe, yaani many-to-one (A se B).', 'Total participation ho toh NULL bhi nahi aayega.'],
      steps: ['Many-to-one A → B: har A ek B → A ki table mein ek FK column. ✔', 'Total: har A ka B hai, NULL nahi. Best case.', 'Answer = <b>C</b>'],
      trick: 'Merge hamesha "many" side mein hota hai. Sawal A pooch raha hai → A many side → many-to-one.'
    },
    {
      pyq: 'GATE CSE 2015', type: 'nat', level: 'Medium',
      q: `Consider an Entity-Relationship (ER) model in which entity sets E<sub>1</sub> and E<sub>2</sub> are connected by an m : n relationship R<sub>12</sub>. E<sub>1</sub> and E<sub>3</sub> are connected by a 1 : n (1 on the side of E<sub>1</sub> and n on the side of E<sub>3</sub>) relationship R<sub>13</sub>.<br>E<sub>1</sub> has two single-valued attributes a<sub>11</sub> and a<sub>12</sub> of which a<sub>11</sub> is the key attribute. E<sub>2</sub> has two single-valued attributes a<sub>21</sub> and a<sub>22</sub> of which a<sub>21</sub> is the key attribute. E<sub>3</sub> has two single-valued attributes a<sub>31</sub> and a<sub>32</sub> of which a<sub>31</sub> is the key attribute. The relationships do not have any attributes.<br>If a relational model is derived from the above ER model, then the minimum number of relations that would be generated if all relations are in 3NF is ______.`,
      answer: 4,
      think: ['Formula lagao: entities + M:N relationships. 1:n merge ho jaata hai.'],
      steps: ['E1, E2, E3 → 3 tables.', 'R12 (m:n) → alag table (a11, a21) → +1.', 'R13 (1:n) → E3 ki table mein a11 FK → +0.', 'Total = <b>4</b>'],
      trick: '3 entities + 1 M:N = 4. Single-valued attributes hain, toh koi extra table nahi.'
    },
    {
      pyq: 'GATE CSE 2012', type: 'mcq', level: 'Easy',
      q: `Given the basic ER and relational models, which of the following is INCORRECT?`,
      options: ['An attribute of an entity can have more than one value', 'An attribute of an entity can be composite', 'In a row of a relational table, an attribute can have more than one value', 'In a row of a relational table, an attribute can have exactly one value or a NULL value'],
      answer: 2,
      think: ['ER model flexible hai (multivalued, composite chalte hain). Relational table mein har cell atomic.'],
      steps: ['A, B: ER mein sahi.', 'C: relational table mein ek cell mein kai values nahi (1NF). INCORRECT.', 'D: sahi.', 'Answer = <b>C</b>'],
      trick: 'Table ka cell = ek value ya NULL. Kai values = alag table.'
    },
    {
      pyq: 'GATE CSE 2008', type: 'mcq', level: 'Medium',
      q: `Consider the following ER diagram<div class="diagram"><svg viewBox="0 0 600 150"><defs><marker id="arrE" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto"><path d="M0,0 L9,3 L0,6" fill="#2453d6"/></marker></defs>
 <rect x="30" y="90" width="90" height="36" class="box-s"/><text x="75" y="113" text-anchor="middle">M</text>
 <polygon points="210,80 245,108 210,136 175,108" class="box-a"/><text x="210" y="113" text-anchor="middle">R1</text>
 <rect x="290" y="90" width="90" height="36" class="box-s"/><text x="335" y="113" text-anchor="middle">P</text>
 <polygon points="460,78 498,108 460,138 422,108" class="box-a"/><polygon points="460,84 491,108 460,132 429,108" fill="none" stroke="#2453d6"/><text x="460" y="113" text-anchor="middle">R2</text>
 <rect x="530" y="90" width="64" height="36" class="box-s"/><rect x="534" y="94" width="56" height="28" fill="none" stroke="#2453d6"/><text x="562" y="113" text-anchor="middle">N</text>
 <path d="M120,106 L175,106 M120,110 L175,110" class="ln"/><path d="M245,108 L286,108" class="ln-a" marker-end="url(#arrE)"/>
 <path d="M422,108 L384,108" class="ln-a" marker-end="url(#arrE)"/><path d="M498,106 L530,106 M498,110 L530,110" class="ln"/>
 <text x="30" y="30" font-size="13">M: M1 (key), M2, M3</text><text x="290" y="30" font-size="13">P: P1 (key), P2</text><text x="470" y="30" font-size="13">N: N1 (partial key), N2</text>
</svg><div class="cap">M ki R1 mein total participation (double line), R1 ka arrow P ki taraf. N weak entity (double rectangle), R2 identifying relationship, arrow P ki taraf.</div></div>The minimum number of tables needed to represent M, N, P, R1, R2 is`,
      options: ['2', '3', '4', '5'],
      answer: 1,
      think: ['R1: M many, P one (arrow P ki taraf) → M ki table mein P1 daalo. Merge.', 'R2: N weak entity, owner P → N ki table mein P1. Merge.'],
      steps: ['M(M1, M2, M3, P1) → R1 isme.', 'P(P1, P2).', 'N(P1, N1, N2) → R2 isme.', 'Total = <b>3</b>. Answer = B'],
      trick: 'Arrow wali side = "one". Doosri side ki table mein uski key daal do.'
    },
    {
      pyq: 'GATE CSE 2008', type: 'mcq', level: 'Medium',
      q: `For the same ER diagram as in the previous question (M —R1→ P with M total, weak entity N —R2→ P), which of the following is a correct attribute set for one of the tables for the minimum number of tables needed to represent M, N, P, R1, R2?`,
      options: ['M1, M2, M3, P1', 'M1, P1, N1, N2', 'M1, P1, N1', 'M1, P1'],
      answer: 0,
      think: ['Pichhle sawal ki 3 tables: M(M1, M2, M3, P1), P(P1, P2), N(P1, N1, N2).'],
      steps: ['Option A = M ki merged table. ✔', 'B, C, D mein M1 aur N1 saath hain, par M aur N ka seedha rishta nahi.', 'Answer = <b>A</b>'],
      trick: 'Pehle tables likho, phir options milao.'
    },
    {
      pyq: 'GATE CSE 2005', type: 'mcq', level: 'Easy',
      q: `Let E<sub>1</sub> and E<sub>2</sub> be two entities in an E/R diagram with simple-valued attributes. R<sub>1</sub> and R<sub>2</sub> are two relationships between E<sub>1</sub> and E<sub>2</sub>, where R<sub>1</sub> is one-to-many and R<sub>2</sub> is many-to-many. R<sub>1</sub> and R<sub>2</sub> do not have any attributes of their own. What is the minimum number of tables required to represent this situation in the relational model?`,
      options: ['2', '3', '4', '5'],
      answer: 1,
      think: ['Formula: entities + M:N.'],
      steps: ['E1, E2 = 2. R2 (M:N) = +1. R1 (1:N) merge.', 'Total = <b>3</b>. Answer = B'],
      trick: 'Entities + M:N relationships.'
    },
    {
      pyq: 'GATE IT 2005', type: 'mcq', level: 'Easy',
      q: `Consider the entities 'hotel room', and 'person' with a many to many relationship 'lodging' (Hotel Room — Lodging — Person).<br>If we wish to store information about the rent payment to be made by person(s) occupying different hotel rooms, then this information should appear as an attribute of`,
      options: ['Person', 'Hotel Room', 'Lodging', 'None of these'],
      answer: 2,
      think: ['Rent kiska hai? "Is person ne is room ke liye" → dono pe depend. Toh rishte (lodging) ka attribute.'],
      steps: ['Person mein rakhoge toh kaunse room ka? Room mein rakhoge toh kaunse person ka? Dono adhoore.', 'Answer = <b>C</b>'],
      trick: 'Jo baat dono entities ke "milne" pe depend kare, wo relationship ka attribute.'
    },
    {
      pyq: 'GATE IT 2004', type: 'mcq', level: 'Medium',
      q: `Consider the following entity relationship diagram (ERD), where two entities E1 and E2 have a relation R of cardinality 1 : m (E1 —1— R —m— E2).<br>The attributes of E1 are A11, A12 and A13 where A11 is the key attribute. The attributes of E2 are A21, A22 and A23 where A21 is the key attribute and A23 is a multi-valued attribute. Relation R does not have any attribute. A relational database containing minimum number of tables with each table satisfying the requirements of the third normal form (3NF) is designed from the above ERD. The number of tables in the database is`,
      options: ['2', '3', '5', '4'],
      answer: 1,
      think: ['Entities 2, R (1:m) merge, multivalued attribute A23 → alag table.'],
      steps: ['E1(A11, A12, A13).', 'E2(A21, A22, A11) (R merge).', 'E2_A23(A21, A23) (multivalued).', 'Total = <b>3</b>. Answer = B'],
      trick: 'Multivalued attribute = hamesha +1 table.'
    }
  ]
});
