import WebSocket from 'ws'
import assert from 'node:assert/strict'
import {once} from 'node:events'
import {setTimeout as wait} from 'node:timers/promises'
const origin=process.env.ORIGIN||'http://localhost:8080'
const clients=[]
async function until(fn){
  for(let i=0;i<200;i++){if(fn())return;await wait(50)}
  throw Error('Timeout: '+fn)
}
async function connect(i,code=process.env.INVITE||'LOCALTEST123'){
  const ws=new WebSocket(origin.replace('http','ws')+'/red',{origin})
  clients.push(ws)
  ws.post=(type,data={})=>ws.send(JSON.stringify({type,...data}))
  ws.on('message',raw=>{
    const m=JSON.parse(raw)
    ws[m.type]=m
    if(m.type==='poses')ws.moves=(ws.moves||0)+m.poses.length
  })
  await once(ws,'open')
  ws.post('login',{name:'Test'+i,color:'#ff2244',code})
  return ws
}
try{
 const bad=await connect(0,'wrong')
 assert.equal((await once(bad,'close'))[0],4001)
 const a=await connect(1)
 await until(()=>a.choose)
 a.post('create',{track:6,level:3,rounds:1})
 await until(()=>a.room)
 const pack=[a,...await Promise.all(Array.from({length:21},(_,i)=>connect(i+2)))]
 await until(()=>pack.every(w=>w.room?.players.length===22))
 const extra=await connect(23)
 await until(()=>extra.busy)
 a.post('start')
 await wait(200)
 assert.equal(a.room.go,0)
 for(const w of pack)w.post('ready')
 await until(()=>a.room.players.every(p=>p.ready))
 assert.equal(a.room.go,0)
 pack[10].post('start')
 await until(()=>pack.every(w=>w.room.go))
 const go=a.room.go
 assert.ok(go-a.room.now===15000)
 a.post('start')
 await wait(300)
 assert.ok(pack.every(w=>w.room.go===go))
 console.log('22 ready, 23 waiting, shared manual start')
 await wait(15000)
 for(let tick=0;tick<30;tick++){
   for(const w of pack)w.post('drive',{d:tick,l:0,v:20,h:0})
   await wait(50)
 }
 await until(()=>pack.every(w=>w.moves>400))
 console.log('Minimum poses per client:',Math.min(...pack.map(w=>w.moves)))
 for(const w of pack)w.post('finish')
 await until(()=>extra.choose)
 assert.ok(a.room.players.every(p=>p.finish))
 console.log('Results and room release OK')
}finally{
 for(const ws of clients)if(ws.readyState===1){ws.post('quit');ws.close()}
}
