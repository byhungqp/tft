'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const root=path.resolve(__dirname,'../..')
const read=name=>fs.readFileSync(path.resolve(__dirname,name),'utf8').trim()
const put=(ext,str)=>fs.writeFileSync(path.join(root,'tft-19.2b-tree.'+ext),str+'\n')
const source=JSON.parse(read('../../tft-19.2b-rounds.json'))
const {components,items}=require('../../tft-19.2b-data.js')
const data={patch:source.patch,views:source.players.length,matches:new Set(source.players.map(u=>u.lobby)).size,rounds:[],components:components.map(c=>c.name),items}
const key={Greed:'G',title:'T',YBY1:'Y'}
for(const row of read('rounds.txt').split(/\r?\n/).slice(1)){
 const fields=row.split('|')
 assert(fields.length===7&&fields.every(x=>x.trim()),row)
 const [id,title,level,roll,item,pivot,focus]=fields
 const views=[]
 for(const u of source.players){
   const round=u.rounds.find(r=>r.id===id)
   if(!round)continue
   const points=round.points
   const max=Math.max(...points.map(p=>p.level||0))||null
   views.push({name:u.player+' G'+u.game,tag:key[u.player]+u.game,lobby:u.lobby,line:u.line,place:u.placement,max,round})
 }
 const counts={}
 for(const v of views)if(v.max)counts[v.max]=(counts[v.max]||0)+1
 const distribution=Object.entries(counts).map(([l,n])=>'Lv '+l+' × '+n).join(' · ')
 const kind=views[0].round.kind
 assert(views.every(v=>v.round.kind===kind))
 data.rounds.push({id,kind,title,level,roll,item,pivot,focus,distribution,views,matches:new Set(views.map(v=>v.lobby)).size})
}
const rows=data.rounds.flatMap(r=>r.views)
assert.deepEqual(data.rounds.map(r=>r.id),[...new Set(source.players.flatMap(u=>u.rounds.map(r=>r.id)))].sort())
assert.equal(rows.length,source.players.flatMap(u=>u.rounds).length)
data.checkpoints=rows.reduce((n,v)=>n+v.round.points.length,0)
data.playerRounds=rows.length
const encode=v=>JSON.stringify(v).replaceAll('<','\\u003c')
const html=read('page.html').replace('/*DATA*/',()=>encode(data)).replace('/*ENGINE*/',()=>require('./engine.cjs').toString()).replace('/*NEAR*/',()=>require('../nearby.cjs').toString())
put('html',html)
let md=read('guide.md')+'\n'
for(let stage=1;stage<=6;stage++){
 md+='\n## Stage '+stage+'\n\n| Round | Level | Roll | Items | Pivot | Highest level seen within round |\n|---|---|---|---|---|---|\n'
 for(const r of data.rounds.filter(x=>+x.id[0]===stage)){
   md+='| ['+r.id+'](./tft-19.2b-tree.html#'+r.id+') | '+r.level+' | '+r.roll+' | '+r.item+' | '+r.pivot+' | '+r.distribution+' |\n'
 }
}
md+='\n## Replay evidence by round\n\nG means Greed, T means title and Y means YBY1. The number is the game in that recording. Links open the first checkpoint of the round. Expand a player on the interactive page for the rest.\n'
for(const r of data.rounds){
 const focus=r.focus.replace(/\b[GTY]\d\b/g,k=>{
   const v=r.views.find(v=>v.tag===k)
   assert(v,k)
   return '['+k+']('+v.round.points[0].url+')'
 })
 md+='\n- **'+r.id+'** · '+r.views.length+(r.views.length===1?' view':' views')+' from '+r.matches+(r.matches===1?' match':' matches')+' · '+focus+'\n'
}
put('md',md.trim())
console.log('Built decision tree for '+data.rounds.length+' rounds, '+rows.length+' player-rounds and '+data.checkpoints+' checks.')
