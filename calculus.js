function calculusTopic(){
 const nodes={}
 const raw=[
 ['deriv','导数',.163,.31,0,3,'定义','f′(x) = limₕ→₀ [f(x+h) − f(x)] / h','在一点附近放大曲线，切线的斜率给出函数在这里的瞬时变化率。',7],
 ['slope','切线斜率',.068,.18,0,1,'概念','k = f′(x₀)','沿着一条光滑曲线移动时，切线的斜率也在变化。把整条曲线上下平移，斜率不会变。',4],
 ['product','乘积法则',.335,.165,0,2,'命题','(uv)′ = u′v + uv′','两个函数相乘，求导时每次只对一个因子求导，再把两项相加。把等式移项并积分，就得到了分部积分法。',5],
 ['parts','分部积分',.46,.294,0,3,'方法','∫ u dv = uv − ∫ v du','挑出一个求导后变简单的因子作为 u，另一个容易积分的部分作为 dv。比如 x·cos x 中，x 求一次导就变成了 1。',5],
 ['mean','中值定理',.097,.492,0,2,'命题','F(b) − F(a) = F′(ξ)(b − a)','F 在 [a,b] 上连续、在 (a,b) 内可导，且 a < b，则存在内点 ξ 使等式成立。它能解释原函数之间为什么只差一个常数。',4.6],
 ['primitive','原函数',.295,.406,0,3,'定义','F′(x) = f(x)','在同一个区间上，若 F 的导数处处是 f，就说 F 是 f 的一个原函数。求导可以直接检验一个猜测。',6.4],
 ['constant','积分常数',.174,.607,0,3,'命题','(F + C)′ = F′','在一个区间上，同一函数的任意两个原函数相差常数。若定义域分成多个区间，各区间的常数可独立选择。',5.4],
 ['linear','线性性质',.073,.754,0,1,'命题','∫ (af + bg) dx = aF + bG + C','设 F′ = f、G′ = g，a、b 为常数。拆开和差、提出常数后，最后统一加一个积分常数。',5],
 ['chain','链式法则',.61,.152,1,3,'命题','[F(g(x))]′ = F′(g(x)) g′(x)','复合函数的导数有两个因子。反过来，积分里若同时出现内层函数和它的导数，就可以试试换元。',5.6],
 ['sub','换元积分',.734,.282,1,3,'方法','∫ f(g(x)) g′(x) dx = F(g(x)) + C','令 u = g(x)，把 g′(x) dx 一起换成 du。算完 ∫ f(u) du 后记得换回 x。这里 F′ = f。',6.7],
 ['trig','三角函数',.897,.168,1,1,'命题','∫ cos x dx = sin x + C','从 sin x 的导数是 cos x 出发。若角度变成 3x，求导时会多出因子 3，积分就要除以 3。',5],
 ['exp','指数积分',.9,.374,1,2,'命题','∫ eˣ dx = eˣ + C','指数函数 eˣ 的导数是它自身。若指数是 x²，还要寻找 2x 这个因子。',4.8],
 ['integral','不定积分',.495,.488,3,3,'定义','∫ f(x) dx = F(x) + C','在给定区间上，若 F′ = f，则 f 的所有原函数构成一族曲线 F(x) + C。',9],
 ['power','幂函数积分',.32,.642,2,3,'命题','∫ xⁿ dx = xⁿ⁺¹ / (n + 1) + C','先把指数加一，再除以新指数。对实数 n，取 x > 0 且 n ≠ −1。原式为多项式时也可在整条实轴使用。',5.5],
 ['split','拆项',.3,.812,2,1,'方法','x² / (1 + x²) = 1 − 1 / (1 + x²)','分子和分母次数相同时，试着用分母重写分子。分式就能拆成容易积分的几项。',5.5],
 ['atan','反正切',.485,.744,2,3,'命题','∫ 1 / (1 + x²) dx = arctan x + C','分母是 1 + x²，分子是常数。这里无需硬凑 2x，直接认出 arctan 的导数即可。',6],
 ['complete','配方法',.649,.852,2,2,'方法','x² + 2x + 2 = (x + 1)² + 1','把二次式凑成平方加常数，可能就能认出反正切的形式。',4.8],
 ['log','对数积分',.739,.528,3,3,'命题','∫ 1 / x dx = ln|x| + C','在不经过 0 的区间上使用。幂函数公式对指数 −1 失效，此时积分会出现对数。',6.6],
 ['abs','绝对值',.906,.658,3,1,'概念','(ln|x|)′ = 1 / x   (x ≠ 0)','x 为负时 ln|x| 写作 ln(−x)，链式法则给出 (−1)/(−x) = 1/x。',4.6],
 ['frac','部分分式',.782,.794,3,2,'方法','1 / [x(x+1)] = 1/x − 1/(x+1)','若分母能分解成不同的一次因式，可以尝试把分式拆成几个一次分母的分式。这里 x ≠ 0, −1。',5],
 ['check','求导验算',.639,.67,3,1,'方法','F′(x) = f(x) ?','把所得的原函数求导。若只差一个常数倍，检查换元时是否少乘了系数。别忘记确认定义域。',4.5]
 ]
 for(const [id,title,x,y,g,m,type,eq,desc,r] of raw)nodes[id]={id,title,x,y,g,m,type,eq,desc,r}
 const proofs={
  constant:['对两个原函数的差使用中值定理。','若 F′ = G′ = f，令 H = F − G，则 H′ = 0。对区间内任意 a < b，由中值定理，H(b) − H(a) = H′(ξ)(b − a) = 0。于是 H 是常数。'],
  integral:['先求一个原函数，再解释为什么只需加上常数。','若 F′ = f，则 (F + C)′ = f。反之，设 G 也满足 G′ = f，差 G − F 在该区间上的导数为零。由中值定理，G − F 是常数。'],
  sub:['设 F′ = f，把 F(g(x)) 求导。','若 g 可导且取值在 F 的定义区间内，链式法则给出 [F(g(x))]′ = f(g(x))g′(x)。所以右侧是被积函数的一个原函数，再加上 C 即可。'],
  parts:['从两个函数乘积的导数出发。','对连续可微的 u 和 v，有 (uv)′ = u′v + uv′。将 u′v 移到左边并积分，得到 ∫ uv′ dx = uv − ∫ u′v dx。两边的不定积分都包含任意常数。'],
  log:['分别考察 x > 0 和 x < 0。','x > 0 时，(ln x)′ = 1/x。x < 0 时，(ln(−x))′ = −1/(−x) = 1/x。两种写法合并为 ln|x|，每个区间可独立加常数。'],
  atan:['令 y = arctan x。','在 −π/2 < y < π/2 上，对 tan y = x 求导，得 (1 + tan² y)y′ = 1。所以 y′ = 1/(1 + x²)。'],
  linear:['对 aF + bG 逐项求导。','由求导的线性性质，(aF + bG)′ = aF′ + bG′ = af + bg。'],
  power:['对右侧求导，观察系数。','x > 0 且 n ≠ −1 时，xⁿ⁺¹ / (n + 1) 的导数为 (n + 1)xⁿ / (n + 1) = xⁿ。'],
  trig:['对 sin x 求导。','(sin x + C)′ = cos x + 0 = cos x。'],
  exp:['对 eˣ 求导。','(eˣ + C)′ = eˣ，所以 eˣ 是自身的原函数。']
 }
 const book=[
 ['integral','先猜一个原函数','不定积分可以从猜一个函数开始。比如看到 2x，试一下 x²。它的导数正好是 2x。再试 x² + 7，导数依然是 2x。','为什么只需要一个常数 C？','在同一区间上，两个原函数的差处处导数为零。由中值定理，它们只相差一个常数。',2],
 ['sub','认出藏起来的微分','把 1 + x² 圈起来。若称它为 u，那么 du = 2x dx。再看 ∫ 2x/(1 + x²) dx，分子连同 dx 恰好就是 du。','如果分子只有 x，少了一个 2 呢？','x dx = du/2。因此 ∫ x/(1 + x²) dx = ½ ln(1 + x²) + C。',0],
 ['atan','只改一个分子','把上一节里的 2x 换成 1。这次分母的导数没有出现，试着在导数表中直接找到整个分式。','若分母变为 1 + 4x² 呢？','令 u = 2x，注意 dx = du/2。答案是 ½ arctan(2x) + C。',1],
 ['parts','遇到两个因子的乘积','x cos x 中，x 的导数是 1，cos x 又很容易积分。取 u = x，dv = cos x dx，把一次乘积积分变成更简单的三角积分。','为什么最后是加 cos x？','分部积分得 x sin x − ∫ sin x dx。因为 ∫ sin x dx = −cos x + C，两个负号相抵。',4],
 ['split','分母能帮你拆分子','看到 x²/(1 + x²)，尝试把分子写成 (1 + x²) − 1。约去相同部分，剩下的分式就眼熟了。','若分子是 x² + 3 呢？','被积函数为 1 + 2/(1 + x²)，所以原函数族是 x + 2 arctan x + C。',6]
 ]
 // Rows share the same possible outcomes. Check both predictions together.
 // Each result pairs a candidate with feedback on its derivative (null means correct).
 const ratioQuestion='令 u = 1 + x²。换个分子后，分子乘上 dx，分别是 du 的多少倍？'
 const ratioChoices=['1 倍','½ 倍','非固定倍数']
 const xRow=['分子为 x',1,'比较 x dx 和 2x dx，相差的是常数还是变量？']
 const drills=[
 {
  path:'sub log',expr:'2x / (1 + x²)',
  prompt:ratioQuestion,choices:ratioChoices,
  rows:[['分子为 2x',0,'先把 d(1 + x²) 写完整，再看系数。'],xRow],
  hint:'若只改一个常数倍，原来的换元还能用吗？',
  insight:'2x dx = du，x dx = ½ du。两式都能化成 ∫ du/u 的常数倍，只是系数不同。',
  results:[['ln(1 + x²)',null],['½ ln(1 + x²)','求导后分子是 x。哪一个分子才需要这个 ½？'],['arctan x','求导后分子是 1。再看原式的分子随 x 怎样变化。']],
  transfer:['如果分子改成 2x + 1，只用原来的换元能把整个积分变成 ∫ du/u 吗？','把分子拆成 2x 和 1。前一项能直接换元，后一项要另算。两部分的原函数分别是 ln(1 + x²) 和 arctan x。'],
  check:'1 + x² 始终为正。对 ln(1 + x²) 求导，得到 2x/(1 + x²)。'
 },
 {
  path:'atan',expr:'1 / (1 + x²)',
  prompt:ratioQuestion,choices:ratioChoices,
  rows:[['分子为 1',2,'若 1 = k·2x 对所有 x 都成立，代入 x = 0 会怎样？'],xRow],
  hint:'比较分子与分母的导数。能用一个固定的数把它们联系起来吗？',
  insight:'x dx 只差一个系数，dx 却缺了因子 x。用分母换元不能直接得到 k∫ du/u。试着在导数表里找整个分式。',
  results:[['arctan x',null],['ln(1 + x²)','链式法则让分子变成了 2x。代入 x = 0，比一比斜率。'],['½ ln(1 + x²)','½ 抵消了 2，求导后分子仍有 x。它对应哪一行？']],
  transfer:['分子从 1 改成 2，能直接用分母换元了吗？','还是缺了 x。常数 2 可以直接提出，得到 2 arctan x + C。'],
  check:'令 y = arctan x。由 tan y = x 得 (1 + x²)y′ = 1，所以 y′ = 1/(1 + x²)。'
 },
 {
  path:'power linear',expr:'(3x² − 4x + 2)',
  prompt:'想用一个幂函数产生中间项。把 −4x 改成 −4x²，原函数的系数会怎样变？',
  choices:['−4','−2','−4/3'],
  rows:[['要得到 −4x，求 ax² 中的 a',1,'把 ax² 求导，x 前的系数是 a 还是 2a？'],['要得到 −4x²，求 ax³ 中的 a',2,'把 ax³ 求导，看看哪一个指数乘到了前面。']],
  hint:'先留一个未知系数，把猜到的那一项求导，再比较同次项。',
  insight:'(ax²)′ = 2ax，(ax³)′ = 3ax²。两次要凑的都是 −4，除数却取决于原函数的指数。',
  results:[['x³ − 2x² + 2x',null],['3x³ − 2x² + 2x','对 3x³ 求导得到 9x²。首项积分后，原来的系数还要保留吗？'],['x³ − 2x² + 2','代入 x = 0，被积函数的值是 2。这个选项在 0 处的导数是多少？']],
  transfer:['若只把最后的 +2 换成 −2，原函数要怎样改？','被积函数减少了 4。原函数减去 4x 就行，改积分常数不会改变导数。'],
  check:'逐项求导，得到 3x² − 4x + 2。常数项 2 来自 2x 的导数。'
 },
 {
  path:'sub exp',expr:'x exp(x²)',
  prompt:'都把指数记作 u。只改指数，换元后 exp(u) du 前还乘着什么？',
  choices:['½','1','u'],
  rows:[['x exp(x²) dx',0,'写出 du 后，先单独解出 x dx。'],['x exp(x) dx',2,'此时 u = x，dx 变成 du。外面的 x 去了哪里？']],
  hint:'指数求导以后，能带走外面的整个因子吗？',
  insight:'指数是 x² 时，x dx = ½ du。指数是 x 时，x dx = u du，换完仍是乘积。只看见指数函数还不够。',
  results:[['½ exp(x²)',null],['exp(x²)','求导会带出因子 2x。跟原式比，还需要乘一个什么系数？'],['2 exp(x²)','求导后系数是 2 × 2。要抵消链式法则带来的 2，该乘还是除？']],
  transfer:['把指数换成 x³，外面的 x 还够吗？','d(x³) = 3x² dx，外面还差一个 x。若改为 x² exp(x³)，就能直接换成 ⅓ exp(u) du。'],
  check:'[½ exp(x²)]′ = ½ · 2x · exp(x²) = x exp(x²)。'
 },
 {
  path:'parts trig',expr:'x cos x',
  prompt:'两种分部积分都成立。哪种更省事？先判断 ∫ v du 里，三角函数前的多项式是几次的。',
  choices:['0 次','1 次','2 次'],
  rows:[['u = x，dv = cos x dx',0,'先写 du。原来的 x 在求导后还在吗？'],['u = cos x，dv = x dx',2,'从 dv 求 v 要做积分。x 的次数会升还是降？']],
  hint:'分别写出 v 和 du。暂时遮住 uv，只比较余下的积分。',
  insight:'取 u = x，余下的是 ∫ sin x dx。反过来，v = x²/2，余下的是 −½∫ x² sin x dx。前者一步就消去了多项式因子。',
  results:[['x sin x + cos x',null],['x sin x − cos x','求导会出现两项同号的 sin x。要让它们抵消，哪一项该变号？'],['x sin x + sin x','求导后多出 sin x + cos x。你需要抵消的是乘积求导产生的哪一项？']],
  transfer:['换成 x² cos x，沿用刚才的分法，一次就够吗？','取 u = x²，第一次余下 2∫ x sin x dx，次数从 2 降到 1。再对 x 求一次导，就只剩三角函数。'],
  check:'(x sin x + cos x)′ = sin x + x cos x − sin x = x cos x。'
 },
 {
  path:'sub trig',expr:'cos(3x)',
  prompt:'都用角度作 u。把角度从 3x 换成 x/3，dx 分别等于多少倍的 du？',
  choices:['⅓ 倍','1 倍','3 倍'],
  rows:[['u = 3x',0,'写出 du = 3 dx，再把 dx 单独放在等号左边。'],['u = x/3',2,'先写成 x = 3u，再对两边取微分。']],
  hint:'分别写出 x 关于 u 的表达式，再求微分。',
  insight:'角度变快 3 倍时，dx = du/3。角度变慢到原来的 ⅓ 时，dx = 3 du。积分系数要抵消内层求导的倍率。',
  results:[['sin(3x) / 3',null],['3 sin(3x)','求导时里面和外面的 3 相乘，得到 9 cos(3x)。'],['−sin(3x) / 3','代入 x = 0，这个选项的导数为 −1，原式是多少？']],
  transfer:['角度改成 3x + 5，外面的系数会变吗？','不会。常数 5 的导数是 0，仍有 du = 3 dx。'],
  check:'[sin(3x)/3]′ = 3 cos(3x)/3 = cos(3x)。'
 },
 {
  path:'split atan',expr:'x² / (1 + x²)',
  prompt:'分母保持 1 + x²。把分式写成 1 + r/(1 + x²)，两次余下的 r 各是多少？',
  choices:['−1','1','2'],
  rows:[['分子为 x²',0,'把 1 通分回去。分子里的常数要怎样才能消掉？'],['分子为 x² + 3',2,'分母本身已经带了一个 1。还要补多少才能得到 3？']],
  hint:'分子和分母的最高次项相同，先试着从分式中减去 1。',
  insight:'x² 比分母少 1，x² + 3 比分母多 2。拆出的整项都是 1，余项的符号却相反。',
  results:[['x − arctan x',null],['x + arctan x','求导后通分，分子是 x² + 2。要消掉常数项，该加还是减？'],['arctan x − x','求导后分子是 −x²。检查拆出的整项是 1 还是 −1。']],
  transfer:['分子改成 2x² + 1，拆出的整项和余数各是多少？','2x² + 1 = 2(1 + x²) − 1，所以是 2 − 1/(1 + x²)。'],
  check:'(x − arctan x)′ = 1 − 1/(1 + x²) = x²/(1 + x²)。'
 },
 {
  path:'complete atan',expr:'1 / (x² + 2x + 2)',
  prompt:'把分母写成 (x + a)² + r，其中 a 和 r 都是常数。只改一次项的符号，余数 r 会变吗？',
  choices:['−1','1','2'],
  rows:[['x² + 2x + 2',1,'把 (x + 1)² 展开。它已经贡献了多少常数项？'],['x² − 2x + 2',1,'把 (x − 1)² 展开。常数项的符号也会变吗？']],
  hint:'平方展开后，先对齐一次项，再比较常数项。',
  insight:'两式分别是 (x + 1)² + 1 和 (x − 1)² + 1。平移方向相反，余数都是 1，且 du = dx。',
  results:[['arctan(x + 1)',null],['arctan(x − 1)','求导后分母的一次项为 −2x。它对应的是哪一行？'],['½ arctan(x + 1)','平移以后，内层 x + 1 的导数是多少？分母里的一次项系数 2 会乘到外面吗？']],
  transfer:['把分母最后的 2 改成 1，还会得到反正切吗？','分母变成 (x + 1)²。平移后积分是 ∫ u⁻² du，原函数为 −1/(x + 1) + C，区间需避开 −1。'],
  check:'[arctan(x + 1)]′ = 1/[1 + (x + 1)²] = 1/(x² + 2x + 2)。'
 },
 {
  path:'frac log',expr:'1 / [x(x + 1)]',
  prompt:'分母同为 x(x + 1)。拆成两个分式时，哪种组合能还原各自的分子？',
  choices:['A − B','A + B','B − A'],
  context:'A = 1/x，B = 1/(x + 1)',
  rows:[['分子为 1',0,'通分后先看 x 项能否抵消，再看常数项的符号。'],['分子为 2x + 1',1,'两个分式通分后，分子分别是 x + 1 和 x。怎样保留两个 x？']],
  hint:'通分检验。先看分子中 x 的系数，再看常数项。',
  insight:'同分母下，(x + 1) − x = 1，(x + 1) + x = 2x + 1。分子是常数时必须消去 x 项。',
  results:[['ln|x| − ln|x + 1|',null],['ln|x| + ln|x + 1|','求导通分后分子是 2x + 1。哪一行需要保留一次项？'],['ln|x + 1| − ln|x|','求导通分后分子是 x − (x + 1)。检查相减的顺序。']],
  transfer:['换成 1/[x(x + 2)]，两个分式直接相减还行吗？','1/x − 1/(x + 2) 通分后的分子是 2，还要乘 ½。区间需避开 0 和 −2。'],
  check:'在避开 0 和 −1 的任一区间，求导得 1/x − 1/(x + 1) = 1/[x(x + 1)]。各区间的常数可以不同。'
 },
 {
  path:'parts exp',expr:'x eˣ',
  prompt:'先猜一个乘积，再求导。与本题的被积函数相比，导数多出了哪一项？',
  choices:['eˣ','½x² eˣ','没有多出项'],
  rows:[['猜 x eˣ',0,'乘积求导分两项，其中 x 求导的那一项是什么？'],['猜 ½x² eˣ',1,'½x² 求导得到 x。另一个因子求导时，½x² 会变吗？']],
  hint:'一个因子求导时，另一个因子原样保留。把两项都写出来。',
  insight:'猜 x eˣ 只多出 eˣ，容易减掉。猜 ½x² eˣ 却多出 ½x² eˣ，次数升高。分部积分时让 x 求导更省事。',
  results:[['(x − 1)eˣ',null],['(x + 1)eˣ','求导后得到 (x + 2)eˣ。修正项与多出来的那一项同号了。'],['(x − ½)eˣ','求导后还多出 ½eˣ。需要抵消的是一整项还是一半？']],
  transfer:['若换成 x exp(x²)，还会优先用分部积分吗？','令 u = x²，x dx 正好换成 ½ du。直接换元就能消掉乘积里的 x。'],
  check:'[(x − 1)eˣ]′ = eˣ + (x − 1)eˣ = x eˣ。'
 }
 ]
 const ties='deriv-slope deriv-mean deriv-product deriv-chain deriv-primitive mean-constant primitive-constant primitive-integral constant-integral primitive-linear linear-split linear-power primitive-power power-integral power-log product-parts parts-integral chain-sub sub-integral sub-exp sub-trig sub-log integral-log log-abs log-frac integral-atan atan-complete atan-split split-frac integral-check check-atan check-log'.split(' ').map(e=>e.split('-'))
 const qpos=[[.61,.408],[.467,.608],[.118,.58],[.861,.496],[.33,.244],[.808,.137],[.38,.735],[.56,.862],[.874,.68],[.626,.207]]
 const applications=[]
 const questions=drills.map(({path,expr,hint,results,insight,check},i)=>{
  const id='q'+i,[x,y]=qpos[i],eq='∫ '+expr+' dx',title='例 '+(i+1)+' · '+['2x/(1+x²)','1/(1+x²)','多项式','x exp(x²)','x cos x','cos(3x)','x²/(1+x²)','二次分母','双因子','x eˣ'][i]
  const desc='求下列不定积分。先试着写下你准备怎么入手。'
  nodes[id]={id,title,x,y,r:5,g:4,type:'问题',eq,desc,m:[3,1,1,2,3,2,1,1,2,3][i],q:i}
  const ids=path.split(' ')
  for(const k of ids)applications.push([id,k])
  return [ids[0],desc,eq,hint,null,insight+'\n\n'+results[0][0]+' + C\n\n'+check]
 })
 const visibleApp=new Set([...applications.flat(),'integral'])
 return {nodes,questions,book,proofs,ties,applications,visibleApp,drills,
  home:'integral',anchor:'sub',chapter:0,bookTitle:'不定积分',subject:'微积分',
  groups:['导数与原函数','复合函数','基本积分','积分技巧','问题'],
  lemma:{title:'对数求导',eq:'[ln(1 + x²)]′ = 2x / (1 + x²)',desc:'把 1 + x² 看作整体，先求对数的导数，再乘上内层的导数 2x。'},
  remark:'从求导倒推一下，令 u = 1 + x²，就有 du = 2x dx。于是 ∫ 2x/(1 + x²) dx = ln(1 + x²) + C。'}
}

