import * as T from "three"
import {vallPoint} from "./vall-layout.mjs"
import {streets as sideStreets,opening,blocks,continuations} from "./vall-streets.mjs"
import {houseFront,section} from "./trackside.mjs"
import {streetAxes,streetMouths,obstructs} from "./vall-crossings.mjs"
import {venue} from "./venues.mjs"

const stone=0xe0b57c,cream=0xffedcd,tile=0xbe5033,teal=0x007967,blue=0x1758a6
const {PI,sin,cos}=Math

// Fixed local axes keep balconies and openings aligned even on curved blocks.
// x runs along the frontage and positive z points out into the street.
function frontage({box,light},p,yaw){
  const pos=(x,y,z)=>new T.Vector3(p.x+x*cos(yaw)+z*sin(yaw),p.y+y,p.z-x*sin(yaw)+z*cos(yaw))
  function part(x,y,z,w,h,t,color,angle=0){
    const q=pos(x,y,z)
    box(q.x,q.y,q.z,w,h,t,color,angle,yaw)
  }
  const detail=(x,y,z,w,h,t,color,angle=0)=>light(pos(x,y,z),w,h,t,yaw,color,angle)
  return {part,detail,pos}
}

// Lay out whole rows between intersections. The orientation belongs to
// the block, independently of the rounded line driven through the turn.
function streetHouses(kit){
  const fronts=[]
  const plaster=[0xfff3db,0xd18c60,0xecc379,0xf4debc,0xc0d9e8,0xfffcf4,0xe3aa93]
  function row(start,end,s,p,q){
    const dx=q.x-p.x,dz=q.z-p.z
    const yaw=Math.atan2(-dz,dx)+(s>0?PI:0)
    const count=Math.max(1,Math.round(Math.hypot(dx,dz)/9))
    const w=Math.hypot(dx,dz)/count
    for(let i=0;i<count;i++){
      const n=start+i+(s>0?5:0)
      const t=(i+.5)/count,d=start+(end-start)*t
      const center=p.clone().lerp(q,t)
      center.y=kit.at(d).y
      const front=frontage(kit,center,yaw)
      if(obstructs(kit.axes,front.pos(0,0,-5),yaw,w,10))continue
      if(!(d>2348&&d<2400&&s<0))fronts.push({center,w,c:cos(yaw),s:sin(yaw)})
      const {part,detail}=front
      // The right side of Mestre Chapí is a single high enclosure.
      if(start===2112&&s>0){
        part(0,.35,-.28,w+.08,6.1,.55,0xf6f0de)
        part(0,4.35,-.28,w+.08,1.95,.55,0xb4a38b)
        part(0,5.34,-.28,w+.1,.16,.68,0x806f60)
        if(i%3===1){
          const q=front.pos(0,5,-3)
          kit.add(new T.DodecahedronGeometry(3),0x466731,q.x,q.y,q.z)
        }
        continue
      }
      // Weathered workshops, with high barred windows just before the turn.
      if(start===2070||start===2150){
        const sand=start===2070
        part(0,2.4,-5,w+.08,10,10,sand?0xbfa07b:0xeee7d9)
        part(0,7.42,-5,w+.15,.28,10.45,tile)
        part(0,.3,.04,w,.85,.1,0xab9a84)
        if(!sand){
          part(0,1.62,.08,w*.65,3.38,.14,i%2?0x8fa39e:0x905344)
          for(let k=-3;k<=3;k++)detail(k*w*.08,1.62,.17,.045,3.25,.04,0x515e5c)
        }
        for(const y of sand?[2.25,5.75]:[5.75]){
          detail(0,y,.07,w*.69,1.38,.15,0x394449)
          detail(0,y-.76,.13,w*.73,.18,.3,cream)
          for(let k=-5;k<=5;k++)detail(k*w*.06,y,.19,.075,1.45,.09,0xd7ccb9)
        }
        continue
      }
      const shops=start===5090||start===5047||start===5121
      const corner=start===2295||start===2273
      const brick=start===2303||start===2460
      const floors=shops?3:brick?2:n%3===0?2:1,h=3.45+3*floors
      if(d>2348&&d<2400&&s<0){
        part(0,1.1,-3.6,w+.12,3,.42,0xd4b68f)
        part(0,1.5,-3.3,w,.38,.16,0x2a5942)
        part(0,2,-1.8,.28,5,.3,0x8e704f)
        const tree=frontage(kit,center,yaw).pos(0,4.7,-1.8)
        kit.add(new T.DodecahedronGeometry(2.4),0x518537,tree.x,tree.y,tree.z)
        continue
      }
      const color=corner?0xffe6bb:brick?0xc47752:shops?0xe0a47d:
        start===2192?0xf0c277:start===2041&&s>0?0xd4ac84:
        d>1495&&d<2040?[0xf6d8b7,0xb85e50,0xe29b74,0xa74740,0xdebe79,0xfff0d7,0xc18a6c][n%7]:plaster[n%7]
      const trim=n%5?cream:blue,iron=0x343940
      part(0,h/2-1,-5,w+.04,h+2,10,color)
      part(0,h,-5,w+.12,.29,10.6,n%3?trim:tile)
      if(shops||start===2303){
        detail(0,1.42,.05,w-.4,3.14,.12,0x324855)
        for(const k of [-1,0,1])detail(k*(w-.5)/2,1.49,.18,.23,3.28,.25,cream)
        const canopy=start===2303?blue:i%2?0xc24432:0xf6e6c6
        detail(0,3.06,.46,w,.18,1,canopy)
        detail(0,2.89,.94,w,.39,.09,canopy)
        if(start===2303&&i===1){
          part(0,3.64,1,.22,1.04,2,cream)
          part(0,3.64,1,.26,.81,1.76,blue)
        }
      }else{
        detail(0,.29,.02,w,.94,.06,0x998477)
        detail(-w*.26,1.29,.06,Math.min(1.7,w*.34),2.72,.09,n%2?0x683e2e:0x274745)
        detail(w*.19,1.26,.06,w*.47,2.66,.08,n%3?0x83796f:0x565960)
        detail(w*.19,2.67,.09,w*.5,.17,.16,trim)
      }
      if(start===2041&&s>0){
        for(let k=-5;k<=5;k++)detail(k*w/12,1.45,.15,.035,3,.04,0x94684c)
        for(let k=1;k<=5;k++)detail(0,.53*k,.15,w,.035,.04,0x94684c)
      }
      if(corner||brick||shops){
        detail(0,3.36,.34,w,.19,.81,cream)
        detail(0,4.16,.71,w,.1,.09,iron)
        for(let k=-4;k<=4;k++)detail(k*w/9,3.76,.71,.06,.8,.07,iron)
      }
      if(d<2040&&n%3!==1){
        // Long, shallow iron balconies and slatted garage shutters on Guzmán.
        detail(0,3.45,.42,w*.91,.2,.91,color)
        detail(0,4.33,.84,w*.91,.09,.09,iron)
        for(let j=-5;j<=5;j++)detail(j*w*.09,3.9,.84,.055,.86,.06,iron)
        for(let j=1;j<6;j++)detail(w*.19,j*.41,.12,w*.47,.035,.04,iron)
      }
      const bays=Math.max(1,Math.floor(w/2.5))
      for(let j=0;j<floors;j++)for(let k=0;k<bays;k++){
        const x=w*((k+.5)/bays-.5),y=4.75+3*j
        detail(x,y,.06,1.48,1.94,.09,trim)
        detail(x,y,.13,1.24,1.75,.08,(n+k+j)%4?0x344452:0xc2aa8c)
        if(corner||brick||shops||d<2040||j||k!==Math.floor(bays/2)||w<4||n%3===1)continue
        detail(x,3.55,.31,2.25,.18,.72,cream)
        detail(x,4.36,.63,2.25,.08,.08,iron)
        for(const t of [-1,0,1])detail(x+t,3.98,.63,.07,.8,.07,iron)
      }
      // The end houses expose a second elevation to the intersecting street.
      for(const endSide of [-1,1]){
        if(i!==(endSide===s?0:count-1))continue
        const x=endSide*(w/2+.06)
        detail(x,.42,-5,.14,1.1,10,0x998477)
        for(const z of [-2,-5,-8]){
          detail(x,1.86,z,.16,1.7,1.36,0x495861)
          for(let j=0;j<floors;j++){
            detail(x,4.75+3*j,z,.16,1.88,1.48,0x344452)
            detail(x,3.8+3*j,z,.34,.15,1.78,trim)
          }
        }
      }
    }
  }
  // Straight blocks of Guzmán, separated at Estrella, Buenos Aires,
  // Calvari, General Picazo, La Unió and Concòrdia.
  for(const s of [-1,1]){
    const limits=[1494,1621,1736,1824-s*3,...(s>0?[1857]:[]),1884,2036]
    for(let i=1;i<limits.length;i++){
      const a=limits[i-1]+5,b=limits[i]-5
      const edge=d=>kit.point(kit.at(d),s*(section(kit.profile,d).edge+.65))
      // Move the entire row out to clear the widest point of the spline.
      const p=edge(a),q=edge(b)
      const normal=new T.Vector3(p.z-q.z,0,q.x-p.x).normalize().multiplyScalar(s)
      let setback=0
      for(let d=a;d<b;d+=2)setback=Math.max(setback,edge(d).sub(p).dot(normal))
      p.addScaledVector(normal,setback)
      q.addScaledVector(normal,setback)
      row(a,b,s,p,q)
    }
  }
  function local(x,z){
    const [east,south]=vallPoint(x,z)
    return new T.Vector3(east,0,south)
  }
  for(const [a,b,s,x,z,u,v] of blocks)row(a,b,s,local(x,z),local(u,v))
  fenceOpenings(kit,fronts)
}

