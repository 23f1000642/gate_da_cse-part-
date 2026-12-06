addTopic({
  id: 'queue', subject: 'dsa', order: 4, group: 'Basic Data Structures', emoji: '🚶',
  title: 'Queue (Linear, Circular, Deque)',
  tagline: 'FIFO: line mein pehle aaya, pehle jayega',
  story: `<p>Beta, railway station par ticket ki line yaad karo. Jo <b>pehle aaya, use pehle ticket</b> milta hai. Naya aadmi <b>peeche (rear)</b> lagta hai, aur ticket <b>aage (front)</b> wale ko milta hai. Koi beech mein ghusa toh jhagda ho jaata hai!</p>
  <p>Yahi hai <b>Queue</b>: <b>F</b>irst <b>I</b>n <b>F</b>irst <b>O</b>ut (FIFO). Stack mein ek hi darwaza tha, queue mein <b>do darwaze</b> hain: ek andar aane ka (rear), ek bahar jaane ka (front).</p>`,
  sections: [
    {
      title: 'Queue ke operations',
      html: `<div class="diagram"><svg viewBox="0 0 560 140">
  ${[10, 20, 30, 40].map((v, i) => `<rect x="${130 + i * 75}" y="45" width="65" height="42" rx="6" class="${i === 0 ? 'box-a' : 'box-s'}"/><text x="${162 + i * 75}" y="72" text-anchor="middle" font-weight="700">${v}</text>`).join('')}
  <text x="162" y="30" text-anchor="middle" class="small">FRONT</text><text x="387" y="30" text-anchor="middle" class="small">REAR</text>
  <path d="M125,66 L50,66" class="ln-a"/><text x="20" y="110">dequeue() → 10</text>
  <path d="M530,66 L460,66" class="ln-a"/><text x="420" y="110">enqueue(50)</text>
</svg><div class="cap">Peeche se andar, aage se bahar.</div></div>
<div class="tablewrap"><table class="t">
<tr><th>Operation</th><th>Kaam</th><th>Time</th></tr>
<tr><td>enqueue(x)</td><td>rear par jodo</td><td>O(1)</td></tr>
<tr><td>dequeue()</td><td>front se nikaalo</td><td>O(1)</td></tr>
<tr><td>front()/peek()</td><td>front dekho</td><td>O(1)</td></tr>
</table></div>
<h3>Python mein queue: collections.deque</h3>
<pre><code>from collections import deque
q = deque()
q.append(10)      # enqueue
q.append(20)
print(q.popleft())  # dequeue → 10  (O(1))
print(q[0])         # front → 20</code></pre>
<div class="remember">Python list se queue mat banao: <code>list.pop(0)</code> <b>O(n)</b> hai, kyunki baaki sab elements ek-ek jagah khisakte hain. <code>deque.popleft()</code> O(1) hai.</div>`
    },
    {
      title: 'Linear queue ki problem aur Circular Queue',
      html: `<p>Array mein queue banaya. Front aage badhta gaya, rear aage badhta gaya. Ek din rear aakhri index par pahunch gaya, par aage ki jagah (jo dequeue se khaali hui) <b>bekaar</b> padi hai. Queue "full" bolega jabki jagah khaali hai!</p>
<p>Ilaaj: array ko <b>gol (circular)</b> maan lo. Aakhri index ke baad wapas 0. Jaise ghadi mein 12 ke baad 1 aata hai. Iske liye <b>modulo (%)</b> use karte hain.</p>
<div class="diagram"><svg viewBox="0 0 520 240">
  ${Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * 2 * Math.PI - Math.PI / 2; const x = 260 + 85 * Math.cos(a), y = 120 + 85 * Math.sin(a); const filled = [6, 7, 0, 1, 2].includes(i); return `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="24" class="${filled ? 'box-a' : 'box-s'}"/><text x="${x.toFixed(0)}" y="${(y + 5).toFixed(0)}" text-anchor="middle" font-weight="700">${filled ? 'x' : ''}</text><text x="${(260 + 125 * Math.cos(a)).toFixed(0)}" y="${(124 + 125 * Math.sin(a)).toFixed(0)}" text-anchor="middle" class="small">${i}</text>`; }).join('')}
  <text x="260" y="118" text-anchor="middle" font-weight="700">size 8</text>
  <text x="260" y="136" text-anchor="middle" class="small">front=6, rear=2</text>
  <text x="430" y="30" class="small">filled: 6,7,0,1,2</text>
</svg><div class="cap">Circular queue: 7 ke baad 0. Elements = 5.</div></div>
<p>Convention (GATE mein question padh ke confirm karna): <b>front</b> = pehle element ka index, <b>rear</b> = aakhri element ka index, array size <b>n</b>.</p>
<pre><code>enqueue: rear = (rear + 1) % n ;  arr[rear] = x
dequeue: x = arr[front] ; front = (front + 1) % n
Elements count = (rear - front + n) % n + 1</code></pre>
<p>Ek aur common convention: front ek <b>khaali</b> slot par rakho (ya rear "next free" par), aur ek slot hamesha khaali chhodo. Tab:</p>
<pre><code>Empty: front == rear
Full : (rear + 1) % n == front      # n-1 elements hi aa sakte hain</code></pre>
<div class="kid">Ek slot khaali kyun? Agar saare n slot bhar do toh full aur empty dono mein front == rear ho jayega, pata hi nahi chalega kaun sa hai. Isliye ek jagah ki "qurbani".</div>`
    },
    {
      title: 'Deque aur Priority Queue',
      html: `<p><b>Deque</b> (Double-Ended Queue, "deck" bolte hain): dono taraf se daal bhi sakte ho, nikaal bhi sakte ho. Isse stack bhi ban sakta hai aur queue bhi.</p>
<ul><li><b>Input-restricted deque</b>: daalna sirf ek taraf se, nikaalna dono taraf se.</li>
<li><b>Output-restricted deque</b>: daalna dono taraf se, nikaalna sirf ek taraf se.</li></ul>
<pre><code>from collections import deque
d = deque([1, 2, 3])
d.appendleft(0)   # [0,1,2,3]
d.append(4)       # [0,1,2,3,4]
d.popleft()       # 0 → [1,2,3,4]
d.pop()           # 4 → [1,2,3]</code></pre>
<p><b>Priority Queue</b>: line mein jo sabse "important" (jaise sabse chhota number) hai woh pehle nikalta hai, chahe baad mein aaya ho. Jaise hospital emergency. Ise <b>heap</b> se banate hain (Trees lesson mein): insert aur delete-min dono O(log n). Python: <code>heapq</code>.</p>`
    },
    {
      title: 'Do stacks se queue banana (GATE classic)',
      html: `<p>Do stacks lo: <b>S1 (inbox)</b> aur <b>S2 (outbox)</b>.</p>
<ul><li><b>enqueue(x)</b>: S1 mein push.</li>
<li><b>dequeue()</b>: agar S2 khaali hai, toh S1 ke saare elements pop karke S2 mein push karo (order ulta ho jaata hai, matlab sabse purana top par aa jaata hai). Phir S2 se pop.</li></ul>
<div class="diagram"><svg viewBox="0 0 520 170">
 <path d="M60,30 L60,150 L160,150 L160,30" class="ln" stroke-width="3"/><text x="110" y="168" text-anchor="middle" font-weight="700">S1</text>
 <rect x="66" y="115" width="88" height="30" class="box-s"/><text x="110" y="135" text-anchor="middle">1</text>
 <rect x="66" y="82" width="88" height="30" class="box-s"/><text x="110" y="102" text-anchor="middle">2</text>
 <rect x="66" y="49" width="88" height="30" class="box-s"/><text x="110" y="69" text-anchor="middle">3</text>
 <path d="M175,90 L330,90" class="ln-a"/><text x="252" y="80" text-anchor="middle" class="small">sab pop → push</text>
 <path d="M350,30 L350,150 L450,150 L450,30" class="ln" stroke-width="3"/><text x="400" y="168" text-anchor="middle" font-weight="700">S2</text>
 <rect x="356" y="115" width="88" height="30" class="box-s"/><text x="400" y="135" text-anchor="middle">3</text>
 <rect x="356" y="82" width="88" height="30" class="box-s"/><text x="400" y="102" text-anchor="middle">2</text>
 <rect x="356" y="49" width="88" height="30" class="box-a"/><text x="400" y="69" text-anchor="middle" font-weight="700">1 ← pop</text>
</svg></div>
<p>Ek dequeue <b>worst case O(n)</b> le sakta hai (transfer), par har element zindagi mein sirf ek baar transfer hota hai, isliye <b>amortized O(1)</b>.</p>
<div class="kid">Amortized = "average per operation, lambi series mein". Jaise mahine ka ek bada bill, par roz ka hisaab lagao toh chhota.</div>`
    }
  ],
  formulas: [
    'Queue = <b>FIFO</b>. enqueue rear par, dequeue front se. Dono O(1).',
    'Circular: next index = <b>(i + 1) % n</b>.',
    'front/rear dono element par point karein toh count = <b>(rear − front + n) % n + 1</b>.',
    'Ek slot khaali wala convention: empty ⇔ front == rear; full ⇔ <b>(rear+1) % n == front</b>; max n−1 elements.',
    'Do stacks se queue: dequeue worst O(n), <b>amortized O(1)</b>. Do queues se stack bhi ban sakta hai.',
    'Python: <code>deque.append</code> + <code>popleft</code> = queue (O(1)). <code>list.pop(0)</code> = O(n) ✘.',
    'BFS = queue, DFS = stack. Priority queue = heap.'
  ],
  traps: [
    'Circular queue ke formulas convention par depend karte hain. Question mein front/rear ki definition zaroor padho.',
    'Linear array queue mein "full" ka matlab yeh nahi ki saari jagah bhari hai (front ke peeche khaali jagah waste).',
    '<code>list.pop(0)</code> O(n) hai, isliye bade BFS mein slow.',
    'Do stacks wale queue mein transfer <b>sirf tab</b> hota hai jab S2 khaali ho. Har dequeue par nahi.'
  ],
  questions: [
    {
      type: 'mcq', level: 'Easy',
      q: 'Khaali queue: enqueue(1), enqueue(2), enqueue(3), dequeue(), enqueue(4), dequeue(). Ab front par kaun hai?',
      options: ['1', '2', '3', '4'],
      answer: 2,
      think: ['Har step ke baad queue likho (left = front).'],
      steps: ['[1,2,3]', 'dequeue → 1 gaya → [2,3]', 'enqueue 4 → [2,3,4]', 'dequeue → 2 gaya → [3,4]', 'Front = 3'],
      trick: 'Queue mein left se nikaalo, right mein daalo. Line likhte jao.'
    },
    {
      type: 'nat', level: 'Medium',
      q: 'Size 8 ke circular queue array (index 0 to 7) mein front = 6 (pehle element ka index) aur rear = 2 (aakhri element ka index) hai. Queue mein kitne elements hain?',
      answer: 5,
      think: ['Ghadi ki tarah ghumo: 6 se 2 tak.', 'Formula: (rear − front + n) % n + 1.'],
      steps: ['Filled indices: 6, 7, 0, 1, 2', 'Count = 5', 'Formula se: (2 − 6 + 8) % 8 + 1 = 4 + 1 = 5'],
      trick: 'Shak ho toh indices gin lo. Formula ka "+1" isliye kyunki dono ends shamil hain.'
    },
    {
      type: 'mcq', level: 'Medium',
      q: 'Size n ke circular queue mein ek slot khaali rakhne wala convention hai (front = rear matlab empty). Queue <b>full</b> kab maana jaata hai?',
      options: ['rear == n − 1', 'front == rear', '(rear + 1) % n == front', '(front + 1) % n == rear'],
      answer: 2,
      think: ['Full ka matlab: agar rear ek aage badha toh front se takra jayega.'],
      steps: ['Next rear position = (rear+1) % n', 'Agar woh front ke barabar hai, toh aur nahi daal sakte → full', 'front == rear toh empty ki condition hai'],
      trick: '"Agla kadam = front" → full. "Dono same" → empty.'
    },
    {
      type: 'nat', level: 'Hard',
      q: 'Queue do stacks S1 aur S2 se bana hai (enqueue = S1 mein push; dequeue = agar S2 khaali ho toh S1 ka sab S2 mein transfer karo, phir S2 se pop). Khaali queue par 5 enqueue aur phir 1 dequeue kiye. Kul kitne <b>push</b> operations hue (dono stacks milake)?',
      answer: 10,
      think: ['Push kahan-kahan hote hain? Enqueue mein, aur transfer mein.'],
      steps: ['5 enqueue → S1 mein 5 push', 'Dequeue: S2 khaali → S1 se 5 pop, S2 mein 5 push', 'Phir S2 se 1 pop (push nahi)', 'Total push = 5 + 5 = 10'],
      trick: 'Har element max 2 baar push hota hai (S1 mein, phir S2 mein). Isliye amortized O(1).'
    },
    {
      type: 'mcq', level: 'Easy',
      q: `Output kya hoga?<pre><code>from collections import deque
d = deque([1, 2, 3])
d.appendleft(0)
d.append(4)
d.popleft()
d.pop()
d.append(9)
print(list(d))</code></pre>`,
      options: ['[1, 2, 3, 9]', '[0, 1, 2, 3, 9]', '[9, 1, 2, 3]', '[1, 2, 3, 4, 9]'],
      answer: 0,
      think: ['appendleft/popleft = left side. append/pop = right side.'],
      steps: ['[0,1,2,3]', '[0,1,2,3,4]', 'popleft → [1,2,3,4]', 'pop → [1,2,3]', 'append 9 → [1,2,3,9]'],
      trick: '"left" naam mein ho toh left, warna right.'
    },
    {
      type: 'msq', level: 'Medium',
      q: 'Kaun se statements sahi hain?',
      options: ['Deque se stack aur queue dono implement ho sakte hain', 'Python mein list.pop(0) O(1) hai', 'BFS mein queue use hoti hai', 'Do stacks wali queue mein har dequeue worst case O(1) hai'],
      answer: [0, 2],
      think: ['Har statement ko concept se match karo.'],
      steps: ['A: ek hi end use karo → stack; alag ends → queue ✔', 'B: pop(0) mein baaki shift hote hain → O(n) ✘', 'C: BFS level-wise → queue ✔', 'D: worst case O(n) (transfer), amortized O(1) ✘'],
      trick: '"Worst case" aur "amortized" mein farak yaad rakho, GATE isi par MSQ banata hai.'
    }
  ]
});
