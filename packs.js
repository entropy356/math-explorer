// Resource packs are data only. Keep the player's display separate from shared map state.
const packFormat = 'math-atlas/1'
const builtins = ['ivory','draft','indigo']
const skyColors = playerColor.slice()
const packKey = () => 'math-atlas.packs.v1.' + local
let paperPack = null
let installed = []
let paperTile = null

function luminance(hex) {
 const [r,g,b] = hex.slice(1).match(/../g).map(pair => {
  const x = parseInt(pair,16)/255
  return x <= .04045 ? x/12.92 : ((x+.055)/1.055)**2.4
 })
 return .2126*r + .7152*g + .0722*b
}

function parsePack(raw) {
 const invalid = () => {throw Error('请选用 math-atlas/1 格式的 JSON 资源包')}
 if (!raw || raw.format !== packFormat || typeof raw.name !== 'string') invalid()
 const {paper, ink, accent, path, players, center, texture, edges, type} = raw
 const name = raw.name.trim()
 if (!name || name.length > 40 || /[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/.test(name)) invalid()
 if (!Array.isArray(players) || players.length !== 2) invalid()
 for (const color of [paper,ink,accent,path,...players,center]){
  if (typeof color !== 'string' || !/^#[0-9a-f]{6}$/i.test(color)) invalid()
 }
 if (!['fiber','grid'].includes(texture) || !['curve','angled'].includes(edges)
  || !['serif','sans'].includes(type)) invalid()
 const ratio = (luminance(paper)+.05)/(luminance(ink)+.05)
 if (Math.max(ratio,1/ratio)<4.5) throw Error('纸色与正文颜色对比不足')
 const pack = {format:packFormat,name,paper,ink,accent,path,players,center,texture,edges,type}
 if (Object.keys(raw).some(k=>!Object.hasOwn(pack,k))) invalid()
 return pack
}

function applyPack(pack) {
 paperPack = pack
 paperTile = null
 const root = document.documentElement
 const vars = {paper:pack?.paper, txt:pack?.ink, mint:pack?.accent, route:pack?.path,
  'ring-a':pack?.players[0], 'ring-b':pack?.players[1]}
 for (const [name,value] of Object.entries(vars)) {
  if (pack) root.style.setProperty('--'+name,value)
  else root.style.removeProperty('--'+name)
 }
 root.classList.toggle('paper',!!pack)
 root.classList.toggle('bookface',pack?.type==='serif')
 root.classList.toggle('darkpaper',!!pack && luminance(pack.paper)<.32)
 document.querySelector('meta[name="theme-color"]').content = pack?.paper || '#080e18'
 playerColor.splice(0,2,...(pack?.players || skyColors))
 membership()
 request()
}

function restorePacks(){
 try {
  const state = JSON.parse(localStorage.getItem(packKey()))
  if (!state) return
  installed = state.packs.map(parsePack)
  if (installed[state.selected]) applyPack(installed[state.selected])
 } catch {toast('资源包记录不可读，已使用原有背景')}
}

function choosePack(pack) {
 if (pack && !installed.includes(pack)) {
  const same = installed.find(p=>JSON.stringify(p)===JSON.stringify(pack))
  if (same) pack = same
  else installed.push(pack)
 }
 applyPack(pack)
 try {
  localStorage.setItem(packKey(),JSON.stringify({packs:installed,selected:installed.indexOf(pack)}))
  return pack ? '已应用「'+pack.name+'」' : '已切回星图背景'
 } catch {return '本次切换仅在当前页面生效，浏览器无法保存设置'}
}

async function readPackFile(file){
 if (file.size > 16384) throw Error('资源包不能超过 16 KB')
 let raw
 try {raw = JSON.parse(await file.text())}
 catch {throw Error('无法读取 JSON，请下载原始文件后再试')}
 return parsePack(raw)
}

async function setupPacks(){
 const slot = $('#packSettings'), picker = $('#packFile'), list = $('#packList')
 const status = $('#packStatus'), upload = $('#addPack')
 let presets = []
 function paint(message){
  list.replaceChildren()
  $('#appearance').hidden = !!paperPack
  const available = [...presets]
  for (const pack of installed) if (!available.some(p=>JSON.stringify(p)===JSON.stringify(pack))) available.push(pack)
  for (const pack of [null,...available]) {
   const chosen = JSON.stringify(pack)===JSON.stringify(paperPack)
   const row = document.createElement('div'), button = document.createElement('button')
   button.className = 'packPick'
   button.setAttribute('aria-pressed',String(chosen))
   if (pack) {
    const sample = document.createElement('span')
    sample.className = 'packSample'
    sample.style.backgroundColor = pack.paper
    const core = document.createElement('i')
    core.style.backgroundColor = pack.center
    core.style.boxShadow = '0 0 0 3px '+pack.players[0]+',0 0 0 6px '+pack.players[1]
    sample.append(core)
    button.append(sample)
   }
   button.append(document.createTextNode(pack?.name || '原有星图与自定义背景'))
   if (chosen) button.insertAdjacentHTML('beforeend',ico('check',16))
   button.onclick = () => paint(choosePack(pack))
   row.append(button)
   if (pack) {
    const save = document.createElement('a')
    save.download = pack.name.replace(/[^a-z0-9一-龥_-]/gi,'_')+'.json'
    save.href = 'data:application/json;charset=utf-8,'+encodeURIComponent(JSON.stringify(pack,null,2))
    save.textContent = '导出'
    save.setAttribute('aria-label','导出'+pack.name)
    row.append(save)
    if (!presets.includes(pack)) {
     const remove = document.createElement('button')
     remove.textContent = '移除'
     remove.onclick = () => {
      installed = installed.filter(p=>p!==pack)
      paint(choosePack(pack===paperPack?null:paperPack))
     }
     row.append(remove)
    }
   }
   list.append(row)
  }
  if (message) status.textContent = message
 }
 upload.onclick = () => picker.click()
 picker.onchange = async () => {
  const file = picker.files[0]
  picker.value = ''
  if (!file) return
  try {
   const pack = await readPackFile(file)
   if (slot.isConnected) paint(choosePack(pack))
  } catch (e) {status.textContent=e.message}
 }
 paint()
 const results = await Promise.allSettled(builtins.map(async name=>{
  const res = await fetch('packs/'+name+'.json')
  if (!res.ok) throw Error()
  return parsePack(await res.json())
 }))
 if (!slot.isConnected) return
 presets = results.filter(r=>r.status==='fulfilled').map(r=>r.value)
 paint()
 if (presets.length!==builtins.length) status.textContent+=' 部分内置包未加载，可从 packs 文件夹导入。'
}

// A seamless sheet follows the world origin. Reuse it across frames.
function paintPaper(c,p) {
 if (!paperTile) {
  const tile = document.createElement('canvas'), random = randgen(221)
  tile.width=tile.height=480
  const t=tile.getContext('2d')
  t.fillStyle=p.paper
  t.fillRect(0,0,480,480)
  const pixels=t.getImageData(0,0,480,480)
  for(let i=0;i<pixels.data.length;i+=4){
   const grain=(random()+random()-1)*11
   for(let j=0;j<3;j++) pixels.data[i+j]+=grain
  }
  t.putImageData(pixels,0,0)
  if(p.texture==='grid'){
   for(let x=0;x<480;x+=30)for(let y=0;y<480;y+=30)dot(t,x+15,y+15,1,p.ink+'40')
  } else {
   t.strokeStyle=p.ink+'0B'
   for(let i=0;i<2600;i++){
    const x=random()*480,y=random()*480
    t.beginPath();t.moveTo(x,y);t.lineTo(x+random()*6-3,y+random()*4-2);t.stroke()
   }
  }
  paperTile=c.createPattern(tile,'repeat')
 }
 const x=mw/2+px,y=mh/2+py,s=scale/1.5
 c.save()
 c.translate(x,y);c.scale(s,s)
 c.fillStyle=paperTile;c.fillRect(-x/s,-y/s,W/s,H/s)
 c.restore()
}

function paperEdge(c,a,b,ctrl,active,p) {
 c.beginPath();c.moveTo(a.x,a.y)
 if (p.edges==='angled'){
  const dx=b.x-a.x,dy=b.y-a.y,d=Math.min(Math.abs(dx),Math.abs(dy))
  const x=(dx-Math.sign(dx)*d)/2,y=(dy-Math.sign(dy)*d)/2
  c.lineTo(a.x+x,a.y+y);c.lineTo(b.x-x,b.y-y);c.lineTo(b.x,b.y)
 } else c.quadraticCurveTo(ctrl.x,ctrl.y,b.x,b.y)
 c.strokeStyle=active?p.path:p.ink+'62'
 c.lineWidth=active?1.4:.85
 c.stroke()
}

function paperNode(c,a,selected,hot,p){
 const colors=p.players.filter((_,m)=>(a.m&(1<<m)) && prefs.rings[m] && (prefs.scene==='shared'||m===local))
 const size=clamp(scale**.36,.78,1.4)
 const core=(selected?10:clamp(a.r*.85,3.6,6))*size
 const width=(selected?9:5)*size
 const r=core+colors.length*width
 // Outside in, so antialiasing never leaves a paper-colored seam.
 for(let i=colors.length-1;i>=0;i--)dot(c,0,0,core+(i+1)*width,colors[i])
 dot(c,0,0,core,p.center)
 if(!colors.length||hot)ring(c,0,0,r+(hot?3:0),p.path,1.6)
 if(selected && calculus && a.id===home && luminance(p.paper)<.32){
  dot(c,0,0,core,p.paper)
  c.save()
  c.scale(core/10,core/10)
  c.beginPath()
  c.moveTo(-4,6)
  c.bezierCurveTo(1,10,-1,-10,4,-6)
  c.strokeStyle=p.ink;c.lineWidth=1.3;c.lineCap='round';c.stroke()
  c.restore()
 }
 return r
}
