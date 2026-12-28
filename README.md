# LogiCode Visual Lab — Laboratorio de experiencias web 3D

LogiCode V.2 es un laboratorio experimental de interfaces web inmersivas y componentes visuales reutilizables. No es un portafolio comercial ni una colección de capturas: el objetivo es probar interacciones que puedan extraerse y adaptarse a sitios de marcas, tiendas, productos y servicios.

## Experiencia principal

La página abre directamente con **«Bienvenido a tu marca»**. La bienvenida es el primer contacto visual, utiliza una escena tridimensional real creada con Three.js y conserva un ejemplo editable: «Joyería Pepito». El texto y el nombre de marca son HTML real para que puedan personalizarse y seguir siendo accesibles.

Después, el visitante encuentra un menú espacial 3D que se puede girar con mouse o dedo, seleccionar y utilizar para navegar hacia los experimentos. Los botones HTML debajo del canvas proporcionan una alternativa accesible sin depender del WebGL.

## Experimentos de la página

1. Órbita gravitacional: composición orbital y profundidad.
2. Prisma multidimensional: geometría facetada y reflejos.
3. Materia líquida: formas orgánicas y deformación visual.
4. Campo de energía: partículas Canvas reactivas al puntero y al toque.
5. Producto en suspensión: presentación visual de producto.
6. Tipografía cinética: perspectiva y movimiento tipográfico.
7. Portal de profundidad: planos, perspectiva y transición.
8. Objeto por capas: separación y ensamblaje visual.
9. Secuencia cinematográfica: composición que responde al recorrido.

Los experimentos de tarjeta combinan CSS 3D y Canvas. La bienvenida y el menú espacial son escenas WebGL reales con Three.js. No se presenta una animación CSS como si fuera un modelo 3D físico ni se afirma que todos los experimentos sean modelos GLB.

## Arquitectura

- `index.html`: bienvenida al inicio, navegación, catálogo y cierre.
- `css/laboratorio.css`: sistema visual, responsive, demostraciones, estados activos y movimiento reducido.
- `js/laboratorio.js`: escenas Three.js, menú 3D con raycasting, interacción por puntero, progreso de scroll, partículas, controles y animaciones GSAP opcionales.

### Dependencias externas fijadas

- Three.js `0.180.0` mediante ES module import map.
- GSAP y ScrollTrigger `3.13.0` para animaciones de entrada cuando están disponibles.
- Google Fonts: Manrope, Space Grotesk y DM Mono.

La página es estática y compatible con GitHub Pages; no necesita servidor Node ni proceso de build para publicarse. Las dependencias se cargan desde CDN, por lo que el modo 3D requiere conexión a Internet. Si WebGL no está disponible, el contenido HTML sigue presente y se muestra el aviso de modo ligero.

## Interacciones

- Bienvenida: objeto 3D responde al puntero y al desplazamiento.
- Menú espacial: arrastrar para girar, tocar un nodo para entrar, usar los botones accesibles para navegar y restablecer la vista.
- Tarjetas: controles para activar y reiniciar variaciones visuales; la posición del puntero modifica el foco de luz y el scroll actualiza el progreso local.
- Campo de partículas: responde a mouse y toque.
- Anclas: mantienen el desplazamiento nativo del navegador.

## Personalizar «Bienvenido a tu marca»

Editar en `index.html`:
- El saludo dentro de `#welcome-title`.
- El nombre de marca dentro de `.brand-name`.
- La descripción dentro de `.welcome-description`.

El objeto principal se construye por código en `initWelcome()` dentro de `js/laboratorio.js`. Para cambiar geometría, color, intensidad de luz o escala, ajustar sus parámetros sin reemplazar el texto HTML.

## Skills y referencias aplicadas

Se consultaron las skills existentes de `Mis-Skills`: `animaciones-inmersivas`, `cinematic-scroll-websites`, `awwwards-portfolio-motion`, `menu-3d-realista`, `visual-quality-review`, `mobile-first`, `css-ordenado` y `javascript-modular`. Se añadieron guías especializadas para Three.js/WebGL, GLSL, navegación espacial 3D y auditoría visual.

Referencias técnicas y de implementación:
- [Three.js](https://threejs.org/docs/)
- [GSAP ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/)
- [Open 3D Skills](https://github.com/Moh4696/open-3d-skills) — skills para escenas, scroll films, rigs, vistas explotadas y comprobación de sitios.
- [Threejs Awesome Graphics Agent Skills](https://github.com/scottstts/Threejs-Awesome-Graphics-Agent-Skills)
- [Ringston Three.js + GSAP](https://github.com/yashsarode45/Ringston-Three-JS-GSAP)
- [Scroll 3D Landing](https://github.com/dinukamj/scroll-3d-landing)
- [Fizzi 3D Website](https://github.com/codedalex/Fizzi-3D-Website)

Las referencias se estudian como patrones; no se copian automáticamente sus activos, diseños ni código. Comprobar licencia y atribución antes de reutilizar cualquier recurso de terceros.

## Accesibilidad y rendimiento

- Scroll nativo; no se captura la rueda ni se bloquea la salida de una escena.
- DPR del renderer limitado a 1.5 y render pausado cuando la escena está fuera de pantalla o la pestaña oculta.
- Alternativa de navegación HTML para el menú 3D.
- Interacciones con puntero y toque; controles explícitos para activar estados.
- Se respeta `prefers-reduced-motion` y el contenido textual permanece disponible.
- Las escenas no cargan modelos externos pesados; la geometría principal se genera en el navegador.

## Estado de validación

Cambios guardados en GitHub. La implementación se revisó estáticamente durante la edición. **Pendiente de validación visual en navegador real**: probar selección por raycasting, gestos táctiles en varios dispositivos, errores de consola, red, FPS y recuperación de WebGL antes de considerar la experiencia completamente validada.
