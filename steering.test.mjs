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