// Use the collision boundary itself, including on the rounded corners
// where the straight rows of houses recede from the racing surface.
function fenceOpenings({walls,profile,box,inStreet},fronts){
  const closed=(x,z)=>fronts.some(f=>{
    const u=x-f.center.x,v=z-f.center.z
    return Math.abs(u*f.s+v*f.c)<2.8 && Math.abs(u*f.c-v*f.s)<f.w/2+.24
  })
  const steel=0x343d49
  walls.segments.forEach((pair,i)=>{
    const d=(i+.5)*walls.step
    const narrow=houseFront(profile,d)
    for(const {p,q} of pair){
      const x=(p.x+q.x)/2,z=(p.z+q.z)/2,y=(p.y+q.y)/2
      if(narrow?closed(x,z):!inStreet({x,z},.55))continue
      const dx=q.x-p.x,dz=q.z-p.z,dy=q.y-p.y
      const yaw=Math.atan2(-dz,dx),tilt=Math.atan2(dy,Math.hypot(dx,dz))
      const rail=(h,height,t,color)=>box(x,y+h,z,Math.hypot(dx,dy,dz)+.02,height,t,color,tilt,yaw)
      if(narrow)rail(.27,.58,.24,i%2?0xf9f3dc:0xbd3941)
      rail(.66,.068,.09,steel)
      rail(1.09,.09,.11,steel)
      for(const r of [p,q])box(r.x,r.y+.73,r.z,.09,.79,.09,steel,0,yaw)
    }
  })
}

// Reserve the racing surface and kerbs at BOTH ends of a transverse
// street. Project nearby track samples onto its local X axis and subtract
// their clearance intervals. A return bend can cut off the far end too.
function streetSpan(path,origin,yaw,halfWidth,length){
  const c=cos(yaw),s=sin(yaw),blocked=[]
  // Samples are 2.65 m apart. This leaves over 9 m between samples.
  const radius=9.35
  for(const p of path){
    const dx=p.x-origin.x,dz=p.z-origin.z
    const lateral=Math.max(0,Math.abs(dx*s+dz*c)-halfWidth)
    if(lateral>=radius)continue
    const x=dx*c-dz*s,r=Math.sqrt(radius*radius-lateral*lateral)
    if(x+r>0&&x-r<length)blocked.push([x-r,x+r])
  }
  let start=0
  for(const [a,b] of blocked.sort((u,v)=>u[0]-v[0])){
    if(a>start+3)return [start,a]
    start=Math.max(start,b)
  }
  return [start,length]
}

// The street continues past the turn even when the circuit does not.
function turnBoards(kit){
  const placed=new Set()
  for(const {major,d,side} of kit.axes){
    if(!major||placed.has(d))continue
    placed.add(d)
    const sec=section(kit.profile,d)
    const offset=Math.max(sec.edge+1.6,side<0?sec.left:sec.right)
    const p=kit.point(kit.at(d),side*offset)
    const {part}=frontage(kit,p,kit.at(d-27).h+PI/2)
    part(0,1.16,0,2.4,.94,.13,0x151d2b)
    for(const x of [-.54,.54]){
      part(x,.36,0,.1,.86,.12,0x484d54)
      for(const k of [-1,1])part(x,1.16+k*.17,.1,.57,.15,.07,0xffcc18,side*k*.72)
    }
  }
}

function crossStreets(kit,terrain){
  for(const [d,x,z,u,v] of continuations){
    const [east,south]=vallPoint(x,z),[ex,sz]=vallPoint(x+u,z+v)
    const p=new T.Vector3(east,kit.at(d).y,south)
    const yaw=Math.atan2(south-sz,ex-east)
    const {part,pos}=frontage(kit,p,yaw)
    for(let i=12;i<=72;i+=12)terrain.push(pos(i,0,0))
    // Origins use the true junction, sometimes beyond the rounded corner.
    const [first,last]=streetSpan(kit.path,pos(-32,0,0),yaw,7.05,106)
    const start=first-32,end=last-32
    const mid=(start+end)/2
    if(end<=start)continue
    part(mid,-.55,0,end-start,1.1,10,0x535363)
    for(let i=Math.max(start+8,15);i<end-2;i+=8)part(i,.028,0,3,.035,.16,0xe6e1d4)
    for(let i=-4;i<=4;i++)part(Math.max(9,start+4),.088,i,2.4,.03,.48,0xece7dd)
    for(const s of [-1,1]){
      part(mid,-.51,s*6,end-start,1.2,2.1,0xc3b2a1)
      for(let j=0;j<4;j++){
        const q=pos(14+j*17,0,s*13)
        if(!kit.clear(q,18)||obstructs(kit.axes,q,yaw,17,12))continue
        const house=frontage(kit,q,yaw+(s>0?PI:0))
        if(d===1005){
          house.part(0,.1,5.5,17,3,.6,0xfff6df)
          house.part(0,2,4.9,17,1.6,1.7,0x567839)
          if(j%2){
            house.part(0,1.5,-1,12,7,9,cream)
            for(const k of [-1,1])house.part(k*3.1,5.9,-1,6.8,.4,10,tile,-k*.32)
          }
          continue
        }
        const h=7+3*((d+j+s)%3)
        house.part(0,h/2-2,0,17,h+4,12,[cream,0xe29d74,0xc0d0d5,0xf5c587][(d+j+s)%4])
        house.detail(0,h,0,17.4,.37,12.5,tile)
        for(let y=1.6;y<h;y+=3){
          for(const z of [-4,0,4])house.detail(s*8.56,y,z,.17,2,1.8,0x354956)
          for(const k of [-6,-2,2,6])house.detail(k,y,6.08,1.9,2,.18,0x3e5164)
          house.detail(0,y-1.1,6.16,16.9,.18,.46,cream)
        }
      }
    }
    if(d===1005)continue
    // A recessed city block closes the view down the side street.
    const q=pos(86,0,0)
    if(!kit.clear(q,32)||obstructs(kit.axes,q,yaw-PI/2,49,14))continue
    const back=frontage(kit,q,yaw-PI/2)
    // Vary the skyline seen straight ahead through the turn.
    for(const k of [-1,0,1]){
      const x=k*16,levels=2+(d+k)%3+(d===5102?1:0),h=levels*3.1+.6
      const color=[0xe8c384,0xe3aa93,0xffeed3,0xbc7752][(d+k)%4]
      back.part(x,(h-5)/2,0,16,h+5,14,color)
      back.detail(x,h,0,16.3,.33,14.4,tile)
      for(let j=0;j<levels;j++){
        const y=1.53+3.1*j
        for(const lane of [-5,0,5])back.detail(x+lane,y,7.09,j?2.1:3.75,j?1.92:2.91,.24,0x394550)
        if(j)back.detail(x,y-1.08,7.3,14,.22,.85,cream)
      }
    }
  }
}

