import * as T from "three"
import buildings from "./vall-buildings.json" with {type:"json"}

// Cadastral footprint rings in decimetres, counterclockwise in the XZ plane.
// Each group covers a short section of the lap so the camera can cull it.
const plaster=[0xeac09a,0xd18c60,0xecc379,0xf4debc,0xc0d9e8,0xfffcf4,0xe3aa93,0xd99b7b]
const shades=new Map()
function color(hex){
  if(!shades.has(hex))shades.set(hex,new T.Color(hex))
  return shades.get(hex)
}

export function cityBlocks({at,night},fronts){
  const groups=new Map(),lit=color(0xffd688)
  for(const [d,floors,flags,...ring] of buildings){
    const id=Math.floor(d/170)
    if(!groups.has(id))groups.set(id,{xyz:[],rgb:[],indices:[]})
    const {xyz,rgb,indices}=groups.get(id)
    const vertex=(x,y,z,c,k)=>{
      xyz.push(x,y,z)
      if(night&&c!==lit)k*=.31
      rgb.push(c.r*k,c.g*k,c.b*k)
    }
    const a=at(d),base=a.y,top=base+floors*3.18+.68
    const seed=Math.abs(ring[0]+ring[1]*3)
    const paint=color(plaster[seed%plaster.length])
    const poly=[]
    for(let i=0;i<ring.length;i+=2)poly.push(new T.Vector2(ring[i]/10,ring[i+1]/10))
    const first=xyz.length/3
    for(const p of poly)vertex(p.x,top,p.y,color(seed%4?0xb46748:0xd9c4a4),1)
    for(const [u,v,w] of T.ShapeUtils.triangulateShape(poly,[])){
      indices.push(first+u,first+w,first+v)
    }
    for(let i=0;i<poly.length;i++){
      const p=poly[i],q=poly[(i+1)%poly.length],w=p.distanceTo(q)
      if(!w)continue
      const dx=(q.x-p.x)/w,dz=(q.y-p.y)/w
      const x=(p.x+q.x)/2,z=(p.y+q.y)/2
      const light=.76+.18*dz+.08*dx
      // Keep all facade details in the same indexed batch as their walls.
      function panel(u,v,b,t,offset,c,k=light){
        const index=xyz.length/3
        const l=p.x+u*dx+offset*dz,r=p.y+u*dz-offset*dx
        const m=p.x+v*dx+offset*dz,n=p.y+v*dz-offset*dx
        vertex(l,b,r,c,k);vertex(l,t,r,c,k);vertex(m,t,n,c,k);vertex(m,b,n,c,k)
        indices.push(index,index+1,index+2,index,index+2,index+3)
      }
      // Projecting slabs need a soffit and end faces at grazing angles.
      function ledge(l,r,b,t,depth,c){
        panel(l,r,b,t,depth,c)
        const start=xyz.length/3
        for(const [u,y] of [[l,b],[l,t],[r,t],[r,b]]){
          vertex(p.x+u*dx,y,p.y+u*dz,c,light*.63)
        }
        for(const j of [0,2,3]){
          const k=(j+1)%4
          indices.push(start+j,start+k,start+k-4,start+j,start+k-4,start+j-4)
        }
      }
      panel(0,w,base-22,top,0,paint)
      if(d>1480&&d<2050)fronts.push({center:{x,z},w,c:dx,s:-dz})
      if(i>=32||!(flags&(1<<i)))continue
      const near=Math.hypot(x-a.x,z-a.z)<32
      const trim=color(seed%3?0xffebcc:0xb2684e)
      const bays=Math.max(1,Math.min(10,Math.round(w/(near?3.5:5))))
      const span=w/bays
      panel(0,w,top-.24,top,.06,trim)
      const shop=near&&(d>3900||d<410||d>2480&&d<2670)&&seed%3!==0
      if(shop){
        panel(.1,w-.1,base-.5,base+2.9,.05,color(0x263e48))
        ledge(.06,w-.06,base+2.76,base+3.26,.58,color([0xb32e35,0x236859,0x334571,0xdd9144][seed%4]))
      }
      for(let j=0;j<bays;j++){
        const mid=span*(j+.5)
        if(shop)panel(mid-.07,mid+.07,base-.4,base+2.76,.08,trim)
        else{
          const half=span*(j?.39:.26)
          panel(mid-half,mid+half,base-.65,base+2.64,.045,color(j?0x736b65:0x493a33))
          if(near){
            panel(mid-half-.1,mid+half+.1,base+2.64,base+2.81,.08,trim)
            if(j)for(let k=1;k<=4;k++)panel(mid-half,mid+half,base+k*.49,base+k*.49+.045,.07,color(0x504840))
            else panel(mid-half+.11,mid+half-.11,base+1.93,base+2.43,.07,color(0x25383e))
          }
        }
        for(let level=1;level<floors;level++){
          const y=base+level*3.18+1.62,half=Math.min(span*.32,1.08)
          const balcony=near&&((seed+j)%3===1||floors>4&&j%2===0)
          const glass=night&&(level+j+seed)%3===1?0xffd688:(level+seed+j)%5?0x374957:0xad9580
          panel(mid-half,mid+half,y-(balcony?1.32:.93),y+.94,.055,color(glass))
          if(!near)continue
          if(span>2.7)panel(mid-.05,mid+.05,y-.91,y+.94,.08,trim)
          panel(mid-half-.12,mid+half+.12,y+.94,y+1.09,.1,trim)
          if(!balcony)continue
          const l=mid-span*.45,r=mid+span*.45
          ledge(l,r,y-1.42,y-1.23,.49,trim)
          panel(l,r,y-.55,y-.44,.44,color(0x353942))
          for(const u of [l,mid,r-.07])panel(u,u+.07,y-1.24,y-.52,.43,color(0x353942))
        }
      }
    }
  }
  return world=>{
    const material=new T.MeshBasicMaterial({vertexColors:true})
    for(const {xyz,rgb,indices} of groups.values()){
      const g=new T.BufferGeometry()
      g.setAttribute("position",new T.Float32BufferAttribute(xyz,3))
      g.setAttribute("color",new T.Float32BufferAttribute(rgb,3))
      g.setIndex(indices)
      world.add(new T.Mesh(g,material))
    }
    groups.clear()
  }
}
