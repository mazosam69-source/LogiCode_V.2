# LogiCode V.2

Nueva versión de la experiencia web de LogiCode. Este repositorio se desarrolla de forma independiente: el repositorio original `mazosam69-source/LogiCode` se consulta como referencia y no se modifica.

## Tecnologías
- HTML semántico, CSS responsive y JavaScript modular por responsabilidades.
- Three.js para la escena 3D interactiva.
- GSAP y ScrollTrigger para animaciones ligadas al desplazamiento.
- Tipografías DM Sans y Fraunces; identidad cromática conservada: `#faf9f5`, `#151719`, `#164bdf`.

## Estructura
- `index.html`: contenido y estructura.
- `css/style.css`: identidad visual, layout y responsive.
- `js/main.js`: interacciones, animaciones y escena 3D.
- `img/logicode.svg`: marca SVG.

## Desarrollo
Abre `index.html` con un servidor local (por ejemplo, Live Server). Three.js y GSAP se cargan desde CDN; para ver las animaciones y el computador 3D se necesita conexión a internet. Si WebGL no está disponible, el contenido textual sigue siendo accesible.

## Estado
Primera base implementada: hero orbital, navegación móvil, secciones de proyectos/servicios, escena 3D interactiva y animaciones de scroll. La siguiente iteración debe afinar la coreografía cinematográfica, portar el modelo detallado del computador del proyecto original y validar rendimiento en móviles de gama baja.
