import assert from "node:assert/strict"
import {elevation} from "./montmelo.mjs"
const heights=Array.from({length:4657},(_,i)=>elevation(i/4657))
assert.equal(elevation(0),0)
assert.equal(elevation(1),0)
assert.equal(elevation(-.25),elevation(.75))
const range=Math.max(...heights)-Math.min(...heights)
assert.ok(range>29 && range<31)
for(const [i,y] of heights.entries()){
  assert.ok(Math.abs(heights[(i+1)%heights.length]-y)<.07)
}
