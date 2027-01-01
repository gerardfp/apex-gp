import * as T from "three"
import {buildWalls,signage,roadBands} from "./trackside.mjs"
import {trimLights} from "./jeddah.mjs"
const {sin,cos,PI}=Math
const white=0xf4f5ff,red=0xdb1633,blue=0x143986,steel=0x404963,glass=0x195477
const cyan=0x39e9ff,pink=0xff4aaa,gold=0xffce73

// Most details are boxes sharing one geometry, including lit windows and seats.
export function venue(ctx,paint,runoff,decorate){
  const lights=trimLights(),signs=signage(ctx)
  const walls=buildWalls({...ctx,paint})
  const road=roadBands({...ctx,runoff})
  const {at,point,box,path}=ctx
  const clear=(p,r)=>!path.some(q=>(q.x-p.x)**2+(q.z-p.z)**2<r*r)
  function block(d,l,y,w,h,t,c,tilt=0,lit=false){
    const a=at(d),p=point(a,l,y)
    if(lit)lights.light(p,w,h,t,a.h,c,tilt)
    else box(p.x,p.y,p.z,w,h,t,c,tilt,a.h)
  }
  function stands(start,end,side,colors,roof=true,step=12){
    for(let d=start;d<end;d+=step){
      const a=at(d),p=point(a,side*23)
      if(!clear(p,20))continue
      for(let j=0;j<9;j++){
        const l=side*(17+j*1.35)
        block(d,l,1+j*.9,12.4,1.8,1.5,colors[Math.floor(j/3)])
        for(let i=-5;i<=5;i+=2){
          const q=point(a,l,2.2+j*.9)
          q.x+=cos(a.h)*i;q.z-=sin(a.h)*i
          lights.light(q,1.32,.8,.68,a.h,[...colors,white,steel][Math.abs(i*3+j+d)%5])
        }
      }
      if(roof){
        block(d,side*27,6.6,.4,14,.4,steel)
        block(d,side*23,13.4,12.7,.58,19,white)
        block(d,side*13.4,13.4,12.35,.42,.18,colors[0],0,true)
      }
    }
  }
  function pits(start,end,side,color){
    for(let d=start;d<end;d+=12){
      block(d,side*24,4.7,12.3,11,15,white)
      block(d,side*16.4,2,10,4,.28,steel)
      block(d,side*16.3,7.8,12.1,4.3,.51,glass)
      block(d,side*16,5.1,12.1,.58,.23,color,0,true)
      block(d,side*22,10.6,12.3,.55,19,white)
    }
  }
  function trees(start,end,side,step=12){
    for(let d=start;d<end;d+=step){
      const p=point(at(d),side*(23+5*sin(d)))
      if(!clear(p,17))continue
      const h=7+2*sin(7*d)
      box(p.x,p.y+h/2-3,p.z,.65,h+6,.65,0x684329)
      ctx.add(new T.DodecahedronGeometry(h*.56),sin(d)>0?0x267748:0x649042,p.x,p.y+h,p.z)
    }
  }
  // Start slots correspond to the alternating lanes in resetGrid.
  for(let i=0;i<22;i++){
    const d=-3-i*4,l=i%2?2.6:-2.6
    block(d,l,.046,.16,.022,2.8,white)
    for(const s of [-1,1])block(d-.74,l+s*1.35,.05,1.6,.024,.13,white)
  }
  decorate({...ctx,walls,light:lights.light,sign:signs.sign,clear,block,stands,pits,trees})
  return {walls,road,attach(world){signs.attach(world);lights.attach(world)}}
}

