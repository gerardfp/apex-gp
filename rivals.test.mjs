import {layouts} from './tracks.mjs'
import {rivalSpeed,rivalPace} from './steering.mjs'
import {height} from './relief.mjs'
import * as T from 'three'
import assert from 'node:assert/strict'
for(const id of [4,6,7,8]){
  const curve=new T.CatmullRomCurve3(layouts[id].map(([x,z])=>new T.Vector3(x,0,z)),true)
  curve.arcLengthDivisions=3000
  const length=curve.getLength()
  const path=curve.getSpacedPoints(2048).map((_,i)=>{
    const v=curve.getTangentAt(i/2048)
    return Math.atan2(v.z,-v.x)
  })
  const diff=x=>Math.atan2(Math.sin(x),Math.cos(x))
  function h(d){
    const u=((d/length%1+1)%1)*2048,i=Math.floor(u)
    return path[i]+diff(path[i+1]-path[i])*(u-i)
  }
  function race(scale){
    const step=.016
    let d=-5,speed=0,time=0
    while(d<length*3 && time<1000){
      let bend=0
      for(let j=0;j<95;j+=18) bend=Math.max(bend,Math.abs(diff(h(d+j+21)-h(d+j)))*(1-j/150))
      const grade=(height(id,(d+4)/length)-height(id,(d-4)/length))/8
      speed=rivalSpeed(speed,1,bend,grade,scale*step)
      d+=speed*scale*step
      time+=step
    }
    assert.ok(d>=length*3)
    return time
  }
  const times=rivalPace.map(race)
  console.log(id,times.map(t=>t.toFixed(2)))
  times.forEach((t,i)=>assert.ok(Math.abs(times[0]/t-rivalPace[i])<.015))
}
