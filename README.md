# LogiCode V.2

Segunda versión independiente del sitio original de LogiCode. La estructura, el contenido, los textos, la paleta, las tipografías y la composición del portafolio se trasladaron desde el sitio original para conservar su identidad visual. El repositorio original no se modifica.

## Tecnologías
- HTML semántico y CSS responsive.
- Tipografías originales DM Sans y Fraunces.
- Three.js para el computador 3D interactivo que ya tenía el portafolio.
- GSAP + ScrollTrigger para entradas, profundidad, parallax y animaciones vinculadas al desplazamiento.
- CSS 3D para perspectiva, órbitas, volumen, iluminación y sombras.

## Archivos principales
- `index.html`: portafolio original trasladado, con su contenido y secciones.
- `catalogo-pro.html`: catálogo y cotización originales.
- `css/base.css` y `css/portafolio.css`: estilos originales.
- `css/motion.css`: capa adicional de profundidad 3D y efectos cinematográficos.
- `js/computador-3d.js`: escena interactiva original del computador.
- `js/entradas.js` y `js/portafolio.js`: interacciones originales.
- `js/motion.js`: animaciones GSAP y ScrollTrigger.
- Las imágenes, el logotipo, las fuentes y el archivo Three.js se sirven desde los recursos del repositorio original para mantenerlos idénticos sin duplicar binarios.

## Movimiento y apariencia
Se conserva el fondo claro, el azul original `#164bdf`, la tipografía DM Sans/Fraunces, el contenido, la navegación y las tarjetas del portafolio. La nueva capa añade perspectiva marcada, órbitas tridimensionales, sombras, iluminación azul, elevación de tarjetas, parallax del computador y animaciones de entrada y scroll.

## Desarrollo
Abre `index.html` con un servidor local (por ejemplo, Live Server). GSAP, ScrollTrigger y Three.js se cargan desde CDN/recursos públicos, por lo que se necesita conexión a internet para las animaciones y recursos remotos.

## Accesibilidad y validación
Se respeta `prefers-reduced-motion`. El computador mantiene su alternativa estática cuando WebGL no está disponible. Se verificaron los enlaces principales, la inclusión de scripts y hojas de estilo, y el balance de llaves CSS/JS. Falta una revisión visual real en navegador y dispositivos físicos.
