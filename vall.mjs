import * as T from "three"
import {venue} from "./venues.mjs"

const stone=0xe0b57c,cream=0xffedcd,tile=0xbe5033,teal=0x007967,blue=0x1758a6
const {PI,sin,cos}=Math

function streets({at,point,block,light,clear,night,box,add,trees}){
  const stucco=[0xf1ba83,0xffe8c1,0xe29b81,0xf5cd8c,0xa9d0c3,0xf3dbbf]
  for(const s of [-1,1]){
    for(let d=1550;d<5170;d+=16){
      if(d>4700&&d<4910||s===1&&(d<1690||d>4040&&d<4470)||d>2610&&d<3040&&s<0)continue
      const a=at(d),l=s*(22+2*sin(d))
      if(!clear(point(a,l),19))continue
      const levels=2+Math.floor((sin(d*3+s)+1)*(d>3900?2:1.35)),h=levels*3.4+3
      const facade=stucco[(d/2+s)%stucco.length]
      block(d,l,h/2-2,15.9,h+4,12,facade)
      block(d,l,h+.22,16.3,.52,12.6,tile)
      // Windows, balconies and shop awnings share the venue's instanced batch.
      const windowColor=night&&d%3?0xffd18a:0x26415b
      for(let j=0;j<levels;j++){
        const y=4.8+j*3.4
        for(const x of [-5,0,5]){
          const p=point(a,l-s*6.08,y)
          p.x+=x*cos(a.h);p.z-=x*sin(a.h)
          light(p,2,2.4,.15,a.h,windowColor)
        }
        block(d,l-s*6.48,y-1.28,13,.24,1.1,cream,0,true)
        block(d,l-s*7,y-.58,13,.14,.12,0x243040,0,true)
      }
      block(d,l-s*6.1,1.25,10,2.6,.24,0x374852)
      block(d,l-s*6.85,2.9,11,.42,2,d%3?teal:tile)
    }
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

function aqueduct({at,point,add,box}){
  // Semicircular masonry arches beside the Sant Josep approach.
  const a=at(1405),p=point(a,31)
  const pos=(x,y)=>[p.x+cos(a.h)*x,p.y+y,p.z-sin(a.h)*x]
  const part=(x,y,w,h,t,c,r=0)=>box(...pos(x,y),w,h,t,c,r,a.h)
  for(let i=-5;i<=5;i++){
    const x=i*12
    part(x-6,.5,2.25,11,3.8,stone)
    part(x-6,5.8,2.9,.65,4.2,cream)
    for(let j=0;j<12;j++){
      const t=PI*(j+.5)/12
      part(x+5.45*cos(t),6+5.45*sin(t),1.54,1.25,3.6,j%2?stone:0xc39162,t-PI/2)
    }
    for(const s of [-1,1])part(x+s*5.15,10.6,1.8,3.5,3.45,stone)
  }
  part(66,.5,2.25,11,3.8,stone)
  part(0,12.35,134,2.3,3.6,stone)
  part(0,13.65,135,.45,4.1,cream)
}

function town({at,point,add,box,block,sign}){
  // The Assumpció tower changes from a square base to an octagonal belfry.
  for(const [d,l,k] of [[4435,154,1],[1786,170,.68]]){
    const p=point(at(d),l)
    const drum=(y,r,h,c)=>add(new T.CylinderGeometry(r*k,r*k,h*k,8),c,p.x,p.y+y*k,p.z)
    box(p.x,p.y+10*k,p.z,13*k,36*k,13*k,stone)
    for(const y of [12,22,28])box(p.x,p.y+y*k,p.z,14*k,1.2*k,14*k,cream)
    drum(35,7,14,stone)
    for(let i=0;i<8;i++){
      const t=(i+.5)*PI/4
      box(p.x+6.5*k*sin(t),p.y+36*k,p.z+6.5*k*cos(t),2.7*k,7*k,.32,0x49352c,0,t)
    }
    drum(42,8,2,cream);drum(46,5.5,7,stone);drum(50,6,1.5,cream)
    add(new T.ConeGeometry(5*k,9*k,8),blue,p.x,p.y+55*k,p.z)
    box(p.x,p.y+60*k,p.z,.35,5,.35,0x453533)
    box(p.x,p.y+61*k,p.z,3,.35,.35,0x453533)
    box(p.x+20,p.y+6,p.z,28,21,34,0xd39860)
    add(new T.SphereGeometry(11,12,8),blue,p.x+20,p.y+16,p.z)
  }
  // Open the street frontage around the town hall.
  block(4816,51,6,43,17,19,cream)
  for(const y of [3,9])for(let i=-3;i<=3;i++)
    block(4816+i*5,41,y,2.7,4,.45,0x255163)
  block(4816,40,6.6,20,.75,4,stone)
  block(4816,51,15,45,1.4,21,tile)
  sign(4816,40,12.5,17,1.7,"AJUNTAMENT","#00695f",PI/2)
  for(const [d,c] of [[4811,0xc41237],[4816,blue],[4821,teal]]){
    block(d,38,10,.12,8,.12,0x51483e)
    block(d,38,12,2.4,1.5,.16,c)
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
      streets(kit)
      aqueduct(kit)
      town(kit)
    })
}
