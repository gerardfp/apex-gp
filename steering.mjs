// Project gravity onto the screen axes. Measuring relative to the upper
// edge also cancels the opposite accelerometer signs used by some devices.
export function readWheel(a, rotation, center, sensitivity, reverse) {
  if (!Number.isFinite(a?.x) || !Number.isFinite(a?.y)) return
  const rad = Math.PI / 180
  const r = rotation * rad
  const right = a.x * Math.cos(r) - a.y * Math.sin(r)
  const up = a.x * Math.sin(r) + a.y * Math.cos(r)
  if (Math.hypot(right, up) < 1.3) return
  if (!center || center.rotation !== rotation) {
    center = {
      rotation,
      sign: Math.sign(up) || 1,
      angle: Math.atan2(-right * (Math.sign(up) || 1), Math.abs(up)),
    }
  }
  const angle =
    Math.atan2(-right * center.sign, up * center.sign) - center.angle
  const degrees = Math.atan2(Math.sin(angle), Math.cos(angle)) / rad
  const amount = Math.min(
    1,
    Math.max(0, Math.abs(degrees) - 1.5) / ([42, 30, 21][sensitivity] - 1.5),
  )
  const value = Math.sign(degrees) * amount * (0.62 + 0.38 * amount)
  return { center, value: reverse ? -value : value }
}

// World-space motion. No track data feeds the steering.
export function drive(car, input, setup, dt, traction=1, bank=0,street=false) {
  const v = car.speed
  const response = (Math.abs(input) < Math.abs(car.wheel) ? 18 : 10) * [0.65,1,1.8][car.profile ?? 1]
  car.wheel += (input - car.wheel) * (1 - Math.exp(-response * dt))
  if (Math.abs(car.wheel) < 0.001) car.wheel = 0
  const grip = [34, 31, 28][setup]*traction - Math.sign(car.wheel)*9.81*bank
  const lock=street?9:12
  const yaw = car.wheel * Math.sign(v) * Math.min(Math.abs(v) / lock, street?2:1.65, (grip+(street?Math.min(16,v*v*.006)*traction:0)) / Math.max(Math.abs(v), 1)) * dt
  car.x -= Math.cos(car.h - yaw / 2) * v * dt
  car.z += Math.sin(car.h - yaw / 2) * v * dt
  car.h -= yaw
}
export function locate(car, at) {
  for (let i = 0; i < 5; i++) {
    const p = at(car.d)
    const dx = car.x - p.x,
      dz = car.z - p.z
    car.l = -dx * Math.sin(p.h) - dz * Math.cos(p.h)
    const along = -dx * Math.cos(p.h) + dz * Math.sin(p.h)
    if (Math.abs(along) < 0.001 || i === 4) return p
    car.d += along
  }
}

// Surface resistance limits top speed without cancelling the engine at rest.
export function pedalSpeed(v, keys, grass, max, dt, power=1, traction=1) {
  if (keys.brake) {
    if (v>0) return Math.max(0,v-42*dt*traction)
    return Math.max(grass?-6:-10,v-8*dt)
  }
  if (keys.gas || keys.boost) {
    const limit=grass?14:max
    if(v>limit) return Math.max(limit,v-(grass?32:15)*dt)
    return Math.min(limit,v+dt*(v<0?32:grass?8:keys.boost?32*traction:16*power*traction))
  }
  return Math.sign(v)*Math.max(0,Math.abs(v)-(grass?24:7)*dt)
}

// The contact patch spans the whole 39 cm tyre. Clip each road triangle
// against the patch in car-local coordinates, including the painted kerb.
export const kerbEdge=9.45
export function roadEdges(at,length,n){
  const sections=[]
  for(let i=0;i<n;i++){
    const p=at(i*length/n)
    const x=Math.sin(p.h)*kerbEdge,z=Math.cos(p.h)*kerbEdge
    sections.push([{x:p.x+x,z:p.z+z},{x:p.x-x,z:p.z-z}])
  }
  return {sections,step:length/n}
}
function overlaps(a,b,c,side){
  const w=.195,h=.1
  if(Math.min(a.x,b.x,c.x)>h || Math.max(a.x,b.x,c.x)<-h ||
     Math.min(a.z,b.z,c.z)>side+w || Math.max(a.z,b.z,c.z)<side-w)return false
  function separated(p,q,r){
    const x=q.z-p.z,z=p.x-q.x
    const radius=h*Math.abs(x)+w*Math.abs(z)
    const u=p.x*x+(p.z-side)*z,v=r.x*x+(r.z-side)*z
    return Math.min(u,v)>radius || Math.max(u,v)<-radius
  }
  return !separated(a,b,c)&&!separated(b,c,a)&&!separated(c,a,b)
}
export function frontOff(car,{sections,step,segments}){
  const c=Math.cos(car.h),s=Math.sin(car.h)
  const local=p=>({x:(p.x-car.x)*c-(p.z-car.z)*s+1.59,z:(p.x-car.x)*s+(p.z-car.z)*c})
  const n=sections.length,i=Math.floor(car.d/step)
  const section=j=>sections[(j%n+n)%n]
  // Keep the search local so a neighbouring lane or an overpass cannot count.
  for(const offset of [0,1,-1,2,-2]){
    const segment=segments?.[((i+offset)%n+n)%n]
    const start=segment?segment[0]:section(i+offset),end=segment?segment[1]:section(i+offset+1)
    const a=local(start[0]),b=local(start[1]),d=local(end[0]),e=local(end[1])
    for(const z of [-.87,.87])if(overlaps(a,e,d,z)||overlaps(a,b,e,z))return false
  }
  return true
}

