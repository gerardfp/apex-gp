import * as T from "three"

// Width samples are [lap metres, asphalt half-width, left wall, right wall].
// A positive lateral coordinate points to the driver's right.
export function section(profile,d){
  const widths=profile.widths
  const i=widths.findIndex(row=>row[0]>d)
  const a=i<0?widths.at(-1):widths[i-1], b=i<0?a:widths[i]
  const f=a===b?0:(d-a[0])/(b[0]-a[0])
  const mix=k=>a[k]+(b[k]-a[k])*f
  return {edge:mix(1),left:mix(2),right:mix(3)}
}
export function houseFront(profile,d){
  return profile.houseFronts?.some(([from,to])=>d>=from&&d<to)
}
export function kerb(profile,d,side){
  return !houseFront(profile,d)&&profile.kerbs.some(([from,to,s])=>s===side && d>=from && d<to)
}

export function buildWalls({profile,at,point,box,add,n,length,paint}){
  const step=length/n,segments=[],rails=[]
  for(let i=0;i<n;i++){
    const d=i*step,a=at(d),b=at(d+step)
    const start=section(profile,d),end=section(profile,d+step)
    const pair=[]
    const houses=houseFront(profile,d+step/2)
    // The last barrier panel joins the first facade at each end of the street.
    if(houses||houseFront(profile,d-step/2))start.left=start.right=start.edge+.5
    if(houses||houseFront(profile,d+1.5*step))end.left=end.right=end.edge+.5
    for(const side of [-1,1]){
      const key=side<0?"left":"right"
      const p=point(a,side*start[key]),q=point(b,side*end[key])
      if(houses){pair.push({p,q});continue}
      const dx=q.x-p.x,dz=q.z-p.z,dy=q.y-p.y
      const w=Math.hypot(dx,dz),x=(p.x+q.x)/2,z=(p.z+q.z)/2,y=(p.y+q.y)/2
      const tilt=Math.atan2(dy,w),yaw=Math.atan2(-dz,dx)
      const bar=(h,height,depth,color)=>box(x,y+h,z,Math.hypot(w,dy)+.045,height,depth,color,tilt,yaw)
      if(profile.railing?.(d,side,bar,(height,width,color)=>
        box(p.x,p.y+height/2,p.z,width,height,width,color,0,yaw))){
        pair.push({p,q})
        continue
      }
      if(profile.streetMouth?.({x,z})){
        // A low temporary closure leaves a clear sight line across the junction.
        bar(.18,.48,.28,i%2?0xf9f3dc:0xbd3941)
        pair.push({p,q})
        continue
      }
      if(profile.pavements?.some(([from,to])=>d>=from&&d<to)){
        // The kerb and bollards mark the same boundary as the race barriers.
        bar(.035,.22,.38,0xcac1b2)
        if(i%4===0){
          box(p.x,p.y+.43,p.z,.14,.93,.14,0x243034)
          box(p.x,p.y+.76,p.z,.15,.09,.15,0xf4eed4)
        }
        pair.push({p,q})
        continue
      }
      if(profile.streetBarriers){
        bar(.35,.84,.38,paint(d,side))
        if(i%3===0)box(p.x,p.y+1.14,p.z,.075,1,.075,0x354151)
        bar(1.58,.075,.09,0x354151)
        pair.push({p,q})
        continue
      }
      bar(.58,1.3,.36,paint(d,side))
      if(i%2===0)box(p.x,p.y+2.35,p.z,.095,2.7,.095,0x33404a)
      for(const h of [1.65,2.65,3.65]){
        const a=[p.x,p.y+h,p.z],b=[q.x,q.y+h,q.z]
        const c=[p.x,p.y+h+.045,p.z],e=[q.x,q.y+h+.045,q.z]
        rails.push(...a,...b,...c,...c,...b,...e,...a,...c,...b,...c,...e,...b)
      }
      pair.push({p,q})
    }
    segments.push(pair)
  }
  if(!rails.length)return {segments,step}
  const wires=new T.BufferGeometry()
  wires.setAttribute("position",new T.Float32BufferAttribute(rails,3))
  wires.computeVertexNormals()
  add(wires,0x364554,0,0,0)
  return {segments,step}
}

