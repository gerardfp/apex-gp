import assert from "node:assert/strict"
import {pose,sample,readGhost} from "./ghost.mjs"
import {playerSpeed} from "./steering.mjs"

const frames=[]
const car={x:1,z:5,h:Math.PI-.1,d:0,l:0}
sample(frames,0,car)
sample(frames,.012,car)
assert.equal(frames.length,6)
sample(frames,.1,{x:5,z:7,h:-Math.PI+.1,d:4,l:1})
const midway=pose(frames,.05)
assert.equal(midway.x,3)
assert.equal(midway.l,.5)
assert.ok(Math.abs(midway.h-Math.PI)<.001)
sample(frames,.11,{...car,x:8},true)
assert.equal(pose(frames,1).x,8)
globalThis.localStorage={getItem:()=>JSON.stringify({time:.11,frames})}
assert.deepEqual(readGhost("test").frames,frames)
globalThis.localStorage.getItem=()=>"{"
assert.equal(readGhost("test"),undefined)
for(const boost of [false,true])for(const traction of [1,.78]){
  let easy=0,pro=0
  for(let i=0;i<500;i++){
    const step=(v,level)=>playerSpeed(v,{gas:true,boost},false,1,level,.016,traction,.5)
    easy=step(easy,0)
    pro=step(pro,2)
    assert.ok(Math.abs(easy-pro*.7)<1e-8)
  }
}
