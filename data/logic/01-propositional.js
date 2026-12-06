addTopic({
  id: 'propositional', subject: 'logic', order: 301, group: 'Logic', emoji: '🔌',
  title: 'Propositional Logic',
  tagline: 'Sach-jhooth ke switches: truth table, implication aur tautology',
  story: `<p>Beta, ek bulb aur do switch socho. Bulb tab jalta hai jab dono switch ON hon: ye <b>AND</b> hai. Agar do alag raaston se bijli aaye aur koi bhi ek switch ON ho toh jale: ye <b>OR</b>.</p>
  <p>Logic mein har chhota vaakya (jaise "baarish ho rahi hai") ek switch hai jo sirf <b>sach (T)</b> ya <b>jhooth (F)</b> ho sakta hai. Inhe jod ke bade vaakya bante hain. GATE poochta hai: kaunsa bada vaakya <b>hamesha sach</b> hai (tautology), kaunse do vaakya <b>ek hi baat</b> keh rahe hain (equivalent), aur English ko symbols mein kaise likhein.</p>`,
  sections: [
    {
      title: 'Paanch connectives aur unki truth table',
      html: `<div class="tablewrap"><table class="t">
<tr><th>p</th><th>q</th><th>¬p</th><th>p ∧ q</th><th>p ∨ q</th><th>p → q</th><th>p ↔ q</th></tr>
<tr><td>T</td><td>T</td><td>F</td><td>T</td><td>T</td><td>T</td><td>T</td></tr>
<tr><td>T</td><td>F</td><td>F</td><td>F</td><td>T</td><td><b>F</b></td><td>F</td></tr>
<tr><td>F</td><td>T</td><td>T</td><td>F</td><td>T</td><td>T</td><td>F</td></tr>
<tr><td>F</td><td>F</td><td>T</td><td>F</td><td>F</td><td>T</td><td>T</td></tr></table></div>
<div class="remember"><b>p → q sirf ek case mein jhooth: p = T, q = F.</b> Baaki sab sach. Isko "vaada" socho: "Agar tum pass hue (p) toh cycle milegi (q)". Vaada sirf tab toota jab pass hue aur cycle nahi mili.</div>
<p><b>p → q ≡ ¬p ∨ q</b>. Ye ek formula 70% sawal suljha deta hai.</p>`
    },
    {
      title: 'Implication ke chaar roop',
      html: `<div class="tablewrap"><table class="t"><tr><th>Naam</th><th>Roop</th><th>Original ke barabar?</th></tr>
<tr><td>Original</td><td>p → q</td><td>—</td></tr>
<tr><td>Contrapositive</td><td>¬q → ¬p</td><td><b>Haan</b></td></tr>
<tr><td>Converse</td><td>q → p</td><td>Nahi</td></tr>
<tr><td>Inverse</td><td>¬p → ¬q</td><td>Nahi (converse ke barabar)</td></tr></table></div>
<p><b>English se symbol</b>:</p>
<ul><li>"p if q" = q → p. "p only if q" = <b>p → q</b>. "p unless q" = ¬q → p.</li>
<li>"If X then Y unless Z" = (X ∧ ¬Z) → Y.</li>
<li>"Fail grade cannot be given when student scores &gt; 50%" = q → ¬p.</li></ul>
<div class="kid">"Only if" ke baad wala hamesha arrow ke aage (right side) jaata hai.</div>`
    },
    {
      title: 'Tautology, contradiction, satisfiable, valid',
      html: `<ul><li><b>Tautology / valid</b>: har row mein T.</li><li><b>Contradiction / unsatisfiable</b>: har row mein F.</li>
<li><b>Satisfiable</b>: kam se kam ek row T. <b>Contingent</b>: kuch T, kuch F.</li></ul>
<div class="remember">Topper trick: tautology check karne ke liye pure 8 rows mat banao. <b>Ulta socho</b>: kya formula F ho sakta hai? A → B ko F banane ke liye A = T aur B = F chahiye. Ye dono ek saath possible nahi → tautology.</div>
<p><b>Example</b>: (x ∧ ¬y) → (¬x → y). Left T ke liye x = T. Tab ¬x = F → right side T. Toh F kabhi nahi → tautology.</p>`
    },
    {
      title: 'Zaruri equivalences',
      html: `<div class="tablewrap"><table class="t"><tr><th>Niyam</th><th>Formula</th></tr>
<tr><td>De Morgan</td><td>¬(p ∧ q) ≡ ¬p ∨ ¬q, ¬(p ∨ q) ≡ ¬p ∧ ¬q</td></tr>
<tr><td>Implication</td><td>p → q ≡ ¬p ∨ q</td></tr>
<tr><td>Biconditional</td><td>p ↔ q ≡ (p ∧ q) ∨ (¬p ∧ ¬q) ≡ (¬p ∨ q) ∧ (p ∨ ¬q)</td></tr>
<tr><td>Exportation</td><td>(p ∧ q) → r ≡ p → (q → r)</td></tr>
<tr><td>Left OR</td><td>(p ∨ q) → r ≡ (p → r) ∧ (q → r)</td></tr>
<tr><td>Left AND</td><td>(p ∧ q) → r ≡ (p → r) ∨ (q → r)</td></tr>
<tr><td>Absorption</td><td>p ∧ (¬p ∨ q) ≡ p ∧ q</td></tr></table></div>
<div class="remember">Left side pe OR → right mein AND. Left side pe AND → right mein OR. GATE 2006 ne ulta likh ke phansaya tha.</div>`
    },
    {
      title: 'Inference: valid argument',
      html: `<p>Argument (premises ⇒ conclusion) valid hai agar <b>premises sab sach hon toh conclusion jhooth ho hi na sake</b>.</p>
<ul><li><b>Modus ponens</b>: p, p → q ⊢ q.</li><li><b>Modus tollens</b>: ¬q, p → q ⊢ ¬p. ("Match hua → baarish nahi hui")</li>
<li><b>Galat</b>: ¬p, p → q ⊢ ¬q. ("Baarish nahi hui → match hua", ye nahi nikalta)</li>
<li><b>Resolution</b>: (P ∨ R), (Q ∨ ¬R) ⊢ (P ∨ Q).</li>
<li><b>Hypothetical syllogism</b>: p → q, q → r ⊢ p → r.</li></ul>
<p>Check karne ka tareeka: conclusion ko F maano, phir dekho premises sab T ho sakte hain kya. Ho gaye → invalid.</p>`
    },
    {
      title: 'Kitne formulas implied hain (counting)',
      html: `<p>"A kitni cheezon ko imply karta hai" → A ko simplify karo, phir har option ke liye A → option tautology hai ya nahi.</p>
<p><b>Example</b>: P ∧ (P → Q) = P ∧ Q. Ye imply karta hai: Q, true, P ∨ Q, ¬Q ∨ P (4). "false" ko nahi.</p>
<div class="kid">Jo sabse "taakatwar" (zyada shart wala) hai woh kamzor cheezon ko imply karta hai. "true" sabse kamzor, sab use imply karte hain.</div>`
    }
  ],
  formulas: [
    'p → q ≡ ¬p ∨ q ≡ ¬q → ¬p',
    'p only if q ≡ p → q',
    '(p ∨ q) → r ≡ (p → r) ∧ (q → r)',
    '(p ∧ q) → r ≡ p → (q → r) ≡ (p → r) ∨ (q → r)',
    'p ↔ q ≡ (p ∧ q) ∨ (¬p ∧ ¬q)',
    '¬(p ↔ q) ≡ p ⊕ q ≡ (¬p ∧ q) ∨ (p ∧ ¬q)'
  ],
  traps: [
    'F → kuch bhi = T. Bahut log isse F maan lete hain.',
    'Converse aur contrapositive mein ulat-pulat. Sirf contrapositive original ke barabar.',
    '"Only if" ko "if" samajh lena.',
    'Tautology check mein ek counter-example (row) kaafi hai NO kehne ke liye.',
    'Valid ≠ satisfiable. Valid = har jagah T, satisfiable = kahin T.'
  ],
  questions: []
});