function wheel({at,point,light,box,add},d,l,r,color){
  const a=at(d),base=point(a,l),y=base.y+r+7
  const angle=a.h+PI/2
  // Local wheel plane faces the approaching cars.
  const pos=(u,v)=>new T.Vector3(base.x+cos(angle)*u,y+v,base.z-sin(angle)*u)
  for(const s of [-1,1]){
    const p=pos(s*r*.22,-(r+9)/2)
    box(p.x,p.y,p.z,1.6,r+15,2,white,s*.37,angle)
  }
  for(const size of [r,r*.94])add(new T.TorusGeometry(size,.52,5,48),white,base.x,y,base.z,0,angle)
  for(let j=0;j<32;j++){
    const t=j*PI/16,p=pos(r*cos(t),r*sin(t))
    light(p,r*.18,.73,1.24,angle,j%2?color:white,t+PI/2)
    if(j%2===0)light(pos(r*.49*cos(t),r*.49*sin(t)),r,.32,.5,angle,color,t)
    box(p.x,p.y-1.6,p.z,3.8,2.75,3,j%2?color:steel,0,angle)
  }
  add(new T.CylinderGeometry(3,3,4,12),color,base.x,y,base.z,0,angle,PI/2)
}

export function singaporeScenery(ctx){
  return venue(ctx,d=>[0x004283,0x611b86,0x128787,0xb81f4e][Math.floor(d/48)%4],()=>0x457087,
    kit=>{
      const {at,point,box,light,stands,pits,block,night,clear,trees}=kit
      pits(-186,174,1,cyan)
      stands(-180,180,-1,[pink,blue,0x6327ad])
      stands(1460,1610,1,[blue,red,white])
      stands(3760,4030,-1,[pink,blue,white],false)
      trees(650,1360,1,26)
      trees(1920,2440,-1,22)
      // Anderson Bridge's pale side arches and diagonal steel bracing.
      for(const side of [-1,1]){
        for(let i=0;i<17;i++){
          const d=2756+5*i,t=PI*(i+.5)/17,h=5+7*sin(t)
          const l=side*8.15
          block(d,l,h,5.65,.64,.8,white,-Math.atan(.52*cos(t)))
          block(d,l,4.35,5.2,.42,.7,white)
          block(d,l,2.5+h/2,.27,h-4,.36,white)
          block(d,l,h+.43,5.65,.15,.25,gold,-Math.atan(.52*cos(t)),true)
          block(d,l,3.25,5.9,.26,.4,white,(i%2?1:-1)*.52)
        }
        for(const d of [2754,2840])block(d,side*8.5,3.8,2.1,8.5,2,white)
      }
      // Three hotel towers and a continuous cantilevered sky terrace.
      const a=at(4070),base=point(a,162)
      a.h-=.75
      for(let i=-1;i<=1;i++){
        const x=base.x+50*i*cos(a.h),z=base.z-50*i*sin(a.h)
        box(x,45,z,34,120,28,glass,0,a.h)
        for(let j=0;j<24;j++){
          light(new T.Vector3(x,10+4*j,z),34.4,1.35,28.5,a.h,night?(j%5===0?gold:0x66b2de):0xb7dcff)
        }
        for(const s of [-1,1])box(x+s*16*cos(a.h),47,z-s*16*sin(a.h),1.6,115,30,white,0,a.h)
      }
      box(base.x,106,base.z,174,6,40,white,0,a.h)
      light(new T.Vector3(base.x,108,base.z),175,1.6,41,a.h,cyan)
      for(let i=0;i<9;i++){
        const p=point(at(3950),70+i*9)
        if(clear(p,45))box(p.x,-5,p.z,65,.6,12,0x1d7ea1,0,at(3950).h)
      }
      wheel(kit,4550,85,43,cyan)
      for(let d=0;d<4920;d+=43){
        const p=point(at(d),(d%2?-1:1)*(83+43*sin(d)))
        if(!clear(p,36)||p.distanceTo(base)<110||d>3780&&d<4670)continue
        const h=30+Math.round(34*(1+sin(d*1.4)))
        box(p.x,p.y+h/2-7,p.z,22,h+14,21,night?0x152340:0x40668a)
        for(let k=4;k<h;k+=4)light(new T.Vector3(p.x,p.y+k,p.z),22.3,1.25,21.3,0,night?[0x4c79a5,0xffd697,0x21385a][(d+k)%3]:0x9ec5de)
        light(new T.Vector3(p.x,p.y+h,p.z),22.5,1.2,21.5,0,[pink,cyan,gold][d%3])
      }
    })
}