function junctions(kit,terrain){
  const {at,point,clear}=kit
  for(const [d,s,k] of sideStreets){
    const a=at(d)
    const yaw=a.h+Math.atan2(s,-k)
    const {part,detail,pos}=frontage(kit,a,yaw)
    for(let i=24;i<=64;i+=10)terrain.push(pos(i,0,0))
    const [start,end]=streetSpan(kit.path,a,yaw,5.325,64)
    if(end<=start)continue
    const mid=(start+end)/2
    part(mid,-.32,0,end-start,.72,7.6,0x535363)
    for(const side of [-1,1]){
      part(mid,-.27,side*4.55,end-start,.72,1.55,0xd4b69d)
      for(const x of [25,41,57]){
        // The bank occupies the first plot on the plaza side of Xacó.
        if(d===4770&&s===1&&side===-1&&x===25)continue
        const q=pos(x,0,side*10)
        if(!clear(q,21)||obstructs(kit.axes,q,yaw,16,9))continue
        const row=frontage(kit,q,yaw+(side>0?PI:0))
        const h=7+3*((d+x+side)%3)
        row.part(0,h/2-2,0,16,h+4,9,[cream,0xe29d74,0xc0d0d5,0xf5c587][(d+Math.ceil(x/8)+side)%4])
        row.detail(0,h,0,16.3,.4,9.5,tile)
        row.detail(0,1.28,4.59,6,2.7,.2,0x615753)
        for(let y=4.8;y<h;y+=3){
          for(const u of [-5,0,5])row.detail(u,y,4.59,2.2,1.9,.2,0x384a57)
          row.detail(0,y-1.1,4.8,15.9,.22,.78,cream)
        }
      }
    }
    if(end-start>4)for(let i=-3;i<=3;i++)detail(start+3,.055,i,2,.03,.48,0xece7dd)
  }
}

// Sant Josep sits above the CV-230 cutting. Extend the existing walls
// down through the lower verge without moving the roof or adding faces.
const cuttingDepth=20

function houses(kit){
  const {at,point,clear,night}=kit
  const plaster=[0xfff3db,0xd18c60,0xecc379,0xf4debc,0xc0d9e8,0xfffcf4,0xe3aa93]
  const iron=0x32353c
  for(const s of [-1,1]){
    let index=0
    // Distances wrap through the start line on Sud-oest.
    for(let d=1100;d<5842;){
      const paseo=d>5142
      const avenue=paseo||d>3782||d>2480&&d<2670
      const w=avenue?16:8+(index*7)%5
      const n=index+++(s<0?3:0)
      const mid=d+w/2
      d+=w+(n%9===0?5:.05)
      const inRange=(start,end)=>mid>=start&&mid<end
      if(inRange(1497,2534)||inRange(5044,5172)||inRange(4672,5012)||inRange(3512,3922)||inRange(2940,3060)||inRange(1350,1490))continue
      if(s>0&&(inRange(1120,1190)||inRange(1270,1570)||inRange(2110,2280)||
          inRange(2670,3200)||inRange(4062,4372)))continue
      if(s<0&&(inRange(1180,1330)||inRange(1970,2060)||inRange(2750,3170)||inRange(3200,3260)))continue
      if(inRange(3280,3348))continue
      const a=at(mid),offset=paseo&&s<0?33:avenue?20:17.2
      if(opening(mid,s,offset,w/2-.6))continue
      const p=point(a,s*offset)
      if(!clear(p,Math.hypot(w/2,6.65)+8.15)||obstructs(kit.axes,p,a.h,w,11))continue
      const {part,detail}=frontage(kit,p,a.h+(s<0?PI:0))
      // Whitewashed townhouses with indigo surrounds, inspired by Casa Azul.
      if(!avenue&&n%19===2&&mid>1580&&mid<2490){
        part(0,2,0,w,10,11,0xfffaeb)
        part(0,7,0,w+.55,.4,12,tile)
        detail(0,.62,5.55,w,1.24,.15,blue)
        for(const x of [-w*.32,0,w*.32]){
          detail(x,4.85,5.61,1.74,2.52,.23,blue)
          detail(x,4.85,5.76,1.41,2.24,.15,x===0?0x62402c:0x294364)
          detail(x,1.37,5.65,1.94,2.75,.3,blue)
          detail(x,1.37,5.84,1.58,2.53,.1,0x67412d)
        }
        for(let i=0;i<9;i++){
          const t=PI*(i+.5)/9
          detail(.84*cos(t),2.72+.84*sin(t),5.72,.24,.35,.3,blue,t)
        }
        detail(0,3.55,6.1,3.8,.25,1.4,cream)
        detail(0,4.4,6.75,3.8,.11,.11,iron)
        for(let i=-4;i<=4;i++)detail(.44*i,4,6.75,.07,.8,.07,iron)
        continue
      }
      const floors=inRange(1490,1550)?4:avenue?(mid>3892&&mid<4472?1+n%5:3+n%3):1+n%2
      const facade=inRange(1490,1550)?0x96a96e:inRange(2090,2150)&&s<0?0x9b4850:
        inRange(2300,2370)&&s<0?0x5671ba:paseo?[0xeead92,0xffd69f,0xe7be96,0xffefcf][n%4]:plaster[n%7]
      const h=3.6+floors*3.1,accent=n%5===0?blue:0x9b6b46
      const depth=inRange(1100,1350)?cuttingDepth:4
      part(0,(h-depth)/2,0,w,h+depth,11,facade)
      part(0,h,0,w+.4,.38,11.8,n%3?cream:tile)
      if(n%3===0){
        part(w*.2,h+.9,0,w*.45,1.8,5,cream)
        part(w*.2,h+1.9,0,w*.5,.25,5.4,tile)
      }
      detail(0,.5,5.55,w,1,.15,n%5?0x998477:blue)
      const bays=avenue?4:3
      for(let j=0;j<floors;j++){
        const y=4.8+j*3.1
        for(let i=0;i<bays;i++){
          const x=w*((i+.5)/bays-.5),shut=(i+n+j*2)%4===0
          const balcony=!shut&&(avenue?i%2===0:i===1&&j===0)
          detail(x,y,5.58,1.65,balcony?2.45:1.75,.16,shut?0xb7aa94:night&&(i+j+n)%3?0xffdb94:0x273440)
          detail(x,y+.99,5.7,1.95,.19,.28,n%5?0xf9e7ce:blue)
          if(!balcony)continue
          detail(x,y-1.24,6,2.85,.21,1.15,cream)
          detail(x,y-.49,6.54,2.85,.1,.1,iron)
          for(const k of [-1,0,1])detail(x+1.34*k,y-.86,6.54,.08,.8,.09,iron)
        }
      }
      if(avenue&&n%3!==1&&(!paseo||n%4===0)){
        detail(0,1.45,5.62,w-2,2.9,.2,0x263e48)
        detail(0,3.05,6.35,w-1,.42,1.85,n%2?teal:tile)
        for(const x of [-4,0,4])detail(x,1.4,5.8,.18,2.8,.16,cream)
      }else{
        detail(-w*.24,1.5,5.65,2.1,3,.25,0x67412d)
        detail(w*.19,1.38,5.68,w*.39,2.75,.25,n%2?0xa3978a:0x5b5750)
        detail(-w*.24,3.1,5.75,2.6,.24,.45,accent)
      }
    }
  }
}

