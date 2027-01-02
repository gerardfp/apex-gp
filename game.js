import {instruments,paintDashboard,towerStart} from "./dashboard.mjs"
import {sample,pose,readGhost} from "./ghost.mjs"
import {vallScenery} from "./vall.mjs"
import vallProfile from "./vall.json"
import {zandvoortScenery,hungaroringScenery,yasScenery} from "./venues.mjs"
import zandvoortProfile from "./zandvoort.json"
import hungaroringProfile from "./hungaroring.json"
import yasProfile from "./yas.json"
import {vegasScenery,madridScenery,austinScenery,monumentalBank} from "./venues.mjs"
import vegasProfile from "./vegas.json"
import madridProfile from "./madrid.json"
import austinProfile from "./austin.json"
import {melbourneScenery,shanghaiScenery,bahrainScenery} from "./venues.mjs"
import melbourneProfile from "./melbourne.json"
import shanghaiProfile from "./shanghai.json"
import bahrainProfile from "./bahrain.json"
import {interlagosScenery,spielbergScenery,mexicoScenery} from "./venues.mjs"
import interlagosProfile from "./interlagos.json"
import spielbergProfile from "./spielberg.json"
import mexicoProfile from "./mexico.json"
import {singaporeScenery,suzukaScenery,silverstoneScenery} from "./venues.mjs"
import singaporeProfile from "./singapore.json"
import suzukaProfile from "./suzuka.json"
import silverstoneProfile from "./silverstone.json"
import jeddahProfile from "./jeddah.json"
import {jeddahScenery,cornicheBank} from "./jeddah.mjs"
import {wheelAngle,driverStyle,changeLane,cornerDemand} from "./dynamics.mjs"
import bakuProfile from "./baku.json"
import {bakuScenery} from "./baku.mjs"
import montrealProfile from "./montreal.json"
import {touchesWall,section} from "./trackside.mjs"
import {montrealScenery} from "./montreal.mjs"
import {initTiming,recordPassage,interval,gapLabel} from "./timing.mjs"
import {startingGrid} from "./drivers.mjs"
import {buildMonza,monzaRunoff,tifosiSound} from "./monza.mjs"
import {ardennes,spaSigns} from "./spa.mjs"
import {monacoPlan,monacoSpeed} from "./monaco-pace.mjs"
import {monacoScenery,monacoSigns,monacoProfile,monacoStreet} from "./monaco.mjs"
import {height,terrainGrid} from "./relief.mjs"
import {activeTracks,seriesCount,raceCalendar} from "./calendar.mjs"
import {circuits} from "./circuits.mjs"
import { layouts } from "./tracks.mjs"
import {racingLine,sideMirrors,rainfall,floodlights} from "./race-effects.mjs"
import { wallImpact, contact, zandBank, readWheel, drive, locate, pace, playerSpeed, frontOff, roadEdges, kerbEdge, topSpeed, gridPower, rivalSpeed, crossLine } from "./steering.mjs"
import * as T from "three"
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js"
const $ = (s) => document.querySelector(s),
  sky = $("#sky"),
  panel = $("aside"),
  dlg = $("dialog"),
  play = $("section"),

  msg = $("center")
const colors = [
    "#ff2537",
    "#ff891d",
    "#ffe125",
    "#00e6af",
    "#2483ff",
    "#ac59ff",
    "#ffffff",
  ],
  levels = ["Fácil", "Intermedio", "Profesional", "Paseo"],
  tracks = ["Costa Solar", "Dunas Rojas", "Valle Alpino", "Sierra Brava", "Montmeló", ...circuits.map(c=>c.name),"La Vall d’Uixó"]
let grid, totalLaps, net=null
let cfg = {
  pilots: 6, rounds: 3,
  color: 0,
  setup: 1,
  level: 0,
  sound: true,
  sens: 2,
  cockpit:true,
  night:false, rain:false, line:false, mirror:false,

  seasons: {},
  best: {},
}
try {
  Object.assign(cfg, JSON.parse(localStorage.apex1 || "{}"))
} catch {}
delete cfg.hills
if(!cfg.sideMirrors){cfg.mirror=true;cfg.sideMirrors=true;save()}
function save() {
  try {
    localStorage.apex1 = JSON.stringify(net?.original?{...cfg,...net.original}:cfg)
  } catch {
    $("footer").textContent = "Almacenamiento no disponible"
  }
}
const { sin, cos, PI } = Math,
  clamp = (x, a, b) => Math.max(a, Math.min(x, b))
function palm(x, y, s) {
  let leaves = ""
  for (let j = 0; j < 10; j++)
    leaves +=
      '<path transform="rotate(' +
      (-92 + j * 21) +
      ')" d="M0 0 Q38 -50 102 2 L66 -8 57 -19 61 -7 33 -10 26 -18 28 -8Z"/>'
  return (
    '<g fill="#282047" transform="translate(' +
    x +
    " " +
    y +
    ") scale(" +
    s +
    ')"><path d="M-11 0 Q18 -112 0 -208 Q35 -110 9 0Z"/><g transform="translate(0 -201)">' +
    leaves +
    "</g></g>"
  )
}
sky.innerHTML = `<svg width="100%" height="100%" viewBox="0 0 1440 900" preserveAspectRatio="none">
<defs><linearGradient id="a" x2="0" y2="1"><stop stop-color="#148cdf"/><stop offset=".43" stop-color="#55d5fa"/><stop offset=".78" stop-color="#ffb799"/><stop offset="1" stop-color="#ff7768"/></linearGradient>
<linearGradient id="b" x2="0" y2="1"><stop stop-color="#636182"/><stop offset="1" stop-color="#1b1b38"/></linearGradient>
<radialGradient id="c"><stop stop-color="#ffed96"/><stop offset="1" stop-color="#ffae72" stop-opacity="0"/></radialGradient></defs>
<path fill="url(#a)" d="M0 0H1440V500H0Z"/><circle fill="url(#c)" cx="546" cy="342" r="248"/><circle fill="#fff5c3" cx="546" cy="342" r="95"/>
<path fill="#fff1df" opacity=".8" d="M0 205L156 179 220 189 370 193 236 207 0 212ZM630 167L806 146 890 151 988 168ZM220 269L342 251 464 265ZM569 312L826 282 930 317Z"/>
<path fill="#99679b" d="M0 419V274L171 323 230 304 378 379 447 358 555 395 762 302 847 336 1100 206 1440 322V435Z"/>
<path fill="#ff9877" d="M230 304L378 379 267 349 285 355ZM762 302L707 363 731 325 555 395Z"/>
<path fill="#53477c" d="M0 425V252L80 294 175 360 258 363 405 425ZM580 424L755 370 848 300 1100 403V429Z"/>
<path fill="#29bed6" d="M0 421H1440V490H0Z"/><path fill="#ffe397" d="M418 423H634L514 430 618 435 408 442 580 434Z"/>
${palm(45, 458, 1.11) + palm(186, 451, 0.79) + palm(788, 453, 0.98) + palm(850, 454, 0.64)}
<path fill="url(#b)" d="M0 462H1440V900H0Z"/>
<path stroke="#262241" stroke-width="12" d="M0 448H1440M0 463H1440"/><path stroke="#fff1dc" stroke-width="5" d="M0 441H1440M0 452H1440"/>
<path fill="#db455a" d="M0 493L1440 461V470L0 518Z"/><path stroke="white" stroke-width="13" stroke-dasharray="75" d="M0 500L1440 463"/>
<path fill="#ffffff38" d="M0 740L970 529 0 765ZM397 900L1440 568 473 900Z"/></svg>`
const renderer = new T.WebGLRenderer({
    canvas: $("#view"),
    alpha: true,
    antialias: true,
  }),
  scene = new T.Scene(),
  cam = new T.PerspectiveCamera(36, 1, 0.1, 600)
const sun = new T.DirectionalLight(0xffedd6, 2.25)
sun.position.set(-5, 9, 4)
const ambient=new T.HemisphereLight(0xfffaff, 0x9483cd, 1.7)
scene.add(sun,ambient)
const black = 0x141627,
  dark = 0x303345,
  white = 0xfafaff
