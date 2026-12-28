# LogiCode Lab — Laboratorio de efectos visuales

LogiCode V.2 evoluciona como un laboratorio experimental de efectos web. No es un portafolio comercial: es una colección para explorar, desmontar, probar y reutilizar recursos visuales en proyectos distintos.

## Colección inicial

- **3D:** esfera con órbitas, perspectiva y composición de prismas.
- **Scroll cinematográfico:** escena sticky cuyo objeto, escala y anillos responden al progreso de desplazamiento y retroceden al subir.
- **Tipografía cinética:** texto de gran formato con ritmo y transformación.
- **Microinteracciones:** tarjetas tilt y controles magnéticos para puntero fino.
- **Canvas:** campo de partículas con conexiones y respuesta al cursor.
- **Transiciones:** máscara expansiva y ondas de luz.

## Estructura

- `index.html`: portada del laboratorio, biblioteca, escena cinematográfica y visor de fragmentos.
- `css/laboratorio.css`: sistema visual, composiciones, demos, responsive y movimiento reducido.
- `js/laboratorio.js`: Canvas, filtros, búsqueda, interacciones, progreso de escena y visor de código.
- `catalogo-pro.html` y sus recursos: experimento anterior conservado como página independiente.

## Cómo probarlo

Abre el repositorio con VS Code y ejecuta `index.html` usando Live Server. El diseño base y los efectos CSS funcionan sin librerías externas. Las tipografías se cargan desde Google Fonts; si no hay conexión, se usan fuentes de respaldo.

## Cómo reutilizar un efecto

1. Abre la biblioteca y pulsa **Ver código** en el experimento.
2. Copia el fragmento base.
3. Adapta clases, colores, tamaños, distancias y activadores a tu proyecto.
4. Conserva las alternativas para móvil, teclado y movimiento reducido.
5. No copies todo el laboratorio si solo necesitas una pieza.

Los fragmentos son puntos de partida didácticos, no componentes universales listos para producción. Cada efecto debe probarse dentro del contexto donde se vaya a integrar.

## Skills aplicadas como guía

- `awwwards-portfolio-motion`: composición de portada, objeto 3D, profundidad, movimiento y jerarquía visual.
- `cinematic-scroll-websites`: escenas reversibles controladas por el scroll, ritmo visual y narrativa por tramos.
- `animaciones-inmersivas`: profundidad, interacción, alternativas táctiles y validación de movimiento.
- `javascript-modular`: responsabilidades separadas, eventos inicializados una sola vez y código organizado.
- `visual-quality-review`: revisión de legibilidad, consistencia, responsive y propósito visual, adaptada al laboratorio.
- `css-ordenado` y `mobile-first`: organización de estilos y composición adaptable.

La skill `menu-3d-realista` no se aplica directamente: está especializada en modelos gastronómicos y fichas de ingredientes. Sus criterios de geometría, interacción 3D y rendimiento pueden servir cuando el laboratorio incorpore un visor de modelos GLB real.

## Accesibilidad y rendimiento

- Se respeta `prefers-reduced-motion`.
- Los efectos dependientes del cursor se limitan a dispositivos con puntero fino.
- El scroll permanece nativo; la escena no captura ni bloquea la rueda.
- Canvas limita la densidad de píxeles y pausa el dibujo cuando sale de pantalla o la pestaña queda oculta.
- La estructura conserva contenido legible sin depender de animaciones.

## Estado de validación

Se crearon la nueva portada, la hoja de estilos y el JavaScript de la primera colección. La comprobación de código estática no sustituye una revisión visual real: falta probar en navegador, revisar consola y medir rendimiento en móvil y escritorio.