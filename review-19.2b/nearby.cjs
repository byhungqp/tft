'use strict'
// Rank one reading per game. Never assemble a fictional board from different times.
module.exports=function nearby(r,args,firstOnly=false){
  const keys=Object.keys(args)
  if(!keys.length)return null
  let best=null
  for(const p of firstOnly?r.points.slice(0,1):r.points){
    if(p.hp!==r.hp||p.resultKnown||keys.some(k=>p[k]==null))continue
    if(args.streak&&p.streak!==args.streak)continue
    const distance=keys.filter(k=>k!=='streak').reduce((d,k)=>d+Math.abs(args[k]-p[k])*(k==='level'?10:1),0)
    if(!best||distance<best.distance)best={p,distance}
  }
  return best
}
