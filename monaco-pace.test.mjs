import assert from "node:assert/strict"
import {monacoSpeed,monacoPlan} from "./monaco-pace.mjs"
const brake={brake:true},gas={gas:true}
let v=276/3.6,d=0,t=0
while(v>132/3.6&&t<5){
  d+=v*.001
  v=monacoSpeed(v,brake,false,1,2,.001,1,0)
  t+=.001
}
assert.ok(Math.abs(d-91)<2&&Math.abs(t-1.67)<.05)
assert.ok(monacoSpeed(0,brake,false,1,2,.01,1,0)<0)
assert.ok(monacoSpeed(0,gas,false,1,2,.1,1,0)>monacoSpeed(70,gas,false,1,2,.1,1,0)-70)
for(const level of [0,1,2,3]){
  const plan=monacoPlan(3337,1192,1,level,1)
  const car={id:1,power:1,speed:0,d:-5}
  for(let i=0;i<18000&&car.d<3337;i++){
    car.speed=plan.rival(car,0,1/60)
    car.d+=car.speed/60
    assert.ok(car.speed>0&&car.speed<=83.01)
    if(level===2&&Math.abs(car.d-1310)<.5)assert.ok(Math.abs(car.speed*3.6-46)<3)
  }
  assert.ok(car.d>=3337)
}
