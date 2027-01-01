import assert from "node:assert/strict"
import { readWheel, drive } from "./steering.mjs"
for (const rotation of [0, 90, 180, 270])
  for (const gravity of [-8, 8]) {
    const sample = (roll, center, sens = 1, reverse = false) => {
      const a = ((rotation - roll) * Math.PI) / 180
      return readWheel(
        { x: gravity * Math.sin(a), y: gravity * Math.cos(a) },
        rotation,
        center,
        sens,
        reverse,
      )
    }
    const { center } = sample(4)
    const value = (angle, sens, reverse) =>
      sample(4 + angle, center, sens, reverse).value
    assert.equal(Math.abs(value(1)), 0)
    assert.ok(value(5) > 0 && value(5) < value(15))
    assert.ok(value(-15) < 0 && value(-15, 1, true) > 0)
    assert.ok(value(10, 0) < value(10, 1) && value(10, 1) < value(10, 2))
    assert.equal(value(40), 1)
  }
for (const speed of [10, 40, 80]) {
  const car = { x: 0, z: 0, h: 0, wheel: 0, speed }
  for (let i = 0; i < 600; i++) drive(car, 0, 1, 1 / 60)
  assert.equal(car.h, 0)
  assert.equal(car.z, 0)
  drive(car, 1, 1, 0.016)
  assert.ok(car.z < 0)
}
import { pedalSpeed } from "./steering.mjs"
for(const grass of [true,false]){
 let v=0
 for(let i=0;i<120;i++) v=pedalSpeed(v,{gas:true},grass,80,1/60)
 assert.ok(v>0)
 for(let i=0;i<180;i++) v=pedalSpeed(v,{brake:true},grass,80,1/60)
 assert.ok(v<0)
 for(let i=0;i<120;i++) v=pedalSpeed(v,{},grass,80,1/60)
 assert.equal(Math.abs(v),0)
}
import {frontOff,crossLine,roadEdges,topSpeed,playerSpeed,gridPower,rivalSpeed} from './steering.mjs'
const straight=roadEdges(d=>({x:-d,z:0,h:0}),100,20)
for(const sign of [-1,1]){
  const car={x:-50,z:9.3*sign,h:0,d:50}
  for(const z of [9.3,10.25,10.51]){
    car.z=sign*z
    assert.equal(frontOff(car,straight),false)
    assert.equal(pedalSpeed(60,{gas:true},frontOff(car,straight),83,.016),60.256)
  }
  car.z=10.52*sign
  assert.equal(frontOff(car,straight),true)
  car.z=8*sign;car.h=sign*Math.PI/2
  assert.equal(frontOff(car,straight),true)
  car.h*=-1
  assert.equal(frontOff(car,straight),false)
}
for(const setup of [0,1,2]) for(const level of [0,1,2]){
  let player=0,ai=0
  for(let i=0;i<600;i++){
    player=playerSpeed(player,{gas:true},false,setup,level,.016,1,0)
    ai=rivalSpeed(ai,setup,level,0,0,.016)
    if(level!==0||player<topSpeed(setup)*.7)assert.equal(ai,player)
  }
  assert.equal(player,[78,83,88][setup]*[.7,.95,1][level])
  assert.ok(Math.abs(ai-player*(level===0 ? 1.07 : 1))<1e-9)
}
for(let count=1;count<=21;count++){
  const powers=Array.from({length:count},(_,i)=>gridPower(i+1,count))
  assert.deepEqual(powers.slice(0,3),[1,.995,.985].slice(0,count))
  if(count>3)assert.ok(Math.abs(powers.at(-1)-.9)<1e-10)
  powers.forEach((power,i)=>{
    if(i)assert.ok(power<powers[i-1])
    for(const setup of [0,1,2])for(const level of [0,1,2]){
      let v=0
      for(let step=1;step<=400;step++){
        v=rivalSpeed(v,setup,level,0,0,.016,power)
        assert.ok(Math.abs(v-Math.min(16*.016*step,topSpeed(setup)*(level===0 ? 1.07 : 1))*power*[.7,.95,1][level])<1e-9)
      }
    }
  })
}
const laps=[]
crossLine(laps,99,101,100,11,2)
crossLine(laps,99,101,100,13,2)
crossLine(laps,199,201,100,25,2)
crossLine(laps,299,301,100,37,2)
assert.deepEqual(laps.map(l=>l.duration),[10,14,12])

import {contact,zandBank} from "./steering.mjs"
for(const [d,v,other,loss] of [[3,80,40,.10],[3,80,70,.06],[0,80,80,.02],[-3,60,70,.015],[-3,-10,0,.06]]){
  const player={speed:v,d:0,l:0}
  const rival={speed:other,d,l:0}
  for(let i=0;i<200;i++){
    rival.l=0
    contact(player,rival,i*.016)
  }
  assert.ok(Math.abs(player.speed-v*(1-loss))<1e-8)
  const after=player.speed
  contact(player,{speed:50,d:0,l:0},.2)
  assert.equal(player.speed,after)
  rival.d=10
  contact(player,rival,4)
  rival.d=0
  rival.l=0
  contact(player,rival,5)
  assert.ok(Math.abs(player.speed)<Math.abs(after))
}
assert.equal(zandBank(0),0)
assert.ok(zandBank(918)>.32 && zandBank(3850)<-.32)
for(let d=0;d<4259;d++)assert.ok(Math.abs(zandBank(d+1)-zandBank(d))<.007)
for(const setup of [0,1,2]){
  const top=topSpeed(setup)
  assert.equal(pedalSpeed(0,{gas:true},false,top,.016,1,.78),rivalSpeed(0,setup,2,0,0,.016,1,.78))
}

// Paseo halves Easy's whole speed curve, including KERS and the AI bonus.
for(const setup of [0,1,2])for(const v of [0,12,56,70]){
  for(const boost of [false,true]){
    const speed=(v,l)=>playerSpeed(v,{gas:true,boost},false,setup,l,.016,1,0)
    assert.equal(speed(v/2,3),speed(v,0)/2)
  }
  for(const curve of [0,.5])for(const power of [1,.9]){
    const speed=(v,l)=>rivalSpeed(v,setup,l,curve,0,.016,power)
    assert.equal(speed(v/2,3),speed(v,0)/2)
  }
}
