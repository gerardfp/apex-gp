import * as T from "three"
const {sin,cos,PI}=Math

const red=0xe41730,white=0xfffaf2,green=0x008850,ink=0x172332,steel=0x82909d
const tricolor=[green,white,red]
const sectors=[
  [610,"RETTIFILO",-1],[1820,"ROGGIA",1],[3630,"ASCARI",1],[4810,"PARABOLICA",-1]
]
const stands=[
  [-205,180,-1,true],[475,603,-1,false],[625,700,1,false],
  [1700,1820,1,false],[1920,2000,-1,false],[3520,3620,1,false],
  [3710,3835,-1,false],[4660,4820,-1,false],[4830,5190,-1,false],
  [5220,5510,-1,true]
]
export function monzaRunoff(d){
  return sectors.some(([start])=>d>start-50 && d<start+(start===4810?410:start===3630?245:110))
}

function paint(w,h,draw){
  const cv=document.createElement("canvas")
  cv.width=w;cv.height=h
  draw(cv.getContext("2d"),w,h)
  const map=new T.CanvasTexture(cv)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=4
  return new T.MeshBasicMaterial({map,side:T.DoubleSide})
}

// All spectator terraces share one atlas and one draw call.
function crowdMaterial(random){
  return paint(1024,512,(ctx,w,h)=>{
    ctx.fillStyle="#451821";ctx.fillRect(0,0,w,h)
    for(let j=0;j<14;j++){
      const y=j*36
      for(let i=0;i<47;i++){
        const x=i*22+random()*5,top=y+random()*8
        const shirt=random()<.78?"#ec1429":["#fff4cd","#132649","#ffb614","#941422"][Math.floor(random()*4)]
        ctx.fillStyle=shirt;ctx.fillRect(x,top+14,19,23)
        if(random()<.36){
          ctx.fillRect(x-2,top+2,4,19);ctx.fillRect(x+17,top+2,4,19)
        }
        ctx.fillStyle=random()<.75?"#ffc591":"#995840"
        ctx.fillRect(x+4,top+4,11,11)
        ctx.fillStyle=random()<.65?"#ba001b":"#29151c"
        ctx.fillRect(x+3,top,14,6)
      }
    }
    for(const x of [70,670]){
      for(let i=0;i<3;i++){
        ctx.fillStyle=["#009550","#fff","#ec1029"][i]
        ctx.fillRect(x+80*i,x===70?160:295,80,113)
      }
    }
  })
}

