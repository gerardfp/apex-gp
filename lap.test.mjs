import * as T from "three"
import { layouts } from "./tracks.mjs"
import { drive, locate } from "./steering.mjs"
import assert from "node:assert/strict"
for (const layout of layouts) {
  const curve = new T.CatmullRomCurve3(
    layout.map(([x, z]) => new T.Vector3(x, 0, z)),
    true,
  )
  curve.arcLengthDivisions = 3000
  const length = curve.getLength()
  const path=curve.getSpacedPoints(2048).map((p,i)=>{
    const v=curve.getTangentAt(i/2048)
    return {x:p.x,z:p.z,h:Math.atan2(v.z,-v.x)}
  })
  function at(d){
    const t=((d/length%1+1)%1)*2048,i=Math.floor(t),f=t-i
    const a=path[i],b=path[i+1]
    return {x:a.x+(b.x-a.x)*f,z:a.z+(b.z-a.z)*f,h:a.h+Math.atan2(Math.sin(b.h-a.h),Math.cos(b.h-a.h))*f}
  }
  const car = { ...at(0), d: 0, wheel: 0, speed: 0 }
  let max = 0
  for (let i = 0; i < 18000 && car.d < length; i++) {
    const p = at(car.d + 13),
      angle = car.h - Math.atan2(p.z - car.z, car.x - p.x)
    const v = at(car.d + 30).h - car.h
    const target = 20 + 22 * Math.max(0, 1 - Math.abs(Math.sin(v)) * 3)
    car.speed += Math.min(0.25, Math.max(-0.7, target - car.speed))
    const input = Math.max(
      -1,
      Math.min(
        1,
        (2 * Math.sin(angle) * Math.max(12, car.speed ** 2 / 31)) / 13,
      ),
    )
    drive(car, input, 1, 1 / 60)
    locate(car, at)
    max = Math.max(max, Math.abs(car.l))
  }
  console.log(layouts.indexOf(layout),length, car.d, max)
  if(!(car.d>=length && max<8.5)) process.exitCode=1
}
