# Urgencias: Turno de Guardia (Triage)

Juego pixel-art de triage médico. Se juega abriendo `index.html` en el navegador (no necesita servidor).

## Estructura

```
index.html              Solo el HTML de las pantallas; carga el CSS y los JS
css/estilos.css         Todos los estilos
js/                     Se cargan en este orden (el orden importa):
  estado.js             Variables globales del juego (dinero, timer, trucos, idioma…)
  ranking.js            Ranking online (Firebase)
  idioma.js             Textos ES/EN de la interfaz y funciones de traducción
  casos.js              Casos clínicos (baseCases) en español
  casos_en.js           Traducción al inglés de cada caso, por nombre del paciente
  ajustes.js            Inicio de la app, audio, ajustes, trucos, guardar puntaje
  juego.js              Bucle principal: paciente entra → pistas → diagnóstico → sale → fin de turno
  tienda_pausa_tutorial.js
  historia.js           Modo historia (prólogo, llamada, habitación, guardado)
  terminos.js           Términos médicos resaltados y coleccionables
  main.js               Arranque (initApp + applyLang); siempre al final
assets/                 Imágenes, sprites y audio
```

Todos los archivos JS comparten el mismo ámbito global (son `<script>` normales, no módulos),
así que una función definida en un archivo se puede usar desde cualquier otro.

## Agregar un paciente

1. Agrega un objeto a `baseCases` en `js/casos.js` (copia uno existente).
2. Agrega su traducción en `js/casos_en.js`, usando el mismo `name` como clave.
3. Si usa un sprite nuevo, ponlo en `assets/personajes/<folder>/` y ajusta `maxImg`
   en `refillCaseBag()` (`js/juego.js`) si cambió la cantidad de imágenes de esa carpeta.
