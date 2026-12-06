addTopic({
  id: 'linked-list', subject: 'dsa', order: 5, group: 'Basic Data Structures', emoji: '🚃',
  title: 'Linked List',
  tagline: 'Train ke dabbe: har dabba agle dabbe se juda hai',
  story: `<p>Beta, train dekhi hai na? Har dabba agle dabbe se ek <b>hook (kunda)</b> se juda hota hai. Engine se shuru karo aur hook pakadte-pakadte aakhri dabbe tak pahunch jao. Naya dabba jodna ho? Bas do hook badlo, poori train khiskaani nahi padti.</p>
  <p>Array ek <b>building ki line mein bane flats</b> jaise hai: flat number pata ho toh seedha pahunch jao (fast), par beech mein naya flat banana ho toh sabko khiskaana padega (slow). <b>Linked list</b> train jaisi hai: beech mein jodna aasaan, par 50th dabba chahiye toh engine se gin ke jaana padega.</p>`,
  sections: [
    {
      title: 'Node: data + next ka pointer',
      html: `<div class="diagram"><svg viewBox="0 0 600 120">
 <text x="10" y="64" font-weight="700">head</text><path d="M50,60 L78,60" class="ln-a"/>
 ${[10, 20, 30, 40].map((v, i) => `<rect x="${80 + i * 125}" y="40" width="55" height="40" class="box-a"/><text x="${107 + i * 125}" y="66" text-anchor="middle" font-weight="700">${v}</text><rect x="${135 + i * 125}" y="40" width="35" height="40" class="box-s"/><circle cx="${152 + i * 125}" cy="60" r="4" fill="#d9480f"/>${i < 3 ? `<path d="M${152 + i * 125},60 L${203 + i * 125},60" class="ln-a"/>` : `<text x="${195 + i * 125}" y="66" font-weight="700">None</text>`}`).join('')}
 <text x="107" y="100" text-anchor="middle" class="small">data</text><text x="152" y="100" text-anchor="middle" class="small">next</text>
</svg><div class="cap">Singly linked list. Aakhri node ka next = None (khaali).</div></div>
<pre><code>class Node:
    def __init__(self, val):
        self.val = val
        self.next = None

# 10 -> 20 -> 30
head = Node(10)
head.next = Node(20)
head.next.next = Node(30)

cur = head               # traverse: engine se shuru
while cur:
    print(cur.val)
    cur = cur.next       # agle dabbe par jao</code></pre>`
    },
    {
      title: 'Array vs Linked List (yeh table GATE ka dil hai)',
      html: `<div class="tablewrap"><table class="t">
<tr><th>Kaam</th><th>Array</th><th>Singly Linked List</th></tr>
<tr><td>i-th element padhna</td><td><b>O(1)</b></td><td>O(n)</td></tr>
<tr><td>Shuru mein insert/delete</td><td>O(n) (sab khiskao)</td><td><b>O(1)</b></td></tr>
<tr><td>Aakhir mein insert</td><td>O(1) amortized</td><td>O(n), tail pointer ho toh O(1)</td></tr>
<tr><td>Aakhri node delete</td><td>O(1)</td><td><b>O(n)</b> (tail ho tab bhi! pichhla node chahiye)</td></tr>
<tr><td>Search (unsorted)</td><td>O(n)</td><td>O(n)</td></tr>
<tr><td>Binary search</td><td>O(log n) (sorted ho toh)</td><td>Fayda nahi (beech tak jaana hi O(n))</td></tr>
<tr><td>Extra memory</td><td>Nahi</td><td>Har node mein pointer</td></tr>
</table></div>
<div class="kid">Linked list mein kisi node ko delete karne ke liye uske <b>pichhle</b> node ka hook badalna padta hai. Singly list mein peeche jaane ka raasta nahi, isliye head se chalna padta hai.</div>`
    },
    {
      title: 'Insert aur Delete (hook badalna)',
      html: `<h3>Shuru mein insert: O(1)</h3>
<pre><code>new = Node(5)
new.next = head      # pehle naye dabbe ko engine se jodo
head = new           # phir engine naya dabba</code></pre>
<h3>Node p ke baad insert</h3>
<pre><code>new.next = p.next    # ORDER IMPORTANT: pehle naya dabba aage wale se jode
p.next = new         # phir p naye dabbe se jude</code></pre>
<div class="remember">Order ulta kiya (pehle <code>p.next = new</code>) toh baaki train ka pata kho jayega! Hamesha <b>pehle naye node ka next set karo</b>.</div>
<h3>p ke baad wala node delete</h3>
<pre><code>p.next = p.next.next   # beech wale ko skip kar do</code></pre>
<h3>Jadoo: sirf us node ka pointer diya hai (head nahi), use delete karo</h3>
<pre><code># p aakhri node nahi hai
p.val = p.next.val       # agle ka data copy kar lo
p.next = p.next.next     # agla delete kar do   → O(1)</code></pre>`
    },
    {
      title: 'Doubly aur Circular linked list',
      html: `<div class="diagram"><svg viewBox="0 0 560 110">
 ${[10, 20, 30].map((v, i) => `<rect x="${40 + i * 180}" y="35" width="30" height="40" class="box-s"/><rect x="${70 + i * 180}" y="35" width="50" height="40" class="box-a"/><text x="${95 + i * 180}" y="61" text-anchor="middle" font-weight="700">${v}</text><rect x="${120 + i * 180}" y="35" width="30" height="40" class="box-s"/>`).join('')}
 <path d="M135,48 L218,48" class="ln-a"/><path d="M315,48 L398,48" class="ln-a"/>
 <path d="M220,64 L137,64" class="ln"/><path d="M400,64 L317,64" class="ln"/>
 <text x="55" y="100" text-anchor="middle" class="small">prev</text><text x="135" y="100" text-anchor="middle" class="small">next</text>
</svg><div class="cap">Doubly: har node ke paas prev aur next dono. Peeche bhi ja sakte ho.</div></div>
<pre><code># Doubly list se beech wala node p delete:
p.prev.next = p.next
p.next.prev = p.prev        # O(1), pichhla node dhoondhna nahi padta</code></pre>
<p><b>Circular list</b>: aakhri node ka next wapas head par. Koi None nahi. Round-robin scheduling (sabko baari-baari) mein kaam aata hai. Traverse karte waqt ruko jab <b>wapas head</b> aa jao, warna loop kabhi khatam nahi hoga.</p>`
    },
    {
      title: 'Teen famous tricks: Reverse, Middle, Cycle',
      html: `<h3>1. List ulti karna (3 pointers: prev, cur, nxt)</h3>
<pre><code>def reverse(head):
    prev = None
    cur = head
    while cur:
        nxt = cur.next     # agla yaad rakho
        cur.next = prev    # hook ulta karo
        prev = cur         # sab ek kadam aage
        cur = nxt
    return prev            # naya head</code></pre>
<div class="diagram"><svg viewBox="0 0 560 90">
 <text x="10" y="30" class="small">Pehle:</text><text x="80" y="30" font-weight="700">None  1 → 2 → 3 → None</text>
 <text x="10" y="70" class="small">Baad:</text><text x="80" y="70" font-weight="700">None ← 1 ← 2 ← 3  (head = 3)</text>
</svg></div>
<h3>2. Beech ka node (Slow-Fast / Kachhua-Khargosh)</h3>
<p>Kachhua ek kadam chalta hai, khargosh do. Jab khargosh aakhir pahunche, kachhua beech mein hoga.</p>
<pre><code>slow = fast = head
while fast and fast.next:
    slow = slow.next
    fast = fast.next.next
# slow = middle (even length mein doosra middle)</code></pre>
<h3>3. Cycle (loop) hai ya nahi? Floyd's algorithm</h3>
<p>Wahi kachhua-khargosh. Agar list mein gol chakkar hai toh tez wala kabhi na kabhi peeche se aakar dheere wale ko pakad lega (jaise race track par). Agar <code>fast</code> None tak pahunch gaya toh cycle nahi hai. Time O(n), extra space O(1).</p>`
    }
  ],
  formulas: [
    'Array: access O(1), beech mein insert O(n). Linked list: access O(n), (pointer pata ho toh) insert O(1).',
    'Singly list mein <b>aakhri node delete = O(n)</b>, tail pointer ho tab bhi.',
    'Insert after p: <b>pehle <code>new.next = p.next</code></b>, phir <code>p.next = new</code>.',
    'Sirf node p diya hai: data agle se copy karo, agla delete karo (O(1), last node par nahi chalega).',
    'Reverse: prev/cur/nxt teen pointer, O(n) time, O(1) space.',
    'Slow-fast: middle dhoondho, cycle pakdo (Floyd). Dono O(n), O(1) space.',
    'Doubly delete: <code>p.prev.next = p.next; p.next.prev = p.prev</code>.'
  ],
  traps: [
    'Linked list par binary search O(log n) nahi hota (middle tak pahunchna hi O(n)).',
    'Pointer update ka <b>order</b> galat toh baaki list kho jaati hai.',
    'Circular list traverse mein <code>while cur:</code> infinite loop hai. <code>cur != head</code> check karo.',
    'Recursion se list print karo aur print call ke <b>baad</b> ho → ulta order print hota hai.'
  ],
  questions: []
});
