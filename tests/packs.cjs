// Run with node --test tests/packs.cjs. No browser or npm packages required.
const {test} = require('node:test')
const assert = require('node:assert/strict')
const {readFileSync} = require('node:fs')
const {join} = require('node:path')
const {runInNewContext} = require('node:vm')
const read = name => readFileSync(join(__dirname,'..',name),'utf8')
const api = runInNewContext(read('packs.js')+'\n;({builtins,readPackFile})',{playerColor:[]})
const file = str => ({size:Buffer.byteLength(str),text:async()=>str})

test('all three built-ins round-trip as player files',async()=>{
 assert.equal(api.builtins.length,3)
 for(const name of api.builtins){
  const raw=read('packs/'+name+'.json')
  const pack=await api.readPackFile(file(raw))
  assert.deepEqual(JSON.parse(JSON.stringify(pack)),JSON.parse(raw))
  assert.deepEqual(await api.readPackFile(file(JSON.stringify(pack))),pack)
 }
})

test('reject malformed, unsafe, unsupported or oversized files',async()=>{
 const preset=JSON.parse(read('packs/draft.json'))
 for(const change of [{format:'unknown'},{name:''},{players:[]},{type:'url(test)'},{ink:preset.paper},
  {css:'*{}'},{center:'url(test)'},{edges:'other'},{texture:'other'}]){
  await assert.rejects(api.readPackFile(file(JSON.stringify({...preset,...change}))))
 }
 await assert.rejects(api.readPackFile(file('{')))
 await assert.rejects(api.readPackFile(file(' '.repeat(16385))))
})
