import * as T from "three"

// Hermite knots: distance, height relative to the grid, longitudinal slope.
// Blend with the raster outside La Source–Kemmel.
const knots=[
  [480,.1,-.05],[660,-12,-.077],[828,-24.6,-.068],
  [875,-26.6,0],[915,-23.8,.14],[980,-13.6,.17],
  [1080,2.9,.16],[1128,10.1,.135],[1175,13.4,.015],
  [1260,14.4,.014],[1430,17,.018],[1670,23,.038],
]
export function raidillon(d,base){
  if(d<=480 || d>=1670)return base
  const i=knots.findIndex(k=>k[0]>d)
  const [x,y,m]=knots[i-1],[u,v,n]=knots[i]
  const t=(d-x)/(u-x)
  const h=y+(v-y)*t*t*(3-2*t)+(u-x)*t*(1-t)*(m*(1-t)-n*t)
  const w=Math.min(1,(d-480)/150,(1670-d)/225)
  return base+(h-base)*w*w*(3-2*w)
}

const white=0xf5f2e7,red=0xe02032,yellow=0xffc91b,ink=0x172636,glass=0x325369
const {cos,sin,atan,PI}=Math
const bridges=[[680,"EAU ROUGE"],[1470,"KEMMEL"],[2100,"LES COMBES"],[4130,"POUHON"],[6480,"SPA • FRANCORCHAMPS"]]
export function ardennes({at,point,path,box,add,gradeAt}){
  let seed=27
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  function local(d,side,up,w,h,z,color,slope=true){
    const p=at(d),q=point(p,side,up)
    box(q.x,q.y,q.z,w,h,z,color,slope?-atan(gradeAt(d)):0,p.h)
  }
  function stand(start,end,side){
    for(let d=start;d<end;d+=10){
      local(d,side*30,-1,10.3,12,9,ink)
      for(let j=0;j<5;j++){
        const s=side*(18+j*2.7)
        local(d,s,.7+j*1.35,10.25,3.6,3.1,0x849399)
        local(d,s,2.5+j*1.35,10.3,.48,3.2,j%2?0x2d4863:0x335676)
        for(let k=0;k<6;k++)local(d-4+k*1.6,s,3.1+j*1.35,1.3,.82,1,[red,white,yellow,0x115790,ink][Math.floor(rand()*5)])
      }
      local(d,31*side,7,1,16,1,ink,false)
      local(d,25*side,14,10.5,.75,20,0x293d53)
      local(d,15*side,13.8,10.5,.95,.45,white)
    }
  }
  stand(-135,65,-1)
  stand(540,650,-1)
  stand(975,1095,-1)
  stand(6760,6810,1)
  for(const [from,to,stories] of [[-160,105,3],[425,660,2]]){
    for(let d=from;d<to;d+=12){
      local(d,25,2,12.4,11,16,white)
      local(d,16.9,2,10,4,.4,ink)
      local(d,16.6,4.4,12.2,.65,.6,red)
      for(let i=1;i<stories;i++){
        local(d,25,3+i*3.6,12.2,3.4,16.6,glass)
        local(d,25,4.8+i*3.6,12.5,.45,18.5,white)
      }
    }
  }
  // Timber lodge beside the climb.
  const a=at(968),q=point(a,35,3)
  box(q.x,q.y-3,q.z,20,16,13,0x9d5030,0,a.h)
  for(const s of [-1,1]){
    const roof=point(a,35+s*3.8,9.7)
    box(roof.x,roof.y,roof.z,22,.55,9,0x2c3542,0,a.h,s*.46)
  }
  for(let i=-2;i<=2;i++)box(q.x+i*3.7*cos(a.h)+6.6*sin(a.h),q.y+2,q.z-i*3.7*sin(a.h)+6.6*cos(a.h),2,2,.2,white,0,a.h)
  for(const side of [-1,1]){
    for(let k=-1;k<=1;k++){
      const lateral=k*3.4
      box(q.x+side*10.1*cos(a.h)+lateral*sin(a.h),q.y+2,
          q.z-side*10.1*sin(a.h)+lateral*cos(a.h),.2,2.6,1.9,glass,0,a.h)
    }
    box(q.x+side*10.15*cos(a.h),q.y-1,q.z-side*10.15*sin(a.h),.35,.4,13.2,white,0,a.h)
  }
  for(const [d] of bridges){
    for(const s of [-1,1])local(d,12*s,4,1.15,8,1.15,ink,false)
    local(d,0,8.35,1.6,2.9,26,ink,false)
  }
  // Group low-poly fir silhouettes into the static track mesh.
  const cones=[new T.ConeGeometry(1,1,5),new T.ConeGeometry(1,1,4)]
  const greens=[0x16483d,0x206344,0x2b7050,0x154035,0x437e48]
  for(let d=0;d<7004;d+=d>650&&d<1600?5:12){
    for(const side of [-1,1]){
      const p=at(d)
      for(let row=0;row<2;row++){
        const offset=side*((row?51:20)+rand()*(row?34:14))
        if(!row && (d<200||d>6750||d>395&&d<690||d>930&&d<1110))continue
        const v=point(p,offset)
        if(path.some((b,i)=>i%3===0&&(b.x-v.x)**2+(b.z-v.z)**2<19**2))continue
        const h=12+rand()*12+(row?10:0),r=4+rand()*4
        if(!row && (d>610 && d<1540 || d%3===0)){
          const size=h*.85
          box(v.x,v.y-.5,v.z,.75,12,.75,0x56372a)
          for(let j=0;j<3;j++){
            const radius=r*(.96-j*.18)
            const layer=cones[0].clone().scale(radius,size*.53,radius)
            add(layer,greens[(seed>>>8)%3+j],v.x,v.y+size*(.32+.24*j),v.z,0,j*.55)
          }
          continue
        }
        const tree=cones[row].clone().scale(r,h+12,r)
        add(tree,greens[Math.floor(rand()*greens.length)],v.x,v.y+h/2-6,v.z,0,rand()*PI)
      }
    }
  }
  // Belgian tricolour banners and braking markers.
  for(const d of [175,790,1195,2010,3350,4920,6570]){
    for(let k=0;k<6;k++){
      const loc=d+k*9
      local(loc,-14,4,.12,8,.12,ink,false)
      for(let j=0;j<3;j++)local(loc,-14.5-j,7,.1,2.3,1,[ink,yellow,red][j],false)
    }
  }
}

export function spaSigns(world,at){
  for(const [d,title] of bridges){
    const cv=document.createElement("canvas")
    cv.width=1024;cv.height=112
    const ctx=cv.getContext("2d")
    ctx.fillStyle="#132136";ctx.fillRect(0,0,1024,112)
    for(const x of [0,906])for(let i=0;i<3;i++){
      ctx.fillStyle=["#050711","#ffd51a","#ef2330"][i]
      ctx.fillRect(x+39*i,0,39,112)
    }
    ctx.font="italic 900 68px sans-serif"
    ctx.textAlign="center";ctx.fillStyle="white";ctx.fillText(title,512,81,750)
    const map=new T.CanvasTexture(cv)
    map.colorSpace=T.SRGBColorSpace
    const sign=new T.Mesh(new T.BoxGeometry(.04,2.72,25.9),new T.MeshBasicMaterial({map}))
    const a=at(d)
    sign.rotation.y=a.h
    sign.position.set(a.x+.85*cos(a.h),a.y+8.35,a.z-.85*sin(a.h))
    world.add(sign)
  }
}
