export const lightSeconds=5

// The race clock drives both the lamps and the release of the cars.
export function startLights(node,remaining,elapsed){
  if(remaining>lightSeconds){
    const text=String(Math.ceil(remaining-lightSeconds))
    if(node.textContent!==text)node.textContent=text
    return
  }
  if(remaining<=0&&elapsed>=.55){
    if(node.firstChild)node.replaceChildren()
    return
  }
  const lit=remaining>0?lightSeconds+1-Math.ceil(remaining):0
  if(!node.firstElementChild){
    node.innerHTML='<span class="startLights" role="img">'+'<span></span>'.repeat(lightSeconds)+'</span>'
  }
  const bar=node.firstElementChild
  if(bar.dataset.lit===String(lit))return
  bar.dataset.lit=String(lit)
  bar.setAttribute('aria-label',lit?lit+' de 5 luces rojas':'Salida')
  for(let i=0;i<lightSeconds;i++)bar.children[i].classList.toggle('lit',i<lit)
}
