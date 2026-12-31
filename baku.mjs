import * as T from "three"
import {buildWalls,signage,roadBands,section} from "./trackside.mjs"

const stone=0xd6ac72,sand=0xf5d59a,slate=0x253348
const {sin,cos,PI}=Math

function fortress({at,point,box,add,profile}){
  // Follow the left barrier, keeping the tower bases out of the racing surface.
  const edge=d=>point(at(d),-section(profile,d).left-2.8)
  for(let d=2430;d<2780;d+=4){
    const p=edge(d),q=edge(d+4),x=(p.x+q.x)/2,z=(p.z+q.z)/2,y=(p.y+q.y)/2
    const w=Math.hypot(q.x-p.x,q.z-p.z),h=Math.atan2(p.z-q.z,q.x-p.x)
    box(x,y+3.5,z,w+.45,10,2.4,d%12===2?0xcca36a:stone,0,h)
    box(x,y+8.35,z,w+.45,.45,2.65,sand,0,h)
    for(const s of [-1,1]){
      box(x+s*w*.25*cos(h),y+9,z-s*w*.25*sin(h),w*.27,1.3,1.8,sand,0,h)
    }
    for(let k=0;k<4;k++){
      const t=sin(k*39+d)*.35*w
      box(x+t*cos(h),y+2+k*1.35,z-t*sin(h),1.2,.52,2.44,k%2?0xe4c18c:0xc19661,0,h)
    }
  }
  for(const d of [2440,2510,2593,2644,2690,2742,2772]){
    const p=point(at(d),-section(profile,d).left-6.7)
    const height=d===2593?18:14
    function ring(y,r,h,c){
      add(new T.CylinderGeometry(r,r,h,14),c,p.x,p.y+y,p.z)
    }
    ring(height/2-2,5.65,height+4,stone)
    for(const y of [2,8,height-1])ring(y,5.85,.46,sand)
    for(let j=0;j<14;j++){
      const a=j*PI/7
      box(p.x+5.23*sin(a),p.y+height+.75,p.z+5.23*cos(a),1.42,1.6,1.05,sand,0,a)
      box(p.x+5.59*sin(a),p.y+height-3.1,p.z+5.59*cos(a),.34,1.55,.18,0x513f36,0,a)
    }
    if(d===2593){
      box(p.x,p.y+21,p.z,.12,7,.12,slate)
      for(let j=0;j<3;j++)box(p.x+2,p.y+24-j*.8,p.z,4,.8,.08,[0x00b5df,0xe22446,0x00a363][j])
    }
  }
}