export function suzukaScenery(ctx){
  return venue(ctx,d=>[white,red,0x268357][Math.floor(d/10)%3],
    d=>d>5100&&d<5400?0x168958:d>3500&&d<3880||d>2000&&d<2300?0xc2a57a:0x619353,
    kit=>{
      const {block,stands,pits,trees,at,point,box,sign}=kit
      stands(-193,300,-1,[red,white,blue])
      pits(-196,185,1,red)
      stands(455,575,-1,[white,red,white],false)
      stands(848,936,1,[red,white,blue],false)
      stands(2590,2692,1,[red,white,red],false)
      stands(5070,5170,-1,[red,white,blue])
      wheel(kit,5100,-120,36,red)
      for(const s of [-1,1]){
        trees(680,1820,s)
        trees(1860,2210,s)
        trees(2450,4550,s,11)
        trees(4840,5010,s)
      }
      // The elevated return leg crosses Degner before 130R. Supports stand
      // outside the lower barriers; the existing deck supplies the underside.
      for(const s of [-1,1]){
        for(const d of [2299,2347]){
          const p=point(at(d),14*s)
          box(p.x,p.y+3,p.z,2.4,11,2.4,0x9198a3)
        }
        block(4690,s*14.8,-.52,58,1.05,.51,red)
      }
      sign(2305,0,9.25,17,1.38,"SUZUKA CIRCUIT","#c12030")
      // Chevron panels outside the hairpin.
      for(let d=2662;d<=2722;d+=10)sign(d,12,2.35,2.4,1.6,"❮","#ffe138",-.55)
    })
}

export function silverstoneScenery(ctx){
  return venue(ctx,d=>[blue,white,red,white][Math.floor(d/22)%4],
    d=>d>3480&&d<4150||d>5380&&d<5720?blue:0x5c9849,
    kit=>{
      const {at,point,box,block,stands,pits,trees,light,clear,sign}=kit
      pits(-160,200,1,red)
      // The Wing's long, folded roof above the pit boxes.
      for(let d=-160;d<=200;d+=12){
        const h=t=>13+Math.abs(Math.sin((t+160)*PI/120))*8
        const rise=h(d+6)-h(d-6),y=(h(d+6)+h(d-6))/2
        block(d,22,y,Math.hypot(12,rise)+.24,.85,25,white,-Math.atan(rise/12))
        block(d,10,y-.45,Math.hypot(12,rise)+.2,.65,.82,red,-Math.atan(rise/12))
        block(d,19,(y+10)/2,1.2,y-9,1.2,steel)
      }
      stands(-139,226,-1,[blue,white,red])
      stands(735,860,-1,[blue,white,blue],false)
      stands(1820,1940,1,[blue,white,red])
      stands(2720,3020,-1,[blue,blue,white])
      stands(3710,3860,1,[red,white,blue],false)
      stands(4880,5030,-1,[blue,white,red],false)
      stands(5490,5680,-1,[blue,red,white])
      for(const [from,to] of [[350,650],[1160,1610],[3080,3390],[4200,4770],[5130,5320]])trees(from,to,-1,22)
      // Airfield hangars and windsocks along Hangar Straight.
      for(let d=4290;d<4720;d+=84){
        const p=point(at(d),58)
        if(!clear(p,38))continue
        block(d,58,4,62,12,29,0x91999d)
        block(d,43,4,48,8,.35,steel)
        for(const s of [-1,1])block(d,58+s*7.5,12,64,.55,16,white,0)
        block(d,24,6,.22,14,.22,steel)
        for(let i=0;i<5;i++)block(d+i*.8,24,12.6-i*.12,.85,1.15-.12*i,1.15-.12*i,i%2?white:red)
      }
      for(const [d,name,side] of [[3780,"BECKETTS",1],[4030,"CHAPEL",-1],[4915,"STOWE",-1],[5475,"CLUB",1]]){
        sign(d,side*10.4,2.6,6,1.3,name,"#172652")
      }
      for(let d=3490;d<4110;d+=10){
        const side=Math.sin((d-3500)/44)>0?1:-1
        const p=at(d)
        if(!clear(point(p,side*19),16))continue
        block(d,side*19,1.2,.15,3,.15,steel)
        light(point(p,side*19,2.8),.12,1,2.1,p.h,d%20?red:blue)
      }
    })
}