// Test the same wall segments against the car's oriented footprint.
export function touchesWall(car,{segments,step}){
  const idx=Math.floor(car.d/step),n=segments.length
  const c=Math.cos(car.h),s=Math.sin(car.h)
  const range=Math.ceil(12/step)
  for(let j=idx-range;j<=idx+range;j++){
    for(const {p,q} of segments[(j%n+n)%n]){
      const dx=(p.x+q.x)/2-car.x,dz=(p.z+q.z)/2-car.z
      const x=dx*c-dz*s,z=dx*s+dz*c
      const u=((p.x-q.x)*c-(p.z-q.z)*s)/2,v=((p.x-q.x)*s+(p.z-q.z)*c)/2
      if(Math.abs(x)>2.83+Math.abs(u)||Math.abs(z)>1.25+Math.abs(v))continue
      if(Math.abs(x*v-z*u)<=2.83*Math.abs(v)+1.25*Math.abs(u))return true
    }
  }
  return false
}

export function signage({profile,at,point,box}){
  const panels=[]
  function sign(d,l,y,w,h,label,color,angle=0){
    const p=at(d),pos=point(p,l,y)
    panels.push({pos,yaw:p.h+Math.PI/2+angle,w,h,label,color})
  }
  for(const [d,label,color] of profile.bridges){
    const a=at(d)
    for(const s of [-1,1]){
      const p=point(a,s*14.6)
      box(p.x,p.y+4,p.z,1.3,8,.95,0x394252,0,a.h)
    }
    box(a.x,a.y+7.5,a.z,2.6,2.65,30.5,0x293342,0,a.h)
    const p=point(a,0,7.5)
    p.x+=1.31*Math.cos(a.h);p.z-=1.31*Math.sin(a.h)
    panels.push({pos:p,yaw:a.h+Math.PI/2,w:30.5,h:2.65,label,color})
  }
  for(const [d,side] of profile.braking)for(const m of [150,100,50]){
    if(houseFront(profile,d-m))continue
    const sec=section(profile,d-m)
    sign(d-m,side*((side<0?sec.left:sec.right)-.5),2.18,2,1.25,String(m),"#fafafa")
  }
  return {sign,attach(world){
    const materials=new Map()
    for(const {pos,yaw,w,h,label,color} of panels){
      const hidden=profile.hideNames && !/^\d+$/.test(label)
      const key=hidden?"stripes:"+color:label
      if(!materials.has(key)){
        const canvas=document.createElement("canvas")
        canvas.width=w>4?1024:128;canvas.height=96
        const ctx=canvas.getContext("2d"),mid=canvas.width/2
        ctx.fillStyle=color;ctx.fillRect(0,0,canvas.width,96)
        ctx.fillStyle=w>4?"white":"#141829"
        ctx.font="italic 900 68px sans-serif";ctx.textAlign="center";ctx.textBaseline="middle"
        if(hidden){
          ctx.transform(1,0,-.35,1,16,0)
          for(const x of [70,mid,canvas.width-126]){
            for(let i=0;i<3;i++){
              ctx.fillStyle=["#ffdf32","#ffffff","#21cbae"][i]
              ctx.fillRect(x+i*21,14,16,68)
            }
          }
        }else ctx.fillText(label,mid,51,canvas.width*(w>4 ? .72 : .9))
        if(!hidden&&w>4)for(const x of [70,canvas.width-70]){
          ctx.save();ctx.translate(x,48)
          if(["NL","HU","AE"].includes(profile.flag)){
            const stripes=profile.flag==="AE"?["#007841","white","#16161d"]:
              ["#ce1734","white",profile.flag==="NL"?"#17449b":"#167444"]
            stripes.forEach((c,j)=>{
              ctx.fillStyle=c
              ctx.fillRect(-47,-27+j*18,94,18)
            })
            if(profile.flag==="AE"){
              ctx.fillStyle="#ce1734"
              ctx.fillRect(-47,-27,24,54)
            }
            ctx.restore()
            continue
          }
          if(profile.flag==="US"||profile.flag==="ES"){
            ctx.fillStyle="#ce1632";ctx.fillRect(-47,-26,94,52)
            if(profile.flag==="ES"){
              ctx.fillStyle="#ffc820";ctx.fillRect(-47,-13,94,26)
              ctx.fillStyle="#a82638";ctx.fillRect(-27,-7,9,14)
            }else{
              ctx.fillStyle="white"
              for(let i=0;i<6;i++)ctx.fillRect(-47,-22+i*8,94,4)
              ctx.fillStyle="#143777";ctx.fillRect(-47,-26,40,28)
              ctx.fillStyle="white"
              for(let j=0;j<4;j++)for(let i=0;i<6;i++)ctx.fillRect(-45+6*i,-24+7*j,3,3)
            }
            ctx.restore()
            continue
          }
          if(["AU","CN","BH"].includes(profile.flag)){
            ctx.fillStyle=profile.flag==="AU"?"#092574":"#d71931"
            ctx.fillRect(-47,-27,94,54)
            if(profile.flag==="BH"){
              ctx.fillStyle="white"
              ctx.beginPath();ctx.moveTo(-47,-27)
              for(let j=0;j<5;j++){
                ctx.lineTo(-20,-27+j*10.8);ctx.lineTo(-8,-21.6+j*10.8)
              }
              ctx.lineTo(-20,27);ctx.lineTo(-47,27);ctx.fill()
            }else if(profile.flag==="CN"){
              ctx.fillStyle="#ffda16";ctx.font="24px sans-serif";ctx.fillText("★",-30,-10)
              ctx.font="10px sans-serif"
              for(const [u,v] of [[-13,-21],[-6,-14],[-6,-5],[-13,3]])ctx.fillText("★",u,v)
            }else{
              ctx.fillStyle="white";ctx.font="14px sans-serif"
              for(const [u,v] of [[-25,14],[22,-18],[9,-4],[36,-8],[22,17]])ctx.fillText("✦",u,v)
              ctx.fillRect(-47,-17,44,7);ctx.fillRect(-29,-27,7,27)
              ctx.fillStyle="#da1232";ctx.fillRect(-47,-15,44,3);ctx.fillRect(-27,-27,3,27)
            }
            ctx.restore()
            continue
          }
          if(["JP","GB","SG"].includes(profile.flag)){
            ctx.fillStyle="white"
            ctx.fillRect(-47,-28,94,56)
            if(profile.flag==="JP"){
              ctx.fillStyle="#d81735"
              ctx.beginPath();ctx.arc(0,0,18,0,2*Math.PI);ctx.fill()
            }else if(profile.flag==="SG"){
              ctx.fillStyle="#ee1939";ctx.fillRect(-47,-28,94,28)
              ctx.fillStyle="white";ctx.font="bold 22px sans-serif";ctx.fillText("☾✦",-22,-12)
            }else{
              ctx.fillStyle="#162965";ctx.fillRect(-47,-28,94,56)
              for(const [color,w] of [["white",11],["#d81735",5]]){
                ctx.strokeStyle=color;ctx.lineWidth=w
                for(const dy of [-25,25]){
                  ctx.beginPath();ctx.moveTo(-44,dy);ctx.lineTo(44,-dy);ctx.stroke()
                }
                ctx.fillStyle=color
                ctx.fillRect(-47,-w,94,w*2);ctx.fillRect(-w,-28,w*2,56)
              }
            }
            ctx.restore()
            continue
          }
          if(["BR","MX","AT"].includes(profile.flag)){
            if(profile.flag==="BR"){
              ctx.fillStyle="#00875c";ctx.fillRect(-47,-27,94,54)
              ctx.fillStyle="#ffda16";ctx.beginPath();ctx.moveTo(-40,0);ctx.lineTo(0,-23);ctx.lineTo(40,0);ctx.lineTo(0,23);ctx.fill()
              ctx.fillStyle="#17419b";ctx.beginPath();ctx.arc(0,0,13,0,Math.PI*2);ctx.fill()
            }else if(profile.flag==="AT"){
              ctx.fillStyle="#da1232";ctx.fillRect(-47,-27,94,54)
              ctx.fillStyle="white";ctx.fillRect(-47,-9,94,18)
            }else{
              ctx.fillStyle="#00875c";ctx.fillRect(-47,-27,32,54)
              ctx.fillStyle="white";ctx.fillRect(-15,-27,30,54)
              ctx.fillStyle="#da1232";ctx.fillRect(15,-27,32,54)
              ctx.fillStyle="#a47741";ctx.beginPath();ctx.arc(0,0,7,0,Math.PI*2);ctx.fill()
            }
            ctx.restore()
            continue
          }
          if(profile.flag==="SA"){
            ctx.transform(1,0,-.38,1,0,0)
            for(let j=-1;j<=1;j++){
              ctx.fillStyle=["#15f9d1","white","#ff63bc"][j+1]
              ctx.fillRect(j*25-9,-27,18,54)
            }
            ctx.restore()
            continue
          }
          if(profile.flag==="AZ"){
            for(let j=0;j<3;j++){
              ctx.fillStyle=["#00b8dd","#ee1939","#00a05b"][j]
              ctx.fillRect(-47,-27+j*18,94,18)
            }
            ctx.fillStyle="white"
            ctx.font="bold 22px sans-serif"
            ctx.fillText("☾✦",0,2)
            ctx.restore()
            continue
          }
          ctx.beginPath()
          for(const [u,v] of [[0,-37],[9,-18],[18,-23],[14,-3],[29,-13],[28,-4],[39,-3],[31,6],[35,11],[14,20],[17,25],[2,23],[2,36],[-2,36],[-2,23],[-17,25],[-14,20],[-35,11],[-31,6],[-39,-3],[-28,-4],[-29,-13],[-14,-3],[-18,-23],[-9,-18]])ctx.lineTo(u,v)
          ctx.fill();ctx.restore()
        }
        const map=new T.CanvasTexture(canvas)
        map.colorSpace=T.SRGBColorSpace
        map.anisotropy=4
        materials.set(key,new T.MeshBasicMaterial({map}))
      }
      const mesh=new T.Mesh(new T.PlaneGeometry(w,h),materials.get(key))
      mesh.position.copy(pos);mesh.rotation.y=yaw
      world.add(mesh)
    }
  }}
}

