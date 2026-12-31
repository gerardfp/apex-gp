import assert from "node:assert/strict"
import {wheelAngle,driverStyle,changeLane,cornerDemand} from "./dynamics.mjs"
for(const speed of [0,15,85,-10]){
  const inner=wheelAngle(1,speed,-1),outer=wheelAngle(1,speed,1)
  assert.ok(inner<outer && outer<0)
  assert.equal(wheelAngle(-1,speed,1),-inner)
}
assert.ok(Math.abs(wheelAngle(1,85,1))<Math.abs(wheelAngle(1,10,1)))
const player={d:-200,l:0,speed:0}
const a={...driverStyle(()=>.1),id:1,d:15,l:0,speed:38}
const b={...driverStyle(()=>.8),id:2,d:0,l:0,speed:42}
assert.equal(cornerDemand(a,.5),.5)
assert.equal(cornerDemand(b,0),0)
for(let i=0;i<220;i++){
  a.d+=a.speed*.016
  b.d+=b.speed*.016
  for(const r of [a,b]){
    const before=r.l
    changeLane(r,[a,b],player,0,5.4,.016)
    assert.ok(Math.abs(r.l-before)<.064)
    assert.ok(Math.abs(r.l)<=5.4)
  }
}
assert.ok(Math.abs(a.l-b.l)>2.13)
console.log("Steering and passing OK")
