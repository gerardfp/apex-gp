import * as T from "three"
import {buildWalls,signage,roadBands} from "./trackside.mjs"

export function montrealScenery(ctx){
  const {at,point,box,add,path,length}=ctx
  const red=0xcc122b,white=0xf5f2ef,steel=0x455362
  const walls=buildWalls({...ctx,paint:(d,s)=>{
    if(s===1 && d>4148 && d<4210)return 0x134fa7
    if(d>4040 || d<350 || d>2820 && d<3010)return Math.floor(d/12)%2?red:white
    return Math.floor(d/25)%5?0xc1c5cb:red
  }})
  const {sign,attach}=signage(ctx)
  for(const d of [4175,4197])sign(d,8.85,.65,19,1.12,"BIENVENUE AU QUÉBEC","#134fa7",-Math.PI/2)
  // Pit garages on the right, covered grandstands opposite.
  for(let d=-125;d<190;d+=12){
    const a=at(d)
    function block(l,y,w,h,t,c){
      const p=point(a,l,y)
      box(p.x,p.y,p.z,w,h,t,c,0,a.h)
    }
    block(25,4,12.2,9,13,white)
    block(18.4,2,10,4,.3,steel)
    block(18.4,6.6,12,2.4,.4,0x275272)
    block(24,9.3,12.5,.65,17,red)
  }
  for(const [from,to,side] of [[-142,214,-1],[350,428,1],[2760,2856,-1],[4030,4100,-1]]){
    for(let d=from;d<to;d+=10){
      const a=at(d)
      for(let j=0;j<10;j++){
        const p=point(a,side*(17+j*1.35),1+j*.82)
        box(p.x,p.y,p.z,10.3,1.6,1.5,steel,0,a.h)
        for(let k=-4;k<=4;k++){
          box(p.x+k*Math.cos(a.h),p.y+1.1,p.z-k*Math.sin(a.h),.83,.85,.77,
            [red,white,red,0x2466ac,0xe68c32][Math.abs(k*7+j*3+d)%5],0,a.h)
        }
      }
      const p=point(a,side*27)
      box(p.x,p.y+6,p.z,.33,13,.4,steel)
      box(p.x,p.y+12.6,p.z,10.4,.4,13,white,0,a.h)
    }
  }
  // Tree lines, with clearance for the returning lane at the hairpin.
  for(let d=245;d<length-170;d+=8)for(const side of [-1,1]){
    if(side<0 && (d<440 || d>2740 && d<2890 || d>4010))continue
    const a=at(d),p=point(a,side*(21+5*Math.sin(d)))
    if(path.some(q=>(q.x-p.x)**2+(q.z-p.z)**2<225))continue
    const h=7+3*Math.sin(d*1.37)
    box(p.x,p.y+h/2-2,p.z,.55,h+5,.55,0x614637)
    add(new T.DodecahedronGeometry(h*.52),d%3?0x247044:0x669836,p.x,p.y+h,p.z)
  }
  const road=roadBands({...ctx,runoff:d=>d>4075&&d<4205?0x368875:0x879392})
  return {walls,attach,road}
}