const green=0x00875c,yellow=0xffd527

export function interlagosScenery(ctx){
  return venue(ctx,d=>[green,yellow,blue][Math.floor(d/18)%3],()=>green,
    ({at,point,block,clear,stands,pits,trees})=>{
      pits(-160,190,1,green)
      for(const [a,b,s] of [[-210,222,-1],[273,388,1],[745,980,1],[1300,1450,1],[3090,3290,1],[3730,4030,-1]])
        stands(a,b,s,[green,yellow,blue],a<0||a>3500)
      trees(650,1200,-1)
      trees(1430,1870,1)
      trees(2810,3120,-1)
      // Apartment blocks behind the outside of the Senna S and the back straight.
      for(let d=250;d<1510;d+=33){
        const l=83+31*sin(d),h=29+18*cos(d)
        if(!clear(point(at(d),l),35))continue
        block(d,l,h/2-5,21,h+12,17,d%2?0xefbe87:0xf9e2d5)
        for(let j=4;j<h;j+=4){
          block(d,l-8.6,j,17,1.8,.4,glass)
          block(d-10.55,l,j,.4,1.8,13,glass)
        }
      }
    })
}

export function spielbergScenery(ctx){
  return venue(ctx,d=>Math.floor(d/20)%2?white:red,
    d=>d>290&&d<480||d>1190&&d<1440||d>3580&&d<4030?red:0x78a942,
    ({at,point,add,block,clear,stands,pits})=>{
      pits(-150,180,1,red)
      stands(-145,223,-1,[red,white,red])
      for(const [a,b,s] of [[390,830,-1],[1150,1300,-1],[1930,2140,-1],[3590,3760,-1]])
        stands(a,b,s,[0xff701b,red,white],false)
      // Layered fir forests and faceted mountain silhouettes.
      for(let d=420;d<3910;d+=13){
        const l=-34-18*(1+sin(d)),p=point(at(d),l)
        if(!clear(p,21))continue
        const h=12+4*cos(d)
        add(new T.ConeGeometry(5,h+6,5),d%2?0x164637:0x287451,p.x,p.y+h/2-3,p.z)
        if(d%5===0){
          const q=point(at(d),-220)
          if(clear(q,150))add(new T.ConeGeometry(135,145+55*sin(d),7),0x42755c,q.x,q.y-15,q.z)
        }
      }
      // The steel arch on the inside of the uphill straight.
      const a=at(720),p=point(a,69)
      if(clear(p,50)){
        add(new T.TorusGeometry(32,1.85,5,28),steel,p.x,p.y+25,p.z,0,a.h+PI/2)
        block(720,69,4,12,10,26,0x69717d)
        block(720,69,10,14,2,28,red)
      }
    })
}

export function mexicoScenery(ctx){
  return venue(ctx,d=>[green,white,red][Math.floor(d/20)%3],
    d=>d>3510&&d<4000?0xd12682:green,
    ({at,point,block,clear,stands,pits,trees})=>{
      pits(-78,275,1,green)
      stands(-80,342,-1,[green,white,red])
      stands(1060,1250,-1,[red,white,green],false)
      stands(1940,2060,1,[green,white,red])
      for(const s of [-1,1]){
        trees(360,1020,s,11)
        trees(1370,1860,s)
        trees(2400,3360,s,10)
      }
      // Stadium bowl. Keep the hairpin's inside free of overlapping stands.
      for(const [a,b,s] of [[3560,3650,-1],[3650,3730,1],[3730,3840,1],[3840,3950,-1]]){
        const spacing=a===3730?4:9
        stands(a,b,s,[green,white,red],false,spacing)
        for(let d=a;d<b;d+=spacing){
          if(!clear(point(at(d),s*35),30))continue
          for(let i=0;i<8;i++)block(d,s*(29+i),10+i,14,2,1.4,[red,white,green][Math.floor(i/3)])
          block(d,s*37,11,14,23,1,steel)
          block(d,s*36,22,14,1.1,5,white)
          if(d%24<12){
            block(d,s*35,25,.22,6,.22,steel)
            for(let i=0;i<3;i++)block(d+1+i*1.6,s*35,27,1.65,2.7,.14,[green,white,red][i])
          }
        }
      }
    })
}

