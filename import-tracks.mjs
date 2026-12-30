import fs from 'node:fs'
import * as T from 'three'
// Input: circuits/ from https://github.com/bacinger/f1-circuits (MIT).
const ids={
 'es-2026':'Madrid','mc-1929':'Mónaco','it-1922':'Monza','be-1925':'Spa-Francorchamps','jp-1962':'Suzuka','gb-1948':'Silverstone','br-1940':'Interlagos','au-1953':'Melbourne','cn-2004':'Shanghái','bh-2002':'Baréin','sa-2021':'Yeda','us-2022':'Miami','ca-1978':'Montreal','at-1969':'Red Bull Ring','hu-1986':'Hungaroring','nl-1948':'Zandvoort','az-2016':'Bakú','sg-2008':'Singapur','us-2012':'Austin','mx-1962':'Ciudad de México','us-2023':'Las Vegas','qa-2004':'Lusail','ae-2009':'Yas Marina','it-1953':'Imola','de-1932':'Hockenheim','de-1927':'Nürburgring','pt-2008':'Portimão','my-1999':'Sepang','tr-2005':'Estambul','fr-1969':'Paul Ricard','fr-1960':'Magny-Cours','it-1914':'Mugello','pt-1972':'Estoril','ar-1952':'Buenos Aires','za-1961':'Kyalami','us-1956':'Watkins Glen','us-1909':'Indianápolis','br-1977':'Jacarepaguá','ru-2014':'Sochi'
}
const result=[]
for(const [id,name] of Object.entries(ids)){
 const f=JSON.parse(fs.readFileSync(process.argv[2]+'/'+id+'.geojson')).features[0]
 const coords=f.geometry.coordinates.slice(0,-1)
 const [lon,lat]=coords[0]
 const pts=coords.map(([x,y])=>new T.Vector3((x-lon)*111320*Math.cos(lat*Math.PI/180),0,(lat-y)*111100))
 const curve=new T.CatmullRomCurve3(pts,true)
 curve.arcLengthDivisions=4000
 const v=curve.getTangentAt(0)
 const r=Math.atan2(v.z,-v.x)
 const scale=f.properties.length/curve.getLength()
 const points=pts.map(p=>[+(scale*(p.x*Math.cos(r)-p.z*Math.sin(r))).toFixed(2),+(scale*(p.z*Math.cos(r)+p.x*Math.sin(r))).toFixed(2)])
 result.push({name,id,points})
}
fs.writeFileSync('circuits.mjs','// Projected and rotated from bacinger/f1-circuits. See tracks-LICENSE.\nexport const circuits='+JSON.stringify(result)+'\n')
