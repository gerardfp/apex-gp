import http from 'node:http'
import {readFileSync} from 'node:fs'
import {randomUUID,timingSafeEqual} from 'node:crypto'
import {WebSocketServer} from 'ws'
import {activeTracks} from '../calendar.mjs'

const origin=process.env.ORIGIN||'https://apex.benigaslo.dev'
const invite=Buffer.from(process.env.INVITE||'')
if(invite.length<10)throw Error('Missing private invitation')
const page=readFileSync(new URL('../ApexGP.html',import.meta.url))
const server=http.createServer((req,res)=>{
  if(req.url.split('?')[0]!=='/')return res.writeHead(404).end()
  res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'})
  res.end(page)
})
const sockets=new WebSocketServer({noServer:true,maxPayload:2048,perMessageDeflate:false})
server.on('upgrade',(req,socket,head)=>{
  if(req.url!='/red'||req.headers.origin!==origin||sockets.clients.size>=40)return socket.destroy()
  sockets.handleUpgrade(req,socket,head,ws=>sockets.emit('connection',ws,req))
})
const send=(ws,data)=>{if(ws?.readyState===1)ws.send(JSON.stringify(data))}
const failures=new Map()
let room
const members=()=>room.players.filter(p=>!p.out)
const broadcast=data=>members().forEach(p=>send(p.ws,data))
function status(){
  if(!room)return
  const players=room.players.map(({id,name,color,ready,out,finish,ws})=>({id,name,color,ready,out,finish,online:!!ws}))
  broadcast({type:'room',config:room.config,players,go:room.go,now:Date.now()})
}
function check(){
  if(!room)return
  if(!room.go){
    room.players=members()
    if(room.players.length)for(const ws of sockets.clients){
      if(!ws.waiting||ws.readyState!==1||room.players.length>=22)continue
      ws.waiting=false
      join(ws)
    }
  }
  status()
  if(!members().length||members().every(p=>p.finish)){
    for(const p of members())if(p.ws)p.ws.player=null
    room=null
    for(const ws of sockets.clients)if(ws.waiting){ws.waiting=false;send(ws,{type:'choose'})}
  }
}
function leave(p){
  if(!room?.players.includes(p))return
  p.out=true
  check()
}
function join(ws){
  if(!room)return send(ws,{type:'choose'})
  if(room.go||room.players.length>=22){
    ws.waiting=true
    return send(ws,{type:'busy'})
  }
  if(members().some(p=>p.name.toLowerCase()===ws.name.toLowerCase()))return ws.close(4003,'name')
  const p={token:ws.token,id:randomUUID(),name:ws.name,color:ws.color,ws,ready:false,finish:null}
  room.players.push(p)
  ws.player=p
  send(ws,{type:'joined',id:p.id})
  status()
}
sockets.on('connection',(ws,req)=>{
  const ip=req.headers['x-real-ip']||req.socket.remoteAddress
  const timeout=setTimeout(()=>ws.close(4001),10000)
  ws.on('error',()=>ws.terminate())
  ws.on('pong',()=>ws.alive=true)
  ws.on('close',()=>{
    clearTimeout(timeout)
    const p=ws.player
    if(!p||p.ws!==ws)return
    p.ws=null
    if(p.finish)return
    if(ws.quit||!room?.go)return leave(p)
    status()
    setTimeout(()=>{if(!p.ws)leave(p)},20000).unref()
  })
  let last=0,budget=60,windowStart=Date.now()
  ws.on('message',raw=>{
    const now=Date.now()
    if(now-windowStart>=1000){budget=60;windowStart=now}
    if(--budget<0)return ws.close(4002)
    let m
    try{m=JSON.parse(raw)}catch{return ws.close(4002)}
    if(!m||typeof m.type!=='string')return ws.close(4002)
    if(!ws.name){
      const tries=failures.get(ip)
      if(tries?.until>now&&tries.count>=10)return ws.close(4004)
      const code=Buffer.from(String(m.code||''))
      if(m.type!=='login'||code.length!==invite.length||!timingSafeEqual(code,invite)){
        failures.set(ip,{count:tries?.until>now?tries.count+1:1,until:now+60000})
        return ws.close(4001)
      }
      if(typeof m.name!=='string'||!/^([\p{L}\p{N} _.-]){1,15}$/u.test(m.name)||!m.name.trim()||
        !/^#[\da-f]{6}$/i.test(String(m.color)))return ws.close(4002)
      clearTimeout(timeout)
      ws.name=m.name.trim();ws.color=String(m.color)
      ws.token=randomUUID()
      const returning=room?.players.find(p=>p.token===m.token&&m.token&&!p.out)
      send(ws,{type:'accepted',token:ws.token,now})
      if(returning){
        ws.player=returning
        const old=returning.ws
        returning.ws=ws;returning.token=ws.token
        old?.close(4005)
        return status()
      }
      return join(ws)
    }
    if(m.type==='sync')return send(ws,{type:'sync',stamp:m.stamp,now})
    if(m.type==='quit'){ws.quit=true;return ws.close()}
    if(m.type==='create'&&!ws.player&&!ws.waiting){
      if(room)return join(ws)
      const {track,level,rounds,night,rain}=m
      if(![...activeTracks,0,1,2,3,44].includes(track)||![0,1,2,3].includes(level)||
        !Number.isInteger(rounds)||rounds<1||rounds>99)return ws.close(4002)
      room={config:{track,level,rounds,night:!!night,rain:!!rain},players:[],go:0}
      join(ws)
      for(const other of sockets.clients)if(other!==ws&&other.name&&!other.player&&!other.done)join(other)
      return
    }
    const p=ws.player
    if(!p||!room||p.ws!==ws||p.finish)return
    p.token=ws.token
    if(m.type==='ready'&&!p.ready){p.ready=true;status()}
    if(m.type==='start'&&!room.go&&p.ready&&members().filter(x=>x.ready).length>=2){
      room.go=now+15000
      status()
    }
    if(!room.go||now<room.go||!p.ready)return
    if(m.type==='drive'&&now-last>=30){
      const {d,l,h,v}=m
      if(![d,l,h,v].every(Number.isFinite)||Math.abs(d)>1e6||Math.abs(l)>25||Math.abs(h)>7||Math.abs(v)>130)return
      last=now
      p.pose={id:p.id,d,l,h,v}
      p.changed=true
    }
    if(m.type==='finish'&&p.pose){
      p.finish=(now-room.go)/1000
      ws.done=true
      check()
    }
  })
})
// One packet per tick, independent of grid size.
setInterval(()=>{
  if(!room?.go)return
  const poses=[]
  for(const p of members())if(p.changed){
    poses.push(p.pose)
    p.changed=false
  }
  if(!poses.length)return
  const packet=JSON.stringify({type:'poses',poses})
  for(const p of members())if(!p.finish&&p.ws?.readyState===1&&p.ws.bufferedAmount<65536)p.ws.send(packet)
},50).unref()
setInterval(()=>{
  for(const [ip,t] of failures)if(t.until<Date.now())failures.delete(ip)
  for(const ws of sockets.clients){
    if(ws.alive===false){ws.terminate();continue}
    ws.alive=false;ws.ping()
  }
},10000).unref()
server.listen(8080)
