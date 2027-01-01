import * as T from "three"

// Distances from the grid, with an uninterrupted descent under the hotel.
// A ground raster alone follows the hotel roof instead of the tunnel.
const levels=[[0,0],[150,1],[265,3],[340,9],[560,28],[790,39],[870,40],[990,37],[1130,26],[1200,22],[1310,16],[1380,13],[1500,6],[1550,5],[1790,5],[1920,4],[2070,0],[2160,-1],[2370,0],[2540,-1],[2880,-1],[3040,-1],[3200,0],[3337,0]]
export function monacoHeight(t){
  const d=(t-Math.floor(t))*3337
  const i=levels.findIndex(([s])=>s>d)
  const [x,y]=levels[i-1],[u,v]=levels[i],f=(d-x)/(u-x)
  const [px,py]=levels[i-2]??[x-100,y]
  const [nx,ny]=levels[i+1]??[u+100,v]
  return y+(v-y)*f*f*(3-2*f)+(u-x)*f*(1-f)*((1-f)*(v-py)/(u-px)-f*(ny-y)/(nx-x))
}

const navy=0x172b46, cream=0xffeed3, red=0xee3045, glass=0x33728a, white=0xffffff
const {cos,sin,PI}=Math
export function monacoScenery({box,add,at,point,path,length}){
  // Keep the marina below the quay. Layer the yachts around Port Hercule.
  const sea=new T.PlaneGeometry(1100,1150)
  add(sea,0x039eb9,270,-3.3,-475,0,0,-PI/2)
  function yacht(x,z,h,size){
    const deck=(u,y,v,w,b,d,c)=>box(x+size*(u*cos(h)+v*sin(h)),y,z+size*(v*cos(h)-u*sin(h)),w*size,b,d*size,c,0,h)
    deck(0,-1.7,0,23,3.8,6,white)
    deck(0,.1,0,22,.55,6.1,navy)
    deck(0,.6,0,23,.5,6.4,cream)
    deck(1,1.8,0,15,2,5.5,white)
    deck(1,2.5,0,15.2,.9,5.6,glass)
    deck(1,3.2,0,16,.5,6,white)
    deck(2,4.2,0,10,1.7,4.5,navy)
    deck(2,5,0,11,.4,5,white)
    deck(3,6.9,0,.2,4,.2,white)
    deck(4,8.2,0,2,.8,.15,red)
    deck(4,7.5,0,2,.6,.15,white)
    deck(1,5.85,0,4,.85,2,white)
    deck(1,6.6,0,1.3,1,1.3,white)
  }
  for(let i=0;i<16;i++){
    yacht(-184,-165-i*16,.14,.82+(i%4)*.14)
    yacht(-110+i*17,-117-Math.max(0,i-12)*4,PI/2,1+(i%3)*.14)
    if(i%2===0)yacht(-55+i*20,-264,.55,1.5)
  }
  for(let i=0;i<100;i++)box(-160+(i*79)%500,-3.23,-140-(i*43)%400,2+i%8,.025,.42,0x75edeb)
  // Apartment terraces, shop awnings and rooftop villas.
  const palette=[0xffd7a2,0xf6ede5,0xe89a7b,0xf8c670,0xf0cbb8]
  function building(p,h,i,w,floors){
    const local=(u,y,v,a,b,d,c)=>box(p.x+u*cos(h)+v*sin(h),p.y+y,p.z+v*cos(h)-u*sin(h),a,b,d,c,0,h)
    const col=palette[i%5]
    local(0,floors*1.65-6,0,w,floors*3.3+12,15,col)
    for(let k=0;k<floors;k++){
      local(0,k*3.3+1.6,0,w*.91,1.9,15.15,glass)
      local(0,k*3.3+2.9,0,w+.8,.4,17,cream)
    }
    for(let j=-1;j<2;j++)local(j*w*.28,floors*1.65,0,.61,floors*3.3,15.4,col)
    local(0,3.25,0,w,1,18,i%2?red:0x128991)
    local(0,floors*3.3+.7,0,w*.64,1.4,10,cream)
  }
  const away=(p,r)=>!path.some(q=>(q.x-p.x)**2+(q.z-p.z)**2<r*r)
  for(let i=0;i<length/25;i++){
    const d=i*25,a=at(d)
    for(const s of [-1,1]){
      if(d>1480&&d<3050&&s<0 || d>1530&&d<1910)continue
      const p=point(a,s*28)
      if(away(p,25))building(p,a.h,i+(s+1),22,4+(i*7)%6)
    }
    if(i%2===0){
      const p=point(a,-68)
      if((d<1450 || d>3100)&&away(p,40))building(p,a.h,i,36,9+i%8)
    }
  }
  // Trees screen the villas on the climb and shade the Casino approaches.
  for(let d=285;d<1440;d+=14){
    if(d>580&&d<740||d>1120&&d<1350)continue
    const a=at(d),p=point(a,d%3?-11:11)
    if(!away(p,9))continue
    box(p.x,p.y+3,p.z,.47,7,.47,0x76513a)
    add(new T.DodecahedronGeometry(3.3+d%4*.44),d%3?0x287454:0x508641,p.x,p.y+7,p.z)
    add(new T.IcosahedronGeometry(2.7),0x6da34b,p.x+1,p.y+9,p.z)
  }
  // Moorings just beyond the tunnel. Keep hulls clear of the chicane.
  for(let d=1940;d<2120;d+=28){
    const a=at(d),p=point(a,-33)
    if(!away(p,27))continue
    yacht(p.x,p.z,a.h+PI/2,1.55)
    box(p.x,9,p.z,.22,19,.22,white)
    for(let i=0;i<3;i++)box(p.x,13+i*2,p.z,5-i, .19,.23,white,0,a.h)
  }
  // Twin pavilion roofs in the Casino sector.
  const casino=at(895)
  for(const s of [-1,1]){
    const p=point(casino,s*37)
    if(!away(p,26))continue
    for(const side of [-1,1]){
      const x=p.x+side*14*cos(casino.h),z=p.z-side*14*sin(casino.h)
      box(x,p.y+9,z,10,27,10,cream,0,casino.h)
      add(new T.CylinderGeometry(4,6,5,8),0x357571,x,p.y+25,z)
      add(new T.ConeGeometry(4,8,8),0x2b535e,x,p.y+31,z)
      box(x,p.y+36,z,.3,4,.3,0xffb400)
    }
  }
  for(const d of [0,510,1010,2460,3050]){
    const a=at(d)
    for(const s of [-1,1]){
      const p=point(a,s*12)
      box(p.x+cos(a.h),p.y+4,p.z-sin(a.h),.65,8,.65,navy,0,a.h)
    }
  }
  // Red-and-white boards mark the braking points beside the harbour.
  for(const d of [220,1070,1220,1920,2000,2350,2890]){
    const a=at(d),p=point(a,-12.7)
    box(p.x,p.y+2,p.z,.2,4,.2,navy)
    box(p.x,p.y+3.6,p.z,.22,1.8,2.4,red,0,a.h)
    box(p.x,p.y+3.6,p.z,.26,.56,2.4,white,0,a.h)
  }
  // Palm trees beside the waterfront and in the upper town.
  for(let d=0;d<length;d+=36){
    if(d>1520&&d<1930)continue
    const p=point(at(d),d>2450&&d<3000?-16:16)
    if(!away(p,14))continue
    box(p.x,p.y+2,p.z,.47,10,.47,0x8c5c37)
    for(let j=0;j<7;j++){
      const r=j*2*PI/7
      add(new T.ConeGeometry(.92,5,4),j%2?0x00a877:0x006a55,p.x+2*cos(r),p.y+6.6,p.z-2*sin(r),-1.86,r)
    }
  }
  // Roof and lighting follow the bend through the tunnel.
  for(let d=1540;d<1900;d+=5){
    const a=at(d)
    box(a.x,a.y+7.6,a.z,7,1.2,32,0x263346,0,a.h)
    const wall=point(a,13.7)
    box(wall.x,a.y+3.4,wall.z,7,7.4,1.2,0x657088,0,a.h)
    for(const side of [-1,1]){
      const p=point(a,side*3.6)
      box(p.x,a.y+6.92,p.z,4.8,.18,.43,0xffb536,0,a.h)
    }
    for(const side of [-1,1]){
      const panel=point(a,side*7.9)
      box(panel.x,a.y+2.7,panel.z,5.5,3.2,.35,0x1e416d,0,a.h)
      box(panel.x,a.y+4.3,panel.z,5.5,.15,.4,0x839bb5,0,a.h)
    }
    if(d%15===0){
      const p=point(a,-13.7)
      box(p.x,a.y+3.4,p.z,1.6,7.4,1.2,cream,0,a.h)
    }
    // The hotel base extends 12 m down. Embed it within the 7–8.2 m roof slab.
    if(d%30===0)building({...a,y:a.y+19.65},a.h,d,32,3)
  }
}