// Mateo uses ID 3 to preserve existing saved difficulty IDs.
export const pace=level=>level===3 ? .35 : level===0 ? .7 : level===1 ? .95 : 1
export const rivalBonus=level=>level===0||level===3 ? 1.07 : 1
export function playerSpeed(v,keys,grass,setup,level,dt,traction,gravity){
  const scale=pace(level)
  const max=topSpeed(setup)+(keys.boost?22:0)
  const next=pedalSpeed(v/scale,keys,grass,max,dt,1,traction)
  return scale*Math.sign(next)*Math.max(0,Math.abs(next)-Math.sign(next)*gravity*dt)
}
export function topSpeed(setup){
  return 78 + setup * 5
}
const throttle={gas:true}
const cornerPenalty=[3.5,2.5,1.7,3.5]
// One-based starting slot among opponents. Keep the front trio close even on short grids.
export function gridPower(slot,count){
  if(slot===1)return 1
  if(slot===2)return .995
  if(slot===3)return .985
  return .985-.085*(slot-3)/(count-3)
}
export function rivalSpeed(v,setup,level,curve,grade,dt,power=1,traction=1,bank=0){
  const scale=pace(level)
  v/=scale
  // Raise the target speed without changing launch acceleration.
  const max=topSpeed(setup)*power*rivalBonus(level)
  const target=max/(1+curve*cornerPenalty[level]*[.87,1,1.15][setup]/(traction+Math.abs(bank)*.32))
  const next=v>target ? Math.max(target,v-42*dt*traction) : Math.min(target,pedalSpeed(v,throttle,false,max,dt,power,traction))
  return scale*Math.max(0,next-9.81*grade*dt)
}
export function crossLine(laps,before,after,length,time,dt,total=3){
  const line=(laps.length+1)*length
  if(before>=line || after<line || laps.length>=total)return
  const crossing=time-dt*(after-line)/(after-before)
  laps.push({end:crossing,duration:crossing-(laps.at(-1)?.end??0)})
}

// Apply a single speed loss per impact. The car closing the gap takes more.
// Latch until the cars have separated, including a small hysteresis margin.
export function contact(me,r,time){
  const gap=r.d-me.d,side=me.l-r.l
  if(Math.abs(gap)>5.3 || Math.abs(side)>2.6)r.touching=false
  if(Math.abs(gap)>=4.85 || Math.abs(side)>=2.13)return
  if(!r.touching && time>=(me.nextImpact??0)){
    const closing=(me.speed-r.speed)*Math.sign(gap)
    const lateral=Math.min(.04,.02+Math.abs(me.speed-r.speed)*.0008)
    let playerLoss=lateral,rivalLoss=lateral
    if(Math.abs(gap)>2 && closing>0){
      const hitter=Math.min(.10,.04+closing*.002)
      const struck=Math.min(.025,.01+closing*.0005)
      const playerHits=me.speed<0 ? gap<0 && Math.abs(me.speed)>r.speed : gap>0
      playerLoss=playerHits?hitter:struck
      rivalLoss=playerHits?struck:hitter
    }
    me.speed*=1-playerLoss
    r.speed*=1-rivalLoss
    me.nextImpact=time+1
  }
  r.touching=true
  let lane=me.l+(side>0?-2.25:2.25)
  if(Math.abs(lane)>9)lane=me.l-Math.sign(me.l)*2.25
  r.l=lane
}

export function zandBank(d){
  function rise(center,flat,ramp){
    const t=Math.max(0,Math.min(1,(Math.abs(d-center)-flat)/ramp))
    return (1+Math.cos(Math.PI*t))/2
  }
  return Math.tan(Math.PI/10*(rise(918,34,75)-rise(3850,67,105)))
}

// Resolve at the last safe cross-section so a bounce cannot advance lap timing.
export function wallImpact(car,previous,level,road,atWall){
  if((level!==0 && level!==3)||!car.speed){
    Object.assign(car,previous,{speed:0,blocked:true})
    return
  }
  const side=Math.sign(car.l)
  const angle=car.h-road.h
  const impact=Math.abs(Math.sin(angle))
  // Face along the nearest direction of the road, with a small inward angle.
  // Reverse gear needs the opposite heading to move away from the barrier.
  const backwards=Math.cos(angle)<-.1
  const inward=side*Math.sign(car.speed)*(backwards?-1:1)
  car.h=road.h+(backwards?Math.PI:0)+inward*(.07+.19*impact)
  car.speed*=.86-.43*impact
  car.d=previous.d
  car.wheel=0
  car.blocked=false
  // Check the rotated footprint, especially at narrow hairpins.
  let offset=Math.max(0,Math.abs(previous.l)-.35-.45*impact)
  do {
    car.l=side*offset
    car.x=road.x-Math.sin(road.h)*car.l
    car.z=road.z-Math.cos(road.h)*car.l
    if(!offset||!atWall(car,road))break
    offset=Math.max(0,offset-.5)
  } while(true)
}
