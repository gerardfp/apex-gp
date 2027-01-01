import * as T from "three"

// Sample the same cross sections as the asphalt. Smooth the apex offsets
// and propagate braking distances backwards across the start/finish line.
export function racingLine(at,point,length,n,max,grip,halfWidth,plan){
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
  if(halfWidth)offset=offset.map((v,i)=>v*Math.min(1,(halfWidth(i*step)-2)/4.8))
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
    const color=new T.Color(plan?plan.color(i):speed[i]>speed[j]+step*grip*.7?0xff3049:speed[i]<max*max*.98 && limits[i]<max*max*.98?0xffca24:0x26ff92)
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

// One rear panorama feeds both glasses. The middle overlaps so a car
// directly behind remains visible on both sides.
export function sideMirrors(car,color){
  const pair=new T.Group()
  car.add(pair)
  const target=new T.WebGLRenderTarget(448,96)
  const rear=new T.PerspectiveCamera(26,448/96,.3,210)
  const aim=new T.Vector3()
  const arms=[]
  for(const side of [-1,1]){
    const housing=new T.Group()
    housing.position.set(-.56,.915,.69*side)
    housing.rotation.y=-side*.22
    pair.add(housing)
    function box(parent,x,y,z,w,h,d,c){
      const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color:c}))
      mesh.position.set(x,y,z)
      parent.add(mesh)
      return mesh
    }
    const black=0x101524
    const arm=box(pair,-.52,.796,.505*side,.045,.032,.31,black)
    arms.push({housing,arm,side})
    box(housing,0,-.08,-side*.088,.05,.075,.042,black)
    box(housing,0,0,0,.098,.161,.395,black)
    box(housing,-.008,.079,0,.116,.026,.394,color)
    box(housing,-.007,0,side*.195,.096,.148,.017,color)
    const plane=new T.PlaneGeometry(.365,.132)
    const uv=plane.attributes.uv
    for(let i=0;i<uv.count;i++)uv.setX(i,(side>0?1:.59)-.59*uv.getX(i))
    const glass=new T.Mesh(plane,new T.MeshBasicMaterial({map:target.texture,fog:false}))
    glass.rotation.y=Math.PI/2
    glass.position.x=.051
    housing.add(glass)
  }
  let last=-Infinity
  return {
    pair,
    dispose:()=>target.dispose(),
    update(renderer,scene,model,line){
      const lift=innerWidth/innerHeight<1.78 ? .245 : .03
      for(const {housing,arm,side} of arms){
        housing.position.y=.915+lift
        arm.position.y=.796+lift/2
        arm.rotation.x=-side*Math.atan2(.11+lift,.29)
        arm.scale.z=Math.hypot(.11+lift,.29)/.31
      }
      const now=performance.now()
      if(now-last<80)return
      last=now
      rear.position.set(1.7,1.52,0).applyQuaternion(model.quaternion).add(model.position)
      aim.set(14,.35,0).applyQuaternion(model.quaternion).add(model.position)
      rear.up.set(0,1,0).applyQuaternion(model.quaternion)
      rear.lookAt(aim)
      const background=scene.background,showLine=line.visible
      car.visible=line.visible=false
      scene.background=scene.fog.color
      renderer.setRenderTarget(target)
      renderer.render(scene,rear)
      renderer.setRenderTarget(null)
      scene.background=background
      line.visible=showLine
      car.visible=true
    }
  }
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