export function melbourneScenery(ctx){
  return venue(ctx,d=>[green,yellow,green,white][Math.floor(d/24)%4],()=>0x16865a,
    ({at,point,block,clear,stands,pits,trees})=>{
      pits(-186,196,1,green)
      stands(-190,230,-1,[green,yellow,green])
      for(const [a,b,s] of [[275,405,-1],[960,1100,-1],[1810,1970,-1],[3280,3410,1],[4050,4200,-1],[4630,4760,1]])
        stands(a,b,s,[green,white,yellow],false)
      for(const [a,b] of [[480,910],[1290,1780],[2020,3170],[3490,3990],[4850,5050]]){
        trees(a,b,-1,10)
        trees(a,b,1,24)
      }
      // Sailboats on the infield side of the lake drive.
      for(let d=2130;d<3230;d+=16){
        if(!clear(point(at(d),61),54))continue
        block(d,61,.05,30,1,89,0x2995bd)
        if(d%96!==18)continue
        block(d,47,1,10,1.4,3,white)
        block(d,47,8,.22,14,.22,steel)
        for(let j=0;j<7;j++)block(d+j*.45,47,14-1.8*j,1+.9*j,1.85,.3,j===4?yellow:white)
      }
      for(let d=3490;d<3840;d+=38){
        if(!clear(point(at(d),-105),40))continue
        const h=35+20*cos(d)
        block(d,-105,h/2-3,26,h+9,26,glass)
        for(let j=5;j<h;j+=5)block(d,-105,j,27,.7,27,white)
      }
    })
}

export function shanghaiScenery(ctx){
  return venue(ctx,d=>Math.floor(d/32)%2?red:white,()=>0x318e89,
    ({at,point,add,block,stands,pits,trees,clear})=>{
      pits(-330,68,1,red)
      stands(-326,70,-1,[red,white,red])
      // Twin glazed galleries spanning the main straight.
      for(const d of [-246,-52]){
        for(const s of [-1,1])block(d,17*s,10,6,23,3,steel)
        block(d,0,20,19,7,63,glass)
        for(const y of [16,20,24])block(d,0,y,20,.75,65,white)
        for(let i=-30;i<=30;i+=5)block(d+9.6,i,20,.24,7,.35,steel)
        block(d,0,25,24,.9,69,red)
      }
      for(const [a,b,s] of [[170,400,-1],[1090,1260,-1],[2600,2790,1],[4210,4480,-1]]){
        stands(a,b,s,[red,white,blue],false)
        // Overlapping parasol roofs.
        for(let d=a;d<b;d+=18){
          const p=point(at(d),s*24)
          if(!clear(p,21))continue
          block(d,s*24,7,.6,16,.6,steel)
          add(new T.CylinderGeometry(11,1,3,12),white,p.x,p.y+15,p.z)
          add(new T.CylinderGeometry(11,11,.4,12),red,p.x,p.y+16.5,p.z)
        }
      }
      trees(1380,2060,-1)
      trees(2980,4160,1,16)
    })
}

