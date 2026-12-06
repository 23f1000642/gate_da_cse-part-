addTopic({
  id: 'maxima', subject: 'calc', order: 203, group: 'Calculus: Optimization', emoji: '⛰️',
  title: 'Maxima, Minima aur Optimization',
  tagline: 'Pahaad ki choti aur ghaati ka talla: f′ = 0 se dhoondho, f″ se pehchano',
  story: `<p>Beta, ek pahaadi raaste pe chal rahe ho. Upar chadhte waqt raasta upar jhuka hai (slope positive). Choti pe pahunche toh ek pal ke liye raasta bilkul seedha (slope zero). Phir utraai (slope negative).</p>
  <p>Ghaati mein ulta: utarte utarte talle pe slope zero, phir chadhaai. Toh <b>choti aur talla dono wahan hain jahan slope = 0</b>. Ab kaun choti hai aur kaun talla, ye "raasta kaise mud raha hai" (second derivative) batata hai. Machine learning mein loss ko minimum karna yahi kaam hai, isliye DA ke liye ye topic bahut zaruri hai.</p>
  <div class="diagram"><svg viewBox="0 0 380 160"><line x1="10" y1="140" x2="370" y2="140" class="ln"/><path d="M20,120 C80,10 120,10 160,70 S240,150 280,100 S340,30 360,40" fill="none" stroke="#1971c2" stroke-width="3"/><circle cx="100" cy="37" r="6" fill="#2f9e44"/><text x="70" y="25" font-size="13" font-weight="700" fill="#2f9e44">local max (f′=0, f″&lt;0)</text><circle cx="225" cy="117" r="6" fill="#c92a2a"/><text x="190" y="152" font-size="13" font-weight="700" fill="#c92a2a">local min (f′=0, f″&gt;0)</text></svg><div class="cap">Choti pe slope zero aur neeche mud raha hai. Talle pe slope zero aur upar mud raha hai.</div></div>`,
  sections: [
    {
      title: 'Critical point dhoondho: f′(x) = 0',
      html: `<ol><li>f′(x) nikaalo, factor karo, = 0 rakho.</li><li>Jahan f′ exist nahi karta (corner, jaise |x| ka 0) woh bhi candidate.</li><li>Har candidate pe test lagao.</li></ol>
<p><b>Example</b>: f = x³ + 15x² − 33x − 36. f′ = 3x² + 30x − 33 = 3(x + 11)(x − 1). Critical points −11 aur 1.</p>`
    },
    {
      title: 'Kaun max, kaun min? Do test',
      html: `<div class="tablewrap"><table class="t"><tr><th>Test</th><th>Max</th><th>Min</th><th>Na max na min</th></tr>
<tr><td><b>Second derivative</b></td><td>f″ &lt; 0</td><td>f″ &gt; 0</td><td>f″ = 0 → first derivative test karo</td></tr>
<tr><td><b>First derivative</b> (sign change)</td><td>+ se −</td><td>− se +</td><td>Sign nahi badla</td></tr></table></div>
<p><b>Example</b>: f′ = 12x(x − 2)². x = 2 pe (x − 2)² hamesha ≥ 0, sign nahi badalta → extremum nahi. Sirf x = 0 pe badalta hai → <b>1</b> extremum.</p>
<div class="remember">Squared factor (x − a)² wala root sign nahi badalta. Wahan max/min nahi hota (inflection jaisa).</div>`
    },
    {
      title: 'Closed interval pe global max/min',
      html: `<p>[a, b] pe sabse badi/chhoti value ke liye <b>teen jagah</b> value nikaalo: critical points, aur dono <b>endpoints</b> a, b. Sabse badi = global max.</p>
<p><b>Example</b>: f = x³/3 + 7x²/2 + 10x + 133/2 on [−8, 0]. Local max −5 pe (62.3), par endpoint 0 pe f = 66.5 → global max 0 pe!</p>
<div class="kid">Pahaad ki choti hamesha sabse oonchi jagah nahi hoti. Kabhi raaste ka aakhri sira hi sabse ooncha hota hai.</div>
<p><b>Open interval</b> (a, b) mein endpoints shaamil nahi, toh wahan max/min "attain" nahi hota. Half-open (−1, 3] mein 3 shaamil hai.</p>`
    },
    {
      title: 'Convex function (f″ &gt; 0): ML ka dost',
      html: `<p>Agar har jagah f″(x) &gt; 0 toh f <b>strictly convex</b> (katori jaisa).</p>
<ul><li>f′ hamesha badhta hai → f′ = 0 <b>zyada se zyada ek baar</b>.</li>
<li>Toh local min ek se zyada nahi, aur jo hai wahi global min.</li>
<li>Par min ho hi, zaruri nahi: eˣ convex hai par uska koi minimum nahi (0 ki taraf jaata hai, chhoota nahi).</li></ul>
<div class="remember">f′(x*) = 0 aur f″(x*) &gt; 0 → <b>local</b> minimum pakka. Global tab, jab function convex ho.</div>`
    },
    {
      title: 'Increasing / decreasing aur roots ginna',
      html: `<ul><li>f′ &gt; 0 poore interval pe → increasing. Ek bhi jagah f′ &lt; 0 → "increasing everywhere" nahi.</li>
<li>Roots ginne ke liye: critical points pe values dekho. Max value &gt; 0 aur min value &lt; 0 → beech mein root (IVT). Increasing hisse mein max ek root.</li>
<li>x = cos x: g = x − cos x, g′ = 1 + sin x ≥ 0 → increasing → ek hi root.</li></ul>`
    },
    {
      title: 'Piecewise aur |x| wale',
      html: `<p>Har tukde ka min alag nikaalo, phir jod (boundary) pe value dekho. Chhota wala answer.</p>
<p><b>Example</b>: 25/(8x) (x ≤ 3/2), x + 1/x (x &gt; 3/2). Pehla ghatta hai → 3/2 pe 25/12. Doosra badhta hai (x &gt; 1 ke baad) → 3/2 ke just baad 13/6 se bada. Min = 25/12 = 2 1/12.</p>
<p>1 − |x| ka max x = 0 pe (value 1). Yahan derivative exist nahi karta, phir bhi max hai. Isliye corners bhi candidate.</p>`
    }
  ],
  formulas: [
    'Critical point: f′(x) = 0 ya f′ exist nahi',
    'f″ &lt; 0 → local max, f″ &gt; 0 → local min',
    'Global on [a, b]: max/min of {f(critical), f(a), f(b)}',
    'f″ &gt; 0 everywhere → at most one local min (= global)',
    'ax² + bx + c ka extremum x = −b/2a pe'
  ],
  traps: [
    'Endpoints check karna bhoolna sabse badi galti hai.',
    'f″ = 0 ka matlab "kuch nahi" nahi. First derivative test karo.',
    'Convex hone se minimum ka hona pakka nahi (eˣ).',
    '(x − a)² factor wale root pe sign nahi badalta.',
    'Open vs closed interval: maximum "attain" hua ya nahi.'
  ],
  questions: []
});
