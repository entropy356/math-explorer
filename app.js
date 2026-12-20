const paths={
 settings:'M10 2h4l.6 2.5 2 .9L19 4l2 3.5-1.9 1.8.3 2.3L22 13l-1.3 3.8-2.6-.1-1.6 1.6.1 2.5L13 22l-1.5-2.3-2.3-.4-1.8 1.9L4 19l1.2-2.5-.9-2L2 14v-4l2.5-.6.9-2L4 5l3.5-2 1.7 1.7Z M15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',
 orbit:'M19 10a7 7 0 1 1-9-5 M4 14a4.3 11.3 48 1 0 4-5 M16 5a2 2 0 1 0 .01 0',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 pen:'M15 5l4 4M4 16L17 3q1-1 2 0l2 2q1 1 0 2L8 20l-5 1zM14 20h7',
 help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M9 9a3 3 0 1 1 4 3c-1 .4-1 1-1 2M12 17v.2',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',
 user:'M16 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M19 8v7m-3.5-3.5h7',
 layers:'m12 3 10 5-10 5L2 8z M2 12l10 5 10-5M2 16.5l10 5 10-5',
 down:'m6 9 6 6 6-6',up:'m6 15 6-6 6 6',
 pointer:'M4 3l16 10-7 1-3 7z',hand:'M7 13V6a1.65 1.65 0 1 1 3.3 0v5-7.5a1.65 1.65 0 1 1 3.3 0V11 5a1.6 1.6 0 1 1 3.2 0v6-3.5a1.58 1.58 0 0 1 3.2 0V15q0 7-7 7-4 0-6.5-3.5L3 13q-1.5-3.5 2-2.3z',
 line:'M7 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M22 6a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M7 18h2q3 0 3-3V9q0-3 3-3h2',
 plus:'M5 12h14M12 5v14',minus:'M5 12h14',
 fit:'M3 9V4q0-1 1-1h5m6 0h5q1 0 1 1v5M3 15v5q0 1 1 1h5m6 0h5q1 0 1-1v-5',
 close:'M6 6l12 12M18 6 6 18',save:'M6 21V5q0-2 2-2h8q2 0 2 2v16l-6-4z',
 feather:'M3 21 15 9m-9 9v-5L15 4c5-5 10 1 5 6l-4 4h-4l2 2-2 2z',play:'M6 4l13 8-13 8z',pause:'M8 5v14M16 5v14',
 check:'m4 13 5 5L20 6',eye:'M2 12q10-16 20 0-10 16-20 0M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 logic:'M14 5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M7 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M22 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M10 7 5 15m8-8 5 8M7 18h10',
 apply:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
 plusring:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M8 12h8m-4-4v8',
 group:'M12 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M1 20v-1a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v1m1-16q7 4 0 8m2 3q4 0 4 5',
 bulb:'M9 17c0-3-4-4-4-8a7 7 0 1 1 14 0c0 4-4 5-4 8zM10 21h4'
}
function ico(id,n=18){return '<svg aria-hidden="true" width="'+n+'" height="'+n+'" viewBox="0 0 24 24" fill="'+(id==='play'?'currentColor':'none')+'" stroke="currentColor" stroke-width="'+(id==='pause'?3:1.75)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[id]+'"/></svg>'}
$$('[data-icon]').forEach(e=>e.innerHTML=ico(e.dataset.icon,e.dataset.icon==='help'?21:e.dataset.icon==='down'?15:18))
function portrait(i){
 return '<svg class="avatar" viewBox="0 0 40 40"><rect width="40" height="40" fill="'+(i?'#ffaf7e':'#86dbd7')+'"/><path fill="'+(i?'#693d41':'#314360')+'" d="M7 26V15C8 3 17 4 20 4q14 0 14 17v10H7Z"/><path fill="'+(i?'#993f42':'#356e93')+'" d="M5 41q1-13 15-13t15 13"/><path fill="#ffd7ac" d="M17 27v4q3 4 7 0v-9M10 17q-5 0 1 7 2 6 10 6t10-8q4-6-1-5V9H10"/><path fill="'+(i?'#693d41':'#2a3856')+'" d="'+(i?'M9 21Q5 7 21 6q13 0 11 15l-7-8-8 4 2-4Z':'M9 20Q8 11 5 10l6-1-1-5 7 2Q32 0 33 18L21 14l2 3-10-2Z')+'"/><g fill="#3d3140"><ellipse cx="15" cy="21" rx="1.1" ry="1.7"/><ellipse cx="25" cy="21" rx="1.1" ry="1.7"/></g><path d="M18 25q2 2 4 0" fill="none" stroke="#a34e46" stroke-linecap="round"/></svg>'
}
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;")
const math=s=>esc(s).replace(/\bn\b/g,'<i>n</i>')
const btn=(act,label,icon='',cls='secondary',a='')=>'<button data-act="'+act+'" class="'+cls+'" '+a+'>'+(icon?ico(icon):'')+label+'</button>'
const ib=(act,label,icon,cls='')=>btn(act,'',icon,'ib '+cls,'aria-label="'+label+'" title="'+label+'"')
const dialog=$('#dialog'),panel=$('#panel'),query=$('#query')
let tab='about',n=5,play=null,chapter=topic.chapter,qno=0,savedOnly=false,demo=false,nowPeer=false,peerTime=0,latestSent=0,lastMove=0,questionResult=null,pendingPosition=null,hintOpen=false,bookAnswer=false,showBookList=false,human=0,timer,simTimers=[],busy=false
const key=calculus?'skyMath.integrals.v1:':'skyMath.v3:',channel=typeof BroadcastChannel==='function'?new BroadcastChannel(calculus?'atlas-integrals-v1':'atlas-v3'):null
const empty=()=>({extra:{},pos:{},lean:{},draft:{},added:{},mask:{},note:{},mark:{},solved:{},attempts:{},friend:{}})
local=location.hash==='#xiaoman'?1:0
function read(){
 model=empty()
 try{for(let i=0;i<localStorage.length;i++){
 let k=localStorage.key(i)
 if(k?.startsWith(key)){let [section,id]=k.slice(key.length).split('/')
 if(Object.hasOwn(model,section))model[section][id]=JSON.parse(localStorage.getItem(k))}
 }}catch{}
 sync()
}
function sync(){
 all={}
 for(let a of Object.values({...nodes,...model.added})){
  if(!a||a.private&&a.owner!==local)continue
  let id=a.id,pt=model.pos[id]
  all[id]={...a,m:a.m|(model.mask[id]||0),...pt}
 }
 if(drag?.id&&drag.moved&&drag.orig&&all[drag.id])Object.assign(all[drag.id],localpos(drag.orig.x+mouse.x-drag.x,drag.orig.y+mouse.y-drag.y))
 request()
}
function write(section,id,value){
 model[section][id]=value
 let stored=true
 try{localStorage.setItem(key+section+'/'+id,JSON.stringify(value))}catch{stored=false;toast('本页暂存，浏览器未允许本地持久保存')}
 if(['mask','added','pos'].includes(section))sync()
 if(section==='extra'){request();refreshRelated()}
 return stored
}
function toast(msg){clearTimeout(timer);let e=$('#toast');e.textContent=msg;e.classList.add('show');timer=setTimeout(()=>e.classList.remove('show'),2600)}
function modal(title,body){
 dialog.innerHTML='<div class="split"><h2>'+esc(title)+'</h2>'+ib('dismiss','关闭','close')+'</div>'+body
 if(!dialog.open)dialog.showModal()
}
const backgroundKey='math-atlas.background'
let backgroundRevision=0
async function setBackground(value,save=true){
 const revision=++backgroundRevision
 let image
 if(value&&!/^#[0-9a-f]{6}$/i.test(value)){
  if(!value.startsWith('data:image/jpeg;base64,'))return
  image=new Image();image.src=value;await image.decode()
 }
 if(revision!==backgroundRevision)return
 backdrop=value?{value,image}:null
 request()
 if(save)try{
  if(value)localStorage.setItem(backgroundKey,value)
  else localStorage.removeItem(backgroundKey)
 }catch{toast('背景仅在本页生效，浏览器存储空间不足或不可用')}
}
try{setBackground(localStorage.getItem(backgroundKey),false).catch(()=>toast('背景图片读取失败'))}catch{}
function settings(){
 modal('设置','<div class="label">演示地图</div><div class="row maps">'+
  btn('topic','不定积分',calculus?'check':'','grow '+(calculus?'primary':'secondary'),'data-id="calculus"')+
  btn('topic','奇数与正方形',calculus?'':'check','grow '+(!calculus?'primary':'secondary'),'data-id="odd"')+
  '</div><p class="note" style="margin-top:8px">两张地图分开存档，共用外观。</p>'+
  '<section id="packSettings"><div class="sep"></div><div class="split"><b>外观资源包</b>'+
  '<button class="text" id="addPack">导入 JSON</button><input type="file" id="packFile" hidden accept=".json,application/json"></div>'+
  '<div id="packList"></div><p id="packStatus" class="note" role="status">外观仅在本机生效。切回原有星图可使用之前的自定义背景。</p></section><div class="sep"></div><section class="stack mt" id="appearance"><div class="split"><b>星图背景</b><button id="restoreSky">恢复默认星空</button></div>'+
 '<div id="sample"></div><div class="row"><label class="secondary grow" for="skyColor"><input type="color" id="skyColor">纯色</label>'+
 '<button class="secondary grow" id="pickSky">选择图片</button><input hidden id="skyFile" type="file" accept="image/png,image/jpeg,image/webp"></div>'+
 '<div class="note">更改自动保存在本机。图片会居中裁切并略微调暗，方便阅读节点。</div></section>')
 setupPacks()
 const sample=$('#sample'),color=$('#skyColor'),file=$('#skyFile')
 function preview(){
  if(!backdrop)sample.style.background='url("'+skyImg.toDataURL('image/jpeg',.65)+'") center / cover'
  else if(backdrop.image)sample.style.background='linear-gradient(#040a184d,#040a184d),url("'+backdrop.image.src+'") center / cover'
  else sample.style.background=backdrop.value
  color.value=backdrop&&!backdrop.image?backdrop.value:'#112038'
 }
 preview()
 $('#restoreSky').onclick=()=>{setBackground(null);preview()}
 color.oninput=()=>{setBackground(color.value);preview()}
 $('#pickSky').onclick=()=>file.click()
 file.onchange=async()=>{
  const source=file.files[0]
  if(!source)return
  file.value=''
  const rev=++backgroundRevision
  try{
   const img=await createImageBitmap(source)
   const k=Math.min(1,1920/Math.max(img.width,img.height)),s=document.createElement('canvas')
   s.width=Math.max(1,Math.round(img.width*k));s.height=Math.max(1,Math.round(img.height*k))
   s.getContext('2d').drawImage(img,0,0,s.width,s.height);img.close()
   if(rev!==backgroundRevision)return
   await setBackground(s.toDataURL('image/jpeg',.86));preview()
  }catch{toast('图片无法读取，请选择 PNG、JPG 或 WebP 图片')}
 }
}
function myKey(id){return local+'_'+id}
const me=()=>local?'小满':'我',otherName=()=>local?'阿澈':'小满'
const hasN=a=>!!(a.m&(1<<local))
function unlock(id){
 let a=all[id];if(!a||hasN(a))return
 write('mask',id,a.m|(1<<local));toast('已点亮「'+a.title+'」')
}
function membership(){
 $('#presence').innerHTML='<span class="ava">'+portrait(local)+(prefs.scene==='shared'?portrait(1-local):'')+'</span><span>'+(prefs.scene==='personal'?'个人地图':nowPeer?'双人在线':'双人演示')+'</span>'
 const list=prefs.scene==='shared'?[local,1-local]:[local]
 $('#legend').innerHTML='<span>解锁标记</span>'+list.map(i=>'<button title="切换解锁圆环" data-act="ring" data-i="'+i+'" class="legendrow '+(prefs.rings[i]?'':'off')+'"><i class="ring" style="--c:'+playerColor[i]+'"></i>'+(i===local?me():otherName())+'</button>').join('')
 $('#remote').style.color=playerColor[1-local];$('#remote').style.setProperty('--cursor',playerColor[1-local]);$('#remote span').textContent=otherName()
}
function send(o){if(prefs.scene==='shared')channel?.postMessage({...o,player:local})}
function sendCursor(p){if(Date.now()-latestSent>38){send({cursor:p});latestSent=Date.now()}}
function sendMove(id,point){if(Date.now()-lastMove>33){send({id,point});lastMove=Date.now()}}
function stopDemo(){simTimers.forEach(clearTimeout);simTimers=[];demo=false;demoPoint=null}
function heart(){
 let online=Date.now()-peerTime<3800
 if(nowPeer!==online){nowPeer=online;if(online)stopDemo();else peerPoint=null;membership();if(dialog.open&&$('#roomInfo'))room();if(mode==='map'&&tab==='proof')refreshFriend()}
}
if(channel)channel.onmessage=e=>{
 let d=e.data;if(d.player===local||prefs.scene==='personal')return
 if(d.bye){peerTime=0;heart();return}
 peerTime=Date.now();heart();if(d.hello)send({beat:true})
 if(d.cursor)peerPoint=d.cursor
 if(d.point&&all[d.id]){Object.assign(all[d.id],d.point);request()}
 if(d.look){selectNode(d.look);toast(otherName()+' 邀你一起看这个节点')}
}
window.addEventListener('storage',e=>{
 if(!e.key?.startsWith(key))return
 if(e.key===key+'reset'){location.reload();return}
 let [section,id]=e.key.slice(key.length).split('/')
 if(!Object.hasOwn(model,section)||e.newValue===null)return
 let val=JSON.parse(e.newValue);model[section][id]=val
 if(section==='lean'){
  if(id===myKey(focusId)&&$('#leanSummary'))$('#leanSummary').textContent=leanStatus(val)
  return
 }
 if(section==='draft'||section==='friend'){refreshFriend();return}
 if(section==='extra'&&val&&visible(all[val.a])&&visible(all[val.b])){toast('地图上新增了一条连接')}
 if(section==='added'&&val?.private&&val.owner!==local)return
 if(section==='added'&&val&&prefs.scene==='shared')toast('共享地图新增了「'+val.title+'」')
 sync()
 if(section==='extra'||section==='mask')refreshRelated()
 if(section==='mask'&&focusId===id&&mode==='map'&&tab==='about'&&document.activeElement?.tagName!=='TEXTAREA')render()
})
window.addEventListener('pagehide',()=>send({bye:true}))
setInterval(()=>{send({beat:true});heart()},1000)
function moveFriend(time){
 let el=$('#remote'),a=all[anchor]
 if(!a||prefs.scene==='personal'||(mobile()&&!demo&&!peerPoint)){el.hidden=true;return}
 let point=demoPoint||(nowPeer?peerPoint:null)
 if(!point&&(nowPeer||layer===1||calculus)){el.hidden=true;return}
 let p=mpos(point||a),t=reduceMotion?0:(time-animStart)/1000
 if(!point){p.x+=19+Math.sin(t*.56)*12;p.y-=40+Math.sin(t*.76)*7}
 el.hidden=p.x<0||p.x>mw-45||p.y<45||p.y>mh-60
 el.style.transform='translate3d('+p.x+'px,'+p.y+'px,0)'
}
function room(){
 const shared=prefs.scene==='shared'
 let row=(i,name,hint)=>'<div class="row">'+portrait(i)+'<div class="grow">'+esc(name)+'<div class="note">'+hint+'</div></div><i class="ring" style="--c:'+playerColor[i]+'"></i></div>'
 modal('联机探索','<div id="roomInfo" class="stack">'+row(local,local?'小满':'阿澈','当前玩家')+(shared?row(1-local,otherName(),nowPeer?'同一浏览器 · 实时在线':'演示角色 · 可演示添加引理'):'')+
 '<p class="copy">双窗口体验使用同一浏览器的本地存档。以另一位玩家打开新窗口，试着移动节点、新建命题，或在同一份推导中各写一步。</p>'+
 (shared?btn('window','以「'+otherName()+'」打开新窗口','group','primary wide'):'')+
 btn('personal',shared?'只看我的地图':'返回共享地图','orbit','secondary wide')+
 (shared&&!nowPeer?btn('demo','演示好友添加引理','play','text wide'):'')+
 '<p class="note">本演示没有跨设备服务器。浏览器窗口需使用同一账户和同一存储空间。</p></div>')
}
function help(){
 modal('探索指南','<div class="stack"><p class="copy">点选亮着的节点，查看图解、推导或练习。拖动空白处移动星图，滚轮或双指缩放。拖动节点可以重新排列。</p><div class="box stack">'+[['V','选择和拖动节点'],['H','平移画布'],['L','依次点选两个节点建立联系'],['N','把新想法放到地图上'],['F','回到全景'],['/','搜索或查看收藏']].map(a=>'<div class="split"><span>'+a[1]+'</span><kbd>'+a[0]+'</kbd></div>').join('')+'</div><p class="note">颜色表示知识分支。节点外的圆环表示谁解锁了它，点下方的玩家名可切换圆环。演示数据保存在此浏览器。</p>'+btn('reset','重置本地演示','', 'text danger')+'</div>')
}
function hidePopups(){$('#layers').hidden=true;$('#results').hidden=true}
function connect(a,b){
 if(!all[a]||!all[b]||a===b)return
 if(edges().some(e=>e.includes(a)&&e.includes(b)))toast('这两个节点已经相连')
 else{write('extra',a+'_'+b,{a,b});toast('已连接「'+all[a].title+'」和「'+all[b].title+'」')}
 changeTool('pointer')
 if(mode==='map'&&tab==='about')render()
}
function createDialog(point){
 pendingPosition=point
 modal('新建节点','<form id="createForm" class="stack"><label><span class="label">名称</span><input class="field" name="title" required maxlength="42" placeholder="例如，相邻平方数之差" autofocus></label><div class="row"><label class="grow"><span class="label">类型</span><select name="type" class="field"><option>命题</option><option>问题</option><option>定义</option><option>方法</option><option>公设</option></select></label><label class="grow"><span class="label">分支</span><select class="field" name="g">'+topic.groups.map((v,i)=>'<option value="'+i+'" '+(i===all[focusId]?.g?'selected':'')+'>'+v+'</option>').join('')+'</select></label></div><label><span class="label">公式或描述</span><textarea class="field" name="eq" maxlength="560" placeholder="n² − (n − 1)² = 2n − 1"></textarea></label>'+(focusId?'<label class="row"><input type="checkbox" name="attach" checked>关联「'+esc(all[focusId].title)+'」</label>':'')+'<button class="primary">添加到'+(prefs.scene==='shared'?'共享':'个人')+'地图</button></form>')
 $('#createForm').onsubmit=e=>{
  e.preventDefault();let f=new FormData(e.currentTarget),title=f.get('title').trim()
  if(!title)return
  let id='u'+Date.now().toString(36),eq=f.get('eq').trim()
  let pt=pendingPosition||bestSpot()
  let a={...pt,id,user:true,title,g:+f.get('g'),type:f.get('type'),r:6,eq:eq.length<70?eq:'',desc:eq.length>=70?eq:'',m:1<<local,private:prefs.scene==='personal',owner:local}
  write('added',id,a);if(f.get('attach')&&focusId)connect(focusId,id)
  dialog.close();selectNode(id);toast('已添加「'+title+'」')
 }
}
function bestSpot(){
 let base=mpos(all[focusId]||{x:.5,y:.5}),p={x:mw*.5,y:mh*.5},score=-1
 for(let t=0;t<48;t++){
  let x=base.x+Math.cos(t*2.4)*(110+t*3),y=base.y+Math.sin(t*2.4)*(100+t*2)
  if(x<50||x>mw-60||y<76||y>mh-80)continue
  let d=Math.min(...Object.values(all).filter(a=>prefs.scene==="shared"||hasN(a)).map(a=>{let b=mpos(a);return Math.hypot(b.x-x,b.y-y)}))
  if(d>score){score=d;p={x,y}}
 }
 return localpos(p.x,p.y)
}