export function bahrainScenery(ctx){
  return venue(ctx,d=>Math.floor(d/32)%2?red:white,
    d=>d>500&&d<780||d>2430&&d<2700||d>4630&&d<4950?0xc52832:0xe6c28a,
    ({at,point,add,block,stands,pits,clear})=>{
      pits(-185,260,1,red)
      stands(-170,252,-1,[white,red,white])
      stands(480,710,-1,[red,white,red])
      stands(1210,1450,-1,[white,red,white])
      stands(4680,4860,-1,[red,white,red])
      const p=point(at(315),43)
      for(let i=0;i<8;i++){
        const r=11+i*.72,y=p.y+3+i*5
        add(new T.CylinderGeometry(r,r,6,20),glass,p.x,y,p.z)
        add(new T.CylinderGeometry(r+2,r+2,.85,20),white,p.x,y+2,p.z)
        for(let j=0;j<24;j++){
          const a=j*PI/12
          block(315+r*cos(a),43+r*sin(a),3+i*5,.7,4,.7,i%2?red:gold,0,true)
        }
      }
      add(new T.ConeGeometry(19,8,20),white,p.x,p.y+46,p.z)
      for(let d=620;d<4850;d+=57){
        const l=-87+17*sin(d),q=point(at(d),l)
        if(clear(q,58))add(new T.ConeGeometry(55,28+12*cos(d),8),d%2?0xc79257:0xe7be82,q.x,q.y-4,q.z)
      }
      for(let d=1270;d<2350;d+=28){
        const q=point(at(d),24)
        if(!clear(q,19))continue
        block(d,24,4,.72,12,.72,0x865434)
        for(let j=0;j<6;j++)add(new T.ConeGeometry(1.45,7,4),0x35794b,q.x,q.y+10,q.z,1.4,j*PI/3)
      }
    })
}

export function vegasScenery(ctx){
  return venue(ctx,d=>[0x4c157e,0x97215c,0x145179][Math.floor(d/38)%3],()=>0x575365,
    ({at,point,add,block,clear,stands,pits,light})=>{
      pits(-186,70,1,pink)
      stands(-160,75,-1,[pink,blue,white])
      stands(1310,1480,-1,[cyan,blue,pink],false)
      stands(4950,5080,1,[pink,white,blue])
      const p=point(at(1810),-80,41)
      add(new T.SphereGeometry(45,28,18),0x241651,p.x,p.y,p.z)
      // Luminous bands follow the sphere, with a different hue at each latitude.
      for(let j=-9;j<=9;j++){
        const y=j*4.5,r=Math.sqrt(45*45-y*y)
        add(new T.TorusGeometry(r,1.52,5,36),[cyan,blue,pink,gold][Math.floor((j+9)/5)],p.x,p.y+y,p.z,0,0,PI/2)
      }
      for(const s of [-1,1])for(let d=3170;d<4990;d+=63){
        const l=s*(52+12*sin(d)),h=43+32*cos(d),c=[pink,cyan,gold,0xbd60ff][Math.floor(d/63)%4]
        if(!clear(point(at(d),l),35))continue
        block(d,l,h/2-4,42,h+10,29,d%2?0x283354:0x493057)
        for(let i=4;i<h;i+=5){
          block(d,l-s*14.6,i,40,.8,.3,c,0,true)
          block(d+21.1,l,i,.3,.8,27,c,0,true)
        }
        for(const x of [-20,20])block(d+x,l-s*15,h/2,.8,h,.7,c,0,true)
        block(d,l,h+1,44,2,31,c,0,true)
      }
      for(let d=3210;d<4900;d+=18){
        const a=at(d)
        for(const s of [-1,1])light(point(a,s*11,1.28),18,.15,.23,a.h,s<0?pink:cyan)
      }
    })
}

// Right-hand bend. Smooth transitions keep the camera level at the joins.
export function monumentalBank(d){
  const u=Math.max(0,Math.min(1,(273.5-Math.abs(d-2490))/96))
  return -.24*u*u*(3-2*u)
}