function builder() {
  let parts = []
  function add(g, c, x, y, z, rz = 0, ry = 0, rx = 0) {
    g.rotateX(rx)
    g.rotateZ(rz)
    g.rotateY(ry)
    g.translate(x, y, z)
    if (g.index) g = g.toNonIndexed()
    g.deleteAttribute("uv")
    let a = [],
      col = new T.Color(c)
    for (let i = 0; i < g.attributes.position.count; i++)
      a.push(col.r, col.g, col.b)
    g.setAttribute("color", new T.Float32BufferAttribute(a, 3))
    parts.push(g)
  }
  return {
    add,
    box: (x, y, z, w, h, d, c, ...r) =>
      add(new T.BoxGeometry(w, h, d), c, x, y, z, ...r),
    finish: () =>
      new T.Mesh(
        mergeGeometries(parts),
        new T.MeshStandardMaterial({
          vertexColors: true,
          flatShading: true,
          roughness: 0.65,
        }),
      ),
  }
}
function car(c, detail = true, onboard=false) {
  let { add, box, finish } = builder()
  const frontTyres=[]
  function hull(rows, color) {
    let verts = []
    let rings = rows.map(([x, y, w, h]) =>
      [
        [-w, 0],
        [w, 0],
        [w, h * 0.64],
        [w * 0.67, h],
        [-w * 0.67, h],
        [-w, h * 0.64],
      ].map(([z, v]) => [x, y + v, z]),
    )
    for (let i = 1; i < rings.length; i++)
      for (let j = 0; j < 6; j++) {
        let a = rings[i - 1],
          b = rings[i],
          k = (j + 1) % 6
        verts.push(...a[j], ...b[j], ...b[k], ...a[j], ...b[k], ...a[k])
      }
    for (let a of [rings[0].slice().reverse(), rings.at(-1)])
      for (let j = 1; j < 5; j++) verts.push(...a[0], ...a[j + 1], ...a[j])
    let g = new T.BufferGeometry()
    g.setAttribute("position", new T.Float32BufferAttribute(verts, 3))
    g.computeVertexNormals()
    add(g, color, 0, 0, 0)
  }
  box(0.55, 0.14, 0, 2.9, 0.09, 1.74, black)
  hull(
    [
      [-2.65, 0.18, 0.12, 0.12],
      [-1.42, 0.34, 0.21, 0.23],
      [-0.65, 0.18, 0.31, 0.52],
      [0.45, 0.16, 0.39, 0.55],
      [2.12, 0.18, 0.22, 0.24],
    ],
    c,
  )
  if(onboard){
    const halo=[]
    for(let i=0;i<=24;i++){
      const a=i*PI/24
      halo.push(new T.Vector3(.26-.83*sin(a),.78+.22*sin(a),.425*cos(a)))
    }
    const arch=new T.CatmullRomCurve3(halo)
    add(new T.TubeGeometry(arch,28,.044,8,false),0x11182a,0,0,0)
    add(new T.TubeGeometry(arch,28,.011,5,false),c,0,.039,0)
    box(-.56,.84,0,.063,.33,.041,black,-.17)
    box(-.09,.701,0,.95,.05,.6,black)
    box(-1.28,.65,0,.014,.3,.014,black)
    for(const side of [-1,1]){
      box(.13,.655,.36*side,1.32,.19,.175,c)
      box(.13,.735,.285*side,1.2,.09,.062,dark)
      box(-.93,.63,.17*side,.49,.018,.033,white,.16)
    }
  } else {
  hull(
    [
      [0.32, 0.56, 0.27, 0.54],
      [0.68, 0.46, 0.32, 0.61],
      [1.94, 0.34, 0.18, 0.12],
    ],
    c,
  )
  box(0.31, 0.951, 0, 0.08, 0.2, 0.29, black)
  box(0.02, 0.71, 0, 0.7, 0.07, 0.53, black)
  add(new T.SphereGeometry(0.215, 12, 8), 0xffcf18, 0.075, 0.795, 0)
  add(
    new T.SphereGeometry(0.222, 12, 8, 0, PI * 2, 1.08, 0.72),
    black,
    0.075,
    0.795,
    0,
  )
  box(-0.38, 0.783, 0, 0.07, 0.24, 0.055, black, -0.23)
  add(
    new T.TorusGeometry(0.36, 0.036, 6, 16),
    black,
    -0.016,
    0.9,
    0,
    0,
    0,
    PI / 2,
  )
  }
  box(-2.39, 0.104, 0, 0.59, 0.075, 2.03, black)
  box(-2.25, 0.182, 0, 0.29, 0.06, 2, c, 0.21)
  box(2.22, 0.93, 0, 0.4, 0.13, 1.85, black, 0.19)
  box(2.24, 1.057, 0, 0.36, 0.065, 1.86, c, 0.14)
  box(2.19, 0.67, 0, 0.1, 0.57, 0.13, black)
  box(2.29, 0.34, 0, 0.09, 0.13, 0.17, 0xff293a)
  for (let s of [-1, 1]) {
    box(-2.38, 0.195, s, 0.65, 0.27, 0.055, c)
    box(2.21, 0.91, 0.92 * s, 0.52, 0.45, 0.06, c)
    box(-2.44, 0.247, 0.59 * s, 0.22, 0.04, 0.79, white, 0.21)
    box(-2.15, 0.269, 0.61 * s, 0.22, 0.06, 0.75, black, 0.34)
    box(0.42, 0.397, 0.55 * s, 1.69, 0.41, 0.54, c)
    box(-0.437, 0.42, 0.55 * s, 0.03, 0.24, 0.42, black)
    box(0.47, 0.35, 0.825 * s, 1.58, 0.11, 0.015, white, 0.075)
    box(-0.41, 0.7, 0.505 * s, 0.2, 0.093, 0.19, c)
    box(-0.41, 0.663, 0.38 * s, 0.045, 0.04, 0.26, black)
    box(-1.61, 0.451, 0.183 * s, 1.53, 0.042, 0.024, white, 0.155, -s * 0.057)
    for (let x of [-1.59, 1.61]) {
      let w = x < 0 ? 0.39 : 0.49
      for (let d of [-1, 1])
        box(
          x + d * 0.23,
          0.34,
          0.54 * s,
          0.065,
          0.069,
          0.89,
          black,
          0,
          d * s * 0.59,
        )
      const rotating=onboard && x<0 ? builder() : null
      const addWheel=rotating?.add??add,spoke=rotating?.box??box
      function wheel(r, h, z, col) {
        addWheel(
          new T.CylinderGeometry(r, r, h, detail ? 24 : 12),
          col,
          x,
          0.39,
          z * s,
          0,
          0,
          PI / 2,
        )
      }
      wheel(0.39, w, 0.87, 0x161624)
      wheel(0.323, w + 0.008, 0.87, 0xffc72a)
      wheel(0.301, w + 0.013, 0.87, black)
      wheel(0.228, w + 0.018, 0.87, dark)
      wheel(0.197, w + 0.022, 0.87, 0x090b15)
      if (detail)
        for (let j = 0; j < 6; j++)
          spoke(
            x,
            0.39,
            (0.884 + w / 2) * s,
            0.395,
            0.026,
            0.014,
            dark,
            (j * PI) / 6,
          )
      wheel(0.073, w + 0.065, 0.87, 0xa6adba)
      if(rotating){
        // Subtle wear patches on the slick and paint on the inner sidewall.
        for(const a of [.2,1.8,4.35]){
          spoke(x+.388*cos(a),.39+.388*sin(a),.87*s,.005,.056,.335,0x292938,a)
          spoke(x+.31*cos(a),.39+.31*sin(a),(.87-w/2-.006)*s,.032,.085,.006,0xffdb66,a)
        }
        const tyre=rotating.finish()
        tyre.position.set(x,.39,.87*s)
        tyre.geometry.translate(-x,-.39,-.87*s)
        tyre.rotation.order="YXZ"
        frontTyres.push(tyre)
      }
    }
  }
  let m = finish(),
    shadow = new T.Mesh(
      new T.CircleGeometry(1, 24),
      new T.MeshBasicMaterial({
        color: 0x100f22,
        transparent: true,
        opacity: 0.66,
      }),
    )
  shadow.scale.set(3.12, 1.28, 1)
  shadow.rotation.x = -PI / 2
  shadow.position.y = 0.036
  m.add(shadow)
  if(onboard){
    m.userData.frontTyres=frontTyres
    m.add(...frontTyres)
  }
  return m
}
function makeWheel(){
  const {box,add,finish}=builder()
  box(0,0,0,.062,.17,.35,0x101324)
  box(.036,.012,0,.022,.159,.299,0x151925)
  for(const s of [-1,1]){
    box(0,0,s*.175,.079,.193,.05,black)
    for(let j=0;j<3;j++)
      add(new T.CylinderGeometry(.013,.013,.012,8),[0xff3131,0x00d7fa,0xffe733][j],.039,.042-j*.044,s*.119,PI/2)
    box(.092,-.102,s*.191,.27,.078,.09,black,-.61)
    box(.061,-.075,s*.19,.053,.085,.098,0xf0f0f9,-.61)
    const glove=new T.SphereGeometry(1,10,7).scale(.06,.085,.052)
    add(glove,0xe7ebff,.034,-.012,s*.184)
    box(.086,-.015,s*.185,.018,.072,.062,0x29354a)
    box(.098,-.01,s*.185,.01,.012,.054,0xf94a32)
    add(new T.SphereGeometry(1,8,6).scale(.031,.047,.021),white,.065,.028,s*.155,.36)
  }
  const wheel=finish()
  const map=new T.CanvasTexture($("#dash"))
  map.colorSpace=T.SRGBColorSpace
  map.generateMipmaps=false
  map.minFilter=T.LinearFilter
  const screen=new T.Mesh(new T.PlaneGeometry(.276,.138),
    new T.MeshBasicMaterial({map,toneMapped:false}))
  screen.rotation.y=PI/2
  screen.position.set(.051,.012,0)
  wheel.add(screen)
  wheel.userData.texture=map
  wheel.position.set(-.238,.803,0)
  return wheel
}
const haloTarget=new T.Vector3()
let onboardCar, steeringWheel, mirrors
function cameraMode(){
  $("#dash").hidden=cfg.cockpit
  model.visible=!cfg.cockpit
  onboardCar.visible=cfg.cockpit
  $("#mirrorToggle").hidden=!cfg.cockpit
  cam.fov=cfg.cockpit?62:65
  cam.updateProjectionMatrix()
}
let model,
  angle = 0.66,
  racing = false,
  paused = false
function render() {
  if (!racing) {
    let portrait = innerWidth <= innerHeight
    cam.fov = 32
    cam.setViewOffset(
      innerWidth,
      innerHeight,
      portrait ? 0 : innerWidth * 0.176,
      innerHeight * (portrait ? 0.207 : -0.105),
      innerWidth,
      innerHeight,
    )
    let d = Math.max(7.5, (portrait ? 11 : 17.5) / cam.aspect)
    cam.position.set(-sin(angle) * d, 0.31 * d, cos(angle) * d)
    cam.lookAt(0, 0.45, 0)
  }
  renderer.render(scene, cam)
}
function resize() {
  renderer.setPixelRatio(
    Math.min(1, Math.sqrt(1050000 / (innerWidth * innerHeight))),
  )
  renderer.setSize(innerWidth, innerHeight)
  cam.aspect = innerWidth / innerHeight
  cam.updateProjectionMatrix()
  render()
}
window.onresize = resize
let drag
$("#view").onpointerdown = (e) => {
  drag = e.clientX
  $("#view").setPointerCapture(e.pointerId)
}
$("#view").onpointermove = (e) => {
  if (drag != null && !racing) {
    angle += (e.clientX - drag) * 0.009
    drag = e.clientX
    render()
  }
}
window.addEventListener("pointerup", () => (drag = null))
function dispose(obj) {
  obj.traverse((m) => {
    if(m.isInstancedMesh)m.dispose()
    m.geometry?.dispose()
    m.material?.map?.dispose()
    m.material?.dispose()
  })
  scene.remove(obj)
}
function updateCar() {
  if (model) dispose(model)
  model = car(colors[cfg.color])
  scene.add(model)
  render()
}
const row = (key, items, order=items.map((_,i)=>i)) =>
  "<div class=row>" +
  order
    .map(
      i =>
        `<button data-${key}="${i}" class="${cfg[key] === i ? "on" : ""}">${items[i]}</button>`,
    )
    .join("") +
  "</div>"
