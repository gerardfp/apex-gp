import assert from "node:assert/strict"
import {drive,wallImpact} from "./steering.mjs"
import {touchesWall} from "./trackside.mjs"

const road={x:0,z:0,h:0}
const walls={step:3,segments:Array.from({length:20},(_,i)=>[-1,1].map(side=>({
  p:{x:30-3*i,z:side*7},q:{x:27-3*i,z:side*7}
})))}
for(const side of [-1,1])for(const speed of [20,-6])for(const level of [0,1,2,3]){
  for(const angle of [.1,Math.PI/2]){
    const h=-side*Math.sign(speed)*angle
    const l=side*(7-2.83*Math.sin(angle)-1.25*Math.cos(angle)-.001)
    const previous={x:0,z:-l,l,h,d:30}
    const car={...previous,speed,wheel:0}
    const hit=c=>touchesWall(c,walls)
    assert.ok(!hit(car))
    drive(car,0,1,.016)
    car.l=-car.z
    assert.ok(hit(car))
    wallImpact(car,previous,level,road,hit)
    assert.ok(!hit(car))
    assert.equal(car.d,previous.d)
    if(level===1||level===2){
      assert.equal(car.speed,0)
      assert.equal(car.h,h)
    }else{
      assert.ok(car.speed/speed>0 && car.speed/speed<1)
      assert.ok(Math.abs(car.h)<angle)
      const z=car.z
      drive(car,0,1,.016)
      assert.ok(Math.abs(car.z)<Math.abs(z))
    }
  }
}
