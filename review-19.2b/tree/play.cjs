'use strict'
const fs=require('node:fs'),path=require('node:path')
const source=require('../../tft-19.2b-rounds.json')
const make=require('./engine.cjs')
const nearest=require('../nearby.cjs')
const rounds=fs.readFileSync(path.join(__dirname,'rounds.txt'),'utf8').trim().split(/\r?\n/).slice(1).map(row=>{
 const [id,title,level,roll,item,pivot,focus]=row.split('|')
 const kind=source.players.flatMap(u=>u.rounds).find(x=>x.id===id).kind
 return {id,title,level,roll,item,pivot,focus,kind}
})
const tree=make({rounds})
const [round,...args]=process.argv.slice(2)
if(!round||round==='--help'){
 console.log('node review-19.2b/tree/play.cjs 4-1 hp=100 hit=13 level=7 xp=29 cap=60 gold=72 reserve=8 free=0 streak=10 board=strong slot=add route=four target=core contest=race')
 console.log('Use positive streaks for wins and negative streaks for losses. Omit unknown values. Set cap to the displayed XP target for nonstandard games.')
 for(const [k,v] of Object.entries(tree.options))console.log(k+' = '+Object.entries(v).map(([id,label])=>id+' ('+label+')').join(' / '))
 process.exit(0)
}
const input={round}
for(const a of args){
 const [k,v]=a.split('=')
 if(!Object.hasOwn(tree.options,k)&&!Object.hasOwn(tree.bounds,k)||!v){console.error('Invalid field '+a+' · use --help');process.exit(1)}
 input[k]=v
}
try{
 const d=tree.decide(input)
 console.log(d.call)
 console.log(round+' · '+d.reason+' · Similar losses survived '+(d.lives??'unknown')+' · XP cost '+(d.cost??'unknown')+' · Roll floor '+(d.floor??'unset'))
 for(const [k,label] of Object.entries({level:'Level',roll:'Roll',item:'Item',pivot:'Pivot'}))console.log(label+' · '+d[k])
 const keys=Object.fromEntries(['hp','level','gold'].filter(k=>input[k]!=null).map(k=>[k,+input[k]]))
 const matches=source.players.map(u=>{const r=u.rounds.find(r=>r.id===round);return {u,r,m:r&&nearest(r,keys)}}).filter(x=>x.m).sort((a,b)=>a.m.distance-b.m.distance)
 for(const {u,m,r} of matches.slice(0,3)){
  const p=m.p
  console.log(u.player+' G'+u.game+' · '+p.time+' · '+p.hp+' HP · Lv '+p.level+' · '+(p.gold??'?')+'g · '+r.title+' · '+p.url)
 }
}catch(e){console.error(e.message);process.exit(1)}