function streets({at,point,block,light,clear,box,add,trees,axes}){
  const stucco=[0xf1ba83,0xffe8c1,0xe29b81,0xf5cd8c,0xa9d0c3,0xf3dbbf]
  for(const s of [-1,1]){
    trees(s>0?675:475,755,s,16)
    trees(2700,3070,s,26)
  }
  // Lower blocks behind the first row keep the town visible at junctions.
  for(let d=1500;d<5162;d+=32)for(const s of [-1,1]){
    if(opening(d,s,49,15))continue
    if(d>4882&&d<5172||d>2010&&d<2534)continue
    if(s===1&&(d<1750||d>3992&&d<4492||d>4642&&d<4902))continue
    if(!clear(point(at(d),s*49),36)||obstructs(axes,point(at(d),s*49),at(d).h,31,21))continue
    const h=10+5*sin(d)
    block(d,s*49,h/2-3,31,h+6,21,stucco[d%5])
    block(d,s*49,h,32,.65,22,tile)
    for(let i=3;i<h;i+=3)block(d,s*38,i,27,1.3,.55,0x596572)
  }
  // Lower roofline beneath the bell tower, leaving an open view from Cor de Jesús.
  for(let d=4032;d<4482;d+=19){
    if(opening(d,1,38,9)||obstructs(axes,point(at(d),38),at(d).h,19,17))continue
    const h=7+2*sin(d)
    block(d,38,h/2-2,19,h+4,16,stucco[d%6])
    block(d,38,h,19.5,.7,17,tile)
    block(d,29.9,4,13,1.8,.4,0x405566)
  }

  trees(1340,1480,-1,23)
  // Layer the banks of Aigualit with coarse bushes behind the masonry.
  for(let d=1230;d<1650;d+=9){
    const a=at(d)
    for(const l of [18,43,66]){
      const p=point(a,l+2*sin(d))
      if(!clear(p,15))continue
      const r=l===18?1.9:4+2*sin(d)
      add(new T.IcosahedronGeometry(r,0),d%2?0x718639:0x537043,p.x,p.y+r*.48,p.z)
    }
  }
  // Keep the skyline on the town side of Aigualit. The opposite bank
  // is the open ravine visible from the CV-230, not another urban block.
  for(let d=1350;d<1620;d+=17){
    const p=point(at(d),-93)
    if(!clear(p,30)||obstructs(axes,p,at(d).h,18,18))continue
    const h=14+5*cos(d)
    block(d,-93,(h-cuttingDepth)/2,18,h+cuttingDepth,18,stucco[d%6])
    block(d,-93,h,18.3,.52,18.5,tile)
    for(let y=3;y<h-1;y+=3.5)for(const x of [-6,0,6]){
      const window=point(at(d),-83.91,y)
      window.x+=x*cos(at(d).h)
      window.z-=x*sin(at(d).h)
      light(window,2.2,1.7,.24,at(d).h,0x535f64)
    }
  }
  // Orange groves on the western approach and a broken mountain skyline.
  for(let d=540;d<1100;d+=18){
    const a=at(d),p=point(a,-26)
    if(!clear(p,20)||axes.some(a=>a.contains(p,3)))continue
    box(p.x,p.y,p.z,.6,6,.6,0x725135)
    add(new T.DodecahedronGeometry(3.4),0x448033,p.x,p.y+4,p.z)
    for(let i=0;i<9;i++){
      const q=p.clone(),t=i*2.4
      q.x+=3*cos(t);q.z+=3*sin(t);q.y+=4+sin(i)
      light(q,.46,.48,.46,t,0xff9a0a)
    }
  }
  for(let i=0;i<19;i++){
    const x=-1070+100*sin(i*7),z=460-116*i
    if(!clear({x,z},205))continue
    add(new T.IcosahedronGeometry(1,0).scale(184,115+65*sin(i*4),197),
      i%2?0x597558:0x718359,x,-37,z)
  }
}

function aqueduct(kit){
  const a=kit.at(1405),p=kit.point(a,28)
  const {part,detail}=frontage(kit,p,a.h)
  const masonry=[0x9c6f54,0xad8065,0xb38a70,0x966650]
  // Two circular segments meet in a point. Fill the spandrels above the opening.
  for(let i=-4;i<=4;i++){
    const x=i*13
    part(x-6.5,0,0,3.8,11,3.4,masonry[(i+4)%4])
    for(const s of [-1,1]){
      const arc=new T.Shape()
      arc.moveTo(6.5*s,5.45)
      for(let j=0;j<=8;j++){
        const t=j*PI/24
        arc.lineTo(s*(9.2*cos(t)-4.6),5.45+9.2*sin(t))
      }
      arc.lineTo(0,16);arc.lineTo(6.5*s,16);arc.closePath()
      const geom=new T.ExtrudeGeometry(arc,{depth:3.4,bevelEnabled:false})
      geom.translate(0,0,-1.7)
      kit.add(geom,0xaf8061,p.x+x*cos(a.h),p.y,p.z-x*sin(a.h),0,a.h)
      for(let j=0;j<8;j++){
        const t=(j+.5)*PI/24
        part(x+s*(9.48*cos(t)-4.6),5.45+9.48*sin(t),1.73,.54,1.26,.15,masonry[j%4],s*t)
      }
    }
    for(let j=0;j<12;j++)detail(x+5.9*sin(j*27),14+(j%4)*.51,1.72,.8,.32,.13,masonry[j%4])
  }
  part(58.5,0,0,3.8,11,3.4,stone)
  part(0,16.25,0,121,.55,3.65,0x96644e)

}

function churches({at,point,add,box}){
  const p=point(at(4427),154)
  const oct=(y,r,h,c)=>add(new T.CylinderGeometry(r,r,h,8),c,p.x,p.y+y,p.z)
  const ashlar=0xc39e78
  box(p.x,p.y+9,p.z,13,35,13,ashlar)
  for(const y of [12,26])box(p.x,p.y+y,p.z,14,1.1,14,stone)
  oct(32,7.3,12,ashlar)
  for(const [base,r,h] of [[38,7.2,12],[51,4.6,6],[58,3,4]]){
    oct(base+h/2,r,h,ashlar)
    oct(base,r+1.1,1.35,stone)
    oct(base+h,r+.8,.86,cream)
    for(let i=0;i<8;i++){
      const t=(i+.5)*PI/4
      const x=p.x+.93*r*sin(t),z=p.z+.93*r*cos(t)
      box(x,p.y+base+h*.48,z,r*.35,h*.58,.3,0x44332b,0,t)
      add(new T.CylinderGeometry(r*.18,r*.18,.36,10),0x44332b,x,p.y+base+h*.77,z,0,t,PI/2)
      const b=t-PI/8
      add(new T.CylinderGeometry(.42,.54,h+2,5),stone,p.x+r*sin(b),p.y+base+h*.5+.8,p.z+r*cos(b))
    }
  }
  box(p.x,p.y+64,p.z,.33,5,.33,0x423635)
  box(p.x,p.y+65,p.z,2.7,.32,.32,0x423635)
  // Sant Àngel has a tiled dome with pale radial ribs, distinct from the belfry.
  for(const [q,r] of [[point(at(1786),152),11],[point(at(4427),154),8]]){
    if(r===8)q.x+=23
    box(q.x,q.y+7,q.z,31,24,36,0xcfa77a)
    add(new T.CylinderGeometry(r,r,8,8),cream,q.x,q.y+21,q.z)
    add(new T.SphereGeometry(r,16,6,0,2*PI,0,PI/2),0x162f68,q.x,q.y+25,q.z)
    for(let i=0;i<8;i++)
      add(new T.TorusGeometry(r,.14,4,8,PI/2),stone,q.x,q.y+25,q.z,0,i*PI/4)
    add(new T.ConeGeometry(1.2,5,8),0xd6a636,q.x,q.y+27+r,q.z)
  }
}

