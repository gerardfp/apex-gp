import * as T from "three"

// Sample the same cross sections as the asphalt. Smooth the apex offsets
// and propagate braking distances backwards across the start/finish line.
export function racingLine(at,point,length,n,max,grip){
  const step=length/n, path=Array.from({length:n},(_,i)=>at(i*step))
  const wrap=i=>(i+n)%n
  const span=Math.round(15/step),approach=Math.round(62/step)
  const bend=path.map((p,i)=>{
    const angle=path[wrap(i+span)].h-path[wrap(i-span)].h
    return Math.atan2(Math.sin(angle),Math.cos(angle))/(2*span*step)
  })
  let offset=bend.map((k,i)=>4.8*Math.tanh(90*(bend[wrap(i+approach)]*.48+bend[wrap(i-approach)]*.48-k)))
  for(let pass=0;pass<4;pass++){
    offset=offset.map((_,i)=>{
      let sum=0
      for(let j=-4;j<=4;j++)sum+=offset[wrap(i+j)]
      return sum/9
    })
  }
  const limits=bend.map((_,i)=>{
    let curvature=0
    for(let k=-span;k<=span;k++)curvature+=Math.abs(bend[wrap(i+k)])
    curvature/=span*2+1
    return Math.min(max*max,(grip+Math.abs(path[i].bank)*9.81)/Math.max(.0001,curvature))
  })
  const speed=limits.slice()
  for(let i=2*n-1;i>=0;i--){
    const j=i%n
    speed[j]=Math.min(speed[j],speed[wrap(j+1)]+2*step*grip)
  }
  const positions=[],colors=[]
  for(let i=0;i<n;i++){
    const j=wrap(i+1)
    const color=new T.Color(speed[i]>speed[j]+step*grip*.7?0xff3049:speed[i]<max*max*.98 && limits[i]<max*max*.98?0xffca24:0x26ff92)
    for(const [k,s] of [[i,-1],[j,1],[j,-1],[i,-1],[i,1],[j,1]]){
      const p=point(path[k],offset[k]+s*.57,path[k].bank ? .09 : .055)
      positions.push(p.x,p.y,p.z)
      colors.push(color.r,color.g,color.b)
    }
  }
  const g=new T.BufferGeometry()
  g.setAttribute("position",new T.Float32BufferAttribute(positions,3))
  g.setAttribute("color",new T.Float32BufferAttribute(colors,3))
  return new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.77,depthWrite:false,side:T.DoubleSide,forceSinglePass:true}))
}

export function floodlights(world,geometry){
  if(!geometry.length)return
  const lights=new T.InstancedMesh(new T.BoxGeometry(.36,.86,3.8),new T.MeshBasicMaterial({color:0xfff9df}),geometry.length)
  const obj=new T.Object3D()
  geometry.forEach(({p,h},i)=>{
    obj.position.copy(p)
    obj.rotation.y=h
    obj.updateMatrix()
    lights.setMatrixAt(i,obj.matrix)
  })
  world.add(lights)
}

// Reuse the WebGL context, then copy just the small rear viewport.
const rear=new T.PerspectiveCamera(26,384/84,.3,210)
const target=new T.Vector3()
let lastMirror=-Infinity
export function mirrorView(canvas,renderer,scene,me,onboard,line){
  const now=performance.now()
  if(now-lastMirror<80)return
  lastMirror=now
  const w=Math.min(canvas.width,renderer.domElement.width),h=Math.round(w*canvas.height/canvas.width)
  const ratio=renderer.getPixelRatio(),model=me.m
  rear.position.set(1.7,1.52,0).applyQuaternion(model.quaternion).add(model.position)
  target.set(14,.35,0).applyQuaternion(model.quaternion).add(model.position)
  rear.up.set(0,1,0).applyQuaternion(model.quaternion)
  rear.lookAt(target)
  const old=[model.visible,onboard.visible,line.visible]
  model.visible=onboard.visible=line.visible=false
  const background=scene.background
  scene.background=scene.fog.color
  renderer.setViewport(0,0,w/ratio,h/ratio)
  renderer.setScissor(0,0,w/ratio,h/ratio)
  renderer.setScissorTest(true)
  renderer.render(scene,rear)
  canvas.getContext("2d").drawImage(renderer.domElement,0,renderer.domElement.height-h,w,h,0,0,canvas.width,canvas.height)
  renderer.setScissorTest(false)
  renderer.setViewport(0,0,innerWidth,innerHeight)
  scene.background=background
  ;[model.visible,onboard.visible,line.visible]=old
}
export function rainfall(canvas,t,speed){
  const ctx=canvas.getContext("2d")
  ctx.clearRect(0,0,640,360)
  ctx.strokeStyle="#ddf6ff66"
  ctx.lineWidth=.85
  ctx.beginPath()
  for(let i=1;i<=145;i++){
    const x=(i*173.7+t*23)%640,y=(i*93.1+t*(330+i%7*39))%380-10
    ctx.moveTo(x,y)
    ctx.lineTo(x+1.5+(x-320)*speed*.00038,y+5+i%6)
  }
  ctx.stroke()
}
