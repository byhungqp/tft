'use strict'
// Shared by the offline page and the terminal. The round guide is the baseline.
// All inputs describe one position. No match result or future checkpoint drives a call.
module.exports=function makeTree(data) {
  const targets=[0,2,2,6,10,20,36,60,68,68]
  const options={
    phase:{plan:'Planning',fight:'Fight underway'},
    board:{unknown:'Check board',strong:'Winning comfortably',close:'Close fights',weak:'Losing heavily'},
    route:{flex:'Flexible',four:'Four-cost core',one:'One-cost reroll',two:'Two-cost reroll',three:'Three-cost reroll',nine:'Legendary core'},
    slot:{unknown:'Check the slot',open:'Current slot empty',none:'No useful addition',add:'Useful unit ready',swing:'New slot flips this fight',quest:'Final quest unit ready'},
    target:{unknown:'Check shop and pairs',buy:'Upgrade in shop',pair:'Live pair / close to hit',core:'Missing tank or carry',done:'Core is upgraded'},
    contest:{unknown:'Unscouted',open:'Copies available',race:'Contested, copies left',thin:'Too few copies left'},
    swap:{no:'Keep current holders',prep:'Alternative incomplete',yes:'Stronger replacement ready'},
    need:{unknown:'Check the last fight',front:'Tank dies first',access:'Carry dies first',damage:'Too few kills',heal:'Enemy heals through damage',none:'No urgent weakness'},
    item:{unknown:'Inspect tray',safe:'Verified flexible completion',fix:'Verified item fixes the fight',single:'Recoverable single',hold:'Protect a recipe or unlock',blocked:'Unsafe transfer / no slot'},
    reward:{no:'No delayed reward',yes:'Reachable next payoff',late:'Payoff arrives too late'}
  }
  const bounds={hp:[1,100],hit:[1,100],level:[1,11],xp:[0,499],cap:[1,500],gold:[0,999],reserve:[0,999],free:[0,100],streak:[-99,99]}
  const missing=v=>v===undefined||v===null||v===''
  const standard=level=>targets[level]||null
  function decide(raw){
    const r=data.rounds.find(x=>x.id===raw.round)
    if(!r)throw Error('Choose a recorded round from 1-1 to 6-6.')
    const x={}
    for(const k of Object.keys(raw))if(k!=='round'&&!bounds[k]&&!options[k])throw Error('Unknown input '+k)
    for(const [k,opts] of Object.entries(options)){
      x[k]=missing(raw[k])?Object.keys(opts)[0]:raw[k]
      if(!Object.hasOwn(opts,x[k]))throw Error('Check '+k+' selection.')
    }
    for(const [k,[lo,hi]] of Object.entries(bounds)){
      x[k]=missing(raw[k])?null:Number(raw[k])
      if(x[k]!==null&&(!Number.isInteger(x[k])||x[k]<lo||x[k]>hi))throw Error('Check '+k+' ('+lo+' to '+hi+').')
    }
    const {hp,hit,level,xp,gold,reserve,streak,board,route,slot,target,contest,swap,need,item,reward}=x
    const free=x.free??0, cap=x.cap??standard(level)
    if(cap&&xp!==null&&xp>=cap)throw Error('XP is at or above the target. Refresh the level and XP.')
    if(reserve!==null&&gold!==null&&reserve>gold)throw Error('Purchases exceed the bank. Price a cheaper playable package.')
    const cost=xp!==null&&cap&&level&&level<11?4*Math.ceil((cap-xp)/4):null
    const after=cost!==null&&gold!==null?gold-cost:null
    const lives=hp&&hit?Math.floor((hp-1)/hit):null
    const lethal=lives===0, risk=lives!==null&&lives<=1, weak=board==='weak', strong=board==='strong'
    const danger=weak||risk, winning=streak>=2, losing=streak<=-2
    const [stage,step]=r.id.split('-').map(Number), n=10*stage+step
    const early=stage===1, ring=r.kind==='Carousel', camp=r.kind==='PvE', fight=x.phase==='fight'&&r.kind==='PvP'
    const race=contest==='race', thin=contest==='thin', ready=swap==='yes'
    const near=target==='pair', done=target==='done', take=target==='buy', needRoll=near||target==='core'
    const reroll=['one','two','three'].includes(route)
    const goal=({one:5,two:6,three:7,four:8,nine:9})[route]||null
    const timing=n<21?3:n<25?4:n<31?5:n<32&&!winning?5:n<35?6:n<41?7:n<51?8:9
    const aim=reroll&&!done&&!thin?Math.min(goal,timing):timing
    const effective=reroll&&!done&&!thin
    const rollHere=effective&&(level===goal||route==='one'&&level===4&&near&&n>=31)
    const locked=effective&&(level>=goal||rollHere)
    const protect=reward==='yes'&&lives>=2&&lives!==null&&!weak&&!race&&!thin&&!winning&&n<55&&!lethal
    const hasAdd=['add','swing','quest'].includes(slot), swing=slot==='swing'||slot==='quest'
    const coming=level&&level+1, units=after!==null&&reserve!==null?after-reserve:null
    const priceOK=units!==null&&units>=0
    const four=route==='four'||route==='flex'||route==='nine'
    const atEight=level===7&&four&&n>=41
    const raceEight=atEight&&race&&needRoll&&n<=45
    const canShop=priceOK&&(units>=2||free>0)
    const guide={level:r.level,roll:r.roll,item:r.item,pivot:r.pivot}
    const out={guide,lives,cost,after,cap,aim,spend:false,floor:null,paid:null,free,usable:null,
      call:r.title,reason:'Round guide',level:r.level,roll:r.roll,item:r.item,pivot:r.pivot,kind:r.kind,id:r.id}
    const needText={
      front:'Protect the tank taking first contact. Match defenses to incoming damage.',
      access:'Move the carry out of the threat first. Check a defensive slot if still exposed.',
      damage:'If the carry casts too late, prioritize mana. Otherwise check damage and missing Sunder or Shred.',
      heal:'Check existing Wound coverage on the actual targets before adding more.',
      none:'Prefer a flexible completion with a clear transfer plan.',
      unknown:'Identify what died first and check the next opponent.'
    }[need]
    const slam=item==='fix'||item==='safe'&&(danger||winning||n>=35||need!=='none'&&need!=='unknown')
    const itemCall=slam?'Slam the verified item on its safe holder before combat.':
      item==='single'?'Equip the single on a recoverable holder if it improves combat.':
      item==='safe'?'Hold for the next drop if this item changes no fight.':
      item==='hold'?'Keep the required piece free and look for a second usable combination.':
      item==='blocked'?'Do not combine yet. Find a free slot and a legal transfer.':'Verify both components, holder, stats and transfer before combining.'
    out.item=itemCall+' '+needText
    out.pivot=ready?'Field the stronger replacement now. Check traits and protection before transferring items and selling the old holder.':
      thin?'Stop chasing the scarce unit. Hold a compatible carry and tank, then swap only when the new board functions.':
      swap==='prep'?'Keep the upgraded holder in play. Buy the missing protection or transfer piece before switching.':
      race?'Count remaining copies on boards and benches. Buy the available core first and keep one substitute.':
      reward==='late'?'Drop the delayed reward if its units weaken the board. Keep the strongest equipped pieces.':r.pivot
    const finish=(call,reason)=>Object.assign(out,{call,reason})
    if(ring||fight&&step===3){
      out.item=r.item+' '+needText
      out.level='Wait for the pickup, then update XP and the fielded cap.'
      out.roll='Hold the bank until the carrier, automatic upgrades and remaining items are known.'
      out.pivot='Keep the intended holder until the pickup is confirmed and the new board is playable.'
      return finish(ring?'Take the best usable '+(stage>=5?'finished item':'component')+' or your backup after checking the ring.':'Name the carousel target and backup now, then recheck the ring.',ring?'Carousel':'Next pickup')
    }
    if(fight){
      out.level='Read the new XP bar after combat. '+r.level
      out.roll='Keep the useful shop and update HP, gold and damage after this fight.'
      out.item='Watch the first death and first cast before committing the next item.'
      out.pivot='Scout the next likely opponents. Keep the current formation available.'
      return finish('Scout the next opponents and identify the first unit that needs help.','Combat underway')
    }
    if(early){
      out.item=r.item
      out.pivot=r.pivot
      return finish(step===1?r.level:step===4?r.item:r.roll,'Opening')
    }
    if(camp){
      out.item=r.item+' '+needText
      out.pivot=r.pivot
      out.level=r.level
      out.roll=r.roll
      if(rollHere&&near&&race)out.roll='After securing the clear, check copies and roll at level '+level+' before buying XP. Stop on the hit or the agreed floor.'
      return finish(step===7&&stage===3?'Secure the clear, collect loot and set the next roll budget before buying XP.':'Secure the clear and reprice the next board after every drop.','PvE')
    }
    // A green light to buy XP requires both a priced change and room for its purchases.
    const known=level!==null&&gold!==null&&reserve!==null&&hp!==null&&hit!==null&&board!=='unknown'
    const hard=level>=10&&!x.cap||level===11
    const canPlan=known&&(cost!==null||hard||locked||slot==='none'||slot==='open')
    const floorDefault=lethal?0:risk?10:weak?20:race&&near&&rollHere?30:race&&n>=41?20:50
    const minForLevel=level<5?0:level===5?10:level===6?30:level===7?20:0
    const push=level>=8
    let reason='Wait for the next useful slot.'
    let spend=false
    if(!canPlan)reason='Check HP, likely damage, board strength, gold, XP and purchase reserve before committing.'
    else if(take)reason='Buy the visible upgrade first and reprice the level.'
    else if(ready)reason='Field the replacement and reassess the new slots first.'
    else if(slot==='open')reason='Fill the existing slot before paying for another.'
    else if(hard)reason='No further standard level is available.'
    else if(effective&&route==='one'&&level<=4&&n<=31&&!risk)reason='Avoid early XP. Check one-cost copies before leaving level four.'
    else if(locked)reason=level>goal?'You are past the preferred shop level. Recount copies before spending more.':'Keep the current shop odds until the reroll target is complete or abandoned.'
    else if(protect&&!swing)reason='Wait one fight for the reachable payoff. Recheck the HP cost after scouting.'
    else if(!priceOK)reason='XP and required units do not both fit the bank.'
    else if(slot==='unknown')reason='Check the actual deployment cap and name the next unit.'
    else if(thin&&!swing)reason='Reprice the replacement first. The old target is scarce.'
    else if(swing&&(danger||winning||n>=41))spend=true
    else if(push){
      if(level===8&&hasAdd&&strong&&!danger&&(done||route==='nine'&&!needRoll&&target!=='unknown')&&(n>=51||n>=45&&units>=30))spend=true
      else reason=level>=9?'Require a confirmed fight-changing addition or completed quest.':'Upgrade eight first unless the core holds and the ninth unit is ready.'
    }else if(atEight&&needRoll&&canShop&&!thin&&(danger||raceEight||n>=42&&units>=20||n>=45)){
      spend=true
    }else if(atEight&&needRoll&&!canShop)reason='The level would consume the roll budget. Keep the unit reserve and improve at seven if needed.'
    else if(level>=aim&&!swing)reason='Already at the round’s usual level. Check the next fight before going higher.'
    else if(hasAdd&&level<aim&&(units>=minForLevel||winning&&!weak||danger&&!needRoll||effective&&coming===goal&&canShop))spend=true
    else if(!hasAdd)reason='No useful extra unit is ready. Keep the bank unless better shop odds pay for the change.'
    else reason='Keep enough for the next upgrade and revisit after natural XP.'
    out.spend=spend
    out.level=spend?'Spend '+cost+'g for level '+coming+' and keep '+after+'g before unit purchases.':reason
    const post=spend?after:gold, at=spend?coming:level
    const rerollAt=effective&&(at===goal||rollHere&&!spend)
    const correct=effective?rerollAt:at>=(route==='nine'?9:8)
    const earlyCheap=n<31&&!risk
    const validTarget=needRoll&&!thin&&!ready
    const eligible=canPlan&&validTarget&&(!protect||spend)&&slot!=='open'&&!take
    let floor=floorDefault
    if(eligible&&effective&&at>goal&&!danger)floor=50
    if(eligible&&!danger&&race&&rerollAt&&near)floor=30
    if(eligible&&!danger&&rerollAt&&near&&at===4&&n===31)floor=30
    const act=eligible&&!earlyCheap&&(danger||correct&&(effective||race||!strong||n>=51||spend&&at===8||free>0))
    if(act&&correct&&!effective&&at===8&&n>=41&&!danger&&target==='core')floor=20
    const headroom=post===null||reserve===null?null:post-reserve
    const paid=headroom===null?null:Math.max(0,Math.floor((headroom-floor)/2))
    out.floor=act?floor:null
    out.paid=act?paid:null
    out.usable=canPlan?headroom:null
    const stop=near?'the pair upgrades':need==='front'?'the tank upgrades':'the tank and carry can fight'
    const budget=canPlan&&headroom>=0?(free?free+' free + ':'')+paid+' paid':''
    const willRoll=act&&headroom>=0&&(paid+free)>0
    const rollText=paid===0&&free?'Use free rolls at '+at+' until '+stop+' and stop before paid refreshes.':
      'Roll at '+at+' until '+stop+' or '+floor+'g remains.'
    if(!canPlan)out.roll=r.roll
    else if(take)out.roll='Buy the live upgrade before refreshing. Recount purchases, HP and pairs.'
    else if(ready||slot==='open')out.roll='Field the playable units before spending on further shops.'
    else if(thin)out.roll='Do not roll for unavailable copies. Choose a reachable replacement and reprice its cost.'
    else if(done)out.roll='Stop rolling for this core. Save for the next useful slot or identify a specific new upgrade.'
    else if(!needRoll)out.roll='Name a reachable target before refreshing. Inspect the shop, bench and other players first.'
    else if(willRoll)out.roll=rollText+' Budget up to '+budget+' refreshes after protecting '+reserve+'g for purchases. Reassess after each hit.'
    else if(protect&&!spend)out.roll='Protect the payout for one fight. Cancel the wait if projected damage rises.'
    else if(act)out.roll='No refresh fits the floor and purchase reserve. Check the current shop and safe bench sales first.'
    else if(effective&&!correct)out.roll=at>goal?'Past the preferred odds. Favor upgrades already close or move on.':'Save for level '+goal+' unless the next hit forces action.'
    else out.roll='Keep the bank and inspect natural shops. Stop saving if the board starts losing heavily.'
    out.rollNow=willRoll
    out.budget=budget
    if(take)return finish('Buy the playable upgrade in the current shop before refreshing.','Guaranteed upgrade')
    if(ready)return finish('Field the stronger package and verify the item handoff before selling.','Pivot ready')
    if(slot==='open')return finish('Fill the empty slot with your best playable unit before spending on XP.','Open slot')
    if(thin&&!swing)return finish('Stop chasing the scarce unit and price a compatible replacement.','Pool depleted')
    if(slam&&(lethal||weak)&&item==='fix')return finish(itemCall,'Immediate improvement')
    if(!canPlan)return finish(slam?itemCall:r.title+' · '+r.level,'Round guide')
    if(spend)return finish(out.level,slot==='quest'?'Quest ready':raceEight?'Contested core':swing?'Immediate upgrade':'Useful level')
    if(willRoll)return finish(rollText,lethal?'Next loss could eliminate':risk?'One loss to spare':race?'Contested shop':effective?'Reroll window':'Stabilize')
    if(slam)return finish(itemCall,'Item timing')
    if(danger)return finish(done?'Scout the dangerous matchup and fix first contact before chasing more units.':'Check the current shop and identify a playable upgrade before the next fight.',lethal?'Next loss could eliminate':'Protect HP')
    if(protect)return finish('Wait one fight for the payoff and check incoming damage again before lock.','Reachable reward')
    if(item==='single')return finish(itemCall,'Temporary holder')
    if(locked||effective&&route==='one'&&level<=4&&n<=31)return finish(out.level,'Protect shop odds')
    if(strong&&done)return finish('Keep the upgraded core and bank for the next useful slot.','Rebuild')
    if(need==='access')return finish('Move the carry out of the first threat and give it a blocker.','Position first')
    return finish(losing?'Field the cheapest improvement that protects HP and keeps the next interest point.':'Keep the bank and scout the next fight before spending.','Hold')
  }
  function branches(x,d){
    if(d.kind!=='PvP'||x.phase==='fight'||d.reason==='Round guide')return []
    const variants=[
      ['The next hit is lethal',{hit:x.hp}],
      ['An upgrade appears in shop',{target:'buy'}],
      ['Your main target is scarce',{contest:'thin'}],
      ['A stronger replacement is ready',{swap:'yes'}],
      ['The board stabilizes',{board:'strong',target:'done'}],
      ['An item fixes the loss',{item:'fix'}]
    ]
    const result=[]
    for(const [label,patch] of variants){
      if(Object.values(patch).some(missing))continue
      const next=decide({...x,...patch})
      if(next.call!==d.call&&!result.some(v=>v.call===next.call))result.push({label,call:next.call})
      if(result.length>=3)break
    }
    return result
  }
  return {decide,options,bounds,standard,branches}
}
