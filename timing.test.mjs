import assert from "node:assert/strict"
import {initTiming,recordPassage,interval,gapLabel} from "./timing.mjs"

const a={d:-5},b={d:-10}
for(const car of [a,b])initTiming(car,200)
function move(car,d,time,dt){
  const before=car.d
  car.d=d
  recordPassage(car,before,time,dt)
}
move(a,15,2,2)
assert.equal(gapLabel(interval(a,b,2)),"—")
move(b,10,2,2)
assert.equal(gapLabel(interval(a,b,2)),"+0.5 s")
move(a,22,3,1)
assert.equal(gapLabel(interval(a,b,3)),"+1.5 s")
move(b,30,4,2)
assert.equal(gapLabel(interval(b,a,4)),"+0.8 s")
move(a,14,5,1)
move(a,32,6,1)
assert.equal(a.splits[4],Math.fround(2+5/7))
assert.equal(gapLabel(59.99),"+1:00.0")
a.finish=20
b.finish=21.25
assert.equal(gapLabel(interval(a,b,30)),"+1.3 s")
initTiming(a,200)
assert.equal(interval(a,b,0),null)
