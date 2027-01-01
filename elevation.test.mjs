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

import * as T from "three"
import {layouts} from "./tracks.mjs"
import {height,hasRelief,terrainGrid} from "./relief.mjs"
let checked=0
for(const [i,coords] of layouts.entries()){
  if(!hasRelief(i))continue
  const curve=new T.CatmullRomCurve3(coords.map(([x,z])=>new T.Vector3(x,0,z)),true)
  curve.arcLengthDivisions=3000
  const path=curve.getSpacedPoints(2048)
  path.forEach((p,j)=>p.y=height(i,j/2048))
  assert.equal(path[0].y,path[2048].y)
  const {ys,step,left,top,cols}=terrainGrid(path)
  assert.ok(ys.every(Number.isFinite))
  for(let j=0;j<2048;j++){
    const p=path[j],next=path[j+1]
    assert.ok(Math.abs(next.y-p.y)*2048/curve.getLength()<(i===8?.175:.13))
    const v=curve.getTangentAt(j/2048)
    for(const lane of [-9.45,-4,0,4,9.45]){
      const x=Math.floor((p.x-v.z*lane-left)/step)
      const z=Math.floor((p.z+v.x*lane-top)/step)
      const k=z*(cols+1)+x
      for(const corner of [k,k+1,k+cols+1,k+cols+2]){
        assert.ok(ys[corner]<p.y-.5, 'Terrain intersects asphalt '+i+' '+j)
      }
    }
  }
  checked++
}
assert.equal(checked,45)
console.log(checked,"elevation profiles passed")
const spaAt=d=>height(8,d/7004)
assert.ok(Math.abs(spaAt(1175)-spaAt(875)-40)<.01)
assert.ok(spaAt(981)-spaAt(980)>.169)
assert.ok(spaAt(875)<spaAt(840) && spaAt(875)<spaAt(910))
assert.ok(spaAt(1185)-spaAt(1175)<.2)