const btn = (id, title, cls = "go") =>
  `<button id="${id}" class="${cls}">${title}</button>`
function garage() {
  panel.innerHTML = `<h1>Tu monoplaza</h1><label>Color</label><div class="row colors">${colors.map((c, i) => `<button aria-label="${["Rojo", "Naranja", "Amarillo", "Verde", "Azul", "Violeta", "Blanco"][i]}" style="background:${c}" data-color="${i}" class="${cfg.color === i ? "on" : ""}">${cfg.color === i ? "✔" : ""}</button>`).join("")}</div>
<label>Configuración</label>${row("setup", ["Agarre", "Equilibrado", "Velocidad"])}
<label>Dificultad</label>${row("level", levels, [3,0,1,2])}${btn("next", "Continuar")}`
  $("#next").onclick = modes
}
panel.onclick = (e) => {
  for (let k of ["setup", "color", "level"])
    if (e.target.dataset[k] != null) {
      cfg[k] = +e.target.dataset[k]
      save()
      garage()
      if (k === "color") updateCar()
    }
}
let trial=false,ghost,ghostCar,recording
const ghostKey=i=>"apex.trial.v1."+[i,cfg.level,+cfg.night,+cfg.rain].join(".")
function trialInfo(i){
  const best=readGhost(ghostKey(i))
  return best?"Fantasma · "+fmt(best.time):"Completa una vuelta para guardar tu fantasma"
}
let season, track, page=["motorhome","la-vall"].includes(new URLSearchParams(location.search).get("circuit"))?seriesCount:0, calendar
function preview(i){
 const points=layouts[i], xs=points.map(p=>p[0]),ys=points.map(p=>p[1])
 const x=Math.min(...xs),y=Math.min(...ys),w=Math.max(...xs)-x,h=Math.max(...ys)-y
 const pad=Math.max(w,h)*.08
 return `<svg viewBox="${x-pad} ${y-pad} ${w+2*pad} ${h+2*pad}"><polygon points="${points.join(" ")}" fill="none" stroke="#ffdf32" stroke-linejoin="round" stroke-width="${pad*.65}"/></svg>`
}
function chooseTrack(){
 season=false
 const pages=seriesCount+1
 const ids=page===seriesCount?[44,3,0,1,2]:raceCalendar(page)
 panel.innerHTML='<h1>Circuitos</h1><div class="row pagination"><button id="prev">❮</button><span>'+ (page===seriesCount?"Originales":"F1 · "+(1+5*page)+"–"+(ids.length+5*page)+" de "+activeTracks.length)+'</span><button id="more">❯</button></div>'+
 ids.map(i=>`<button id="t${i}" class="track">${preview(i)}<span>${tracks[i]}</span><small>${fmt(trial?readGhost(ghostKey(i))?.time:cfg.best[recordKey(i)])}</small></button>`).join("")+btn("back","‹ Volver","wide")
 ids.forEach(i=>$("#t"+i).onclick=()=>brief(i))
 $("#prev").onclick=()=>{page=(page+pages-1)%pages;chooseTrack()}
 $("#more").onclick=()=>{page=(page+1)%pages;chooseTrack()}
 $("#back").onclick=net?leaveNetwork:modes
 if(net)$("aside h1").textContent="Crear carrera"
}
function modes() {
  trial=false
  let s = cfg.seasons[cfg.level]
  panel.innerHTML = `<h1>Modo de juego</h1><label>${levels[cfg.level]}</label>${btn("quick", "Carrera rápida")}${btn("trial","Contrarreloj","wide")}${btn("season", s ? "Continuar temporada" : "Temporada", "wide")}<p>${s ? "GP " + (s.round + 1) + "/5 · " + s.points[0] + " puntos" : ""}</p>${btn("back", "‹ Garaje", "wide")}`
  $("#season").insertAdjacentHTML("afterend",btn("online","Red","wide"))
  $("#online").onclick=()=>login()
  $("#back").onclick = garage
  $("#quick").onclick = chooseTrack
  $("#trial").onclick=()=>{trial=true;chooseTrack()}
  $("#season").onclick = () => {
    season = true
    cfg.series??={}
    calendar=raceCalendar(cfg.series[cfg.level]||0,s)
    brief(calendar[s?.round||0])
  }
}
function fmt(t) {
  if(t==null)return "--:--"
  const cs=Math.round(t*100)
  return Math.floor(cs/6000)+":"+String(Math.floor(cs/100)%60).padStart(2,"0")+"."+String(cs%100).padStart(2,"0")
}
function recordKey(i){
  const n=season?3:cfg.rounds
  return (cfg.level===0?"easy70-":"")+cfg.level+"-"+i+"-hills"+(n===3?"":"-"+n)
}
function selector(key,label,min,max){
  return `<label>${label}<select id="${key}">${Array.from({length:max-min+1},(_,j)=>
    `<option ${cfg[key]===min+j?"selected":""}>${min+j}</option>`).join("")}</select></label>`
}

function gradeAt(d,span=4){return (at(d+span).y-at(d-span).y)/(span*2)}
function brief(i) {
  track = i
  panel.innerHTML = `<h1>${tracks[i]}</h1><label>${trial?"Contrarreloj · 1 vuelta":season ? "GP " + (calendar.indexOf(i) + 1) + "/5" : "Carrera rápida"} · ${levels[cfg.level]}</label><p>${i === 44 ? "5.434 m · Edificios © Dirección General del Catastro · <a style='color:#9fe9d6' href='https://www.openstreetmap.org/copyright' target='_blank' rel='noopener'>© OpenStreetMap</a>" : i === 20 ? "4.259 m · Dunas, Tarzan y curvas peraltadas. " : i === 19 ? "4.381 m · Colinas y enlazadas de Mogyoród. " : i === 27 ? "5.281 m · Puerto y paso bajo el hotel. " : i === 25 ? "6.201 m · La esfera y la recta del Strip. " : i === 5 ? "5.474 m · IFEMA y La Monumental con peralte. " : i === 23 ? "5.514 m · Subida a la primera curva y torre de observación. " : i === 12 ? "5.278 m · Albert Park y curvas del lago. " : i === 13 ? "5.451 m · Espiral inicial y horquilla al final de la recta. " : i === 14 ? "5.412 m · Sakhir y torre del desierto. " : i === 11 ? "4.309 m · Eses de Senna y subida de Junção. " : i === 18 ? "4.318 m · Remus y curvas de la colina. " : i === 24 ? "4.304 m · Recta principal y Foro Sol. " : i === 22 ? "4.928 m · Marina Bay, puente Anderson y Singapore Flyer. " : i === 9 ? "5.807 m · Las eses, Degner y 130R. " : i === 10 ? "5.891 m · Copse, Maggotts, Becketts y Chapel. " : i === 15 ? "6.175 m · Corniche, curva 13 peraltada y paseo del mar Rojo. " : i === 21 ? "6.003 m · Casco antiguo, subida del castillo y recta del Caspio. " : i === 7 ? "5.793 m · Rettifilo, Roggia, Ascari y Parabólica. " : i === 8 ? "7.004 m · Eau Rouge, Raidillon y Kemmel. " : i === 6 ? "3.337 m · Casino, túnel y puerto. " : i === 4 ? "4.657 m · 14 curvas. " : i === 3 ? "Dos horquillas, chicanes y una recta larga. " : ""}</p>${trial?`<p id="trialInfo">${trialInfo(i)}</p>`:'<button id="gridPreview">Pole · Fernando Alonso <span>Ver parrilla ›</span></button>'}<div class="conditions"><button id="night">☾ Noche</button><button id="wet">☂ Lluvia</button></div>${trial?"":season?"<label>6 pilotos · 3 vueltas</label>":`<div class="gridOptions">${selector("pilots","Pilotos",2,22)}${selector("rounds","Vueltas",1,99)}</div>`}${btn("start", "A pista")}${btn("back", "‹ Volver", "wide")}`
  for(const [key,id] of [["night","#night"],["rain","#wet"]]){
    const button=$(id)
    button.setAttribute("aria-pressed",cfg[key])
    button.onclick=()=>{
      cfg[key]=!cfg[key]
      if(trial)$("#trialInfo").textContent=trialInfo(i)
      button.setAttribute("aria-pressed",cfg[key])
      save()
    }
  }
  $("#back").onclick = season?modes:chooseTrack
  if(!trial&&!season) for(const key of ["pilots","rounds"]) $("#"+key).onchange=e=>{
    cfg[key]=Number(e.target.value)
    save()
  }
  if(net){
    $("#gridPreview").remove()
    $("#pilots").parentElement.remove()
    $("aside>label").textContent="Red · "+levels[cfg.level]+" · Hasta 22 pilotos"
    $("#start").textContent="Crear sala"
    $("#start").onclick=()=>sendNet("create",{track,level:cfg.level,rounds:cfg.rounds,night:cfg.night,rain:cfg.rain})
    return
  }
  const lineup=()=>startingGrid(trial?1:season?6:cfg.pilots,colors[cfg.color],cfg.alternate)
  if(!trial)$("#gridPreview").onclick=()=>{
    const [player,...others]=lineup()
    dlg.innerHTML='<h2>Parrilla de salida</h2><div class="gridList">'+[...others,player].map((driver,index)=>
      `<div style="border-color:${driver.color}"><b>${index+1}</b>${driver.name}<small>${driver.team}</small></div>`
    ).join("")+'</div>'+btn("closeGrid","Volver")
    $("#closeGrid").onclick=()=>dlg.close()
    dlg.showModal()
  }
  $("#start").onclick = ()=>{
    totalLaps=trial?1:season?3:cfg.rounds
    grid=lineup()
    if(grid.length===22){cfg.alternate=!cfg.alternate;save()}
    start()
  }
}
function icon() {
  $("#sound").innerHTML =
    `<svg width="25" height="25" viewBox="0 0 24 24" fill="white"><path d="M2 9H6L12 4V20L6 15H2Z"/><path fill="none" stroke="white" stroke-width="2" d="${cfg.sound ? "M15 8Q19 12 15 16M18 5Q25 12 18 19" : "M15 9L22 16M15 16L22 9"}"/></svg>`
}
$("#sound").onclick = () => {
  cfg.sound = !cfg.sound
  save()
  icon()
}
const profiles = ["Suave", "Normal", "Directo"]
if(!cfg.directDefault){cfg.sens=2;cfg.directDefault=true;save()}
document.querySelectorAll(".reload").forEach(button=>button.onclick=()=>location.reload())
$("#settings").onclick = () => {
  dlg.innerHTML =
    "<h2>Ajustes</h2><label>Sensibilidad de giro</label>" +
    row("sens", profiles) + "<p>Suave 42° · Normal 30° · Directo 21°</p><p>"+sensorStatus()+"</p>" +
    btn("ok", "Listo")
  dlg.querySelectorAll("[data-sens]").forEach(
    (b) =>
      (b.onclick = () => {
        cfg.sens = +b.dataset.sens
        save()
        dlg.close()
        $("#settings").click()
      }),
  )
  $("#ok").onclick = () => dlg.close()
  dlg.showModal()
}
icon()
resize()
updateCar()
garage()
let world,
  rivals = [],
  length,
  path,
  me,
  time,
  count,
  last,
  keys = {},
  tilt = 0,
  neutral = null,
  motion = false,
  audio,
  osc,
  gain