let curveIndex=0, shiftC=0, curveAnswer=false
function curveView(){
 const toggles=['2x','1'].map((label,i)=>btn('curve',label,'',i===curveIndex?'selected':'',
  'aria-pressed="'+(i===curveIndex)+'" data-i="'+i+'"')).join('')
 return '<div class="split compare"><span>换个分子</span><div class="row">'+toggles+'</div></div>'+
  '<div class="graphic plot"><div class="equation"><span class="int">∫</span><span class="ratio"><i>'+(curveIndex?'1':'2x')+'</i><i>1 + x²</i></span> dx &nbsp;=&nbsp; '+
  (curveAnswer?'<span class="mint">'+(curveIndex?'arctan x':'ln(1 + x²)')+' + C</span>':btn('showCurveAnswer','查看原函数','','text'))+'</div>'+
  '<svg id="curvePlot" role="img" aria-label="原函数随积分常数上下平移，横坐标为 1 处的切线斜率保持不变" viewBox="0 0 320 185"></svg>'+
  '<div class="slider"><label for="curveC">C = <b id="cValue"></b></label><input id="curveC" type="range" min="-1.5" max="1.5" step=".1" value="'+shiftC+'" aria-label="积分常数 C">'+btn('zeroC','归零','','text')+'</div></div>'+
  '<p class="copy" id="curveCaption">'+(curveAnswer?(curveIndex?'分子为 1，整个分式是反正切的导数。':'分子 2x 恰好是分母 1 + x² 的导数。'):'只换分子，曲线的斜率会怎样变？')+'拖动 C，看 x = 1 处的切线如何平移。</p>'
}
function bindCurve(){
 const slider=$('#curveC')
 const plot=()=>{
  shiftC=Number(slider.value)
  slider.style.setProperty('--val',(shiftC+1.5)/3*100+'%')
  $('#cValue').textContent=shiftC.toFixed(1).replace('-','−')
  const F=x=>curveIndex?Math.atan(x):Math.log1p(x*x)
  const X=x=>160+x*45,Y=y=>(curveIndex?93:113)-y*26
  const slope=curveIndex ? .5 : 1
  const samples=Array.from({length:161},(_,k)=>{
   const x=(k-80)/25
   return (k?'L':'M')+X(x).toFixed(2)+' '+Y(F(x)).toFixed(2)
  }).join('')
  const point=Y(F(1)+shiftC)
  const curve=(c,attr)=>'<path d="'+samples+'" transform="translate(0 '+(-26*c)+')" fill="none" '+attr+'/>'
  const guides=[-1.5,-.75,0,.75,1.5].map(c=>curve(c,'stroke="#70b5ee" stroke-opacity=".32" stroke-width="1.2" stroke-dasharray="3 4"')).join('')
  $('#curvePlot').innerHTML='<defs><filter id="bloom"><feGaussianBlur stdDeviation="3.5"/></filter></defs>'+
   '<path d="M10 '+Y(0)+'H307m-5 -3 5 3-5 3 M160 175V9m-3 5 3-5 3 5" fill="none" stroke="#62758c"/>'+
   '<g fill="#a9bad2" font-size="13" font-style="italic" font-family="Georgia,serif"><text x="301" y="'+(Y(0)+16)+'">x</text><text x="168" y="16">y</text><text x="146" y="'+(Y(0)+15)+'">0</text></g>'+
   guides+curve(shiftC,'stroke="#63f6da" stroke-width="5" opacity=".32" filter="url(#bloom)"')+curve(shiftC,'stroke="#70f0d5" stroke-width="2.6"')+
   '<path d="M205 '+point+'V'+Y(0)+'" stroke="#ffc47399" stroke-dasharray="2 3"/>'+
   '<g transform="translate(205 '+point+')"><path d="M-44 '+(44*slope*26/45)+' L44 '+(-44*slope*26/45)+'" stroke="#ffc473" stroke-width="1.9"/><circle r="9" fill="#ffc47333"/><circle r="4.4" fill="#ffc473" stroke="#141b28" stroke-width="1.6"/></g>'+
   '<g fill="#ffc473" font-size="13" stroke="#0b1422" stroke-width="4" paint-order="stroke"><text x="14" y="20">x = 1　斜率 '+(curveIndex?'½':'1')+'</text></g>'
 }
 slider.oninput=plot
 $('[data-act=zeroC]').onclick=()=>{slider.value='0';plot()}
 plot()
}

