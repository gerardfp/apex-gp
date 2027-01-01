import {pace,rivalBonus,topSpeed,pedalSpeed} from "./steering.mjs"

// Lap metres on our spline, apex km/h. Approximations based on Brembo's
// Monaco 2025 corner chart and 2026 Sainte Devote / Nouvelle Chicane notes.
const apex=[[262,132],[545,226],[810,178],[949,144],[1170,76],[1310,46],
  [1411,85],[1490,80],[2151,96],[2175,70],[2201,92],[2437,177],
  [2592,213],[2631,210],[2759,144],[2788,139],[2982,58],[3070,79]]
// Downforce falls away under braking. Engine thrust tails off in higher gears.
export const decel=v=>9+.00495*v*v
const thrust=v=>Math.max(3,14.8-.00185*v*v)
export function monacoSpeed(speed,keys,grass,setup,level,dt,traction,gravity,power=1,bonus=1){
  const scale=pace(level),v=speed/scale
  const max=topSpeed(setup)*power*bonus+(keys.boost?12:0)
  let next
  if(keys.brake&&v>0)next=Math.max(0,v-decel(v)*traction*dt)
  else if(!grass&&v>=0&&v<=max&&(keys.gas||keys.boost)&&!keys.brake)
    next=Math.min(max,v+(thrust(v)*power+(keys.boost?5:0))*traction*dt)
  else next=pedalSpeed(v,keys,grass,max,dt,power,traction)
  return scale*Math.sign(next)*Math.max(0,Math.abs(next)-Math.sign(next)*gravity*dt)
}

// Two passes around the loop carry braking and acceleration across the grid.
// Only the guide and opponents read this table. The player controls both pedals.
export function monacoPlan(length,n,setup,level,traction){
  const step=length/n,scale=pace(level),max=topSpeed(setup)
  const speed=new Float64Array(n).fill(max)
  for(const [d,kph] of apex)speed[Math.round(d/step)]=kph/3.6*Math.sqrt(traction)*[1.02,1,.97][setup]
  for(let i=2*n-1;i>=0;i--){
    const v=speed[(i+1)%n]
    speed[i%n]=Math.min(speed[i%n],Math.sqrt(v*v+2*step*decel(v)*traction/scale))
  }
  for(let i=0;i<2*n;i++){
    const v=speed[(i+n-1)%n]
    speed[i%n]=Math.min(speed[i%n],Math.sqrt(v*v+2*step*thrust(v)*traction/scale))
  }
  const gas={gas:true},brake={brake:true}
  return {
    color(i){
      const diff=speed[(i+1)%n]-speed[i]
      return diff<-.04?0xff3049:speed[i]<42&&diff<.16?0xffca24:0x26ff92
    },
    rival(r,grade,dt){
      const bonus=rivalBonus(level)
      const u=((r.d+dt*r.speed)%length+length)%length/step,i=Math.floor(u)
      const limit=speed[i]+(speed[(i+1)%n]-speed[i])*(u-i)
      const style=r.id===1?1:1-.02*(1+Math.sin(r.d/93+r.phase))
      const corner=Math.min(1,(max-limit)/25)
      const target=limit*scale*r.power*bonus*(1-corner*(1-[.86,.94,1,.86][level]*style))
      const advance=keys=>monacoSpeed(r.speed,keys,false,setup,level,dt,traction,9.81*grade,r.power,bonus)
      return r.speed>target?Math.max(target,advance(brake)):Math.min(target,advance(gas))
    }
  }
}
