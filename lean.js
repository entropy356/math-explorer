// A Lean record belongs to a particular player, map and node. A check describes
// the exact submitted source, never the adjacent prose or the entire node.
const leanExamples = [
 ['q0','例 1 · 对数换元',
  `theorem atlas (x C : ℝ) :
    HasDerivAt (fun t : ℝ => Real.log (1 + t ^ 2) + C)
      (2 * x / (1 + x ^ 2)) x := by`,
  `  have h : 1 + x ^ 2 ≠ 0 := by positivity
  have d := ((hasDerivAt_id' x).pow 2).const_add (1 : ℝ)
  simpa using (d.log h).add_const C`],
 ['q1','例 2 · 反正切',
  `theorem atlas (x C : ℝ) :
    HasDerivAt (fun t => Real.arctan t + C)
      (1 / (1 + x ^ 2)) x := by`,
  '  exact (Real.hasDerivAt_arctan x).add_const C'],
 ['q2','例 3 · 多项式',
  `theorem atlas (x C : ℝ) :
    HasDerivAt (fun t : ℝ => t ^ 3 - 2 * t ^ 2 + 2 * t + C)
      (3 * x ^ 2 - 4 * x + 2) x := by`,
  `  have d := hasDerivAt_id' x
  have h := (d.pow 3).sub ((d.pow 2).const_mul 2)
  convert (h.add (d.const_mul 2)).add_const C using 1
  norm_num
  ring`],
 ['q3','例 4 · 指数换元',
  `theorem atlas (x C : ℝ) :
    HasDerivAt (fun t : ℝ => Real.exp (t ^ 2) / 2 + C)
      (x * Real.exp (x ^ 2)) x := by`,
  `  have d := ((hasDerivAt_id' x).pow 2).exp
  convert (d.div_const 2).add_const C using 1
  norm_num
  ring`],
 ['q4','例 5 · 分部积分',
  `theorem atlas (x C : ℝ) :
    HasDerivAt (fun t => t * Real.sin t + Real.cos t + C)
      (x * Real.cos x) x := by`,
  `  have d := (hasDerivAt_id' x).mul (Real.hasDerivAt_sin x)
  convert (d.add (Real.hasDerivAt_cos x)).add_const C using 1
  ring`],
 ['q5','例 6 · 线性换元',
  `theorem atlas (x C : ℝ) :
    HasDerivAt (fun t : ℝ => Real.sin (3 * t) / 3 + C)
      (Real.cos (3 * x)) x := by`,
  `  have d := ((hasDerivAt_id' x).const_mul 3).sin
  convert (d.div_const 3).add_const C using 1
  ring`],
 ['q6','例 7 · 拆项',
  `theorem atlas (x C : ℝ) :
    HasDerivAt (fun t => t - Real.arctan t + C)
      (x ^ 2 / (1 + x ^ 2)) x := by`,
  `  have h : 1 + x ^ 2 ≠ 0 := by positivity
  have d := (hasDerivAt_id' x).sub (Real.hasDerivAt_arctan x)
  convert d.add_const C using 1
  field_simp`],
 ['q7','例 8 · 配方',
  `theorem atlas (x C : ℝ) :
    HasDerivAt (fun t : ℝ => Real.arctan (t + 1) + C)
      (1 / (x ^ 2 + 2 * x + 2)) x := by`,
  `  have d := ((hasDerivAt_id' x).add_const 1).arctan
  convert d.add_const C using 1
  ring_nf`],
 ['q8','例 9 · 部分分式',
  `theorem atlas (x C : ℝ) (hx : x ≠ 0) (hx1 : x + 1 ≠ 0) :
    HasDerivAt (fun t : ℝ => Real.log |t| - Real.log |t + 1| + C)
      (1 / (x * (x + 1))) x := by`,
  `  simp only [Real.log_abs]
  have d := ((hasDerivAt_id' x).add_const 1).log hx1
  convert ((Real.hasDerivAt_log hx).sub d).add_const C using 1
  field_simp`],
 ['q9','例 10 · 指数与乘积',
  `theorem atlas (x C : ℝ) :
    HasDerivAt (fun t : ℝ => (t - 1) * Real.exp t + C)
      (x * Real.exp x) x := by`,
  `  have d := ((hasDerivAt_id' x).sub_const 1).mul (Real.hasDerivAt_exp x)
  convert d.add_const C using 1
  ring`],
 ['log','对数积分 · 非零条件',
  `theorem atlas (x C : ℝ) (hx : x ≠ 0) :
    HasDerivAt (fun t => Real.log |t| + C) (1 / x) x := by`,
  `  simp only [Real.log_abs, one_div]
  exact (Real.hasDerivAt_log hx).add_const C`],
 ['constant','积分常数 · 导数不变',
  `theorem atlas (F : ℝ → ℝ) (x y C : ℝ)
    (h : HasDerivAt F y x) :
    HasDerivAt (fun t => F t + C) y x := by`,
  '  exact h.add_const C'],
 ['trig','正弦 · 求导',
  `theorem atlas (x : ℝ) :
    HasDerivAt Real.sin (Real.cos x) x := by`,
  '  exact Real.hasDerivAt_sin x'],
 ['exp','指数函数 · 求导',
  `theorem atlas (x : ℝ) :
    HasDerivAt Real.exp (Real.exp x) x := by`,
  '  exact Real.hasDerivAt_exp x'],
 ['chain','链式法则',
  `theorem atlas (f g : ℝ → ℝ) (x a b : ℝ)
    (hf : HasDerivAt f a (g x)) (hg : HasDerivAt g b x) :
    HasDerivAt (fun t => f (g t)) (a * b) x := by`,
  '  exact hf.comp x hg'],
 ['product','乘积法则',
  `theorem atlas (f g : ℝ → ℝ) (x a b : ℝ)
    (hf : HasDerivAt f a x) (hg : HasDerivAt g b x) :
    HasDerivAt (fun t => f t * g t) (a * g x + f x * b) x := by`,
  '  exact hf.mul hg'],
 ['sum','前 n 个正奇数之和',
  `def oddSum : Nat → Nat
  | 0 => 0
  | n + 1 => oddSum n + (2 * n + 1)

theorem atlas (n : Nat) : oddSum n = n ^ 2 := by`,
  `  induction n with
  | zero => rfl
  | succ n ih =>
    rw [oddSum, ih]
    ring`],
 ['basic','入门 · 自然数加法交换律',
  'theorem atlas (a b : Nat) : a + b = b + a := by',
  '  exact Nat.add_comm a b']
]

