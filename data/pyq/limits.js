addPYQ('limits', {
  trend: `<p><b>Limits aur series ke 16 PYQs (1993–2026)</b>. GATE DA mein <b>har saal</b>: DS&amp;AI 2024, DA 2025 (×2), DA 2026. Almost sab NAT ya seedhe MCQ, 1–2 marks. Ek baar tricks aa gayi toh ye free marks hain.</p>
<div class="tablewrap"><table class="t">
<tr><th>Pattern</th><th>Kitni baar</th><th>Example PYQs</th></tr>
<tr><td><b>0/0 form</b> (L'Hôpital / factor / series)</td><td>8</td><td><b>DS&amp;AI 2024</b>, <b>DA 2024 sample</b>, CSE 2022, 2021, 2019, 2017, 2016, 1993</td></tr>
<tr><td><b>x → ∞</b>, 1<sup>∞</sup>, ∞<sup>0</sup>, ∞ − ∞</td><td>5</td><td><b>DA 2025</b>, CSE 2015 (×2), 2010, 2008</td></tr>
<tr><td><b>Limit definition se soch</b> (derivative = 0)</td><td>1</td><td><b>DA 2025</b></td></tr>
<tr><td><b>Series ka sum</b></td><td>1</td><td><b>DA 2026</b></td></tr>
<tr><td>Basic sin x / x</td><td>1</td><td>CSE 1995</td></tr>
</table></div>
<div class="remember">Topper ka tareeka: (1) number daalo. (2) 0/0 aaya → derivative le lo (L'Hôpital). (3) √ dikhe → conjugate. (4) power mein variable → log lo. Har sawal 1 minute ka.</div>`,
  qs: [
    {
      pyq: 'GATE DA 2026', type: 'nat', level: 'Easy',
      q: `The value of Σ<sub>i=0</sub><sup>∞</sup> Σ<sub>j=1</sub><sup>∞</sup> 2<sup>−i</sup> 3<sup>−j</sup> is ____. (Answer in integer)`,
      answer: 1,
      think: ['i wala hissa aur j wala hissa alag-alag hain. Toh double sum = do geometric series ka guna.'],
      steps: ['Σ<sub>i=0</sub><sup>∞</sup> (1/2)<sup>i</sup> = 1/(1 − 1/2) = 2.', 'Σ<sub>j=1</sub><sup>∞</sup> (1/3)<sup>j</sup> = (1/3)/(1 − 1/3) = 1/2. (j = 1 se shuru!)', 'Guna = 2 × 1/2 = <b>1</b>'],
      trick: 'Starting index pe nazar. j = 0 se hota toh 3/2 aata aur answer 3.'
    },
    {
      pyq: 'GATE DA 2025', type: 'nat', level: 'Easy',
      q: `lim<sub>t→+∞</sub> √(t² + t) − t = ____ (Round off to one decimal place)`,
      answer: 0.5,
      think: ['∞ − ∞ form, √ ke saath. Conjugate se guna karo.'],
      steps: ['(√(t² + t) − t) × (√(t² + t) + t)/(√(t² + t) + t) = t/(√(t² + t) + t).', 'Upar neeche t se divide: 1/(√(1 + 1/t) + 1) → 1/(1 + 1) = <b>0.5</b>'],
      trick: '√(t² + bt) − t → b/2. Yahan b = 1.'
    },
    {
      pyq: 'GATE DA 2025', type: 'nat', level: 'Medium',
      q: `Let f : ℝ → ℝ be such that |f(x) − f(y)| ≤ (x − y)² for all x, y ∈ ℝ. Then f(1) − f(0) = ____ (Answer in integer)`,
      answer: 0,
      think: ['Dono taraf |x − y| se divide karo aur y → x. Derivative ki definition dikhegi.'],
      steps: ['|f(x) − f(y)|/|x − y| ≤ |x − y|.', 'y → x: |f′(x)| ≤ 0 → f′(x) = 0 har jagah.', 'f constant → f(1) − f(0) = <b>0</b>'],
      trick: 'Jab bound (x − y)² ho, yaani power 1 se zyada, function hamesha constant hota hai.'
    },
    {
      pyq: 'GATE DS&AI 2024', type: 'nat', level: 'Medium',
      q: `Evaluate the following limit:<br>lim<sub>x→0</sub> ln((x² + 1) cos x) / x² = ____`,
      answer: 0.5,
      think: ['log ka guna = log ka jod. Phir chhoti series.'],
      steps: ['ln(x² + 1) + ln(cos x).', 'ln(1 + x²) ≈ x². cos x ≈ 1 − x²/2 → ln(cos x) ≈ −x²/2.', 'Jod ≈ x²/2 → divide by x² = <b>0.5</b>'],
      trick: "L'Hôpital bhi chalega par series 20 second mein khatam."
    },
    {
      pyq: 'GATE DA 2024 Sample Paper', type: 'mcq', level: 'Easy',
      q: `lim<sub>x→2</sub> (√x − √2)/(x − 2)`,
      options: ['0', '√2', '1/(2√2)', '1/√2'],
      answer: 2,
      think: ['0/0. Ye √x ka derivative x = 2 pe hi hai (definition).'],
      steps: ['d/dx √x = 1/(2√x).', 'x = 2: 1/(2√2) → <b>C</b>'],
      trick: '(f(x) − f(a))/(x − a) dikhe → seedha f′(a).'
    },
    {
      pyq: 'GATE CSE 2022', type: 'nat', level: 'Easy',
      q: `The value of the following limit is ____.<br>lim<sub>x→0⁺</sub> √x / (1 − e<sup>2√x</sup>)`,
      answer: -0.5,
      think: ['u = √x lo, u → 0. eᵘ ≈ 1 + u.'],
      steps: ['1 − e<sup>2u</sup> ≈ 1 − (1 + 2u) = −2u.', 'u/(−2u) = <b>−0.5</b>'],
      trick: '(eᵏᵘ − 1) ≈ ku chhote u ke liye.'
    },
    {
      pyq: 'GATE CSE 2021 Set 1', type: 'nat', level: 'Easy',
      q: `Consider the following expression.<br>lim<sub>x→−3</sub> (√(2x + 22) − 4)/(x + 3)<br>The value of the above expression (rounded to 2 decimal places) is ____.`,
      answer: 0.25,
      think: ['Daalo: √16 − 4 = 0, neeche 0. 0/0 → L\'Hôpital.'],
      steps: ['Upar ka derivative: 2/(2√(2x + 22)) = 1/√(2x + 22).', 'x = −3: 1/√16 = 1/4 = <b>0.25</b>'],
      trick: 'Conjugate se bhi: 2(x + 3)/((x + 3)(√… + 4)) = 2/8.'
    },
    {
      pyq: 'GATE CSE 2019', type: 'mcq', level: 'Easy',
      q: `Compute lim<sub>x→3</sub> (x⁴ − 81)/(2x² − 5x − 3)`,
      options: ['1', '53/12', '108/7', 'Limit does not exist'],
      answer: 2,
      think: ['Daalo: 81 − 81 = 0, 18 − 15 − 3 = 0. 0/0.'],
      steps: ["L'Hôpital: 4x³/(4x − 5).", 'x = 3: 108/7 → <b>C</b>'],
      trick: 'Factor se bhi: (x − 3)(x + 3)(x² + 9) / ((x − 3)(2x + 1)) = 6 × 18/7.'
    },
    {
      pyq: 'GATE CSE 2017 Set 1', type: 'mcq', level: 'Easy',
      q: `The value of lim<sub>x→1</sub> (x⁷ − 2x⁵ + 1)/(x³ − 3x² + 2)`,
      options: ['is 0', 'is −1', 'is 1', 'does not exist'],
      answer: 2,
      think: ['x = 1: 1 − 2 + 1 = 0, 1 − 3 + 2 = 0 → 0/0.'],
      steps: ['Derivative: (7x⁶ − 10x⁴)/(3x² − 6x).', 'x = 1: (7 − 10)/(3 − 6) = (−3)/(−3) = <b>1</b> → C'],
      trick: 'Sign dhyan se. Dono negative → positive.'
    },
    {
      pyq: 'GATE CSE 2016 Set 1', type: 'nat', level: 'Easy',
      q: `lim<sub>x→4</sub> sin(x − 4)/(x − 4) = ____`,
      answer: 1,
      think: ['u = x − 4, u → 0. sin u / u.'],
      steps: ['= <b>1</b>'],
      trick: 'sin(□)/□ jab □ → 0, hamesha 1.'
    },
    {
      pyq: 'GATE CSE 2015 Set 3', type: 'mcq', level: 'Medium',
      q: `The value of lim<sub>x→∞</sub> (1 + x²)<sup>e<sup>−x</sup></sup> is`,
      options: ['0', '1/2', '1', '∞'],
      answer: 2,
      think: ['∞<sup>0</sup> form. Log lo.'],
      steps: ['ln y = e<sup>−x</sup> · ln(1 + x²) = ln(1 + x²)/eˣ.', 'Log bahut dheere badhta hai, eˣ bahut tez → 0.', 'y → e⁰ = <b>1</b> → C'],
      trick: 'Exponential har polynomial aur log ko haraata hai.'
    },
    {
      pyq: 'GATE CSE 2015 Set 1', type: 'mcq', level: 'Easy',
      q: `lim<sub>x→∞</sub> x<sup>1/x</sup> is`,
      options: ['∞', '0', '1', 'Not defined'],
      answer: 2,
      think: ['∞<sup>0</sup> form. Log lo.'],
      steps: ['ln y = (ln x)/x → 0.', 'y → <b>1</b> → C'],
      trick: 'x<sup>1/x</sup>: x = 100 pe 1.047, x = 10⁶ pe 1.0000138. 1 ki taraf.'
    },
    {
      pyq: 'GATE CSE 2010', type: 'mcq', level: 'Easy',
      q: `What is the value of lim<sub>n→∞</sub> (1 − 1/n)<sup>2n</sup>?`,
      options: ['0', 'e<sup>−2</sup>', 'e<sup>−1/2</sup>', '1'],
      answer: 1,
      think: ['1<sup>∞</sup> form. Shortcut: e<sup>lim g(f − 1)</sup>.'],
      steps: ['g(f − 1) = 2n × (−1/n) = −2.', 'Answer = e<sup>−2</sup> → <b>B</b>'],
      trick: '(1 + a/n)<sup>bn</sup> → e<sup>ab</sup>.'
    },
    {
      pyq: 'GATE CSE 2008', type: 'mcq', level: 'Easy',
      q: `lim<sub>x→∞</sub> (x − sin x)/(x + cos x) equals`,
      options: ['1', '−1', '∞', '−∞'],
      answer: 0,
      think: ['sin aur cos −1 se 1 ke beech. x ke saamne kuch nahi.'],
      steps: ['x se divide: (1 − sin x/x)/(1 + cos x/x) → (1 − 0)/(1 + 0) = <b>1</b> → A'],
      trick: "Yahan L'Hôpital mat lagao: (1 − cos x)/(1 − sin x) ka limit exist hi nahi karta. Divide wala tareeka sahi."
    },
    {
      pyq: 'GATE CSE 1995', type: 'nat', level: 'Easy',
      q: `Compute without using power series expansion lim<sub>x→0</sub> sin x / x.`,
      answer: 1,
      think: ["L'Hôpital ya squeeze theorem: cos x ≤ sin x / x ≤ 1."],
      steps: ['cos x → 1 aur 1 → 1, beech wala bhi → <b>1</b>'],
      trick: 'Ratt lo: sin x / x → 1.'
    },
    {
      pyq: 'GATE CSE 1993', type: 'nat', level: 'Medium',
      q: `lim<sub>x→0</sub> [x(eˣ − 1) + 2(cos x − 1)] / [x(1 − cos x)] is ____`,
      answer: 1,
      think: ['Denominator x · x²/2 = x³/2. Toh numerator ko x³ tak expand karo.'],
      steps: ['x(eˣ − 1) ≈ x(x + x²/2) = x² + x³/2.', '2(cos x − 1) ≈ 2(−x²/2) = −x². (x⁴ wale terms chhodo)', 'Numerator ≈ x³/2. Denominator ≈ x³/2.', 'Answer = <b>1</b>'],
      trick: 'x² cancel ho gaya, isliye agla term (x³) dekhna pada. Hamesha denominator ki power tak jao.'
    }
  ]
});