export function madridScenery(ctx){
  return venue(ctx,d=>[red,white,0x79316c][Math.floor(d/25)%3],d=>d>2200&&d<2800?red:0xbba080,
    ({at,point,clear,block,stands,pits,trees})=>{
      pits(-145,108,1,red)
      stands(-160,140,-1,[red,yellow,red])
      stands(2210,2780,-1,[red,yellow,red],false,10)
      for(let d=2210;d<2780;d+=10){
        block(d,-33,10,14,24,7,0xa85438)
        for(let i=0;i<6;i++)block(d,-(29+i),10+i,14,2,1.6,i%3?red:yellow)
        block(d,-30,20,14,.7,12,white)
        block(d,-24,20,14,.8,.4,red)
      }
      // Exhibition halls and their paired portal frames.
      for(const s of [-1,1])for(let d=500;d<1240;d+=105){
        if(!clear(point(at(d),s*55),49))continue
        block(d,s*55,4,82,18,55,0xded7c6)
        block(d,s*27,6,78,8,.6,glass)
        for(const x of [-37,37])block(d+x,s*26,7,2,16,2,red)
        block(d,s*26,15,76,2,2,red)
        for(let i=-30;i<=30;i+=10)block(d+i,s*55,14,5,2,54,white)
      }
      for(const s of [-1,1]){
        trees(1400,2060,s,19)
        trees(3100,3720,s,21)
        trees(4000,4480,s,17)
      }
      stands(4510,4640,1,[red,yellow,red])
      stands(4960,5110,-1,[red,white,red])
    })
}

export function austinScenery(ctx){
  return venue(ctx,d=>[red,white,blue][Math.floor(d/24)%3],
    d=>d>810&&d<1710||d>3450&&d<4560?[blue,white,red][Math.floor(d/13)%3]:0x859e51,
    ({at,point,add,box,stands,pits,trees})=>{
      pits(-166,155,-1,blue)
      stands(-175,200,1,[red,white,blue])
      for(const [a,b,s] of [[255,393,1],[1210,1390,-1],[2180,2320,1],[3350,3500,1],[4930,5110,1]])
        stands(a,b,s,[red,white,blue],false)
      trees(1770,2120,1)
      trees(2450,3150,-1,23)
      // Observation deck with a curved red canopy and white lattice supports.
      const a=at(4300),p=point(a,80)
      const part=(x,y,z,w,h,t,c,tilt=0)=>box(p.x+x,p.y+y,p.z+z,w,h,t,c,tilt)
      for(const s of [-1,1]){
        part(s*4,32,0,1.4,74,7,white)
        for(let i=0;i<8;i++)part(0,4+i*8,s*4,11,.85,.85,white,i%2?PI/4:-PI/4)
      }
      part(0,66,0,23,4,17,glass)
      part(0,63,0,25,1.3,18,white)
      for(let z=-8;z<=8;z+=2){
        part(-7,29,z,.85,64,.85,red)
        for(let i=0;i<10;i++){
          const t=(i+.5)*PI/20
          part(5-12*cos(t),61+12*sin(t),z,2.2,.9,.9,red,PI/2-t)
        }
        part(12,73,z,14,.9,.9,red)
      }
    })
}

export function zandvoortScenery(ctx){
  const orange=0xff6909,sand=0xe6ca8c
  return venue(ctx,d=>[orange,white,blue][Math.floor(d/24)%3],()=>sand,
    ({at,point,add,block,clear,stands,pits})=>{
      pits(-160,213,1,orange)
      stands(-160,272,-1,[orange,white,orange])
      for(const [a,b,s] of [[333,542,-1],[845,1000,1],[2240,2400,-1],[3090,3220,-1],[3520,3670,-1],[3760,3960,-1]]){
        stands(a,b,s,[orange,orange,red],false,a===845?6:9)
        for(let d=a;d<b;d+=25){
          if(!clear(point(at(d),s*28),21))continue
          block(d,s*28,12,.18,12,.18,steel)
          for(let i=0;i<3;i++)block(d+2,s*28,17-i*.87,4,.9,.13,[red,white,blue][i])
        }
      }
      // Keep dune footprints clear of both approaches to the narrow infield.
      for(const s of [-1,1])for(let d=540;d<3480;d+=26){
        const l=s*(52+15*sin(d)),p=point(at(d),l)
        if(!clear(p,36))continue
        const h=12+6*cos(d)
        const mound=new T.IcosahedronGeometry(1,0).scale(25,h,24)
        add(mound,d%3?sand:0x9fba58,p.x,p.y-2,p.z)
        for(let j=-2;j<=2;j++)block(d+j,l-s*8,h*.63,.33,3,.4,0x829c41,j*.21)
      }
    })
}