export function monacoSigns(world,at){
  const canvas=document.createElement("canvas")
  canvas.width=1024;canvas.height=96
  const ctx=canvas.getContext("2d")
  ctx.fillStyle="#d91136";ctx.fillRect(0,0,1024,96)
  ctx.fillStyle="white";ctx.font="italic 900 68px sans-serif";ctx.textAlign="center"
  ctx.fillText("M O N A C O    /    A P E X   G P",512,73)
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace
  const material=new T.MeshBasicMaterial({map})
  const green=canvas.cloneNode()
  const g=green.getContext("2d")
  g.fillStyle="#008268";g.fillRect(0,0,1024,96)
  g.fillStyle="#fff";g.font=ctx.font;g.textAlign="center";g.fillText("◆    M O N T E   C A R L O    ◆",512,73)
  const greenMap=new T.CanvasTexture(green)
  greenMap.colorSpace=T.SRGBColorSpace
  const casino=new T.MeshBasicMaterial({map:greenMap})
  for(const d of [0,510,1010,1540,2460,3050]){
    const a=at(d),sign=new T.Mesh(new T.BoxGeometry(.8,2.1,25),d===1010?casino:material)
    sign.rotation.y=a.h
    sign.position.set(a.x+cos(a.h),a.y+(d===1540?7:8),a.z-sin(a.h))
    world.add(sign)
  }
}

