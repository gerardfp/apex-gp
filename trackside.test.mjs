import {readFileSync} from "node:fs"
import assert from "node:assert/strict"
import * as T from "three"
import {layouts} from "./tracks.mjs"
import {buildWalls,roadBands,touchesWall,section,kerb} from "./trackside.mjs"
import {frontOff,roadEdges} from "./steering.mjs"

const profile=JSON.parse(readFileSync(new URL("./montreal.json",import.meta.url)))
const curve=new T.CatmullRomCurve3(layouts[17].map(([x,z])=>new T.Vector3(x,0,z)),true)
curve.arcLengthDivisions=3000
const length=curve.getLength(),n=Math.ceil(length/2.8)
function at(d){
  const u=(d%length+length)%length/length
  const p=curve.getPointAt(u),v=curve.getTangentAt(u)
  p.h=Math.atan2(v.z,-v.x)
  return p
}
const point=(p,l,y=0)=>new T.Vector3(p.x-Math.sin(p.h)*l,y,p.z-Math.cos(p.h)*l)
const car=(d,l)=>({...point(at(d),l),h:at(d).h,d,l})
const roadMesh=roadEdges(at,length,n)
const ctx={profile,at,point,n,length,roadMesh,add:()=>{},box:()=>{},paint:()=>0,runoff:()=>0}
const walls=buildWalls(ctx),road=roadBands(ctx)
for(let i=0;i<n;i++)road.segment(i,at(i*length/n),at((i+1)*length/n),0)
for(let d=0;d<length;d++){
  assert.equal(touchesWall(car(d,0),walls),false,"wall at "+d)
  assert.equal(frontOff(car(d,0),roadMesh),false,"gap at "+d)
}
for(const lap of [-1,0,1,2]){
  const d=4178+lap*length
  assert.equal(touchesWall(car(d,7.7),walls),false)
  assert.equal(touchesWall(car(d,7.95),walls),true)
  assert.equal(frontOff(car(d,7.7),roadMesh),false)
}
assert.equal(kerb(profile,4108,1),true)
assert.equal(kerb(profile,4134,-1),true)
assert.equal(section(profile,4180).right,9.1)
assert.equal(frontOff(car(3500,9.35),roadMesh),true)
console.log("Montreal OK",length,n)