export function hungaroringScenery(ctx){
  return venue(ctx,d=>[red,white,green][Math.floor(d/22)%3],
    d=>d>2030&&d<2200?green:0xbba16d,
    ({at,point,add,block,clear,stands,pits,trees})=>{
      pits(-170,192,1,red)
      stands(-177,240,-1,[red,white,green])
      // A folded canopy above the grandstand facing the garages.
      for(let d=-165;d<235;d+=16){
        for(const s of [-1,1])block(d+4*s,-23,15,8.6,.6,19,white,s*.28)
        block(d,-13.6,14,.32,2.4,.32,red)
      }
      for(const [a,b,s] of [[280,450,-1],[768,950,1],[2040,2160,-1],[3190,3340,-1],[3470,3600,1],[3700,3940,-1]])
        stands(a,b,s,[red,white,green],false)
      for(const s of [-1,1]){
        for(const [a,b] of [[470,757],[970,2000],[2210,3050]])trees(a,b,s,10)
        for(let d=490;d<3330;d+=38){
          const p=point(at(d),s*(74+10*sin(d)))
          if(!clear(p,55))continue
          add(new T.IcosahedronGeometry(1,0).scale(46,27+10*sin(d),43),0x487e35,p.x,p.y-7,p.z)
          for(let j=-2;j<=2;j++)
            add(new T.ConeGeometry(5,14,6),0x275838,p.x+j*7,p.y+16+5*cos(j+d),p.z)
        }
      }
      for(const [d,s] of [[2064,-1],[2185,1]])for(let j=0;j<4;j++)
        block(d+j*4,s*9.5,.67,.5,1.35,.5,j%2?white:red)
    })
}

export function yasScenery(ctx){
  const aqua=0x13cdd0
  return venue(ctx,d=>Math.floor(d/32)%2?0x125886:white,()=>aqua,
    ({at,point,block,clear,stands,pits,night})=>{
      pits(-124,149,-1,aqua)
      stands(-132,180,1,[blue,aqua,white])
      stands(1210,1390,1,[blue,white,aqua])
      stands(2440,2600,1,[aqua,white,blue])
      stands(3470,3750,1,[blue,white,aqua])
      // Each hotel wing has a curved shell of crossed, luminous ribs.
      for(const s of [-1,1]){
        const hue=night?(s<0?0xab61ff:cyan):white
        for(let i=-8;i<=8;i++){
          const d=4580+i*6,h=19+14*Math.sqrt(1-(i/9)**2)
          block(d,s*34,h/2-3,6.4,h+6,30,glass)
          for(let j=5;j<h;j+=5)block(d,s*18.8,j,6.3,.55,.5,white)
          block(d,s*34,h,6.5,1.2,33,hue,0,true)
          for(let j=3;j<h;j+=7)for(const slope of [-1,1])
            block(d,s*(17.3-1.6*sin(j*PI/h)),j,9.3,.42,.45,hue,slope*.85,true)
        }
      }
      block(4580,0,13,16,6,40,glass)
      for(const y of [10,16])block(4580,0,y,17,.6,40,white,0,true)
      for(let j=-8;j<=8;j++)block(4571.8,j*2.2,13,.4,6,.45,night?pink:blue,0,true)
      // Moored yachts along the marina, behind the outside barrier.
      for(let d=3780;d<4100;d+=26){
        if(!clear(point(at(d),46),41))continue
        block(d,46,-1,36,1.6,63,0x137da0)
        block(d,31,1,20,3,7,white)
        block(d,31,3,14,2,6,night?0xffd692:glass,0,night)
        block(d,31,4.2,15,.55,7,white)
        block(d,31,5.3,8,2,5,night?0xffd692:glass,0,night)
        block(d,31,6.4,9,.5,6,white)
        block(d,31,9,.22,6,.22,steel)
        block(d,31,12,.5,.5,.5,gold,0,true)
      }
    })
}
