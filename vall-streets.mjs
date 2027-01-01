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
