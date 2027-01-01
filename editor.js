// Local preview. Uses the same track builder and cockpit camera as a race.
function editTrack(){
  const profile=environments[EDIT_TRACK][0]
  const labels={
    widths:["Metro","Semiancho","Muro izq.","Muro der."],
    kerbs:["Inicio","Fin","Lado"],
    bridges:["Metro","Rótulo","Color"],
    braking:["Curva (m)","Lado"]
  }
  const ui=document.createElement("div")
  ui.id="studio"
  ui.innerHTML=`<style>
    #studio{position:fixed;inset:auto 0 0;background:#10172aef;padding:12px;color:white;font:14px sans-serif}
    #studio div{display:flex;align-items:end;gap:8px;flex-wrap:wrap}
    #studio button,#studio select,#studio input{min-height:32px;border-radius:6px;padding:4px;font:inherit}
    #studio label{margin:0;font:inherit;letter-spacing:0}
    #studio input{display:block;width:94px;box-sizing:border-box}
    #studio #metres{flex:1;min-width:120px}
    #studio #fields{display:flex;gap:6px}
    #studio #apply{background:#ffdf32;color:#142040}
    #studio #status{color:#ffdf32}
    #studio button:hover{background:#354359}
  </style>
  <div><b>${tracks[EDIT_TRACK]}</b><output id="meter"></output><input id="metres" type="range" min="0" value="4142">
  <button id="aerial">Vista aérea</button><button id="export">Exportar JSON</button></div>
  <div><select id="group"><option value="widths">Pista y muros</option><option value="kerbs">Pianos</option><option value="bridges">Puentes</option><option value="braking">Frenadas</option></select>
  <select id="rowIndex"></select><span id="fields"></span><button id="apply">Aplicar</button><button id="insert">Añadir</button><button id="remove">Quitar</button><output id="status"></output></div>`
  document.body.append(ui)
  const group=$("#group"),row=$("#rowIndex"),slider=$("#metres"),fields=$("#fields")
  let aerial=false
  track=EDIT_TRACK
  cfg.cockpit=true
  cfg.line=cfg.mirror=cfg.rain=cfg.night=cfg.sound=false
  cfg.night=track===27||track===25||track===22||track===14
  racing=true
  paused=true
  for(const el of [panel,sky,$("header"),$("footer")])el.hidden=true
  grid=startingGrid(2,colors[cfg.color],false)
  cam.clearViewOffset()
  onboardCar=car(colors[cfg.color],true,true)
  onboardCar.add(makeWheel())
  scene.add(onboardCar)
  cameraMode()
  circuit()
  slider.max=Math.floor(length)
  function view(){
    const d=+slider.value,p=at(d)
    $("#meter").value=d+" m"
    onboardCar.visible=!aerial
    onboardCar.position.set(p.x,p.y,p.z)
    onboardCar.rotation.set(Math.atan(p.bank),p.h,-Math.atan(gradeAt(d,8)),"YXZ")
    if(aerial){
      cam.up.set(-cos(p.h),0,sin(p.h))
      cam.position.set(p.x,p.y+100,p.z)
      cam.lookAt(p.x,p.y,p.z)
    }else{
      cam.up.set(0,1,0).applyQuaternion(onboardCar.quaternion)
      cam.position.set(.74,1.47,0).applyQuaternion(onboardCar.quaternion).add(onboardCar.position)
      cam.lookAt(haloTarget.set(-9.26,-.55,0).applyQuaternion(onboardCar.quaternion).add(onboardCar.position))
    }
    render()
  }
  function select(){
    const key=group.value,data=profile[key][+row.value]
    fields.replaceChildren()
    if(!data)return
    slider.value=data[0]
    data.forEach((v,i)=>{
      const label=document.createElement("label")
      label.textContent=labels[key][i]
      const input=document.createElement(label.textContent==="Lado"?"select":"input")
      if(input.tagName==="SELECT")input.innerHTML='<option value="-1">Izquierda</option><option value="1">Derecha</option>'
      else input.type=typeof v==="number"?"number":i===2?"color":"text"
      input.value=v
      label.append(input)
      fields.append(label)
    })
    view()
  }
  function rows(index=0){
    row.replaceChildren(...profile[group.value].map(([d],i)=>new Option(d+" m",i)))
    row.value=index
    select()
  }
  function change(action){
    const key=group.value,list=profile[key],i=+row.value
    const values=Array.from(fields.children,el=>el.lastChild.value)
    const data=values.map((v,k)=>key==="bridges"&&k>0?v:Number(v))
    const [d,b,c,e]=data
    const invalid=values.some(v=>!v.trim())||d<0||d>=length||
      (key==="widths"&&(b<(track===21?3.5:6)||b>8.5||Math.min(c,e)<b+(track===21 ? .3 : 1.4)||Math.max(c,e)>14||i===0&&d!==0&&action==="apply"))||
      (key==="kerbs"&&(b<=d||b>length))||
      (action==="remove"&&(list.length===1||key==="widths"&&i===0))
    if(invalid){$("#status").value="Revisa el tramo";return}
    if(action==="remove")list.splice(i,1)
    else if(action==="insert")list.push(data)
    else list[i]=data
    list.sort((a,b)=>a[0]-b[0])
    dispose(world)
    circuit()
    rows(action==="remove"?Math.min(i,list.length-1):list.indexOf(data))
    $("#status").value="Actualizado"
  }
  for(const action of ["apply","insert","remove"])$("#"+action).onclick=()=>change(action)
  slider.oninput=view
  group.onchange=()=>rows()
  row.onchange=select
  $("#aerial").onclick=()=>{
    aerial=!aerial
    $("#aerial").textContent=aerial?"Cockpit":"Vista aérea"
    view()
  }
  $("#export").onclick=()=>{
    const a=document.createElement("a")
    a.href=URL.createObjectURL(new Blob([JSON.stringify(profile,null,2)],{type:"application/json"}))
    a.download=({44:"vall",20:"zandvoort",19:"hungaroring",27:"yas",25:"vegas",5:"madrid",23:"austin",12:"melbourne",13:"shanghai",14:"bahrain",11:"interlagos",18:"spielberg",24:"mexico",22:"singapore",9:"suzuka",10:"silverstone",15:"jeddah",17:"montreal",21:"baku"})[track]+".json"
    a.click()
    setTimeout(()=>URL.revokeObjectURL(a.href),1000)
  }
  rows(profile.widths.findIndex(r=>r[0]===({44:1470,20:920,19:2100,27:4580,25:1690,5:2260,23:4210,12:3180,13:150,14:400,11:320,18:1260,24:3770,22:2750,9:2300,10:3540,15:2400,17:4143,21:2575})[track]))
}
editTrack()
