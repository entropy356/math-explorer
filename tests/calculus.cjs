// Run with node --test tests/calculus.cjs. No browser or packages required.
const {test}=require('node:test')
const assert=require('node:assert/strict')
const {readFileSync}=require('node:fs')
const {join}=require('node:path')
const {runInNewContext}=require('node:vm')

function harness(){
 const model={attempts:{}}
 const fields={}
 const api=runInNewContext(readFileSync(join(__dirname,'..','calculus.js'),'utf8')+`
 const topic=calculusTopic(), {questions,nodes:all}=topic
 let qno=0,hintOpen=false
 ;({topic,curveView,drillPanel,bindDrill,advanceDrill,checkPredictions,pickStep,
   start(i){qno=i;resetDrill()},state(){return drill},route(){return routeVisible}})
 `,{
  model, $:s=>fields[s],render(){},scrollKeep:fn=>fn(),myKey:i=>'0_'+i,
  write:(section,id,val)=>model[section][id]=val,unlock(){},
  btn:(action,label)=>'<button data-act="'+action+'">'+label+'</button>',
  panelHead:s=>s,sect:s=>s,chip:s=>s,visible:()=>true,tag:s=>s,
  leanEntry:id=>'Lean '+id,esc:s=>s.replaceAll('<','&lt;')
 })
 return {api,model,fields}
}

test('home and first view leave both method and result for the player',()=>{
 const {api}=harness()
 assert.doesNotMatch(api.curveView(),/ln\(|arctan|分母.*导数/)
 assert.equal(api.topic.drills.length,10)
 api.topic.drills.forEach((d,i)=>{
  api.start(i)
  const html=api.drillPanel()
  assert.ok(html.includes(d.expr))
  assert.doesNotMatch(html,/pickStep|type="radio"|leanEntry/)
  for(const part of [d.hint,d.prompt,d.insight,d.check,...d.results.map(r=>r[0]+' + C')])
   assert.ok(!html.includes(part))
 })
})

test('compare both outcomes, retry errors, then grade the original integral',()=>{
 const {api,model,fields}=harness()
 const keys=[['1 倍','½ 倍'],['非固定倍数','½ 倍'],['−2','−4/3'],['½','u'],
  ['0 次','2 次'],['⅓ 倍','3 倍'],['−1','2'],['1','1'],['A − B','A + B'],['eˣ','½x² eˣ']]
 for(const [i,d] of api.topic.drills.entries()){
  api.start(i)
  const id='0_'+i, state=api.state()
  assert.equal(state.thought,'')
  assert.equal(api.route(),false)
  fields['#firstIdea']={value:'<初步想法>'}
  api.bindDrill()
  fields['#firstIdea'].oninput()
  delete fields['#firstIdea']
  api.advanceDrill('compare')
  const html=api.drillPanel()
  assert.equal((html.match(/type="radio"/g)||[]).length,6)
  assert.ok(!html.includes(d.insight)&&!html.includes('pickStep'))
  const form=fields['#predictions']={}
  api.bindDrill()
  const choose=(row,k)=>form.onchange({target:{name:'row'+row,value:String(k),closest:()=>({querySelector:()=>null})}})
  const submit=()=>form.onsubmit({preventDefault(){}})
  const [a,b]=keys[i].map(k=>d.choices.indexOf(k))
  choose(0,a);submit()
  assert.equal(state.stage,'compare')
  choose(1,(b+1)%3);submit()
  assert.ok(api.drillPanel().includes(d.rows[1][2]))
  assert.ok(!api.drillPanel().includes(d.rows[0][2]))
  choose(1,b);submit()
  assert.equal(state.stage,'result')
  assert.equal(new Set(state.order).size,3)
  for(const k of [1,2]){
   api.pickStep(k)
   assert.ok(api.drillPanel().includes(d.results[k][1]))
   assert.equal(model.attempts[id],undefined)
   assert.equal(api.route(),false)
  }
  api.pickStep(0)
  assert.equal(api.route(),true)
  assert.equal(model.attempts[id].wrongSteps,3)
  assert.equal(model.attempts[id].count,1)
  assert.equal(model.attempts[id].ok,true)
  const done=api.drillPanel()
  for(const part of ['&lt;初步想法>',d.check,d.insight,...d.transfer,'Lean 0_q'+i,d.results[0][0]+' + C'])
   assert.ok(done.includes(part),part)
  assert.ok(api.topic.questions[i][5].includes(d.results[0][0]+' + C'))
  assert.ok(!JSON.stringify(model).includes('初步想法'))
  api.pickStep(0)
  assert.equal(model.attempts[id].count,1)
 }
})