export function buildMonza({box,add,at,point,path,gradeAt,length}){
  let seed=814
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const local=(d,l,y,w,h,depth,c)=>{
    const a=at(d),p=point(a,l,y)
    box(p.x,p.y,p.z,w,h,depth,c,-Math.atan(gradeAt(d)),a.h)
  }
  const fans=[],uv=[],flags=[],colors=[],wave=[],labels=[]
  function flag(d,side,offset,base,size,italy){
    local(d,side*offset,base-1.6,.105,3.8,.105,steel)
    const a=at(d),p=point(a,side*offset,base)
    const angle=a.h+side*.78
    for(let i=0;i<6;i++)for(const [u,v] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){
      const f=(i+u)/6
      flags.push(p.x+f*size*Math.cos(angle),p.y-size*.6*v,p.z-f*size*Math.sin(angle))
      colors.push(...new T.Color(italy?tricolor[Math.floor(i/2)]:red).toArray())
      wave.push(f,d*.18)
    }
  }
  for(const [from,to,side,roof] of stands){
    for(let d=from;d<to;d+=12){
      const a=at(d),b=at(d+12)
      const p=point(a,side*26)
      if(path.some(q=>(q.x-p.x)**2+(q.z-p.z)**2<21**2))continue
      local(d+6,side*25,-1,12.4,6,16,ink)
      local(d+6,side*33,3,12.3,17,1.3,steel)
      local(d+6,side*17,2,12.3,1.6,.8,red)
      for(const [u,v] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){
        const q=point(u?b:a,side*(17+16*v),2.6+10*v)
        fans.push(q.x,q.y,q.z);uv.push(u*.5+(Math.floor((d-from)/12)%2)*.5,v)
      }
      // Model the front row separately so the silhouettes survive oblique views.
      for(let j=0;j<9;j++){
        const f=(j+.5)/9
        const base=point(a,side*16.9),end=point(b,side*16.9)
        const x=base.x+(end.x-base.x)*f,z=base.z+(end.z-base.z)*f
        const y=base.y+(end.y-base.y)*f+3.1+rand()*.28
        const shirt=[red,red,red,white,0xa90718,0xf33327,0xfbce21][Math.floor(rand()*7)]
        const lump=(dx,dy,w,h,c)=>box(x+dx*cos(a.h),y+dy,z-dx*sin(a.h),w,h,.42,c,0,a.h)
        lump(0,0,.72,1.12,shirt)
        lump(0,.77,.39,.45,j%3?0xffbe87:0x9e5e3a)
        if(j%2===0){
          lump(-.45,.64,.18,1.12,shirt)
          lump(.45,.64,.18,1.12,shirt)
          lump(0,1.26,1.12,.19,j%4?red:white)
        }
      }
      if(roof){
        local(d,side*31,9,.55,17,.55,white)
        local(d+6,side*24,16,12.5,.7,21,ink)
        local(d+6,side*13.6,15.85,12.5,.65,.3,red)
      }
      flag(d+3,side,18,6,3.9,rand()<.52)
      flag(d+8,side,27,12,4.7,rand()<.34)
      if(!roof)flag(d+1,side,32,16,5.6,true)
    }
  }
  // Pit garages and glass suites.
  for(let d=-240;d<165;d+=12){
    local(d,25,3,12.3,14,16,white)
    local(d,16.9,2,10.5,4,.45,ink)
    local(d,16.6,4.6,12.4,.85,.55,red)
    for(const y of [6.8,10.2]){
      local(d,25,y,12,3,17,0x235272)
      local(d,25,y+1.6,12.3,.52,19,white)
    }
  }
  // Round glass timing tower.
  const tower=point(at(200),32)
  for(let j=0;j<5;j++){
    add(new T.CylinderGeometry(8,8,3.6,16),0x255378,tower.x,tower.y+2+j*4,tower.z)
    add(new T.CylinderGeometry(9,9,.6,16),white,tower.x,tower.y+4+j*4,tower.z)
  }
  for(const [start,title,side] of sectors){
    const d=start-215
    local(d,0,8.5,1.4,2.6,26,ink)
    for(const s of [-1,1])local(d,12*s,4,1,8,1,steel)
    labels.push([d,0,8.5,25,2.35,title])
    for(const distance of [150,100,50]){
      local(start-distance,side*12.3,1.7,.2,3.4,.2,steel)
      labels.push([start-distance,side*12.3,3.35,3.7,2,String(distance)])
    }
  }
  labels.push([0,0,8,22,2.4,"MONZA"],[5370,0,8.5,25,2.6,"FORZA TIFOSI!"])
  for(const s of [-1,1])local(5370,12*s,4,.8,8,.8,ink)
  // Broadleaf canopy around the park.
  const crown=new T.IcosahedronGeometry(1,0)
  for(let d=0;d<length;d+=11)for(const side of [-1,1]){
    const dist=20+rand()*12
    if(stands.some(([lo,hi,s])=>s===side&&[d,d-length].some(x=>x>lo-12&&x<hi+22)) || (side===1&&(d<240||d>length-265)))continue
    const a=at(d),p=point(a,dist*side)
    if(path.some(q=>(q.x-p.x)**2+(q.z-p.z)**2<21**2))continue
    const h=7+rand()*7,r=5+rand()*4
    box(p.x,p.y+2,p.z,1.1,h+6,1.1,0x674832)
    add(crown.clone().scale(r,r*1.25,r),[0x205d39,0x40852c,0x20734c,0x709a31][Math.floor(rand()*4)],p.x,p.y+h,p.z,0,rand()*3)
  }
  return world=>{
    const mesh=(positions,attribute,values,itemSize,material)=>{
      const g=new T.BufferGeometry()
      g.setAttribute("position",new T.Float32BufferAttribute(positions,3))
      g.setAttribute(attribute,new T.Float32BufferAttribute(values,itemSize))
      const m=new T.Mesh(g,material);world.add(m);return g
    }
    mesh(fans,"uv",uv,2,crowdMaterial(rand))
    const cloth=mesh(flags,"color",colors,3,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}))
    const pos=cloth.attributes.position
    pos.setUsage(T.DynamicDrawUsage)
    // Billboard text uses a single canvas atlas.
    const boards=[],coords=[],rows=labels.length
    const atlas=paint(1024,rows*96,(ctx,w)=>{
      labels.forEach(([d,l,y,width,height,title],i)=>{
        const numeric=/^\d/.test(title)
        ctx.fillStyle=numeric?"#fff":"#c70823";ctx.fillRect(0,i*96,w,96)
        if(!numeric){
          for(let j=0;j<3;j++){
            ctx.fillStyle=["#008a52","#fff","#ed1936"][j]
            ctx.fillRect(j*45,i*96,45,96)
          }
        }
        ctx.fillStyle=numeric?"#12162b":"#fff"
        ctx.textAlign="center";ctx.font="italic 900 79px sans-serif"
        ctx.save();ctx.translate(w/2,i*96+76);ctx.scale(numeric?6:1.2,1);ctx.fillText(title,0,0,numeric?150:590);ctx.restore()
        const a=at(d-.91)
        for(const [u,v] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){
          const p=point(a,l+(u-.5)*width,y+(v-.5)*height)
          boards.push(p.x,p.y,p.z);coords.push(.002+u*.996,1-(i+.98-v*.96)/rows)
        }
      })
    })
    mesh(boards,"uv",coords,2,atlas)
    let previous=-1
    return time=>{
      const frame=Math.floor(time*24)
      if(frame===previous)return
      previous=frame
      for(let i=0;i<pos.count;i++){
        const f=wave[i*2]
        pos.setY(i,flags[i*3+1]+f*.46*Math.sin(frame*.28+wave[i*2+1]-f*5))
      }
      pos.needsUpdate=true
    }
  }
}

