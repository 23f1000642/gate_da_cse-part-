addTopic({
  id: 'python', subject: 'dsa', order: 1, group: 'Foundation', emoji: '🐍',
  title: 'Programming in Python (GATE ke liye)',
  tagline: 'Variables, mutable/immutable, list slicing, scope, recursion: output-predict questions ki poori taiyari',
  story: `<p>Beta, ek kahani suno. Mere school mein ek almari thi, jismein dabbe rakhe the. Har dabbe par bachche apne naam ki <b>parchi (name tag)</b> chipka dete the. Ek hi dabbe par do bachchon ne parchi chipka di, "Ramu" aur "Shamu". Ab Ramu ne dabbe mein laddoo daala, toh Shamu ko bhi woh laddoo dikhega na? Kyunki <b>dabba ek hi hai</b>, bas naam do hain.</p>
  <p>Python mein variable bilkul aisi hi <b>parchi</b> hai, dabba nahi. Yeh ek baat samajh li toh GATE ke aadhe Python questions tum aankh band karke kar loge.</p>`,
  sections: [
    {
      title: 'Variable = parchi (name tag), object = dabba',
      html: `<p>Jab tum likhte ho <code>a = [1, 2, 3]</code>, toh Python pehle memory mein ek list ka <b>dabba (object)</b> banata hai, phir uspar <b>"a" naam ki parchi</b> chipka deta hai.</p>
<p>Ab <code>b = a</code> likha toh naya dabba <b>nahi</b> bana. Bas usi dabbe par ek aur parchi "b" chipak gayi. Isko <b>aliasing</b> kehte hain.</p>
<div class="diagram"><svg viewBox="0 0 520 170">
  <rect x="250" y="50" width="220" height="60" rx="10" class="box-a"/>
  <text x="360" y="86" text-anchor="middle" font-size="20" font-weight="700">[1, 2, 3, 4]</text>
  <text x="360" y="130" text-anchor="middle" class="small">ek hi list object (dabba)</text>
  <rect x="40" y="25" width="70" height="36" rx="8" class="box-s"/><text x="75" y="49" text-anchor="middle" font-weight="700">a</text>
  <rect x="40" y="100" width="70" height="36" rx="8" class="box-s"/><text x="75" y="124" text-anchor="middle" font-weight="700">b</text>
  <path d="M110,43 L245,72" class="ln-a" marker-end="url(#ar1)"/><path d="M110,118 L245,90" class="ln-a" marker-end="url(#ar1)"/>
  <defs><marker id="ar1" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6" fill="#d9480f"/></marker></defs>
</svg><div class="cap">b = a ke baad dono parchiyan ek hi dabbe ko point karti hain. b.append(4) kiya toh a mein bhi 4 dikhega.</div></div>
<pre><code>a = [1, 2, 3]
b = a          # alias: same object
b.append(4)
print(a)       # [1, 2, 3, 4]   &lt;-- a bhi badal gaya!
print(a is b)  # True (same dabba)

c = a[:]       # copy: NAYA dabba
c.append(5)
print(a)       # [1, 2, 3, 4]   (a safe hai)</code></pre>
<div class="kid">"=" kabhi copy nahi karta. "=" sirf naam chipkata hai. Copy chahiye toh <code>a[:]</code>, <code>list(a)</code> ya <code>a.copy()</code> likho.</div>`
    },
    {
      title: 'Mutable vs Immutable: kaun badal sakta hai, kaun nahi',
      html: `<p><b>Mutable</b> matlab jiske andar ka saamaan badla ja sakta hai (dabba khol ke laddoo daal sakte ho). <b>Immutable</b> matlab sealed dabba. Badalna hai toh naya dabba banana padega.</p>
<div class="tablewrap"><table class="t"><tr><th>Mutable (badal sakte hain)</th><th>Immutable (sealed)</th></tr>
<tr><td>list <code>[ ]</code>, dict <code>{k:v}</code>, set <code>{ }</code></td><td>int, float, bool, str <code>" "</code>, tuple <code>( )</code>, frozenset</td></tr></table></div>
<pre><code>x = 10
y = x
y = y + 1      # int immutable: NAYA object 11 bana, y ki parchi wahan chali gayi
print(x)       # 10

s = "GATE"
# s[0] = "K"   # ERROR! string immutable hai
s = "K" + s[1:]  # naya string banao: "KATE"</code></pre>
<div class="remember">Function ke andar list ko <code>.append()</code> karoge toh bahar wali list bhi badlegi (same dabba). Par andar <code>L = [9]</code> likh diya toh sirf andar ki parchi naye dabbe par chali gayi, bahar wali list same rahegi.</div>
<h3>Sabse famous trap: default mutable argument</h3>
<pre><code>def f(x, L=[]):     # yeh [] sirf EK BAAR banta hai, function define hote waqt
    L.append(x)
    return L

f(1)
f(2)
print(f(3))         # [1, 2, 3]  (sabne same L use kiya!)</code></pre>
<h3>Doosra famous trap: [[0]*3]*3</h3>
<pre><code>a = [[0]*3]*3      # ek hi andar wali list ki 3 parchiyan!
a[0][0] = 1
print(a)           # [[1,0,0],[1,0,0],[1,0,0]]

b = [[0]*3 for _ in range(3)]   # sahi tarika: 3 alag lists
b[0][0] = 1
print(b)           # [[1,0,0],[0,0,0],[0,0,0]]</code></pre>`
    },
    {
      title: 'Indexing aur Slicing: s[start : stop : step]',
      html: `<p>Socho ek train hai, har dabbe par number likha hai. Aage se number <b>0, 1, 2...</b> aur peeche se <b>-1, -2, -3...</b></p>
<div class="diagram"><svg viewBox="0 0 560 120">
  ${'GATEDA'.split('').map((ch, i) => `<rect x="${40 + i * 80}" y="35" width="70" height="40" rx="6" class="box-a"/><text x="${75 + i * 80}" y="62" text-anchor="middle" font-size="20" font-weight="700">${ch}</text><text x="${75 + i * 80}" y="25" text-anchor="middle" class="small">${i}</text><text x="${75 + i * 80}" y="95" text-anchor="middle" class="small">${i - 6}</text>`).join('')}
</svg><div class="cap">Upar: positive index. Neeche: negative index. s = "GATEDA"</div></div>
<p><b>Rule:</b> <code>s[start:stop:step]</code> mein <b>start shamil, stop shamil NAHI</b> (stop se ek pehle ruk jao).</p>
<pre><code>s = "GATEDA"
s[1:4]    # 'ATE'   (index 1,2,3)
s[:3]     # 'GAT'
s[3:]     # 'EDA'
s[::2]    # 'GTD'   (0,2,4)
s[::-1]   # 'ADETAG' (ulta)
s[-2:]    # 'DA'
s[4:1:-1] # 'DET'   (4,3,2)  negative step mein ulta chalte hain</code></pre>
<div class="kid">Step negative ho toh start default <b>aakhri</b> element hota hai aur ulta chalte hain. Slice kabhi error nahi deta, range bahar ho toh khaali string/list de deta hai. Par seedha index <code>s[10]</code> error deta hai.</div>`
    },
    {
      title: 'Integer division //, modulo % aur negative numbers',
      html: `<p>Python ka <code>//</code> hamesha <b>neeche ki taraf (floor)</b> round karta hai, zero ki taraf nahi. C/Java se alag hai, isliye GATE yahan pakadta hai.</p>
<pre><code>7 // 2    #  3
-7 // 2   # -4   (floor(-3.5) = -4, NOT -3)
7 % 3     #  1
-7 % 3    #  2   (kyunki -7 = 3*(-3) + 2)
7 % -3    # -2   (kyunki 7 = (-3)*(-3) + (-2))
7 / 2     #  3.5 (/ hamesha float deta hai)</code></pre>
<div class="remember">Python mein <code>a % b</code> ka sign hamesha <b>b jaisa</b> hota hai. Aur hamesha <code>a == (a//b)*b + a%b</code> sach hota hai. Is formula se har case nikal lo.</div>`
    },
    {
      title: 'Scope (LEGB) aur Recursion tracing',
      html: `<p>Python naam dhoondhta hai is order mein: <b>L</b>ocal → <b>E</b>nclosing → <b>G</b>lobal → <b>B</b>uilt-in. Jaise ghar mein cheez dhoondho, phir mohalle mein, phir sheher mein.</p>
<pre><code>x = 5
def f():
    x = 10        # yeh NAYA local x hai, bahar wala nahi badla
f()
print(x)          # 5

def g():
    global x
    x = 10        # ab global x badla
g()
print(x)          # 10</code></pre>
<h3>Recursion: function jo khud ko bulata hai</h3>
<p>Recursion ko <b>sidhiyon (stairs)</b> ki tarah socho. Neeche utarte jao jab tak base case (zameen) na mile, phir wapas upar aate waqt answer jodte jao.</p>
<div class="diagram"><svg viewBox="0 0 520 210">
  <rect x="200" y="10" width="120" height="32" rx="8" class="box-a"/><text x="260" y="31" text-anchor="middle">f(4) = 8</text>
  <rect x="90" y="70" width="110" height="32" rx="8" class="box-s"/><text x="145" y="91" text-anchor="middle">f(3) = 5</text>
  <rect x="320" y="70" width="110" height="32" rx="8" class="box-s"/><text x="375" y="91" text-anchor="middle">f(2) = 3</text>
  <rect x="20" y="130" width="100" height="32" rx="8" class="box-s"/><text x="70" y="151" text-anchor="middle">f(2) = 3</text>
  <rect x="140" y="130" width="100" height="32" rx="8" class="box-s"/><text x="190" y="151" text-anchor="middle">f(1) = 2</text>
  <rect x="290" y="130" width="100" height="32" rx="8" class="box-s"/><text x="340" y="151" text-anchor="middle">f(1) = 2</text>
  <rect x="410" y="130" width="100" height="32" rx="8" class="box-g"/><text x="460" y="151" text-anchor="middle">f(0) = 1</text>
  <path d="M240,42 L160,70 M280,42 L360,70 M130,102 L80,130 M160,102 L190,130 M360,102 L340,130 M390,102 L450,130" class="ln"/>
  <text x="260" y="195" text-anchor="middle" class="small">f(n) = f(n-1) + f(n-2), base: n ≤ 0 → 1.  Neeche wale pehle solve, phir upar jodo.</text>
</svg></div>
<pre><code>def f(n):
    if n &lt;= 0:
        return 1
    return f(n-1) + f(n-2)
# f(0)=1, f(-1)=1, f(1)=2, f(2)=3, f(3)=5, f(4)=8</code></pre>
<div class="kid">Recursion ka output nikalna ho toh <b>neeche se table banao</b>: f(0), f(1), f(2)... upar tak. Tree banane se zyada tez hai.</div>`
    },
    {
      title: 'Short-circuit, list comprehension aur kaam ke built-ins',
      html: `<pre><code>0 and print("hi")   # 0  (and: pehla False mila toh aage nahi jaata)
5 or print("hi")    # 5  (or: pehla True mila toh aage nahi jaata)
[] or "khaali"      # 'khaali'  (and/or value return karte hain, sirf True/False nahi)

sq = [x*x for x in range(1, 10) if x % 3 == 0]   # [9, 36, 81]
d = {k: len(k) for k in ["ab", "c"]}             # {'ab': 2, 'c': 1}

range(2, 10, 3)   # 2, 5, 8   (10 shamil nahi)
len, sum, max, min, sorted(L) (naya list), L.sort() (same list, returns None)</code></pre>
<div class="remember"><code>L = L.sort()</code> likha toh L ab <b>None</b> ho jayega! <code>sort()</code> kuch return nahi karta.</div>`
    }
  ],
  formulas: [
    '<b>"=" copy nahi karta, sirf parchi chipkata hai.</b> Copy: <code>a[:]</code>, <code>list(a)</code>, <code>a.copy()</code>.',
    'Mutable: <b>list, dict, set</b>. Immutable: <b>int, float, str, tuple, bool</b>. Yaad: "<b>LDS badalte hain</b>".',
    'Slice <code>[start:stop:step]</code>: start shamil, stop nahi. Negative step = ulta.',
    '<code>a == (a//b)*b + a%b</code> hamesha. <code>//</code> floor karta hai, <code>%</code> ka sign = divisor ka sign.',
    'Default argument (jaise <code>L=[]</code>) sirf ek baar banta hai.',
    '<code>[[0]*n]*m</code> = same row ki m copies (galat). Use <code>[[0]*n for _ in range(m)]</code>.',
    'LEGB: Local → Enclosing → Global → Built-in. Function mein assign kiya toh woh local ban jaata hai (jab tak <code>global</code> na likho).',
    'Recursion output: base case se upar ki taraf <b>table</b> banao.'
  ],
  traps: [
    '<code>-7//2</code> = <b>-4</b>, -3 nahi.',
    '<code>L.sort()</code> returns <b>None</b>; <code>sorted(L)</code> naya list deta hai.',
    'Tuple ke andar list ho toh list badal sakti hai: <code>t=([1],2); t[0].append(5)</code> chalega.',
    '<code>and</code>/<code>or</code> True/False nahi, <b>operand ki value</b> return karte hain.',
    '<code>range(1,10)</code> mein 10 nahi aata.',
    '<code>"abc"*2</code> = <code>"abcabc"</code>, aur <code>[1]*3</code> = <code>[1,1,1]</code>.'
  ],
  questions: [
    {
      type: 'mcq', level: 'Easy',
      q: `Output kya hoga?<pre><code>a = [1, 2, 3]
b = a
b.append(4)
c = a[:]
c.append(5)
print(a)</code></pre>`,
      options: ['[1, 2, 3]', '[1, 2, 3, 4]', '[1, 2, 3, 4, 5]', '[1, 2, 3, 5]'],
      answer: 1,
      think: ['Har line par poochho: "naya dabba bana ya sirf parchi chipki?"', '<code>b = a</code> → parchi. <code>c = a[:]</code> → naya dabba (copy).'],
      steps: ['a → dabba X = [1,2,3]', 'b = a → b bhi dabba X par', 'b.append(4) → X = [1,2,3,4], toh a bhi [1,2,3,4]', 'c = a[:] → naya dabba Y = [1,2,3,4]', 'c.append(5) → sirf Y badla. a (X) = [1,2,3,4]'],
      trick: 'Har assignment ke saath ek chhota diagram banao: naam → dabba. 10 second lagte hain, galti zero.'
    },
    {
      type: 'nat', level: 'Medium',
      q: `Python mein is expression ki value kya hai? <pre><code>(-7 // 2) + (7 % -3)</code></pre>`,
      answer: -6,
      think: ['// hamesha floor (neeche) karta hai.', '% ka sign divisor jaisa hota hai. Formula a = (a//b)*b + a%b use karo.'],
      steps: ['-7/2 = -3.5 → floor = <b>-4</b>', '7 // -3 = floor(-2.33) = -3', '7 % -3 = 7 - (-3)(-3) = 7 - 9 = <b>-2</b>', 'Total = -4 + (-2) = <b>-6</b>'],
      trick: 'Pehle // nikalo, phir % = a - (a//b)*b. Kabhi galat nahi hoga.'
    },
    {
      type: 'mcq', level: 'Medium',
      q: `<code>s = "GATEDA2027"</code> ho toh <code>s[::-2]</code> kya dega?`,
      options: ['"72AEA"', '"70AEA"', '"GTD22"', '"7202ADETAG"'],
      answer: 1,
      think: ['Step -2 hai, toh aakhri index se shuru karke 2-2 peeche jao.', 'Pehle har character ke neeche uska index likh lo. Yahi sabse important step hai.'],
      steps: ['Index likho: G0 A1 T2 E3 D4 A5, phir "2" → 6, "0" → 7, "2" → 8, "7" → 9', 'Step -2 → indices 9, 7, 5, 3, 1', 's[9]="7", s[7]="0", s[5]="A", s[3]="E", s[1]="A"', 'Answer = <b>"70AEA"</b>. Option A ("72AEA") woh log chunte hain jo index 7 aur 8 mix kar dete hain.'],
      trick: 'Negative step: last index se shuru, step ke hisaab se peeche. Index ki line kaagaz par zaroor likho.'
    },
    {
      type: 'mcq', level: 'Medium',
      q: `Output kya hoga?<pre><code>def f(x, L=[]):
    L.append(x)
    return L

f(1)
f(2)
print(f(3))</code></pre>`,
      options: ['[3]', '[1, 2, 3]', '[1], [2], [3]', 'Error'],
      answer: 1,
      think: ['Default value kab banti hai? Function <b>define</b> hote waqt, ek hi baar.', 'Toh har call same list mein append kar rahi hai.'],
      steps: ['f(1) → L = [1]', 'f(2) → same L → [1, 2]', 'f(3) → same L → [1, 2, 3], yahi print'],
      trick: '"Default list = shared list". Sahi tarika: <code>L=None</code> rakho aur andar <code>if L is None: L = []</code>.'
    },
    {
      type: 'mcq', level: 'Hard',
      q: `Output kya hoga?<pre><code>a = [[0]*3]*3
a[1][2] = 7
print(a)</code></pre>`,
      options: ['[[0,0,0],[0,0,7],[0,0,0]]', '[[0,0,7],[0,0,7],[0,0,7]]', '[[7,7,7],[0,0,0],[0,0,0]]', 'Error'],
      answer: 1,
      think: ['<code>[x]*3</code> mein x ki 3 parchiyan banti hain, 3 copies nahi.', 'Yahan x khud ek list hai, toh teeno rows same dabba hain.'],
      steps: ['[0]*3 = ek row R = [0,0,0] (andar ints, immutable, theek hai)', '[R]*3 = [R, R, R] → teeno same R', 'a[1][2] = 7 → R[2] = 7', 'Teeno rows R hi hain → [[0,0,7],[0,0,7],[0,0,7]]'],
      trick: '<code>*</code> se lists ki list banana = khatra. Comprehension use karo.'
    },
    {
      type: 'nat', level: 'Medium',
      q: `<pre><code>def f(n):
    if n &lt;= 0:
        return 1
    return f(n-1) + f(n-2)

print(f(5))</code></pre>Output kya hoga?`,
      answer: 13,
      think: ['Base case: n ≤ 0 par 1. Matlab f(0)=1 aur f(-1)=1.', 'Neeche se table banao.'],
      steps: ['f(-1) = 1, f(0) = 1', 'f(1) = f(0)+f(-1) = 2', 'f(2) = f(1)+f(0) = 3', 'f(3) = 3+2 = 5', 'f(4) = 5+3 = 8', 'f(5) = 8+5 = <b>13</b>'],
      trick: 'Yeh Fibonacci jaisa pattern hai. Pattern pehchano: 1,1,2,3,5,8,13.'
    },
    {
      type: 'msq', level: 'Easy',
      q: 'Inmein se kaun se Python types <b>mutable</b> hain?',
      options: ['list', 'tuple', 'dict', 'str'],
      answer: [0, 2],
      think: ['Mutable = andar ka saamaan badal sakte ho bina naya object banaye.', 'Yaad karo "LDS badalte hain": List, Dict, Set.'],
      steps: ['list → mutable ✔', 'tuple → immutable ✘', 'dict → mutable ✔', 'str → immutable ✘ (s[0]="x" error deta hai)'],
      trick: '"LDS badalte hain, baaki sealed hain."'
    },
    {
      type: 'nat', level: 'Easy',
      q: `<code>sum([x*x for x in range(1, 10) if x % 3 == 0])</code> ki value kya hai?`,
      answer: 126,
      think: ['range(1,10) = 1 se 9.', 'Sirf 3 se divide hone wale: 3, 6, 9.'],
      steps: ['x = 3, 6, 9', 'squares = 9, 36, 81', 'sum = 126'],
      trick: 'Comprehension ko ulta padho: pehle "for", phir "if", aakhir mein jo shuru mein likha hai (x*x).'
    },
    {
      type: 'mcq', level: 'Easy',
      q: `Output kya hoga?<pre><code>x = 5
def f():
    x = 10
    return x
y = f()
print(x, y)</code></pre>`,
      options: ['10 10', '5 10', '5 5', 'Error'],
      answer: 1,
      think: ['Function ke andar assignment = local variable (jab tak global na likho).'],
      steps: ['f() ke andar x = 10 local hai, return 10 → y = 10', 'Global x abhi bhi 5', 'print → 5 10'],
      trick: 'Andar "=" dikha aur "global" nahi dikha → local. Bahar wala safe.'
    }
  ]
});
