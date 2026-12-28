# LogiCode V.2

Nueva versión de la experiencia web de LogiCode. Este repositorio se desarrolla de forma independiente: el repositorio original `mazosam69-source/LogiCode` se consulta como referencia y no se modifica.

## Tecnologías
- HTML semántico, CSS responsive y JavaScript.
- GSAP 3 + ScrollTrigger para coreografía de entrada y animaciones ligadas al desplazamiento.
- CSS 3D para la órbita de marca, objetos tecnológicos flotantes, perspectiva y profundidad.
- Tipografías DM Mono, DM Sans y Manrope.

## Dirección de movimiento
La experiencia combina dos referencias estudiadas: el hero 3D, la iluminación, las entradas escalonadas y la profundidad del proyecto Awwwards Portfolio; y el enfoque de narrativa reversible controlada por scroll de Cinematic Scroll. La implementación se adapta a la identidad y contenido de LogiCode, sin copiar sus marcas ni sus recursos.

## Estructura
- `index.html`: contenido, navegación y escena orbital.
- `css/style.css`: estilos base y responsive.
- `css/motion.css`: capa visual 3D, iluminación y transiciones.
- `js/main.js`: interacciones, GSAP y ScrollTrigger.
- `img/logicode.svg`: marca SVG.

## Desarrollo
Abre `index.html` con un servidor local (por ejemplo, Live Server). GSAP y ScrollTrigger se cargan desde CDN; para ver las animaciones se necesita conexión a internet. Si el navegador no carga GSAP, el contenido sigue siendo accesible.

## Accesibilidad y rendimiento
Se respeta `prefers-reduced-motion`, se simplifica la composición en pantallas pequeñas y se desactiva el cursor personalizado en dispositivos táctiles. La escena 3D principal está construida con CSS para evitar exigir WebGL en equipos modestos.

## Estado
Integrada la órbita 3D de marca, los nodos de tecnología, la entrada coreografiada, el desplazamiento con parallax, el progreso de lectura y las transiciones GSAP en proyectos, servicios y contacto. Pendiente de validación visual en navegadores y dispositivos físicos.
