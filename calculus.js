// Each exercise pairs a useful first move with an antiderivative and a derivative check.
// Alternative options describe specific steps, not every possible way to solve the integral.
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
 // First option in each tuple is correct. Rotate the display order in the UI.
 const drills=[
 ['sub log','2x / (1 + x²)','分母求导后，能在分子找到它吗？',
  ['令 u = 1 + x²，du = 2x dx','直接把分子当成常数 1','令 u = x²，du = x dx'],
  ['ln(1 + x²)','2 ln(1 + x²)','arctan x'],
  '分母的微分刚好是 2x dx。换元后只剩 ∫ du/u。','1 + x² 始终为正。对 ln(1 + x²) 求导，得到 2x/(1 + x²)。'],
 ['atan','1 / (1 + x²)','想一想 tan y = x 两边求导会得到什么。',
  ['认出 arctan x 的导数','把 dx 直接换成 d(1 + x²)','拆成 1 + 1/x²'],
  ['arctan x','ln(1 + x²)','tan x'],
  '这里没有 2x。套用 (arctan x)′ = 1/(1 + x²)。','令 y = arctan x。由 tan y = x 得 (1 + x²)y′ = 1。'],
 ['power linear','(3x² − 4x + 2)','把三项分开，每一项的指数各加一。',
  ['分别求三项的原函数','把每个指数减一','常数项积分后直接忽略'],
  ['x³ − 2x² + 2x','x³ − 4x² + 2','6x − 4'],
  '积分后，3x² 变成 x³，−4x 变成 −2x²，常数 2 变成 2x。','逐项求导得 3x² − 4x + 2。'],
 ['sub exp','x exp(x²)','指数是 x²，它的微分比 x dx 多了什么？',
  ['令 u = x²，x dx = du/2','令 u = x²，x dx = 2 du','分别积分后把结果相乘'],
  ['½ exp(x²)','exp(x²)','2 exp(x²)'],
  '把 x dx 换成 du/2，积分变成 ½ ∫ exp(u) du。','½ exp(x²) 的导数为 ½ · 2x · exp(x²)，正好是 x exp(x²)。'],
 ['parts trig','x cos x','哪个因子求导一次就变成常数？',
  ['取 u = x，dv = cos x dx','把两个因子分别积分再相乘','把 x 当成常数提出'],
  ['x sin x + cos x','x sin x − cos x','x sin x'],
  '分部积分得到 x sin x − ∫ sin x dx。注意 sin x 的原函数是 −cos x。','对 x sin x + cos x 求导，sin x 和 −sin x 相消，只剩 x cos x。'],
 ['sub trig','cos(3x)','求导时内层的 3 会乘到外面。',
  ['令 u = 3x，dx = du/3','令 u = 3x，dx = 3 du','用 cos(3x) = 3 cos x'],
  ['sin(3x) / 3','3 sin(3x)','−sin(3x) / 3'],
  '代入后得到 ⅓ ∫ cos u du。','[sin(3x)/3]′ = 3 cos(3x)/3。'],
 ['split atan','x² / (1 + x²)','用分母减 1 来表示分子。',
  ['写成 1 − 1/(1 + x²)','约掉 x² 得到 1/2','把分子当成分母的导数'],
  ['x − arctan x','x + arctan x','ln(1 + x²)'],
  '分子写成 (1 + x²) − 1，拆项就能直接积分。','1 − 1/(1 + x²) 通分后正好是原式。'],
 ['complete atan','1 / (x² + 2x + 2)','先把分母配成一个平方加 1。',
  ['分母配成 (x + 1)² + 1','分母配成 (x + 1)²','直接把分母换成 x² + 1'],
  ['arctan(x + 1)','arctan x + 1','ln(x² + 2x + 2)'],
  '令 u = x + 1，积分化为 ∫ du/(1 + u²)。','[arctan(x + 1)]′ = 1/[1 + (x + 1)²]。'],
 ['frac log','1 / [x(x + 1)]','在不含 0 和 −1 的区间内，试着先通分检验。',
  ['分解为 1/x − 1/(x + 1)','分解为 1/x + 1/(x + 1)','直接约掉两个 x'],
  ['ln|x| − ln|x + 1|','ln|x| + ln|x + 1|','ln|x + 1| − ln|x|'],
  '在任一避开 0、−1 的区间上，分别对两个分式积分。','求导后通分，分子为 (x + 1) − x = 1。各区间的常数可以不同。'],
 ['parts exp','x eˣ','eˣ 积分不变，x 求导会变简单。',
  ['取 u = x，dv = eˣ dx','取 dv = eˣ dx，得 v = x eˣ','取 u = x，得 du = x dx'],
  ['(x − 1)eˣ','(x + 1)eˣ','x eˣ'],
  '分部积分得到 x eˣ − ∫ eˣ dx。','按乘积法则，eˣ + (x − 1)eˣ = x eˣ。']
 ]
 const ties='deriv-slope deriv-mean deriv-product deriv-chain deriv-primitive mean-constant primitive-constant primitive-integral constant-integral primitive-linear linear-split linear-power primitive-power power-integral power-log product-parts parts-integral chain-sub sub-integral sub-exp sub-trig sub-log integral-log log-abs log-frac integral-atan atan-complete atan-split split-frac integral-check check-atan check-log'.split(' ').map(e=>e.split('-'))
 const qpos=[[.61,.408],[.467,.608],[.118,.58],[.861,.496],[.33,.244],[.808,.137],[.38,.735],[.56,.862],[.874,.68],[.626,.207]]
 const applications=[]
 const questions=drills.map(([path,expr,hint,moves,results,why,check],i)=>{
  const id='q'+i,[x,y]=qpos[i],eq='∫ '+expr+' dx',title='例 '+(i+1)+' · '+['2x/(1+x²)','1/(1+x²)','多项式','x exp(x²)','x cos x','cos(3x)','x²/(1+x²)','二次分母','双因子','x eˣ'][i]
  const desc='求下列不定积分。先试着写下你准备怎么入手。'
  nodes[id]={id,title,x,y,r:5,g:4,type:'问题',eq,desc,m:[3,1,1,2,3,2,1,1,2,3][i],q:i}
  const ids=path.split(' ')
  for(const k of ids)applications.push([id,k])
  return [ids[0],desc,eq,hint,null,why+'\n\n'+results[0]+' + C\n\n'+check]
 })
 const visibleApp=new Set([...applications.flat(),'integral'])
 return {nodes,questions,book,proofs,ties,applications,visibleApp,drills,
  home:'integral',anchor:'sub',chapter:0,bookTitle:'不定积分',subject:'微积分',
  groups:['导数与原函数','复合函数','基本积分','积分技巧','问题'],
  lemma:{title:'对数求导',eq:'[ln(1 + x²)]′ = 2x / (1 + x²)',desc:'把 1 + x² 看作整体，先求对数的导数，再乘上内层的导数 2x。'},
  remark:'从求导倒推一下，令 u = 1 + x²，就有 du = 2x dx。于是 ∫ 2x/(1 + x²) dx = ln(1 + x²) + C。'}
}

