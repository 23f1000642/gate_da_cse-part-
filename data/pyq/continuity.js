addPYQ('continuity', {
  trend: `<p><b>Continuity, differentiability aur derivatives ke 20 PYQs (1996–2026)</b>. GATE DA: DS&amp;AI 2024, DA 2025 (×2). CSE 2026 mein akele 3 sawal. Sabse common: <b>piecewise function ko continuous/differentiable banao</b>.</p>
<div class="tablewrap"><table class="t">
<tr><th>Pattern</th><th>Kitni baar</th><th>Example PYQs</th></tr>
<tr><td><b>Piecewise: constants nikaalo / check karo</b></td><td>5</td><td><b>DS&amp;AI 2024</b>, CSE 2026, 2025, 2013, 1996 (formula)</td></tr>
<tr><td><b>|x|, max{…}: kahan differentiable nahi</b></td><td>5</td><td>CSE 2026, 2024, 2007, 1998, ME 2010</td></tr>
<tr><td><b>IVT / Rolle / MVT</b></td><td>3</td><td>CSE 2021, 2014 (×2)</td></tr>
<tr><td><b>Derivative rules, Taylor, combinations</b></td><td>5</td><td><b>DA 2025 (×2)</b>, CSE 2017, 2016, 2014</td></tr>
<tr><td>Tricky: discontinuity ginna, unbounded</td><td>2</td><td>CSE 2026, 2015</td></tr>
</table></div>
<div class="remember">Topper ka tareeka (piecewise): jod pe <b>do equations</b> likho: (1) dono formulas ki value barabar, (2) dono ke derivative barabar. Do unknown, do equations, khatam.</div>`,
  qs: [
    {
      pyq: 'GATE DA 2025', type: 'msq', level: 'Medium',
      q: `Consider two functions f : ℝ → ℝ and g : ℝ → (1, ∞). Both functions are differentiable at a point c. Which of the following functions is/are ALWAYS differentiable at c? The symbol · denotes product and the symbol ∘ denotes composition of functions.`,
      options: ['f ± g', 'f · g', 'f / g', 'f ∘ g + g ∘ f'],
      answer: [0, 1, 2],
      think: ['Har combination ka rule yaad karo, aur dekho kya extra shart chahiye.'],
      steps: ['A, B: sum aur product hamesha differentiable ✔', 'C: g &gt; 1, kabhi zero nahi → quotient theek ✔', 'D: f(g(c)) ke liye f ko g(c) pe differentiable chahiye. Sirf c pe pata hai → hamesha nahi ✘', 'Answer = <b>A, B, C</b>'],
      trick: 'g ka range (1, ∞) isliye diya taaki divide by zero ka dar na rahe.'
    },
    {
      pyq: 'GATE DA 2025', type: 'mcq', level: 'Easy',
      q: `Let f(x) = (eˣ − e⁻ˣ)/2, x ∈ ℝ. Let f<sup>(k)</sup>(a) denote the k<sup>th</sup> derivative of f evaluated at a. What is the value of f<sup>(10)</sup>(0)? (Note: ! denotes factorial)`,
      options: ['0', '1', '1/10!', '2/10!'],
      answer: 0,
      think: ['Ye sinh x hai. Derivatives ghoomte hain: sinh → cosh → sinh → …'],
      steps: ['Even derivative (2, 4, …, 10) = sinh x.', 'sinh 0 = (1 − 1)/2 = <b>0</b> → A'],
      trick: 'Taylor se: sinh x mein sirf odd powers. x¹⁰ ka coefficient 0 → f⁽¹⁰⁾(0) = 0.'
    },
    {
      pyq: 'GATE DS&AI 2024', type: 'mcq', level: 'Medium',
      q: `Let f : ℝ → ℝ be a function.<br>f(x) = −x if x &lt; −2; ax² + bx + c if x ∈ [−2, 2]; x if x &gt; 2.<br>Which ONE of the following choices gives the values of a, b, c that make the function f continuous and differentiable?`,
      options: ['a = 1/4, b = 0, c = 1', 'a = 1/2, b = 0, c = 0', 'a = 0, b = 0, c = 0', 'a = 1, b = 1, c = −4'],
      answer: 0,
      think: ['Do jod (−2 aur 2), har jod pe value aur slope. Slope wali equations pehle, woh aasaan hain.'],
      steps: ['Slope at −2: −1 = 2a(−2) + b → −4a + b = −1.', 'Slope at 2: 1 = 4a + b.', 'Jodo: 2b = 0 → b = 0, a = 1/4.', 'Value at 2: 4a + 2b + c = 2 → 1 + c = 2 → c = 1.', 'Answer = <b>A</b>'],
      trick: 'Options mein daal ke bhi dekh sakte ho: sirf A mein dono slope match.'
    },
    {
      pyq: 'GATE CSE 2026 Set 1', type: 'nat', level: 'Medium',
      q: `Consider the function f : ℝ → ℝ defined as follows:<br>f(x) = c₁eˣ − c₂ log<sub>e</sub>(1/x) if x &gt; 0; 3 otherwise<br>where c₁, c₂ ∈ ℝ.<br>If f is continuous at x = 0, then c₁ + c₂ = ____. (answer in integer)`,
      answer: 3,
      think: ['−log(1/x) = log x. x → 0⁺ pe log x → −∞. Limit finite chahiye toh?'],
      steps: ['x &gt; 0: f = c₁eˣ + c₂ ln x.', 'c₂ ≠ 0 → limit ±∞, kabhi 3 nahi. Toh c₂ = 0.', 'c₁ e⁰ = c₁ = 3.', 'c₁ + c₂ = <b>3</b>'],
      trick: 'Jo term infinity ki taraf bhaage, uska coefficient zero karna padta hai.'
    },
    {
      pyq: 'GATE CSE 2026 Set 1', type: 'msq', level: 'Hard',
      q: `Let f : ℝ → ℝ be defined as follows:<br>f(x) = (|x|/2 − x)(x − |x|/2)<br>Which of the following statements is/are true?`,
      options: ['f has a local maximum', 'f has a local minimum', 'f′ is continuous over ℝ', 'f′ is not differentiable over ℝ'],
      answer: [0, 2, 3],
      think: ['|x| hatao: x ≥ 0 aur x &lt; 0 alag likho.'],
      steps: [
        'x ≥ 0: (x/2 − x)(x − x/2) = (−x/2)(x/2) = −x²/4.',
        'x &lt; 0: (−x/2 − x)(x + x/2) = (−3x/2)(3x/2) = −9x²/4.',
        'f ≤ 0, f(0) = 0 → x = 0 pe local max ✔. Min nahi (neeche jaata rehta hai).',
        "f′ = −x/2 (x ≥ 0), −9x/2 (x &lt; 0): dono 0 pe 0 → continuous ✔",
        "f″ = −1/2 aur −9/2: alag → f′ x = 0 pe differentiable nahi ✔",
        'Answer = <b>A, C, D</b>'
      ],
      trick: 'Do ulti parabolas 0 pe judi hain. Shape "∩" jaisa, par dono taraf ki golai alag.'
    },
    {
      pyq: 'GATE CSE 2026 Set 2', type: 'nat', level: 'Hard',
      q: `Consider a function f : (0, 1) → {0, 1} defined as follows.<br>For a real number r ∈ (0, 1), f(r) = 1 if the second digit after the decimal point in r is one of the four digits 2, 3, 6 and 7. Otherwise, f(r) is equal to 0.<br>The number of points in (0, 1) at which f is discontinuous is ____. (answer in integer)`,
      answer: 40,
      think: ['Doosra digit 0.01 ke har kadam pe badalta hai. f tabhi toot-ta hai jab digit set ke andar se bahar (ya ulta) jaaye.'],
      steps: [
        'Doosre digit 0–9 ke liye f: 0 0 1 1 0 0 1 1 0 0.',
        'Badlaav: 1→2 (0→1), 3→4 (1→0), 5→6 (0→1), 7→8 (1→0) → har pehle digit ke liye 4 jagah.',
        '9 → agla 0: dono 0, koi jump nahi.',
        'Pehla digit 0–9 → 10 × 4 = <b>40</b>'
      ],
      trick: 'Ek block (0.a0 se 0.a9) ka pattern nikaalo, phir 10 se guna.'
    },
    {
      pyq: 'GATE CSE 2025 Set 1', type: 'nat', level: 'Easy',
      q: `Consider the given function f(x).<br>f(x) = ax + b for x &lt; 1; x³ + x² + 1 for x ≥ 1<br>If the function is differentiable everywhere, the value of b must be ____. (rounded off to one decimal place)`,
      answer: [-2.1, -1.9],
      think: ['Jod x = 1 pe: value aur slope.'],
      steps: ['Slope: a = 3(1)² + 2(1) = 5.', 'Value: a + b = 1 + 1 + 1 = 3 → b = 3 − 5 = <b>−2</b>'],
      trick: 'Pehle slope, usse a, phir value se b.'
    },
    {
      pyq: 'GATE CSE 2024 Set 1', type: 'mcq', level: 'Easy',
      q: `Let f : ℝ → ℝ be a function such that f(x) = max{x, x³}, x ∈ ℝ, where ℝ is the set of all real numbers. The set of all points where f(x) is NOT differentiable is`,
      options: ['{−1, 1, 2}', '{−2, −1, 1}', '{0, 1}', '{−1, 0, 1}'],
      answer: 3,
      think: ['max badalta hai jahan x = x³. Wahan slopes alag hain toh corner.'],
      steps: ['x³ = x → x(x² − 1) = 0 → x = −1, 0, 1.', 'Slopes: x ka 1, x³ ka 3x². −1 pe 1 vs 3, 0 pe 1 vs 0, 1 pe 1 vs 3 → teeno pe alag.', 'Answer = <b>D</b>'],
      trick: 'Crossing points pe slope barabar ho toh corner nahi banta. Yahan teeno pe alag.'
    },
    {
      pyq: 'GATE CSE 2021 Set 2', type: 'nat', level: 'Easy',
      q: `Suppose that f : ℝ → ℝ is a continuous function on the interval [−3, 3] and a differentiable function in the interval (−3, 3) such that for every x in the interval, f′(x) ≤ 2. If f(−3) = 7, then f(3) is at most ____`,
      answer: 19,
      think: ['MVT: total badhat = slope × distance. Slope max 2.'],
      steps: ['f(3) − f(−3) = f′(c) × 6 ≤ 12.', 'f(3) ≤ 7 + 12 = <b>19</b>'],
      trick: 'Speed max 2, time 6 → max 12 aage.'
    },
    {
      pyq: 'GATE CSE 2017 Set 2', type: 'mcq', level: 'Medium',
      q: `If f(x) = R sin(πx/2) + S, f′(1/2) = √2 and ∫<sub>0</sub><sup>1</sup> f(x)dx = 2R/π, then the constants R and S are`,
      options: ['2/π and 16/π', '2/π and 0', '4/π and 0', '4/π and 16/π'],
      answer: 2,
      think: ['Derivative wali shart se R, integral wali se S.'],
      steps: ['f′ = R(π/2) cos(πx/2). x = 1/2: R(π/2)(1/√2) = √2 → R = 4/π.', '∫₀¹ R sin(πx/2) dx = R · 2/π. Plus ∫ S = S. Total 2R/π + S = 2R/π → S = 0.', 'Answer = <b>C</b>'],
      trick: 'Integral wali shart se S = 0 turant mil jaata hai. Phir derivative se R.'
    },
    {
      pyq: 'GATE CSE 2016 Set 2', type: 'nat', level: 'Medium',
      q: `Let f(x) be a polynomial and g(x) = f′(x) be its derivative. If the degree of (f(x) + f(−x)) is 10, then the degree of (g(x) − g(−x)) is ____.`,
      answer: 9,
      think: ['f(x) + f(−x) ka derivative kya hai?'],
      steps: ['d/dx [f(x) + f(−x)] = f′(x) − f′(−x) = g(x) − g(−x).', 'Degree 10 ka derivative → degree <b>9</b>'],
      trick: 'f(x) + f(−x) sirf even powers rakhta hai (x¹⁰ sabse badi). Uska derivative odd powers, x⁹.'
    },
    {
      pyq: 'GATE CSE 2015 Set 2', type: 'mcq', level: 'Medium',
      q: `Let f(x) = x<sup>−(1/3)</sup> and A denote the area of region bounded by f(x) and the X-axis, when x varies from −1 to 1. Which of the following statements is/are TRUE?<br>I. f is continuous in [−1, 1]<br>II. f is not bounded in [−1, 1]<br>III. A is nonzero and finite`,
      options: ['II only', 'III only', 'II and III only', 'I, II and III'],
      answer: 2,
      think: ['x = 0 pe 1/x<sup>1/3</sup> = 1/0. Wahan kya hota hai?'],
      steps: ['I: x = 0 pe defined nahi → continuous nahi ✘', 'II: 0 ke paas → ±∞ → unbounded ✔', 'III: ∫₀¹ x<sup>−1/3</sup> dx = (3/2)x<sup>2/3</sup> = 3/2. Dono taraf area = 3, finite ✔', 'Answer = <b>C</b>'],
      trick: 'Function infinity tak jaaye phir bhi area finite ho sakta hai, agar power −1 se bada ho.'
    },
    {
      pyq: 'GATE CSE 2014 Set 1', type: 'mcq', level: 'Medium',
      q: `A function f(x) is continuous in the interval [0, 2]. It is known that f(0) = f(2) = −1 and f(1) = 1. Which one of the following statements must be true?`,
      options: ['There exists a y in the interval (0, 1) such that f(y) = f(y + 1)', 'For every y in the interval (0, 1), f(y) = f(2 − y)', 'The maximum value of the function in the interval (0, 2) is 1', 'There exists a y in the interval (0, 1) such that f(y) = −f(2 − y)'],
      answer: 0,
      think: ['g(y) = f(y) − f(y + 1) banao aur IVT.'],
      steps: ['g(0) = f(0) − f(1) = −2. g(1) = f(1) − f(2) = 2.', 'g continuous, sign badla → kisi y ∈ (0, 1) pe g = 0 → f(y) = f(y + 1).', 'Answer = <b>A</b>'],
      trick: '"Must be true" = sirf wahi jo theorem se pakka ho. B, C, D ke liye ulta example ban sakta hai.'
    },
    {
      pyq: 'GATE CSE 2014 Set 1', type: 'nat', level: 'Easy',
      q: `The function f(x) = x sin x satisfies the following equation:<br>f″(x) + f(x) + t cos x = 0<br>The value of t is ____.`,
      answer: -2,
      think: ['Do baar differentiate karo.'],
      steps: ["f′ = sin x + x cos x.", "f″ = cos x + cos x − x sin x = 2cos x − x sin x.", "f″ + f = 2 cos x → 2cos x + t cos x = 0 → t = <b>−2</b>"],
      trick: 'x sin x wale terms cancel hone hi the, warna equation sab x ke liye sach nahi hoti.'
    },
    {
      pyq: 'GATE CSE 2014 Set 1', type: 'mcq', level: 'Medium',
      q: `Let the function<br>f(θ) = det | sin θ, cos θ, tan θ ; sin(π/6), cos(π/6), tan(π/6) ; sin(π/3), cos(π/3), tan(π/3) |<br>where θ ∈ [π/6, π/3] and f′(θ) denote the derivative of f with respect to θ. Which of the following statements is/are TRUE?<br>I. There exists θ ∈ (π/6, π/3) such that f′(θ) = 0<br>II. There exists θ ∈ (π/6, π/3) such that f′(θ) ≠ 0`,
      options: ['I only', 'II only', 'Both I and II', 'Neither I nor II'],
      answer: 2,
      think: ['θ = π/6 daalo: pehli do rows same → det 0. θ = π/3: pehli aur teesri same → 0. Rolle!'],
      steps: ['f(π/6) = f(π/3) = 0, f continuous aur differentiable → Rolle → f′ = 0 kahin ✔ (I)', 'f constant nahi hai (sin, cos, tan ka mix), toh f′ kahin non-zero ✔ (II)', 'Answer = <b>C</b>'],
      trick: 'Determinant mein variable row kisi fixed row jaisi ban jaaye toh 0. Endpoints pe barabar = Rolle ka ishara.'
    },
    {
      pyq: 'GATE CSE 2013', type: 'mcq', level: 'Easy',
      q: `Which one of the following functions is continuous at x = 3?`,
      options: ['f(x) = 2 if x = 3; x − 1 if x &gt; 3; (x + 3)/3 if x &lt; 3', 'f(x) = 4 if x = 3; 8 − x if x ≠ 3', 'f(x) = x + 3 if x ≤ 3; x − 4 if x &gt; 3', 'f(x) = 1/(x³ − 27) if x ≠ 3'],
      answer: 0,
      think: ['Har option mein left, right aur f(3).'],
      steps: ['A: right 2, left 6/3 = 2, f(3) = 2 ✔', 'B: limit 5, f(3) = 4 ✘', 'C: left 6, right −1 ✘', 'D: 3 pe defined nahi ✘', 'Answer = <b>A</b>'],
      trick: 'Teen numbers likho, teeno same → continuous.'
    },
    {
      pyq: 'GATE CSE 2007', type: 'mcq', level: 'Easy',
      q: `Consider the following two statements about the function f(x) = |x|:<br>P. f(x) is continuous for all real values of x.<br>Q. f(x) is differentiable for all real values of x.<br>Which of the following is TRUE?`,
      options: ['P is true and Q is false.', 'P is false and Q is true.', 'Both P and Q are true.', 'Both P and Q are false.'],
      answer: 0,
      think: ['V shape: toota nahi, par nukeela.'],
      steps: ['Continuous ✔. x = 0 pe left slope −1, right +1 → differentiable nahi.', 'Answer = <b>A</b>'],
      trick: '|x| = continuous, not differentiable at 0. Ratt lo.'
    },
    {
      pyq: 'GATE ME 2010', type: 'mcq', level: 'Easy',
      q: `The function y = |2 − 3x|`,
      options: ['is continuous ∀x ∈ ℝ and differentiable ∀x ∈ ℝ', 'is continuous ∀x ∈ ℝ and differentiable ∀x ∈ ℝ except at x = 3/2', 'is continuous ∀x ∈ ℝ and differentiable ∀x ∈ ℝ except at x = 2/3', 'is continuous ∀x ∈ ℝ except x = 3 and differentiable ∀x ∈ ℝ'],
      answer: 2,
      think: ['|andar| ka corner wahan jahan andar = 0.'],
      steps: ['2 − 3x = 0 → x = 2/3.', 'Answer = <b>C</b>'],
      trick: 'B wala 3/2 jaal hai (ulta divide).'
    },
    {
      pyq: 'GATE CSE 1998', type: 'mcq', level: 'Easy',
      q: `Consider the function y = |x| in the interval [−1, 1]. In this interval, the function is`,
      options: ['continuous and differentiable', 'continuous but not differentiable', 'differentiable but not continuous', 'neither continuous nor differentiable'],
      answer: 1,
      think: ['x = 0 interval ke andar hai.'],
      steps: ['0 pe corner → <b>B</b>'],
      trick: 'C kabhi sahi nahi hota: differentiable ⇒ continuous.'
    },
    {
      pyq: 'GATE CSE 1996', type: 'mcq', level: 'Easy',
      q: `The formula used to compute an approximation for the second derivative of a function f at a point x₀ is`,
      options: ['[f(x₀ + h) + f(x₀ − h)]/2', '[f(x₀ + h) − f(x₀ − h)]/(2h)', '[f(x₀ + h) + 2f(x₀) + f(x₀ − h)]/h²', '[f(x₀ + h) − 2f(x₀) + f(x₀ − h)]/h²'],
      answer: 3,
      think: ['Taylor: f(x₀ ± h) = f ± hf′ + h²f″/2. Dono jodo.'],
      steps: ['f(x₀ + h) + f(x₀ − h) = 2f(x₀) + h²f″(x₀).', 'f″ ≈ [f(x₀ + h) − 2f(x₀) + f(x₀ − h)]/h² → <b>D</b>'],
      trick: 'B first derivative ka formula hai. Second mein "1, −2, 1" pattern.'
    }
  ]
});
