import {streetAxes} from "./vall-crossings.mjs"
import {monacoProfile} from "./monaco.mjs"
import {monumentalBank} from "./venues.mjs"
import {readFileSync} from "node:fs"
import assert from "node:assert/strict"
import * as T from "three"
import {cornicheBank} from "./jeddah.mjs"
import {layouts} from "./tracks.mjs"
import {buildWalls,roadBands,touchesWall,section,kerb} from "./trackside.mjs"
import {frontOff,roadEdges} from "./steering.mjs"

assert.equal(monumentalBank(2490),-.24)
for(const d of [2200,2780])assert.equal(Math.abs(monumentalBank(d)),0)

for(const [id,file] of [[6,"monaco"],[44,"vall"],[20,"zandvoort"],[19,"hungaroring"],[27,"yas"],[25,"vegas"],[5,"madrid"],[23,"austin"],[12,"melbourne"],[13,"shanghai"],[14,"bahrain"],[11,"interlagos"],[18,"spielberg"],[24,"mexico"],[22,"singapore"],[9,"suzuka"],[10,"silverstone"],[15,"jeddah"],[17,"montreal"],[21,"baku"]]){
const profile=id===6?monacoProfile:JSON.parse(readFileSync(new URL("./"+file+".json",import.meta.url)))
const curve=new T.CatmullRomCurve3(layouts[id].map(([x,z])=>new T.Vector3(x,0,z)),true)
curve.arcLengthDivisions=3000
const length=curve.getLength(),n=Math.ceil(length/(id===20?2.5:2.8))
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
if(id===6){
  for(const s of [-1,1]){
    assert.equal(touchesWall(car(390,5.5*s),walls),true)
    assert.equal(touchesWall(car(390,4.7*s),walls),false)
  }
  continue
}
if(id===44){
  // Check low side roads and pavements as well as building corners.
  const surfaces=new Set([0x535363,0xd4b69d,0xc3b2a1])
  const axes=streetAxes(at)
  assert.equal(axes.filter(a=>a.major).length,13)
  assert.equal(axes.filter(a=>a.major&&a.d===2472).length,2)
  assert.equal(axes.filter(a=>!a.major).length,57)
  const sightlines=[]
  for(const a of axes)for(let i=12;i<=60;i+=2){
    for(const k of [-1,0,1])sightlines.push({
      x:a.p.x+i*Math.cos(a.yaw)+k*Math.sin(a.yaw),
      z:a.p.z-i*Math.sin(a.yaw)+k*Math.cos(a.yaw),d:a.d,i
    })
  }
  const fences=[]
  let surfaceCount=0
  const {vallScenery}=await import("./vall.mjs")
  const samples=curve.getSpacedPoints(Math.round(length))
  vallScenery({...ctx,path:curve.getSpacedPoints(2048),box(x,y,z,w,h,t,color,tilt,yaw=0){
    if(color===0x343d49&&h===.09)fences.push({x,z})
    const pavement=surfaces.has(color)
    if(pavement)surfaceCount++
    else if(h<5||y-h/2>2)return
    const c=Math.cos(yaw),s=Math.sin(yaw)
    if(!pavement&&w>2)for(const q of sightlines){
      const u=q.x-x,v=q.z-z
      if(Math.abs(u)+Math.abs(v)>w+t+2)continue
      assert.ok(Math.abs(u*c-v*s)>=w/2||Math.abs(u*s+v*c)>=t/2,
        "blocked street at "+q.d+" depth "+q.i)
    }
    for(let i=0;i<samples.length;i++){
      const u=samples[i].x-x,v=samples[i].z-z
      if(Math.abs(u)+Math.abs(v)>w+t+24)continue
      const dx=Math.max(0,Math.abs(u*c-v*s)-w/2)
      const dz=Math.max(0,Math.abs(u*s+v*c)-t/2)
      const clearance=pavement?9:section(profile,i).edge+.35
      assert.ok(Math.hypot(dx,dz)>clearance,"La Vall "+(pavement?"pavement":"building")+" at "+i)
    }
  }})
  assert.equal(surfaceCount,3*axes.length)
  // Fence the open left side on approach to Mestre Chapí. Keep the
  // continuous street frontage on Guzmán free of extra barriers.
  const fenced=(d,l)=>fences.some(f=>{
    const p=point(at(d),l)
    return Math.hypot(p.x-f.x,p.z-f.z)<2
  })
  assert.ok(fenced(2065,-7.2))
  assert.ok(!fenced(1780,-7.2))
  for(const f of fences)assert.ok(walls.segments.some(pair=>pair.some(({p,q})=>
    Math.hypot((p.x+q.x)/2-f.x,(p.z+q.z)/2-f.z)<.001)))
  // Andalusia is straight between the rounded junctions.
  for(let d=3260;d<=3740;d+=5)assert.ok(Math.abs(at(d).h-at(3500).h)<.0001)
  for(const d of [1780,2152,2370])for(const side of [-1,1]){
    const i=Math.round(d/walls.step),m=i*walls.step
    const facade=walls.segments[i][side<0?0:1].p
    const edge=section(profile,m).edge
    assert.ok(Math.abs(facade.distanceTo(at(m))-edge-.5)<1e-6)
    assert.equal(touchesWall(car(m,side*(edge-1.1)),walls),false)
    assert.equal(touchesWall(car(m,side*(edge-.4)),walls),true)
    assert.equal(kerb(profile,m,side),false)
  }
}
if([9,10,22,11,18,24,12,13,14,25,5,23,20,19,27,44].includes(id)){
  for(let d=0;d<length;d+=2)for(const l of [-4.4,4.4]){
    assert.equal(touchesWall(car(d,l),walls),false,file+" wall at "+d+" offset "+l)
  }
  const points=curve.getSpacedPoints(2048)
  for(let i=0;i<2048;i++)for(let j=i+70;j<Math.min(2048,i+2048-70);j++){
    if(id===9 && Math.abs(i*length/2048-2323)<80 && Math.abs(j*length/2048-4690)<80)continue
    assert.ok(points[i].distanceToSquared(points[j])>900,file+" overlap "+i+" "+j)
  }
  continue
}
if(id===15){
  assert.ok(Math.abs(length-6175)<1)
  assert.ok(Math.abs(Math.atan(cornicheBank(2400))*180/Math.PI-12)<.001)
  assert.equal(cornicheBank(2150),0)
  const points=curve.getSpacedPoints(3088)
  for(let i=0;i<points.length;i++){
    for(let j=i+80;j<Math.min(points.length,points.length+i-80);j++){
      assert.ok(points[i].distanceToSquared(points[j])>30**2,"Jeddah clearance "+i)
    }
  }
  for(const side of [-1,1]){
    for(let d=0;d<length;d+=2)assert.equal(touchesWall(car(d,side*5.4),walls),false,"lane "+d)
  }
  console.log("Jeddah OK",length,n)
  continue
}
if(id===21){
  // Both fences and the 14.6 m bridge supports must fit between the straights.
  const inbound=Array.from({length:501},(_,i)=>at(4500+i))
  for(let d=2000;d<=2430;d++){
    const p=at(d)
    assert.ok(inbound.every(q=>p.distanceToSquared(q)>30**2),"median too narrow at "+d)
  }
  assert.ok(Math.abs(length-6003)<1)

  for(const lap of [-1,0,1,2])for(const side of [-1,1]){
    const d=2627+lap*length
    assert.equal(touchesWall(car(d,side*1.5),walls),false)
    assert.equal(touchesWall(car(d,side*3),walls),true)
  }
  for(let d=2490;d<2820;d++){
    for(const side of [-1,1])assert.equal(touchesWall(car(d,side*2.2),walls),false,"contact "+d)
  }
  console.log("Baku OK",length,n)
  continue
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
}
