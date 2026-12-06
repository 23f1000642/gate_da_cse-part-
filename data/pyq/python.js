addPYQ('python', {
  trend: `<p><b>Recursion / code tracing ke 15 objective PYQs (1991–2026)</b>. GATE DA mein code Python mein aata hai, CSE mein C mein. Par sawal ka dimaag same hai: <b>function ko haath se chalao</b>. Neeche ke C codes ko Python ki tarah padho: <code>a[1:]</code> = "pointer + 1", <code>//</code> = integer division.</p>
<div class="tablewrap"><table class="t">
<tr><th>Pattern</th><th>Kitni baar</th><th>Example PYQs</th></tr>
<tr><td><b>Return value / output nikalo</b> (trace karo)</td><td>9</td><td>CSE 2026 (×2), 2025, 2021, 2017, 2016, 2015, 2014, 1995</td></tr>
<tr><td><b>Kitni baar call / print hua</b> (count)</td><td>3</td><td>CSE 2018 (×2), 1991</td></tr>
<tr><td>Recursion ki complexity / termination</td><td>3</td><td>CSE 2007, 2005, IT 2007</td></tr>
</table></div>
<div class="remember">Topper ka tareeka: recursion tree mat banao jab tak zarurat na ho. <b>Neeche se table bharo</b>: f(0), f(1), f(2)… phir upar. Count ke sawal mein: calls(n) = 1 + children ke calls.</div>
<div class="remember">Print-before-call → order seedha. Print-after-call → order ulta (stack wapas lautte waqt). String reverse wale sawal isi se.</div>`,
  qs: [
    {
      pyq: 'GATE CSE 2026', type: 'nat', level: 'Medium',
      q: `Consider the recursive functions represented by the following code segment:<pre>int bar(int n) {
  if (n == 1) return 0;
  else return 1 + bar(n/2);
}
int foo(int n) {
  if (n == 1) return 1;
  else return 1 + foo(bar(n));
}</pre>The smallest positive integer n for which foo(n) returns 5 is ______. (answer in integer)<br>Note: Ignore syntax errors (if any) in the function.`,
      answer: 65536,
      think: ['bar(n) = ⌊log₂ n⌋ (kitni baar 2 se divide karke 1 tak).', 'foo(n) = 1 + foo(log n). Ye log* jaisa hai: kitni baar log lene se 1 aata hai.'],
      steps: ['foo(1) = 1.', 'foo(n) = 2 ke liye bar(n) = 1 → n = 2 (smallest).', 'foo(n) = 3 → bar(n) = 2 → n = 4.', 'foo(n) = 4 → bar(n) = 4 → n = 16.', 'foo(n) = 5 → bar(n) = 16 → n = 2<sup>16</sup> = <b>65536</b>'],
      trick: 'Ulta chalo: answer 5 chahiye toh pichla 4 chahiye … har step mein n = 2<sup>pichla</sup>. 1 → 2 → 4 → 16 → 65536.'
    },
    {
      pyq: 'GATE CSE 2026', type: 'nat', level: 'Hard',
      q: `Consider the following ANSI-C function.<pre>int func(int start, int end){
  int length = end + 1 - start;
  if ((length&lt;1) || (start&lt;0) || (end&lt;0)) { return(0); }
  if (length%3 == 0){
    return(func(start+1, end));
  } else if (length%3 == 1){
    return(1 + func(start, end-1));
  } else {
    return(func(start+2, end));
  }
}</pre>The maximum possible value that can be returned from this function is ______. (answer in integer)<br>Note: Ignore syntax errors (if any) in the function.`,
      answer: 1,
      think: ['Sirf length mod 3 matter karta hai. "+1" sirf tab milta hai jab length ≡ 1. Dekho length mod 3 kaise badalta hai.'],
      steps: ['≡ 0 → length − 1 → ≡ 2.', '≡ 2 → length − 2 → ≡ 0.', '≡ 1 → +1, length − 1 → ≡ 0.', 'Matlab ≡ 1 sirf shuru mein ho sakta hai. Ek baar 0/2 ke chakkar mein gaye toh wapas 1 kabhi nahi aata.', 'Max = <b>1</b>'],
      trick: 'Mod wale recursion mein "state machine" banao: 0 → 2 → 0 → 2 … aur 1 → 0. Bas ek baar +1.'
    },
    {
      pyq: 'GATE CSE 2025', type: 'nat', level: 'Medium',
      q: `<pre>int foo(int S[], int size) {
  if (size == 0) return 0;
  if (size == 1) return 1;
  if (S[0] != S[1]) return 1 + foo(S+1, size-1);
  return foo(S+1, size-1);
}
int main() {
  int A[] = {0,1,2,2,2,0,0,1,1};
  printf("%d", foo(A, 9));
  return 0;
}</pre>The value printed by the given C program is ______. (Answer in integer)`,
      answer: 5,
      think: ['Padosi alag hon toh +1. Aakhri element pe 1. Matlab ye <b>equal values ke groups (runs)</b> ginta hai.'],
      steps: ['Groups: [0] [1] [2, 2, 2] [0, 0] [1, 1].', 'Har group ka last element +1 deta hai → 5 groups.', 'Answer = <b>5</b>'],
      trick: 'Code ko ek line mein samjho ("ye kya ginta hai?"), phir trace ki zarurat nahi.'
    },
    {
      pyq: 'GATE CSE 2021', type: 'nat', level: 'Medium',
      q: `Consider the following ANSI C program<pre>int foo(int x, int y, int q)
{
  if ((x&lt;=0) &amp;&amp; (y&lt;=0))
    return q;
  if (x&lt;=0)
    return foo(x, y-q, q);
  if (y&lt;=0)
    return foo(x-q, y, q);
  return foo(x, y-q, q) + foo(x-q, y, q);
}
int main()
{
  int r = foo(15, 15, 10);
  printf("%d", r);
  return 0;
}</pre>The output of the program upon execution is ______.`,
      answer: 60,
      think: ['q = 10 fixed. x aur y 10-10 ghatte hain. 15 → 5 → −5: har ek ko 2 kadam chahiye.', 'Har raasta (x aur y ke kadam kis order mein) end mein q = 10 return karta hai. Kitne raaste?'],
      steps: ['Jab dono positive: do branches. Jab ek ≤ 0: sirf doosra ghatta hai (ek branch).', 'x ke 2 kadam aur y ke 2 kadam ka order: "dono positive" ke time pe hi branching hoti hai.', 'Gino: (y, y, x, x), (y, x, y, x), (y, x, x, y), (x, y, y, x), (x, y, x, y), (x, x, y, y) = 6 raaste. (C(4, 2) = 6)', 'Result = 6 × 10 = <b>60</b>'],
      trick: 'Grid paths: a kadam ek taraf, b kadam doosri → C(a + b, a) raaste. Yahan C(4, 2) = 6.'
    },
    {
      pyq: 'GATE CSE 2018', type: 'nat', level: 'Medium',
      q: `Consider the following program written in pseudo-code. Assume that x and y are integers.<pre>Count (x, y) {
  if (y != 1) {
    if (x != 1) {
      print("*");
      Count (x/2, y);
    }
    else {
      y = y - 1;
      Count (1024, y);
    }
  }
}</pre>The number of times that the <i>print</i> statement is executed by the call Count(1024, 1024) is ______.`,
      answer: 10230,
      think: ['Har y ke liye: x 1024 se aadha hote hote 1 tak → kitne print? Phir y ghatta hai aur x wapas 1024.'],
      steps: ['x: 1024, 512, …, 2 → 10 prints (1024 = 2<sup>10</sup>). x = 1 pe print nahi.', 'Ye kaam y = 1024, 1023, …, 2 ke liye hota hai = 1023 baar. (y = 1 pe kuch nahi.)', 'Total = 10 × 1023 = <b>10230</b>'],
      trick: 'Off-by-one pe dhyan: y = 1 pe ruk jaata hai, isliye 1024 nahi 1023.'
    },
    {
      pyq: 'GATE CSE 2018', type: 'nat', level: 'Easy',
      q: `Consider the following C program:<pre>int counter = 0;
int calc (int a, int b) {
  int c;
  counter++;
  if (b==3) return (a*a*a);
  else {
    c = calc(a, b/3);
    return (c*c*c);
  }
}
int main() {
  calc(4, 81);
  printf("%d", counter);
}</pre>The output of this program is ______.`,
      answer: 4,
      think: ['counter = kitni baar calc call hua. b: 81 → 27 → 9 → 3.'],
      steps: ['calc(4, 81), calc(4, 27), calc(4, 9), calc(4, 3) → 4 calls.', 'Answer = <b>4</b>'],
      trick: 'Return value (4<sup>81</sup>, bahut bada) ki chinta mat karo. Sirf counter poocha hai.'
    },
    {
      pyq: 'GATE CSE 2017', type: 'mcq', level: 'Hard',
      q: `Consider the following two functions.<pre>void fun1(int n) {
  if(n == 0) return;
  printf("%d", n);
  fun2(n - 2);
  printf("%d", n);
}
void fun2(int n) {
  if(n == 0) return;
  printf("%d", n);
  fun1(++n);
  printf("%d", n);
}</pre>The output printed when fun1(5) is called is`,
      options: ['53423122233445', '53423120112233', '53423122132435', '53423120213243'],
      answer: 0,
      think: ['Dhyan do: fun2 mein ++n ke baad n badal jaata hai, toh last wala print badhi hui value chhapta hai.', 'Stack ki tarah likho: neeche jaate hue pehla print, wapas aate hue doosra.'],
      steps: ['fun1(5): print 5 → fun2(3).', 'fun2(3): print 3 → n = 4 → fun1(4).', 'fun1(4): print 4 → fun2(2): print 2 → n = 3 → fun1(3): print 3 → fun2(1): print 1 → n = 2 → fun1(2): print 2 → fun2(0) return.', 'Ab wapas: fun1(2) print 2, fun2 print 2, fun1(3) print 3, fun2 print 3, fun1(4) print 4, fun2 print 4, fun1(5) print 5.', 'Output: 5 3 4 2 3 1 2 | 2 2 3 3 4 4 5 = 53423122233445. Answer = <b>A</b>'],
      trick: 'Pehle 7 digits sab options mein same hain. Sirf wapsi wala hissa dhyan se karo, aur ++n yaad rakho.'
    },
    {
      pyq: 'GATE CSE 2016', type: 'nat', level: 'Easy',
      q: `Consider the following program:<pre>int f (int * p, int n)
{
  if (n &lt;= 1) return 0;
  else return max (f (p+1, n-1), p[0] - p[1]);
}
int main ()
{
  int a[] = {3, 5, 2, 6, 4};
  printf(" %d", f(a, 5));
}</pre>Note: max(x, y) returns the maximum of x and y.<br>The value printed by this program is ______.`,
      answer: 3,
      think: ['Ek line mein: ye har padosi pair ka (pehla − doosra) nikalta hai aur max deta hai.'],
      steps: ['3 − 5 = −2, 5 − 2 = 3, 2 − 6 = −4, 6 − 4 = 2.', 'Max = <b>3</b>'],
      trick: 'Pehle code ka "kaam" pehchano (max of adjacent differences), trace baad mein.'
    },
    {
      pyq: 'GATE CSE 2015', type: 'mcq', level: 'Easy',
      q: `Consider the following function written in the C programming language:<pre>void foo(char *a)
{
  if (*a &amp;&amp; *a != ' ')
  {
    foo(a+1);
    putchar(*a);
  }
}</pre>The output of the above function on input "ABCD EFGH" is`,
      options: ['ABCD EFGH', 'ABCD', 'HGFE DCBA', 'DCBA'],
      answer: 3,
      think: ['Space pe ruk jaata hai. Aur putchar call ke <b>baad</b> hai → ulta print.'],
      steps: ['Recursion A, B, C, D tak jaata hai, space pe band.', 'Wapas aate hue print: D, C, B, A.', 'Answer = <b>D</b>'],
      trick: 'Print after recursive call = reverse. Python mein bhi same: <code>def f(s): if s and s[0] != " ": f(s[1:]); print(s[0])</code>.'
    },
    {
      pyq: 'GATE CSE 2014', type: 'nat', level: 'Medium',
      q: `Consider the following function.<pre>double f(double x){
  if( abs(x*x - 3) &lt; 0.01)
    return x;
  else
    return f(x/2 + 1.5/x);
}</pre>Give a value q (to 2 decimals) such that f(q) will return q: ______.`,
      answer: 1.73,
      think: ['f(q) = q tabhi jab pehli hi check pass ho: q² ≈ 3.'],
      steps: ['q² ≈ 3 → q ≈ √3 ≈ <b>1.73</b>. (−1.73 bhi chalega.)', 'Bonus: x/2 + 1.5/x = (x + 3/x)/2 Newton ka √3 nikalne ka formula hai.'],
      trick: 'f(q) = q wale sawal mein base case dekho, recursion mein mat ghuso.'
    },
    {
      pyq: 'GATE CSE 2007', type: 'mcq', level: 'Medium',
      q: `In the following C function, let n ≥ m.<pre>int gcd(n,m) {
  if (n%m == 0) return m;
  n = n%m;
  return gcd(m,n);
}</pre>How many recursive calls are made by this function?`,
      options: ['Θ(log<sub>2</sub> n)', 'Ω(n)', 'Θ(log<sub>2</sub> log<sub>2</sub> n)', 'Θ(√n)'],
      answer: 0,
      think: ['Euclid ka algorithm. Har 2 steps mein bada number kam se kam aadha ho jaata hai.'],
      steps: ['n % m &lt; n/2 hamesha (n ≥ m pe).', 'Toh calls = O(log n). Worst case (Fibonacci numbers) pe bhi log → Θ(log n).', 'Answer = <b>A</b>'],
      trick: 'GCD (Euclid) = Θ(log n). Worst input = consecutive Fibonacci numbers.'
    },
    {
      pyq: 'GATE CSE 2005', type: 'mcq', level: 'Easy',
      q: `<pre>double foo(int n)
{
  int i;
  double sum;
  if(n == 0) return 1.0;
  else {
    sum = 0.0;
    for(i = 0; i &lt; n; i++)
      sum += foo(i);
    return sum;
  }
}</pre>Suppose we modify the above function foo() and store the value of foo(i), 0 ≤ i &lt; n, as and when they are computed. With this modification the time complexity for function foo() is significantly reduced. The space complexity of the modified function would be:`,
      options: ['O(1)', 'O(n)', 'O(n²)', 'n!'],
      answer: 1,
      think: ['Memoization: foo(0) se foo(n − 1) tak values store → n values ka array.'],
      steps: ['Array of size n → O(n). (Recursion stack bhi O(n).)', 'Answer = <b>B</b>'],
      trick: 'Memo table ka size = alag-alag subproblems ki ginti. Yahan n.'
    },
    {
      pyq: 'GATE CSE 1995', type: 'mcq', level: 'Easy',
      q: `A language with string manipulation facilities uses the following operations<br>head(s): first character of a string<br>tail(s): all but exclude the first character of a string<br>concat(s1, s2): s1s2<br>For the string "acbc" what will be the output of<br>concat(head(s), head(tail(tail(s))))`,
      options: ['ac', 'bc', 'ab', 'cc'],
      answer: 2,
      think: ['Andar se bahar chalo. Python mein: head(s) = s[0], tail(s) = s[1:].'],
      steps: ['head(s) = "a".', 'tail(s) = "cbc", tail(tail(s)) = "bc", head = "b".', 'concat = "ab". Answer = <b>C</b>'],
      trick: 'Nested functions → sabse andar wale se shuru.'
    },
    {
      pyq: 'GATE CSE 1991', type: 'nat', level: 'Easy',
      q: `Consider the following recursive definition of fib:<pre>fib(n) := if n = 0 then 1
          else if n = 1 then 1
          else fib(n-1) + fib(n-2)</pre>The number of times fib is called (including the first call) for evaluation of fib(7) is ______.`,
      answer: 41,
      think: ['C(n) = 1 + C(n − 1) + C(n − 2), C(0) = C(1) = 1. Table bharo.'],
      steps: ['C(0) = 1, C(1) = 1, C(2) = 3, C(3) = 5, C(4) = 9, C(5) = 15, C(6) = 25, C(7) = 41.', 'Answer = <b>41</b>'],
      trick: 'Fibonacci calls ka formula: C(n) = 2·fib(n) − 1 (is definition mein). fib(7) = 21 → 41.'
    },
    {
      pyq: 'GATE IT 2007', type: 'mcq', level: 'Hard',
      q: `The function f is defined as follows:<pre>int f (int n) {
  if (n &lt;= 1) return 1;
  else if (n % 2 == 0) return f(n/2);
  else return f(3n - 1);
}</pre>Assuming that arbitrarily large integers can be passed as a parameter to the function, consider the following statements.<br>i. The function f terminates for finitely many different values of n ≥ 1.<br>ii. The function f terminates for infinitely many different values of n ≥ 1.<br>iii. The function f does not terminate for finitely many different values of n ≥ 1.<br>iv. The function f does not terminate for infinitely many different values of n ≥ 1.<br>Which one of the following options is true of the above?`,
      options: ['i and iii', 'i and iv', 'ii and iii', 'ii and iv'],
      answer: 3,
      think: ['Terminate: 2 ki saari powers (1, 2, 4, 8, …) → infinitely many. ii sahi.', 'Non-terminate: koi chhota number trace karo jo loop mein phas jaaye.'],
      steps: ['n = 5: 5 → 14 → 7 → 20 → 10 → 5. Loop! Kabhi 1 nahi.', 'Toh 5 · 2<sup>k</sup> (10, 20, 40, …) sab isi loop mein aate hain → infinitely many non-terminating. iv sahi.', 'Answer = <b>D</b>'],
      trick: '"Infinitely many" dikhane ke liye ek example lo aur use 2<sup>k</sup> se multiply karo.'
    }
  ]
});
