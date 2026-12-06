addTopic({
  id: 'fol', subject: 'logic', order: 302, group: 'Logic', emoji: '∀',
  title: 'First Order (Predicate) Logic',
  tagline: '∀ "sab ke liye", ∃ "koi ek": English ko logic mein likhna seekho',
  story: `<p>Beta, propositional logic mein "Ravi lamba hai" ek switch tha. Par agar kehna ho "<b>har</b> bachcha lamba hai" ya "<b>koi</b> bachcha lamba hai", toh har bachche ke liye alag switch banana padega. Bahut kaam!</p>
  <p>Isliye hum <b>predicate</b> banate hain: Tall(x) = "x lamba hai". Aur do jaadu ke shabd: <b>∀x</b> (har x ke liye) aur <b>∃x</b> (kam se kam ek x aisa hai). Ab "har bachcha lamba hai" = ∀x (Child(x) → Tall(x)). GATE mein sabse zyada yahi poochte hain: English vaakya ka sahi formula kaunsa hai.</p>`,
  sections: [
    {
      title: 'Sunehra niyam: ∀ ke saath →, ∃ ke saath ∧',
      html: `<div class="tablewrap"><table class="t"><tr><th>English</th><th>Logic</th></tr>
<tr><td>Saare A, B hain</td><td>∀x (A(x) → B(x))</td></tr>
<tr><td>Kuch A, B hain</td><td>∃x (A(x) ∧ B(x))</td></tr>
<tr><td>Koi A, B nahi hai</td><td>¬∃x (A(x) ∧ B(x)) ≡ ∀x (A(x) → ¬B(x))</td></tr>
<tr><td>Saare A, B nahi hain (not all)</td><td>¬∀x (A(x) → B(x)) ≡ ∃x (A(x) ∧ ¬B(x))</td></tr></table></div>
<div class="remember">∃x (A(x) → B(x)) lagbhag hamesha galat translation hai. Ye tab bhi sach ho jaata hai jab ek bhi A na ho! "Kuch" ke liye hamesha ∧.</div>
<p><b>Example</b>: "Gold aur silver ornaments precious hain" = ∀x ((G(x) ∨ S(x)) → P(x)). Yahan "aur" ka matlab OR, kyunki koi ornament ek saath gold aur silver nahi hota.</p>`
    },
    {
      title: 'Negation: ∀ aur ∃ ki adla-badli',
      html: `<p><b>¬∀x P(x) ≡ ∃x ¬P(x)</b>. "Sab pass nahi hue" = "koi fail hua".</p>
<p><b>¬∃x P(x) ≡ ∀x ¬P(x)</b>. "Koi fail nahi hua" = "sab pass".</p>
<p>Lambi formula ka negation: har ∀ ko ∃ banao, har ∃ ko ∀, aur andar ka hissa negate karo. α → β ka negation α ∧ ¬β.</p>
<div class="kid">¬ jab quantifier ke paar jaata hai toh quantifier palat deta hai, jaise sheeshe mein ulta dikhta hai.</div>`
    },
    {
      title: 'Kai quantifiers: order bahut maayne rakhta hai',
      html: `<ul><li><b>∀x ∃y Loves(x, y)</b>: har koi kisi na kisi ko pyaar karta hai (sabka apna-apna y).</li>
<li><b>∃y ∀x Loves(x, y)</b>: ek hi insaan hai jise sab pyaar karte hain. Ye zyada taakatwar hai.</li></ul>
<div class="remember">∃y∀x ⇒ ∀x∃y (hamesha). Ulta nahi. Same quantifiers (∀∀ ya ∃∃) ka order badal sakte ho.</div>
<p><b>Example</b>: F = ∀x∃y R(x, y) (domain non-empty) imply karta hai ∃y∃x R(x, y), aur ¬∃x∀y ¬R(x, y) (jo F ka hi doosra roop hai). ∃y∀x R nahi.</p>`
    },
    {
      title: 'Quantifier distribute kab hota hai',
      html: `<div class="tablewrap"><table class="t"><tr><th>Valid (hamesha)</th><th>Galat (sirf ek taraf)</th></tr>
<tr><td>∀x (P ∧ Q) ≡ ∀x P ∧ ∀x Q</td><td>∀x (P ∨ Q) ⇒ ∀x P ∨ ∀x Q ✘ (ulta ✔)</td></tr>
<tr><td>∃x (P ∨ Q) ≡ ∃x P ∨ ∃x Q</td><td>∃x P ∧ ∃x Q ⇒ ∃x (P ∧ Q) ✘ (ulta ✔)</td></tr>
<tr><td>∀x (P → Q) ⇒ (∀x P → ∀x Q)</td><td>(∀x P → ∀x Q) ⇒ ∀x (P → Q) ✘</td></tr></table></div>
<p><b>W mein x free nahi</b> (constant jaisa):</p>
<ul><li>∀x (P(x) ∨ W) ≡ ∀x P(x) ∨ W. ∃x (P(x) ∧ W) ≡ ∃x P(x) ∧ W.</li>
<li><b>∀x (P(x) → W) ≡ ∃x P(x) → W</b> (∀ palat ke ∃ ban gaya!)</li>
<li><b>∃x (P(x) → W) ≡ ∀x P(x) → W</b>.</li></ul>
<div class="kid">Arrow ke left side se quantifier bahar nikaalo toh palat jaata hai, kyunki left side ¬ ke andar hai (P → W = ¬P ∨ W).</div>`
    },
    {
      title: '"Exactly one" aur "har koi … koi"',
      html: `<p><b>Har kisi ki exactly ek maa</b>: ∀x ∃y [mother(y, x) ∧ ∀z (z ≠ y → ¬mother(z, x))]. Matlab: ek maa hai, aur jo bhi us y se alag hai woh maa nahi.</p>
<p><b>Koi aisa hai jo kisi ko nahi jaanta par sab use jaante hain</b>: ∃y ∀x (x ≠ y → (M(x, y) ∧ ¬M(y, x))).</p>
<p><b>Prime number</b>: P(x) = ¬(x = 1) ∧ ∀y (∃z (x = y · z) → (y = x ∨ y = 1)). "1 nahi, aur x ko divide karne wale sirf 1 aur x."</p>`
    },
    {
      title: 'Satisfiable, valid, model',
      html: `<ul><li><b>Valid</b>: har domain, har interpretation mein sach.</li>
<li><b>Satisfiable</b>: kam se kam ek interpretation (model) mein sach.</li>
<li>Formula aur uska negation dono satisfiable ho sakte hain (jaise "R symmetric hai": kuch relations mein sach, kuch mein nahi).</li>
<li><b>Induction</b>: P(0) ∧ ∀x (P(x) → P(x + 1)) ⇒ ∀x P(x) (natural numbers pe valid).</li></ul>`
    }
  ],
  formulas: [
    'All A are B: ∀x (A(x) → B(x))',
    'Some A are B: ∃x (A(x) ∧ B(x))',
    '¬∀x P ≡ ∃x ¬P, ¬∃x P ≡ ∀x ¬P',
    '∃y∀x P ⇒ ∀x∃y P (ulta nahi)',
    '∀x(P(x) → W) ≡ ∃x P(x) → W',
    '∃x(P(x) → W) ≡ ∀x P(x) → W'
  ],
  traps: [
    '∃ ke saath → lagana (∃x (boy(x) → …)) galat hota hai.',
    '∀ ke saath ∧ lagana (∀x (tiger(x) ∧ …)) bhi galat: har cheez tiger ban jaati hai.',
    '"Tigers and lions attack" = ∀x ((tiger(x) ∨ lion(x)) → …). English ka "and" yahan OR.',
    '∀x∃y aur ∃y∀x ko same samajhna.',
    '∀ ko ∨ pe todna (∀x(P ∨ Q) → ∀xP ∨ ∀xQ) invalid.'
  ],
  questions: []
});
