import * as T from "three"
import {buildWalls,signage,roadBands} from "./trackside.mjs"

const {cos,sin,PI}=Math
const teal=0x00b6ae,blue=0x194282,violet=0x7432ac,pink=0xf63890,white=0xf4f3f5
const glass=0x18416a,steel=0x303955
const accents=[teal,blue,violet,pink]

export function cornicheBank(d){
  const u=Math.min(1,Math.max(0,(Math.abs(d-2400)-61)/82))
  return Math.tan(PI/15*(1+cos(PI*u))/2)
}

// Illuminated trim, windows and direction markers share a single draw call.
export function trimLights(){
  const transforms=[],colors=[]
  const obj=new T.Object3D()
  function light(p,w,h,z,yaw,color,tilt=0){
    obj.position.copy(p)
    obj.rotation.set(0,yaw,tilt,"YXZ")
    obj.scale.set(w,h,z)
    obj.updateMatrix()
    transforms.push(obj.matrix.clone())
    colors.push(new T.Color(color))
  }
  function attach(world){
    const lights=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial(),colors.length)
    transforms.forEach((m,i)=>{
      lights.setMatrixAt(i,m)
      lights.setColorAt(i,colors[i])
    })
    world.add(lights)
  }
  return {light,attach}
}

function paddock({at,point,box},light){
  for(let d=-270;d<241;d+=15){
    const a=at(d)
    const block=(l,y,w,h,t,c)=>{
      const p=point(a,l,y)
      box(p.x,p.y,p.z,w,h,t,c,0,a.h)
    }
    block(24,5.1,15.2,11.3,14,white)
    block(16.9,2,13,4,.32,steel)
    block(16.8,7.8,15.2,4.6,.48,glass)
    block(22,11,15.6,.64,18,white)
    light(point(a,16.42,5),15.2,.3,.2,a.h,teal)
    light(point(a,12.9,11),15.2,.34,.18,a.h,0xc3ffff)
    // Sloping grandstand and staggered canopy on the opposite side.
    for(let j=0;j<10;j++)block(-16-j*1.35,1+j*.94,15.3,1.8,1.4,[blue,violet,teal,white][Math.floor(j/3)])
    block(-28,7,.45,14,.45,steel)
    block(-23,14,15.4,.6,19,white)
    light(point(a,-13.4,14),15.1,.38,.16,a.h,d%30?pink:teal)
    for(let j=0;j<6;j++){
      const p=point(a,-17-j*2,2.4+j*1.39)
      for(let k=-6;k<=6;k+=2){
        box(p.x+k*cos(a.h),p.y,p.z-k*sin(a.h),1.35,.8,.65,[white,pink,blue,teal][(k+6+j)%4],0,a.h)
      }
    }
  }
}