// The blocks around Plaça de la Pau follow the street grid rather than
// the racing arc. Keep the forecourt open in front of the bank.
function centre(kit){
  const origin=kit.at(4802)
  const stucco=[0xf1ba87,0xffefd6,0xc97958,0xffda92,0xacc5c8,0xe89c7c]
  const iron=0x323d48
  function building(x,z,yaw,d,w,floors,i){
    const p=new T.Vector3(origin.x+x,kit.at(d).y,origin.z+z)
    if(obstructs(kit.axes,p,yaw,w,13))return
    const {part,detail}=frontage(kit,p,yaw)
    const h=4+3.1*floors,trim=i%3?0xffefd9:0xe5d1b3
    const awning=[teal,0xab3437,0x244878,0xc67928][i%4]
    part(0,h/2-2,0,w,h+4,13,d===4820?0xfff8eb:stucco[i%6])
    if(d===4820){
      part(0,8.48,6.54,5.6,9,.16,0xa9513d)
      for(const x of [-3,3])part(x,8.48,6.66,.35,9,.37,cream)
    }
    part(0,h,0,w+.34,.42,13.65,trim)
    part(0,h+.39,0,w,.4,13,tile)
    if(i%2)part(w*.2,h+1.38,-1,w*.38,2.1,6,cream)
    // Glazed shopfronts and projecting fabric canopies.
    detail(0,1.58,6.54,w-.6,3.55,.14,0x263e48)
    for(let k=-2;k<=2;k++)detail(k*w*.23,1.54,6.69,.28,3.85,.35,trim)
    detail(0,3.46,7.23,w-.6,.18,1.6,awning)
    detail(0,3.23,7.96,w-.6,.42,.12,awning)
    for(let j=0;j<floors;j++){
      const y=5.52+3.1*j
      for(const k of [-1,0,1]){
        const u=k*w*.303
        detail(u,y,6.57,2.32,2.42,.18,trim)
        detail(u,y,6.71,2,2.18,.14,(i+j+k)%5?0x354956:0xc2b09a)
        detail(u,y,6.81,.1,2.18,.09,trim)
      }
      const span=i%3===0?w*.46:w-.35
      detail(0,y-1.22,7,span,.22,1.32,trim)
      detail(0,y-.38,7.59,span,.1,.1,iron)
      for(let k=-2;k<=2;k++)detail(k*span*.24,y-.8,7.59,.08,.84,.08,iron)
    }
    // Side windows remain visible looking along the street.
    for(const s of [-1,1])for(let j=0;j<floors;j++)
      for(const u of [-4,0,4])detail(s*(w/2+.03),5.5+j*3.1,u,.1,1.93,1.68,iron)
  }
  for(let i=0;i<8;i++){
    const x=117-i*14
    if(!opening(4684+14*i,-1,25,5))building(x,25-x*.133,PI+.132,4684+14*i,14,3+i%3,i)
    if(i<7&&!opening(4684+14*i,1,34,5))building(x,-34-x*.133,.132,4684+14*i,14,i>=6?2:2+(i*2)%3,i+4)
  }
  // Chamfered corner on the inside, opposite the fountain.
  building(2,31,-2.36,4820,14,3,7)
  for(let i=0;i<2;i++)building(-7,48+i*15,-PI/2,4863+i*15,15,4-i,8+i)
  // West side facing Cor de Jesús, with a gap for the side street.
  building(-41,-25,1.04,4810,18,3,5)
  building(-66,78,PI/2,4891,23,2,8)
  for(const i of [0,1,5])building(-61,-11+14*i,PI/2,4827+10*i,14,3,i+1)
  // Recessed balconies, pale vertical strips and arched attic on the west side.
  const west=frontage(kit,new T.Vector3(origin.x-61,kit.at(4834).y,origin.z+31),PI/2)
  const brick=0xb17a55
  west.part(0,9,0,42,26,13,brick)
  west.part(0,2,6.6,41.7,4,.28,0x354351)
  for(let j=-3;j<=3;j++){
    const x=j*6
    west.part(x,3.8,7.3,5.8,.36,1.8,j%2?0xb33c36:cream)
    west.part(x+2.7,12.4,7.25,.68,17,1.5,brick)
    for(let i=0;i<5;i++){
      const y=5.8+i*3.1
      west.part(x,y,6.58,4.7,2.7,.22,0x59483d)
      west.part(x,y-.88,7.45,5.8,.85,1.7,brick)
      west.detail(x,y-.22,8.24,5.65,.095,.08,iron)
      if(j%3===0)west.part(x,y+.36,7.96,2.8,1.68,.15,cream)
    }
    const p=west.pos(x,20.35,6.58)
    kit.add(new T.CylinderGeometry(1.3,1.3,.22,12).scale(1.55,1,1),0x344c47,p.x,p.y,p.z,0,PI/2,PI/2)
    west.part(x,19.5,6.77,5.8,1.3,.28,brick)
  }
}

// Grey granite bays on Cor de Jesús and a pale, chamfered name panel
// facing approaching drivers. Local +X runs back towards the side street.
function cajaSanIsidro(kit){
  const a=kit.at(4794),yaw=kit.at(4775).h
  const face=frontage(kit,kit.point(a,24),yaw)
  const {part,detail}=face
  const granite=0x747875,base=0x454947,stone=0xc9c5b7,glass=0x334651
  part(-3,6,0,22,22,16,granite)
  part(11,6,-3,6,22,10,granite)
  const angle=yaw+PI/4
  const corner=frontage(kit,face.pos(11,0,5),angle)
  const width=6*Math.SQRT2
  corner.part(0,6,-2.14,width,22,4.32,granite)
  // Recessed windows between paired vertical ribs.
  part(-3,2,8.05,22,4.8,.24,base)
  for(let i=0;i<5;i++){
    const x=-11.8+4.4*i
    for(const y of [6.25,10,13.75]){
      detail(x,y,8.11,3.54,2.1,.2,glass)
      detail(x,y-1.42,8.17,3.55,.76,.26,stone)
      detail(x,y,8.25,.12,2.1,.1,base)
    }
    part(x,2,8.22,3.4,2.38,.18,0x263e40)
    for(const k of [-1,1])part(x+k*1.93,8,8.43,.41,17.1,.91,granite)
  }
  for(const s of [-1,1]){
    for(const z of [-5.5,-1]){
      for(const y of [6.25,10,13.75]){
        detail(s*14.08,y,z,.22,2.24,3.56,glass)
        detail(s*14.15,y-1.37,z,.3,.64,3.56,stone)
      }
      part(s*14.42,10.48,z-2,.94,12.5,.58,granite)
    }
  }
  part(-3,16.9,8.38,22.6,.64,1.64,stone)
  part(0,16.9,-3,29.8,.64,10.6,stone)
  part(-3,17.38,-1,20,.54,11,base)
  corner.part(0,10.52,.23,width,12.4,.51,0xf5f2e7)
  for(const k of [-1,1])corner.part(k*3.76,10.52,.5,.54,12.4,.67,granite)
  corner.part(0,16.9,.45,width+.96,.64,1.55,stone)
  corner.part(0,4.46,.39,width,.34,1.23,stone)
  corner.part(0,1.91,.1,width,4.7,.32,base)
  corner.detail(-1.78,2.29,.3,2.65,1.94,.18,glass)
  // Glazed entrance and terrace on the short side of the building.
  part(14.1,2,-3,.34,5.2,10,base)
  for(let j=0;j<4;j++){
    part(14.36,2.41,.4-j*2.25,.22,3.4,2.05,0x254d45)
    part(14.36+j*.51,.32-j*.14,-3,.63,1.14-j*.23,9.7,stone)
  }
  part(15,4.51,-3,2.71,.48,10.5,stone)
  part(16.1,5.05,-3,.5,.63,10,0x62823f)
  return world=>{
    const canvas=document.createElement("canvas")
    canvas.width=256;canvas.height=512
    const ctx=canvas.getContext("2d")
    ctx.fillStyle="#f5f2e7";ctx.fillRect(0,0,256,512)
    ctx.textAlign="center";ctx.fillStyle="#454947"
    for(const [text,y,size] of [["CAJA",145,54],["RURAL",211,54],["SAN ISIDRO",262,36]]){
      ctx.font="900 "+size+"px sans-serif"
      ctx.fillText(text,128,y,240)
    }
    ctx.fillRect(27,362,202,85)
    ctx.fillStyle="#fff";ctx.font="bold 21px sans-serif";ctx.fillText("San Isidro",128,411)
    const map=new T.CanvasTexture(canvas)
    map.colorSpace=T.SRGBColorSpace
    const panel=new T.Mesh(new T.PlaneGeometry(5.8,11.6),new T.MeshBasicMaterial({map}))
    panel.position.copy(corner.pos(0,10.5,.51))
    panel.rotation.y=angle
    world.add(panel)
  }
}