function at(d) {
  let u = ((((d / length) % 1) + 1) % 1) * 2048,
    i = Math.floor(u),
    a = path[i],
    b = path[i + 1],
    f = u - i
  return {
    x: a.x + (b.x - a.x) * f,
    z: a.z + (b.z - a.z) * f,
    bank:a.bank+(b.bank-a.bank)*f,
    y:a.y+(b.y-a.y)*f,
    h: a.h + diff(b.h - a.h) * f,
  }
}
function diff(x) {
  return Math.atan2(sin(x), cos(x))
}
function point(p, l, y = 0) {
  return new T.Vector3(p.x - sin(p.h) * l, y+p.y+(p.bank||0)*clamp(l,-15,15), p.z - cos(p.h) * l)
}
let roadMesh,frameId,wallMesh,activeProfile
let streetPlan
const environments={
  6:[monacoProfile,monacoStreet],
  44:[vallProfile,vallScenery],
  20:[zandvoortProfile,zandvoortScenery],19:[hungaroringProfile,hungaroringScenery],27:[yasProfile,yasScenery],
  25:[vegasProfile,vegasScenery],5:[madridProfile,madridScenery],23:[austinProfile,austinScenery],
  12:[melbourneProfile,melbourneScenery],13:[shanghaiProfile,shanghaiScenery],14:[bahrainProfile,bahrainScenery],
  11:[interlagosProfile,interlagosScenery],18:[spielbergProfile,spielbergScenery],24:[mexicoProfile,mexicoScenery],
  9:[suzukaProfile,suzukaScenery],
  10:[silverstoneProfile,silverstoneScenery],
  22:[singaporeProfile,singaporeScenery],
  15:[jeddahProfile,jeddahScenery],17:[montrealProfile,montrealScenery],21:[bakuProfile,bakuScenery]}
