addTopic({
  id: 'stack', subject: 'dsa', order: 3, group: 'Basic Data Structures', emoji: '🥞',
  title: 'Stack',
  tagline: 'LIFO: jo baad mein aaya, woh pehle jayega. Plates ka dher!',
  story: `<p>Beta, shaadi mein khaane ki line dekhi hai? Wahan <b>plates ka dher</b> lagta hai. Waiter dhuli hui plate <b>upar</b> rakhta hai, aur mehmaan bhi plate <b>upar se</b> uthata hai. Sabse neeche wali plate sabse pehle rakhi thi, par woh sabse aakhir mein uthegi.</p>
  <p>Yahi hai <b>Stack</b>: <b>L</b>ast <b>I</b>n <b>F</b>irst <b>O</b>ut (LIFO). Ek hi taraf se rakhna, ek hi taraf se nikaalna. Bas itna sa concept, par compiler, browser ka back button, Ctrl+Z, sab isi par chalte hain.</p>`,
  sections: [
    {
      title: 'Stack ke operations',
      html: `<div class="diagram"><svg viewBox="0 0 540 220">
  <path d="M60,40 L60,200 L180,200 L180,40" class="ln" stroke-width="3"/>
  <rect x="68" y="160" width="104" height="34" rx="5" class="box-s"/><text x="120" y="183" text-anchor="middle">10</text>
  <rect x="68" y="122" width="104" height="34" rx="5" class="box-s"/><text x="120" y="145" text-anchor="middle">20</text>
  <rect x="68" y="84" width="104" height="34" rx="5" class="box-a"/><text x="120" y="107" text-anchor="middle" font-weight="700">30</text>
  <text x="200" y="106" class="small">← TOP</text>
  <path d="M290,60 L200,90" class="ln-a"/><text x="300" y="58">push(40): upar rakho</text>
  <path d="M200,98 L290,130" class="ln-a"/><text x="300" y="138">pop(): upar se nikaalo → 30</text>
  <text x="300" y="180" class="small">peek()/top(): sirf dekho, nikaalo mat</text>
</svg><div class="cap">Saare kaam TOP par hote hain, isliye har operation O(1).</div></div>
<div class="tablewrap"><table class="t">
<tr><th>Operation</th><th>Kya karta hai</th><th>Time</th></tr>
<tr><td>push(x)</td><td>x ko top par rakho</td><td>O(1)</td></tr>
<tr><td>pop()</td><td>top hatao aur return karo</td><td>O(1)</td></tr>
<tr><td>peek() / top()</td><td>top dekho, hatao mat</td><td>O(1)</td></tr>
<tr><td>isEmpty()</td><td>khaali hai?</td><td>O(1)</td></tr>
</table></div>
<p><b>Overflow</b>: bhari hui (fixed size) stack mein push. <b>Underflow</b>: khaali stack se pop.</p>
<h3>Python mein stack = list</h3>
<pre><code>s = []
s.append(10)   # push
s.append(20)
s.append(30)
print(s[-1])   # peek → 30
print(s.pop()) # pop  → 30
print(s)       # [10, 20]
print(len(s) == 0)  # isEmpty → False</code></pre>
<div class="kid">List ka <b>aakhri</b> hissa = stack ka top. <code>append</code> = push, <code>pop()</code> = pop. Dono O(1).</div>`
    },
    {
      title: 'Application 1: Brackets balanced hain ya nahi?',
      html: `<p>Har khulne wala bracket <code>( [ {</code> aaye toh stack mein daalo. Band hone wala aaye toh top se match karo. Match nahi hua ya stack khaali → galat. Aakhir mein stack khaali → sahi.</p>
<pre><code>def balanced(expr):
    pair = {')': '(', ']': '[', '}': '{'}
    s = []
    for ch in expr:
        if ch in '([{':
            s.append(ch)
        elif ch in ')]}':
            if not s or s.pop() != pair[ch]:
                return False
    return len(s) == 0

balanced("{[()]}")   # True
balanced("([)]")     # False</code></pre>
<div class="kid">Stack ki <b>maximum height</b> = brackets ki maximum gehraai (nesting depth). GATE yeh poochta hai!</div>`
    },
    {
      title: 'Application 2: Infix, Prefix, Postfix',
      html: `<p>Hum likhte hain <b>infix</b>: <code>A + B</code> (operator beech mein). Computer ko pasand hai <b>postfix</b>: <code>A B +</code> (operator baad mein), kyunki isme brackets aur precedence ki zaroorat nahi.</p>
<div class="tablewrap"><table class="t">
<tr><th>Infix</th><th>Postfix</th><th>Prefix</th></tr>
<tr><td>A + B * C</td><td>A B C * +</td><td>+ A * B C</td></tr>
<tr><td>(A + B) * C</td><td>A B + C *</td><td>* + A B C</td></tr>
<tr><td>A - B + C</td><td>A B - C +</td><td>+ - A B C</td></tr>
</table></div>
<h3>Haath se convert karne ki trick (sabse tez)</h3>
<ol><li>Precedence ke hisaab se poora bracket lagao: <code>A + B * C</code> → <code>(A + (B * C))</code></li>
<li>Har operator ko apne bracket ke <b>bahar daayein</b> (postfix) ya <b>baayein</b> (prefix) khiskao.</li>
<li>Brackets hata do: <code>A B C * +</code></li></ol>
<div class="remember">Precedence: <b>^</b> (sabse upar, right-to-left) &gt; <b>* /</b> (left-to-right) &gt; <b>+ -</b> (left-to-right). <code>2^3^2 = 2^(3^2) = 512</code>, 64 nahi!</div>
<h3>Postfix evaluate karna (stack se)</h3>
<p>Number aaye → push. Operator aaye → do pop karo (<b>pehla pop = right operand B, doosra pop = left operand A</b>), A op B karo, result push karo.</p>
<div class="stepper" data-id="postfix"></div>`
    },
    {
      title: 'Application 3: Function calls aur recursion',
      html: `<p>Jab function A function B ko bulata hai, toh A ki "jagah" (local variables, kahan wapas aana hai) <b>call stack</b> par push hoti hai. B khatam → pop → A wahin se continue. Recursion isi wajah se chalti hai, aur bahut gehri recursion se <b>stack overflow</b> hota hai.</p>
<div class="diagram"><svg viewBox="0 0 520 150">
 <rect x="20" y="100" width="110" height="30" class="box-s"/><text x="75" y="120" text-anchor="middle">main()</text>
 <rect x="150" y="100" width="110" height="30" class="box-s"/><text x="205" y="120" text-anchor="middle">main()</text>
 <rect x="150" y="68" width="110" height="30" class="box-a"/><text x="205" y="88" text-anchor="middle">fact(3)</text>
 <rect x="280" y="100" width="110" height="30" class="box-s"/><text x="335" y="120" text-anchor="middle">main()</text>
 <rect x="280" y="68" width="110" height="30" class="box-s"/><text x="335" y="88" text-anchor="middle">fact(3)</text>
 <rect x="280" y="36" width="110" height="30" class="box-a"/><text x="335" y="56" text-anchor="middle">fact(2)</text>
 <rect x="410" y="100" width="100" height="30" class="box-s"/><text x="460" y="120" text-anchor="middle">main()</text>
 <rect x="410" y="68" width="100" height="30" class="box-g"/><text x="460" y="88" text-anchor="middle">fact(3)=6</text>
 <text x="260" y="148" text-anchor="middle" class="small">Call hote hi push, return hote hi pop</text>
</svg></div>
<h3>Stack permutations (GATE favourite)</h3>
<p>1, 2, ..., n order mein push karne hain (beech mein kabhi bhi pop kar sakte ho). Kitne alag output order ban sakte hain? Answer: <b>Catalan number</b> C(n) = (2n)! / ((n+1)! n!). n = 1,2,3,4,5 ke liye: <b>1, 2, 5, 14, 42</b>.</p>
<div class="kid">Koi output possible hai ya nahi, check karne ka tareeka: simulate karo. Agar kisi number ko nikaalna hai jo stack mein top par nahi, balki neeche dabaa hai → impossible.</div>`
    }
  ],
  steppers: {
    postfix: {
      title: 'Postfix "2 3 1 * + 9 -" ko evaluate karo (boxes = stack, right side = top)',
      frames: [
        { arr: ['·'], note: 'Shuru: stack khaali. Token padhna shuru.' },
        { arr: [2], hl: [0], note: '"2" number hai → push. Stack: [2]' },
        { arr: [2, 3], hl: [1], note: '"3" → push. Stack: [2, 3]' },
        { arr: [2, 3, 1], hl: [2], note: '"1" → push. Stack: [2, 3, 1]' },
        { arr: [2, 3], hl: [1], note: '"*" → pop B=1, pop A=3, A*B = 3 → push 3. Stack: [2, 3]' },
        { arr: [5], hl: [0], note: '"+" → pop B=3, pop A=2, 2+3 = 5 → push. Stack: [5]' },
        { arr: [5, 9], hl: [1], note: '"9" → push. Stack: [5, 9]' },
        { arr: [-4], done: [0], note: '"-" → pop B=9, pop A=5, <b>A - B = 5 - 9 = -4</b>. Order dhyan se! Answer = -4' }
      ]
    }
  },
  formulas: [
    'Stack = <b>LIFO</b>. push/pop/peek sab <b>O(1)</b>.',
    'Postfix eval: operator par <b>pehla pop = right (B)</b>, doosra pop = left (A), result = A op B.',
    'Infix → postfix: poore brackets lagao, operator ko bracket ke bahar right mein bhejo.',
    'Precedence: ^ &gt; * / &gt; + -. <b>^ right-associative</b>, baaki left-associative.',
    'n elements ke stack permutations = Catalan: <b>1, 2, 5, 14, 42</b> = (2n)!/((n+1)!·n!).',
    'Brackets check mein max stack size = max nesting depth.',
    'Python: <code>append</code> = push, <code>pop()</code> = pop, <code>s[-1]</code> = peek.'
  ],
  traps: [
    'Postfix mein "-" aur "/" par operands ulte mat karna: <b>A - B</b> jahan B pehle pop hua.',
    '2^3^2 = 512 (right se), 64 nahi.',
    'Stack permutation mein bada number pehle nikla, toh uske chhote numbers <b>ulte order</b> (decreasing) mein hi niklenge.',
    'BFS mein queue lagti hai, stack nahi. DFS mein stack.',
    'Khaali stack se pop = <b>underflow</b>, bhare stack mein push = <b>overflow</b>.'
  ],
  questions: [
    {
      type: 'mcq', level: 'Easy',
      q: 'Khaali stack par yeh operations: push(1), push(2), push(3), pop(), push(4), pop(), pop(). Pop hue elements ka order kya hai?',
      options: ['3, 4, 2', '1, 2, 3', '3, 2, 4', '4, 3, 2'],
      answer: 0,
      think: ['Har step ke baad stack likh lo (left = bottom, right = top).'],
      steps: ['push 1,2,3 → [1,2,3]', 'pop → <b>3</b>, stack [1,2]', 'push 4 → [1,2,4]', 'pop → <b>4</b>, [1,2]', 'pop → <b>2</b>, [1]', 'Order: 3, 4, 2'],
      trick: 'Stack ke questions mein kabhi dimaag mein mat karo, har step ki line likho.'
    },
    {
      type: 'nat', level: 'Medium',
      q: 'Postfix expression evaluate karo (^ = power): <code>8 2 3 ^ / 2 3 * + 5 1 * -</code>',
      answer: 2,
      think: ['Number → push. Operator → do pop, A op B, push.', 'Pehla pop = B (right).'],
      steps: ['push 8, 2, 3', '^ → B=3, A=2 → 2³ = 8 → stack [8, 8]', '/ → B=8, A=8 → 1 → [1]', 'push 2, 3 → * → 6 → [1, 6]', '+ → 1+6 = 7 → [7]', 'push 5, 1 → * → 5 → [7, 5]', '- → A=7, B=5 → 7-5 = <b>2</b>'],
      trick: 'Stack ka har state ek line mein likho: [8,8] → [1] → [1,6] → [7] → [7,5] → [2].'
    },
    {
      type: 'mcq', level: 'Easy',
      q: 'Infix <code>A + B * C - D / E</code> ka postfix kya hai?',
      options: ['A B C * + D E / -', 'A B + C * D E / -', 'A B C + * D - E /', 'A B C * D E / - +'],
      answer: 0,
      think: ['Pehle precedence se poore brackets lagao.', '* aur / pehle, phir + aur - left se right.'],
      steps: ['((A + (B * C)) - (D / E))', 'B*C → B C *', 'A + (..) → A B C * +', 'D/E → D E /', 'Poora: A B C * + D E / -'],
      trick: 'Bracket lagao → operator ko bracket ke right bhejo → brackets hatao.'
    },
    {
      type: 'mcq', level: 'Medium',
      q: '1, 2, 3, 4 isi order mein stack mein push hote hain (beech mein kabhi bhi pop kar sakte ho). Kaun sa output order <b>possible nahi</b> hai?',
      options: ['1 2 3 4', '2 1 4 3', '3 2 4 1', '4 2 3 1'],
      answer: 3,
      think: ['Har option ko simulate karo.', 'Shortcut: jab bada number pehle nikle, toh usse chhote jo abhi stack mein hain woh <b>ulte</b> order mein nikalne chahiye.'],
      steps: ['D: 4 nikalne ke liye 1,2,3,4 push → pop 4. Stack [1,2,3], top = 3', 'Ab 2 chahiye, par top 3 hai → impossible', 'A, B, C simulate karke possible milte hain (C: push 1,2,3 pop 3 pop 2 push 4 pop 4 pop 1)'],
      trick: '4 pehle nikla toh baaki 3, 2, 1 isi order mein (decreasing) aane chahiye. "4 2 3 1" mein 2 se pehle 3 nahi aaya → galat.'
    },
    {
      type: 'nat', level: 'Medium',
      q: 'Numbers 1, 2, 3, 4 order mein ek stack mein push hote hain, beech mein pop allowed hai. Kitne alag-alag output permutations possible hain?',
      answer: 14,
      think: ['Yeh Catalan number ka classic question hai.'],
      steps: ['C(n) = (2n)! / ((n+1)! n!)', 'n = 4: 8! / (5! · 4!) = 40320 / (120 × 24) = 14'],
      trick: 'Catalan series yaad rakho: 1, 1, 2, 5, 14, 42, 132 (n = 0,1,2,...).'
    },
    {
      type: 'nat', level: 'Easy',
      q: 'Brackets check karne wala stack algorithm string <code>((()(())))</code> par chalaya. Stack ki <b>maximum</b> size kya hogi?',
      answer: 4,
      think: ['"(" = push (+1), ")" = pop (-1). Running count ka maximum nikalo.'],
      steps: ['( ( ( ) ( ( ) ) ) )', 'Count: 1, 2, 3, 2, 3, 4, 3, 2, 1, 0', 'Max = 4'],
      trick: 'Har character ke neeche running total likho. Max = answer.'
    },
    {
      type: 'nat', level: 'Medium',
      q: `Output kya hoga?<pre><code>s = []
for ch in "52-3*4+":
    if ch.isdigit():
        s.append(int(ch))
    else:
        b = s.pop()
        a = s.pop()
        if ch == '+': s.append(a + b)
        elif ch == '-': s.append(a - b)
        else: s.append(a * b)
print(s[-1])</code></pre>`,
      answer: 13,
      think: ['Yeh postfix evaluator hai: "5 2 - 3 * 4 +".', 'b pehle pop hota hai, toh a - b = (neeche wala) - (upar wala).'],
      steps: ['push 5, 2', '- → a=5, b=2 → 3 → [3]', 'push 3, * → 9 → [9]', 'push 4, + → 13'],
      trick: 'Code dekh ke pehchano "yeh postfix eval hai", phir seedha infix banao: ((5-2)*3)+4 = 13.'
    },
    {
      type: 'msq', level: 'Easy',
      q: 'Kin kaamon mein <b>stack</b> use hota hai?',
      options: ['Function calls / recursion', 'BFS traversal', 'Undo (Ctrl+Z)', 'Brackets balance check'],
      answer: [0, 2, 3],
      think: ['Jahan "sabse latest pehle wapas" chahiye, wahan stack.'],
      steps: ['Function calls: last called pehle return → stack ✔', 'BFS: level by level, pehle aaya pehle → queue ✘', 'Undo: last action pehle undo → stack ✔', 'Brackets: last khula pehle band → stack ✔'],
      trick: '"Latest pehle" = stack. "Pehle aaya pehle" = queue.'
    }
  ]
});