function plaza(kit){
  const {at,point,box,add}=kit
  const p=point(at(4802),39),yaw=.72
  const {pos}=frontage(kit,p,yaw)
  const trim=0x938e81,glass=0x354351
  // Back row beyond the square.
  for(let i=-5;i<=5;i++){
    const q=pos(i*17,0,-38)
    if(!kit.clear(q,23)||obstructs(kit.axes,q,yaw,17,12))continue
    const row=frontage(kit,q,yaw)
    const h=14+4*sin(2*i)
    row.part(0,h/2-3,0,17,h+6,12,[cream,0xe7b47c,0xe8a387,0xacc4cf][(i+5)%4])
    row.part(0,h,0,17,.6,13,tile)
    for(let j=2;j<h-1;j+=3.4){
      for(const x of [-6,-2,2,6])row.detail(x,j,6.1,2,2.1,.2,glass)
      row.detail(0,j-1.1,6.4,16,.22,1,cream)
    }
  }
  for(const d of [4687,4705]) {
    const q=point(at(d),21)
    box(q.x,q.y+2,q.z,.55,7,.55,0x62412d)
    add(new T.DodecahedronGeometry(4.5),0x4b823c,q.x,q.y+7,q.z)
  }
  // Plaça de la Pau: the bronze figure faces the incoming avenue.
  const bronze=0x53756b,marble=0xeee9dd
  const square=frontage(kit,point(at(4818),15),at(4760).h-PI/2)
  for(const [y,w,h] of [[.14,5.6,.55],[1.68,3.7,2.9],[3.57,2.75,.95],[4.12,1.5,.23]])
    square.part(0,y,0,w,h,w,marble)
  square.part(0,1.87,-1.86,1.9,1.52,.1,0x37484e)
  const head=square.pos(0,7.43,0)
  add(new T.IcosahedronGeometry(.39,1).scale(.85,1.17,.92),bronze,head.x,head.y,head.z)
  const body=square.pos(0,6.28,0)
  add(new T.CylinderGeometry(.63,.39,1.66,7).scale(1,.99,.67),bronze,body.x,body.y,body.z,0,at(4760).h-PI/2)
  for(const s of [-1,1]){
    square.part(s*.19,4.98,0,.33,1.54,.41,bronze,-s*.1)
    square.part(s*.84,6.94,0,.91,.26,.33,bronze,s*.38)
    square.part(s*1.23,7.62,0,.22,1.21,.29,bronze,s*.19)
    square.part(s*1.1,8.28,0,.28,.39,.2,bronze,s*.17)
    square.part(s*5,4,0,.75,10,.75,0x906749)
    for(let j=0;j<9;j++){
      const a=j*2*PI/9,q=square.pos(s*5,9.5,0)
      add(new T.ConeGeometry(.95,6.8,4),j%2?0x2d6839:0x59863e,q.x+2.55*cos(a),q.y+.55*sin(j),q.z-2.55*sin(a),1.82,a)
    }
  }
  for(const d of [4770,4780,4790,4834,4844]){
    const hedge=point(at(d),13.5)
    if(kit.clear(hedge,12))kit.block(d,13.5,.44,9.6,1.05,1.7,0x4c762b)
  }
  // Two-tier fountain on the square.
  const f=pos(-10,0,15)
  for(const [y,r,h,c] of [[.35,5,.8,trim],[.78,4.6,.14,0x53b0bb],[1.6,.83,2,stone],[2.5,2.7,.54,trim],[3.3,.56,1.3,stone],[4,1.4,.4,trim]])
    add(new T.CylinderGeometry(r,r*.85,h,16),c,f.x,f.y+y,f.z)
  for(let i=0;i<12;i++){
    const t=i*PI/6
    box(f.x+2.62*cos(t),f.y+1.57,f.z+2.62*sin(t),.1,1.6,.1,0xace2ef)
  }
  for(const d of [4862,4882]){
    const p=point(at(d),15)
    box(p.x,p.y+4,p.z,.65,11,.65,0x91603b)
    for(let j=0;j<8;j++){
      const a=j*PI/4
      add(new T.ConeGeometry(1.34,6,4),j%2?0x428841:0x377756,
        p.x-2*cos(a),p.y+10,p.z+2*sin(a),1.4,a)
    }
  }
}

// Casetes dels Mestres, looking south from Av. Jaume I, 13.
function casetes(kit){
  const {at,point,add}=kit
  const white=0xfffdf4,iron=0x253537,sill=0xbcb8ad
  for(const s of [-1,1])for(let i=0;i<6;i++){
    const a=at(4902+i*18+s),yaw=a.h+(s<0?PI:0)
    const {part,detail,pos}=frontage(kit,point(a,s*21),yaw)
    function solid(g,c,x,y,z,rx=0){
      const p=pos(x,y,z)
      add(g,c,p.x,p.y,p.z,0,yaw,rx)
    }
    part(0,3,0,16,7.6,10,white)
    part(0,6.8,0,16.5,.24,10.5,white)
    solid(new T.CylinderGeometry(.42,1,.95,4,PI/4).scale(11.8,1,7.55),i%2?tile:0xd47348,0,7.36,0)
    detail(0,3.55,5.08,16,.14,.2,sill)
    part(0,.1,7.15,17.9,.26,4.3,0x82aa51)
    for(const side of [-1,1]){
      const door=side*1.35
      const wood=i%2?0xa35f28:0xcd8a37
      detail(door,1.12,5.09,1.8,2,.16,wood)
      solid(new T.CylinderGeometry(.9,.9,.16,16),wood,door,2.1,5.09,PI/2)
      detail(door,1.55,5.19,.06,2.82,.05,0x774329)
      detail(side*2.52,1.85,5.12,.32,3.3,.24,0xe9b84f)
      for(const x of [side*2,side*5.7]){
        detail(x,5.13,5.05,1.65,1.63,.13,i%3?0x497374:iron)
        detail(x,5.13,5.14,.11,1.63,.06,white)
        detail(x,4.3,5.15,1.94,.13,.34,sill)
      }
      const x=side*5.7
      detail(x,1.98,5.08,1.78,1.72,.17,0x496166)
      for(let j=-3;j<=3;j++)detail(x+j*.26,1.98,5.2,.065,1.8,.08,iron)
      detail(x,1.08,5.16,2,.15,.36,sill)
      part(x,.44,8.35,6.3,1,.32,white)
      detail(x,1.35,8.35,6.3,.08,.08,iron)
      for(let j=-6;j<=6;j++)detail(x+j*.46,1.13,8.35,.055,.43,.06,iron)
      part(side*2.6,.72,8.35,.43,1.55,.43,white)
      solid(new T.DodecahedronGeometry(1).scale(.95,side===s?2.9:1.2,.85),side===s?0x245431:0x528137,side*7.35,1.4,6.65)
      if(i%2===0){
        part(side*4.6,.46,10,2.4,.15,.66,side===s?0x336a9a:0xb97844)
        part(side*4.6,.87,9.71,2.4,.69,.1,side===s?0x336a9a:0xb97844)
        for(const leg of [-.9,.9])part(side*4.6+leg,.22,10,.095,.48,.49,iron)
      }
      const trunk=side*4.5,h=8.6+sin(i+side)
      part(trunk,3,9,.35,7,.35,0xac906a)
      solid(new T.DodecahedronGeometry(4).scale(1.34,.9,1.62),i%2?0x619537:0x497f39,trunk,h,9)
      solid(new T.IcosahedronGeometry(3.8),0x668d37,trunk+side*2,h+1,13)
    }
  }
}

export function vallScenery(ctx){
  let attachBank
  const terrain=[]
  const axes=streetAxes(ctx.at)
  const inStreet=(p,margin=0)=>axes.some(a=>a.contains(p,margin))
  const profile={...ctx.profile,streetMouth:p=>inStreet(p,.55),
    railing(d,side,bar,post){
      if(d<475||d>=675)return false
      if(side>0){
        bar(.06,.19,.38,0xc58b79)
        for(const y of [.36,.65,.94,1.23])bar(y,.062,.07,0x19564b)
        post(1.34,.12,0x19564b)
      }else{
        bar(.78,.28,.18,0xf3eee1)
        post(.8,.14,0xe5e2d9)
      }
      return true
    }
  }
  const scenery=venue({...ctx,profile,axes,inStreet},d=>d>1300&&d<1500?0x536064:
    d>450&&d<1080?0x356958:d>2100&&d<2450?0xded5bf:
    d>=4892&&d<5011?0xfffdf4:d>3480&&d<3772?0xa9d3dc:Math.floor(d/42)%4?0xe7ded2:teal,
    d=>d<460||d>3782?0xd39b83:0xb8aa98,
    kit=>{
      streetMouths(kit)
      turnBoards(kit)
      junctions(kit,terrain)
      crossStreets(kit,terrain)
      neighbourhoods(kit)
      houses(kit)
      streetHouses(kit)
      casetes(kit)
      streets(kit)
      // Grade a shallow channel between the bridge and the far bank.
      for(let d=478;d<667;d+=9){
        const a=kit.at(d)
        const depth=3.6*Math.sin(PI*(d-478)/189)
        terrain.push(kit.point(a,58,-depth))
        for(const l of [18,34,54]){
          const r=1.9+1.15*(1+sin(d+l))
          const p=kit.point(a,l+4*cos(d*l))
          if(!kit.clear(p,14))continue
          kit.add(new T.IcosahedronGeometry(1,0).scale(r,1.35*r,r),
            [0x78813c,0x626e2e,0x919345][((d-478)/9+l)%3],
            p.x,p.y-.85-depth*(l/58),p.z)
        }
      }
      aqueduct(kit)
      churches(kit)
      attachBank=cajaSanIsidro(kit)
      plaza(kit)
      centre(kit)
    })
  return {...scenery,terrain,attach(world){
    scenery.attach(world)
    attachBank(world)
  }}
}

