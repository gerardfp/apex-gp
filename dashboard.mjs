// Display-only shift points as fractions of the configured top speed.
const shifts=[0,.28,.41,.53,.64,.74,.84,.93,1]
export function instruments(speed,limit){
  const kmh=Math.round(Math.abs(speed)*3.6)
  if(speed<0)return {kmh,gear:"R",lights:0}
  const ratio=speed/limit
  let gear=1
  while(gear<8 && ratio>=shifts[gear])gear++
  const rev=(ratio-shifts[gear-1])/(shifts[gear]-shifts[gear-1])
  return {kmh,gear,lights:Math.max(0,Math.min(12,Math.floor((rev-.35)*20)))}
}

// Keep P1 and slide a five-place window around the player.
export function towerStart(rank,size){
  return Math.max(1,Math.min(rank-2,size-5))
}

export function paintDashboard(canvas,{kmh,gear,lights}){
  const ctx=canvas.getContext("2d")
  ctx.fillStyle="#040914"
  ctx.fillRect(0,0,320,160)
  for(let i=0;i<12;i++){
    ctx.fillStyle=i>=lights?"#293242":i<4?"#42ff91":i<8?"#ff3e42":"#46daff"
    ctx.fillRect(6+26*i,5,21,21)
  }
  ctx.textAlign="center"
  ctx.fillStyle="#ffdf32"
  ctx.fillRect(212,36,102,118)
  ctx.fillStyle="#081224"
  ctx.font="bold 114px Arial, sans-serif"
  ctx.fillText(gear,263,136)
  ctx.fillStyle="#ffffff"
  ctx.font="bold 103px Arial, sans-serif"
  ctx.fillText(kmh,106,119,204)
  ctx.fillStyle="#a9eaff"
  ctx.font="bold 29px Arial, sans-serif"
  ctx.fillText("KM/H",106,150)
  canvas.dataset.speed=kmh
  canvas.setAttribute("aria-label",kmh+" km/h · Marcha "+gear)
}
