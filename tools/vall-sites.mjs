// Export only geometry used to reserve the course and handcrafted scenery.
import * as T from 'three'
import {readFileSync} from 'node:fs'
import {layouts} from '../tracks.mjs'
import {streetAxes} from '../vall-crossings.mjs'
import {houseFront,section} from '../trackside.mjs'
import {vallScenery} from '../vall.mjs'
import {roadEdges} from '../steering.mjs'
const profile=JSON.parse(readFileSync(new URL('../vall.json',import.meta.url)))
const curve=new T.CatmullRomCurve3(layouts[44].map(([x,z])=>new T.Vector3(x,0,z)),true)
curve.arcLengthDivisions=3000
const length=curve.getLength(),n=Math.ceil(length/2.8)
function at(d){
  const u=(d%length+length)%length/length
  const p=curve.getPointAt(u),v=curve.getTangentAt(u)
  p.h=Math.atan2(v.z,-v.x)
  return p
}
const point=(p,l,y=0)=>new T.Vector3(p.x-Math.sin(p.h)*l,y,p.z-Math.cos(p.h)*l)
const lots=[]
vallScenery({profile,at,point,n,length,path:curve.getSpacedPoints(2048),roadMesh:roadEdges(at,length,n),
  add(){},
  box(x,y,z,w,h,t,color,tilt,yaw=0){
    if(w>=3&&t>=3&&h>3&&y-h/2<1)lots.push([x,z,w,t,yaw])
  }})
console.error({reservedLots:lots.length})
const road=Array.from({length:Math.ceil(length)},(_,d)=>{
  const p=at(d),s=section(profile,d)
  const radius=houseFront(profile,d)?s.edge+1:Math.max(s.left,s.right)+1
  return [p.x,p.z,radius]
})
const streets=streetAxes(at).map(({p,yaw,width,length,major})=>[p.x,p.z,yaw,width,length,major])
console.log(JSON.stringify({road,streets,lots}))
