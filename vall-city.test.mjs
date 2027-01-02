import assert from "node:assert/strict"
import {readFileSync} from "node:fs"
import * as T from "three"
import {layouts} from "./tracks.mjs"
import {cityBlocks} from "./vall-city.mjs"
import {streetAxes} from "./vall-crossings.mjs"
import {section} from "./trackside.mjs"
import buildings from "./vall-buildings.json" with {type:"json"}

const profile=JSON.parse(readFileSync(new URL("./vall.json",import.meta.url)))
const curve=new T.CatmullRomCurve3(layouts[44].map(([x,z])=>new T.Vector3(x,0,z)),true)
curve.arcLengthDivisions=3000
const length=curve.getLength()
function at(d){
  const u=d/length,p=curve.getPointAt(u),v=curve.getTangentAt(u)
  p.h=Math.atan2(v.z,-v.x)
  return p
}

// Test the actual data, including the final decimetre rounding.
const samples=[]
for(let d=0;d<length;d++)samples.push({...at(d),d,r:section(profile,d).edge+.6})
for(const a of streetAxes(at))for(let i=10;i<=a.length;i++){
  samples.push({x:a.p.x+i*Math.cos(a.yaw),z:a.p.z-i*Math.sin(a.yaw),d:a.d,r:a.width+.5})
}
const grid=new Map()
for(const p of samples){
  const key=Math.floor(p.x/32)+1000*Math.floor(p.z/32)
  if(!grid.has(key))grid.set(key,[])
  grid.get(key).push(p)
}
assert.ok(buildings.length>1500)
for(const [d,floors,flags,...ring] of buildings){
  assert.ok(d<length&&floors>0&&ring.length>=6&&ring.length%2===0)
  for(let i=0;i<ring.length;i+=2){
    const j=(i+2)%ring.length,x=ring[i]/10,z=ring[i+1]/10,u=ring[j]/10,v=ring[j+1]/10
    const dx=u-x,dz=v-z,len=dx*dx+dz*dz
    assert.ok(len>0)
    for(let a=Math.floor((Math.min(x,u)-10)/32);a<=(Math.max(x,u)+10)/32;a++)
      for(let b=Math.floor((Math.min(z,v)-10)/32);b<=(Math.max(z,v)+10)/32;b++)
        for(const p of grid.get(a+b*1000)||[]){
          const t=Math.max(0,Math.min(1,((p.x-x)*dx+(p.z-z)*dz)/len))
          assert.ok(Math.hypot(p.x-x-t*dx,p.z-z-t*dz)>p.r,'Building at '+d+' blocks '+p.d)
        }
  }
}
const world=new T.Group()
cityBlocks({at,night:true},[])(world)
assert.ok(world.children.length>0&&world.children.length<=33)
let triangles=0
for(const {geometry:g} of world.children){
  g.computeBoundingSphere()
  assert.ok(Number.isFinite(g.boundingSphere.radius))
  assert.equal(g.attributes.color.count,g.attributes.position.count)
  assert.ok(g.index.array.every(i=>i<g.attributes.position.count))
  triangles+=g.index.count/3
}
console.log(buildings.length,'buildings',world.children.length,'batches',triangles,'triangles in total')
