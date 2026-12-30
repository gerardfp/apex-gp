import {profiles} from "./profiles.mjs"
import {elevation} from "./montmelo.mjs"
import {circuits} from "./circuits.mjs"

const samples = i => profiles[circuits[i-5]?.id]
export const hasRelief = i => i===4 || !!samples(i)

export function height(i,fraction) {
  if(i===4) return elevation(fraction)
  const data=samples(i)
  if(!data) return 0
  const n=data.length, u=(fraction-Math.floor(fraction))*n
  const j=Math.floor(u),t=u-j
  const a=data[(j+n-1)%n], b=data[j], c=data[(j+1)%n], d=data[(j+2)%n]
  return (2*b+t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a))))/20
}

// Each terrain vertex below a road triangle must be lower than that
// triangle, including at the boundary between two nearby track sections.
export function terrainGrid(path) {
  const step=18, margin=240
  const xs=path.map(p=>p.x), zs=path.map(p=>p.z)
  const left=Math.min(...xs)-margin,top=Math.min(...zs)-margin
  const cols=Math.ceil((Math.max(...xs)+margin-left)/step)
  const rows=Math.ceil((Math.max(...zs)+margin-top)/step)
  const ys=new Float32Array((cols+1)*(rows+1)).fill(Infinity)
  // 18 m cell diagonal + 9.5 m half road + sampling margin.
  for(const p of path){
    const x=(p.x-left)/step,z=(p.z-top)/step
    for(let j=Math.floor(z)-2;j<=Math.ceil(z)+2;j++)
      for(let i=Math.floor(x)-2;i<=Math.ceil(x)+2;i++){
        const idx=j*(cols+1)+i
        const dist=Math.hypot(i-x,j-z)*step
        ys[idx]=Math.min(ys[idx],p.y-1.1+Math.max(0,dist-39)*.3)
      }
  }
  // Fill the distant infield by propagating neighbouring heights.
  for(let pass=0;pass<2;pass++){
    for(let k=0;k<ys.length;k++){
      const i=pass?ys.length-1-k:k
      if(Number.isFinite(ys[i]))continue
      const dir=pass?1:-1
      const side=i%(cols+1)===(pass?cols:0)?Infinity:ys[i+dir]
      ys[i]=Math.min(side,ys[i+dir*(cols+1)]??Infinity)
    }
  }
  return {ys,step,left,top,cols,rows}
}
