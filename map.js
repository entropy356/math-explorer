const canvas=$('#sky'), ctx=canvas.getContext('2d'), back=document.createElement('canvas'), bg=back.getContext('2d')
const mobile=()=>matchMedia('(max-width:830px) and (orientation:portrait),(max-width:720px)').matches
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), PI=Math.PI,TAU=2*PI
const reduceMotion=matchMedia('(prefers-reduced-motion:reduce)').matches
let W=0,H=0,D=1,mw=0,mh=0,scale=1,px=0,py=0,tool='pointer',hover='',linkFrom='',mouse={},focusId=home,layer=0,mode='map'
let prefs={rings:[true,true],scene:'shared'},all={},pieces=[],model={},local=0
let mapDirty=true,skyImg,wx=0,wy=0,last=0,peerPoint=null,demoPoint=null,animStart=performance.now()
function randgen(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}}
const radial=(c,x,y,r,col,alpha=1)=>{
 let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col+'00')
 c.save();c.fillStyle=g;c.globalAlpha=alpha;c.fillRect(x-r,y-r,r*2,r*2);c.restore()
}
function dot(c,x,y,r,f){c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=f;c.fill()}
function ring(c,x,y,r,color,l=1){c.beginPath();c.arc(x,y,r,0,TAU);c.strokeStyle=color;c.lineWidth=l;c.stroke()}
function makeSky(){
 const r=randgen(339)
 const s=document.createElement('canvas');s.width=canvas.width;s.height=canvas.height;const c=s.getContext('2d')
 c.scale(D,D);c.fillStyle='#070c16';c.fillRect(0,0,W,H)
 const rawNoise=document.createElement('canvas');rawNoise.width=W|0;rawNoise.height=H|0
 const q=rawNoise.getContext('2d'), img=q.createImageData(rawNoise.width,rawNoise.height), data=img.data
 let lattice=Array.from({length:256*256},()=>r())
 function noise(a,b){let x=Math.floor(a),y=Math.floor(b),u=a-x,v=b-y
  u=u*u*(3-2*u);v=v*v*(3-2*v)
  let k=(x&255)+((y&255)<<8);return (lattice[k]*(1-u)+u*lattice[(k+1)&65535])*(1-v)+v*(lattice[(k+256)&65535]*(1-u)+u*lattice[(k+257)&65535])
 }
 for(let j=0,p=0;j<rawNoise.height;j++){
  let v=j/H
  for(let i=0;i<rawNoise.width;i++){
   let u=i/W,t=noise(i/180,j/180)*.48+noise(i/77,j/77)*.28+noise(i/27,j/27)*.15+noise(i/10,j/10)*.09
   let d=(v-.57+.28*Math.sin(u*5.8-1)+(t-.5)*.54),b=t*t*(1.4+Math.exp(-d*d*14)*2.3),a=r()*3.1
   data[p++]=5+b*(4+6*u)+a; data[p++]=10+b*11+a;data[p++]=20+b*(20+u*6)+a;data[p++]=255
  }
 }
 q.putImageData(img,0,0);c.drawImage(rawNoise,0,0)
 for(let j=0;j<W*H/370;j++){
  let x=r()*W,y=r()*H,z=r(),color=z>.95?'#dbf4ff':r()>.4?'#9ab3de':'#dddbff'
  c.globalAlpha=.11+r()*.53;dot(c,x,y,.22+Math.pow(z,6)*.85,color)
  if(z>.983)radial(c,x,y,5,'#a8d9ff',.17)
 }
 c.globalAlpha=1
 for(let x=42;x<W;x+=86)for(let y=36;y<H;y+=86){c.fillStyle='#aad0f01c';c.fillRect(x-2.5,y,6,.7);c.fillRect(x,y-2.5,.7,6)}
 // very fine celestial chart coordinates
 c.save();c.translate(W*.35,H*.49);c.rotate(-.28)
 for(let i=0;i<6;i++){
  c.beginPath();c.ellipse(0,0,H*(.52+i*.215),H*(.34+i*.13),0,0,TAU)
  c.strokeStyle=i%2?'#98cfff10':'#a8cfff0a';c.lineWidth=.7;c.stroke()
 }
 c.restore()
 skyImg=s
}
function resize(){
 let rect=$('#stage').getBoundingClientRect(),box=$('#workspace').getBoundingClientRect()
 W=Math.round(rect.width);H=Math.round(rect.height);D=Math.min(window.devicePixelRatio||1,2)
 if(!W||!H)return
 mw=box.width;mh=box.height
 if(!skyImg||canvas.width!==Math.round(W*D)||canvas.height!==Math.round(H*D)){
  canvas.width=back.width=Math.round(W*D);canvas.height=back.height=Math.round(H*D)
  canvas.style.width=W+'px';canvas.style.height=H+'px'
  ctx.setTransform(D,0,0,D,0,0);bg.setTransform(D,0,0,D,0,0);makeSky()
 }
 wx=mobile()?Math.max(mw,650):Math.max(mw,590);wy=mobile()?Math.max(mh-30,485):Math.max(mh,515)
 if(mobile()&&focusId&&all[focusId]){let a=all[focusId];px=(.5-a.x)*wx*scale;py=(.5-a.y)*wy*scale}
 request()
}
const mpos=a=>({x:mw/2+px+(a.x-.5)*wx*scale,y:mh/2+py+(a.y-.5)*wy*scale})
const localpos=(x,y)=>({x:(x-px-mw/2)/(wx*scale)+.5,y:(y-py-mh/2)/(wy*scale)+.5})
const request=()=>{mapDirty=true}
function visible(a){return a&& (a.user|| (layer===0?a.q==null:visibleApp.has(a.id))) && (prefs.scene==='shared'||(a.m&(1<<local)))}
function edges(){
 const allEdges=(layer?applications:ties).concat(Object.values(model.extra||{}).map(e=>[e.a,e.b]))
 return allEdges.filter(([a,b])=>visible(all[a])&&visible(all[b]))
}
const getRadius=(a,sel)=>sel?11:a.r*Math.pow(scale,.4)*(mw<810?.9:1.04)
const fontStack='"PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif'
let backdrop=null
function rebuild(){
 const c=bg,r=randgen(754331)
 // Leave the route for this problem unmarked until the player asks or solves it.
 const blind=calculus&&mode==='practice'&&!routeVisible
 const pts=Object.values(all).filter(visible),rels=edges(),adj=new Set(blind?[]:rels.filter(z=>z.includes(focusId)).flat()),coords={}
 if(paperPack)paintPaper(c,paperPack)
 else if(!backdrop)c.drawImage(skyImg,0,0,W,H)
 else if(backdrop.image){
  const img=backdrop.image,k=Math.max(W/img.width,H/img.height)
  c.drawImage(img,(W-img.width*k)/2,(H-img.height*k)/2,img.width*k,img.height*k)
  c.fillStyle='#040a184d';c.fillRect(0,0,W,H)
 }else{c.fillStyle=backdrop.value;c.fillRect(0,0,W,H)}
 pieces=[]
 for(let a of pts)coords[a.id]=mpos(a)
 // Clusters of faint reference stars around the large nodes
 if(!paperPack&&!backdrop)for(let a of pts){
  const {x,y}=coords[a.id],co=palette[a.g],s=clamp(scale,.55,1.8)
  if(x<-300||x>W+300||y<-300||y>H+300)continue
  radial(c,x,y,145*s,co,a.id===focusId?.095:.05)
  let small=[]
  const count=(a.r>=6?12:7)
  for(let i=0;i<count;i++){
   const angle=r()*TAU,len=(41+r()*114)*s,xx=x+Math.cos(angle)*len,yy=y+Math.sin(angle)*len*.78
   let near=[x,y],dist=len
   for(let b of small){let d=Math.hypot(b[0]-xx,b[1]-yy);if(d<dist){near=b;dist=d}}
   if(i<3||dist<84){
    c.beginPath();c.moveTo(...near);c.quadraticCurveTo((near[0]+xx)*.5+7,(near[1]+yy)*.5-7,xx,yy);c.lineWidth=.65;c.strokeStyle=co+'30';c.stroke()
   }
   small.push([xx,yy]);let sz=r()**3*1.75+.55;dot(c,xx,yy,sz,co+(sz>1.43?'bd':'7a'));if(sz>1.5)radial(c,xx,yy,8,co,.19)
  }
 }
 for(let k=0;k<rels.length;k++){
  let [ida,idb]=rels[k],a=coords[ida],b=coords[idb]
  if(!a||!b||(blind&&rels[k].includes(focusId)))continue
  const hi=focusId===ida||focusId===idb,active=hi||hover===ida||hover===idb
  const ca=palette[all[ida].g],cb=palette[all[idb].g]
  let dx=b.x-a.x,dy=b.y-a.y,dist=Math.hypot(dx,dy)
  let bend=(k%2?-1:1)*(.1+.115*(k%5)/4)
  if([ida,idb].includes('ind')&&hi)bend=.36
  if(ida==='seq'&&idb==='rec')bend=-.38
  if(ida==='power'&&idb==='log')bend=.43
  if(ida==='deriv'&&idb==='chain')bend=-.24
  if(ida==='square'&&idb==='pyth')bend=-.32
  let p={x:(a.x+b.x)/2-dy*bend,y:(a.y+b.y)/2+dx*bend}
  if(paperPack){paperEdge(c,a,b,p,active,paperPack);continue}
  let g=c.createLinearGradient(a.x,a.y,b.x,b.y)
  g.addColorStop(0,ca+(active?'fa':'8a'));g.addColorStop(1,cb+(active?'fc':'7b'))
  c.beginPath();c.moveTo(a.x,a.y);c.quadraticCurveTo(p.x,p.y,b.x,b.y);c.strokeStyle=g
  if(active){c.save();c.lineWidth=5;c.globalAlpha=.085;c.stroke();c.restore()}
  c.lineWidth=active?1.6:1;c.stroke()
  if(hi&&dist>46){
   if(ida===focusId)pieces.push([b,p,a,cb])
   else pieces.push([a,p,b,ca])
  }
 }
 const labels=[]
 pts.sort((a,b)=>(a.id===focusId?200:a.id===hover?100:a.r)-(b.id===focusId?200:b.id===hover?100:b.r))
 for(let a of pts){
  const {x,y}=coords[a.id],co=palette[a.g],sel=a.id===focusId,hot=hover===a.id||linkFrom===a.id
  if(x<-110||x>W+110||y<-80||y>H+80)continue
  const rr=getRadius(a,sel),big=adj.has(a.id)
  c.save();c.translate(x,y)
  let offset
  if(paperPack){
   offset=paperNode(c,a,sel,hot,paperPack)+7
  } else {
   if(sel||hot){
    radial(c,0,0,sel?120:60,co,sel?.14:.16)
    ring(c,0,0,sel?40:rr+15,co+'50',1)
    if(sel){
     c.setLineDash([1,5]);ring(c,0,0,49,co+'8c',1.25);c.setLineDash([])
     for(let j=0;j<4;j++){c.fillStyle=co;c.fillRect(37.5,-.8,6,1.6);c.rotate(PI/2)}
    }
   }
   radial(c,0,0,rr*(sel?5.6:4.5),co,sel?.52:.31)
   let rings=0
   for(let m of [0,1])if((a.m&(1<<m))&&prefs.rings[m]&&(prefs.scene==='shared'||m===local)){
    let col=playerColor[m],r=sel?23+rings*7:rr+5.1+rings*4.6
    ring(c,0,0,r,'#0911206e',sel?4:3);ring(c,0,0,r,col+(sel?'ff':'ef'),sel?2.1:1.5)
    rings++
   }
   if(!rings)ring(c,0,0,rr+5,co+'40',1)
   const body=c.createRadialGradient(-rr*.13,-rr*.17,.1,0,0,rr)
   body.addColorStop(0,sel?'#fffff2':'#f3faff');body.addColorStop(.43,sel?'#fff4cb':co);body.addColorStop(1,co)
   c.shadowColor=co;c.shadowBlur=sel?15:7;dot(c,0,0,rr,body);c.shadowBlur=0
   offset=sel?55:rr+(rings===2?17:14)
  }
  c.restore()
  if((scale<.68||mw<570&&scale<.87)&&!sel&&!hot&&!big&&a.r<6)continue
  let label=a.id==='sum'?'奇数求和':calculus&&a.q!=null?'例 '+(a.q+1):a.title
  if([...label].length>10)label=[...label].slice(0,9).join('')+'…'
  const size=sel?18:hot?16:clamp((mw<820?13:14)+(a.r>=6?1:0)+(scale-1)*2,12,18)
  let font=(sel||hot?'700 ':big?'500 ':'400 ')+size+'px '+(paperPack?.type==='serif'?'"Songti SC",SimSun,"Noto Serif CJK SC",serif':fontStack)
  c.font=font;let width=c.measureText(label).width
  labels.push({x,y:y+offset,font,label,size,width,sel,hot,co:paperPack?(sel?paperPack.path:paperPack.ink):sel?co:big||a.r>5||hot?'#edf3ff':'#c2cde0'})
 }
 const occupied=[]
 for(let l of labels.reverse()){
  let x=l.x,y=l.y+l.size*.48,w=l.width*.5+4
  if(!l.sel&&!l.hot&&occupied.some(o=>Math.abs(o.x-x)<o.w+w&&Math.abs(o.y-y)<l.size+5))continue
  occupied.push({x,y,w});c.textAlign='center';c.textBaseline='middle';c.font=l.font;c.lineJoin='round'
  c.lineWidth=4;c.strokeStyle=paperPack?.paper||'#09101de0';c.strokeText(l.label,x,y);c.fillStyle=l.co;c.fillText(l.label,x,y)
 }
 mapDirty=false
}
function draw(time){
 requestAnimationFrame(draw)
 if(!skyImg||time-last<(reduceMotion?75:32)&&!mapDirty)return
 last=time
 if(mapDirty)rebuild()
 ctx.drawImage(back,0,0,W,H)
 const t=reduceMotion?0:time*.0002
 for(let k=0;k<pieces.length;k++){
  const [a,p,b,col]=pieces[k],u=(t*(.72+.09*(k%4))+k*.323)%1
  let x=a.x*(1-u)**2+2*p.x*u*(1-u)+b.x*u*u,y=a.y*(1-u)**2+2*p.y*u*(1-u)+b.y*u*u
  radial(ctx,x,y,7,col,.66);dot(ctx,x,y,1.6,'#efffff')
 }
 if(linkFrom&&all[linkFrom]&&mouse.x){
  let p=mpos(all[linkFrom]);ctx.save();ctx.setLineDash([5,5]);ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(mouse.x,mouse.y);ctx.strokeStyle=playerColor[local];ctx.lineWidth=1.8;ctx.stroke();ctx.restore()
 }
 moveFriend(time)
}
function hit(x,y){
 let min=Infinity,key=''
 for(let a of Object.values(all)){
  if(!visible(a))continue
  let p=mpos(a),d=Math.hypot(x-p.x,y-p.y)
  if(d<(mobile()?23:17)&&d<min){key=a.id;min=d}
  else if(!key&&Math.abs(x-p.x)<Math.min(72,a.title.length*7+4)&&Math.abs(y-p.y-(a.id===focusId?(paperPack?44:64):31))<10)key=a.id
 }
 return key
}
function setZoom(f,x=mw*.5,y=mh*.5){
 let val=clamp(f,.43,2.7),factor=val/scale
 px=(px+mw*.5-x)*factor+x-mw*.5
 py=(py+mh*.5-y)*factor+y-mh*.5
 scale=val;$('#scale').textContent=Math.round(val*100)+'%';request()
}
function fit(){px=py=0;setZoom(1);if(mobile()){scale=.72;setZoom(.72);center(focusId||home)}}
function center(id){
 let a=all[id];if(!a)return
 px=(.5-a.x)*wx*scale;py=(.5-a.y)*wy*scale;request()
}
function reveal(id,force=false){
 const {x,y}=mpos(all[id])
 if(mobile()||force||x<45||x>mw-50||y<92||y>mh-115)center(id)
}
function changeTool(v){
 tool=v;linkFrom='';$('#tip').hidden=v!=='link'
 $('#tip').textContent='先选择依据，再选择结论'
 $$('#tools button').forEach(b=>b.classList.toggle('on',b.dataset.act===v))
 canvas.style.cursor=v==='link'?'crosshair':'grab';request()
}
let drag=null,contacts=new Map(),pinch=0,spaceHeld=false
function pos(e){return {x:e.clientX,y:e.clientY-canvas.getBoundingClientRect().top}}
canvas.onwheel=e=>{e.preventDefault();let p=pos(e);setZoom(scale*Math.exp(-e.deltaY*.0013),p.x,p.y)}
canvas.onpointerdown=e=>{
 if(e.button!==0&&e.button!==1)return
 hidePopups();$('#query').blur();canvas.setPointerCapture(e.pointerId)
 let p=pos(e);contacts.set(e.pointerId,p)
 if(contacts.size===2){let [a,b]=contacts.values();pinch=Math.hypot(a.x-b.x,a.y-b.y);drag=null;return}
 let id=tool==='pan'||spaceHeld||e.button===1?'':hit(p.x,p.y)
 drag={...p,px,py,id,orig:id?mpos(all[id]):null,moved:false}
 canvas.style.cursor='grabbing';$('#hover').textContent=''
}
canvas.onpointermove=e=>{
 let p=mouse=pos(e)
 if(contacts.has(e.pointerId))contacts.set(e.pointerId,p)
 sendCursor(localpos(p.x,p.y))
 if(contacts.size>1){let [a,b]=contacts.values(),d=Math.hypot(a.x-b.x,a.y-b.y)
  if(pinch>1)setZoom(scale*d/pinch,(a.x+b.x)/2,(a.y+b.y)/2);pinch=d;return}
 if(drag){
  let dx=p.x-drag.x,dy=p.y-drag.y
  if(Math.hypot(dx,dy)>5)drag.moved=true
  if(!drag.moved)return
  if(drag.id&&tool==='pointer'){
   let a=localpos(drag.orig.x+dx,drag.orig.y+dy);Object.assign(all[drag.id],a);sendMove(drag.id,a)
  }else if(tool!=='link'){px=drag.px+dx;py=drag.py+dy}
  request();return
 }
 let n=hit(p.x,p.y);if(n!==hover){hover=n;request()}
 canvas.style.cursor=tool==='link'?'crosshair':n&&tool==='pointer'?'pointer':'grab'
 const bubble=$('#hover')
 if(n&&tool==='pointer'&&e.pointerType==='mouse'){
  const a=all[n],other=1-local
  bubble.textContent=a.type+' · '+a.title+'  '+(a.m===3?'两人已解锁':a.m&(1<<local)?'我已解锁':names[other]+'已解锁')
  bubble.style.left=clamp(p.x-bubble.offsetWidth/2,4,W-bubble.offsetWidth-4)+'px'
  bubble.style.top=Math.max(2,p.y-73)+'px'
 }else bubble.textContent=''
}
canvas.onpointerleave=()=>{hover='';$('#hover').textContent='';request()}
canvas.onpointercancel=e=>{contacts.delete(e.pointerId);drag=null}
canvas.onpointerup=e=>{
 contacts.delete(e.pointerId);if(!drag)return
 let d=drag;drag=null;canvas.style.cursor='grab';hover='';request()
 if(d.moved){
  if(d.id&&tool==='pointer')write('pos',d.id,{x:all[d.id].x,y:all[d.id].y})
  else if(d.id&&tool==='link'){const p=pos(e),to=hit(p.x,p.y);if(to&&to!==d.id)connect(d.id,to)}
  return
 }
 if(tool==='link'){
  if(!d.id){changeTool('pointer');return}
  if(!linkFrom){linkFrom=d.id;$('#tip').textContent='已选「'+all[d.id].title+'」，请选择结论'}
  else if(d.id!==linkFrom)connect(linkFrom,d.id)
  else changeTool('pointer')
 }else if(d.id)selectNode(d.id)
 else if(tool==='pointer'&&!mobile()&&mode==='map')closePanel()
}
canvas.ondblclick=e=>{let p=pos(e);if(!hit(p.x,p.y)&&tool==='pointer')createDialog(localpos(p.x,p.y))}
