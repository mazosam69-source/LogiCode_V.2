# LogiCode Lab — Catálogo de efectos visuales

LogiCode V.2 es un laboratorio de efectos web. Su página principal funciona como un catálogo vertical: la persona recorre una experiencia larga y encuentra cada efecto representado y animado directamente en su tarjeta.

No es un portafolio comercial. La bienvenida de ejemplo usa el nombre ficticio «Joyería Pepito» para mostrar cómo se puede personalizar una entrada para una tienda, marca o negocio real.

## Recorrido de la página

1. **Apertura 3D:** cristal geométrico, órbitas, luz y profundidad.
2. **Bienvenida cinematográfica:** sección sticky que revela «Bienvenido a tu marca» y el nombre de ejemplo mientras se avanza con el scroll.
3. **Catálogo vertical:** doce tarjetas con demostraciones visuales en vivo.
4. **Cierre:** remate visual y regreso al inicio.

## Efectos incluidos

- Órbita gravitacional con esfera y anillos 3D.
- Prisma multidimensional con seis caras CSS.
- Materia translúcida con reflejos y blur.
- Parallax de paisaje ligado al desplazamiento.
- Producto en suspensión con iluminación y plataforma.
- Tipografía cinética.
- Geometría líquida animada.
- Tarjeta con inclinación 3D reactiva al puntero.
- Campo generativo de partículas en Canvas.
- Máscara cinematográfica vinculada al scroll.
- Portal de profundidad con marcos 3D.
- Objeto tridimensional controlado por scroll, reversible al subir.
- Cursor flotante contextual para escritorio, con etiqueta que cambia según el elemento explorado.
- Controles de activación y reinicio en las doce tarjetas; cada botón modifica el comportamiento visual de su experimento.
- Respuesta visual al toque y profundidad 3D en cada tarjeta según su progreso de scroll.

## Archivos principales

- `index.html`: recorrido completo de una sola página y las doce demostraciones.
- `css/laboratorio.css`: identidad visual, tarjetas, geometría 3D, responsive y movimiento reducido.
- `js/laboratorio.js`: bienvenida vinculada al scroll, progreso 3D por tarjeta, controles de interacción, cursor flotante, parallax, revelado, objeto controlado por scroll, Canvas y tilt.

Los experimentos anteriores del catálogo independiente se conservan en sus archivos separados.

## Skills consultadas y aplicadas

- `awwwards-portfolio-motion`: objeto 3D de apertura, profundidad, composición y movimiento.
- `cinematic-scroll-websites`: scroll como línea de tiempo reversible y escenas sticky.
- `animaciones-inmersivas`: efectos protagonistas vinculados al recorrido, sin bloquear el scroll.
- `mobile-first`: composición móvil específica y simplificación de geometría.
- `css-ordenado`: organización por bloques visuales y responsive.
- `visual-quality-review`: revisión de jerarquía, contraste, consistencia y legibilidad, adaptada al propósito del laboratorio.

## Personalizar la bienvenida

En `index.html`, dentro de `.welcome-content`, reemplaza:
- «BIENVENIDO» por el saludo que quieras.
- «A TU MARCA.» por el nombre del negocio.
- «Joyería Pepito» por el nombre real del establecimiento.

El nombre es texto HTML, no una imagen, por lo que se puede cambiar libremente.

## Criterios técnicos

- El scroll del navegador sigue siendo nativo; no se captura ni se bloquea.
- Cada tarjeta tiene un control para activar y reiniciar una variación visual específica.
- El cursor flotante solo aparece en equipos con puntero fino; en móvil se priorizan los controles táctiles.
- La escena sticky y las transformaciones avanzan y retroceden con el scroll.
- Las reacciones al cursor se limitan a dispositivos con puntero fino.
- Canvas limita el DPR, pausa cuando no está visible y respeta la pestaña oculta.
- Se respeta `prefers-reduced-motion`.
- El diseño se adapta a pantallas pequeñas.

## Validación pendiente

Los cambios están guardados en GitHub. Hace falta una revisión visual real en navegador, probar el recorrido de subida y bajada en móvil y escritorio, y revisar consola y rendimiento antes de dar la experiencia por terminada.