let mapDots
function createMap() {
  const map = $("#map")
  const points = path.filter((_,i)=>i%4===0)
  const xs=points.map(p=>p.x), zs=points.map(p=>p.z)
  const x=Math.min(...xs), z=Math.min(...zs)
  const w=Math.max(...xs)-x, h=Math.max(...zs)-z
  const unit=Math.max(w/180,h/105)
  const pad=unit*9
  map.setAttribute("viewBox",[x-pad,z-pad,w+2*pad,h+2*pad].join(" "))
  const route=points.map(p=>p.x+","+p.z).join(" ")
  map.innerHTML=[["#10152b",6],["white",2.5]].map(([color,width])=>
    `<polyline points="${route}" fill="none" stroke="${color}" stroke-width="${width*unit}" stroke-linejoin="round"/>`).join("")+
    grid.map((driver,i)=>`<circle stroke="#10152b" stroke-width="${unit*1.6}" fill="${driver.color}" r="${unit*(i===0?6:3.6)}"/>`).reverse().join("")
  mapDots=Array.from(map.querySelectorAll("circle")).reverse()
}
let animateCrowd, crowdAudio, guide, traction
function aids(){
  guide.visible=cfg.line
  if(mirrors)mirrors.pair.visible=cfg.mirror
  for(const key of ["line","mirror"]){
    const button=$("#"+key+"Toggle")
    button.setAttribute("aria-pressed",cfg[key])
    const toggle=()=>{
      cfg[key]=!cfg[key]
      aids()
      save()
    }
    // A secondary touch may never generate a click while a pedal is held.
    button.onpointerdown=e=>{
      if(e.button===0){
        e.preventDefault()
        toggle()
      }
    }
    button.onclick=e=>{
      if(e.detail===0)toggle() // Keyboard and assistive activation
    }
  }
}
let lastRain=0
function circuit() {
  const [profile,scenery]=environments[track]??[]
  activeProfile=profile
  const jeddah=track===15
  const cityLights=track===27||track===25||jeddah||track===22||track===14
  const monza=track===7
  const spa=track===8
  const monaco=track===6
  const theme = track >= 3 ? 2 : track
  let curve = new T.CatmullRomCurve3(
    layouts[track].map(([x, z]) => new T.Vector3(x, 0, z)),
    true,
  )
  curve.arcLengthDivisions = 3000
  length = curve.getLength()
  path = curve.getSpacedPoints(2048).map((p, i) => {
    let v = curve.getTangentAt(i / 2048)
    p.h = Math.atan2(v.z, -v.x)
    return p
  })
  path.forEach((p,i)=>{
    p.y=height(track,i/2048)
    p.bank=track===5?monumentalBank(length*i/2048):jeddah?cornicheBank(length*i/2048):tracks[track]==="Zandvoort"?zandBank(length*i/2048):0
  })
  createMap()
  if(tracks[track]==="Suzuka"){
    path.forEach((p,i)=>{
      if(i>1350) p.y+=4.5*(1+cos(PI*Math.min(1,Math.hypot(p.x-610,p.z+633)/150)))
    })
  }
  let { add, box, finish } = builder(),
    n = Math.ceil(length / (track===20?2.5:profile?2.8:monza?3.5:5)),
    ground = track===44?0xb7a372:track===27?0xc0ad98:track===20?0xb7ae72:track===19?0x659449:track===25?0x484157:track===5?0xc1a478:track===14?0xd4ac76:track===22?0x324359:jeddah?0xb7a990:monza?0x659947:spa?0x589345:monaco?0xb0a99b:[0x37b590, 0xf29855, 0x68bb52][theme]
  roadMesh=roadEdges(at,length,n)
  const custom=scenery?.({profile,at,point,box,add,path,length,n,roadMesh,night:cfg.night})
  wallMesh=custom?.walls
  traction=cfg.rain ? .78 : 1
  const fixtures=[]
  streetPlan=monaco?monacoPlan(length,n,cfg.setup,cfg.level,traction):null
  guide=racingLine(at,point,length,n,topSpeed(cfg.setup)*pace(cfg.level),[34,31,28][cfg.setup]*traction*pace(cfg.level),profile?d=>section(profile,d).edge:null,streetPlan)
  aids()
  if(monaco){
    monacoScenery({box,add,at,point,path,length})
  }else{
    const {ys,step,left,top,cols,rows}=terrainGrid(custom?.terrain ? path.concat(custom.terrain) : path)
    const terrain=new T.PlaneGeometry(cols*step,rows*step,cols,rows)
    terrain.rotateX(-PI/2).translate(left+cols*step/2,0,top+rows*step/2)
    const pos=terrain.attributes.position
    for(let i=0;i<ys.length;i++)pos.setY(i,cityLights&&track!==14?Math.min(ys[i],-2):ys[i])
    terrain.computeVertexNormals()
    add(terrain,ground,0,0,0)
  }
  const attachMonza=monza?buildMonza({box,add,at,point,path,gradeAt,length}):null
  if(spa)ardennes({at,point,path,box,add,gradeAt})
  if(track===4){
    // Pit lane and grandstand along the main straight.
    box(-60,0,-22,380,.03,18,0x55586b)
    box(-60,5,-36,360,10,14,0xd3d9ec)
    for(let i=0;i<36;i++){
      const x=115-i*10
      box(x,2,-28.9,8,4,.2,0x272c42)
      box(x,7,-28.9,9.7,3,.2,0x20486b)
      box(x,5,-28,10,1,2,0xf33d35)
      box(x,9,38,.7,18,.7,0x435476)
    }
    for(let j=0;j<12;j++){
      box(-60,1+j*.97,17+j*1.9,360,1.1,2,[0xe53243,0xf1ae22,0x254599][Math.floor(j/4)])
    }
    box(-60,18,28,370,.6,28,white)
    box(-60,17.4,14,370,1,.5,0xe33138)
  }
  for (let i = 0; i < n; i++) {
    let a = at((length * i) / n),
      b = at((length * (i + 1)) / n)
    if((cfg.night||cityLights) && i%10===0 && !(track===27&&Math.abs(i*length/n-4580)<40) && !(track===22&&i*length/n>2745&&i*length/n<2850) && !(track===9&&Math.abs(i*length/n-2323)<35) && !(monaco && i*length/n>1540 && i*length/n<1900)){
      for(const side of cityLights?[-1,1]:[i%20?1:-1]){
        const lateral=cityLights?section(profile,i*length/n)[side===1?"right":"left"]+1:12.6
        const base=point(a,side*lateral)
        box(base.x,base.y+4.4,base.z,.21,8.8,.21,0x65768a)
        const p=point(a,side*(lateral-1.6),8.9+a.bank*side*1.6)
        fixtures.push({p,h:a.h})
      }
    }
    function strip(l, r, c, y = 0, dropL=0, dropR=0) {
      let g = new T.BufferGeometry().setFromPoints([
        point(a, l, -dropL),
        point(b, r, -dropR),
        point(b, l, -dropL),
        point(a, l, -dropL),
        point(a, r, -dropR),
        point(b, r, -dropR),
      ])
      g.computeVertexNormals()
      add(g, c, 0, y, 0)
    }
    // Adjoining bands share vertices at their edges. No grass below the tarmac.
    const variant=monza&&monzaRunoff(i*length/n)
    {
      const runoff=variant?0xc6ad81:spa && (i*length/n>850 && i*length/n<1210 || i*length/n>6450) ? 0x257561 : ground
      if(variant){
        strip(-15,-10.65,runoff)
        strip(10.65,15,runoff)
        strip(-10.65,-9.45,0x008952)
        strip(9.45,10.65,0x008952)
      }else{
        strip(-15,profile?-9.76:-9.45,runoff)
        strip(profile?9.76:9.45,15,runoff)
      }
      if(monaco){
        strip(-15,-15,0x897d72,0,58,0)
        strip(15,15,0x897d72,0,0,58)
      } else if(tracks[track]==="Suzuka" && i/n>.66 && Math.hypot(a.x-610,a.z+633)<85){
        // Keep the crossing open below the deck, including its underside.
        strip(15,-15,0x35384a,-.55)
        strip(-15,-15,0x35384a,0,.55,0)
        strip(15,15,0x35384a,0,0,.55)
      } else {
        strip(-25,-15,ground,0,12,0)
        strip(15,25,ground,0,0,12)
      }
    }
    const light=cfg.night?[0x69728d,0x646e88,0x545e78,0x47546c,0x414b64,0x3c465e][Math.min(i%10,10-i%10)]:0
    const asphalt=monaco&&i*length/n>1540&&i*length/n<1900?0x252739:
      cfg.night?(track===22?0x575875:jeddah?0x626e89:light):cfg.rain?0x333e51:0x414458, dash=!monza&&!spa&&i%3===0?0xababbb:asphalt
    if(custom){
      custom.road.segment(i,a,b,asphalt)
      continue
    }
    if(a.bank || b.bank){
      for(let j=0;j<4;j++)strip(-3.93+j*1.965,-3.93+(j+1)*1.965,asphalt)
    }else strip(-3.93,3.93,asphalt)
    for (let s of [-1, 1]) {
      function band(inner,outer,color){
        if(s<0)strip(-outer,-inner,color)
        else strip(inner,outer,color)
      }
      band(3.93,4.07,dash)
      if(variant){
        band(4.07,8.05,asphalt)
        band(8.05,8.34,0x008952)
      }else band(4.07,8.34,asphalt)
      band(8.34,8.52,white)
      band(8.52,kerbEdge,i%2?(spa?0xffcc18:white):0xf43444)
      let p = point(a, s * 13)
      if(track>=5 && path.some(q=>(q.x-p.x)**2+(q.z-p.z)**2<121 && Math.abs(q.y-p.y)<4)) continue
      const end=point(b,s*13), dx=end.x-p.x, dz=end.z-p.z, dy=end.y-p.y
      box((p.x+end.x)/2,(p.y+end.y)/2+.39,(p.z+end.z)/2,
          Math.hypot(dx,dy,dz)+.12,1.08,.45,monza?([0x008952,white,0xd7162e][Math.floor(i/4)%3]):spa?(i%10<5?0xe42d30:0xffcb16):i%6<3?white:0x263457,
          Math.atan2(dy,Math.hypot(dx,dz)),Math.atan2(-dz,dx))
      if(tracks[track]==="Suzuka" && i/n>.66 && Math.hypot(a.x-610,a.z+633)<150)continue
      const ahead = diff(at((length * i) / n + 18).h - a.h)
      if (i % 2 === 0 && ahead * s > 0.21) {
        // Black and yellow chevrons along the outside barrier.
        box(p.x, p.y+1.85, p.z, 0.18, 2, 2.7, black, 0, a.h)
        for (const half of [-1, 1]) {
          box(
            p.x + 0.14 * cos(a.h),
            p.y+1.85 + half * 0.39,
            p.z - 0.14 * sin(a.h),
            0.12,
            0.32,
            1.45,
            0xffdb14,
            0,
            a.h,
            half * s * 0.68,
          )
        }
      } else if (!monza && i % 15 === 0) {
        box(p.x, p.y+2.4, p.z, 0.14, 4.8, 0.14, black)
        box(p.x, p.y+3.8, p.z, 0.28, 2.4, 1.15, i % 2 ? 0xff2855 : 0xffdc27, 0, a.h)
        box(p.x, p.y+4, p.z, 0.31, 0.48, 1.17, white, 0, a.h)
      }
      if (!monza && !spa && i % 7 === 0 && !(track===4 && a.x<140 && a.x>-260 && Math.abs(a.z)<1)) {
        p = point(a, s * (19 + 8 * sin(i)))
        if(path.some(q=>(q.x-p.x)**2+(q.z-p.z)**2<225))continue
        let h = 5 + 3 * cos(i)
        box(p.x, p.y+h / 2, p.z, 0.52, h, 0.52, 0x754035)
        if (track === 0)
          for (let k = 0; k < 6; k++)
            add(
              new T.ConeGeometry(1, 5, 4),
              k % 2 ? 0x008361 : 0x00ac72,
              p.x + 1.9 * cos((k * PI) / 3),
              p.y+h,
              p.z - 1.9 * sin((k * PI) / 3),
              -1.75,
              (k * PI) / 3,
            )
        else
          add(
            new T.ConeGeometry(2.6, h + 3, 6),
            track === 1 ? 0xc85530 : 0x006246,
            p.x,
            p.y+h * 0.84,
            p.z,
          )
      }
    }
    if (!monza && !spa && !monaco && i % 16 === 0) {
      let p = point(a, -70),
        h = 25 + 24 * sin(i)
      if (path.some((q) => Math.hypot(q.x - p.x, q.z - p.z) < 48)) continue
      add(
        new T.ConeGeometry(31, h + 20, 7),
        [0x6463a1, 0xb74732, 0x5377a0][theme],
        p.x,
        p.y+h / 2,
        p.z,
      )
    }
  }
  for (let j = 0; j < 24; j++)
    for (let k = 0; k < 2; k++)
      box(
        k * 0.75,
        at(-k*.75).y+0.025,
        j * 0.75 - 8.625,
        0.75,
        0.02,
        0.75,
        (j + k) % 2 ? white : black, -Math.atan(gradeAt(0)),
      )
  if(!profile){
  for (let s of [-1, 1]) box(0, 4, 11 * s, 1, 8, 1, black)
  box(0, 8, 0, 1, 2.4, 23, black)
  for (let j = -9; j <= 9; j++)
    box(0, 8, j, 1.04, 1, 1, j % 2 ? white : 0xffba24)
  }
  custom?.road.finish()
  world = finish()
  custom?.attach(world)
  animateCrowd=attachMonza?.(world)
  if(spa)spaSigns(world,at)
  if(monaco)monacoSigns(world,at)
  world.add(guide)
  floodlights(world,fixtures)
  scene.add(world)
  scene.fog = track===44 ? new T.Fog(0xc0e1fc,110,610) : cityLights ? new T.Fog(0xade0f1,90,375) : monza ? new T.Fog(0xd2e6f5,90,430) : spa ? new T.Fog(0xadd4ee,105,535) : new T.Fog([0xffcec1, 0xffdb94, 0xbcecff][theme], 55, 265)
  document.body.style.background =
    "linear-gradient(" +
    [
      "#218ff5,#83e6ff 20%,#ffcec1",
      "#ff8542,#ffbe55 20%,#ffdb94",
      "#288af0,#7fceff 20%,#bcecff",
    ][theme] +
    " 36%)"
  $("#rain").hidden=!cfg.rain
  if(cfg.night || cfg.rain){
    scene.fog=new T.Fog(cfg.night?0x111931:0x93a8bc,35,cfg.rain?182:cityLights?470:290)
    document.body.style.background=cfg.night?"linear-gradient(#05071b,#18294e 33%,#111931 55%)":"linear-gradient(#40546c,#93a8bc 40%)"
    sun.intensity=cfg.night ? (cityLights?1.38:.78) : 1.15
    sun.color.set(cfg.night?0xadcaff:0xe0edff)
    ambient.intensity=cfg.night?(cityLights?1.52:1.12):1.65
    world.material.roughness=cfg.rain ? .28 : .65
  }
}
let lastReading = 0, denied=false, flat=false
function sensorStatus(){

 if(!window.isSecureContext) return ""
 if(denied) return "Sensor · Permiso denegado"
 if(!window.DeviceMotionEvent) return "Sensor no disponible"
 if(motion && racing) return "Sensor activo · "+Math.round(tilt*100)+" %"
 if(flat) return "Levanta la tablet como un volante"
 return racing?"Sin lecturas · Revisa permisos":"Conexión segura · Prueba el sensor en pista"
}
function sensor(e) {
  if (!racing || paused) return
  const reading = readWheel(
    e.accelerationIncludingGravity,
    screen.orientation?.angle ?? window.orientation ?? 0,
    neutral,
    cfg.sens,
    cfg.reverse,
  )
  flat = !reading && Number.isFinite(e.accelerationIncludingGravity?.x)
  if (!reading) return
  neutral = reading.center
  tilt = reading.value
  lastReading = performance.now()
  if (!motion) {
    motion = true
  }
}
window.addEventListener("devicemotion", sensor)
async function start() {
  if(!net)$("#start").disabled = true
  try {
    audio ??= new AudioContext()
    audio.resume()
    if(track===7 && cfg.sound)crowdAudio=tifosiSound(audio)
    if (!osc) {
      osc = audio.createOscillator()
      gain = audio.createGain()
      gain.gain.value = 0
      osc.type = "triangle"
      osc.connect(gain).connect(audio.destination)
      osc.start()
    }
  } catch {}
  try {
    if (!net && window.DeviceMotionEvent?.requestPermission)
      denied = (await DeviceMotionEvent.requestPermission()) !== "granted"
  } catch {denied=true}
  flat=false
  racing = true
  paused = false
  keys = {}
  neutral = null
  motion = false
  tilt = 0
  for (let el of [panel, sky, $("header"), $("footer")]) el.hidden = true
  play.hidden = false
  cam.clearViewOffset()
  cam.fov = 65
  cam.updateProjectionMatrix()
  circuit()
  onboardCar=car(colors[cfg.color],true,true)
  steeringWheel=makeWheel()
  onboardCar.add(steeringWheel)
  mirrors=sideMirrors(onboardCar,colors[cfg.color])
  mirrors.pair.visible=cfg.mirror
  scene.add(onboardCar)
  cameraMode()
  buildGrid()
}
function buildGrid(){
  rivals = grid.slice(1).map((driver, i) => {
    let m = car(driver.color, false)
    scene.add(m)
    return { id:i+1,m,power:gridPower(i+1,grid.length-1) }
  })
  resetGrid()
}
let towerTime
function raceOrder(){
  return [me,...rivals].filter(r=>!r.out).sort((a,b)=>(a.finish??Infinity)-(b.finish??Infinity)||b.d-a.d)
}
function updateTower(){
  if(trial||time<towerTime)return
  towerTime=time+.15
  const order=raceOrder(), rank=order.indexOf(me)
  const first=towerStart(rank,order.length)
  $("#positions").innerHTML=order.map((r,i)=>{
    if(i && (i<first||i>=first+5))return ""
    const lastLap=r.laps.at(-1)
    const delta=i ? gapLabel(interval(order[i-1],r,time)) : lastLap ? fmt(lastLap.duration) : "Líder"
    return `<div class="${r===me?"mine":""}"><b>${i+1}</b><strong style="border-color:${grid[r.id].color}">${grid[r.id].code}</strong><span>${delta}</span></div>`
  }).join("")
}
function resetGrid(){
  towerTime=0
  cancelAnimationFrame(frameId)
  keys={}
  neutral=null
  tilt=0
  paused=false
  me={d:trial?0:-6-4*rivals.length,k:100,m:model,id:0,roll:0}
  positionCar(trial?0:rivals.length%2?2.6:-2.6)
  play.classList.toggle("trial",trial)
  if(trial){
    recording=[]
    sample(recording,0,me)
    ghost=readGhost(ghostKey(track))
    $("#positions").textContent=ghost?"MEJOR  "+fmt(ghost.time):"PRIMER INTENTO"
    if(ghost&&!ghostCar){
      ghostCar=car(0x54faff,false)
      ghostCar.material.transparent=true
      ghostCar.material.depthWrite=false
      ghostCar.material.emissive.setHex(0x135c66)
      ghostCar.children[0].visible=false
      scene.add(ghostCar)
    }
  }
  rivals.forEach((r,i)=>Object.assign(r,driverStyle(),{d:-5-i*4,l:i%2?2.6:-2.6,speed:0,touching:false}))
  if(net)for(const car of [me,...rivals]){
    const slot=grid[car.id].slot
    car.d=-5-slot*5
    car.l=slot%2?2.6:-2.6
    if(car===me)positionCar(car.l)
  }
  for(const car of [me,...rivals])initTiming(car,totalLaps*length)
  $("#split").textContent=""
  time = 0
  count = net?15:3
  last = performance.now()
  frame(last)
}
const mapping = {
  KeyW: "gas",
  KeyS: "brake",
  KeyA: "left",
  KeyD: "right",
  ArrowUp: "gas",
  ArrowDown: "brake",
  ArrowLeft: "left",
  ArrowRight: "right",
  Space: "boost",
}
function keyboardInput(e) {
  if (!racing || paused) return
  if (e.code === "Escape" && e.type === "keydown") return pause()
  const action = mapping[e.code]
  if (!action) return
  e.preventDefault()
  // Keep the action active when one of two equivalent keys is released.
  keys[e.code] = e.type === "keydown"
  keys[action] = Object.keys(mapping).some(code => mapping[code] === action && keys[code])
}
window.onkeydown = window.onkeyup = keyboardInput
for (let k of ["gas","brake","boost"]) {
  let b = $("#" + k)
  b.onpointerdown = (e) => {
    b.setPointerCapture(e.pointerId)
    keys[k] = true
  }
  b.onlostpointercapture = () => (keys[k] = false)
}
function positionCar(lane) {
  const p = at(me.d)
  const pos = point(p, lane)
  Object.assign(me, {
    x: pos.x,
    z: pos.z,
    h: p.h,
    l: lane,
    wheel: 0,
    speed: 0,
    blocked: false,
  })
}
function recover() {
  if (!racing || paused) return
  positionCar(0)
}
$("#recover").onclick = recover
function playerAtWall(car,road){
  return wallMesh ? touchesWall(car,wallMesh) : Math.abs(car.l)>11.5-1.6*Math.abs(sin(car.h-road.h))
}
function update(dt) {
  time += dt
  const bank=at(me.d).bank
  const steer = keys.left ? -1 : keys.right ? 1 : tilt
  const boosting = keys.boost && me.k > 0 && !keys.brake && me.speed>=0
  me.k = clamp(me.k + dt * (boosting ? -27 : keys.brake && me.speed>0 ? 13 : 1.6), 0, 100)
  const gravity=9.81*gradeAt(me.d)*cos(me.h-at(me.d).h)
  me.speed=(streetPlan?monacoSpeed:playerSpeed)(me.speed,{gas:keys.gas,brake:keys.brake,boost:boosting},
    frontOff(me,roadMesh),cfg.setup,cfg.level,dt,traction,gravity)
  me.profile=cfg.sens
  const {x,z,h,l,d}=me
  drive(me,steer,cfg.setup,dt,traction,bank,track===6)
  const road=locate(me,at)
  if(playerAtWall(me,road)){
    wallImpact(me,{x,z,h,l,d},cfg.level,at(d),playerAtWall)
  } else if(me.speed!==0) me.blocked=false
  me.roll=(me.roll+me.speed*dt/.39)%(2*PI)
  recordPassage(me,d,time,dt)
  crossLine(me.laps,d,me.d,length,time,dt,totalLaps)
  if(trial&&!me.laps.length)sample(recording,time,me)
  if(net)return
  // Use current race order on the narrow approach, even after an overtake.
  const traffic=track===21?rivals.slice().sort((a,b)=>b.d-a.d):rivals
  let previousRival
  for (let r of traffic) {
    let curve = 0,bend=0
    for (let dist = 0; dist < 95; dist += 18) {
      const turn=diff(at(r.d + dist + 21).h - at(r.d + dist).h)
      if(dist===0)bend=turn
      curve=Math.max(curve,Math.abs(turn)*(1-dist/150))
    }
    r.speed=streetPlan?streetPlan.rival(r,gradeAt(r.d),dt):rivalSpeed(r.speed,cfg.setup,cfg.level,cornerDemand(r,curve),gradeAt(r.d),dt,r.power,traction,(track===20||track===15||track===5)?at(r.d).bank:0)
    const before=r.d
    const lapD=activeProfile ? (r.d+length)%length : 0
    const castle=track===21 && lapD>2490 && lapD<2820
    if(track===21 && lapD>2150 && lapD<2820 && previousRival){
      const space=previousRival.d-r.d-6
      r.speed=Math.min(r.speed,Math.max(0,space/dt))
    }
    r.d+=dt*r.speed
    recordPassage(r,before,time,dt)
    const width=activeProfile ? section(activeProfile,lapD).edge : 7.6
    const maxLane=Math.min(5.4,width-1.6)
    changeLane(r,rivals,me,bend,maxLane,dt)
    contact(me,r,time)
    if(castle){
      const spread=3.6*Math.max(0,1-Math.min(lapD-2490,2820-lapD)/85)
      const limit=Math.min(maxLane,spread+.45)
      r.l=clamp(r.l,-limit,limit)
      if(Math.abs(r.d-me.d)<4.85 && Math.abs(r.l-me.l)<2.13){
        r.l=clamp(me.l+(me.l>0?-2.17:2.17),-2.2,2.2)
      }
    }
    if(wallMesh && Math.abs(r.l)>2.1){
      const p=at(r.d)
      const probe=point(p,r.l)
      probe.h=p.h
      probe.d=r.d
      if(touchesWall(probe,wallMesh))r.l=Math.sign(r.l)*2
    }
    previousRival=r
    if(!r.finish){
      crossLine(r.laps,before,r.d,length,time,dt,totalLaps)
      if(r.laps.length===totalLaps)r.finish=r.laps.at(-1).end
    }
  }
}
function frame(now) {
  if (paused || !racing) return
  if (motion && now - lastReading > 650) {
    motion = false
    tilt = 0
  }
  let dt = Math.min(0.15, (now - last) / 1000)
  last = now
  if(net){
    const elapsed=net.go?(Date.now()+net.offset-net.go)/1000:-15
    count=Math.max(0,-elapsed)
    dt=Math.max(0,Math.min(dt,elapsed))
    time=Math.max(0,elapsed-dt)
    if(!count)networkFrame(now,dt)
  }
  if (!net && count > 0) count -= dt
  else
    while (dt > 0) {
      update(Math.min(dt, 0.016))
      if(me.laps.length===totalLaps)break
      dt -= 0.016
    }
  for (let r of [me, ...rivals]) {
    let p = at(r.d)
    const heading=r===me?me.h-p.h:0
    const grade=gradeAt(r.d)+(p.bank?r.l*(at(r.d+4).bank-at(r.d-4).bank)/8:0)
    r.m.rotation.order="YXZ"
    r.m.rotation.x=Math.atan(p.bank*cos(heading)+grade*sin(heading)*(p.bank?1:0))
    r.m.rotation.z=-Math.atan(grade*cos(heading)-p.bank*sin(heading))
    mapDots[r.id].setAttribute("cx",p.x)
    mapDots[r.id].setAttribute("cy",p.z)
    if (r === me) {
      model.position.set(me.x, p.y+p.bank*me.l, me.z)
      model.rotation.y = me.h
    } else {
      r.m.position.copy(point(p, r.l))
      r.m.rotation.y = net?p.h+(r.heading||0):p.h-Math.atan2(r.lateral,Math.max(14,r.speed))
    }
  }
  if(trial&&ghost){
    const g=pose(ghost.frames,time),p=at(g.d)
    ghostCar.position.set(g.x,p.y+p.bank*g.l,g.z)
    ghostCar.rotation.set(Math.atan(p.bank),g.h,-Math.atan(gradeAt(g.d)),"YXZ")
    ghostCar.material.opacity=.46*clamp((Math.hypot(me.x-g.x,me.z-g.z)-1)/4,0,1)
    ghostCar.visible=time<ghost.time && ghostCar.material.opacity>0
  }
  if(cfg.cockpit){
    onboardCar.position.copy(model.position)
    onboardCar.rotation.copy(model.rotation)
    for(const tyre of onboardCar.userData.frontTyres){
      tyre.rotation.y=wheelAngle(me.wheel,me.speed,Math.sign(tyre.position.z))
      tyre.rotation.z=me.roll
    }
    steeringWheel.rotation.x=-me.wheel*1.05
    const grade=gradeAt(me.d,8)*cos(me.h-at(me.d).h)
    // Mount the camera rigidly to the halo through compression and crests.
    if(!at(me.d).bank)onboardCar.rotation.z=-Math.atan(grade)
    cam.position.set(.74,1.47,0).applyQuaternion(onboardCar.quaternion).add(onboardCar.position)
    const target=haloTarget.set(-9.26,-.55,0).applyQuaternion(onboardCar.quaternion).add(onboardCar.position)
    cam.up.set(0,1,0).applyQuaternion(onboardCar.quaternion)
    cam.lookAt(target)
  }else{
  cam.up.set(0,1,0)
  cam.position.set(me.x + 9 * cos(me.h), 4.2+at(me.d-9).y+at(me.d-9).bank*me.l, me.z - 9 * sin(me.h))
  cam.lookAt(me.x - 10 * cos(me.h), 0.53+at(me.d+10).y+at(me.d+10).bank*me.l, me.z + 10 * sin(me.h))
  }
  animateCrowd?.(time-count)
  crowdAudio?.update(me.d%length,time)
  $("#lap").textContent=Math.min(totalLaps,me.laps.length+1)+"/"+totalLaps
  const previous=me.laps.at(-1)
  $("#timer").textContent=fmt(time-(previous?.end??0))
  $("#split").hidden=!previous
  if(previous) $("#split").textContent="V"+me.laps.length+" · "+fmt(previous.duration)
  updateTower()
  const display=steeringWheel.userData
  const data=instruments(me.speed,topSpeed(cfg.setup)*pace(cfg.level))
  if(data.kmh!==display.last?.kmh||data.gear!==display.last?.gear||data.lights!==display.last?.lights){
    paintDashboard($("#dash"),data)
    display.texture.needsUpdate=true
    display.last=data
  }
  if(net&&count>0){
    if(count>5)msg.textContent=net.go?Math.ceil(count-5):""
    else{
      const lit=6-Math.ceil(count)
      if(msg.childElementCount!==5)msg.innerHTML="<i></i>".repeat(5)
      Array.from(msg.children).forEach((el,i)=>el.classList.toggle("lit",i<lit))
    }
  }else msg.textContent=count>0?Math.ceil(count):time<.8?"¡YA!":""
  $("#boost").style.setProperty("--k", me.k + "%")
  if (osc) {
    osc.frequency.value = 64 + (Math.abs(me.speed) % 23) * 5 + Math.abs(me.speed) * 1.7
    gain.gain.value = cfg.sound ? 0.055 : 0
  }
  if(cfg.mirror && cfg.cockpit)mirrors.update(renderer,scene,model,guide)
  if(cfg.rain && now-lastRain>33){
    rainfall($("#rain"),now/1000,Math.abs(me.speed))
    lastRain=now
  }
  render()
  if (me.d >= length * totalLaps) finishRace()
  else frameId=requestAnimationFrame(frame)
}
function stop() {
  paused = true
  keys = {}
  if (gain) gain.gain.value = 0
  crowdAudio?.mute()
}
function pause() {
  if(net&&(!net.go||net.finished||paused))return
  stop()
  dlg.innerHTML =
    "<h2>Pausa</h2><p class=calibration>Mantén centrada la tablet para recalibrar</p>" +
    btn("resume", "Reanudar") +
    btn("restart", "Reiniciar carrera","wide") +
    btn("pauseFull","Pantalla completa","wide") +
    btn("camera",cfg.cockpit?"Ver desde atrás":"Ver desde el cockpit","wide")+
    btn("reverse", cfg.reverse ? "Giro invertido" : "Giro normal", "wide") +

    btn("exit", "Salir al garaje", "wide")
  $("#pauseFull").onclick=()=>enterFullscreen(true)
  updateFullscreen()
  $("#restart").onclick=()=>{dlg.close();enterFullscreen();resetGrid()}
  $("#resume").onclick = () => {
    dlg.close()
    enterFullscreen()
    neutral = null
    tilt = 0
    paused = false
    last = performance.now()
    frameId=requestAnimationFrame(frame)
  }
  $("#camera").onclick=()=>{
    cfg.cockpit=!cfg.cockpit
    save()
    cameraMode()
    $("#resume").click()
  }
  $("#reverse").onclick = () => {
    cfg.reverse = !cfg.reverse
    save()
    $("#reverse").textContent = cfg.reverse ? "Giro invertido" : "Giro normal"
  }
  if(net){
    $("#restart").remove()
    $("#exit").textContent="Abandonar carrera"
    $(".calibration").textContent="La carrera continúa. Mantén centrada la tablet para recalibrar"
  }
  $("#exit").onclick = net?leaveNetwork:home
  dlg.showModal()
}
$("#pause").onclick = pause
dlg.oncancel = (e) => {
  if (racing) e.preventDefault()
}
document.onvisibilitychange = () => {
  if (document.hidden && racing && !paused) pause()
  if(!document.hidden) updateFullscreen()
}
function finishRace() {
  stop()
  if(net){
    net.finished=true
    sendPosition()
    sendNet("finish")
    showRoom()
    return
  }
  time=me.laps.at(-1).end
  me.finish=time
  if(trial){
    const best=readGhost(ghostKey(track))
    const improved=!best||time<best.time
    let note="Récord · "+fmt(best?.time)
    if(improved){
      sample(recording,time,me,true)
      try{
        localStorage.setItem(ghostKey(track),JSON.stringify({time,frames:recording}))
        note="Fantasma guardado en este dispositivo"
      }catch{note="No se pudo guardar el fantasma. Comprueba el espacio disponible."}
    }
    dlg.innerHTML="<h2>"+(improved?"Nuevo récord":"Contrarreloj")+"</h2>"+tracks[track]+" · "+fmt(time)+
      "<p>"+note+"</p>"+btn("retry","Otra vuelta")+btn("exit","Circuitos","wide")
    $("#retry").onclick=()=>{dlg.close();enterFullscreen();resetGrid()}
    $("#exit").onclick=()=>{home();chooseTrack()}
    dlg.showModal()
    return
  }
  let order = raceOrder(),
    rank = order.indexOf(me) + 1,
    key = recordKey(track)
  cfg.best[key] = Math.min(cfg.best[key] || Infinity, time)
  let title = rank + "º puesto",
    body = tracks[track] + " · " + fmt(time)+'<div class="splits">'+me.laps.map((l,i)=>'<span>V'+(i+1)+' <em>'+fmt(l.duration)+'</em></span>').join("")+"</div>"
  if (season) {
    let s = (cfg.seasons[cfg.level] ??= {
      round: 0, calendar,
      points: grid.map(() => 0),
    })
    s.calendar=calendar
    order.forEach((r, i) => (s.points[r.id] += [25, 18, 15, 12, 10, 8][i]))
    s.round++
    let table = grid
      .map(({name}, i) => ({ name, p: s.points[i] }))
      .sort((a, b) => b.p - a.p)
    body +=
      "<label>Temporada · " +
      s.round +
      "/5</label>" +
      table
        .map(
          (x) =>
            "<div class=row><span>" +
            x.name +
            "</span><em>" +
            x.p +
            " pts</em></div>",
        )
        .join("")
    if (s.round === 5) {
      cfg.series[cfg.level]=((cfg.series[cfg.level]||0)+1)%seriesCount
      title = table.findIndex((x) => x.name === "Tú") + 1 + "º en temporada"
      body = rank + "º · " + body
      delete cfg.seasons[cfg.level]
    }
  }
  save()
  dlg.innerHTML = "<h2>" + title + "</h2>" + body + btn("exit", "Continuar")
  $("#exit").onclick = () => {
    home()
    modes()
  }
  dlg.showModal()
}
function home() {
  dlg.close()
  racing = false
  window.addEventListener("devicemotion", sensor)
  mirrors.dispose()
  mirrors=null
  dispose(onboardCar)
  model.visible=true
  model.rotation.set(0,0,0,"XYZ")
  cam.up.set(0,1,0)
  sun.intensity=2.25
  sun.color.set(0xffedd6)
  ambient.intensity=1.7
  crowdAudio?.dispose()
  crowdAudio=null
  animateCrowd=null
  if(ghostCar)dispose(ghostCar)
  ghostCar=ghost=recording=null
  dispose(world)
  rivals.forEach((r) => dispose(r.m))
  model.position.set(0, 0, 0)
  model.rotation.y = 0
  scene.fog = scene.background = null
  play.hidden = true
  for (let el of [panel, sky, $("header"), $("footer")]) el.hidden = false
  garage()
  render()
}

