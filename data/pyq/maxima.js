addPYQ('maxima', {
  trend: `<p><b>Maxima, minima aur optimization ke 14 PYQs (1995–2026)</b>. GATE DA ka <b>favourite</b> calculus topic: DS&amp;AI 2024 (×2), DA 2025 (×2), DA 2026. Zyadatar <b>MSQ</b> (kai statements sahi), toh har option dhyan se check karna padta hai.</p>
<div class="tablewrap"><table class="t">
<tr><th>Pattern</th><th>Kitni baar</th><th>Example PYQs</th></tr>
<tr><td><b>Cubic/quartic: kahan local max/min</b> (MSQ)</td><td>5</td><td><b>DA 2026</b>, <b>DA 2025</b>, <b>DS&amp;AI 2024</b>, CSE 2023, 2008</td></tr>
<tr><td><b>Interval pe global max/min</b> (endpoints!)</td><td>4</td><td>CSE 2012, 2015, 1997, IT 2008</td></tr>
<tr><td><b>Theory: f′ = 0, f″ &gt; 0, convex</b></td><td>2</td><td><b>DA 2025</b>, <b>DS&amp;AI 2024</b></td></tr>
<tr><td>Increasing function / roots ginna</td><td>2</td><td>CSE 2020, 1995</td></tr>
<tr><td>Quadratic ka minimum</td><td>1</td><td>CSE 1995</td></tr>
</table></div>
<div class="remember">Topper ka tareeka: (1) f′ factor karo. (2) f″ har root pe. (3) Interval diya hai toh <b>endpoints pe value</b> zaroor nikaalo. (4) MSQ mein har option ko alag sawal maano.</div>`,
  qs: [
    {
      pyq: 'GATE DA 2026', type: 'msq', level: 'Medium',
      q: `Let f(x) = x³ − 3x² + 2 be a function defined on (−1, 3].<br>Which of the following statements is/are correct?`,
      options: ['f(x) has exactly two roots in [−0.9, 0].', 'f(x) has a minimum at 2 only.', 'f(x) has maximum at 0 only.', 'f(x) has a root at 1.'],
      answer: [1, 3],
      think: ['f′ = 3x(x − 2). Critical 0 aur 2. Interval (−1, 3]: −1 shaamil nahi, 3 shaamil hai.'],
      steps: [
        'f(0) = 2 (local max), f(2) = 8 − 12 + 2 = −2 (local min).',
        'Endpoint 3: f(3) = 27 − 27 + 2 = 2. Toh max value 2 do jagah: x = 0 aur x = 3 → C ✘',
        '−1 pe f → −2 par −1 shaamil nahi → min sirf 2 pe ✔ (B)',
        'f(1) = 1 − 3 + 2 = 0 ✔ (D)',
        'A: (−1, 0) mein f′ &gt; 0 (increasing) → ek hi root ✘',
        'Answer = <b>B, D</b>'
      ],
      trick: 'Bracket dekho: "]" matlab 3 shaamil. Wahi C ko galat banata hai.'
    },
    {
      pyq: 'GATE DA 2025', type: 'msq', level: 'Medium',
      q: `Consider the function f(x) = x³/3 + (7/2)x² + 10x + 133/2, x ∈ [−8, 0]. Which of the following statements is/are correct?`,
      options: ['The maximum value of f is attained at x = −5', 'The minimum value of f is attained at x = −2', 'The maximum value of f is 133/2', 'The minimum value of the derivative of f is attained at x = −7/2'],
      answer: [2, 3],
      think: ['f′ = x² + 7x + 10 = (x + 2)(x + 5). Local points −5, −2. Ab endpoints −8, 0 bhi.'],
      steps: [
        'f(−5) = −125/3 + 87.5 − 50 + 66.5 ≈ 62.33 (local max).',
        'f(−2) = −8/3 + 14 − 20 + 66.5 ≈ 57.83 (local min).',
        'f(0) = 66.5 = 133/2. f(−8) = −512/3 + 224 − 80 + 66.5 ≈ 39.83.',
        'Global max = 133/2 at x = 0 → C ✔, A ✘. Global min at −8 → B ✘.',
        "f′ = x² + 7x + 10 parabola, min at x = −7/2 ✔ (D)",
        'Answer = <b>C, D</b>'
      ],
      trick: 'Local max ≠ global max. Endpoint ne baazi maar li.'
    },
    {
      pyq: 'GATE DA 2025', type: 'msq', level: 'Medium',
      q: `Let f : ℝ → ℝ be a twice-differentiable function and suppose its second derivative satisfies f″(x) &gt; 0 for all x ∈ ℝ. Which of the following statements is/are ALWAYS correct?`,
      options: ['f has a local minima', 'There does not exist x and y, x ≠ y, such that f′(x) = f′(y) = 0', 'f has at most one global minimum', 'f has at most one local minimum'],
      answer: [1, 2, 3],
      think: ['f″ &gt; 0 → f′ strictly badhta hai. Ek strictly badhta function 0 ko ek hi baar chhoo sakta hai.'],
      steps: ['A: eˣ ka f″ &gt; 0 par koi minimum nahi ✘', 'B: f′ strictly increasing → do jagah 0 nahi ✔', 'C, D: f′ = 0 max ek jagah → max ek local min, wahi global ✔', 'Answer = <b>B, C, D</b>'],
      trick: '"Always" wale sawal mein ek counter-example (eˣ) dhoondho.'
    },
    {
      pyq: 'GATE DS&AI 2024', type: 'msq', level: 'Medium',
      q: `Consider the function f : ℝ → ℝ where ℝ is the set of all real numbers.<br>f(x) = x⁴/4 − 2x³/3 − 3x²/2 + 1<br>Which of the following statements is/are TRUE?`,
      options: ['x = 0 is a local maximum of f', 'x = 3 is a local minimum of f', 'x = −1 is a local maximum of f', 'x = 0 is a local minimum of f'],
      answer: [0, 1],
      think: ['f′ = x³ − 2x² − 3x = x(x − 3)(x + 1). f″ = 3x² − 4x − 3.'],
      steps: ['x = 0: f″ = −3 &lt; 0 → max ✔ (A), D ✘', 'x = 3: f″ = 27 − 12 − 3 = 12 &gt; 0 → min ✔ (B)', 'x = −1: f″ = 3 + 4 − 3 = 4 &gt; 0 → min, max nahi ✘ (C)', 'Answer = <b>A, B</b>'],
      trick: 'Quartic (x⁴ positive) mein pattern: min, max, min. Beech wala (0) max.'
    },
    {
      pyq: 'GATE DS&AI 2024', type: 'mcq', level: 'Easy',
      q: `For any twice differentiable function f : ℝ → ℝ, if at some x* ∈ ℝ, f′(x*) = 0 and f″(x*) &gt; 0, then the function f necessarily has a ____ at x = x*.<br>Note: ℝ denotes the set of real numbers.`,
      options: ['local minimum', 'global minimum', 'local maximum', 'global maximum'],
      answer: 0,
      think: ['Second derivative test sirf aas-paas ki baat batata hai.'],
      steps: ['Slope 0 aur upar mud raha → <b>local</b> minimum. Global ke liye poora function dekhna padega.', 'Answer = <b>A</b>'],
      trick: '"Necessarily" = sirf local.'
    },
    {
      pyq: 'GATE CSE 2023', type: 'msq', level: 'Easy',
      q: `Let f(x) = x³ + 15x² − 33x − 36 be a real-valued function.<br>Which of the following statements is/are TRUE?`,
      options: ['f(x) does not have a local maximum.', 'f(x) has a local maximum.', 'f(x) does not have a local minimum.', 'f(x) has a local minimum.'],
      answer: [1, 3],
      think: ['f′ ke do alag real roots → ek max, ek min.'],
      steps: ['f′ = 3x² + 30x − 33 = 3(x + 11)(x − 1).', 'f″ = 6x + 30: −11 pe −36 (max), 1 pe 36 (min).', 'Answer = <b>B, D</b>'],
      trick: 'Cubic ke f′ ka discriminant &gt; 0 → dono milenge.'
    },
    {
      pyq: 'GATE CSE 2020', type: 'mcq', level: 'Easy',
      q: `Consider the functions<br>I. e<sup>−x</sup><br>II. x² − sin x<br>III. √(x³ + 1)<br>Which of the above functions is/are increasing everywhere in [0, 1]?`,
      options: ['III only', 'II only', 'II and III only', 'I and III only'],
      answer: 0,
      think: ['Har ek ka derivative [0, 1] pe sign.'],
      steps: ['I: −e<sup>−x</sup> &lt; 0 → ghatta ✘', 'II: 2x − cos x, x = 0 pe −1 &lt; 0 → shuru mein ghatta ✘', 'III: 3x²/(2√(x³ + 1)) ≥ 0 → badhta ✔', 'Answer = <b>A</b>'],
      trick: 'Endpoint 0 pe derivative check karna kaafi tha II ko kaatne ke liye.'
    },
    {
      pyq: 'GATE CSE 2015 Set 2', type: 'mcq', level: 'Easy',
      q: `Consider a function f(x) = 1 − |x| on −1 ≤ x ≤ 1. The value of x at which the function attains a maximum, and the maximum value of the function are:`,
      options: ['0, −1', '−1, 0', '0, 1', '−1, 2'],
      answer: 2,
      think: ['|x| sabse chhota 0 pe.'],
      steps: ['x = 0 pe f = 1 → <b>C</b>'],
      trick: 'Corner pe bhi max ho sakta hai. Derivative ki zarurat nahi.'
    },
    {
      pyq: 'GATE CSE 2012', type: 'mcq', level: 'Medium',
      q: `Consider the function f(x) = sin(x) in the interval x ∈ [π/4, 7π/4]. The number and location(s) of the local minima of this function are`,
      options: ['One, at π/2', 'One, at 3π/2', 'Two, at π/2 and 3π/2', 'Two, at π/4 and 3π/2'],
      answer: 3,
      think: ['Andar: sin ka min 3π/2 pe. Endpoints bhi local extremum ho sakte hain.'],
      steps: ['3π/2: sin = −1, local min.', 'π/4 pe sin badh raha hai (π/2 ki taraf) → π/4 apne aas-paas sabse chhota → local min.', '7π/4 pe sin badh raha hai (3π/2 ke baad) → wahan local max.', 'Answer = <b>D</b>'],
      trick: 'Closed interval mein endpoint ko bhi local extremum gino, agar wahan se function ek taraf hi jaata hai.'
    },
    {
      pyq: 'GATE CSE 2008', type: 'mcq', level: 'Medium',
      q: `A point on a curve is said to be an extremum if it is a local minimum or a local maximum. The number of distinct extrema for the curve 3x⁴ − 16x³ + 24x² + 37 is`,
      options: ['0', '1', '2', '3'],
      answer: 1,
      think: ['f′ factor karo aur dekho sign kahan badalta hai.'],
      steps: ['f′ = 12x³ − 48x² + 48x = 12x(x − 2)².', 'x = 0 pe sign − se + → min.', 'x = 2 pe (x − 2)² → sign nahi badla → extremum nahi.', 'Answer = <b>1</b> → B'],
      trick: 'Double root = no extremum.'
    },
    {
      pyq: 'GATE CSE 1997', type: 'mcq', level: 'Easy',
      q: `What is the maximum value of the function f(x) = 2x² − 2x + 6 in the interval [0, 2]?`,
      options: ['6', '10', '12', '5.5'],
      answer: 1,
      think: ['Upar khulne wali parabola → max endpoint pe.'],
      steps: ['Vertex x = 1/2 pe min (5.5).', 'f(0) = 6, f(2) = 8 − 4 + 6 = 10.', 'Max = <b>10</b> → B'],
      trick: '5.5 min hai, jaal option.'
    },
    {
      pyq: 'GATE CSE 1995', type: 'nat', level: 'Easy',
      q: `Find the minimum value of 3 − 4x + 2x².`,
      answer: 1,
      think: ['Parabola, vertex x = −b/2a.'],
      steps: ['x = 4/4 = 1. f(1) = 3 − 4 + 2 = <b>1</b>'],
      trick: 'Square complete: 2(x − 1)² + 1.'
    },
    {
      pyq: 'GATE CSE 1995', type: 'mcq', level: 'Easy',
      q: `In the interval [0, π] the equation x = cos x has`,
      options: ['No solution', 'Exactly one solution', 'Exactly two solutions', 'An infinite number of solutions'],
      answer: 1,
      think: ['g(x) = x − cos x. Sign aur monotonic.'],
      steps: ['g(0) = −1, g(π) = π + 1 &gt; 0 → kam se kam ek root.', "g′ = 1 + sin x ≥ 0 → badhta → ek hi.", 'Answer = <b>B</b>'],
      trick: 'IVT se "hai", monotonic se "ek hi".'
    },
    {
      pyq: 'GATE IT 2008', type: 'mcq', level: 'Medium',
      q: `If f(x) is defined as follows, what is the minimum value of f(x) for x ∈ (0, 2]?<br>f(x) = 25/(8x) when x ≤ 3/2; x + 1/x otherwise`,
      options: ['2', '2 1/12', '2 1/6', '2 1/2'],
      answer: 1,
      think: ['Har tukde ka min alag.'],
      steps: ['(0, 3/2]: 25/(8x) ghatta hai → min x = 3/2 pe = 25/12 = 2 1/12.', '(3/2, 2]: x + 1/x badhta hai (x &gt; 1) → 3/2 ke paas 3/2 + 2/3 = 13/6, usse bada.', 'Min = <b>2 1/12</b> → B'],
      trick: 'x + 1/x ka min 2 (x = 1 pe), par x = 1 is tukde mein hai hi nahi. Option A jaal.'
    }
  ]
});
