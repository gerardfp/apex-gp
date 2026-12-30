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
  for(const d of [2460,3050]){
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
      const p=point(a,side*7)
      box(p.x,a.y+6.92,p.z,4.7,.18,.55,0xfff6b2,0,a.h)
    }
    if(d%15===0){
      const p=point(a,-13.7)
      box(p.x,a.y+3.4,p.z,1.6,7.4,1.2,cream,0,a.h)
    }
    if(d%30===0)building({...a,y:a.y+19},a.h,d,32,3)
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
  for(const d of [0,1540,2460,3050]){
    const a=at(d),sign=new T.Mesh(new T.BoxGeometry(.8,2.1,25),material)
    sign.rotation.y=a.h
    sign.position.set(a.x+cos(a.h),a.y+(d===1540?7:8),a.z-sin(a.h))
    world.add(sign)
  }
}
