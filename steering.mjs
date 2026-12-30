// Project gravity onto the screen axes. Measuring relative to the upper
// edge also cancels the opposite accelerometer signs used by some devices.
export function readWheel(a, rotation, center, sensitivity, reverse) {
  if (!Number.isFinite(a?.x) || !Number.isFinite(a?.y)) return
  const rad = Math.PI / 180
  const r = rotation * rad
  const right = a.x * Math.cos(r) - a.y * Math.sin(r)
  const up = a.x * Math.sin(r) + a.y * Math.cos(r)
  if (Math.hypot(right, up) < 1.3) return
  if (!center || center.rotation !== rotation) {
    center = {
      rotation,
      sign: Math.sign(up) || 1,
      angle: Math.atan2(-right * (Math.sign(up) || 1), Math.abs(up)),
    }
  }
  const angle =
    Math.atan2(-right * center.sign, up * center.sign) - center.angle
  const degrees = Math.atan2(Math.sin(angle), Math.cos(angle)) / rad
  const amount = Math.min(
    1,
    Math.max(0, Math.abs(degrees) - 1.5) / ([42, 30, 21][sensitivity] - 1.5),
  )
  const value = Math.sign(degrees) * amount * (0.62 + 0.38 * amount)
  return { center, value: reverse ? -value : value }
}

// World-space motion. No track data feeds the steering.
export function drive(car, input, setup, dt) {
  const v = car.speed
  const response = (Math.abs(input) < Math.abs(car.wheel) ? 18 : 10) * [0.65,1,1.8][car.profile ?? 1]
  car.wheel += (input - car.wheel) * (1 - Math.exp(-response * dt))
  if (Math.abs(car.wheel) < 0.001) car.wheel = 0
  const grip = [34, 31, 28][setup]
  const yaw = car.wheel * Math.sign(v) * Math.min(Math.abs(v) / 12, 1.65, grip / Math.max(Math.abs(v), 1)) * dt
  car.x -= Math.cos(car.h - yaw / 2) * v * dt
  car.z += Math.sin(car.h - yaw / 2) * v * dt
  car.h -= yaw
}
export function locate(car, at) {
  for (let i = 0; i < 5; i++) {
    const p = at(car.d)
    const dx = car.x - p.x,
      dz = car.z - p.z
    car.l = -dx * Math.sin(p.h) - dz * Math.cos(p.h)
    const along = -dx * Math.cos(p.h) + dz * Math.sin(p.h)
    if (Math.abs(along) < 0.001 || i === 4) return p
    car.d += along
  }
}

// Surface resistance limits top speed without cancelling the engine at rest.
export function pedalSpeed(v, keys, grass, max, dt) {
  if (keys.brake) {
    if (v>0) return Math.max(0,v-42*dt)
    return Math.max(grass?-6:-10,v-8*dt)
  }
  if (keys.gas || keys.boost) {
    const limit=grass?14:max
    if(v>limit) return Math.max(limit,v-(grass?32:15)*dt)
    return Math.min(limit,v+dt*(v<0?32:grass?8:keys.boost?32:16))
  }
  return Math.sign(v)*Math.max(0,Math.abs(v)-(grass?24:7)*dt)
}

// Front tyre centres in car-local metres, matching car() in game.js.
// Project each independently so the outside tyre can cross the edge first.
export function frontOff(car,at){
  const c=Math.cos(car.h),s=Math.sin(car.h)
  for(const z of [-.87,.87]){
    const tyre={x:car.x-1.59*c+z*s,z:car.z+1.59*s+z*c,d:car.d}
    locate(tyre,at)
    if(Math.abs(tyre.l)<=8.5) return false
  }
  return true
}
export function crossLine(laps,before,after,length,time,dt){
  const line=(laps.length+1)*length
  if(before>=line || after<line || laps.length>=3)return
  const crossing=time-dt*(after-line)/(after-before)
  laps.push({end:crossing,duration:crossing-(laps.at(-1)?.end??0)})
}
