import assert from "node:assert/strict"
import {instruments,towerStart} from "./dashboard.mjs"

for(let size=2;size<=22;size++)for(let rank=0;rank<size;rank++){
  const first=towerStart(rank,size)
  const rows=Array.from({length:size},(_,i)=>i).filter(i=>!i||i>=first&&i<first+5)
  assert.equal(rows.length,Math.min(6,size))
  assert.ok(rows.includes(0)&&rows.includes(rank))
  if(rank>=3&&rank<size-2)assert.deepEqual(rows,[0,rank-2,rank-1,rank,rank+1,rank+2])
}
for(const limit of [58.1,83,88]){
  assert.deepEqual(instruments(-5,limit),{kmh:18,gear:"R",lights:0})
  assert.deepEqual(instruments(0,limit),{kmh:0,gear:1,lights:0})
  let last=instruments(0,limit)
  for(let i=1;i<=1100;i++){
    const current=instruments(limit*i/1000,limit)
    if(current.gear!==last.gear){
      assert.equal(current.gear,last.gear+1)
      assert.equal(last.lights,12)
      assert.equal(current.lights,0)
    }
    last=current
  }
  assert.equal(last.gear,8)
  assert.equal(last.lights,12)
}
