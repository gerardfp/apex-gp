# Apex GP en red

La versión de pruebas sirve el archivo autónomo del juego y WebSocket en el mismo origen. El cliente solo abre /red al enviar el formulario de invitación. La sala y los tiempos viven en memoria. Reiniciar el contenedor termina las partidas en curso.

## Desarrollo

Desde la raíz, instala las dependencias con `npm ci` y `npm ci --prefix network`. Compila con `npm run build` y arranca con `ORIGIN=http://localhost:8080 INVITE=LOCALTEST123 node network/server.mjs`. Ese código es exclusivamente de desarrollo. Las pruebas `node network/capacity.mjs` y `node network/check.cjs` se ejecutan por separado con la sala vacía. La segunda requiere Chromium de Playwright. Para probar otro servidor, usa las variables ORIGIN e INVITE sin guardar credenciales en el repositorio.

## VPS

El proyecto Docker Compose está en /opt/apex-gp y comparte la red Docker de Caddy. Solo necesita ApexGP.html, calendar.mjs y los archivos de construcción de network. El fichero privado network/.env contiene INVITE en mayúsculas. Para rotarlo, sustituye ese valor y ejecuta `docker compose -f network/compose.yaml up -d --force-recreate`. Los pilotos tendrán que sustituir el código guardado la próxima vez que entren.

El bloque de network/Caddyfile ya está integrado al final de /opt/benigaslo/legacy/benigascode.conf, que Caddy importa en el contenedor web. Conserva el bloque si renuevas esa configuración. La copia previa se guarda en /opt/apex-gp/before-apex-*.conf. Para actualizar solo el juego, recompila, copia ApexGP.html y los ficheros modificados al proyecto y ejecuta `docker compose -f network/compose.yaml up -d --build` con la sala vacía. No hace falta reiniciar Caddy.

## Funcionamiento

La primera persona configura una carrera. Los demás se incorporan automáticamente. Cada cliente avisa al cargar la pista. Con dos pilotos listos, cualquiera de los listos puede iniciar la salida común de diez segundos y cinco luces. Los demás participantes ya inscritos conservan su plaza mientras cargan. Las nuevas conexiones esperan a la siguiente carrera. Pausar detiene solo el coche local.

Se admiten hasta 22 personas, sin pilotos de IA. La simulación se realiza en cada dispositivo. El servidor valida la invitación, controla la salida y registra las llegadas por orden de recepción. Está pensado para amigos de confianza y no verifica la física o el recorrido de cada participante. Si se corta brevemente la conexión, el navegador abierto puede recuperar su plaza. Recargar la página no conserva la sesión de carrera.
