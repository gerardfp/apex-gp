import assert from 'node:assert/strict'
import {startLights} from './start-lights.mjs'

const node={
  set innerHTML(html){
    this.textContent=''
    this.firstChild=this.firstElementChild={
      dataset:{},setAttribute(){},
      children:html.match(/<span>/g).map(()=>({classList:{toggle(_,on){this.on=on}}}))
    }
  },
  replaceChildren(){this.firstElementChild=this.firstChild=null}
}
startLights(node,15,0)
assert.equal(node.textContent,'10')
for(const [remaining,n] of [[5,1],[4.01,1],[4,2],[3,3],[2,4],[1,5],[.01,5],[0,0],[-.01,0]]){
  startLights(node,remaining,0)
  assert.deepEqual(node.firstChild.children.map(c=>c.classList.on),Array.from({length:5},(_,i)=>i<n))
}
startLights(node,0,.56)
assert.equal(node.firstChild,null)
startLights(node,5,0)
assert.equal(node.firstChild.dataset.lit,'1')
