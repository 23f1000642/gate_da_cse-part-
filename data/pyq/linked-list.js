addPYQ('linked-list', {
  trend: `<p><b>Linked list ke 19 objective PYQs (1987–2026)</b> dekhe. Pattern bilkul saaf hai:</p>
<div class="tablewrap"><table class="t">
<tr><th>Pattern</th><th>Kitni baar</th><th>Example PYQs</th></tr>
<tr><td><b>Kis operation ki time complexity kya hai</b> (search, delete, insert sorted, reverse, concat)</td><td>9</td><td>CSE 1997, 2002, 2016, 2020, 2022, 2023, IT 2004</td></tr>
<tr><td><b>Code padho, output batao</b> (rearrange, move-to-front, join, delete-if-found)</td><td>6</td><td>CSE 2008, 2010, 2017, 2025, 2026, IT 2005</td></tr>
<tr><td><b>Recursive function list pe kya check karta hai</b></td><td>1</td><td>CSE 2003</td></tr>
<tr><td><b>Circular list / queue ka pointer kahan rakhein</b></td><td>2</td><td>CSE 1987, 2004</td></tr>
<tr><td><b>Linked list kis kaam ke liye theek nahi</b> (binary search!)</td><td>2</td><td>CSE 1994, 1995</td></tr>
</table></div>
<div class="remember">Topper ka rule: linked list mein <b>"pahunchna" mehenga hai, "jodna-todna" sasta</b>. Kisi node tak jaana O(n), par pointer mil gaya toh link badalna O(1). Har complexity sawal mein pehle poocho: "pointer diya hai ya dhoondhna padega?" aur "previous node chahiye kya?"</div>
<div class="remember">Code waale sawal: kaagaz pe 3–4 node ki chhoti list banao, har line ke baad arrows dobara banao. GATE ka 2025 aur 2026 wala dono yahi maangte hain.</div>`,
  qs: [
    {
      pyq: 'GATE CSE 2026', type: 'mcq', level: 'Easy',
      q: `Consider the following code snippet in C language that computes the number of nodes in a non-empty singly linked list pointed to by the pointer variable head.<pre><code>struct node{
    int elt;
    struct node *next;
};
int getListSize (struct node *head)
{
    if( E1 ) return 1;
    return E2;
}</code></pre>Which one of the following options gives the correct replacements for the expressions E1 and E2?`,
      options: ['E1: head == NULL &nbsp; E2: 1 + getListSize(head)', 'E1: head->next == NULL &nbsp; E2: 1 + getListSize(head->next)', 'E1: head == NULL &nbsp; E2: 1 + getListSize(head->next)', 'E1: head->next == NULL &nbsp; E2: 1 + getListSize(head)'],
      answer: 1,
      think: ['Base case dekho: "<b>return 1</b>". Yaani jab base case lage tab ek node bachi honi chahiye, zero nahi.', 'Ek node bachi hai matlab head ke baad kuch nahi: <code>head->next == NULL</code>.', 'Recursive step mein list chhoti honi chahiye, warna infinite recursion. Toh <code>head->next</code> pe call karo.'],
      steps: ['Option A, D: <code>getListSize(head)</code> pe dobara call, list chhoti hi nahi hui. Infinite recursion. Out.', 'Option C: base case <code>head == NULL</code> pe 1 return karta hai. 1 node ki list: 1 + size(NULL) = 1 + 1 = 2. Galat ginti. Out.', 'Option B: 1 node: head->next == NULL, return 1. Sahi. 3 node: 1 + 1 + 1 = 3. Sahi.', 'Answer = <b>B</b>'],
      trick: 'Recursion ke sawal mein do check: (1) base case ki value sahi hai? (2) har call mein input chhota ho raha hai? Dono 2-node list pe test kar lo, 20 second ka kaam.'
    },
    {
      pyq: 'GATE CSE 2025', type: 'nat', level: 'Medium',
      q: `Let LIST be a datatype for an implementation of linked list defined as follows:<pre><code>typedef struct list {
  int data;
  struct list *next;
} LIST;</code></pre>Suppose a program has created two linked lists, L1 and L2, whose contents are given below. L1 contains 9 nodes, and L2 contains 7 nodes.<br><br><b>L1:</b> 1 → 7 → 12 → 3 → 9 → 5 → 11 → 15 → 8 → NULL<br><b>L2:</b> 1 → 11 → 6 → 9 → 15 → 12 → 4 → NULL<br><br>Consider the following C program segment that modifies the list L1. The number of nodes that will be there in L1 after the execution of the code segment is ______ (Answer in integer)<pre><code>int find (int query, LIST *list) {
  while (list != NULL) {
    if(list->data == query) return 1;
    list = list->next;
  }
  return 0;
}
int main (){
  ... ... ...
  ptr1=L1; ptr2=L2;
  while (ptr1->next != NULL){
    query = ptr1->next->data;
    if (find (query, L2))
      ptr1->next = ptr1->next->next;
    else ptr1 = ptr1->next;
  }
  ... .... ...
  return 0;
}</code></pre>`,
      answer: 5,
      think: ['<code>find</code> sirf batata hai ki value L2 mein hai ya nahi.', 'Main loop hamesha <b>agle</b> node (<code>ptr1->next</code>) ko check karta hai. Agar woh L2 mein hai toh use list se hata deta hai (bypass), aur ptr1 wahin rukta hai. Nahi hai toh aage badhta hai.', 'Dhyan do: pehla node (1) kabhi check hi nahi hota, kyunki check hamesha next ka hota hai. Ye GATE ka jaal hai!'],
      steps: ['L2 ka set = {1, 11, 6, 9, 15, 12, 4}.', 'Pehla node 1 hamesha bachega (check nahi hota, bhale hi L2 mein hai).', 'Baaki L1: 7 (nahi hai, rakho), 12 (hai, hatao), 3 (rakho), 9 (hatao), 5 (rakho), 11 (hatao), 15 (hatao), 8 (rakho).', 'Bachi list: 1 → 7 → 3 → 5 → 8', 'Answer = <b>5</b>'],
      trick: '"ptr->next ko check karo" style loop mein <b>head node kabhi delete nahi hota</b>. Isliye answer = 1 + (baaki nodes jo L2 mein nahi). Bahut log 1 ko bhi hata ke 4 likh dete hain.'
    },
    {
      pyq: 'GATE CSE 2023', type: 'mcq', level: 'Easy',
      q: `Let SLLdel be a function that deletes a node in a singly-linked list given a pointer to the node and a pointer to the head of the list. Similarly, let DLLdel be another function that deletes a node in a doubly-linked list given a pointer to the node and a pointer to the head of the list.<br>Let n denote the number of nodes in each of the linked lists. Which one of the following choices is TRUE about the worst-case time complexity of SLLdel and DLLdel?`,
      options: ['SLLdel is O(1) and DLLdel is O(n)', 'Both SLLdel and DLLdel are O(log(n))', 'Both SLLdel and DLLdel are O(1)', 'SLLdel is O(n) and DLLdel is O(1)'],
      answer: 3,
      think: ['Delete karne ke liye kya chahiye? <b>Pichhle node</b> ka next badalna padta hai.', 'Singly list mein pichhla node pata nahi. Head se chalke dhoondhna padega: O(n).', 'Doubly list mein <code>x->prev</code> seedha mil jaata hai: O(1).'],
      steps: ['SLL: head se chalo jab tak <code>p->next == x</code> na mile. Worst case x last node hai: n−1 steps. O(n).', 'DLL: <code>x->prev->next = x->next; x->next->prev = x->prev;</code> Sirf 2 line, O(1).', 'Answer = <b>D</b>'],
      trick: 'Singly = "peeche dekh nahi sakta" = O(n). Doubly = "peeche wala haath mein" = O(1). (Copy-next-data waala trick last node pe fail hota hai, isliye worst case O(n) hi rehta hai.)'
    },
    {
      pyq: 'GATE CSE 2022', type: 'mcq', level: 'Easy',
      q: `Consider the problem of reversing a singly linked list. To take an example, given the linked list<br>head → a → b → c → d → e → NULL<br>the reversed linked list should look like<br>head → e → d → c → b → a → NULL<br><br>Which one of the following statements is TRUE about the time complexity of algorithms that solve the above problem in O(1) space?`,
      options: ['The best algorithm for the problem takes θ(n) time in the worst case.', 'The best algorithm for the problem takes θ(n log n) time in the worst case.', 'The best algorithm for the problem takes θ(n<sup>2</sup>) time in the worst case.', 'It is not possible to reverse a singly linked list in O(1) space.'],
      answer: 0,
      think: ['Har node ko kam se kam ek baar chhoona padega (uska arrow ulta karna hai), toh n se kam ho hi nahi sakta.', 'Kya teen pointer (prev, cur, next) se ek pass mein ho jaata hai? Haan! Toh O(n) time, O(1) space.'],
      steps: ['prev = NULL, cur = head.', 'Loop: next = cur->next; cur->next = prev; prev = cur; cur = next.', 'Har node ek baar, extra sirf 3 pointer. Time θ(n), space O(1).', 'Answer = <b>A</b>'],
      trick: 'Reverse = 3 pointer ka naach: <b>save next, ulta karo, aage badho</b>. Hamesha θ(n), O(1) space.'
    },
    {
      pyq: 'GATE CSE 2020', type: 'mcq', level: 'Easy',
      q: `What is the worst case time complexity of inserting n elements into an empty linked list, if the linked list needs to be maintained in sorted order?`,
      options: ['θ(n)', 'θ(n log n)', 'θ(n<sup>2</sup>)', 'θ(1)'],
      answer: 2,
      think: ['Ek element sorted list mein daalne ke liye sahi jagah dhoondhni padti hai. Linked list pe binary search nahi chalta (beech mein seedha jump nahi kar sakte).', 'Toh i-th insert mein worst case i steps.'],
      steps: ['Insert 1: 0 steps, insert 2: 1 step, ... insert n: n−1 steps.', 'Total = 0 + 1 + ... + (n−1) = n(n−1)/2.', 'Ye θ(n<sup>2</sup>) hai.', 'Answer = <b>C</b>'],
      trick: 'Linked list mein "sorted rakhna" = insertion sort jaisa = n<sup>2</sup>. θ(n log n) tab hota jab binary search chal paata, jo linked list pe nahi chalta.'
    },
    {
      pyq: 'GATE CSE 2017', type: 'mcq', level: 'Easy',
      q: `Consider the C code fragment given below.<pre><code>typedef struct node {
  int data;
  node* next;
} node;

void join(node* m, node* n) {
  node* p = n;
  while(p->next != NULL) {
    p = p->next;
  }
  p->next = m;
}</code></pre>Assuming that m and n point to valid NULL-terminated linked lists, invocation of join will`,
      options: ['append list m to the end of list n for all inputs.', 'either cause a null pointer dereference or append list m to the end of list n.', 'cause a null pointer dereference for all inputs.', 'append list n to the end of list m for all inputs.'],
      answer: 1,
      think: ['Code n ke last node tak jaata hai aur uske baad m jod deta hai. Toh normal case mein "n ke end mein m".', 'Par "valid NULL-terminated list" mein <b>khaali list</b> bhi aati hai! Agar n = NULL toh pehli line hi <code>p->next</code> pe crash.'],
      steps: ['n non-empty: p last node tak, p->next = m. m, n ke end mein jud gaya.', 'n empty (NULL): <code>p->next</code> = NULL ka dereference. Crash.', 'Toh "kabhi crash, kabhi append". Answer = <b>B</b>'],
      trick: 'GATE ka favourite jaal: <b>empty list</b> ka case. Koi bhi linked list code dekho, pehle NULL daal ke socho.'
    },
    {
      pyq: 'GATE CSE 2016', type: 'mcq', level: 'Medium',
      q: `N items are stored in a sorted doubly linked list. For a <i>delete</i> operation, a pointer is provided to the record to be deleted. For a <i>decrease-key</i> operation, a pointer is provided to the record on which the operation is to be performed.<br>An algorithm performs the following operations on the list in this order: Θ(N) <i>delete</i>, O(log N) <i>insert</i>, O(log N) <i>find</i>, and Θ(N) <i>decrease-key</i>. What is the time complexity of all these operations put together?`,
      options: ['O(log<sup>2</sup> N)', 'O(N)', 'O(N<sup>2</sup>)', 'Θ(N<sup>2</sup> log N)'],
      answer: 2,
      think: ['Yahan Θ(N), O(log N) <b>operations ki ginti</b> hai, cost nahi. Ye samajhna hi aadha sawal hai.', 'Ab har operation ki cost sorted doubly list pe nikalo, phir (ginti × cost) jodo.'],
      steps: ['Delete (pointer diya, doubly): O(1). N baar → O(N).', 'Insert (sorted jagah dhoondhni): O(N). log N baar → O(N log N).', 'Find: O(N). log N baar → O(N log N).', 'Decrease-key: value ghati, sorted order bachane ke liye node ko peeche khiskaana, O(N). N baar → O(N<sup>2</sup>).', 'Total = O(N<sup>2</sup>). Answer = <b>C</b>'],
      trick: 'Sorted list mein jo bhi operation "jagah dhoondhta" hai (insert, find, decrease-key) woh O(N). Sabse bada term jeetega: N × N = N<sup>2</sup>.'
    },
    {
      pyq: 'GATE CSE 2010', type: 'mcq', level: 'Medium',
      q: `The following C function takes a singly-linked list as input argument. It modifies the list by moving the last element to the front of the list and returns the modified list. Some part of the code is left blank.<pre><code>typedef struct node {
  int value;
  struct node *next;
} Node;
Node *move_to_front(Node *head) {
  Node *p, *q;
  if ((head == NULL) || (head->next == NULL))
    return head;
  q = NULL;
  p = head;
  while (p->next != NULL) {
    q = p;
    p = p->next;
  }
  _______________
  return head;
}</code></pre>Choose the correct alternative to replace the blank line.`,
      options: ['q = NULL; p->next = head; head = p;', 'q->next = NULL; head = p; p->next = head;', 'head = p; p->next = q; q->next = NULL;', 'q->next = NULL; p->next = head; head = p;'],
      answer: 3,
      think: ['Loop ke baad: p = last node, q = second-last node.', 'Teen kaam chahiye: (1) second-last ko naya last banao, (2) last ko purane head se jodo, (3) head ko last pe le aao.', 'Order matter karta hai: head badalne se <b>pehle</b> p->next = head likhna hai.'],
      steps: ['Chhota example: 1 → 2 → 3. p = 3, q = 2.', 'D: q->next = NULL (1 → 2), p->next = head (3 → 1 → 2), head = p. Result 3 → 1 → 2. Sahi.', 'B: head = p pehle kar diya, phir p->next = head = p, yaani 3 khud ko point karta hai. Loop ban gaya. Galat.', 'A: q = NULL se list ka 2 → 3 link toota hi nahi, cycle ban jaati hai. C: 3 → 2, list kho gayi. Galat.', 'Answer = <b>D</b>'],
      trick: 'Pointer badalne ka golden order: <b>pehle naya link jodo, phir purana naam (head) badlo</b>. 3-node list pe har option chala lo.'
    },
    {
      pyq: 'GATE CSE 2008', type: 'mcq', level: 'Medium',
      q: `The following C function takes a single-linked list of integers as a parameter and rearranges the elements of the list. The function is called with the list containing the integers 1, 2, 3, 4, 5, 6, 7 in the given order. What will be the contents of the list after function completes execution?<pre><code>struct node {
  int value;
  struct node *next;
};
void rearrange(struct node *list) {
  struct node *p, *q;
  int temp;
  if (!list || !list -> next) return;
  p = list; q = list -> next;
  while(q) {
    temp = p -> value; p->value = q -> value;
    q->value = temp; p = q ->next;
    q = p? p ->next : 0;
  }
}</code></pre>`,
      options: ['1, 2, 3, 4, 5, 6, 7', '2, 1, 4, 3, 6, 5, 7', '1, 3, 2, 5, 4, 7, 6', '2, 3, 4, 5, 6, 7, 1'],
      answer: 1,
      think: ['p aur q hamesha do padosi nodes hain. Loop unki values swap karta hai.', 'Phir p = q->next, yaani do kadam aage. Toh ye (1,2), (3,4), (5,6) ke <b>pairs swap</b> karta hai.', '7 akela bachta hai: p = 7, q = NULL, loop ruk jaata hai.'],
      steps: ['(1,2) swap → 2,1. p = 3, q = 4.', '(3,4) swap → 4,3. p = 5, q = 6.', '(5,6) swap → 6,5. p = 7, q = 7->next = NULL. Stop.', 'List: 2, 1, 4, 3, 6, 5, 7. Answer = <b>B</b>'],
      trick: '"p = q->next" dikhe = do-do ke jode mein kaam. Odd length ho toh last element apni jagah rehta hai.'
    },
    {
      pyq: 'GATE IT 2005', type: 'mcq', level: 'Medium',
      q: `The following C function takes a singly-linked list of integers as a parameter and rearranges the elements of the list. The list is represented as pointer to a structure. The function is called with the list containing the integers 1, 2, 3, 4, 5, 6, 7 in the given order. What will be the contents of the list after the function completes execution?<pre><code>struct node {int value; struct node *next;};
void rearrange (struct node *list) {
  struct node *p, *q;
  int temp;
  if (!list || !list -> next) return;
  p = list; q = list -> next;
  while (q) {
    temp = p -> value;
    p -> value = q -> value;
    q -> value = temp;
    p = q -> next;
    q = p ? p -> next : 0;
  }
}</code></pre>`,
      options: ['1, 2, 3, 4, 5, 6, 7', '2, 1, 4, 3, 6, 5, 7', '1, 3, 2, 5, 4, 7, 6', '2, 3, 4, 5, 6, 7, 1'],
      answer: 1,
      think: ['Ye bilkul wahi code hai jo GATE CSE 2008 mein aaya (pehle IT 2005 mein aaya tha). PYQ repeat hote hain!', 'p, q padosi; values swap; phir do kadam aage.'],
      steps: ['Pairs: (1,2) → 2,1; (3,4) → 4,3; (5,6) → 6,5; 7 akela.', 'Result: 2, 1, 4, 3, 6, 5, 7. Answer = <b>B</b>'],
      trick: 'GATE purane sawal dobara poochta hai. PYQ ek baar solve kiya toh doosri baar 10 second.'
    },
    {
      pyq: 'GATE CSE 2004', type: 'mcq', level: 'Medium',
      q: `A circularly linked list is used to represent a Queue. A single variable p is used to access the Queue. To which node should p point such that both the operations enQueue and deQueue can be performed in constant time?<br><br>(Figure: Front → ... → Rear, and Rear's next points back to Front. p → ?)`,
      options: ['rear node', 'front node', 'not possible with a single pointer', 'node next to front'],
      answer: 0,
      think: ['Queue ko do jagah haath chahiye: front (deQueue) aur rear (enQueue).', 'Circular list mein rear->next = front. Toh agar p rear pe hai, front bhi ek kadam mein mil jaata hai!', 'Ulta socho: p front pe ho toh rear tak jaane ke liye poori list ghoomni padegi, O(n).'],
      steps: ['p = rear. Front = p->next. Dono O(1) mein mil gaye.', 'enQueue(x): x->next = p->next; p->next = x; p = x. O(1).', 'deQueue: f = p->next; p->next = f->next; free(f). O(1).', 'Answer = <b>A</b>'],
      trick: 'Circular list mein <b>hamesha last (rear) node ka pointer rakho</b>, kyunki usse first bhi free mein milta hai.'
    },
    {
      pyq: 'GATE CSE 2004', type: 'mcq', level: 'Easy',
      q: `Suppose each set is represented as a linked list with elements in arbitrary order. Which of the operations among <i>union, intersection, membership, cardinality</i> will be the slowest?`,
      options: ['union only', 'intersection, membership', 'membership, cardinality', 'union, intersection'],
      answer: 3,
      think: ['Har operation ka cost nikalo, sets ka size m aur n maan ke. Elements <b>arbitrary order</b> mein hain, toh sorting ka fayda nahi.'],
      steps: ['Membership: ek element dhoondho, O(n).', 'Cardinality: list gino, O(n) (ya counter ho toh O(1)).', 'Intersection: A ke har element ko B mein dhoondho, O(mn).', 'Union: duplicate na aaye, isliye bhi har element check karna padega, O(mn).', 'Sabse slow: union aur intersection. Answer = <b>D</b>'],
      trick: 'Jahan <b>do lists ko aapas mein compare</b> karna pade (union, intersection) wahan m × n. Ek list wale kaam O(n).'
    },
    {
      pyq: 'GATE IT 2004', type: 'mcq', level: 'Medium',
      q: `Let P be a singly linked list. Let Q be the pointer to an intermediate node x in the list. What is the worst-case time complexity of the best-known algorithm to delete the node x from the list?`,
      options: ['O(n)', 'O(log<sup>2</sup> n)', 'O(log n)', 'O(1)'],
      answer: 0,
      think: ['Ye sawal "ambiguous" tag ke saath hai. Ek trick hai: agle node ka data x mein copy karo aur agla node hata do, O(1).', 'Par "worst case" aur "best-known algorithm" ka matlab hai har case pe chale. Agar x last node ho toh agla node hai hi nahi, trick fail.', 'Isliye official answer O(n): pichhla node head se dhoondhna padta hai.'],
      steps: ['Normal tarika: head se chalo jab tak prev->next == Q na mile, phir prev->next = Q->next. Worst O(n).', 'Copy trick sirf tab chalta hai jab x ke baad node ho, aur dusre pointers bhi galat ho jaate hain.', 'Official key: Answer = <b>A</b> (O(n))'],
      trick: 'Singly list mein "pointer to x diya, x delete karo" ka GATE answer O(n). Same idea GATE 2023 (SLLdel = O(n)) mein bhi aaya.'
    },
    {
      pyq: 'GATE CSE 2003', type: 'mcq', level: 'Easy',
      q: `Consider the function f defined below.<pre><code>struct item {
  int data;
  struct item * next;
};
int f(struct item *p) {
  return ((p == NULL) || (p->next == NULL)||
          ((p->data &lt;= p ->next -> data) &amp;&amp;
           f(p->next)));
}</code></pre>For a given linked list p, the function f returns 1 if and only if`,
      options: ['the list is empty or has exactly one element', 'the elements in the list are sorted in non-decreasing order of data value', 'the elements in the list are sorted in non-increasing order of data value', 'not all elements in the list have the same data value'],
      answer: 1,
      think: ['Recursion ko English mein padho: "list khaali hai, ya ek element hai, ya (pehla ≤ doosra AUR baaki list bhi aisi hi hai)".', 'Har padosi jodi mein left ≤ right. Matlab badhta hua (barabar bhi chalega) order.'],
      steps: ['1 → 2 → 2 → 5: 1≤2, 2≤2, 2≤5, sab true. f = 1.', '3 → 1: 3 ≤ 1 false. f = 0.', 'Equal values allowed (≤), toh "non-decreasing". Answer = <b>B</b>', 'A galat kyunki lambi sorted list pe bhi 1 deta hai, "if and only if" toot jaata hai.'],
      trick: '<code>&lt;=</code> = non-decreasing, <code>&lt;</code> = strictly increasing, <code>&gt;=</code> = non-increasing. Sign padho, answer mil gaya.'
    },
    {
      pyq: 'GATE CSE 2002', type: 'mcq', level: 'Easy',
      q: `In the worst case, the number of comparisons needed to search a single linked list of length n for a given element is`,
      options: ['log n', 'n/2', 'log<sub>2</sub> n − 1', 'n'],
      answer: 3,
      think: ['Linked list mein beech mein jump nahi kar sakte, ek-ek karke chalna padta hai.', 'Worst case: element last pe hai ya hai hi nahi.'],
      steps: ['Har node pe ek comparison. n nodes → n comparisons.', 'n/2 average case hai, worst nahi. log n binary search ka hai, jo yahan nahi chalta.', 'Answer = <b>D</b>'],
      trick: 'Linked list search = linear search = worst n. "log" dikhe linked list ke saath toh shak karo.'
    },
    {
      pyq: 'GATE CSE 1997', type: 'mcq', level: 'Easy',
      q: `The concatenation of two lists is to be performed in O(1) time. Which of the following implementations of a list should be used?`,
      options: ['Singly linked list', 'Doubly linked list', 'Circular doubly linked list', 'Array implementation of list'],
      answer: 2,
      think: ['Concatenate = pehli list ke <b>last</b> ko doosri list ke <b>first</b> se jodna.', 'Toh pehli list ka last node O(1) mein milna chahiye.'],
      steps: ['Singly / doubly (sirf head pointer): last tak jaana O(n).', 'Array: naya array, copy, O(n).', 'Circular doubly: head->prev = last! O(1) mein mil gaya. Sirf 4 pointer badlo.', 'Answer = <b>C</b>'],
      trick: '"Last node free mein chahiye" = circular list. Doubly + circular = head->prev hi tail hai.'
    },
    {
      pyq: 'GATE CSE 1995', type: 'mcq', level: 'Easy',
      q: `Which of the following statements is true?<ol type="I"><li>As the number of entries in a hash table increases, the number of collisions increases.</li><li>Recursive programs are efficient</li><li>The worst case complexity for Quicksort is O(n<sup>2</sup>)</li><li>Binary search using a linear linked list is efficient</li></ol>`,
      options: ['I and II', 'II and III', 'I and IV', 'I and III'],
      answer: 3,
      think: ['Har statement ko alag se true/false karo. Mixed-topic sawal hai.'],
      steps: ['I: table bharti hai toh takkar (collision) badhti hai. True.', 'II: recursion mein function call ka overhead aur stack space. "Efficient" general mein nahi. False.', 'III: Quicksort worst case (sorted input, bura pivot) O(n<sup>2</sup>). True.', 'IV: linked list mein middle tak jaana hi O(n), binary search bekaar. False.', 'Answer = <b>D</b> (I and III)'],
      trick: 'Linked list + binary search = hamesha "not efficient". Ye GATE mein 2 baar aa chuka hai (1994, 1995).'
    },
    {
      pyq: 'GATE CSE 1994', type: 'mcq', level: 'Easy',
      q: `Linked lists are not suitable data structures for which one of the following problems?`,
      options: ['Insertion sort', 'Binary search', 'Radix sort', 'Polynomial manipulation'],
      answer: 1,
      think: ['Binary search ka dil hai "seedha middle pe jump". Array mein a[mid] O(1). Linked list mein middle tak chalna O(n).'],
      steps: ['Insertion sort: linked list pe aaram se chalta hai (insert O(1)).', 'Radix sort: buckets aksar linked lists hi hote hain.', 'Polynomial: har term ek node, classic linked list use.', 'Binary search: random access chahiye, linked list mein nahi. Answer = <b>B</b>'],
      trick: 'Random access (index se seedha pahunchna) chahiye? Array. Baar-baar beech mein insert/delete? Linked list.'
    },
    {
      pyq: 'GATE CSE 1987', type: 'mcq', level: 'Easy',
      q: `In a circular linked list organization, insertion of a record involves modification of`,
      options: ['One pointer.', 'Two pointers.', 'Multiple pointers.', 'No pointer.'],
      answer: 1,
      think: ['Naya node X, node A ke baad daalna hai. Kaun se arrows badlenge?'],
      steps: ['X->next = A->next (naye node ka pointer set).', 'A->next = X (purane node ka pointer badla).', 'Do pointers. Answer = <b>B</b>'],
      trick: 'Singly / circular insert = 2 pointer. Doubly insert = 4 pointer (next, prev dono taraf).'
    }
  ]
});