const root = document.documentElement
const fullButton = $("#fullscreen")

const restoreFull=$("#restoreFull")
restoreFull.innerHTML=fullButton.innerHTML
restoreFull.onclick=()=>enterFullscreen(true)
window.addEventListener("pageshow",updateFullscreen)
window.addEventListener("focus",updateFullscreen)
const isFull = () =>
  document.fullscreenElement || document.webkitFullscreenElement
const standalone =
  navigator.standalone || matchMedia("(display-mode: standalone)").matches
async function lockLandscape(){
  try { await screen.orientation?.lock?.("landscape") } catch {
    // The portrait overlay remains available when locking is unsupported.
  }
}
$("#rotate").onclick=()=>isFull()||standalone?lockLandscape():enterFullscreen()
matchMedia("(orientation: portrait)").addEventListener("change",event=>{
  if(event.matches && racing && !paused) pause()
})
function updateFullscreen() {
  if(isFull() || standalone) lockLandscape()

  const hideRestore=!!isFull() || matchMedia("(display-mode: fullscreen)").matches
  restoreFull.hidden=hideRestore
  if($("#pauseFull"))$("#pauseFull").hidden=hideRestore
  fullButton.hidden = !!standalone
  fullButton.title = isFull()
    ? "Salir de pantalla completa"
    : "Pantalla completa"
  fullButton.setAttribute("aria-label", fullButton.title)
  fullButton.setAttribute("aria-pressed", String(!!isFull()))
  requestAnimationFrame(resize)
}
async function enterFullscreen(explicit = false) {
  if (isFull() || matchMedia("(display-mode: fullscreen)").matches) return
  try {
    const request = root.requestFullscreen || root.webkitRequestFullscreen
    await request.call(root, { navigationUI: "hide" })
  } catch {
    if (explicit) {
      if(dlg.open && $("#pauseFull")){
        $("#pauseFull").textContent="El navegador no lo permite"
        return
      }
      if(racing && !paused){
        pause()
        $("#pauseFull").textContent="El navegador no lo permite"
        return
      }
      dlg.innerHTML =
        "<h2>Pantalla completa</h2><p>El navegador no ha permitido la pantalla completa. Prueba a añadir el juego a la pantalla de inicio y abrirlo desde su icono.</p>" +
        btn("closeFull", "Volver")
      $("#closeFull").onclick = () => dlg.close()
      dlg.showModal()
    }
  }
}
document.addEventListener(
  "click",
  (e) => {
    if (!fullButton.contains(e.target)) enterFullscreen()
  },
  { capture: true, once: true },
)
fullButton.onclick = () => {
  if (isFull())
    (document.exitFullscreen || document.webkitExitFullscreen).call(document)
  else enterFullscreen(true)
}
for (const event of ["fullscreenchange", "webkitfullscreenchange"])
  document.addEventListener(event, updateFullscreen)
