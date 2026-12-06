addTopic({
  id: 'continuity', subject: 'calc', order: 202, group: 'Calculus: Basics', emoji: '📈',
  title: 'Continuity, Differentiability aur Taylor Series',
  tagline: 'Pencil uthaye bina graph banao = continuous. Nok (corner) nahi = differentiable',
  story: `<p>Beta, kaagaz pe ek line kheencho. Agar beech mein pencil uthaani padi (graph toota), toh function <b>continuous nahi</b>. Agar bina uthaye ban gaya, continuous hai.</p>
  <p>Ab socho tum graph pe cycle chala rahe ho. Smooth road pe aaram se chalti hai. Par agar road pe ek nukeela mod (corner) hai, jaise |x| ka V shape, toh wahan handle jhatke se mudega. Wahan <b>slope ek nahi</b>, isliye derivative nahi. Ye hai <b>differentiable nahi</b>.</p>
  <div class="diagram"><svg viewBox="0 0 360 150"><line x1="20" y1="130" x2="340" y2="130" class="ln"/><line x1="180" y1="10" x2="180" y2="140" class="ln"/><polyline points="60,20 180,130 300,20" fill="none" stroke="#e8590c" stroke-width="3"/><circle cx="180" cy="130" r="6" fill="#c92a2a"/><text x="196" y="122" font-size="13" font-weight="700" fill="#c92a2a">corner: continuous, par differentiable nahi</text><text x="40" y="18" font-size="14" font-weight="700">y = |x|</text></svg><div class="cap">|x| ka graph: x = 0 pe toota nahi, par nukeela hai</div></div>`,
  sections: [
    {
      title: 'Continuity ki teen shartein',
      html: `<p>f, x = a pe continuous hai agar:</p>
<ol><li>f(a) defined hai.</li><li>Left limit = right limit (dono taraf se ek hi jagah pahuncho).</li><li>Woh limit = f(a).</li></ol>
<div class="remember">Piecewise function mein sirf <b>jod (boundary)</b> pe check karo. Baaki jagah polynomial, eˣ, sin sab continuous hote hain.</div>
<p><b>Example</b>: f(x) = 2 (x = 3), x − 1 (x &gt; 3), (x + 3)/3 (x &lt; 3). Right: 3 − 1 = 2. Left: 6/3 = 2. f(3) = 2. Teeno barabar → continuous.</p>
<p>ln x jab x → 0⁺ toh −∞ jaata hai. Agar formula mein c · ln x hai aur limit finite chahiye, toh c = 0 hona padega.</p>`
    },
    {
      title: 'Differentiability: left slope = right slope',
      html: `<p>f′(a) exist karta hai jab left se aane wala slope aur right se aane wala slope barabar hon.</p>
<ul><li>Differentiable ⇒ continuous (hamesha). Ulta zaruri nahi (|x|).</li>
<li>Piecewise function differentiable banana ho toh jod pe <b>do shartein</b>: values barabar (continuity) aur derivatives barabar.</li>
<li>|g(x)| wahan non-differentiable ho sakta hai jahan g(x) = 0 aur g sign badle. |2 − 3x| → x = 2/3.</li>
<li>max{f, g} ya min{f, g} wahan nukeela ho sakta hai jahan f = g aur dono ke slope alag. max{x, x³}: x = x³ → x = −1, 0, 1.</li></ul>
<p><b>Example</b>: ax + b (x &lt; 1), x³ + x² + 1 (x ≥ 1). Value: a + b = 3. Slope: a = 3 + 2 = 5. Toh b = −2.</p>`
    },
    {
      title: 'Kaunse combinations differentiable rehte hain',
      html: `<p>f aur g dono c pe differentiable hain toh:</p>
<ul><li>f ± g, f · g: haan.</li><li>f / g: haan, agar g(c) ≠ 0.</li>
<li>f ∘ g (yaani f(g(x))): tab, jab f, <b>g(c)</b> pe differentiable ho. Sirf "f c pe differentiable" kaafi nahi.</li></ul>
<div class="kid">Composition mein andar wala function bahar wale ko nayi jagah bhejta hai. Bahar wala wahan theek hai ya nahi, ye pata hona chahiye.</div>`
    },
    {
      title: 'Teen bade theorems (IVT, Rolle, MVT)',
      html: `<div class="tablewrap"><table class="t"><tr><th>Theorem</th><th>Shart</th><th>Kya milta hai</th></tr>
<tr><td><b>Intermediate Value</b></td><td>f continuous [a, b] pe</td><td>f(a) aur f(b) ke beech ki har value kahin na kahin aayegi. Sign badla → root hai.</td></tr>
<tr><td><b>Rolle</b></td><td>continuous [a, b], differentiable (a, b), f(a) = f(b)</td><td>Koi c jahan f′(c) = 0</td></tr>
<tr><td><b>Mean Value (MVT)</b></td><td>continuous [a, b], differentiable (a, b)</td><td>Koi c jahan f′(c) = (f(b) − f(a))/(b − a)</td></tr></table></div>
<p><b>MVT trick</b>: f′ ≤ 2 hamesha, f(−3) = 7 → f(3) ≤ 7 + 2 × 6 = 19.</p>
<p><b>IVT trick</b>: "koi y jahan f(y) = f(y + 1)" → g(y) = f(y) − f(y + 1) banao. g ka sign badla → g = 0 kahin.</p>`
    },
    {
      title: 'Derivative ke niyam (jaldi wale)',
      html: `<ul><li>(xⁿ)′ = n xⁿ⁻¹, (eˣ)′ = eˣ, (ln x)′ = 1/x, (sin x)′ = cos x, (cos x)′ = −sin x.</li>
<li>Product: (uv)′ = u′v + uv′. Chain: f(g(x))′ = f′(g(x)) · g′(x).</li>
<li><b>Even/odd</b>: even function ka derivative odd, odd ka even. f(x) + f(−x) even hai (degree 10), uska derivative g(x) − g(−x) odd hai (degree 9).</li>
<li>sinh x = (eˣ − e⁻ˣ)/2: derivative cosh, phir sinh. Toh even number (2, 4, …, 10) ke derivative = sinh → x = 0 pe 0.</li>
<li>Second derivative ka numerical formula: f″(x₀) ≈ [f(x₀ + h) − 2f(x₀) + f(x₀ − h)]/h².</li></ul>`
    },
    {
      title: 'Taylor series (DA syllabus mein seedha likha hai)',
      html: `<p>Kisi bhi smooth function ko point a ke paas polynomial se likh sakte hain:</p>
<p><b>f(x) = f(a) + f′(a)(x − a) + f″(a)(x − a)²/2! + f‴(a)(x − a)³/3! + …</b></p>
<p>a = 0 ho toh ise Maclaurin kehte hain. Ulta bhi kaam aata hai: <b>coefficient of xᵏ = f⁽ᵏ⁾(0)/k!</b>. Toh f⁽ᵏ⁾(0) = k! × (xᵏ ka coefficient).</p>
<p><b>Example</b>: sinh x = x + x³/3! + x⁵/5! + … Isme x¹⁰ hai hi nahi → f⁽¹⁰⁾(0) = 0.</p>
<div class="remember">Sirf pehle do term: f(x) ≈ f(a) + f′(a)(x − a) = tangent line (linear approximation). Teen term = quadratic approximation, optimization mein yahi kaam aata hai.</div>`
    }
  ],
  formulas: [
    'Continuous at a: lim<sub>x→a⁻</sub> f = lim<sub>x→a⁺</sub> f = f(a)',
    'Differentiable ⇒ continuous (ulta nahi)',
    'MVT: f(b) = f(a) + f′(c)(b − a)',
    'Taylor: f(x) = Σ f⁽ᵏ⁾(a)(x − a)ᵏ / k!',
    'f⁽ᵏ⁾(0) = k! × [xᵏ ka coefficient]',
    'f″(x₀) ≈ [f(x₀+h) − 2f(x₀) + f(x₀−h)]/h²'
  ],
  traps: [
    'Piecewise ko differentiable karna ho toh do equations chahiye: value aur slope dono barabar.',
    '|x| continuous hai. Bahut log "continuous nahi" maar dete hain.',
    'f ∘ g ke liye f ko g(c) pe differentiable chahiye, c pe nahi.',
    'x^(−1/3) x = 0 pe defined hi nahi → continuous nahi, aur bounded bhi nahi.',
    'Open interval (a, b) vs closed [a, b]: theorems ki shartein dhyan se padho.'
  ],
  questions: []
});