import {buildWalls,roadBands,signage} from "./trackside.mjs"

export const monacoProfile={
  widths:[[0,7,8,8],[195,6,7,7],[262,5.8,9,7.2],[312,5.6,6.4,6.4],
    [715,5.6,6.4,6.4],[840,6,7.5,7.5],[960,6,7.6,7.5],[1100,5.3,6.4,6.4],
    [1170,5.4,7.7,6.8],[1250,5,6.4,6.4],[1310,5.6,7,7.6],[1360,5,6.4,6.4],
    [1490,5.3,6.4,6.7],[1550,6.2,7,7],[2020,6.2,7,7],[2140,5.6,7,8],
    [2180,5.7,7.2,7.2],[2220,5.6,7,7],[2400,5.4,6.8,6.8],[2520,5.8,7.2,7.2],
    [2800,5.8,7.2,7.2],[2950,5.2,6.6,6.6],[3090,5.3,6.7,6.7],[3220,7,8,8],[3337,7,8,8]],
  kerbs:[[247,278,1],[288,307,-1],[727,759,-1],[800,901,-1],[933,972,1],
    [1157,1186,1],[1283,1336,-1],[1399,1425,1],[1474,1507,1],
    [2136,2162,-1],[2163,2188,1],[2195,2216,-1],[2420,2451,-1],
    [2576,2605,-1],[2614,2645,1],[2746,2770,1],[2775,2807,-1],
    [2970,3005,1],[3056,3087,1],[3110,3150,-1]],
  bridges:[],braking:[[262,-1],[1170,-1],[2150,1],[2759,-1],[2982,-1]]
}

// Each row of the atlas is one stretch of the city. Repeat along the wall,
// preserving the direction of the lettering on opposite sides of the street.
const panels=[
  ["#101622","#75dbff","◆   A P E X   ◆"],["#008268","#ffffff","MONTE  CARLO"],
  ["#16151f","#ffd363","◆   MONACO   ◆"],["#19469a","#ffffff","APEX   //   GP"],
  ["#981432","#ffffff","PORT   HERCULE"],["#828992","#ffffff",""]]
