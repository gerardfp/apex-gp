// Store passage times at fixed distances, so braking or stopping does not
// distort the gap. Each driver can become the reference after an overtake.
const step=5
export function initTiming(car,distance){
  car.finish=null
  car.laps=[]
  car.splits=new Float32Array(Math.ceil(distance/step)+1)
  car.nextSplit=0
}
export function recordPassage(car,before,time,dt){
  if(car.d<=before)return
  while(car.nextSplit<car.splits.length && car.nextSplit*step<=car.d){
    const d=car.nextSplit*step
    car.splits[car.nextSplit++]=time-dt*(car.d-d)/(car.d-before)
  }
}
export function interval(ahead,car,time){
  if(car.finish && ahead.finish)return car.finish-ahead.finish
  if(car.d<0 || car.d>ahead.d)return null
  const i=Math.floor(car.d/step)
  if(i>=ahead.nextSplit)return null
  const complete=i+1<ahead.nextSplit
  const span=complete?step:ahead.d-i*step
  const end=complete?ahead.splits[i+1]:time
  const fraction=span>0?(car.d-i*step)/span:0
  return Math.max(0,time-(ahead.splits[i]*(1-fraction)+end*fraction))
}
export function gapLabel(seconds){
  if(seconds==null)return "—"
  const tenths=Math.round(seconds*10)
  const minutes=Math.floor(tenths/600)
  const rest=((tenths%600)/10).toFixed(1)
  return minutes?"+"+minutes+":"+rest.padStart(4,"0"):"+"+rest+" s"
}