updateFullscreen()

// Private room. Local modes never open a socket.
function login(error=""){
  let stored="",savedName=""
  try{stored=localStorage.apexInvite||"";savedName=localStorage.apexName||""}catch{}
  panel.innerHTML='<h1>Red</h1><form id="access"><label>Nombre de piloto<input id="nickname" maxlength="15" required autocomplete="nickname"></label>'+
    '<label>Invitación<input type="password" id="invite" required autocomplete="off"></label>'+
    '<p role="status"></p>'+btn("connect","Entrar")+'</form>'+btn("back","Volver","wide")
  $("#nickname").value=savedName
  $("#invite").value=stored
  $("#access p").textContent=error||"La invitación se recuerda en este dispositivo."
  $("#back").onclick=leaveNetwork
  $("#access").onsubmit=e=>{
    e.preventDefault()
    const name=$("#nickname").value.trim(),code=$("#invite").value.trim().toUpperCase()
    if(!/^[\p{L}\p{N} _.-]{1,15}$/u.test(name)){
      $("#access p").textContent="Usa letras, números, espacios, guiones o puntos."
      return
    }
    $("#connect").disabled=true
    $("#access p").textContent="Conectando…"
    if(window.DeviceMotionEvent?.requestPermission)
      DeviceMotionEvent.requestPermission().then(x=>denied=x!=="granted").catch(()=>denied=true)
    try{audio??=new AudioContext();audio.resume()}catch{}
    season=false
    trial=false
    net={name,code,offset:0,rtt:Infinity,poses:new Map(),lastSend:0}
    connectRoom(net)
  }
}
function sendNet(type,data={}){
  if(net?.ws.readyState===1)net.ws.send(JSON.stringify({type,...data}))
}
function leaveNetwork(error){
  if(net){
    sendNet("quit")
    net.ws.close()
    if(net.original)Object.assign(cfg,net.original)
    net=null
  }
  if(racing)home()
  msg.textContent=""
  if(typeof error==="string")login(error)
  else modes()
}
function connectRoom(session){
  const ws=session.ws=new WebSocket((location.protocol==="https:"?"wss://":"ws://")+location.host+"/red")
  const sync=()=>sendNet("sync",{stamp:Date.now()})
  let ping
  ws.onopen=()=>{
    if(net!==session)return ws.close()
    sendNet("login",{name:net.name,code:net.code,color:colors[cfg.color],token:net.token})
    sync()
    ping=setInterval(sync,4000)
  }
  ws.onclose=e=>{
    clearInterval(ping)
    if(net!==session||net.finished)return
    if(net.go&&e.code===1006&&(net.retry||0)<5){
      net.retry=(net.retry||0)+1
      setTimeout(()=>{if(net===session)connectRoom(session)},1200)
      return
    }
    leaveNetwork(({4001:"Invitación incorrecta.",4003:"Ya hay un piloto con ese nombre.",4004:"Espera un minuto antes de intentarlo otra vez."})[e.code]||"Conexión perdida. Vuelve a entrar.")
  }
  ws.onmessage=({data})=>{
    if(net!==session)return
    const m=JSON.parse(data)
    if(m.type==="accepted"){
      net.token=m.token
      net.offset=m.now-Date.now()
      net.rtt=Infinity
      try{localStorage.apexName=net.name;localStorage.apexInvite=net.code}catch{}
    }else if(m.type==="sync"){
      const rtt=Date.now()-m.stamp
      if(rtt<net.rtt){net.rtt=rtt;net.offset=m.now+rtt/2-Date.now()}
    }else if(m.type==="choose"||m.type==="busy"){
      if(net.go)return leaveNetwork("La carrera ha terminado.")
      if(m.type==="choose")chooseTrack()
      else{
        panel.innerHTML="<h1>Red</h1><p>Sala completa o carrera en curso. Esperando la próxima salida…</p>"+btn("back","Salir","wide")
        $("#back").onclick=leaveNetwork
      }
    }else if(m.type==="joined")net.id=m.id
    else if(m.type==="room")roomUpdate(m)
    else if(m.type==="poses"){
      const received=performance.now()
      for(const pose of m.poses)if(pose.id!==net.id)net.poses.set(pose.id,{...pose,received})
    }
  }
}
function drivers(players){
  const list=players.map((p,slot)=>({...p,slot,code:p.name.toUpperCase().slice(0,3)}))
  return [list.find(p=>p.id===net.id),...list.filter(p=>p.id!==net.id)]
}
async function roomUpdate(m){
  const session=net
  net.players=m.players
  if(!net.original){
    const {level,night,rain}=cfg
    net.original={level,night,rain}
    const c=m.config
    Object.assign(cfg,{level:c.level,night:c.night,rain:c.rain})
    track=c.track
    totalLaps=c.rounds
    grid=drivers(m.players).slice(0,1)
    net.loading=true
    await start()
    if(net!==session)return
    stop()
    cancelAnimationFrame(frameId)
    net.loading=false
    sendNet("ready")
  }
  if(!m.go){
    if(!net.loading)showRoom()
    return
  }
  if(!net.go){
    net.go=m.go
    dlg.close()
    grid=drivers(m.players)
    createMap()
    buildGrid()
  }
  for(const r of rivals){
    const player=m.players.find(p=>p.id===grid[r.id].id)
    r.out=player.out
    r.finish=player.finish
    r.m.visible=!r.out
    mapDots[r.id].style.display=r.out?"none":""
  }
  if(net.finished)showRoom()
}
function showRoom(){
  const list=net.players.slice()
  if(net.finished)list.sort((a,b)=>(a.finish||Infinity)-(b.finish||Infinity))
  const ready=list.filter(p=>p.ready).length
  dlg.innerHTML='<div id="room"><h2>'+(net.finished?"Resultados":"Sala de red")+'</h2><strong>'+tracks[track]+'</strong><p>'+
    levels[cfg.level]+" · "+totalLaps+(totalLaps===1?" vuelta":" vueltas")+(cfg.night?" · Noche":" · Día")+(cfg.rain?" · Lluvia":" · Seco")+
    '</p><div class="gridList">'+list.map((p,i)=>{
      const state=p.finish?fmt(p.finish):p.out?"Retirado":!p.online?"Sin conexión":net.finished?"En pista":p.ready?"Listo":"Cargando…"
      return '<div style="border-color:'+p.color+'"><b>'+(i+1)+'</b>'+p.name+(p.id===net.id?" (tú)":"")+'<small>'+state+'</small></div>'
    }).join("")+'</div>'+(net.finished?"":'<p>'+ready+' de '+list.length+' listos · Máximo 22</p>'+btn("launch","Empezar"))+
    btn("leave","Salir de red","wide")+'</div>'
  if(!net.finished){
    if(ready<2)$("#launch").textContent="Esperando a otro piloto"
    $("#launch").disabled=ready<2||!list.find(p=>p.id===net.id)?.ready
    $("#launch").onclick=()=>sendNet("start")
  }
  $("#leave").onclick=leaveNetwork
  if(!dlg.open)dlg.showModal()
}
function sendPosition(){
  sendNet("drive",{d:me.d,l:me.l,h:diff(me.h-at(me.d).h),v:me.speed})
}
function networkFrame(now,dt){
  if(now-net.lastSend>=50){sendPosition();net.lastSend=now}
  for(const r of rivals){
    const pose=net.poses.get(grid[r.id].id)
    if(!pose||r.out)continue
    const before=r.d,age=clamp((now-pose.received)/1000,0,.15)
    const blend=1-Math.exp(-dt*18)
    r.speed=pose.v
    r.d+=(pose.d+pose.v*cos(pose.h)*age-r.d)*blend
    r.l+=(pose.l-r.l)*blend
    r.heading=(r.heading||0)+diff(pose.h-(r.heading||0))*blend
    recordPassage(r,before,time,dt)
    crossLine(r.laps,before,r.d,length,time,dt,totalLaps)
    if(!r.finish&&age<.15){
      // Apply the local penalty without moving the remote player's car.
      const probe={d:r.d,l:r.l,speed:r.speed,touching:r.touching}
      contact(me,probe,time)
      r.touching=probe.touching
    }
  }
}