// Street furniture is offset beyond the wall, including on the tight western turn.
function neighbourhoods(kit){
  const {at,point,add,block,clear,night,light,sign}=kit
  const iron=0x304244,white=0xf9f4e5
  // Connect wall endpoints rather than rotating fixed-length panels at bends.
  function wall(d,step,l,y,h,t,c){
    const a=point(at(d),l,y),b=point(at(d+step),l,y)
    const dx=b.x-a.x,dz=b.z-a.z,dy=b.y-a.y
    kit.box((a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2,Math.hypot(dx,dy,dz)+.14,h,t,c,
      Math.atan2(dy,Math.hypot(dx,dz)),Math.atan2(-dz,dx))
  }
  function tree(d,l,r=2.3,planter=false){
    const p=point(at(d),l)
    if(kit.inStreet(p,1)||opening(d,Math.sign(l),Math.abs(l),1)||!clear(p,11.8))return
    const h=r+3.1+.36*sin(d)
    if(planter)add(new T.CylinderGeometry(1.95,1.53,.85,8),0xb8966e,p.x,p.y+.4,p.z)
    block(d,l,h/2-1,.46,h+2,.45,0x714931)
    add(new T.DodecahedronGeometry(r).scale(1.16,.93,1.07),
      [0x537832,0x75943a,0x3f712f][Math.abs(Math.floor(d))%3],p.x,p.y+h,p.z)
  }
  function lamp(d,l,twin=false){
    const s=Math.sign(l),h=twin?5.3:7
    if(kit.inStreet(point(at(d),l),.5)||opening(d,s,Math.abs(l))||!clear(point(at(d),l),11.5))return
    block(d,l,h/2-.4,.16,h+1,.16,iron)
    block(d,l,h,twin?2.45:.2,.16,twin?.19:2,iron)
    for(const x of twin?[-1,1]:[0]){
      const offset=twin?l:l-s*.86
      block(d+x,offset,h+.4,.47,.8,.48,night?0xffe6a3:white,0,true)
      block(d+x,offset,h+.88,.68,.18,.68,iron)
    }
  }
  // Av. Sud-oest: the promenade occupies the left of the racing carriageway.
  let treeIndex=0
  for(let d=-285;d<410;d+=12){
    const p=point(at(d),-14.5)
    if(!kit.inStreet(p,1)&&!opening(d,-1,14.5,1)&&clear(p,11.8)&&treeIndex++%3===0){
      tree(d,-14.5,4.7,true)
      for(const s of [-1,1]){
        block(d+s*.85,-14.5,4.5,.51,4,.5,0xb49978,s*.52)
        add(new T.IcosahedronGeometry(3.2),s<0?0x416534:0x567633,
          p.x+s*3*cos(at(d).h),p.y+8.7,p.z-s*3*sin(at(d).h))
      }
    }
    if((d+285)%24===0){
      lamp(d+5,-13.1,true)
      block(d+6,-17,.55,3,.24,.8,0x8c5031)
      block(d+6,-17.35,.93,3,.8,.16,0x8c5031)
    }
    block(d,-18,-.71,12.4,1.55,13,0xc79578)
  }
  // CV-230 railing, clipped hedges, and villas below the rocky ridgeline.
  for(let d=678;d<810;d+=6){
    block(d,12.6,1.1,.13,3,.13,teal)
    block(d,12.6,2.4,6.2,.11,.15,teal)
    if(d%30===0)lamp(d,13.2)
  }
  // Broken limestone silhouette above the CV-230 and its cut into the slope.
  for(const [x,z,r,h] of [[-826,-576,166,163],[-925,-510,120,125],[-710,-584,128,121]]){
    add(new T.IcosahedronGeometry(1,1).scale(r,h,r),0x89724d,x,-37,z)
    add(new T.IcosahedronGeometry(1,0).scale(r*.81,h*.68,r*.84),0x7d8c44,x,-15,z+53)
  }
  for(const s of [-1,1])for(let d=675;d<846;d+=8){
    const p=point(at(d),s*20)
    if(!clear(p,18))continue
    const h=7+2*sin(d)
    add(new T.IcosahedronGeometry(1,0).scale(8,h,8),d%3?0xa36946:0xb1895f,p.x,p.y-1,p.z)
    add(new T.IcosahedronGeometry(3,0),0x7a843e,p.x,p.y+h-2,p.z)
    if(s===1&&d>=704&&d%24===3){
      const roof=h+3
      block(d,26,(roof-5)/2,10,roof+5,9,cream)
    }
  }
  for(const d of [764,786,808]){
    block(d,12.6,1,.14,3,.14,iron)
    block(d,12.6,2.4,.22,1.5,3.8,blue)
    for(const l of [12,13.4])for(const k of [-1,1])
      light(point(at(d-.21),l,2.4+k*.28),1,.22,.11,at(d).h+PI/2,white,k*.68)
  }
  for(let d=810;d<1080;d+=9){
    const l=d<1018?-15:15
    if(kit.inStreet(point(at(d),l),4.6)||!clear(point(at(d),l),13))continue
    block(d,l,.4,9.3,3.6,.6,white)
    block(d,l,3.2,9.35,2.5,1.8,0x537737)
  }
  for(const d of [840,902,962]){
    const p=point(at(d),-33)
    if(!clear(p,25))continue
    block(d,-33,2,18,12,15,cream)
    for(const s of [-1,1])block(d+5*s,-33,9,10.8,.65,17,tile,s*.34)
  }
  for(let d=1180;d<1330;d+=6)wall(d,6,-13,1.3,4.5,1,0xab8766)
  for(let d=1360;d<1500;d+=22)lamp(d,-11.8,true)
  // Red lane and white garden walls on the Sant Josep approach.
  for(let d=1092;d<1200;d+=4){
    wall(d,4,8.85,.012,.02,1.85,0xb46558)
    wall(d,4,12.7,.45,1.85,.38,white)
    if(d%16===0){
      block(d,12.5,1.25,4,2.7,.16,0x23473d)
      tree(d+5,15,2.5)
    }
  }
  // Paired houses on the return from the hairpin, with a continuous
  // tiled ridge and small gated front gardens.
  for(let d=1044;d<=1116;d+=12){
    const a=at(d),p=point(a,-20)
    if(!clear(p,18)||kit.inStreet(p,9))continue
    const {part,detail}=frontage(kit,p,a.h+PI)
    part(0,1.35,0,12.1,10,9,0xf5dfb9)
    for(const k of [-1,1]){
      const q=point(a,-20+k*2.35,7.04)
      kit.box(q.x,q.y,q.z,12.6,.41,5.25,tile,0,a.h,k*.31)
      detail(k*3,4.65,4.54,2.4,2.28,.17,0x51483e)
      detail(k*3,4,5.14,3.8,.15,.13,iron)
      detail(k*3,3.54,4.86,4,.22,.85,cream)
      part(k*3,1.27,4.57,3.65,2.7,.18,0x554036)
    }
    part(0,.15,7,12,2.1,.38,white)
    part(0,1.07,7.24,5.25,2.13,.14,iron)
    for(const x of [-4,4])part(x,1.6,7,2.5,1.1,.46,0x935e42)
  }
  // Plaça del Circ garden and the cut-back corner on Segorbe.
  for(const [d,l] of [[2224,15],[2246,15],[2479,-16],[2508,13],[4787,-14],[5080,-13]]){
    const p=point(at(d),l)
    if(!clear(p,12)||kit.inStreet(p,2))continue
    if(d===2246||d===4787){
      block(d,l,3.5,.57,9,.57,0x906242)
      for(let j=0;j<9;j++){
        const a=j*2*PI/9
        add(new T.ConeGeometry(.92,6.1,4),j%2?0x3f782e:0x669436,
          p.x-2.25*cos(a),p.y+8.1+.4*sin(j),p.z+2.25*sin(a),1.37,a)
      }
    }else tree(d,l,2.5)
    block(d,l,.33,4.2,1.04,2.4,0x687d2d)
  }
  // Garden on Blasco Ibáñez between the two rows of houses.
  for(let d=2206;d<2258;d+=4){
    if(kit.inStreet(point(at(d+2),12.6),2)||opening(d+2,1,12.6,1))continue
    if(d<2234)wall(d,4,12.6,1.8,6,.58,white)
    else{
      wall(d,4,12.6,.15,1.36,.62,0xd6ac84)
      wall(d,4,12.6,1.22,.12,.15,iron)
      block(d,12.6,.97,.12,.67,.12,iron)
    }
    if(d%16===4&&d<2234){
      const p=point(at(d),17)
      if(clear(p,14))add(new T.ConeGeometry(1.65,11,7),0x255e3e,p.x,p.y+5,p.z)
    }
  }
  for(let d=2500;d<2720;d+=14)for(const s of [-1,1])tree(d,s*12.7)
  // Raised frontage and stone retaining wall on the descent from Segorbe.
  for(let d=2690;d<3190;d+=6){
    const stonework=d<3010
    wall(d,6,14,1.2,5.7,1,stonework?0xb28b6b:white)
    block(d,14,4.9,.12,2,.12,iron)
    block(d,14,5.8,6.35,.1,.1,iron)
    if(stonework)for(let j=0;j<4;j++)block(d+sin(d+j)*2,13.46,.65+j*.9,1.4,.51,.11,j%2?0xa48064:0xc9a480,0,true)
    if(d%30===20){
      block(d,27,9,29,18,18,d%60===20?0xda9573:cream)
      for(let j=0;j<4;j++)block(d,17.8,6+j*3,25,1.6,.5,0x385062)
    }
  }
  // The grey commercial hall and low workshops at the start of Andalusia.
  for(const s of [-1,1]){
    block(2995,s*26,3.3,63,12,23,s<0?0x696b65:0xcac2b5)
    block(2995,s*26,9.5,64,.55,24,white)
    for(let i=-2;i<=2;i++)block(2995+i*11,s*14.3,2.4,8,5,.38,0x40525b)
    block(2995,s*14,6,60,.5,.5,s<0?0xe04832:white)
  }
  // Green pedestrian bridge and twin ramps at C. Andalucía, 59.
  const bridge=3318,green=0x176048
  block(bridge,0,6.05,3.3,.52,29,0x253538)
  for(const s of [-1,1]){
    block(bridge+s*1.52,0,7.77,.16,.17,29,green)
    for(let i=-40;i<=40;i++)block(bridge+s*1.52,i*.36,7,.085,1.43,.095,green)
    block(bridge,s*13,2.66,2.65,6.5,.65,0xdedacc)
    const a=at(bridge),tilt=Math.atan(5.85/32)
    const ramp=frontage(kit,point(a,s*13),a.h)
    ramp.part(17.6,3.12,0,32.7,.44,2.95,green,-tilt)
    for(const edge of [-1.4,1.4]){
      ramp.part(17.6,4.61,edge,32.7,.16,.16,green,-tilt)
      for(let j=0;j<=48;j++)ramp.part(1.6+j*32/48,7-j*5.85/48,edge,.1,1.42,.09,green)
    }
    for(let j=0;j<4;j++)ramp.part(5+j*8,1.8-j*.7,0,.7,6-j*1.4,2.4,white)
    for(let d=3290;d<3350;d+=5)wall(d,5,s*10.9,.16,.52,.65,0x527141)
  }
  // Andalusia, with a painted blue hillside motif and a line of small trees.
  for(let d=3480;d<3772;d+=4){
    if(opening(d+2,-1,15,1))continue
    wall(d,4,-15,1.1,5,.62,white)
    const y=1.8+.73*sin(d/11)
    block(d,-14.6,y,4.4,.72,.24,d%12===0?0x458995:0x50709e,-.07*cos(d/11),true)
    if(d%16===0)tree(d,-12.5)
    if(d%24===0)tree(d,14,3)
  }
  // Petrol stations near the bends and the silver library opposite the second.
  for(const d of [3130,3872]){
    const p=point(at(d),-26)
    if(!clear(p,19)||obstructs(kit.axes,p,at(d).h,26,17))continue
    block(d,-26,6.6,26,1.3,17,white)
    block(d,-26,6.8,26.2,.58,17.2,0x00a56c,0,true)
    for(const x of [-7,7]){
      block(d+x,-26,2.5,.85,8,.85,white)
      block(d+x,-24,1,1.5,2,.85,teal)
    }
  }
  // Brick flats and white wraparound balconies behind the service station.
  const flats=point(at(3868),-51)
  if(clear(flats,26)&&!obstructs(kit.axes,flats,at(3868).h,24,17)){
    const face=frontage(kit,flats,at(3868).h+PI)
    face.part(0,6,0,24,24,17,0xc7805e)
    for(let i=0;i<5;i++){
      const y=3.45+i*3.1
      face.detail(0,y,8.52,21,1.9,.18,0x485561)
      face.detail(-12.03,y,0,.18,1.9,14,0x485561)
      face.detail(0,y-.92,0,25.9,.38,18.9,cream)
      for(const x of [-7,0,7])face.detail(x,y,8.71,.56,2.4,.28,white)
    }
  }
  // The library wraps around the junction. Its corrugated upper storey
  // projects beyond the pale plinth and steps up towards the corner.
  const library=frontage(kit,point(at(3870),28),at(3870).h)
  library.part(0,.65,0,46,9.7,20,0xf4eee6)
  library.part(0,8.05,0,48,5.3,22,0x939da2)
  for(let j=0;j<10;j++){
    library.detail(0,5.66+j*.53,11.08,48,.19,.24,0xc3cace)
    library.detail(24.07,5.66+j*.53,0,.24,.19,22,0xc3cace)
  }
  for(const x of [-16,-8,0,8,16]){
    library.part(x,3.15,10.06,5.4,1.05,.2,0x344953)
    library.detail(x+4,2.7,10.06,.1,5.4,.11,0xaaa79c)
  }
  for(const k of [-1,1])library.part(12+k*6,11.69,0,12.8,.34,22,0xa6b1b8,-k*.18)
  library.part(12,10.98,0,14,1.04,21.8,0x929ca6)
  sign(3870,16.58,4.46,15,1.5,"BIBLIOTECA","#00785c",-PI/2)
  // Low planted island with upright stones at the Andalucía roundabout.
  const island=point(at(3810),-19)
  if(clear(island,16)&&!kit.inStreet(island,4)){
    add(new T.CylinderGeometry(6,6.3,1.45,12),0x6d913b,island.x,island.y-.36,island.z)
    for(const k of [-1,1])add(new T.IcosahedronGeometry(1,0).scale(1.48,3.4+k,1.4),
      k<0?0xc0a480:0xd9bf9f,island.x+k*1.7,island.y+2,island.z,0,0,k*.16)
  }
  for(const s of [-1,1]){
    if(s<0)for(let d=4702;d<4792;d+=26)tree(d,-14.5,2.4)
    for(let d=3912;d<4692;d+=16)tree(d,12.5*s,2.25)
    for(let d=5012;d<5102;d+=15)tree(d,12.8*s,3.2)
    for(let d=2250;d<5102;d+=48)if(!houseFront(kit.profile,d))lamp(d,12*s)
  }
  // Overhead utility lines and the arched signal arms along Cor de Jesús.
  for(const d of [1590,1722,1870,2352,2410,2650,4010,4302]){
    const a=at(d)
    for(const k of [-1,1]){
      const p=point(a,k*8,9.4)
      light(p,16.2,.06,.06,a.h+PI/2,0x343338,k*.065)
    }
  }
  for(const d of [4144,4437,4568]){
    const a=at(d)
    block(d,-12,2.9,.26,7.8,.26,iron)
    for(let j=0;j<7;j++){
      const angle=(j+.5)*PI/14
      light(point(a,-7-5*cos(angle),6.7+4*sin(angle)),1.28,.19,.19,a.h+PI/2,iron,PI/2-angle)
    }
    block(d,-7,9.8,.53,1.95,.76,0x253032)
    block(d-.3,-7,9.25,.1,.38,.38,0x52ff89,0,true)
  }
  // Sheltered bus stop at the entrance to Plaça de la Pau.
  block(4756,14,3.2,8,.32,3.4,iron)
  block(4756,14.9,1.4,8,3.6,.12,0x759798)
  block(4756,14,.62,6,.2,.65,tile)
  for(const x of [-3.8,3.8])block(4756+x,13.3,1.3,.16,3.6,.16,iron)
  // Shallow shop signs under the balconies at the end of Jaume I.
  sign(5066,9.3,2.56,6.6,.77,"SUPERMERCAT","#267344",-PI/2)
  sign(5059,-9.6,2.51,5.25,.78,"FORN","#943c29",PI/2)
  // Short zebra markings follow the local grade at each crossing.
  for(const d of [364,556,830,1590,2035,2277,2375,2452,2503,2664,3110,3767,4150,4552,4740,4940,5070,5119]){
    const a=at(d),tilt=-Math.atan((at(d+1).y-at(d-1).y)/2)
    if(d===2503)light(point(a,0,.025),4.6,.014,13.8,a.h,0xb63c37,tilt)
    for(let i=-6;i<=6;i++)light(point(a,i,.047),2.6,.025,.49,a.h,0xe3e1d9,tilt)
  }
}
