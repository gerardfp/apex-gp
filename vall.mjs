import * as T from "three"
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

function houses(kit){
  const {at,point,clear,night}=kit
  const plaster=[0xfff3db,0xd18c60,0xecc379,0xf4debc,0xc0d9e8,0xfffcf4,0xe3aa93]
  const iron=0x32353c
  for(const s of [-1,1]){
    let index=0
    for(let d=1550;d<5170;){
      const avenue=d>3750&&d<4700
      const w=avenue?16:9+(index*7)%6
      const n=index+++(s<0?3:0)
      const mid=d+w/2
      d+=w+(n%7===0?7:.15)
      if(mid>4680&&mid<4920||s===1&&(mid<1690||mid>4040&&mid<4470)||mid>2610&&mid<3040&&s<0)continue
      const a=at(mid),p=point(a,s*(avenue?21:19))
      if(!clear(p,Math.hypot(w/2,7.4)+7.8))continue
      const {part,detail}=frontage(kit,p,a.h+(s<0?PI:0))
      // Whitewashed townhouses with indigo surrounds, inspired by Casa Azul.
      if(!avenue&&n%9===2){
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
      const floors=avenue?3+n%3:1+(n*5%3)
      const h=3.6+floors*3.1,accent=n%5===0?blue:0x9b6b46
      part(0,h/2-2,0,w,h+4,11,plaster[n%7])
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
      if(avenue&&n%3!==1){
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

function streets({at,point,block,light,clear,box,add,trees}){
  const stucco=[0xf1ba83,0xffe8c1,0xe29b81,0xf5cd8c,0xa9d0c3,0xf3dbbf]
  for(const s of [-1,1]){
    trees(320,755,s,16)
    trees(2500,3090,s,24)
    trees(5010,5210,s,18)
  }
  // Lower blocks behind the first row keep the town visible at junctions.
  for(let d=1500;d<5170;d+=32)for(const s of [-1,1]){
    if(s===1&&(d<1750||d>4000&&d<4500||d>4650&&d<4910))continue
    if(!clear(point(at(d),s*49),36))continue
    const h=10+5*sin(d)
    block(d,s*49,h/2-3,31,h+6,21,stucco[d%5])
    block(d,s*49,h,32,.65,22,tile)
    for(let i=3;i<h;i+=3)block(d,s*38,i,27,1.3,.55,0x596572)
  }
  // Lower roofline beneath the bell tower, leaving an open view from Cor de Jesús.
  for(let d=4040;d<4490;d+=19){
    const h=7+2*sin(d)
    block(d,38,h/2-2,19,h+4,16,stucco[d%6])
    block(d,38,h,19.5,.7,17,tile)
    block(d,29.9,4,13,1.8,.4,0x405566)
  }
  trees(4100,4470,1,31)
  trees(4710,4890,-1,22)
  trees(1200,1550,-1,17)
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
  for(const s of [-1,1])for(let d=1350;d<1620;d+=17){
    const p=point(at(d),s*93)
    if(!clear(p,30))continue
    const h=14+6*cos(d)
    block(d,s*93,h/2-2,18,h+4,18,stucco[d%6])
    block(d,s*93,h,18.3,.52,18.5,tile)
  }
  // Orange groves on the western approach and a broken mountain skyline.
  for(let d=540;d<1210;d+=18){
    const a=at(d),p=point(a,-26)
    if(!clear(p,20))continue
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
  const p=point(at(4435),154)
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
  for(const [q,r] of [[point(at(1786),152),11],[point(at(4435),154),8]]){
    if(r===8)q.x+=23
    box(q.x,q.y+7,q.z,31,24,36,0xcfa77a)
    add(new T.CylinderGeometry(r,r,8,8),cream,q.x,q.y+21,q.z)
    add(new T.SphereGeometry(r,16,6,0,2*PI,0,PI/2),0x162f68,q.x,q.y+25,q.z)
    for(let i=0;i<8;i++)
      add(new T.TorusGeometry(r,.14,4,8,PI/2),stone,q.x,q.y+25,q.z,0,i*PI/4)
    add(new T.ConeGeometry(1.2,5,8),0xd6a636,q.x,q.y+27+r,q.z)
  }
}

function town(kit){
  const {at,point,box,add}=kit
  const p=point(at(4810),39),yaw=.72
  const {part,detail,pos}=frontage(kit,p,yaw)
  const plaster=0xfff8e6,trim=0x938e81,glass=0x354351
  const round=(x,y,z,r,depth,color)=>{
    const q=pos(x,y,z)
    add(new T.CylinderGeometry(r,r,depth,16),color,q.x,q.y,q.z,0,yaw,PI/2)
  }
  part(0,6,0,29,25,15,plaster)
  part(9.6,21,0,10,14,15,plaster)
  for(const side of [-1,1]){
    for(const y of [2,8,14,21]){
      if(side<0&&y>14)continue
      for(const z of [-4,1,5]){
        detail(side*14.64,y,z,.27,3,2,glass)
        detail(side*14.82,y+1.6,z,.6,.36,2.5,trim)
        detail(side*14.82,y-1.6,z,.6,.26,2.5,trim)
      }
    }
  }
  for(const [x,y,w] of [[-5,18.6,20],[9.6,28,11]]){
    part(x,y,0,w,.72,16,trim)
    part(x,y+1,7.65,w,.28,.35,trim)
    for(const i of [-1,1]){
      part(x+i*(w/2-.65),y+1,7.5,.75,2,.75,trim)
      const q=pos(x+i*(w/2-.65),y+2.35,7.5)
      add(new T.OctahedronGeometry(.73),stone,q.x,q.y,q.z)
    }
  }
  for(const x of [-9.6,0,9.6]){
    part(x,2,7.6,4.2,5,.31,glass)
    part(x,8.5,7.6,3.8,3.7,.3,glass)
    round(x,10.35,7.65,1.9,.26,glass)
    for(let i=0;i<10;i++){
      const t=(i+.5)*PI/10
      part(x+2.18*cos(t),10.35+2.18*sin(t),7.92,.5,.75,.32,trim,t)
    }
  }
  for(const [x,y,w] of [[0,6,28],[-9.6,13,6],[9.6,13,6],[9.6,20,5]]){
    if(y>6){
      part(x,y+2,7.66,3.4,3.65,.4,glass)
      part(x,y+4,7.95,4.25,.4,.82,trim)
      part(x,y+2,7.92,.18,3.6,.18,cream)
    }
    part(x,y,8.5,w,.48,2.6,trim)
    part(x,y+1.4,9.7,w,.26,.25,trim)
    for(let i=.25;i<w;i+=.55)detail(x-w/2+i,y+.7,9.7,.21,1.3,.25,0xcac2af)
  }
  round(9.6,26,7.85,1.28,.6,glass)
  round(9.6,26,8.2,1.04,.2,cream)
  detail(9.6,26.38,8.35,.13,.8,.05,glass)
  detail(9.95,26,8.35,.8,.13,.05,glass)
  for(const [x,c] of [[-4,0xe23541],[0,0xf5c62a],[4,blue]]){
    part(x,9,10,.11,6,.11,trim)
    part(x+.87,10.8,10,1.7,2.6,.14,c)
  }
  // Frame the plaza with a continuous frontage behind the clock tower.
  for(let i=-5;i<=5;i++){
    const q=pos(i*17,0,-38)
    if(!kit.clear(q,23))continue
    const row=frontage(kit,q,yaw)
    const h=14+4*sin(2*i)
    row.part(0,h/2-3,0,17,h+6,12,[cream,0xe7b47c,0xe8a387,0xacc4cf][(i+5)%4])
    row.part(0,h,0,17,.6,13,tile)
    for(let j=2;j<h-1;j+=3.4){
      for(const x of [-6,-2,2,6])row.detail(x,j,6.1,2,2.1,.2,glass)
      row.detail(0,j-1.1,6.4,16,.22,1,cream)
    }
  }
  for(const d of [4695,4713,4875,4891]) {
    const q=point(at(d),21)
    box(q.x,q.y+2,q.z,.55,7,.55,0x62412d)
    add(new T.DodecahedronGeometry(4.5),0x4b823c,q.x,q.y+7,q.z)
  }
  // Two-tier fountain on the square.
  const f=pos(0,0,19)
  for(const [y,r,h,c] of [[.35,5,.8,trim],[.78,4.6,.14,0x53b0bb],[1.6,.83,2,stone],[2.5,2.7,.54,trim],[3.3,.56,1.3,stone],[4,1.4,.4,trim]])
    add(new T.CylinderGeometry(r,r*.85,h,16),c,f.x,f.y+y,f.z)
  for(let i=0;i<12;i++){
    const t=i*PI/6
    box(f.x+2.62*cos(t),f.y+1.57,f.z+2.62*sin(t),.1,1.6,.1,0xace2ef)
  }
  for(const d of [220,254,288,4870,4900,4930]){
    const p=point(at(d),15)
    box(p.x,p.y+4,p.z,.65,11,.65,0x91603b)
    for(let j=0;j<8;j++){
      const a=j*PI/4
      add(new T.ConeGeometry(1.34,6,4),j%2?0x428841:0x377756,
        p.x-2*cos(a),p.y+10,p.z+2*sin(a),1.4,a)
    }
  }
}

export function vallScenery(ctx){
  return venue(ctx,d=>[teal,cream,teal,0xdb6334][Math.floor(d/20)%4],()=>0xcab693,
    kit=>{
      kit.pits(-146,160,1,teal)
      kit.stands(-156,181,-1,[teal,cream,tile])
      kit.stands(3690,3800,-1,[tile,cream,teal],false)
      houses(kit)
      streets(kit)
      aqueduct(kit)
      churches(kit)
      town(kit)
    })
}
