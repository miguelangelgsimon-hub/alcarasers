# Alcarasers

Juego de tenis para móvil, en horizontal: contra la máquina y online entre dos.

## Dónde está cada cosa
- `index.html`: el juego completo. Es el fichero que se edita. Perfiles, niveles, pistas y habilidades están al principio del script («Datos editables»).
- `web/`: lo que publica Netlify. No se edita a mano: lo genera `python3 preparar_web.py` (necesita Pillow).
- `pruebas/`: comprobaciones automáticas (necesitan Playwright).

## Publicar
Netlify sirve `web/` (`netlify.toml`), sin construir nada. Cada cambio subido a `main` actualiza la web.

## Online
Los dos móviles se conectan directamente con PeerJS 1.5.5 y un código de cuatro cifras. El servidor público de PeerJS (`0.peerjs.com`) solo los pone en contacto. Quien recibe la bola decide el bote y el punto.

## Torneos
- Liguilla (15 partidos) o dos grupos, semifinales y final (9 partidos). Desempate: victorias, diferencia de juegos, juegos ganados y sorteo.
- Con dos o más personas, el torneo se guarda en Netlify Blobs a través de `netlify/functions/torneo.mjs` y se comparte con un código de cinco cifras. Cada resultado se escribe una sola vez. Quien tenga el código puede ver el torneo y enviar resultados.
- Con una sola persona se guarda en su móvil y no necesita conexión.
- Los partidos entre dos perfiles de la máquina no se juegan: su resultado es un sorteo al 50 %, igual en todos los móviles.

## Jugadores y modo Realista
- Aspecto y estilo de cada uno en `PEOPLE` (`index.html`): altura, piel, barba, ropa, manos en el revés (`rv`) y estilo (`es`, de la tabla `ESTILOS`). El estilo solo cambia cómo juega la máquina; la altura es solo visual.
- «Realista» añade cansancio, inercia y apoyo. «Sencillo» los quita. En online y en torneos vale lo que eligió quien lo creó.

## Bailes
Al acabar un partido baila quien gana. Cada jugador tiene el suyo en `b` de `PEOPLE` (`index.html`): `guitarra`, `robot`, `giro`, `disco`, `cosaco` o `luna`. Para cambiarlos basta con intercambiar esos nombres.

## Pruebas
- `node pruebas/realismo.js estilos` (equilibrio entre estilos) y `node pruebas/realismo.js niveles 0|1` (dificultad en Sencillo o Realista).
- `node pruebas/bailes.js`: posturas, y que baile quien gana.
- `PEER=<puerto> node pruebas/sala.js`: entrar con código cuando el creador ha salido del juego, cuando los móviles no enlazan y cuando la sala está llena.
- `npm install` y `node pruebas/torneo.js cuentas`, `servidor`, `solo`, `ausente` o `movil`. Esta última necesita `PEER=<puerto>` y `node pruebas/servidor_peer.js <puerto> <carpeta node_modules con peer>` en marcha.
- `node pruebas/reglas.js`: marcador, tutorial, pistas y ojo de halcón.
- `node pruebas/botes.js`: exactitud del punto de bote y casos límite de línea.
- `node pruebas/tactil.js h` y `node pruebas/tactil.js v`: toques en horizontal y en vertical.
- `node pruebas/online.js 60 65`: dos móviles con 60 ms de retardo simulado. Con `WEB=nube` delante, usa la carpeta `web/` y el servidor público de PeerJS. Con menos de 60 segundos puede no llegar al mínimo de cuatro puntos.
- `URL_REAL=https://alcarasers.netlify.app/ node pruebas/real.js`: comprueba la web publicada.
- `node pruebas/balance.js`: resultados por potencia, pista y habilidad.

## Licencias
PeerJS: MIT (`web/LICENCIA_peerjs.txt`). Tipografía Barlow Semi Condensed: SIL Open Font License 1.1, servida por Google Fonts.
