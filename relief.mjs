import {vallHeights} from "./vall-layout.mjs"
import {raidillon} from "./spa.mjs"
import {monacoHeight} from "./monaco.mjs"
import {profiles} from "./profiles.mjs"
import {elevation} from "./montmelo.mjs"
import {circuits} from "./circuits.mjs"

const samples = i => i===44?vallHeights:profiles[circuits[i-5]?.id]
export const hasRelief = i => (i>=0 && i<4) || i===4 || i===6 || !!samples(i)

export function height(i,fraction) {
  if(i<4){
    // Original profiles: coastal rollers, dunes, alpine climb and Sierra crests.
    const a=2*Math.PI*fraction
    const [rise,roll,frequency]=[[4,1,3],[8,2,4],[25,4,2],[16,3,4]][i]
    return rise*(1-Math.cos(a))+roll*(1-Math.cos(a*frequency))
  }
  if(i===6)return monacoHeight(fraction)
  if(i===4) return elevation(fraction)
  if(i===22)fraction=-fraction
  if(i===10)fraction=(fraction-Math.floor(fraction))+3142.73/5890.98
  const data=samples(i)
  if(!data) return 0
  const n=data.length, u=(fraction-Math.floor(fraction))*n
  const j=Math.floor(u),t=u-j
  const a=data[(j+n-1)%n], b=data[j], c=data[(j+1)%n], d=data[(j+2)%n]
  const base=(2*b+t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a))))/20
  return i===8 ? raidillon((fraction-Math.floor(fraction))*7004,base) : base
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
        ys[idx]=Math.min(ys[idx],p.y-1.1-15*Math.abs(p.bank||0)+Math.max(0,dist-39)*.3)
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
