addTopic({
  id: 'er-model', subject: 'dbms', order: 101, group: 'DBMS: Design', emoji: '🧩',
  title: 'ER Model (Entity-Relationship)',
  tagline: 'Database ka naksha: cheezein, unke gun, aur unke rishte',
  story: `<p>Beta, ghar banane se pehle architect <b>naksha</b> banata hai: kamre kahan, darwaze kahan, kaunsa kamra kis se juda. Database banane se pehle bhi naksha banta hai. Usko kehte hain <b>ER diagram</b>.</p>
  <p>School socho. <b>Student</b> hai, <b>Course</b> hai (ye <b>entities</b>, yaani "cheezein"). Student ka naam, roll no. (ye <b>attributes</b>, yaani "gun"). Aur "student course mein register karta hai" (ye <b>relationship</b>, yaani "rishta"). Bas, ER model itna hi hai. GATE mein iska sabse bada sawal hota hai: <b>is naksha se kitni tables banengi?</b></p>`,
  sections: [
    {
      title: 'ER diagram ke shapes',
      html: `<div class="diagram"><svg viewBox="0 0 600 190">
 <rect x="30" y="80" width="110" height="44" class="box-s"/><text x="85" y="107" text-anchor="middle" font-weight="700">Student</text>
 <polygon points="300,72 360,102 300,132 240,102" class="box-a"/><text x="300" y="107" text-anchor="middle" font-weight="700">Registers</text>
 <rect x="460" y="80" width="110" height="44" class="box-s"/><text x="515" y="107" text-anchor="middle" font-weight="700">Course</text>
 <path d="M140,102 L240,102 M360,102 L460,102" class="ln"/>
 <text x="190" y="95" text-anchor="middle" font-weight="700">M</text><text x="410" y="95" text-anchor="middle" font-weight="700">N</text>
 <ellipse cx="50" cy="30" rx="40" ry="18" class="box-s"/><text x="50" y="35" text-anchor="middle" text-decoration="underline">roll</text>
 <ellipse cx="140" cy="30" rx="40" ry="18" class="box-s"/><text x="140" y="35" text-anchor="middle">name</text>
 <path d="M60,48 L75,80 M130,48 L105,80" class="ln"/>
 <ellipse cx="515" cy="30" rx="40" ry="18" class="box-s"/><text x="515" y="35" text-anchor="middle" text-decoration="underline">cid</text><path d="M515,48 L515,80" class="ln"/>
 <ellipse cx="300" cy="170" rx="40" ry="16" class="box-s"/><text x="300" y="175" text-anchor="middle">grade</text><path d="M300,132 L300,154" class="ln"/>
</svg><div class="cap">Rectangle = entity, diamond = relationship, oval = attribute, underline = key</div></div>
<div class="tablewrap"><table class="t">
<tr><th>Shape</th><th>Matlab</th></tr>
<tr><td>Rectangle</td><td>Entity set (Student, Course)</td></tr>
<tr><td><b>Double rectangle</b></td><td><b>Weak entity</b> (apni key nahi, owner pe tika hai)</td></tr>
<tr><td>Diamond</td><td>Relationship set</td></tr>
<tr><td><b>Double diamond</b></td><td>Identifying relationship (weak entity ko owner se jodta hai)</td></tr>
<tr><td>Oval / underlined oval</td><td>Attribute / key attribute</td></tr>
<tr><td>Double oval</td><td>Multivalued attribute (ek student ke kai phone)</td></tr>
<tr><td>Dashed oval</td><td>Derived attribute (age, DOB se nikalti hai)</td></tr>
<tr><td><b>Double line</b></td><td><b>Total participation</b> (har entity ko rishte mein hona hi hai)</td></tr>
</table></div>`
    },
    {
      title: 'Cardinality aur participation',
      html: `<p><b>Cardinality</b> = ek taraf ki ek entity doosri taraf ki kitni entities se jud sakti hai.</p>
<ul><li><b>1 : 1</b> → ek principal, ek school.</li><li><b>1 : N</b> → ek class teacher, kai students. (N side wala "many")</li><li><b>M : N</b> → kai students, kai courses.</li></ul>
<p><b>Participation</b>: total (double line) = har entity ko rishte mein hona zaroori. Partial (single line) = zaroori nahi.</p>
<div class="kid">"Many-to-one from E1 to E2" = E1 ki har entity <b>ek</b> E2 se judi. Arrow aksar "one" side ki taraf hota hai.</div>
<p><b>Weak entity</b>: jaise "Dependent" (employee ke bachche). Uski apni poori key nahi, sirf partial key (naam). Pehchaan owner (Employee) ki key + partial key se. Weak entity ki participation identifying relationship mein <b>hamesha total</b> hoti hai.</p>`
    },
    {
      title: 'ER se tables: minimum kitni? (GATE ka favourite)',
      html: `<div class="tablewrap"><table class="t">
<tr><th>Situation</th><th>Kya karo</th><th>Tables</th></tr>
<tr><td>Strong entity</td><td>Apni table</td><td>1 har entity</td></tr>
<tr><td><b>M : N</b> relationship</td><td>Alag table (dono keys + rishte ke attributes)</td><td>+1</td></tr>
<tr><td><b>1 : N</b> relationship</td><td>"N" side ki table mein "1" side ki key daal do (merge)</td><td>+0</td></tr>
<tr><td><b>1 : 1</b> relationship</td><td>Kisi bhi side merge (total participation wali side behtar)</td><td>+0</td></tr>
<tr><td>Weak entity + identifying rel.</td><td>Weak entity table mein owner ki key; relationship merge</td><td>+1 (sirf weak entity)</td></tr>
<tr><td><b>Multivalued attribute</b></td><td>Alag table (key + value) (1NF ke liye)</td><td>+1</td></tr>
</table></div>
<div class="remember">Minimum tables = entities + M:N relationships + multivalued attributes. 1:1 aur 1:N relationships merge ho jaate hain.</div>
<div class="kid">Rishte ka attribute (jaise rent payment, grade) rishte pe hi rehta hai jab M:N ho. "Kaun kis kamre mein kitna rent deta hai" na sirf person ka hai, na sirf kamre ka.</div>`
    },
    {
      title: 'Teen schema levels',
      html: `<div class="tablewrap"><table class="t">
<tr><th>Level</th><th>Kya dikhata hai</th></tr>
<tr><td>External schema</td><td><b>Views</b> (har user ko apna hissa)</td></tr>
<tr><td>Logical (conceptual) schema</td><td><b>Relations / tables</b> aur constraints</td></tr>
<tr><td>Physical schema</td><td><b>Files aur indexes</b> (disk pe kaise rakha)</td></tr>
</table></div>`
    }
  ],
  formulas: [
    'Min tables = strong entities + weak entities + M:N relationships + multivalued attributes.',
    '1:N → "N" side ki table mein FK. 1:1 → kisi bhi side (total participation wali side pe NULL nahi aata).',
    'Weak entity: double rectangle, identifying relationship: double diamond, participation hamesha total.',
    'Relational table mein har cell <b>atomic</b> (ek value ya NULL). ER mein attribute multivalued/composite ho sakta hai.',
    'External = views, Logical = relations, Physical = files + indexes.'
  ],
  traps: [
    '1:N mein relationship ko alag table mat ginna (merge hota hai).',
    'Multivalued attribute ki alag table bhoolna sabse common galti.',
    'Many-to-one "E1 se E2" ka matlab: E1 ki har entity exactly ek E2 se (total participation ho toh).',
    'M:N rishte ka attribute kisi entity mein nahi, rishte ki table mein jaata hai.'
  ],
  questions: []
});
