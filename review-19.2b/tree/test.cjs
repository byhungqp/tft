'use strict'
const assert=require('node:assert/strict'),vm=require('node:vm'),path=require('node:path'),fs=require('node:fs')
const html=fs.readFileSync(path.join(__dirname,'../../tft-19.2b-tree.html'),'utf8')
const script=html.match(/<script>([\s\S]*)<\/script>/)[1]
const el={},handlers={}
const document={
 getElementById(id){return el[id]??=( {value:'',textContent:'',hidden:false,innerHTML:''} )},
 addEventListener(key,fn){handlers[key]=fn}
}
const state={document,location:{hash:'#4-2'}}
vm.runInNewContext(script+'\nthis.api={tree,data,change,render,read,demos,recipe}',state,{timeout:5000})
const {tree,data,change,read,demos,recipe}=state.api
const card=fs.readFileSync(path.join(__dirname,'../../tft-19.2b-round-card.html'),'utf8')
const entries=[...card.matchAll(/<tr><th>(\d-\d)<\/th><td>(.+?)<\/td><td>(.+?)<\/td><\/tr>/g)]
assert.deepEqual(entries.map(m=>m[1]),Array.from(data.rounds,r=>r.id))
assert(!/<script\b|<input\b|<iframe\b|<form\b/i.test(card))
assert(html.includes('href="tft-19.2b-round-card.html"'))
const click=dataset=>handlers.click({target:{closest:()=>({dataset})}})
assert.equal(read().round,'4-2')
assert.equal(data.rounds.length,38)
assert.equal(data.views,13)
assert.equal(data.matches,12)
assert.equal(data.playerRounds,428)
assert.equal(data.checkpoints,880)
let examined=0
for(const r of data.rounds){
 change(r.id)
 assert(el.result.innerHTML.includes(r.id))
 assert.equal((el.actions.innerHTML.match(/<article/g)||[]).length,4)
 assert.equal((el.evidence.innerHTML.match(/<details>/g)||[]).length,r.views.length)
 assert(!el.actions.innerHTML.includes('undefined'))
 assert(el.focus.innerHTML.includes('href='))
 for(const v of r.views){
  const q=v.round
  assert(el.evidence.innerHTML.includes(v.name))
  for(const p of q.points){
    assert(el.evidence.innerHTML.includes(p.url.replaceAll('&','&amp;')))
    const d=tree.decide({round:r.id,hp:q.hp,level:p.level,xp:p.xp?.split('/')[0],cap:p.xp?.split('/')[1],gold:p.gold,free:p.free})
    assert(!d.spend&&!d.rollNow)
    examined++
  }
 }
}
assert.equal(examined,880)
for(const demo of Object.keys(demos)){
 click({demo})
 assert(!el.result.innerHTML.includes('Check inputs'),demo)
 assert(!el.branches.hidden)
 assert(!/undefined|NaN|null/.test(el.actions.innerHTML+el.result.innerHTML+el.branches.innerHTML))
}
click({round:'3-2'})
assert.equal(read().hp,'')
el.a.value='Gloves';el.b.value='Rod';recipe()
assert.match(el.recipe.textContent,/Jeweled Gauntlet/)
for(const item of data.items){
 el.a.value=item.recipe[1];el.b.value=item.recipe[0];recipe()
 assert(el.recipe.textContent.startsWith(item.name))
}
const base={...demos.race[1]}
const call=over=>tree.decide({...base,...over})
const race=call({})
assert.deepEqual([race.cost,race.after,race.paid,race.floor],[32,40,6,20])
assert(race.rollNow&&race.spend)
assert.equal(call({cap:57}).cost,28)
assert(!call({gold:39}).spend)
assert(!call({gold:41,slot:'none'}).spend)
assert(!call({contest:'thin'}).spend)
assert(!call({slot:'open'}).spend)
assert(!call({target:'buy'}).rollNow)
assert(!call({swap:'yes'}).rollNow)
assert(!call({round:'4-4'}).spend)
assert.equal(call({round:'3-3',phase:'fight'}).reason,'Next pickup')
assert.equal(call({round:'3-7'}).reason,'PvE')
assert.equal(call({round:'1-4'}).reason,'Opening')
assert(!call({round:'2-1',level:3,xp:2,cap:6,route:'one'}).spend)
const slow=call({round:'3-5',level:6,route:'two',target:'pair',contest:'open',xp:2,cap:36,gold:60,reserve:4})
assert.equal(slow.floor,50)
assert.equal(slow.paid,3)
assert(!slow.spend)
const contest=call({round:'3-6',level:6,route:'two',target:'pair',xp:2,cap:36,gold:39,reserve:4})
assert.equal(contest.floor,30)
assert.equal(contest.paid,2)
assert.equal(call({hp:13,hit:13,slot:'none',level:8,board:'weak'}).lives,0)
assert.equal(call({hp:14,hit:13,slot:'none',level:8,board:'weak'}).floor,10)
const last=call({hp:5,hit:13,level:8,board:'weak',gold:18,slot:'none',reserve:4})
assert.equal(last.floor,0);assert.equal(last.paid,7)
assert(!last.spend)
assert(call({round:'5-2',level:8,xp:20,cap:68,gold:63,target:'done'}).spend)
assert(!call({round:'5-2',level:8,xp:20,cap:68,gold:63,target:'done',board:'weak'}).spend)
assert(!call({round:'5-2',level:8,xp:20,cap:68,gold:63,target:'done',slot:'none'}).spend)
assert.equal(call({contest:'open',streak:-2,reward:'yes',slot:'none',board:'close'}).reason,'Reachable reward')
assert.equal(call({item:'fix',board:'weak'}).reason,'Immediate improvement')
assert.equal(call({item:'blocked',board:'weak'}).item.startsWith('Do not'),true)
assert.equal(call({contest:'thin'}).rollNow,false)
assert.equal(call({level:8,gold:8,reserve:8,free:4,slot:'none'}).paid,0)
assert.throws(()=>call({xp:61,cap:60}))
assert.throws(()=>call({gold:3,reserve:4}))
assert.throws(()=>call({round:'6-7'}))
for(const r of data.rounds)for(const gold of [0,8,21,35,49,75,100])for(const hp of [8,20,39,79])for(const route of Object.keys(tree.options.route)){
 const d=call({round:r.id,gold,hp,route,reserve:Math.min(gold,8)})
 assert(!d.spend||d.after>=Math.min(gold,8))
 assert(!d.rollNow||d.paid>0||d.free>0)
 if(d.paid>0)assert(d.usable-2*d.paid>=d.floor)
 if(r.kind!=='PvP')assert(!d.spend&&!d.rollNow)
}
console.log('Verified all 38 rounds, 880 evidence checks, 55 recipes, five examples and 6,384 spending scenarios.')
