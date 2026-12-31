'use strict'
const nearby=require('./nearby.cjs')
const data=require('../tft-19.2b-rounds.json')
const [id,hp,level,gold,streak,...other]=process.argv.slice(2)
const args={}
const skip=x=>x===undefined||x==='-'
if(!data.players.some(u=>u.rounds.some(r=>r.id===id))||other.length||
  !skip(streak)&&!/^([WL][1-9]\d*)$/i.test(streak)){
  console.error('Use node review-19.2b/find.cjs ROUND [HP] [LEVEL] [GOLD] [STREAK]. Use - to omit a value. Example: 4-2 39 8 26 L3')
  process.exit(1)
}
for(const [key,v,min,max] of [['hp',hp,1,100],['level',level,1,10],['gold',gold,0,999]]){
  if(skip(v))continue
  if(!/^\d+$/.test(v)||+v<min||+v>max)throw Error('Invalid '+key)
  args[key]=+v
}
if(!skip(streak))args.streak=streak.toUpperCase()
const matches=[]
for(const u of data.players){
  const r=u.rounds.find(r=>r.id===id)
  if(!r)continue
  const best=Object.keys(args).length?nearby(r,args):{p:r.points[0],distance:0}
  if(best)matches.push({u,r,...best})
}
matches.sort((a,b)=>a.distance-b.distance)
console.log('Round '+id+' · '+matches.length+' comparable player views · '+new Set(matches.map(m=>m.u.lobby)).size+' matches')
if(!matches.length)console.log('No single checkpoint contains these fields. Try omitting streak or gold.')
for(const {u,r,p} of matches){
  console.log('\n'+u.player+' G'+u.game+' · '+u.placement+' overall · '+u.lobby+' · '+u.line)
  console.log([p.time,p.hp+' HP','Lv '+p.level,p.xp&&p.xp+' XP',p.gold===null?'':p.gold+'g',p.streak,p.free==null?'':p.free+' free rolls',p.fielded==null?'':p.fielded+'/'+p.capacity+' fielded'].filter(Boolean).join(' · '))
  console.log(p.evidence)
  if(p.shop)console.log(p.shop.join(' | '))
  console.log('Review · '+r.title+' — '+r.copy+' '+r.change)
  console.log('Round · '+r.outcome+(r.hpDelta<0?' ('+r.hpDelta+' HP)':'')+' · '+p.url)
}
