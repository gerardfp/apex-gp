// Fixed-width, quantised poses keep local records small. Timestamps use
// simulation time, so pauses and tablet frame rate do not affect playback.
export function sample(frames,t,car,force=false){
  const ms=Math.round(1000*t)
  if(frames.length && !force && ms-frames.at(-6)<96)return
  if(frames.length && ms<=frames.at(-6))frames.length-=6
  frames.push(ms,Math.round(car.x*100),Math.round(car.z*100),Math.round(car.h*10000),Math.round(car.d*100),Math.round(car.l*100))
}
export function pose(frames,t){
  const ms=t*1000
  let a=0,b=frames.length/6-1
  while(b-a>1){
    const i=(a+b)>>1
    if(frames[i*6]<=ms)a=i
    else b=i
  }
  a*=6;b*=6
  const f=Math.max(0,Math.min(1,(ms-frames[a])/(frames[b]-frames[a])))
  const mix=k=>(frames[a+k]*(1-f)+frames[b+k]*f)/100
  const delta=(frames[b+3]-frames[a+3])/10000
  return {x:mix(1),z:mix(2),d:mix(4),l:mix(5),h:frames[a+3]/10000+f*Math.atan2(Math.sin(delta),Math.cos(delta))}
}
export function readGhost(key){
  try{
    const g=JSON.parse(localStorage.getItem(key))
    if(g?.time>0 && Array.isArray(g.frames) && g.frames.length>=12 &&
      g.frames.length%6===0 && g.frames.every(Number.isFinite))return g
  }catch{}
}
