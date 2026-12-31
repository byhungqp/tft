'use strict'
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const root = path.resolve(__dirname, '..')
const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8').trim().replaceAll('\r','')
const save = (extension,content) => fs.writeFileSync(path.join(root,'tft-19.2b-'+extension),content)
const sources=JSON.parse(read('../tft-19.2b-vods.json')).samples
const guide=require('./calls.cjs')
const players=[
  ['Greed',1,66,'KR alternate account','Labeled 19.2b','Gnar → Vayne · Zac and Yorick','Saved refreshes • 85 gold at 4-1 • Yorick 3★'],
  ['title',2,62,'APAC K/DA Cup · Day 2','Event patch','Jax → Ahri and Yuumi','Five losses • 39 HP pivot • seven wins'],
  ['YBY1',2,63,'APAC K/DA Cup · Day 2','Event patch','Juggernaut + Trickshot · Vayne','Missing-HP augment • delayed eight • nine at 5 HP'],
  ...[
    ['Greed',2,4,61,'Bodyguard → Ahri and Yuumi','XP augment • level eight at 39 HP • nine at 18'],
    ['Greed',3,5,55,'Hyperpop → Beach Pop → Heartsteel','Full HP at 3-4 • early nine • late pivot'],
    ['Greed',4,1,61,'Ionic Spark · Prism Tour','Nine opening wins • ten Ionic Spark at 10 HP'],
    ['Greed',5,2,62,'Alistar and Aurora · Mel','Eight losses • 93 gold at 4-1 • nine slots at eight'],
    ['title',2,3,63,'K/DA emblem · Qiyana → Yuumi','33 HP at eight • six wins • four more at 6 HP'],
    ['title',3,6,56,'Jazz and Rock · Galio and Bard','Shared with YBY1 G3 • level eight at 4-2'],
    ['title',4,4,61,'Beach Pop and Bodyguard','Investment Strategy+ • five losses • nine at 17 HP'],
    ['title',5,3,61,'Heartsteel → K/DA · Ahri','Five at 2-1 • eight opening wins • stays at eight'],
    ['YBY1',2,8,53,'Amumu → Ionic Spark and Jazz','Janna XP discount • four wins from 40 HP'],
    ['YBY1',3,5,56,'True Damage → Rock and Jazz · Pyke','Shared with title G3 • ten losses • eight wins']
  ].map(([p,g,place,end,line,summary])=>[p,place,end,...(p==='Greed'?['KR alternate account','Labeled 19.2b']:['APAC K/DA Cup · Day 2','Event patch']),line,summary,g])
]
const ordinal=n=>n+(['','st','nd','rd'][n]||'th')
const p2=x=>String(x).padStart(2,'0')
const time=s=>[...(s>=3600?[Math.floor(s/3600)]:[]),Math.floor(s/60)%60,s%60].map(p2).join(':')
const label=r=>String(r)[0]+'-'+String(r)[1]
const val=x=>!x||x==='-'?null:x
const num=x=>val(x)===null?null:Number(x)
const stamp=(s,n)=>s.source==='Twitch'?'https://www.twitch.tv/videos/'+s.id+'?t='+Math.floor(n/3600)+'h'+Math.floor(n/60)%60+'m'+n%60+'s':'https://www.youtube.com/watch?v='+s.id+'&t='+n+'s'
const data={patch:'19.2b',scope:'All completed games shown from these three perspectives. Game numbers are local to each recording. Both G3 tournament entries show the same match. Selected, approximate checkpoints per round through the player’s final fight, with later results attached there. Missing fields were not established. Round outcomes are reconstructed from HP, streak and result screens. Coaching is interpretation.',players:[]}
for(const [player,place,finalRound,mode,patchEvidence,line,summary,game=1] of players){
  const src=sources.find(s=>s.player===player)
  assert(src)
  const duration=src.duration.split(':').reduce((n,x)=>60*n+Number(x),0)
  const name=player.toLowerCase()+(game===1?'':game)
  const lobby=game===3&&player!=='Greed'?'apac-shared-3':player+'-G'+game
  const rounds=[]
  const choices=game>1?guide(name):read(name+'-decisions.txt').split('\n').map(str=>str.split('|'))
  const keys=Array.from({length:60},(_,i)=>i+11).filter(r=>r<=finalRound&&r%10>=1&&r%10<=(r<20?4:7))
  assert.deepEqual(choices.map(x=>Number(x[0])),keys)
  let lastSec=-1, lastHP=100, streakCount=0
  const points=read(name+'.txt').split('\n').slice(1).map(row=>{
    const parts=row.split('|')
    assert.equal(parts.length,3,row)
    const [state,slots,note]=parts.map(x=>x.trim())
    const a=state.split(/\s+/)
    assert(a.length<=9&&a.length>=3,row)
    const [sec,code,hp,level,xp,gold,fielded,streak,free]=a
    const t=Number(sec)
    assert(t>lastSec && t<duration && keys.includes(+code),row)
    lastSec=t
    if(num(hp)!==null) {assert(+hp<=lastHP&&(+hp>0||(+code===finalRound&&place!==1&&+hp===0)),row);lastHP=+hp}
    if(val(streak))assert(/^[WL][1-9]\d*$/.test(streak),row)
    if(val(xp))assert(/^\d+\/\d+$/.test(xp),row)
    for(const x of [level,gold,fielded,free]) if(val(x))assert(Number.isInteger(+x)&& +x>=0,row)
    const capacity=name==='greed5'&&+code>=55?9:num(level)
    if(val(fielded))assert(capacity!==null&&+fielded<=capacity,row)
    const shop=slots?slots.split(/\s+/).map(x=>x==='_'?'Empty':x==='?'||x==='Unclear'?'Unreadable':x.replaceAll('_',' ')):null
    if(shop)assert.equal(shop.length,5,row)
    const evidence=note.replace('Same pair in reserve.','Reserves remain.').replace('The final chase did not win.','The final fight was a loss.')
    return {t,time:time(t),url:stamp(src,t),round:label(code),hp:num(hp),level:num(level),xp:val(xp),gold:num(gold),fielded:num(fielded),capacity,streak:val(streak),free:num(free),shop,evidence}
  })
  assert.deepEqual([...new Set(points.map(p=>p.round))],keys.map(label))
  for(const choice of choices){
    assert(choice.length===4&&choice.every(x=>x.trim()),String(choice))
    const [r,title,copy,change]=choice
    const id=label(r), step=+r%10,stage=Math.floor(+r/10)
    const list=points.filter(x=>x.round===id)
    const next=points[points.indexOf(list.at(-1))+1]
    const hp=list[0].hp,after=next?.hp??null
    assert(hp>0&&(!next||after>0),name+' '+id)
    assert(!next||+r<Number(next.round.replace('-','')),name+' '+id)
    const kind=stage===1?(step===1?'Opening':'PvE'):step===4?'Carousel':step===7?'PvE':'PvP'
    const outcome=!next?(place===1?'Win · 1st':'Loss · '+ordinal(place)):kind==='PvP'?(after===hp?'Win':'Loss'):kind
    const closing=kind!=='PvP'?streakCount:outcome.startsWith('Win')?Math.max(streakCount,0)+1:Math.min(streakCount,0)-1
    const formatStreak=s=>s?(s>0?'W':'L')+Math.abs(s):null
    const entryStreak=formatStreak(streakCount),exitStreak=formatStreak(closing)
    streakCount=closing
    let prior,previous,priorShop,finished=false
    for(const p of list){
      if(p.streak)assert([entryStreak,exitStreak].includes(p.streak),name+' '+id+' '+p.time)
      if(kind==='PvP'&&((p.hp!==null&&p.hp<hp)||(p.streak&&p.streak===exitStreak)))finished=true
      p.resultKnown=finished||p.hp===null&&kind==='PvP'&&p.level===null
      const changes=[]
      for(const [key,field] of [['level','Level'],['xp','XP'],['fielded','Fielded'],['free','Free rolls']]){
        if(previous?.[key]!=null&&p[key]!=null&&p[key]!==previous[key])
          changes.push(field+' '+previous[key]+' → '+p[key])
      }
      if(priorShop&&p.shop){
        const old=priorShop.shop
        const cleared=old.flatMap((x,i)=>x!=='Empty'&&x!=='Unreadable'&&p.shop[i]==='Empty'?[x+' ('+(i+1)+')']:[])
        const replaced=old.some((x,i)=>p.shop[i]!=='Empty'&&p.shop[i]!=='Unreadable'&&x!=='Unreadable'&&p.shop[i]!==x)
        if(replaced)changes.push('Different shop from '+priorShop.time)
        else if(cleared.length)changes.push('Now empty since '+priorShop.time+' · '+cleared.join(', '))
      }
      if(p.shop)priorShop=p
      previous=p
      p.changes=changes
      p.goldChange=(p.gold!==null&&prior)?p.gold-prior.gold:null
      p.goldReference=p.goldChange!==null?prior.time:null
      if(p.gold!==null)prior=p
    }
    rounds.push({id,kind,stage,entryStreak,exitStreak,hp,after,hpDelta:after===null?null:after-hp,outcome,title,copy,change,points:list})
  }
  data.players.push({player,game,lobby,place,placement:ordinal(place),topThree:place<=3,mode,patchEvidence,line,summary,platform:src.source,vod:stamp(src,points[0].t),last:points.at(-1).time,duration:src.duration,rounds})
}
data.players.sort((a,b)=>['Greed','title','YBY1'].indexOf(a.player)-['Greed','title','YBY1'].indexOf(b.player)||a.game-b.game)
const cols=['Patch','Player','Context','Game in VOD','Placement','Round','Round type','Observed time','Seconds','Video link','HP','Level','XP held','XP target','Gold','Fielded','Streak','Free refreshes','Previous gold time this round','Net gold change','Shop 1','Shop 2','Shop 3','Shop 4','Shop 5','Replay notes','First HP this round','First HP next round','HP change to next round','Round outcome (reconstructed)','Decision (interpretation)','Consider this when','Alternative or warning','Lobby','Deployment cap','Changes between checks within round','Result already indicated by HP or streak, or postgame']
const rows=[cols]
const rollup=[['Patch','Player','Game in VOD','Placement','Lobby','Round','First timestamp','Last timestamp','Open VOD','Checkpoints','First HP','Next round HP','HP change to next round','Round outcome','Observed levels in order','Observed gold in order','Decision (interpretation)','Consider this when','Alternative or warning','Entering streak (reconstructed)','Leaving streak (reconstructed)']]
for(const u of data.players)for(const r of u.rounds){
  const arr=r.points
  const span=k=>arr.map(p=>p[k]).filter(x=>x!==null).filter((x,i,a)=>i===0||a[i-1]!==x).join(' → ')
  rollup.push([data.patch,u.player,u.game,u.place,u.lobby,r.id,arr[0].time,arr.at(-1).time,arr[0].url,arr.length,r.hp,r.after,r.hpDelta,r.outcome,span('level'),span('gold'),r.title,r.copy,r.change,r.entryStreak,r.exitStreak])
  for (const p of arr)rows.push([data.patch,u.player,u.mode,u.game,u.place,r.id,r.kind,p.time,p.t,p.url,p.hp,p.level,...(p.xp?p.xp.split('/'):[null,null]),p.gold,p.fielded,p.streak,p.free,p.goldReference,p.goldChange,...(p.shop||Array(5).fill(null)),p.evidence,r.hp,r.after,r.hpDelta,r.outcome,r.title,r.copy,r.change,u.lobby,p.capacity,p.changes.join(' · '),p.resultKnown?'Yes':''])
}
const csv=rows=>'\ufeff'+rows.map(row=>{
  assert.equal(row.length,rows[0].length)
  return row.map(x=>'"'+String(x??'').replaceAll('"','""')+'"').join(',')
}).join('\r\n')+'\r\n'
const html=read('layout.html').replace('/*MATCH*/',()=>require('./nearby.cjs').toString()).replace('/*DATA*/',()=>JSON.stringify(data).replaceAll('<','\\u003c'))
assert(!html.includes('/*MATCH*/')&&!html.includes('/*DATA*/')&&html.includes('"players":['))
save('rounds.json',JSON.stringify(data,null,2)+'\n')
save('rounds.csv',csv(rows))
save('decisions.csv',csv(rollup))
save('rounds.html',html)
require('./tree/build.cjs')
console.log({points:rows.length-1,rounds:rollup.length-1,shops:rows.slice(1).filter(x=>x[20]).length,knownGold:rows.slice(1).filter(x=>x[14]!==null).length})