// Generate a short loop once. No external sound files or per-fan audio nodes.
export function tifosiSound(ctx){
  const rate=22050,n=rate*6,buffer=ctx.createBuffer(1,n,rate)
  const data=buffer.getChannelData(0)
  for(const [hz,spread,volume] of [[420,85,.28],[790,120,.37],[1240,210,.16],[2600,550,.13]]){
    const decay=Math.exp(-Math.PI*spread/rate)
    const a=2*decay*cos(2*PI*hz/rate),b=decay*decay
    let x=0,y=0
    for(let i=0;i<n;i++){
      const v=a*x-b*y+(Math.random()-.5)*(1-decay)
      y=x;x=v
      data[i]+=v*volume*(.8+.2*sin(i*2*PI*(hz%13+3)/n))
    }
  }
  for(let i=0;i<450;i++){
    const t=Math.floor(Math.random()*n)
    for(let j=0;j<600;j++)data[(t+j)%n]+=(Math.random()-.5)*.11*Math.exp(-j/120)
  }
  const src=ctx.createBufferSource(), gain=ctx.createGain()
  gain.gain.value=0
  src.buffer=buffer;src.loop=true
  src.connect(gain).connect(ctx.destination);src.start()
  return {
    update(d,time){
      let distance=Infinity
      for(const [from,to] of stands){
        distance=Math.min(distance,Math.max(0,from-d,d-to),Math.max(0,from-d+5793,d-5793-to))
      }
      const level=Math.max(0,1-distance/105)*(.26+.08*sin(time*2.7)+.035*sin(time*6))
      gain.gain.setTargetAtTime(level,ctx.currentTime,.12)
    },
    mute(){gain.gain.cancelScheduledValues(ctx.currentTime);gain.gain.value=0},
    dispose(){src.stop();src.disconnect();gain.disconnect()}
  }
}
