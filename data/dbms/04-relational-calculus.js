addTopic({
  id: 'relational-calculus', subject: 'dbms', order: 104, group: 'DBMS: Query Languages', emoji: '🔣',
  title: 'Tuple Relational Calculus (TRC)',
  tagline: '"Kaise" nahi, sirf "kya chahiye" likho: { t | shart }',
  story: `<p>Beta, maa se do tarike se kuch maang sakte ho. Pehla: "Fridge kholo, upar wali shelf, neeli dabbi, usme se do laddoo nikaalo." Ye <b>kaise</b> karna hai bata raha hai (procedural, relational algebra jaisa).</p>
  <p>Doosra: "Mujhe do laddoo chahiye." Bas <b>kya</b> chahiye bataya (declarative). Relational calculus doosre tarike jaisa hai. Hum sirf shart likhte hain: "aise tuples t do jinke liye ye sach hai." Ye logic ke ∃ (koi hai) aur ∀ (sab) se likha jaata hai.</p>`,
  sections: [
    {
      title: 'TRC ka dhancha',
      html: `<p><b>{ t | P(t) }</b> = saare tuples t jinke liye P(t) sach hai.</p>
<ul><li><b>t ∈ R</b>: t, R ki ek row hai.</li><li><b>t[A]</b> ya t.A: t ka A column.</li>
<li><b>∃ s ∈ S (…)</b>: S mein <b>kam se kam ek</b> row s aisi hai ki …</li>
<li><b>∀ s ∈ S (…)</b>: S ki <b>har</b> row s ke liye …</li>
<li>∧ (aur), ∨ (ya), ¬ (nahi), ⇒ (agar-toh).</li></ul>
<p><b>Example</b>: { p.pname | p ∈ players ∧ ∃ t (t ∈ teams ∧ p.tid = t.tid ∧ t.tname = 'MI') } = MI team ke players.</p>
<div class="kid">∃ = join jaisa ("koi partner hai"). ∀ = division jaisa ("sab ke saath"). ¬∃ = difference jaisa ("koi partner nahi").</div>`
    },
    {
      title: '∀ aur ∃ ke ulte (negation rules)',
      html: `<div class="remember">¬∀x P(x) ≡ ∃x ¬P(x). ¬∃x P(x) ≡ ∀x ¬P(x). Toh ∀t ∈ r (P(t)) ≡ ¬∃t ∈ r (¬P(t)).</div>
<p>"Har bachche ne homework kiya" = "Koi aisa bachcha nahi jisne homework nahi kiya".</p>
<p><b>∀x (¬A(x) ∨ B(x))</b> = ∀x (A(x) ⇒ B(x)). TRC mein aksar ⇒ ko ¬ ∨ ke roop mein likhte hain. Jaise: ∀x (¬employee(x) ∨ x.sup ≠ e.name ∨ x.sex = 'male') = "jo bhi e ka subordinate hai wo male hai" = e ka koi female subordinate nahi.</p>`
    },
    {
      title: 'Safe expressions aur expressive power',
      html: `<p><b>Unsafe</b> query = jiska answer <b>infinite</b> ho sakta hai. Jaise { t | ¬(t ∈ R) }: "jo R mein nahi" = duniya ki saari cheezein!</p>
<div class="remember">Safe TRC = Safe DRC = Relational algebra (expressive power same). Unsafe calculus RA se "zyada" hai par uska koi kaam nahi.</div>
<p>Safe hone ke liye answer ke values database mein maujood values se aane chahiye (t ∈ R jaisi shart se bandha ho).</p>`
    },
    {
      title: 'TRC ↔ RA ↔ SQL translate karna',
      html: `<div class="tablewrap"><table class="t"><tr><th>TRC</th><th>RA</th><th>SQL</th></tr>
<tr><td>t ∈ r ∧ t[A] = 10</td><td>σ<sub>A=10</sub>(r)</td><td>WHERE A = 10</td></tr>
<tr><td>t[A]=10 ∧ t[B]=20</td><td>σ<sub>A=10</sub>(r) ∩ σ<sub>B=20</sub>(r)</td><td>A = 10 AND B = 20</td></tr>
<tr><td>∃v ∃w (⟨u, v⟩ ∈ R ∧ ⟨v, w⟩ ∈ S)</td><td>Π<sub>P</sub>(R ⋈<sub>R.Q=S.X</sub> S)</td><td>JOIN … ON</td></tr>
<tr><td>∀u ∈ s (∃v ∈ r …)</td><td>÷ (division)</td><td>NOT EXISTS (… NOT EXISTS …)</td></tr></table></div>
<p><b>Selectivity estimate</b>: A uniform [0, 500] mein aur 1000 rows → σ<sub>A ≤ 100</sub> ≈ 1000 × 100/500 = 200 rows.</p>`
    }
  ],
  formulas: [
    '{ t | P(t) } = saare t jinke liye P sach.',
    '∃ ≈ join / "kam se kam ek". ∀ ≈ division / "sab". ¬∃ ≈ difference.',
    '∀t (P(t)) ≡ ¬∃t (¬P(t)).',
    'Safe TRC = Safe DRC = Relational Algebra (same power).',
    'σ ko π ke baad tabhi laga sakte ho jab condition ke columns bache hon.'
  ],
  traps: [
    '¬(t ∈ R) jaisa akela negation = unsafe.',
    'Free variable (jo ∃/∀ se bandha nahi) answer mein aata hai, bound wala nahi.',
    '∀ ke andar ⇒ ko ¬A ∨ B ke roop mein padho.',
    'Variable ka "kis table se aaya" (t ∈ teams vs t ∈ players) dhyan se padho, options yahin badalte hain.'
  ],
  questions: []
});