const colorSteps=['#59e1cf','#50b9ed','#768ffc','#af93fa','#ffc06a','#ff9877','#ed88ae','#84df96','#c7d577']
function diagram(){
 let el=$('#diagram');if(!el)return
 let s='',sz=159/n
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){
  let k=Math.max(i,j),x=80+i*sz,y=24+j*sz,cc=colorSteps[k],b=k===n-1
  s+='<rect x="'+(x+1.7)+'" y="'+(y+1.7)+'" width="'+(sz-3.4)+'" height="'+(sz-3.4)+'" fill="'+cc+'" fill-opacity="'+(b?.88:.64)+'" stroke="'+cc+'" stroke-width="1.15" rx="'+Math.min(4,sz*.12)+'"/>'
  if(sz>22)s+='<path d="M'+(x+6)+' '+(y+3)+'h'+(sz-12)+'" stroke="#fff" opacity=".27"/>'
 }
 let cc=colorSteps[n-1]
 el.innerHTML='<defs><radialGradient id="g"><stop stop-color="'+cc+'" stop-opacity=".16"/><stop offset="1" stop-color="'+cc+'" stop-opacity="0"/></radialGradient></defs><ellipse cx="179" cy="128" rx="118" ry="105" fill="url(#g)"/>'+s+'<g fill="none" stroke="#96abc4" stroke-width="1" opacity=".58"><path d="M81 191v6m0-3h156m0-3v6M70 25h-6m3 0v156m-3 0h6"/></g><g fill="#b4c8e5" text-anchor="middle" font-size="17" font-family="Georgia,serif"><text x="159" y="211">'+n+'</text><text x="53" y="108">'+n+'</text></g>'
 $('#eq').className='eq'+(n>6?' big':'')
 $('#eq').innerHTML=Array.from({length:n},(_,k)=>'<b style="color:'+colorSteps[k]+';font-weight:500">'+(2*k+1)+'</b>').join('<span>+</span>')+' <span>=</span> <strong>'+n*n+'</strong>'
 $('#nVal').textContent=n;$('#nSlider').value=n;$('#nSlider').style.setProperty('--val',((n-1)/8)*100+'%')
 $('#caption').innerHTML=n===1?'第一层只有一个小方块，恰好是第一个奇数 <em>1</em>。':'沿正方形相邻的两边补上 <em style="color:'+cc+'">'+(2*n-1)+' 个小方块</em>，就能从 <span class="math">'+(n-1)+'²</span> 拼成 <span class="math">'+n+'²</span>。'
}
function stopPlay(){clearInterval(play);play=null;if($('#play'))$('#play').innerHTML=ico('play',16)}
function animation(){
 if(play){stopPlay();return}
 if(n===9)n=0
 $('#play').innerHTML=ico('pause',16)
 function next(){n++;diagram();if(n===9)stopPlay()}
 next();if(n<9)play=setInterval(next,1100)
}
function refreshRelated(){
 const list=$('#relatedNodes')
 if(list&&focusId)list.outerHTML=related(focusId)
 if($('#draft'))refs()
}
function related(id){
 let ids=edges().filter(e=>e.includes(id)).map(e=>e.find(x=>x!==id))
 const body=ids.length?'<div class="label mt">相连节点</div><div class="related">'+[...new Set(ids)].map(k=>tag(k)).join('')+'</div>':''
 return '<div id="relatedNodes">'+body+'</div>'
}
function tag(id){let a=all[id];return btn('node','<i class="dot" style="--c:'+palette[a.g]+'"></i>'+esc(a.title),'','tag','data-id="'+id+'"')}
function plain(a){
 let id=a.id
 if(id==='integral')return curveView()
 if(id==='sum')return '<div class="graphic"><svg id="diagram" role="img" aria-label="每一层用下一个奇数个方块补成更大的正方形" viewBox="0 0 318 224"></svg><div id="eq" class="eq"></div><div class="slider"><button data-act="play" id="play" title="播放或暂停图解" aria-label="播放或暂停">'+ico('play',16)+'</button><input type="range" min="1" max="9" id="nSlider" aria-label="正方形的边长" value="'+n+'"><label for="nSlider">n = <b id="nVal">'+n+'</b></label></div></div><p class="copy" id="caption"></p>'
 let d=a.desc?'<p class="copy">'+esc(a.desc)+'</p>':''
 if(a.q!=null&&!calculus)d+='<div class="mt">'+tag(questions[a.q][0])+'</div>'
 if(a.user)d+='<p class="note mt">由'+(a.owner===local?'我':otherName())+'创建 · '+(a.private?'个人节点':'共享节点')+'</p>'
 return d+(a.q!=null&&calculus?'':related(id))+'<div class="sep"></div><label class="label" for="note">我的笔记</label><textarea id="note" class="field" placeholder="记下一个发现或疑问…" maxlength="3000">'+esc(model.note[myKey(id)])+'</textarea>'
}
function humanCard(a){
 const s=proofs[a.id]
 return '<div class="box stack"><div class="split"><span>与人类对照</span>'+(human?btn('hidehuman','收起','','text'):'')+'</div>'+
 (!human?'<p class="note">仅查询示例存档，是否展开思路由你决定。</p>'+btn('human','查询是否收录证明','search','secondary'):
 !s?'<p class="copy">此示例存档尚未收录相关证明。</p>':'<p class="mint">已收录一份证明</p>'+(human>=2?'<p class="copy">'+s[0]+'</p>':'')+(human>=3?'<div class="copy">'+s[1]+'</div>':btn('human',human===1?'只看提示':'查看完整证明',human===1?'bulb':'book')))+'</div>'
}
function proof(a){
 const id=a.id,k=myKey(id),val=model.draft[k]||'',friend=prefs.scene==='shared'&&!a.private
 return '<div class="stack"><div><div class="split"><label class="label" for="draft">我的推导</label><span class="note" id="draftState">'+(model.solved[k]?'个人已认可':val?'已保存':'自由书写')+'</span></div><textarea id="draft" class="field" maxlength="6000" rows="5" placeholder="Given …&#10;由 [引理] 可得 …&#10;&#10;也可以直接用中文记录思路">'+esc(val)+'</textarea><div class="split mt">'+btn('cite','引用节点','line','text')+'<span class="note">文字推导 · 本地保存</span></div><div id="refs"></div></div>'+
 leanEntry(k)+(friend?'<div id="friendStep" class="box"></div>':'')+humanCard(a)+related(id)+'</div>'
}
function refs(){
 const el=$('#refs'),field=$('#draft')
 if(!el||!field)return
 const found=[...new Set(Array.from(field.value.matchAll(/[【\[]([^【】\[\]\n]{1,50})[】\]]/g),m=>m[1].trim()))]
 const resolved=found.map(t=>Object.values(all).filter(a=>a.id!==focusId&&visible(a)&&a.title===t))
 const matching=resolved.filter(a=>a.length===1).map(a=>a[0].id)
 const left=found.length-matching.length
 const pending=matching.filter(id=>!edges().some(e=>e.includes(focusId)&&e.includes(id)))
 el.innerHTML=found.length?'<div class="note mt">识别到 '+matching.length+' 个节点'+(left?' · '+left+' 个引用需要确认':'')+'</div>'+(pending.length?btn('addrefs','连接引用','line','text'):''):'' 
 return pending
}
function refreshFriend(){
 let el=$('#friendStep');if(!el||!focusId)return
 const peerDraft=model.draft[(1-local)+'_'+focusId]
 let val=peerDraft||(!nowPeer&&focusId===home&&model.friend.lemma?topic.remark:'')
 el.innerHTML='<div class="split"><span class="label" style="color:var(--friend,'+playerColor[1-local]+')">'+esc(otherName())+' 的推导'+(nowPeer?'':peerDraft?' · 已保存':' · 演示')+'</span></div>'+
 (val?'<p class="copy">'+esc(val)+'</p>':'<p class="note">'+(nowPeer?'对方的推导会实时显示在这里。':'在另一个窗口打开地图，一起写下思路。')+'</p>')+
 (focusId===home&&!nowPeer&&!model.friend.lemma?btn('demo',demo?'正在添加引理…':'请'+otherName()+'补充引理','play','text mt',demo?'disabled':''):!nowPeer&&!val?btn('room','打开联机面板','group','text mt'):'')+
 (all.lemma&&focusId===home&&visible(all.lemma)?'<div class="mt">'+tag('lemma')+'</div>':'')
}
function demoLemma(){
 if(nowPeer){toast('好友已在线，可以直接一起推导');return}
 stopDemo();dialog.close();prefs.scene='shared';membership();layer=0;tab='proof';mode='map';focusId=home;human=0;showPanel();render()
 if(model.friend.lemma){reveal(home);toast('好友已经添加过引理');return}
 demo=true;refreshFriend();fit();let a=all[anchor],b=all[home]
 let spot=calculus?{x:.59,y:.294}:{x:(a.x+b.x)/2+.024,y:(a.y+b.y)/2-.118}
 demoPoint={x:a.x,y:a.y-.04}
 const run=(d,fn)=>simTimers.push(setTimeout(fn,d))
 for(let k=1;k<=30;k++)run(k*29,()=>demoPoint={x:a.x+(spot.x-a.x)*(k/30),y:a.y+(spot.y-a.y)*k/30-.045})
 run(940,()=>{
  write('added','lemma',{id:'lemma',...spot,g:3,r:6,m:1<<(1-local),type:'命题',...topic.lemma,user:true,owner:1-local})
  write('extra',anchor+'_lemma',{a:anchor,b:'lemma'});toast(otherName()+' 添加了「'+topic.lemma.title+'」')
 })
 run(1840,()=>{write('extra','lemma_'+home,{a:'lemma',b:home});write('friend','lemma',true);demo=false;refreshFriend();if($('#friendStep'))$('#friendStep').scrollIntoView({behavior:'smooth',block:'nearest'})})
 run(4200,()=>demoPoint=null)
}
function exercises(a){
 const qs=questions.map((v,i)=>i).filter(i=>a.q===i||questions[i][0]===a.id||applications.some(t=>t.includes(a.id)&&t.includes('q'+i)))
 return '<div class="label">'+(qs.length?'相关练习':'从本章开始练习')+'</div>'+listQs(qs.length?qs:[0,1,2,3])
}
function listQs(seq){return seq.map(i=>'<button class="qitem" data-act="question" data-i="'+i+'"><i class="dot" style="--c:'+palette[calculus?nodes['q'+i].g:all[questions[i][0]].g]+'"></i><span>'+nodes['q'+i].title+'</span><span class="note">'+(model.attempts[myKey(i)]?.ok?'已答对':'开始练习')+'</span></button>').join('')}
function panelHead(html,save=false){
 return '<div class="topline"><div class="meta">'+html+'</div>'+ib('expand','展开或收起',panel.classList.contains('expanded')?'down':'up','expand')+
 (save?ib('favorite','收藏节点','save',model.mark[myKey(focusId)]?'saved':''):'')+ib('close','关闭','close')+'</div>'
}
function sect(body,foot){return '<section class="scroll">'+body+'</section><div class="foot">'+foot+'</div>'}
function chip(t,c='var(--mint)'){return '<span class="chip" style="--c:'+c+'">'+t+'</span>'}
function mapPanel(a){
 const id=a.id,k=myKey(id)
 const status=hasN(a)?(model.solved[k]?'个人已认可':a.type==='命题'?'待证明':a.q!=null?(model.attempts[myKey(a.q)]?.ok?'已答对':'待作答'):'已解锁'):'好友已解锁'
 const labels=[id===home?'图解':'概览',a.type==='问题'?'解答':'推导','练习']
 const tabs='<div class="tabs">'+['about','proof','tasks'].map((v,i)=>btn(v,labels[i],'',tab===v?'on':'')).join('')+'</div>'
 const title='<h1 class="title">'+math(a.title)+'</h1>'+(a.eq?'<div class="formula">'+math(a.eq)+'</div>':'')
 let action=btn('proof',model.solved[k]?'查看我的证明':a.type==='定义'||a.type==='方法'?'写下推导':'写下证明','feather','primary')
 if(a.q!=null)action=btn('question','开始练习','pen','primary','data-i="'+a.q+'"')
 if(calculus&&id===home&&tab==='about')action=btn('question','试试这道题','pen','primary','data-i="'+curveIndex+'"')
 if(tab==='proof')action=btn('complete',model.solved[k]?'取消个人认可':'标记为个人认可','check','primary')
 if(tab==='tasks')action=btn('practice','进入练习册','pen','primary')
 if(!hasN(a)&&tab==='about'&&(a.q==null||!calculus))action=btn('unlock','加入我的地图','plusring','primary')
 return panelHead(chip(a.type,palette[a.g])+'<span>'+status+'</span>',true)+sect(title+tabs+(tab==='about'?plain(a):tab==='proof'?proof(a):exercises(a)),action)
}
function bookPanel(){
 let [id,title,para,q,ans,quiz]=book[chapter],a=all[id]
 if(showBookList)return panelHead(chip('教材') +topic.subject)+sect('<h1 class="title">'+topic.bookTitle+'</h1><div class="note">章节目录 · 共 5 节</div><div class="mt">'+book.map((b,i)=>'<button class="qitem '+(i===chapter?'on':'')+'" data-act="chapter" data-i="'+i+'">'+(i+1)+'　'+b[1]+'</button>').join('')+'</div>',btn('toc','继续阅读','book','primary'))
 return panelHead(chip('教材')+topic.bookTitle)+sect('<div class="split mt"><span class="note">第 '+(chapter+1)+' / 5 节</span>'+btn('toc','目录','layers','text')+'</div><h1 class="title">'+title+'</h1><div class="formula">'+math(a.eq)+'</div><p class="copy">'+para+'</p><div class="mt">'+tag(id)+'</div><div class="mt box"><div class="label">想一想</div><p class="copy">'+q+'</p>'+btn('bookAnswer',bookAnswer?'收起思路':'展开思路','bulb','text mt')+(bookAnswer?'<p class="copy mt">'+ans+'</p>':'')+'</div>'+btn('question','随堂练习','pen','text mt','data-i="'+quiz+'"'),
 btn('prevBook','上一节','','secondary',chapter===0?'disabled':'')+(chapter<4?btn('nextBook','下一节','','primary'):btn('practice','章节练习','pen','primary')))
}
function practicePanel(){
 if(calculus)return drillPanel()
 const [id,desc,eq,hint,,solution]=questions[qno]
 const right=questions.filter((v,i)=>model.attempts[myKey(i)]?.ok).length
 let body='<div class="split mt"><span class="note">第 '+(qno+1)+' / 8 题</span>'+btn('pickQ','选题','layers','text')+'</div><h1 class="title">'+nodes['q'+qno].title+'</h1><p class="copy">'+desc+'</p><div class="box formula mt">'+eq+'</div>'+
 '<form id="mathForm" class="row"><input class="field" id="answer" inputmode="numeric" type="number" step="any" placeholder="输入数值" aria-label="输入数值" required value="'+esc(questionResult?.val)+'"><button class="primary">提交</button></form>'+
 (questionResult?'<div class="box mt"><b class="'+(questionResult.ok?'check':'warn')+'">'+(questionResult.ok?'回答正确':'再想一想')+'</b><p class="copy">'+(questionResult.ok?solution:hint)+'</p></div>':'')+
 '<div class="split mt">'+btn('hint',hintOpen?'收起提示':'查看提示','bulb','text')+btn('solution','参考解答','book','text')+'</div>'+(hintOpen?'<p class="copy mt">'+hint+'</p>':'')+
 '<div class="sep"></div><div class="label">相关知识</div>'+tag(id)
 return panelHead(chip('练习')+'已答对 '+right+' / 8')+sect(body,btn('prevQ','上一题','','secondary',qno===0?'disabled':'')+btn('nextQ',qno===7?'回到第一题':'下一题','','primary'))
}