// Batch all custom road bands by colour instead of allocating a mesh per band.
export function roadBands({profile,n,length,point,add,roadMesh,runoff}){
  const groups=new Map()
  roadMesh.segments=[]
  return {
    segment(i,a,b,asphalt){
      const step=length/n,d=i*step
      const wa=section(profile,d).edge,wb=section(profile,d+step).edge
      const edges=[[],[]]
      for(const side of [-1,1]){
        let p=point(a,0),q=point(b,0)
        function band(endA,endB,color,h=0){
          const u=point(a,side*endA,h),v=point(b,side*endB,h)
          if(!groups.has(color))groups.set(color,[])
          const out=groups.get(color)
          for(const pt of side>0?[p,v,q,p,u,v]:[p,q,v,p,v,u])out.push(pt.x,pt.y,pt.z)
          p=u;q=v
        }
        if(houseFront(profile,d+step/2)){
          band(wa,wb,asphalt)
          const k=side<0?0:1
          edges[0][k]=p;edges[1][k]=q
          band(9.76,9.76,0xbfb5aa)
          continue
        }
        band(wa-.06,wb-.06,asphalt)
        band(wa+.14,wb+.14,0xffffff)
        if(kerb(profile,d+step/2,side)){
          band(wa+1.12,wb+1.12,profile.flag==="BR"?[0x00875c,0xffd527,0xffffff][i%3]:i%2?0xffffff:0xdd1026,.075)
          band(wa+1.2,wb+1.2,0x999999)
        }
        const k=side<0?0:1
        edges[0][k]=p;edges[1][k]=q
        band(9.76,9.76,runoff(d))
      }
      roadMesh.segments.push(edges)
    },
    finish(){
      for(const [color,vertices] of groups){
        const g=new T.BufferGeometry()
        g.setAttribute("position",new T.Float32BufferAttribute(vertices,3))
        g.computeVertexNormals()
        add(g,color,0,0,0)
      }
    }
  }
}
