// Side streets adapted from © OpenStreetMap contributors (ODbL 1.0).
// Lap metres, side, longitudinal drift per metre away from the track.
export const streets=[
  [1621,-1,0.11], // Carrer de l'Estrella
  [1621,1,-0.11], // Carrer de l'Estrella
  [1736,-1,-0.1], // Carrer de Buenos Aires
  [1736,1,0.1], // Carrer de Buenos Aires
  [1824,-1,0.48], // Carrer del Calvari
  [1824,1,-0.48], // Carrer del Calvari
  [1859,1,-0.3], // Carrer del General Picazo
  [1884,-1,0.08], // Carrer de La Unió
  [1884,1,-0.08], // Carrer de La Unió
  [2036,-1,-0.17], // Carrer de la Concòrdia
  [2036,1,0.29], // Carrer de la Concòrdia
  [2145,-1,-0.07], // Carrer de Guzmán el Bueno
  [2266,-1,-0.6], // Carrer de Balmes
  [2266,1,0.6], // Carrer de Balmes
  [2343,-1,-0.01], // Carrer Leonardo Mingarro
  [2343,1,0.01], // Carrer Pintor Sorolla
  [2403,1,-0.01], // Carrer de Sagunt
  [2551,1,-0.02], // Carrer del Músic Fulgenci Badal
  [2553,-1,0.01], // Carrer 9
  [2635,-1,-0.04], // Carrer 10
  [2638,1,-0.09], // Carrer d'Honori García
  [3210,-1,0.01], // Carrer dels Àngels
  [3271,-1,0.02], // Carrer d'Albacete
  [3306,1,0], // Carrer de Sant Bertomeu
  [3332,1,-0.01], // Carrer de Sant Antoni
  [3350,1,-0.03], // Carrer Nou
  [3373,1,-0.04], // Carrer de Sant Joan
  [3396,1,-0.03], // Carrer dels Jardins
  [3529,-1,-0.47], // Travessia de Sant Benito
  [3603,-1,-0.58], // Carrer de Sant Miquel
  [3644,-1,-0.55], // Carrer de Montserrat
  [3695,-1,0.22], // Carrer del Parany
  [3753,-1,0.04], // Carrer del Parany
  [4017,-1,-0.01], // Carrer de Xilxes
  [4019,1,0.13], // Carrer de Xilxes
  [4086,-1,-0.02], // Carrer de Benigasló
  [4086,1,0.02], // Carrer de Benigasló
  [4165,1,0], // Carrer de València
  [4171,-1,0], // Carrer de València
  [4243,-1,-0.04], // Carrer de Borriana
  [4243,1,0.04], // Carrer d'Onda
  [4335,-1,0.04], // Carrer Doctor Severo Ochoa
  [4336,1,0.01], // Carrer Francisco Daròs
  [4437,-1,0.0], // Carrer del Doctor Gregorio Marañón
  [4437,1,-0.01], // Carrer de Ramón y Cajal
  [4513,-1,-0.01], // Carrer de Castelló
  [4513,1,0.01], // Carrer de Castelló
  [4568,1,-0.07], // Carrer dels Conills
  [4569,-1,0.1], // Avinguda de l'Agricultor
  [4638,-1,-0.01], // Carrer del Pare Meliá
  [4638,1,-0.01], // Carrer del Molí
  [4695,1,-0.16], // Pasaje Rosa
  [4722,-1,-0.02], // Carrer de Salvador Cardells
  [4770,-1,0.03], // Carrer de Joaquín Paris
  [4770,1,-0.03], // Carrer Xacó
  [5038,-1,-0.02], // Carrer de Salvador Allende
  [5038,1,0.0], // Carrer d'Almenara
]
export function opening(d,side,offset,margin=0){
  return streets.some(([at,s,slope])=>s===side&&Math.abs(d-at-offset*slope)<4.2+margin)
}

// Frontage endpoints in the same east/south frame as vall-layout.mjs.
// Straight street axes adapted from OSM, with setbacks for the wider
// racing surface. Rows run in driving order, -1 left, +1 right.
// [start metres, end metres, side, east1, south1, east2, south2]
export const blocks=[
  // Gómez Ferrer and Ramón Pallarés
  [2041,2066,-1,2596,924,2620,915],
  [2041,2118,1,2597,943,2673,950],
  [2070,2104,-1,2624,926,2656,929],
  // Mestre Chapí. Leave the end of Guzmán open to the west.
  [2112,2183,1,2685,941,2668,872],
  [2130,2140,-1,2662,917,2659,907],
  [2150,2186,-1,2656,898,2647,862],
  // Blasco Ibáñez and both sides of the junction with Xacó
  [2192,2254,-1,2657,841,2717,824],
  [2273,2292,-1,2737,818,2747,815],
  [2274,2314,1,2747,841,2779,832],
  [2295,2338,-1,2751,813,2742,781],
  [2303,2338,1,2780,820,2768,779],
  [2348,2430,-1,2748,772,2725,690],
  [2348,2398,1,2766,770,2753,724],
  [2408,2451,1,2750,713,2739,670],
  // Corner of Xacó and Carretera de Segorbe
  [2430,2474,-1,2725,690,2716,658],
  [2460,2528,-1,2725,618,2776,603],
  [2498,2528,1,2760,642,2786,634],
  // Jaume I meets Sud-oest
  [5047,5120,-1,2750,1410,2738,1485],
  [5047,5087,1,2721,1405,2716,1441],
  [5090,5147,1,2706,1457,2658,1448],
  [5121,5170,-1,2721,1498,2661,1487]
]

// Continuations seen straight ahead when the race turns away.
// [lap metres, east, south, eastward direction, southward direction]
export const continuations=[
  [1005,1636,945,-64,-1], // CV-230 beyond the turn into Sant Josep
  [2109,2677,941,54,6],    // Ramón Pallarés
  [2109,2677,941,10,38],   // Mestre Chapí, south
  [2189,2655,855,-12,-51], // Mestre Chapí, north
  [2189,2655,855,-81,23],  // Blasco Ibáñez
  [2292,2772,821,65,-19], // Straight on along Blasco Ibáñez
  [2292,2772,821,16,59],   // Xacó, south
  [2472,2723,645,-41,13],  // Segorbe, west
  [2472,2723,645,-17,-62], // Xacó continues north across the roundabout
  [3820,3796,1255,42,55], // Far side of the Andalucía junction
  [3820,3796,1255,63,5],  // Cor de Jesús, east
  [5102,2728,1476,50,10], // Opposite arm of Sud-oest
  [5102,2728,1462,0,15]   // Jaume I, south
]