function leanSample(example,answer=false){
 const [id,,statement,proof]=example
 const imports=id==='basic'?'':id==='sum'?'import Mathlib.Tactic.Ring\n\n':
   'import Mathlib.Analysis.SpecialFunctions.Trigonometric.ArctanDeriv\n'+
   'import Mathlib.Analysis.SpecialFunctions.Log.Deriv\n\n'
 return imports+statement+'\n'+(answer?proof:'  sorry')
}

const leanStates={
 checked:'定理 atlas 检查通过', error:'检查未通过', incomplete:'含未完成的证明',
 conditional:'依赖额外公设', unknown:'未确认公设依赖'
}
function leanStatus(record){
 return leanStates[record?.report?.state] || (record?.source?'尚未检查':mode==='practice'?'验算这个原函数':'写一份形式化证明')
}
function leanEntry(k){
 return '<button class="secondary wide leanEntry" data-act="lean"><b>Lean 4</b><span class="note" id="leanSummary">'+esc(leanStatus(model.lean[k]))+'</span>'+ico('pen',16)+'</button>'
}
function openLean(){
 const id=focusId, k=myKey(id), record=model.lean[k]
 const matching = calculus ? ({
  integral:'q'+curveIndex, sub:'q0', atan:'q1', frac:'q8', parts:'q4',
  split:'q6', complete:'q7', abs:'log', lemma:'q0'
 }[id] || id) : (id==='sum'?'sum':null)
 const suggested=leanExamples.find(e=>e[0]===matching)
 const selected=record?.example || suggested?.[0] || 'basic'
 const init=suggested?leanSample(suggested):''
 let example=selected
 modal('Lean 4 · '+all[id].title,`
 <section id="leanBox" class="stack">
  <div class="row leanControls">
   <select class="field grow" id="leanSample" aria-label="选择示例">
    ${leanExamples.map(([key,name])=>'<option value="'+key+'" '+(key===selected?'selected':'')+'>'+name+'</option>').join('')}
   </select>
   <button class="secondary" id="leanStart">载入命题</button>
   <button class="text" id="leanReference" aria-expanded="false" aria-controls="leanPreview">看参考证明</button>
  </div>
  <div class="box" id="leanPreview" hidden>
   <div class="split"><b>参考证明</b><button class="text" id="leanUse">载入编辑器</button></div>
   <pre></pre>
  </div>
  <p class="note">检查 <code>theorem atlas</code> 的证明及公设依赖，保留原有的文字推导和个人认可。</p>
  <p class="note" id="leanHint" hidden><code>HasDerivAt F y x</code> 表示 F 在 x 处的导数为 y。把候选原函数放在 F 的位置，看导数能否还原被积函数。</p>
  <textarea id="leanSource" class="field" rows="12" aria-label="Lean 4 源码" spellcheck="false" autocapitalize="off" autocomplete="off" wrap="off" placeholder="theorem atlas ... := by"></textarea>
  <div class="split leanControls">
   <button class="primary" id="leanRun">运行检查</button>
   <button class="text" id="leanDownload">导出 .lean</button>
   <span class="note" id="leanSave">Ctrl / ⌘ + Enter</span>
  </div>
  <div id="leanResult" role="status" aria-live="polite"></div>
  <details class="note"><summary>如何启用本机检查？</summary>
   <p>需要 Docker。仅首次在项目根目录构建镜像，然后启动服务。</p>
   <pre>docker build --platform linux/amd64 -t math-atlas-lean:4.19.0 lean
python3 serve.py</pre>
   <p>打开 http://127.0.0.1:8000/ 。若此前使用其他地址，先导出代码。静态网页可以编辑和导出。请只运行信任的代码。</p>
  </details>
 </section>`)
 const field=$('#leanSource'),result=$('#leanResult'),run=$('#leanRun'),menu=$('#leanSample')
 const current=()=>leanExamples.find(ex=>ex[0]===menu.value)
 field.value=record?.source??init
 function updateInput(){
  $('#leanHint').hidden=!field.value.includes('HasDerivAt')
  run.disabled=pending||!field.value.trim()
 }
 let revision=0, pending=false, changed=false
 updateInput()
 function save(data){
  const stored=write('lean',k,{...data,example})
  $('#leanSave').textContent=stored?'已存本机':'仅在当前页保留'
  if(focusId===id && $('#leanSummary'))$('#leanSummary').textContent=leanStatus(data)
 }
 function show(data){
  const report=data?.report
  result.replaceChildren()
  if(!report){
   result.textContent=field.value.trim()?'尚未检查。可以用 sorry 占位，检查时会标明证明缺口。':'写下你的命题，或在上方选择示例并载入。'
   return
  }
  const title=document.createElement('strong')
  title.textContent=leanStatus(data)
  title.className=report.state==='checked'?'check':'warn'
  result.append(title)
  const info=document.createElement('div')
  info.className='note'
  info.textContent='Lean '+report.version+' · '+new Date(data.time).toLocaleString()
  result.append(info)
  if(report.axioms){
   const note=document.createElement('p')
   note.textContent=report.axioms.length?'依赖公设　'+report.axioms.join('、'):'未使用公设'
   result.append(note)
  }
  for(const msg of report.messages){
   const item=document.createElement('pre')
   const tag={error:'错误',warning:'提醒',information:'信息'}[msg.severity]||'信息'
   if(msg.line){
    const jump=document.createElement('button')
    jump.className='text'
    jump.textContent='第 '+msg.line+' 行，第 '+msg.column+' 列 · '+tag
    jump.onclick=()=>{
     const lines=field.value.split('\n')
     const before=lines.slice(0,msg.line-1).reduce((n,line)=>n+line.length+1,0)
     const offset=[...(lines[msg.line-1]||'')].slice(0,msg.column-1).join('').length
     field.focus()
     field.setSelectionRange(before+offset,before+offset)
     field.scrollTop=(msg.line-3)*parseFloat(getComputedStyle(field).lineHeight)
    }
    result.append(jump)
   }
   item.textContent=msg.text
   result.append(item)
  }
 }
 field.oninput=()=>{
  changed=true
  revision++
  updateInput()
  const next={source:field.value}
  save(next)
  show(next)
 }
 function loadExample(answer){
  const next=leanSample(current(),answer)
  if(field.value===next)return
  if((changed||record?.source)&&field.value.trim()&&!leanExamples.some(e=>leanSample(e)===field.value)&&!confirm('替换当前 Lean 草稿和检查记录？原来的文字推导会保留。'))return
  example=menu.value
  field.value=next
  field.oninput()
 }
 function reference(open){
  $('#leanPreview').hidden=!open
  $('#leanPreview pre').textContent=open?leanSample(current(),true):''
  $('#leanReference').setAttribute('aria-expanded',String(open))
  $('#leanReference').textContent=open?'收起参考证明':'看参考证明'
 }
 menu.onchange=()=>reference(false)
 $('#leanStart').onclick=()=>{loadExample(false);reference(false)}
 $('#leanReference').onclick=()=>reference($('#leanPreview').hidden)
 $('#leanUse').onclick=()=>{loadExample(true);reference(false)}
 $('#leanDownload').onclick=()=>{
  const a=document.createElement('a')
  const imports='import Lean.Elab.Command\nimport Lean.Util.CollectAxioms\n'
  a.href=URL.createObjectURL(new Blob([imports,field.value,'\n#print axioms atlas\n'],{type:'text/plain'}))
  a.download='atlas-'+id+'.lean'
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),1000)
 }
 show(record)
 const controller=new AbortController()
 dialog.addEventListener('close',()=>controller.abort(),{once:true})
 run.onclick=async()=>{
  if(pending||!field.value.trim())return
  const source=field.value,rev=revision,previous=model.lean[k]
  if(new TextEncoder().encode(source).length>32768){result.textContent='代码超过 32 KB，请缩短后再试。';return}
  if(location.origin!=='http://127.0.0.1:8000'){
   result.textContent='当前为静态模式。请用下方说明启动本机检查服务。'
   $('#leanBox details').open=true
   return
  }
  pending=true
  run.disabled=true
  run.textContent='检查中…'
  result.textContent='正在本机运行 Lean 4…'
  const valid=()=>field.isConnected&&dialog.open&&revision===rev&&!controller.signal.aborted
  try{
   const response=await fetch('/api/lean',{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({source}),signal:controller.signal,redirect:'error'})
   const report=await response.json()
   if(!valid())return
   if(model.lean[k]!==previous){
    result.textContent='另一窗口已更新草稿，本次检查结果未写入。'
    return
   }
   if(!response.ok||!Object.hasOwn(leanStates,report.state)){
    result.textContent=report.error||'检查服务暂不可用。'
    if(response.status===503)$('#leanBox details').open=true
    return
   }
   $('#leanBox details').open=false
   const next={source,report,time:Date.now()}
   save(next)
   show(next)
  }catch{
   if(valid()){
    result.textContent='未能连接本机 Lean 检查服务。请确认已用 python3 serve.py 启动。'
    $('#leanBox details').open=true
   }
  }finally{
   pending=false
   run.disabled=!field.value.trim()
   run.textContent='运行检查'
  }
 }
 field.onkeydown=e=>{
  if(!e.isComposing&&e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();run.click()}
 }
}
