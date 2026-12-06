addTopic({
  id: 'relational-model', subject: 'dbms', order: 102, group: 'DBMS: Design', emoji: '🔑',
  title: 'Relational Model, Keys aur Integrity',
  tagline: 'Table, row, column, aur woh chaabi jo har row ko alag pehchaane',
  story: `<p>Beta, class ka attendance register socho. Har <b>row</b> ek bachcha, har <b>column</b> ek jaankari (roll no, naam, umar). Do bachchon ka naam "Rahul" ho sakta hai, par <b>roll number</b> kabhi same nahi. Roll number hi wo <b>chaabi (key)</b> hai jisse har bachcha alag pehchana jaata hai.</p>
  <p>Aur agar library register mein likha hai "roll 42 ne kitaab li", toh roll 42 class register mein hona hi chahiye. Ye rule hai <b>referential integrity</b> (foreign key).</p>`,
  sections: [
    {
      title: 'Relation ke shabd',
      html: `<div class="tablewrap"><table class="t">
<tr><th>Roll</th><th>Name</th><th>Age</th></tr>
<tr><td>1</td><td>Asha</td><td>14</td></tr><tr><td>2</td><td>Rahul</td><td>15</td></tr><tr><td>3</td><td>Rahul</td><td>14</td></tr>
</table></div>
<ul><li><b>Relation</b> = table. <b>Tuple</b> = row. <b>Attribute</b> = column.</li>
<li><b>Degree (arity)</b> = columns ki ginti (yahan 3). <b>Cardinality</b> = rows ki ginti (yahan 3).</li>
<li><b>Domain</b> = column ki allowed values. Har cell <b>atomic</b> (ek hi value) ya NULL.</li>
<li>Relation ek <b>set</b> hai: rows ka order matter nahi, duplicate rows nahi (theory mein).</li></ul>`
    },
    {
      title: 'Keys ki seedhi: super key → candidate key → primary key',
      html: `<ul>
<li><b>Super key</b>: attributes ka koi bhi set jo har row ko alag pehchaane. {Roll}, {Roll, Name}, {Roll, Name, Age} sab super keys.</li>
<li><b>Candidate key</b>: <b>minimal</b> super key (ek bhi attribute hatao toh pehchaan khatam). Yahan {Roll}.</li>
<li><b>Primary key</b>: candidate keys mein se ek chuni hui. NULL nahi ho sakti.</li>
<li><b>Prime attribute</b>: jo <b>kisi bhi</b> candidate key mein aaye.</li></ul>
<div class="remember">Super keys ginna: agar K ek candidate key hai aur baaki m attributes hain, toh K wale super keys = 2<sup>m</sup>. Do candidate keys ho toh inclusion-exclusion: |A| + |B| − |A ∩ B|.</div>
<div class="kid">Data dekh ke key "prove" nahi hoti. Ek instance mein A distinct hai, toh bas itna pata hai ki A key ho <b>sakta</b> hai. Key schema (rules/FDs) se tay hoti hai. Par instance key ko <b>galat</b> zaroor saabit kar sakta hai (duplicate dikha ke).</div>`
    },
    {
      title: 'Candidate key FD se kaise nikaalein (closure)',
      html: `<p>X<sup>+</sup> (closure) = X se kaun-kaun se attributes "nikal" sakte hain, FDs baar-baar laga ke. Agar X<sup>+</sup> = saare attributes, toh X super key.</p>
<p><b>Example</b>: R(A, B, C, D, E), F = {A → BC, CD → E, E → A}.</p>
<ol><li>Jo attribute kisi FD ke <b>right side mein kabhi nahi</b> aata, wo har key mein hoga. Yahan D. </li>
<li>D<sup>+</sup> = D. Kaafi nahi. D ke saath ek-ek jodo:</li>
<li>AD<sup>+</sup> = A, D, B, C, E ✔. CD<sup>+</sup> = C, D, E, A, B ✔. ED<sup>+</sup> = E, D, A, B, C ✔. BD<sup>+</sup> = B, D ✘.</li>
<li>Candidate keys: <b>AD, CD, ED</b>.</li></ol>
<div class="remember">Topper shortcut: RHS mein kabhi na aane wale attributes = "must". LHS mein kabhi na aane wale (sirf RHS mein) = key mein kabhi nahi.</div>`
    },
    {
      title: 'Foreign key aur referential integrity',
      html: `<p>S(d, e, f) mein d, R(a, b, c) ki primary key a ko refer karta hai. Rule: S ki har d value R mein honi chahiye (ya NULL).</p>
<div class="tablewrap"><table class="t">
<tr><th>Operation</th><th>Violation ho sakta hai?</th></tr>
<tr><td>Insert into R (referenced / parent)</td><td>Nahi</td></tr>
<tr><td><b>Delete from R</b></td><td><b>Haan</b> (koi S row usko point kar rahi ho)</td></tr>
<tr><td><b>Insert into S</b> (referencing / child)</td><td><b>Haan</b> (d jo R mein nahi)</td></tr>
<tr><td>Delete from S</td><td>Nahi</td></tr>
</table></div>
<p>Parent delete hone pe options: <b>ON DELETE CASCADE</b> (child bhi delete, aur chain aage chalti hai), <b>SET NULL</b>, ya reject.</p>
<div class="kid">Cascade ke sawal mein chain follow karo: (2, 4) delete → jinka C = 2 → (5, 2), (7, 2) delete → jinka C = 5 ya 7 → (9, 5) delete → … jab tak koi naya na mile.</div>
<p>Ek table mein <b>kai</b> foreign keys ho sakti hain, aur foreign key <b>apni hi table</b> ko refer kar sakti hai (employee → manager).</p>`
    }
  ],
  formulas: [
    'Degree = columns, cardinality = rows.',
    'Candidate key = minimal super key. Prime attribute = kisi bhi candidate key ka hissa.',
    'n attributes, ek single-attribute key → super keys = 2<sup>n−1</sup>.',
    'Referential integrity: delete from parent aur insert into child hi violate kar sakte hain.',
    'Primary key NULL nahi; foreign key NULL ho sakti hai (agar NOT NULL na ho).'
  ],
  traps: [
    'Instance dekh ke key "conclude" nahi kar sakte (sirf disprove).',
    'Cascade chain mein sirf pehla step mat karo, aage tak jao.',
    'Prime attribute "kisi bhi" candidate key mein, "saari" mein nahi.',
    'Super key count karte waqt key khud bhi ginti mein aati hai.'
  ],
  questions: []
});