// Reuse window strips and roof lines instead of individual window meshes.
function streets({at,point,box,add,path}){
  const palette=[0xffdfa8,0xe4b38a,0xeedac0,0xb7d2d7,0xf6cb96]
  for(let d=0;d<5995;d+=23)for(const side of [-1,1]){
    if(side<0 && d>2410 && d<2800)continue
    if(side>0 && (d>4010 || d<160))continue
    if(side<0 && d>5530)continue
    const a=at(d),old=d>2360&&d<2810
    const offset=old?13:24+sin(d)*4
    const p=point(a,side*offset)
    if(path.some(q=>(q.x-p.x)**2+(q.z-p.z)**2<(old?11:17)**2))continue
    const floors=old?4:4+Math.floor(6*(1+sin(d*3.4))*.5)
    const w=old?14:20,h=floors*3.2
    const block=(l,y,width,height,depth,color)=>{
      const q=point(a,side*(offset+l),y)
      box(q.x,q.y,q.z,width,height,depth,color,0,a.h)
    }
    block(0,h/2-1,w,h+2,old?7:12,palette[d%5])
    block(0,h,w+.6,.75,old?7.6:12.6,0xffeee0)
    const face=old?-3.55:-6.05
    for(let j=0;j<floors;j++)block(face,1.8+3.2*j,w-1.6,1.95,.2,old?0x4c494a:0x345470)
    for(let j=-3;j<=3;j++){
      const x=j*w/8,q=point(a,side*(offset+face-.18))
      box(q.x+x*cos(a.h),q.y+h/2,q.z-x*sin(a.h),.52,h,.36,0xfce6cb,0,a.h)
    }
    if(old)for(let k=0;k<3;k++)block(face-.6,4+k*3.2,w,.3,1.5,0xcab59c)
  }
  // Close the outward-facing corners with a second row of old-town facades.
  for(const [x,z] of [[1394,133],[1394,151],[1394,169],[1411,166],[1429,172],[1445,187],[1463,192]]){
    const y=at(2640).y
    box(x,y+6,z,17.8,24,16,0xffd8a1)
    box(x,y+18,z,18,.7,16.3,0xffefd8)
    for(let j=0;j<5;j++){
      box(x,y+2+j*3.3,z-8,16,.21,.9,stone)
      for(let k=-2;k<=2;k++)box(x+k*3,y+3.4+j*3.3,z-8,1.8,2.4,.15,slate)
    }
  }
  for(const d of [2599,2606,2638,2678,2687,2730,2743,2812]){
    const p=point(at(d),10)
    if(path.some(q=>(q.x-p.x)**2+(q.z-p.z)**2<81))continue
    box(p.x,p.y+3,p.z,.46,7,.46,0x714833)
    add(new T.DodecahedronGeometry(3.35),0x558542,p.x,p.y+6,p.z)
  }
  // Three tapering glass towers on the skyline.
  for(let i=0;i<3;i++){
    const p=point(at(2840+i*52),-145)
    for(let k=0;k<12;k++){
      const r=19-k*k*.12
      add(new T.CylinderGeometry(r-1,r,9,10),k%2?0x3587af:0x539fbd,
        p.x+18*sin(k*.35+i),p.y+4+k*(9-i*.9),p.z+k*k*.21)
    }
  }
  // Promenade and water along the boulevard.
  for(let d=4700;d<5500;d+=20){
    const a=at(d),p=point(a,16),water=point(a,78)
    box(water.x,water.y-.9,water.z,23,.4,120,0x238ab7,0,a.h)
    box(p.x,p.y-.15,p.z,21,.4,8,0xdac6a0,0,a.h)
    box(p.x,p.y+3,p.z,.45,6,.45,0x885631)
    add(new T.DodecahedronGeometry(3.5),0x489055,p.x,p.y+6,p.z)
  }
  for(let d=5540;d<5990;d+=15){
    const p=at(d)
    for(let j=0;j<9;j++){
      const q=point(p,-15-j*1.5,1+j*.94)
      box(q.x,q.y,q.z,15.2,1.7,1.65,[0x159dc4,0xe9243e,0x1eae72][Math.floor(j/3)],0,p.h)
    }
    const roof=point(p,-24,13)
    box(roof.x,roof.y,roof.z,15.3,.65,19,0xf6faff,0,p.h)
    box(roof.x,roof.y-6,roof.z,.42,12,.42,slate)
  }
  for(let d=5650;d<6000;d+=14){
    const p=at(d)
    for(const [l,y,w,h,t,c] of [[22,4,14,9,12,0xe2e8ee],[16,2,12,4,.3,slate],[16,6.5,14,2,.4,0x28738b],[21,9,14,.5,14,0x0d90af]]){
      const q=point(p,l,y)
      box(q.x,q.y,q.z,w,h,t,c,0,p.h)
    }
  }
}

export function bakuScenery(ctx){
  const walls=buildWalls({...ctx,paint:(d,s)=>{
    if(d>=2570&&d<2795)return Math.floor(d/5)%2?0xf9f4e4:0xd32342
    return [0x097eac,0xe42a48,0x008d6b,0xf5f4ed][Math.floor(d/55+s+4)%4]
  }})
  const {attach}=signage(ctx)
  for(const d of [2602,2608,2614]){
    const a=ctx.at(d),p=ctx.point(a,section(ctx.profile,d).right-.15,2.3)
    ctx.box(p.x,p.y,p.z,2.4,1.8,.12,slate,0,a.h)
    for(const s of [-1,1])ctx.box(p.x+.09*sin(a.h),p.y+.32*s,p.z+.09*cos(a.h),1.05,.21,.15,0xffdc27,s*.7,a.h)
  }
  fortress(ctx)
  streets(ctx)
  const road=roadBands({...ctx,runoff:()=>0x928e89})
  return {walls,attach,road}
}
