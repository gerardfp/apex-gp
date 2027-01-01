// Keep layout IDs stable for records, ghosts and saved championships.
const parked=new Set([33,34,35,36,37,38,39,40,42,43])
export const activeTracks=Array.from({length:40},(_,i)=>i+4).filter(id=>!parked.has(id))
export const seriesCount=Math.ceil(activeTracks.length/5)
export function raceCalendar(series,saved){
  const start=(series%seriesCount)*5
  const races=activeTracks.slice(start,start+5)
  if(!saved)return races
  const previous=saved.calendar??[0,1,2,3,4]
  const available=[...races,...activeTracks].filter(id=>!previous.includes(id))
  const replacements=[...new Set(available)]
  return previous.map((id,i)=>i>=saved.round&&parked.has(id)?replacements.shift():id)
}