function zone(d,s){
  if(d<730)return 0
  if(d<1060)return 1
  if(d<1540)return 2
  if(d<1900)return 5
  if(d<2210)return s<0?4:1
  if(d<2530)return s<0?5:0
  return d<2860?3:2
}
function wallArt(world,{segments,step}){
  const canvas=document.createElement("canvas")
  canvas.width=512;canvas.height=512
  const ctx=canvas.getContext("2d")
  ctx.font="italic 900 39px sans-serif";ctx.textAlign="center"
  panels.forEach(([bg,ink,label],i)=>{
    ctx.fillStyle=bg;ctx.fillRect(0,i*64,512,64)
    if(i===5){
      for(const y of [0,21,42]){
        ctx.fillStyle="#c8ced6";ctx.fillRect(0,i*64+y,512,6)
        ctx.fillStyle="#434d5b";ctx.fillRect(0,i*64+y+15,512,6)
      }
    }else{
      ctx.fillStyle=ink;ctx.fillText(label,256,i*64+45)
      ctx.fillRect(0,i*64+59,512,3)
    }
  })
  const pos=[],uv=[]
  segments.forEach((pair,i)=>pair.forEach(({p,q},j)=>{
    const side=j?1:-1,row=zone((i+.5)*step,side)
    const dx=q.x-p.x,dz=q.z-p.z,k=.195*side/Math.hypot(dx,dz)
    for(const [t,h] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){
      const a=t?q:p
      pos.push(a.x+dz*k,a.y+h*1.25-.03,a.z-dx*k)
      uv.push(-side*(i+t)/4,1-(row+.96-.92*h)/8)
    }
  }))
  const g=new T.BufferGeometry()
  g.setAttribute("position",new T.Float32BufferAttribute(pos,3))
  g.setAttribute("uv",new T.Float32BufferAttribute(uv,2))
  const map=new T.CanvasTexture(canvas)
  map.anisotropy=4;map.wrapS=T.RepeatWrapping;map.colorSpace=T.SRGBColorSpace
  world.add(new T.Mesh(g,new T.MeshBasicMaterial({map,side:T.DoubleSide})))
}
export function monacoStreet(kit){
  const {at,point,box,length,path}=kit
  const walls=buildWalls({...kit,paint:()=>0x343b47})
  const road=roadBands({...kit,runoff:d=>d>1540&&d<1900?0x303341:0x827d80})
  const signs=signage(kit)
  for(let d=0;d<length;d+=9){
    const a=at(d),b=at(d+3)
    if(Math.abs(Math.sin(a.h-b.h))<.055)
      box((a.x+b.x)/2,(a.y+b.y)/2+.012,(a.z+b.z)/2,3,.015,.14,0xdedbd6,Math.atan2(a.y-b.y,3),a.h)
  }
  for(const d of [204,1008,2370,2900]){
    const a=at(d)
    for(let i=-5;i<=5;i++){
      const p=point(a,i*.91)
      box(p.x,p.y+.02,p.z,2.4,.02,.46,0xd9d8d1,Math.atan2(at(d-1).y-at(d+1).y,2),a.h)
    }
  }
  // Stepped temporary stands above the harbour, with flags on the top deck.
  for(let d=2300;d<2860;d+=16){
    const a=at(d),p=point(a,16)
    if(path.some(q=>Math.hypot(q.x-p.x,q.z-p.z)<13))continue
    for(let row=0;row<7;row++){
      const r=point(a,10+row*1.55)
      box(r.x,r.y+row*.58,r.z,16,2+row,1.65,navy,0,a.h)
      for(let j=0;j<12;j++){
        const u=(j-5.5)*1.3
        box(r.x+u*cos(a.h),r.y+1.4+row*1.08,r.z-u*sin(a.h),1.2,.82,.85,
          [red,white,0x297aba,0xffb720,cream][(d+j*7+row*3)%5],0,a.h)
      }
    }
    const f=point(a,20)
    box(f.x,f.y+6,f.z,.12,12,.12,navy)
    for(let k=0;k<2;k++)box(f.x+cos(a.h),f.y+11.7-k*.62,f.z-sin(a.h),2,.62,.09,k?white:red,0,a.h)
  }
  return {road,walls,attach(world){wallArt(world,walls);signs.attach(world)}}
}
