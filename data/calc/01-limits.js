addTopic({
  id: 'limits', subject: 'calc', order: 201, group: 'Calculus: Basics', emoji: '🎯',
  title: 'Limits aur Series',
  tagline: '"Wahan pahunche bina, wahan ke kitne paas?" Limit ka poora khel',
  story: `<p>Beta, tum ek deewar ki taraf chal rahe ho. Har kadam pichhle kadam ka aadha hai. Kya kabhi deewar chhooge? Nahi. Par tum deewar ke <b>itne paas</b> pahunch jaate ho jitna chaho. Deewar ki jagah hi tumhari <b>limit</b> hai.</p>
  <p>Kabhi kabhi seedha number daalne pe <b>0/0</b> jaisa "pata nahi" aata hai. Jaise sin x / x pe x = 0. Limit kehta hai: 0 pe mat jao, bas 0 ke paas jao aur dekho value kahan ja rahi hai. Wahan woh 1 ke paas jaati hai. GATE mein limit ke sawal yahi "pata nahi" ko suljhaane ke tareeke hain.</p>`,
  sections: [
    {
      title: 'Pehla kadam hamesha: seedha number daalo',
      html: `<p>Agar daalne pe ek saaf number aaye (jaise 5/2), wahi answer. Sirf jab ye aaye tab tricks lagao:</p>
<div class="tablewrap"><table class="t"><tr><th>Indeterminate form</th><th>Kya karo</th></tr>
<tr><td>0/0, ∞/∞</td><td>Factor karo, ya L'Hôpital, ya series</td></tr>
<tr><td>∞ − ∞</td><td>Conjugate se guna (√ wale), ya ek fraction banao</td></tr>
<tr><td>1<sup>∞</sup>, 0<sup>0</sup>, ∞<sup>0</sup></td><td>log lo: y = f<sup>g</sup> → ln y = g · ln f</td></tr>
<tr><td>0 · ∞</td><td>Ek ko neeche bhejo: 0·∞ = 0/(1/∞)</td></tr></table></div>
<div class="remember">Topper pehle 2 second mein daal ke dekhta hai. Bahut se GATE sawal (jaise 2019 wala) daalte hi 0/0 dikhate hain, phir ek line ka L'Hôpital.</div>`
    },
    {
      title: "L'Hôpital ka niyam",
      html: `<p>Agar f(a)/g(a) = 0/0 ya ∞/∞, toh lim f/g = lim f′/g′. Zarurat pade toh dobara lagao.</p>
<p><b>Example</b>: lim<sub>x→3</sub> (x⁴ − 81)/(2x² − 5x − 3). Daalo: 0/0. Derivative: 4x³/(4x − 5) → 108/7.</p>
<div class="kid">Jab dono zero ki taraf daud rahe hain, toh dekho kaun zyada tez daud raha hai. Derivative = daudne ki speed.</div>`
    },
    {
      title: 'Yaad rakhne wali limits (asli hathiyar)',
      html: `<div class="tablewrap"><table class="t"><tr><th>Limit</th><th>Value</th></tr>
<tr><td>sin x / x (x → 0)</td><td>1</td></tr>
<tr><td>(eˣ − 1)/x (x → 0)</td><td>1</td></tr>
<tr><td>ln(1 + x)/x (x → 0)</td><td>1</td></tr>
<tr><td>(1 − cos x)/x² (x → 0)</td><td>1/2</td></tr>
<tr><td>(1 + a/n)ⁿ (n → ∞)</td><td>eᵃ</td></tr>
<tr><td>x<sup>1/x</sup> (x → ∞)</td><td>1</td></tr></table></div>
<p><b>1<sup>∞</sup> ka shortcut</b>: lim f<sup>g</sup> = e<sup>lim g·(f − 1)</sup>. Jaise (1 − 1/n)<sup>2n</sup> = e<sup>2n · (−1/n)</sup> = e<sup>−2</sup>.</p>`
    },
    {
      title: 'Chhoti series (x → 0 ke paas)',
      html: `<p>x bahut chhota ho toh x², x³ aur bhi chhote. Isliye pehle 2–3 terms kaafi:</p>
<ul><li>eˣ ≈ 1 + x + x²/2 + x³/6</li><li>sin x ≈ x − x³/6</li><li>cos x ≈ 1 − x²/2 + x⁴/24</li><li>ln(1 + x) ≈ x − x²/2</li></ul>
<p><b>Example</b>: ln((x² + 1) cos x)/x² = [ln(1 + x²) + ln cos x]/x² ≈ [x² − x²/2]/x² = <b>1/2</b>.</p>
<div class="remember">Numerator aur denominator dono ki <b>sabse chhoti power</b> nikaalo. Same power → unke coefficients ka ratio answer.</div>`
    },
    {
      title: 'x → ∞ wali limits',
      html: `<ul><li>Polynomial / polynomial: sabse badi power dekho. Upar badi → ∞, neeche badi → 0, barabar → coefficients ka ratio.</li>
<li>sin x, cos x hamesha −1 se 1 ke beech. x ke saamne bechaare chhote: (x − sin x)/(x + cos x) → 1.</li>
<li><b>√ − x</b> (∞ − ∞): conjugate. √(t² + t) − t = t/(√(t² + t) + t) = 1/(√(1 + 1/t) + 1) → <b>1/2</b>.</li></ul>`
    },
    {
      title: 'Geometric series aur double sum',
      html: `<p>Σ<sub>k=0</sub><sup>∞</sup> rᵏ = 1/(1 − r) jab |r| &lt; 1. Pehla term a ho toh a/(1 − r).</p>
<p>Agar double sum mein i aur j alag-alag factors mein hain (2<sup>−i</sup> · 3<sup>−j</sup>), toh do alag sums ka <b>guna</b>.</p>
<p><b>Example</b>: Σ<sub>i≥0</sub> 2<sup>−i</sup> = 2, Σ<sub>j≥1</sub> 3<sup>−j</sup> = (1/3)/(1 − 1/3) = 1/2. Guna = 1.</p>
<div class="kid">Sum shuru kahan se hota hai (0 ya 1) dhyan rakho. Yahi sabse common galti.</div>`
    }
  ],
  formulas: [
    'sin x / x → 1, (eˣ − 1)/x → 1, (1 − cos x)/x² → 1/2',
    "0/0 ya ∞/∞: lim f/g = lim f′/g′ (L'Hôpital)",
    '1<sup>∞</sup>: lim f<sup>g</sup> = e<sup>lim g(f − 1)</sup>',
    '(1 + a/n)ⁿ → eᵃ',
    'Σ rᵏ (k ≥ 0) = 1/(1 − r), |r| &lt; 1',
    '√(t² + bt) − t → b/2 (t → ∞)'
  ],
  traps: [
    "L'Hôpital sirf 0/0 ya ∞/∞ pe. Pehle check karo.",
    'Sum k = 1 se shuru ho toh r/(1 − r), 1/(1 − r) nahi.',
    'x → 0⁺ (sirf right side) likha ho toh √x jaisi cheezein theek hain.',
    'Series mein ek term chhod diya toh answer badal jaata hai. Jis power tak denominator hai, utni terms rakho.'
  ],
  questions: []
});
