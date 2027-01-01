import assert from "node:assert/strict"
import {activeTracks,seriesCount,raceCalendar} from "./calendar.mjs"

assert.equal(seriesCount,6)
assert.deepEqual(Array.from({length:seriesCount},(_,i)=>raceCalendar(i)).flat(),
  [...Array.from({length:29},(_,i)=>i+4),41])
for(let series=0;series<8;series++)for(let round=0;round<5;round++){
  const calendar=Array.from({length:5},(_,i)=>4+5*series+i)
  const updated=raceCalendar(series,{calendar,round})
  assert.equal(new Set(updated).size,5)
  assert.deepEqual(updated.slice(0,round),calendar.slice(0,round))
  assert.ok(updated.slice(round).every(id=>activeTracks.includes(id)))
  assert.deepEqual(raceCalendar(series,{calendar:updated,round}),updated)
}