let routeVisible=false,drill
function shuffledOrder(){
 const order=[0,1,2]
 for(let i=2;i>0;i--){const k=Math.floor(Math.random()*(i+1));[order[i],order[k]]=[order[k],order[i]]}
 return order
}
function resetDrill(){
 routeVisible=false
 drill={stage:'think',thought:'',predictions:[null,null],errors:[],choices:shuffledOrder(),order:shuffledOrder(),miss:-1,wrongSteps:0}
}
function comparison(d){
 return '<form id="predictions"><h3>分别判断两种情况</h3><p class="copy">'+d.prompt+'</p>'+
  (d.context?'<p class="math">'+d.context+'</p>':'')+
  d.rows.map(([label,,feedback],i)=>
   '<fieldset><legend>'+label+'</legend><div class="outcomes">'+
    drill.choices.map(k=>'<label><input type="radio" name="row'+i+'" value="'+k+'" required '+
     (drill.predictions[i]===k?'checked':'')+'><span>'+d.choices[k]+'</span></label>').join('')+
   '</div>'+(drill.errors[i]?'<p class="note warn" role="status">'+feedback+'</p>':'')+'</fieldset>'
  ).join('')+'<button type="submit" class="primary wide">核对两行判断</button></form>'
}
function drillPanel(){
 const d=topic.drills[qno],{stage,thought,miss}=drill
 const done=stage==='done'
 const right=questions.filter((_,i)=>model.attempts[myKey(i)]?.ok).length
 const head=panelHead(chip('练习')+'已答对 '+right+' / '+questions.length)
 let body='<div class="split mt"><span class="note">第 '+(qno+1)+' / '+questions.length+' 题</span>'+btn('pickQ','选题','layers','text')+'</div>'+
  '<div class="box equation problem"><span class="int">∫</span> '+d.expr+' dx</div>'
 if(stage==='think'){
  body+='<div class="stack"><h3><label for="firstIdea">你打算先做什么？依据是什么？</label></h3>'+
   '<textarea class="field" id="firstIdea" rows="2" maxlength="350" placeholder="可以只写一步，也可以在心里想。">'+esc(thought)+'</textarea>'+
   '<p class="note">选填，仅供本次回看，不计分。</p>'+btn('compareSteps','展开对比','','primary wide')+'</div>'
 }else if(stage==='compare'){
  body+=comparison(d)
 }else if(stage==='result'){
  body+='<p class="note mint">两行都判断对了</p><h3>回到原题，选出原函数族。</h3>'+
   '<div class="answers">'+drill.order.map((k,j)=>btn('pickStep','<small>'+'ABC'[j]+'</small><span>'+d.results[k][0]+' + C</span>','','option'+(miss===k?' missed':''),'data-i="'+k+'"')).join('')+'</div>'
  if(miss>=0)body+='<p class="copy warn" role="status">'+d.results[miss][1]+'</p>'
 }else{
  body+='<div class="box stack"><strong class="mint">答对了</strong><div class="math">'+d.results[0][0]+' + C</div>'+
   (thought.trim()?'<div><span class="label">你最初的想法</span><p class="copy">'+esc(thought)+'</p></div>':'')+
   '<div><span class="label">两种情况差在哪？</span><p class="copy">'+d.insight+'</p></div>'+
   '<div><span class="label">求导验算</span><p class="copy">'+d.check+'</p></div></div>'+
   '<div class="mt followup"><span class="label">换个条件</span><p class="copy">'+d.transfer[0]+'</p>'+
   '<details><summary class="text">核对思路</summary><p class="copy">'+d.transfer[1]+'</p></details></div>'+
   '<div class="mt">'+leanEntry(myKey('q'+qno))+'</div>'
  if(qno<2)body+='<div class="mt">'+btn('question','只换分子，再试一次','pen','text','data-i="'+(1-qno)+'"')+'</div>'
 }
 if(!done){
  body+='<div class="split mt">'+btn('hint',hintOpen?'收起提示':stage==='result'?'回看对比':'给点提示','bulb','text')+btn('solution','参考解答','book','text')+'</div>'
  if(hintOpen)body+='<p class="copy" role="status">'+(stage==='result'?d.insight:d.hint)+'</p>'
 }
 if(routeVisible){
  const ids=d.path.split(' ').filter(k=>visible(all[k]))
  body+='<div class="mt related">'+ids.map(tag).join('')+'</div>'
 }else body+='<div class="mt">'+btn('revealRoute','在星图上显示解题线索','line','text')+'</div>'
 const last=qno===questions.length-1
 return head+sect(body,(done?btn('retry','再做一次'):btn('prevQ','上一题','','secondary',qno===0?'disabled':''))+btn('nextQ',last?'回到第一题':'下一题','','primary'))
}
function bindDrill(){
 const field=$('#firstIdea'),form=$('#predictions')
 if(field)field.oninput=()=>{drill.thought=field.value}
 if(!form)return
 form.onchange=e=>{
  const i=Number(e.target.name.slice(3))
  drill.predictions[i]=Number(e.target.value)
  drill.errors[i]=false
  e.target.closest('fieldset').querySelector('.warn')?.remove()
 }
 form.onsubmit=e=>{e.preventDefault();checkPredictions()}
}
function advanceDrill(stage){
 drill.stage=stage;hintOpen=false;render()
 const heading=$('#panel h3, #panel strong')
 if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true})}
}
function checkPredictions(){
 if(drill.stage!=='compare'||drill.predictions.includes(null))return
 drill.errors=topic.drills[qno].rows.map((row,i)=>drill.predictions[i]!==row[1])
 if(!drill.errors.some(Boolean))return advanceDrill('result')
 drill.wrongSteps++
 scrollKeep(render)
 $('#predictions .warn')?.closest('fieldset').scrollIntoView({block:'nearest'})
}
function pickStep(k){
 if(drill.stage!=='result')return
 if(k!==0){
  drill.miss=k;drill.wrongSteps++
  scrollKeep(render)
  $('#panel .warn')?.scrollIntoView({block:'nearest'})
  return
 }
 routeVisible=true
 const id=myKey(qno),old=model.attempts[id]
 write('attempts',id,{ok:true,count:(old?.count||0)+1,wrongSteps:drill.wrongSteps})
 unlock('q'+qno)
 advanceDrill('done')
}
