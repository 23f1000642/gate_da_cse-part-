addPYQ('queue', {
  trend: `<p><b>Queue ke 13 objective PYQs (1996–2026)</b>. Pattern bilkul saaf hai:</p>
<div class="tablewrap"><table class="t">
<tr><th>Pattern</th><th>Kitni baar</th><th>Example PYQs</th></tr>
<tr><td><b>Queue ko stacks se / stack ko queue se banana</b>, push-pop ginti</td><td>4</td><td>CSE 2001, 2006, 2026, 2022</td></tr>
<tr><td><b>Circular queue: full/empty condition, linked list pointers</b></td><td>3</td><td>CSE 2012, 2017, 2018</td></tr>
<tr><td><b>Complexity / amortized analysis</b></td><td>2</td><td>CSE 2013, 2016</td></tr>
<tr><td><b>Code trace</b> (deque, recursion ke saath queue)</td><td>3</td><td>DA 2024, IT 2007, CSE 2016</td></tr>
</table></div>
<div class="remember">Topper ka rule: queue question mein <b>front aur rear dono ki line</b> likho. Complexity wale mein socho "har element zindagi mein kitni baar move ho sakta hai" (amortized).</div>`,
  qs: [
    {
      pyq: 'GATE DS&AI 2024', type: 'nat', level: 'Easy',
      q: `The fundamental operations in a double-ended queue D are:<br>insertFirst(e) − Insert a new element e at the beginning of D.<br>insertLast(e) − Insert a new element e at the end of D.<br>removeFirst() − Remove and return the first element of D.<br>removeLast() − Remove and return the last element of D.<br><br>In an empty double-ended queue, the following operations are performed:<pre><code>insertFirst (10)
insertLast (32)
a ← removeFirst ()
insertLast (28)
insertLast (17)
a ← removeFirst ()
a ← removeLast ()</code></pre>The value of a is ______.`,
      answer: 17,
      think: ['Deque ko ek line ki tarah likho, left = First, right = Last.', '"a" baar-baar overwrite ho raha hai, toh sirf <b>aakhri</b> assignment matter karta hai.'],
      steps: ['[10] → [10, 32]', 'removeFirst → a = 10, deque [32]', '[32, 28] → [32, 28, 17]', 'removeFirst → a = 32, deque [28, 17]', 'removeLast → a = <b>17</b>'],
      trick: 'Last assignment hi answer hai. Python: <code>d = deque(); d.appendleft(10); d.append(32) ...</code>'
    },
    {
      pyq: 'GATE CSE 2026', type: 'msq', level: 'Medium',
      q: 'Consider a stack S and a queue Q. Both of them are initially empty and have the capacity to store ten elements each. The elements 1, 2, 3, 4, and 5 arrive one by one, in that order. When an element arrives, it is assigned either to S (pushed on S) or to Q (enqueued to Q). Once all the five elements are stored, the output is generated in two steps. First, stack S is emptied by popping all elements. Then queue Q is emptied by dequeueing all elements. The output obtained by following this process is 43125.<br><br>Given the output, the objective is to predict whether an element was assigned to S or Q. Which of the following options is/are possible valid assignment(s) of the elements?<br>(Notation xS: element x was assigned to S; yQ: element y was assigned to Q.)',
      options: ['1S, 2Q, 3S, 4S, 5Q', '1Q, 2Q, 3S, 4S, 5Q', '1Q, 2Q, 3Q, 4S, 5S', '1S, 2S, 3S, 4Q, 5Q'],
      answer: [0, 1],
      think: ['Output = (S ke elements ulte order mein) + (Q ke elements seedhe order mein).', 'Har option ke liye output bana ke 43125 se match karo.'],
      steps: ['A: S = {1, 3, 4} → pop: 4, 3, 1. Q = {2, 5} → 2, 5. Output 43125 ✔', 'B: S = {3, 4} → 4, 3. Q = {1, 2, 5} → 1, 2, 5. Output 43125 ✔', 'C: S = {4, 5} → 5, 4, ... → 54123 ✘', 'D: S = {1, 2, 3} → 3, 2, 1, Q → 4, 5 → 32145 ✘'],
      trick: 'Output ka pehla digit hamesha S ka <b>sabse bada (last pushed)</b> hota hai. 4 pehle hai toh 5 S mein nahi ho sakta → C kat gaya.'
    },
    {
      pyq: 'GATE CSE 2022', type: 'nat', level: 'Hard',
      q: 'Consider the queues Q1 containing four elements and Q2 containing none. Initial state: Q1 = [1, 2, 3, 4] (head = 1), Q2 = [ ]. The only operations allowed on these two queues are Enqueue(Q, element) and Dequeue(Q). The minimum number of Enqueue operations on Q1 required to place the elements of Q1 in Q2 in reverse order (Final state: Q2 = [4, 3, 2, 1], head = 4) without using any additional storage is ______.',
      answer: 0,
      think: ['Sirf <b>Q1 par</b> Enqueue gine jaa rahe hain. Q2 par jitne marzi Enqueue karo, free hain!', 'Ek queue ko "rotate" kar sakte ho: Dequeue karke usi queue mein Enqueue. Isse koi bhi element front par la sakte ho.'],
      steps: ['Q1 se 1 nikalo, Q2 mein daalo: Q2 = [1]', 'Q1 se 2 nikalo, Q2 mein daalo: [1, 2]. Ab Q2 ko 1 baar rotate karo (1 nikal ke peeche): [2, 1]', '3 daalo: [2, 1, 3], 2 baar rotate: [3, 2, 1]', '4 daalo: [3, 2, 1, 4], 3 baar rotate: [4, 3, 2, 1] ✔', 'Q1 par ek bhi Enqueue nahi hua → answer <b>0</b>'],
      trick: 'Question mein dhyan se padho <b>kis queue</b> ke operations gine ja rahe hain. Yahi poora trick hai.'
    },
    {
      pyq: 'GATE CSE 2018', type: 'mcq', level: 'Medium',
      q: `A queue is implemented using a non-circular singly linked list. The queue has a head pointer and a tail pointer (head → first node, tail → last node). Let n denote the number of nodes in the queue. Let 'enqueue' be implemented by inserting a new node at the head, and 'dequeue' be implemented by deletion of a node from the tail.<br><br>Which one of the following is the time complexity of the most time-efficient implementation of 'enqueue' and 'dequeue', respectively, for this data structure?`,
      options: ['Θ(1), Θ(1)', 'Θ(1), Θ(n)', 'Θ(n), Θ(1)', 'Θ(n), Θ(n)'],
      answer: 1,
      think: ['Singly linked list mein: head par jodna aasaan, par tail ko <b>delete</b> karne ke liye uska pichhla node chahiye.'],
      steps: ['Enqueue (head par insert): new.next = head; head = new → Θ(1)', 'Dequeue (tail delete): tail ka previous node dhoondhne ke liye head se chalna padega → Θ(n)', 'Answer: <b>B</b>'],
      trick: 'Singly list mein "aakhri node delete" hamesha Θ(n), tail pointer ho tab bhi.'
    },
    {
      pyq: 'GATE CSE 2017', type: 'mcq', level: 'Medium',
      q: 'A circular queue has been implemented using a singly linked list where each node consists of a value and a single pointer pointing to the next node. We maintain exactly two external pointers FRONT and REAR pointing to the front node and the rear node of the queue, respectively. Which of the following statements is/are CORRECT for such a circular queue, so that insertion and deletion operations can be performed in O(1) time?<br>I. Next pointer of front node points to the rear node.<br>II. Next pointer of rear node points to the front node.',
      options: ['(I) only.', '(II) only.', 'Both (I) and (II).', 'Neither (I) nor (II).'],
      answer: 1,
      think: ['Circular list mein aakhri node (rear) ka next wapas pehle (front) par jaata hai. Yahi "circular" ka matlab hai.'],
      steps: ['Insert at rear: new.next = FRONT; REAR.next = new; REAR = new → O(1)', 'Delete from front: FRONT = FRONT.next; REAR.next = FRONT → O(1)', 'Statement II sahi. Statement I (front ka next = rear) ho toh beech ke nodes kho jaayenge. Answer: <b>B</b>'],
      trick: 'Circular = "aakhri wala pehle ko pakadta hai".'
    },
    {
      pyq: 'GATE CSE 2016', type: 'nat', level: 'Hard',
      q: `Let Q denote a queue containing sixteen numbers and S be an empty stack. Head(Q) returns the element at the head of the queue Q without removing it from Q. Similarly Top(S) returns the element at the top of S without removing it from S. Consider the algorithm given below.<pre><code>while Q is not Empty do
  if S is Empty OR Top(S) ≤ Head (Q) then
     x:= Dequeue (Q);
     Push (S, x);
  else
     x:= Pop(S);
     Enqueue (Q, x);
  end
end</code></pre>The maximum possible number of iterations of the while loop in the algorithm is ______.`,
      answer: 256,
      think: ['Algorithm stack ko increasing (neeche chhota, upar bada) rakhta hai. Chhota element aaye toh bade elements wapas queue mein bhej deta hai. Yeh ek tarah ka sorting hai.', 'Worst case kya hoga? Chhote n ke liye try karo: n = 1, 2, 3 ka maximum nikaalo, pattern dekho.'],
      steps: ['n = 2, Q = [2, 1]: push 2; 1 aaya → pop 2 to Q; push 1; push 2 → 4 iterations', 'n = 3 ka worst case 9, n = 4 ka 16 (saare orders try karke milta hai). Pattern: <b>n²</b>.', 'Kyun? Worst case (jaise increasing order mein queue) mein har element ko baar-baar stack aur queue ke beech ghoomna padta hai: total ≈ n² moves.', 'n = 16 → 16² = <b>256</b>'],
      trick: 'Bade n ka simulation mushkil ho toh <b>n = 1, 2, 3, 4 ka answer nikaalo aur pattern pakdo</b>. Topper yahi karta hai.'
    },
    {
      pyq: 'GATE CSE 2016', type: 'mcq', level: 'Medium',
      q: 'A queue is implemented using an array such that ENQUEUE and DEQUEUE operations are performed efficiently. Which one of the following statements is CORRECT (n refers to the number of items in the queue)?',
      options: ['Both operations can be performed in O(1) time.', 'At most one operation can be performed in O(1) time but the worst case time for the other operation will be Ω(n).', 'The worst case time complexity for both operations will be Ω(n).', 'Worst case time complexity for both operations will be Ω(log n).'],
      answer: 0,
      think: ['"Efficiently" ka matlab circular array use karo, front aur rear do index rakho.'],
      steps: ['Enqueue: arr[rear] = x; rear = (rear + 1) % size → O(1)', 'Dequeue: front = (front + 1) % size → O(1)', 'Answer: <b>A</b>'],
      trick: 'Circular array + modulo = dono O(1).'
    },
    {
      pyq: 'GATE CSE 2013', type: 'mcq', level: 'Medium',
      q: `Consider the following operation along with Enqueue and Dequeue operations on queues, where k is a global parameter.<pre><code>MultiDequeue(Q){
   m = k
   while (Q is not empty) and (m > 0) {
      Dequeue(Q)
      m = m − 1
   }
}</code></pre>What is the worst case time complexity of a sequence of n queue operations on an initially empty queue?`,
      options: ['Θ(n)', 'Θ(n + k)', 'Θ(nk)', 'Θ(n²)'],
      answer: 0,
      think: ['Ek MultiDequeue mehenga lag sakta hai (k dequeues), par <b>jo element dala hi nahi, woh nikal nahi sakta</b>.', 'Poori sequence mein total dequeues ≤ total enqueues ≤ n. Yeh amortized analysis hai.'],
      steps: ['n operations mein maximum n enqueues', 'Har element zindagi mein max ek baar dequeue hota hai → total dequeue kaam ≤ n', 'Total = O(n) + O(n) = <b>Θ(n)</b>'],
      trick: '"Har element ek baar andar, ek baar bahar" → n operations ka total Θ(n). Θ(nk) ke jaal mein mat phaso.'
    },
    {
      pyq: 'GATE CSE 2012', type: 'mcq', level: 'Medium',
      q: 'Suppose a circular queue of capacity (n − 1) elements is implemented with an array of n elements. Assume that the insertion and deletion operations are carried out using REAR and FRONT as array index variables, respectively. Initially, REAR = FRONT = 0. The conditions to detect queue full and queue empty are:',
      options: ['full: (REAR + 1) mod n == FRONT; empty: REAR == FRONT', 'full: (REAR + 1) mod n == FRONT; empty: (FRONT + 1) mod n == REAR', 'full: REAR == FRONT; empty: (REAR + 1) mod n == FRONT', 'full: (FRONT + 1) mod n == REAR; empty: REAR == FRONT'],
      answer: 0,
      think: ['Capacity n − 1 matlab ek slot jaan-boojh ke khaali rakha hai (taaki full aur empty alag pehchane ja sakein).', 'Shuru mein REAR = FRONT = 0 aur queue khaali hai → empty condition = REAR == FRONT.'],
      steps: ['Empty: REAR == FRONT (initial state se seedha)', 'Full: agla REAR position FRONT se takra jaaye → (REAR + 1) mod n == FRONT', 'Answer: <b>A</b>'],
      trick: 'Initial state (0, 0) ko empty condition mein daal ke check karo. Sirf A aur D bachte hain; full ke liye REAR badhta hai, FRONT nahi → A.'
    },
    {
      pyq: 'GATE CSE 2006', type: 'mcq', level: 'Medium',
      q: `An implementation of a queue Q, using two stacks S1 and S2, is given below:<pre><code>void insert (Q, x) {
   push (S1, x);
}
void delete (Q) {
   if (stack-empty(S2)) then
      if (stack-empty(S1)) then {
         print("Q is empty");
         return;
      }
      else while (!(stack-empty(S1))){
         x=pop(S1);
         push(S2,x);
      }
   x=pop(S2);
}</code></pre>Let n insert and m (≤ n) delete operations be performed in an arbitrary order on an empty queue Q. Let x and y be the number of push and pop operations performed respectively in the process. Which one of the following is true for all m and n?`,
      options: ['n + m ≤ x &lt; 2n and 2m ≤ y ≤ n + m', 'n + m ≤ x &lt; 2n and 2m ≤ y ≤ 2n', '2m ≤ x &lt; 2n and 2m ≤ y ≤ n + m', '2m ≤ x &lt; 2n and 2m ≤ y ≤ 2n'],
      answer: 0,
      think: ['Pops (y) gino: har delete mein S2 se 1 pop (= m). Plus transfer mein S1 se pops.', 'Transfer mein kitne elements jaate hain? Kam se kam m (jo delete hue woh S2 se hi gaye), zyada se zyada n.'],
      steps: ['Pushes x = n (S1 mein) + transferred elements. Transferred ≥ m → x ≥ n + m.', 'Pops y = m (S2 se) + transferred (m se n tak) → 2m ≤ y ≤ n + m', 'y ki range "n + m" sirf option A aur C mein hai; x ≥ n + m sirf A, B mein. Dono saath: <b>A</b>'],
      trick: 'Har element: S1 mein push (1), shayad S2 mein transfer (1 pop + 1 push), shayad delete (1 pop). Element ki "zindagi" gino.'
    },
    {
      pyq: 'GATE CSE 2001', type: 'mcq', level: 'Easy',
      q: 'What is the minimum number of stacks of size n required to implement a queue of size n?',
      options: ['One', 'Two', 'Three', 'Four'],
      answer: 1,
      think: ['Ek stack LIFO hai. Order ulta karne ke liye ek aur stack chahiye.'],
      steps: ['S1 mein insert, delete ke time S1 ko S2 mein ulta daalo, S2 se pop.', 'Do stacks kaafi hain. Answer: <b>Two</b>'],
      trick: 'Ulta × ulta = seedha. Do stacks = ek queue.'
    },
    {
      pyq: 'GATE CSE 1996', type: 'mcq', level: 'Easy',
      q: 'Consider the following statements:<br>i. First-in-first out types of computations are efficiently supported by STACKS.<br>ii. Implementing LISTS on linked lists is more efficient than implementing LISTS on an array for almost all the basic LIST operations.<br>iii. Implementing QUEUES on a circular array is more efficient than implementing QUEUES on a linear array with two indices.<br>iv. Last-in-first-out type of computations are efficiently supported by QUEUES.',
      options: ['(ii) and (iii) are true', '(i) and (ii) are true', '(iii) and (iv) are true', '(ii) and (iv) are true'],
      answer: 0,
      think: ['i aur iv ulte hain (FIFO = queue, LIFO = stack). Dono galat.'],
      steps: ['i ✘ (FIFO → queue)', 'iv ✘ (LIFO → stack)', 'Bache ii, iii → option <b>A</b>'],
      trick: 'Pehle obviously galat statements kaato. Yahan i aur iv kaatte hi answer mil gaya.'
    },
    {
      pyq: 'GATE IT 2007', type: 'mcq', level: 'Medium',
      q: `Suppose you are given an implementation of a queue of integers. The operations that can be performed on the queue are:<br>i. isEmpty(Q) — returns true if the queue is empty, false otherwise.<br>ii. delete(Q) — deletes the element at the front of the queue and returns its value.<br>iii. insert(Q, i) — inserts the integer i at the rear of the queue.<br>Consider the following function:<pre><code>void f (queue Q) {
  int i ;
  if (!isEmpty(Q)) {
     i = delete(Q);
     f(Q);
     insert(Q, i);
  }
}</code></pre>What operation is performed by the above function f?`,
      options: ['Leaves the queue Q unchanged', 'Reverses the order of the elements in the queue Q', 'Deletes the element at the front of the queue Q and inserts it at the rear keeping the other elements in the same order', 'Empties the queue Q'],
      answer: 1,
      think: ['Recursion: pehle front nikalo, baaki queue ko recursive call do, <b>wapas aate waqt</b> nikala hua element peeche daalo.', 'Chhoti queue [1, 2, 3] par try karo.'],
      steps: ['f([1,2,3]): i = 1, call f([2,3])', 'f([2,3]): i = 2, call f([3])', 'f([3]): i = 3, call f([]) → kuch nahi, phir insert 3 → [3]', 'Wapas: insert 2 → [3, 2], insert 1 → [3, 2, 1]', 'Queue ulti ho gayi → <b>B</b>'],
      trick: 'Recursion ka call stack yahan "stack" ka kaam kar raha hai. Queue + stack = reverse.'
    }
  ]
});