function coast({at,point,box,add,path,night},light){
  // The waterfront lies outside the long fast sweep towards the last turn.
  for(let d=4550;d<5480;d+=15){
    const a=at(d),p=point(a,104)
    box(p.x,p.y-.72,p.z,37,.55,180,night?0x125384:0x00a9cc,0,a.h)
    const quay=point(a,14)
    box(quay.x,quay.y,quay.z,16,.3,5,0xcfc7b0,0,a.h)
    light(point(a,16,.4),15.4,.16,.22,a.h,teal)
    if((d-4550)%60===0 && d<5370){
      const boat=point(a,41+10*sin(d))
      box(boat.x,boat.y+.1,boat.z,12,1.4,4,white,0,a.h)
      box(boat.x,boat.y+1.6,boat.z,7,1.8,3,glass,0,a.h)
      light(point(a,41+10*sin(d),2.6),7,.28,3.2,a.h,0xffe6bc)
      box(boat.x,boat.y+5,boat.z,.13,10,.13,white)
      add(new T.ConeGeometry(2.4,8,3),white,boat.x,boat.y+6,boat.z,0,a.h)
    }
  }
  // A low-poly waterfront pavilion with a turquoise dome and a lit minaret.
  const site=point(at(5510),83)
  const {x,z}=site
  add(new T.CylinderGeometry(56,58,1.5,24),night?0x125384:0x00a9cc,x,-1.2,z)
  box(x,2,z,39,4,30,white)
  box(x,8,z,26,10,20,0xffe9cf)
  add(new T.SphereGeometry(10,18,8,0,2*PI,0,PI/2),teal,x,13,z)
  for(let j=0;j<12;j++){
    const t=j*PI/6
    add(new T.CylinderGeometry(.6,.65,9,6),white,x+17*cos(t),8,z+13*sin(t))
  }
  for(const [y,r,h] of [[15,2.4,30],[30,3.4,2],[36,1.6,11]]){
    add(new T.CylinderGeometry(r*.87,r,h,10),white,x+18,y,z-12)
  }
  add(new T.ConeGeometry(2.4,8,10),teal,x+18,45,z-12)
  for(const y of [26,31,40])light(new T.Vector3(x+18,y,z-12),4.6,.65,4.6,0,0xffe3a9)
  for(let d=310;d<5780;d+=22){
    for(const s of [-1,1]){
      if(d>2220&&d<2570 || (s===1&&d>4550&&d<5480))continue
      const a=at(d),p=point(a,s*(17+2*sin(d)))
      if(path.some(q=>(q.x-p.x)**2+(q.z-p.z)**2<14**2))continue
      const h=7+2*sin(d*1.2)
      box(p.x,p.y+h/2-1,p.z,.46,h+3,.46,0x966344)
      for(let j=0;j<6;j++){
        const angle=j*PI/3
        add(new T.ConeGeometry(.91,4.7,4),j%2?0x219565:0x51b35c,
          p.x+1.8*cos(angle),p.y+h,p.z-1.8*sin(angle),-1.79,angle)
      }
    }
  }
  // Faceted hotels beyond the fences. Keep footprints clear of both legs.
  for(let d=100;d<6000;d+=72){
    const a=at(d),p=point(a,((d<4120||d>5540)?1:-1)*(65+28*sin(d)))
    if(path.some(q=>(q.x-p.x)**2+(q.z-p.z)**2<34**2))continue
    const h=29+20*sin(d*.56)
    box(p.x,p.y+h/2-3,p.z,22,h+6,21,0x264470,0,a.h)
    for(let j=3;j<h;j+=4){
      const q=p.clone();q.y+=j
      if(night)light(q,22.2,.75,21.2,a.h,j%3?0x4c81be:0xffd691)
      else box(q.x,q.y,q.z,22.2,1,21.2,0xa9d7ea,0,a.h)
    }
    const crown=p.clone();crown.y+=h
    light(crown,22.5,.9,21.5,a.h,d%5?teal:pink)
  }
}

export function jeddahScenery(ctx){
  const {at,point,box}=ctx
  const trim=trimLights()
  const walls=buildWalls({...ctx,paint:(d,s)=>{
    if(d>2290&&d<2510||d>5460&&d<5610)return d%15<7.5?white:blue
    return accents[Math.floor(d/48+(s>0?2:0))%4]
  }})
  const signs=signage(ctx)
  for(let d=-5;d>=-90;d-=4){
    const a=at(d),lane=((d+5)%8===0?-1:1)*2.6
    const p=point(a,lane,.035)
    box(p.x,p.y,p.z,.16,.02,2.75,white,0,a.h)
    for(const s of [-1,1]){
      const q=point(at(d-.72),lane+s*1.35,.04)
      box(q.x,q.y,q.z,1.56,.02,.13,white,0,a.h)
    }
  }
  for(const [i,pair] of walls.segments.entries()){
    const d=i*walls.step
    if(d<2240||d>2540)continue
    const {p,q}=pair[1]
    trim.light(p.clone().lerp(q,.5).add(new T.Vector3(0,1.26,0)),p.distanceTo(q)+.06,.14,.29,Math.atan2(p.z-q.z,q.x-p.x),i%16<8?pink:teal)
  }
  paddock(ctx,trim.light)
  coast(ctx,trim.light)
  for(const [d,side] of [[443,1],[505,-1],[960,1],[1560,-1],[2350,1],[2400,1],[2450,1],[3040,-1],[4245,1],[5510,1],[5550,1]]){
    for(let k=-1;k<=1;k++){
      const row=walls.segments[Math.round((d+k*7)/walls.step)][side>0?1:0]
      const p=row.p,q=row.q
      const h=Math.atan2(q.z-p.z,p.x-q.x)
      const x=p.x+.13*side*sin(h),z=p.z+.13*side*cos(h)
      box(x,p.y+2.35,z,2.6,2.1,.16,0x101535,0,h)
      for(const s of [-1,1]){
        const v=new T.Vector3(x+.1*side*sin(h),p.y+2.35+.37*s,z+.1*side*cos(h))
        trim.light(v,1.21,.26,.12,h,0xffdf42,s*.74)
      }
    }
  }
  const road=roadBands({...ctx,runoff:d=>d>2230&&d<2550?0x7051a9:0x048e99})
  return {walls,road,attach(world){signs.attach(world);trim.attach(world)}}
}