let curveIndex=0, shiftC=0
function curveView(){
 const toggles=['2x','1'].map((label,i)=>btn('curve',label,'',i===curveIndex?'selected':'',
  'aria-pressed="'+(i===curveIndex)+'" data-i="'+i+'"')).join('')
 return '<div class="split compare"><span>换个分子</span><div class="row">'+toggles+'</div></div>'+
  '<div class="graphic plot"><div class="equation"><span class="int">∫</span><span class="ratio"><i>'+(curveIndex?'1':'2x')+'</i><i>1 + x²</i></span> dx &nbsp;=&nbsp; <span class="mint">'+(curveIndex?'arctan x':'ln(1 + x²)')+' + C</span></div>'+
  '<svg id="curvePlot" role="img" aria-label="原函数随积分常数上下平移，横坐标为 1 处的切线斜率保持不变" viewBox="0 0 320 185"></svg>'+
  '<div class="slider"><label for="curveC">C = <b id="cValue"></b></label><input id="curveC" type="range" min="-1.5" max="1.5" step=".1" value="'+shiftC+'" aria-label="积分常数 C">'+btn('zeroC','归零','','text')+'</div></div>'+
  '<p class="copy" id="curveCaption">'+(curveIndex?'分子变成了 1，原函数从对数换成了反正切。':'分子 2x 恰好是分母 1 + x² 的导数。')+'拖动 C，看 x = 1 处的切线如何平移。</p>'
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

let routeVisible=false,phase=0,miss=-1,wrongSteps=0,orders=[]
function resetDrill(){
 routeVisible=false;phase=0;miss=-1;wrongSteps=0
 orders=[0,1].map(()=>{
  const order=[0,1,2]
  for(let i=2;i>0;i--){const k=Math.floor(Math.random()*(i+1));[order[i],order[k]]=[order[k],order[i]]}
  return order
 })
}
function drillPanel(){
 const [,expr,hint,moves,results,why,check]=topic.drills[qno]
 const done=phase===2
 const right=questions.filter((_,i)=>model.attempts[myKey(i)]?.ok).length
 const head=panelHead(chip('练习')+'已答对 '+right+' / '+questions.length)
 let body='<div class="split mt"><span class="note">第 '+(qno+1)+' / '+questions.length+' 题</span>'+btn('pickQ','选题','layers','text')+'</div>'+
  '<div class="box equation problem"><span class="int">∫</span> '+expr+' dx</div>'
 if(!done){
  const options=phase?results:moves
  body+='<h3 class="split">'+(phase?'哪个原函数族是对的？':'你会怎么起手？')+'<span class="note">'+(phase+1)+' / 2</span></h3>'
  if(phase)body+='<p class="note mint mt">'+moves[0]+'</p>'
  body+='<div class="answers">'+orders[phase].map((k,j)=>btn('pickStep','<small>'+'ABC'[j]+'</small><span>'+options[k]+(phase?' + C':'')+'</span>','','option'+(miss===k?' missed':''),'data-i="'+k+'"')).join('')+'</div>'
  if(miss>=0)body+='<p class="copy warn" role="status">'+(phase?'对这个选项求导，再对照原式的系数和符号。':hint)+'</p>'
  else if(hintOpen)body+='<p class="copy">'+(phase?why:hint)+'</p>'
  body+='<div class="split">'+btn('hint',hintOpen?'收起提示':'给点提示','bulb','text')+btn('solution','参考解答','book','text')+'</div>'
 }else{
  body+='<div class="box stack"><strong class="mint">答对了</strong><div class="math">'+results[0]+' + C</div><p class="copy">'+why+'</p><div><span class="label">求导验算</span><p class="copy">'+check+'</p></div></div>'
  body+='<div class="mt">'+leanEntry(myKey('q'+qno))+'</div>'
  if(qno<2)body+='<div class="mt">'+btn('question','只换分子，再试一次','pen','text','data-i="'+(1-qno)+'"')+'</div>'
 }
 if(routeVisible){
  const ids=topic.drills[qno][0].split(' ').filter(k=>visible(all[k]))
  body+='<div class="mt related">'+ids.map(tag).join('')+'</div>'
 }else body+='<div class="mt">'+btn('revealRoute','在星图上显示解题线索','line','text')+'</div>'
 const last=qno===questions.length-1
 return head+sect(body,(done?btn('retry','再做一次'):btn('prevQ','上一题','','secondary',qno===0?'disabled':''))+btn('nextQ',last?'回到第一题':'下一题','','primary'))
}
function pickStep(k){
 if(phase>=2)return
 if(k!==0){miss=k;wrongSteps++}
 else{miss=-1;phase++;hintOpen=false}
 if(phase===2){
  routeVisible=true
  const id=myKey(qno),old=model.attempts[id]
  write('attempts',id,{ok:true,count:(old?.count||0)+1,wrongSteps})
  unlock('q'+qno)
 }
 scrollKeep(render)
}
