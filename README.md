# Apex GP

[Jugar en GitHub Pages](https://gerardfp.github.io/apex-gp/)

Carreras low poly en WebGL para tablet. Sujeta el dispositivo en horizontal y gira como un volante. Pulsa el freno en parado para retroceder. En ordenador usa las flechas o WASD. W acelera, S frena o da marcha atrás, A gira a la izquierda y D a la derecha. La barra espaciadora activa el KERS. El progreso se guarda en el navegador.

En Fácil, tu velocidad punta y la aceleración de toda la parrilla son el 70 % de las habituales. Los rivales tienen un 7 % extra de velocidad objetivo sobre esa base en rectas y curvas. Los tiempos de carrera anteriores de ese nivel se conservan aparte.

En Contrarreloj sales desde parado y completas una vuelta. Tu mejor vuelta se guarda en el navegador por circuito, dificultad, lluvia y horario. Pulsa «Otra vuelta» para competir contra su fantasma, que se desvanece cuando coincide contigo y nunca colisiona.

## Desarrollo

Con Node.js 22, ejecuta `npm ci`, `npm run build` y `npm start`. Abre http://localhost:8080. Para usar los sensores desde otro dispositivo, utiliza HTTPS.

Pruebas con `node steering.test.mjs`, `node lap.test.mjs` y, con el servidor activo y Chromium de Playwright instalado, `node smoke.cjs`. GitHub Pages sirve los archivos compilados desde la raíz de main.

## Créditos

Juego independiente. Trazados aproximados a partir de [f1-circuits de Tomislav Bacinger](https://github.com/bacinger/f1-circuits) bajo licencia MIT. Gráficos con Three.js y fuentes Barlow y Barlow Condensed. Se incluyen sus licencias.

La cámara superior del cockpit está activa por defecto. Puedes cambiar de cámara y recalibrar la dirección en Pausa.

## Elevaciones

Todos los circuitos se juegan con desnivel. Se mantienen los récords de las carreras con elevación. En Montmeló el perfil usa 931 muestras del [MDT05 del IGN de España](https://www.idee.es/web/idee/segun-tema-inspire), transformadas y suavizadas con dos pasadas de media móvil circular de nueve puntos. Es una aproximación del terreno sin peraltes. El modelo visual del entorno se genera a partir del eje del circuito. Ejecuta `node elevation.test.mjs` para comprobar el cierre de la vuelta y las pendientes.

### Más circuitos con desnivel

El perfil de Madrid procede del MDT05 del IGN de España y no representa necesariamente las obras recientes. Otros 37 perfiles proceden de [Mapzen Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) en formato Terrarium, nivel 13. [Fuentes y atribuciones de los datos de elevación](https://github.com/tilezen/joerd/blob/master/docs/attribution.md), incluidos USGS y NASA SRTM. En las zonas urbanas se aplican filtros adicionales de mediana o percentil bajo para reducir el efecto de edificios y puentes. Las alturas se muestrearon aproximadamente cada 10 m, se suavizaron con medias móviles circulares y se guardaron cada 20 m en decímetros relativos a meta. El juego interpola las muestras de forma cúbica y conserva una separación adicional en el puente de Suzuka. No se descargan mapas durante la partida.

Mónaco tiene un perfil de diseño propio. Usa referencias de la [altimetría del recorrido](https://www.plotaroute.com/mobile/routeprofile/2999640?init=stats) y una interpolación suave por sectores para pasar bajo el hotel. El trazado se ha rotado para alinear la salida con el bulevar Albert I. Las cuatro pistas originales tienen perfiles ficticios. Todas las elevaciones son aproximaciones para el juego.

El piano cuenta como pista. Se comprueba la huella de cada neumático delantero contra la superficie de la pista. La penalización solo se activa cuando ambas ruedas delanteras pierden contacto. El botón «Volver a pista» sobre el gas permite centrar y detener el coche en cualquier momento de la carrera. Al pasar por meta se muestra el parcial durante seis segundos. Los tres tiempos aparecen juntos al final.

En pausa puedes reiniciar la carrera sin perder los puntos de los grandes premios anteriores. La aceleración y la punta sin KERS de los rivales se basan en tu configuración. Los tres primeros parten al 100 %, 99,5 % y 98,5 %. Si hay más rivales, el rendimiento baja progresivamente hasta el 90 % del último. Cada piloto mantiene su porcentaje durante toda la carrera. La dificultad cambia el ritmo en curva. Ejecuta `node rivals.test.mjs` para comprobar los tiempos en cuatro circuitos. En Loews se ha adaptado la separación entre tramos para que el muro de contención no invada la calzada.

## Spa-Francorchamps

El perfil de Spa ajusta la subida de Raidillon mediante una curva de Hermite. Entre los metros 875 y 1175 se ganan 40 m, con una pendiente máxima aproximada del 17 %. Se trata de una interpretación para el juego basada en la [descripción de las curvas](https://www.spa-francorchamps.be/en/news/96_the-corners-of-the-spa-francorchamps-circuit) y la [historia del circuito](https://www.spa-francorchamps.be/en/the-circuit).

Si el navegador abandona la pantalla completa al cambiar de aplicación, pulsa Reanudar para solicitarla de nuevo. También puedes hacerlo desde Pausa o con el icono que aparece bajo el botón de pausa.

## Monza

Carteles de 150, 100 y 50 metros antes de Rettifilo, Roggia, Ascari y Parabólica. El ambiente de las gradas se genera localmente, con banderas animadas y sonido de público ligado a la distancia. Se puede silenciar desde el garaje. [Referencia del trazado](https://www.monzanet.it/tracciato-pista-monza/).

### Condiciones y ayudas

Antes de salir puedes combinar Noche y Lluvia. En mojado se reduce el agarre, la aceleración y la capacidad de frenada tanto para ti como para los rivales. En carrera pulsa Trazada o Espejos sobre el freno. El verde recomienda acelerar, el amarillo moderar la velocidad y el rojo frenar. La guía estima el ritmo por tramo según las curvas, la configuración y el piso. Los dos retrovisores del cockpit comparten una cámara panorámica de baja resolución. Cada espejo muestra su lado y parte de la zona central. Las opciones se guardan en el navegador.

Zandvoort incluye una aproximación al peralte de las curvas 3 y 14, con transiciones suaves y hasta 18 grados. El modelo modifica la inclinación de la calzada, el coche y el agarre en curva.

### Montreal y editor de trazado

Montreal usa una reconstrucción aproximada sobre el eje del circuito incluido en el juego. La última chicane y su muro toman como referencia la [descripción de Fórmula 1](https://www.formula1.com/en/latest/article/what-is-the-wall-of-champions-and-which-drivers-have-crashed-there.QcBubomZFL79vkmooy8n3). Las distancias, los colores y los rótulos son decisiones de diseño. El perfil se mide desde la línea de meta siguiendo el sentido de carrera.

Ejecuta `npm run editor` y abre el HTML temporal cuya ruta imprime el comando. Usa el deslizador para desplazarte y el botón de vista aérea para revisar el entorno. Selecciona una fila y edita los valores. Aplicar modifica la fila, Añadir crea una nueva y Quitar elimina la actual. Exportar JSON descarga el perfil. Los cambios se mantienen en memoria hasta cerrar la página. Para incorporarlos al juego, reemplaza `montreal.json` por el perfil exportado y ejecuta `node trackside.test.mjs` y `npm run build`.

- `widths` contiene metro, semiancho del asfalto y distancias desde el eje a cada muro, izquierdo y derecho. Los valores se interpolan.
- `kerbs` contiene inicio, fin y lado. −1 indica izquierda y 1 derecha.
- `bridges` contiene posición, texto y color de fondo.
- `braking` contiene la referencia de frenada y lado para los paneles de 150, 100 y 50 metros.

### Bakú

Ejecuta `npm run editor -- baku` para crear la vista local de Bakú. Se abre en la aproximación a la curva 8 y exporta `baku.json`. La calle se estrecha hasta unos 7,6 m libres y los rivales se colocan en fila antes del castillo. El trazado y la elevación usan los datos del juego. La muralla, las fachadas, las torres, los pórticos y las anchuras son aproximaciones low poly inspiradas en la [descripción de F1](https://www.formula1.com/it-IT/latest/article/what-makes-the-azerbaijan-grand-prix-special-and-why-you-should-see-it.2czMvJTBkvIcOOEiDJEtlE) y la [guía del sector 2](https://www.tracktitan.io/post/baku-track-guide-sector-2-f1-2021).

### Yeda

En Carrera rápida elige Yeda y activa Noche para ver el paseo marítimo y los pórticos iluminados. El peralte de la curva 13 alcanza 12 grados y se aplica a la calzada, el coche y la conducción. Los edificios, rótulos, muros y pianos son interpretaciones low poly de la Corniche, con posiciones ajustadas al trazado del juego.

Ejecuta `npm run editor -- jeddah` para revisar la horquilla o exportar `jeddah.json`. El comando `node trackside.test.mjs` comprueba la separación de tramos paralelos y la holgura de los coches en la pista.

### Singapur, Suzuka y Silverstone

Activa Noche en Singapur para ver la iluminación del puente Anderson y la bahía. El trazado cambia de sentido respecto a versiones anteriores. Suzuka conserva los dos niveles del cruce en ocho. En Silverstone la parrilla pasa a la recta Hamilton. El relieve se ajusta al nuevo origen de cada recorrido.

Los tres perfiles JSON incluyen anchos, muros, pianos, pórticos y referencias de frenada en metros desde meta. Las posiciones y los edificios son aproximaciones low poly. Para revisarlos usa `npm run editor -- singapore`, `npm run editor -- suzuka` o `npm run editor -- silverstone`. La vista inicial se sitúa junto al puente Anderson, el paso inferior o las enlazadas, respectivamente.

### Interlagos, Red Bull Ring y Ciudad de México

Usa `npm run editor -- interlagos`, `npm run editor -- spielberg` o `npm run editor -- mexico` para revisar las eses de Senna, la horquilla de Remus o el estadio. Cada pista tiene su propio perfil de muros, pianos, frenadas y pórticos. El entorno es una interpretación low poly.

### Melbourne, Shanghái y Baréin

Ejecuta `npm run editor -- melbourne`, `npm run editor -- shanghai` o `npm run editor -- bahrain` para ajustar los perfiles. En Baréin activa Noche para ver la torre iluminada y los focos de la recta.

Los botones Trazada y Espejos responden al contacto de un segundo dedo mientras se mantiene pulsado el acelerador. La prueba de navegador en `smoke.cjs` comprueba ambos botones con dos contactos simultáneos.

### Las Vegas, Madrid y Austin

Ejecuta `npm run editor -- vegas`, `npm run editor -- madrid` o `npm run editor -- austin`. Activa Noche en Las Vegas para ver la iluminación del Strip. El peralte de Madrid usa una transición suave a lo largo de 547 m y alcanza el 24 % según la [referencia de La Monumental](https://hospitality.madring.com/es/f1/discover-la-monumental/). La ubicación sobre el trazado del juego y los entornos low poly son aproximaciones.

### Zandvoort, Hungaroring y Yas Marina

En Zandvoort se conservan los peraltes de las curvas 3 y 14 y el muestreo de la pista cada 2,5 m. Hungaroring combina las colinas arboladas con gradas junto a la chicane. En Yas Marina activa Noche para ver el paso bajo el hotel iluminado. Los entornos son interpretaciones low poly.

Para ajustar pianos, muros y referencias de frenada usa `npm run editor -- zandvoort`, `npm run editor -- hungaroring` o `npm run editor -- yas`.

### Circuit urbà de la Vall d’Uixó

![Trazado de La Vall d’Uixó](vall.svg)

[Acceso a la página de circuitos originales](https://gerardfp.github.io/apex-gp/?circuit=la-vall). Elige Carrera rápida y La Vall d’Uixó. Desde la primera página de F1 también se llega pulsando una vez la flecha izquierda.

Las 57 bocacalles de `vall-streets.mjs` se han adaptado de la red de [OpenStreetMap](https://www.openstreetmap.org/copyright) (© colaboradores de OpenStreetMap, ODbL 1.0). La posición y orientación se aproximan sobre el trazado del juego. Las fachadas son interpretaciones low poly.

Vuelta ficticia de 5.434 m por Sud-oest, Fondeguilla, Sant Josep, Guzmán el Bueno, Mestre Chapí, Blasco Ibáñez, Xacó, Segorbe, Andalusia, Cor de Jesús y Jaume I. Hay cruces redondeados, calles ensanchadas, sentidos adaptados y una horquilla de competición. Los edificios y los monumentos son interpretaciones low poly inspiradas en el [Camí de l’Aigua](https://turismolavallduixo.com/es/cami-de-laigua/) y el [campanario de l’Assumpció](https://campaners.com/php/campanar.php?numer=254).

El trazado en `vall-layout.mjs` deriva de datos de [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright) y se distribuye bajo [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). [Datos del recorrido](https://github.com/gerardfp/apex-gp/blob/main/vall-layout.mjs). Las 160 muestras del relieve proceden de [Mapzen Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) en formato Terrarium, nivel 14, suavizadas y expresadas en decímetros respecto a meta. Representan terreno aproximado, no una medición de la calzada. Los anchos, pianos, carteles y muros se editan con `npm run editor -- vall`.

Referencias fotográficas de La Vall para el modelado en 3D

- [Camí de l’Aigua · Turismo de La Vall d’Uixó](https://turismolavallduixo.com/cami-de-laigua-punts-dinteres/) para los arcos de Aigualit, la torre del reloj y la fuente, el campanario de l’Assumpció y la cúpula del Sant Àngel.
- [Centro histórico · La Vall d’Uixó Film Office](https://filmofficelavallduixo.es/#centro-historico) para las proporciones, colores, balcones y portadas de las casas.

Las fachadas se generan por tramos y combinan rasgos de varias calles. Las fotografías se usaron como referencia visual y no se incluyen en el juego.

En una segunda pasada se revisaron 37 panorámicas de Google Street View distribuidas por el recorrido. Entre las referencias están el [paseo de Sud-oest](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=39.82126,-0.23691&heading=282), la [entrada por Andalusia](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=39.82519,-0.22287&heading=144) y [Cor de Jesús](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=39.8231989,-0.2294624&heading=274). No se descargan imágenes de Google en el juego. La pista mantiene su ancho de competición y las barreras sustituyen al estacionamiento. El paseo discurre a la izquierda de la recta de meta.

En `vall.mjs`, las distancias se miden desde meta. Las posiciones negativas se sitúan en la última recta. Las fachadas usan módulos de distinta altura según el barrio. Se conservan las posiciones de los muros de colisión incluso en los tramos con barandilla baja.
