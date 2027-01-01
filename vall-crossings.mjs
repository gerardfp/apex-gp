import * as T from "three"
import {vallPoint} from "./vall-layout.mjs"
import {streets,continuations} from "./vall-streets.mjs"
import {section,houseFront,kerb} from "./trackside.mjs"

const {cos,sin,PI}=Math

// Preserve the two independent street axes even where the racing line
// rounds off the corner several metres short of the real intersection.
export function streetAxes(at){
  const axes=[]
  function append(d,p,yaw,major){
    const c=cos(yaw),s=sin(yaw)
    const width=major?5:3.8,length=major?74:64
    const along=q=>(q.x-p.x)*c-(q.z-p.z)*s
    const across=q=>(q.x-p.x)*s+(q.z-p.z)*c
    const contains=(q,margin=0)=>Math.abs(across(q))<width+margin&&along(q)>(major?-32:0)-margin&&along(q)<length+margin
    // Choose the verge the street exits through, avoiding the folded
    // inside offset of sharp turns.
    const r=at(d)
    const side=Math.sign((r.x-p.x-30*c)*sin(r.h)+(r.z-p.z+30*s)*cos(r.h))
    axes.push({d,p,yaw,major,side,width,length,along,across,contains})
  }
  for(const [d,side,k] of streets){
    const p=at(d)
    append(d,p,p.h+Math.atan2(side,-k),false)
  }
  for(const [d,x,z,u,v] of continuations){
    const [X,Z]=vallPoint(x,z),[U,V]=vallPoint(x+u,z+v)
    append(d,new T.Vector3(X,at(d).y,Z),Math.atan2(Z-V,U-X),true)
  }
  return axes
}

// Oriented footprint vs. the reserved street corridors. Test all four
// separating axes so a chamfered corner can still sit beside a junction.
export function obstructs(axes,p,yaw,w,t){
  for(const a of axes){
    if(Math.abs(p.x-a.p.x)+Math.abs(p.z-a.p.z)>150+w+t)continue
    const c=cos(yaw-a.yaw),s=sin(yaw-a.yaw)
    const half=a.width-.25,from=a.major?-10:8
    const radius=(a.length-from)/2,x=a.along(p)-from-radius,z=a.across(p)
    if(Math.abs(z)>=half+(Math.abs(s)*w+Math.abs(c)*t)/2)continue
    if(Math.abs(x)>=radius+(Math.abs(c)*w+Math.abs(s)*t)/2)continue
    if(Math.abs(x*c-z*s)>=w/2+radius*Math.abs(c)+half*Math.abs(s))continue
    if(Math.abs(x*s+z*c)>=t/2+radius*Math.abs(s)+half*Math.abs(c))continue
    return true
  }
  return false
}

function clip(poly,distance){
  const result=[]
  for(let i=0;i<poly.length;i++){
    const a=poly[i],b=poly[(i+1)%poly.length],u=distance(a),v=distance(b)
    if(u>=0)result.push(a)
    if((u>=0)!==(v>=0))result.push(a.clone().lerp(b,u/(u-v)))
  }
  return result
}

// Cut a patch out of the roadside strips. Follow their actual elevation
// to the outside of the pavement, then join the level cross street.
// Nothing extends over the painted racing surface or modifies its physics.
export function streetMouths(kit){
  const {at,n,length,point,profile,axes}=kit,step=length/n
  const vertices=[]
  for(const a of axes){
    const span=a.major?85:34
    for(let i=Math.floor((a.d-span)/step);i*step<a.d+span;i++){
      const d=i*step
      {
        const side=a.side
        const mid=d+step/2
        const lip=houseFront(profile,mid)?0:kerb(profile,mid,side)?1.2:.14
        function row(u){
          const p=at(u),edge=section(profile,u).edge+lip
          const far=point(p,side*23)
          far.y=a.p.y+(a.major?.06:.085)
          return [edge,9.76,15].map(l=>point(p,l*side,a.major?.06:.045)).concat(far)
        }
        const start=row(d),end=row(d+step)
        for(let j=0;j<3;j++){
          let poly=[start[j],end[j],end[j+1],start[j+1]]
          poly=clip(poly,q=>a.along(q)+(a.major?32:0))
          poly=clip(poly,q=>a.width+a.across(q))
          poly=clip(poly,q=>a.width-a.across(q))
          for(let k=2;k<poly.length;k++){
            const [p,q,r]=[poly[0],poly[k-1],poly[k]]
            const up=(q.z-p.z)*(r.x-p.x)-(q.x-p.x)*(r.z-p.z)
            for(const v of up>0?[p,q,r]:[p,r,q])vertices.push(v.x,v.y,v.z)
          }
        }
      }
    }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  g.computeVertexNormals()
  kit.add(g,0x535363,0,0,0)
}
