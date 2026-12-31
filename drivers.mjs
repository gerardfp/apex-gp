// Rival order is the game's pace ranking, independent of championship points.
const teams={
  "Aston Martin":"#009879", "Red Bull":"#2341ab", Ferrari:"#ff2438",
  Mercedes:"#00e2cd", Williams:"#298cff", McLaren:"#ff8100",
  Alpine:"#fa82bc", Audi:"#c9cbd4", Haas:"#eceef5",
  "Racing Bulls":"#7688ff", Cadillac:"#555d6b"
}
const roster=[
  ["ALO","Fernando Alonso","Aston Martin"],
  ["VER","Max Verstappen","Red Bull"],
  ["LEC","Charles Leclerc","Ferrari"],
  ["ANT","Kimi Antonelli","Mercedes"],
  ["SAI","Carlos Sainz","Williams"],
  ["NOR","Lando Norris","McLaren"],
  ["RUS","George Russell","Mercedes"],
  ["PIA","Oscar Piastri","McLaren"],
  ["HAM","Lewis Hamilton","Ferrari"],
  ["GAS","Pierre Gasly","Alpine"],
  ["HAD","Isack Hadjar","Red Bull"],
  ["ALB","Alexander Albon","Williams"],
  ["BEA","Oliver Bearman","Haas"],
  ["HUL","Nico Hülkenberg","Audi"],
  ["PER","Sergio Pérez","Cadillac"],
  ["COL","Franco Colapinto","Alpine"],
  ["LAW","Liam Lawson","Racing Bulls"],
  ["STR","Lance Stroll","Aston Martin"],
  ["BOR","Gabriel Bortoleto","Audi"],
  ["BOT","Valtteri Bottas","Cadillac"],
  ["LIN","Arvid Lindblad","Racing Bulls"],
  ["CAM","Rafael Câmara","Haas"]
].map(([code,name,team])=>({code,name,team,color:code==="ALO"?"#00a88d":teams[team]}))

export function startingGrid(size,color,alternate){
  const grid=roster.slice(0,size-1)
  if(size===22 && alternate)grid[20]=roster[21]
  return [{code:"Tú",name:"Tú",team:"Apex GP",color},...grid]
}
