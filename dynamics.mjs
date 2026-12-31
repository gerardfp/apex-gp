// The car faces local -X. Both tyres roll about Z, then steer about Y.
export function wheelAngle(input,speed,side){
  const turn=input*(.16+.26/(1+(speed/32)**2))
  const tangent=Math.tan(turn)
  return -Math.atan(tangent/(1+side*.87*tangent/3.2))
}

// Each driver has a preferred line and a different rhythm. Sample by
// distance so a stopped car cannot drift across the road.
export function driverStyle(random=Math.random){
  return {
    bias:(random()-.5)*4.6,phase:random()*Math.PI*2,
    rhythm:65+random()*75,apex:1.6+random()*1.7,
    lateral:0,pass:0,passing:null
  }
}

export function cornerDemand(r,curve){
  // Small differences in braking points, with no change to straight-line pace.
  return r.id===1?curve:curve*(1+.045*(1+Math.sin(r.d/93+r.phase)))
}

export function changeLane(r,pack,player,bend,limit,dt){
  const phase=r.d/r.rhythm+r.phase
  const ideal=r.bias+1.65*Math.sin(phase)+.85*Math.sin(phase*2.37)-r.apex*Math.tanh(bend*3)
  let target=ideal,nearest=32,front=null
  let left=-limit,right=limit
  for(let i=-1;i<pack.length;i++){
    const other=i<0?player:pack[i]
    if(other===r)continue
    const gap=other.d-r.d
    if(gap>0 && gap<nearest && Math.abs(other.l-r.l)<3.2){
      nearest=gap
      front=other
    }
    // Hold a lane while alongside, including the first few grid metres.
    if(Math.abs(gap)<6.5){
      if(other.l<r.l)left=Math.max(left,other.l+2.35)
      else right=Math.min(right,other.l-2.35)
    }
  }
  if(r.passing && (r.passing.d-r.d < -8 || r.passing.d-r.d>36))r.passing=null
  if(!r.passing && front && nearest<22 && r.speed>=front.speed-2){
    r.passing=front
    r.pass=Math.abs(front.l)>limit-3 ? -Math.sign(front.l) : (r.l>=front.l?1:-1)
  }
  if(r.passing){
    const outside=r.passing.l+3.1*r.pass
    target=r.pass>0?Math.max(outside,ideal):Math.min(outside,ideal)
  }
  if(left<=right)target=Math.max(left,Math.min(right,target))
  else target=r.l
  const max=Math.min(3.9,r.speed*.16)
  const desired=Math.max(-max,Math.min(max,(target-r.l)*1.32))
  r.lateral+=(desired-r.lateral)*Math.min(1,dt*6)
  const next=r.l+r.lateral*dt
  // Do not snap sideways when cars converge under braking.
  const safe=left<=right?Math.max(Math.min(left,r.l),Math.min(Math.max(right,r.l),next)):next
  r.l=Math.max(-limit,Math.min(limit,safe))
}