function showPanel(){let hidden=$('#stage').classList.contains('no-panel');$('#stage').classList.remove('no-panel');if(hidden)resize()}
function closePanel(){
 stopPlay();panel.classList.remove('expanded');$('#stage').classList.add('no-panel');focusId='';mode='map';tab='about';hover='';resize();render()
}
function render(){
 stopPlay();request()
 $('#layername').textContent=layer?'应用层':'逻辑层'
 $$('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.act===mode))
 if(!all[focusId]){panel.innerHTML='';return}
 panel.innerHTML=mode==='map'?mapPanel(all[focusId]):mode==='book'?bookPanel():practicePanel()
 if(calculus&&mode==='practice')bindDrill()
 if($('#curveC'))bindCurve()
 const slider=$('#nSlider')
 if(slider){diagram();slider.oninput=()=>{stopPlay();n=+slider.value;diagram()}}
 if($('#note'))$('#note').oninput=e=>write('note',myKey(focusId),e.target.value)
 if($('#draft')){
  $('#draft').oninput=e=>{
   write('draft',myKey(focusId),e.target.value)
   if(model.solved[myKey(focusId)]){write('solved',myKey(focusId),false);$('button[data-act=complete]').innerHTML=ico('check')+'标记为个人认可';$('.topline .meta span:last-child').textContent='已修改'}
   $('#draftState').textContent='已保存';refs()
  }
  refreshFriend();refs()
 }
 if($('#mathForm'))$('#mathForm').onsubmit=e=>{
  e.preventDefault();let val=$('#answer').value,ok=+val===questions[qno][4],k=myKey(qno),prev=model.attempts[k]||{}
  questionResult={val,ok};write('attempts',k,{ok:!!(prev.ok||ok),count:(prev.count||0)+1,last:val})
  if(ok)unlock('q'+qno);render();let a=$('.scroll');a.scrollTop=Math.max(0,a.scrollHeight-a.clientHeight-75)
 }
}
function selectNode(id){
 if(!all[id])return
 let a=all[id]
 if(prefs.scene==='personal'&&!hasN(a)){toast('切换到共享地图后可浏览');return}
 if(!visible(a))layer=a.q!=null?1:0
 tab='about';human=0;mode='map';focusId=id;hidePopups();query.value=''
 showPanel();render();reveal(id);$('#hover').textContent=''
 panel.classList.remove('enter');void panel.offsetWidth;panel.classList.add('enter')
}
function openBook(i=chapter){
 chapter=clamp(i,0,4);bookAnswer=false;showBookList=false;mode='book';layer=0;focusId=book[chapter][0]
 if(!hasN(all[focusId])&&prefs.scene==='personal')unlock(focusId)
 showPanel();render();reveal(focusId)
}
function practice(i=qno){
 resetDrill();mode='practice';qno=clamp(i,0,questions.length-1);hintOpen=false;questionResult=null;layer=1;focusId='q'+qno
 if(!hasN(all[focusId])&&prefs.scene==='personal')unlock(focusId)
 showPanel();render();reveal(focusId)
}
function popLayer(){
 let el=$('#layers'),open=el.hidden;hidePopups()
 if(!open)return
 el.innerHTML=[['逻辑层','查看定义与推导关系'],['应用层','从问题寻找方法']].map(([title,sub],i)=>btn('layerSet','<span>'+title+'<small>'+sub+'</small></span>'+(layer===i?ico('check',15):''),i?'apply':'logic',layer===i?'on':'','data-i="'+i+'"')).join('')+'<div class="sep" style="margin:6px"></div><div class="related" style="padding:6px 9px 10px;gap:9px 15px">'+topic.groups.map((t,i)=>'<span class="note"><i class="dot" style="--c:'+palette[i]+';margin-right:7px"></i>'+t+'</span>').join('')+'</div>';el.hidden=false
}
function listSearch(){
 $('#layers').hidden=true
 let v=query.value.trim().toLowerCase()
 let res=Object.values(all).filter(a=>prefs.scene==='shared'||hasN(a)).filter(a=>!savedOnly||model.mark[myKey(a.id)]).filter(a=>(a.title+' '+a.eq+' '+a.type+' '+a.desc).toLowerCase().includes(v))
 let el=$('#results');el.hidden=false
 el.innerHTML='<div class="split" style="padding:4px 8px"><small>'+res.length+' 个节点</small>'+btn('savedFilter',savedOnly?'查看全部':'仅看收藏','save','text','style="width:auto;padding:4px"')+'</div>'+res.map(a=>'<button data-act="node" data-id="'+a.id+'"><i class="dot" style="--c:'+palette[a.g]+'"></i><span>'+esc(a.title)+'</span><small>'+a.type+'</small></button>').join('')+(res.length?'':'<p class="note" style="padding:12px">没有匹配的节点</p>')
}
query.onfocus=listSearch;query.oninput=listSearch
query.onkeydown=e=>{if(e.key==='Enter')$('#results [data-act=node]')?.click()}
function savedMark(){
 const k=myKey(focusId)
 write('mark',k,!model.mark[k]);$('[data-act=favorite]').classList.toggle('saved',model.mark[k]);toast(model.mark[k]?'已收藏，可在搜索中查看':'已取消收藏')
}
function scrollKeep(fn){
 let before=$('.scroll')?.scrollTop||0;fn();if($('.scroll'))$('.scroll').scrollTop=before
}
function chooseProofTab(v){
 tab=v;human=0;render()
 if(v==='proof'){$('#draft')?.focus({preventScroll:true});if(mobile()){panel.classList.add('expanded');resize();$('#draft')?.blur()}}
}
function action(v,b){
 const i=+(b?.dataset.i||0),id=b?.dataset.id
 switch(v){
 case 'map':
  if(calculus&&mode==='practice'){selectNode(focusId);break}
  layer=0;selectNode(all[focusId]?.q==null&&focusId?focusId:home);break
 case 'book':openBook();break
 case 'practice':practice();break
 case 'question':dialog.close();practice(i);break
 case 'toc':showBookList=!showBookList;render();break
 case 'chapter':openBook(i);break
 case 'bookAnswer':scrollKeep(()=>{bookAnswer=!bookAnswer;render()});break
 case 'prevBook':openBook(chapter-1);break
 case 'nextBook':openBook(chapter+1);break
 case 'prevQ':practice(qno-1);break
 case 'nextQ':practice((qno+1)%questions.length);break
 case 'pickQ':modal('本章练习',listQs(questions.map((_,j)=>j)));break
 case 'showCurveAnswer':curveAnswer=true;scrollKeep(render);break
 case 'curve':curveIndex=i;curveAnswer=false;scrollKeep(render);break
 case 'compareSteps':advanceDrill('compare');break
 case 'pickStep':pickStep(i);break
 case 'revealRoute':routeVisible=true;scrollKeep(render);break
 case 'retry':practice(qno);break
 case 'hint':scrollKeep(()=>{hintOpen=!hintOpen;render()});break
 case 'solution':modal('参考解答','<div class="formula">'+(calculus?questions[qno][2]:questions[qno][1])+'</div><p class="copy">'+questions[qno][5]+'</p>'+btn('dismiss','返回作答','','primary mt wide'));break
 case 'pointer':case 'pan':case 'link':changeTool(v);break
 case 'layer':popLayer();break
 case 'layerSet':
  layer=i;changeTool('pointer')
  if(!visible(all[focusId])||mode!=='map')selectNode(home)
  else render()
  fit();break
 case 'ring':prefs.rings[i]=!prefs.rings[i];membership();request();break
 case 'room':room();break
 case 'window':window.open(location.pathname+location.search+(local?'#ache':'#xiaoman'),'_blank','noopener');dialog.close();break
 case 'personal':
  stopDemo();send({bye:true});prefs.scene=prefs.scene==='personal'?'shared':'personal';peerTime=0;heart();dialog.close();membership();changeTool('pointer')
  layer=0;selectNode(home);fit();send({hello:true});break
 case 'demo':demoLemma();break
 case 'favorite':savedMark();break
 case 'savedFilter':savedOnly=!savedOnly;listSearch();break
 case 'node':dialog.close();query.blur();selectNode(id);break
 case 'help':help();break
 case 'lean':openLean();break
 case 'settings':settings();break
 case 'topic':{
  const url=new URL(location.href)
  if(id==='odd')url.searchParams.set('map','odd')
  else url.searchParams.delete('map')
  if(url.href===location.href)dialog.close()
  else location.assign(url)
  break
 }
 case 'dismiss':dialog.close();break
 case 'reset':modal('重置演示','<p class="copy">这会清除本浏览器当前地图中两位演示玩家的新增节点、笔记、推导、Lean 草稿与检查结果和答题记录，恢复初始地图。</p><div class="row mt">'+btn('dismiss','取消','','secondary grow')+btn('confirm','清空并重置','','secondary danger grow')+'</div>');break
 case 'confirm':
  try{Object.keys(localStorage).filter(k=>k.startsWith(key)).forEach(k=>localStorage.removeItem(k));localStorage.setItem(key+'reset',String(Date.now()))}catch{}
  location.reload();break
 case 'minus':setZoom(scale/1.2);break
 case 'plus':setZoom(scale*1.2);break
 case 'one':setZoom(1);break
 case 'fit':fit();break
 case 'create':createDialog(null);break
 case 'play':animation();break
 case 'close':closePanel();break
 case 'expand':panel.classList.toggle('expanded');b.innerHTML=ico(panel.classList.contains('expanded')?'down':'up');resize();break
 case 'proof':case 'about':case 'tasks':chooseProofTab(v);break
 case 'unlock':unlock(focusId);render();break
 case 'complete':{
  const k=myKey(focusId)
  if(!model.draft[k]?.trim()){toast('先写下你的思路');$('#draft').focus();return}
  unlock(focusId);write('solved',k,!model.solved[k]);toast(model.solved[k]?'已记录个人认可，未做机器验证':'已取消个人认可');render();break
 }
 case 'human':case 'hidehuman':
  scrollKeep(()=>{human=v==='human'?human+1:0;render()});$('.scroll').scrollTop=$('.scroll').scrollHeight;break
 case 'addrefs':{for(let ref of refs())connect(ref,focusId);refs();break}
 case 'cite':
  modal('引用一个节点','<div class="related">'+Object.values(all).filter(a=>a.id!==focusId&&visible(a)).map(a=>btn('insert',esc(a.title),'','tag','data-id="'+a.id+'"')).join('')+'</div><p class="note mt">引用会在推导中写入节点名称，并在星图上建立连接。</p>');break
 case 'insert':{
  dialog.close()
  const field=$('#draft');field.setRangeText('['+all[id].title+']',field.selectionStart,field.selectionEnd,'end');field.dispatchEvent(new Event('input'));field.focus()
  if(!edges().some(e=>e.includes(id)&&e.includes(focusId)))connect(id,focusId);refs()
  break
 }
 }
}
document.addEventListener('click',e=>{
 let b=e.target.closest('button[data-act]')
 if(!e.target.closest('#top')||b?.dataset.act==='layerSet')hidePopups()
 if(b&&!b.disabled)action(b.dataset.act,b)
 if(e.target===dialog){let r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}
})
document.addEventListener('keydown',e=>{
 if(dialog.open||e.metaKey||e.ctrlKey||e.altKey)return
 if(e.key==='Escape'){
  hidePopups();document.activeElement.blur()
  if(tool!=='pointer')changeTool('pointer')
  else if(panel.classList.contains('expanded')){panel.classList.remove('expanded');resize();$('.expand').innerHTML=ico('up')}
  else if(e.target!==query)closePanel()
  return
 }
 if(['TEXTAREA','INPUT','SELECT'].includes(e.target.tagName))return
 const k=e.key.toLowerCase()
 if(k==='/'){e.preventDefault();query.focus()}
 if(k===' ')spaceHeld=true
 const act={v:'pointer',l:'link',h:'pan',n:'create',f:'fit','+':'plus','=':'plus','-':'minus','?':'help'}[k]
 if(act){e.preventDefault();action(act)}
})
window.addEventListener('keyup',e=>{if(e.code==='Space')spaceHeld=false})
window.addEventListener('blur',()=>{spaceHeld=false;drag=null;contacts.clear()})
window.addEventListener('resize',resize)
read();restorePacks();membership();changeTool('pointer');render();resize()
if(mobile())fit()
send({hello:true});requestAnimationFrame(draw)
