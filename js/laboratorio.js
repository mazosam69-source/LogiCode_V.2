(() => {
  "use strict";
  const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const punteroFino = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  // Progreso global de lectura.
  const barra = document.querySelector("#progress-bar");
  let marcoScroll = 0;
  function actualizarScroll() {
    if (marcoScroll) return;
    marcoScroll = requestAnimationFrame(() => {
      marcoScroll = 0;
      const recorrido = document.documentElement.scrollHeight - innerHeight;
      if (barra) barra.style.width = (recorrido > 0 ? scrollY / recorrido * 100 : 0) + "%";
      const escena = document.querySelector(".cinema");
      if (escena) {
        const caja = escena.getBoundingClientRect();
        const tramo = escena.offsetHeight - innerHeight;
        const progreso = Math.min(1, Math.max(0, -caja.top / Math.max(1, tramo)));
        const objeto = document.querySelector(".cinema-object");
        const anillos = document.querySelectorAll(".cinema-ring");
        const contador = document.querySelector("#scene-progress");
        if (contador) contador.textContent = String(Math.round(progreso * 100)).padStart(2, "0");
        if (!reducirMovimiento && objeto) {
          objeto.style.transform = `translate(-50%,-50%) rotate(${progreso * 360}deg) scale(${1 + Math.sin(progreso * Math.PI) * .48}) translateY(${Math.sin(progreso * Math.PI * 2) * 65}px)`;
          anillos.forEach((anillo, i) => {
            anillo.style.rotate = `${progreso * (i ? -140 : 220)}deg`;
            anillo.style.scale = String(1 + progreso * (i ? .25 : -.12));
          });
        }
      }
    });
  }
  addEventListener("scroll", actualizarScroll, { passive: true });
  actualizarScroll();

  // Campo de partículas Canvas: una sola animación por lienzo y se pausa fuera de pantalla.
  function iniciarParticulas(canvas, cantidad = 48) {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let ancho = 0, alto = 0, puntos = [], raf = 0, visible = true;
    const raton = { x: -1000, y: -1000 };
    const escala = Math.min(devicePixelRatio || 1, 1.5);
    function medir() {
      const caja = canvas.getBoundingClientRect();
      ancho = caja.width; alto = caja.height;
      canvas.width = Math.max(1, Math.floor(ancho * escala));
      canvas.height = Math.max(1, Math.floor(alto * escala));
      ctx.setTransform(escala, 0, 0, escala, 0, 0);
      puntos = Array.from({ length: cantidad }, () => ({
        x: Math.random() * ancho, y: Math.random() * alto,
        vx: (Math.random() - .5) * .34, vy: (Math.random() - .5) * .34,
        r: Math.random() * 1.5 + .5
      }));
    }
    function dibujar() {
      raf = 0;
      if (!visible || document.hidden || reducirMovimiento) return;
      ctx.clearRect(0, 0, ancho, alto);
      for (let i = 0; i < puntos.length; i++) {
        const p = puntos[i];
        const dx = p.x - raton.x, dy = p.y - raton.y;
        const distancia = Math.hypot(dx, dy);
        if (distancia < 105 && distancia > 0) {
          p.vx += dx / distancia * .012;
          p.vy += dy / distancia * .012;
        }
        p.x += p.vx; p.y += p.vy;
        p.vx *= .995; p.vy *= .995;
        if (p.x < 0 || p.x > ancho) p.vx *= -1;
        if (p.y < 0 || p.y > alto) p.vy *= -1;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(151,220,255,.7)"; ctx.fill();
        for (let j = i + 1; j < puntos.length; j++) {
          const q = puntos[j], d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 95) {
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(111,190,255,${(1 - d / 95) * .19})`;
            ctx.lineWidth = .7; ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(dibujar);
    }
    const observador = new IntersectionObserver(([entrada]) => {
      visible = entrada.isIntersecting;
      if (visible && !reducirMovimiento && !raf) raf = requestAnimationFrame(dibujar);
      if (!visible && raf) { cancelAnimationFrame(raf); raf = 0; }
    });
    observador.observe(canvas);
    canvas.addEventListener("pointermove", e => {
      const caja = canvas.getBoundingClientRect();
      raton.x = e.clientX - caja.left; raton.y = e.clientY - caja.top;
    }, { passive: true });
    canvas.addEventListener("pointerleave", () => { raton.x = -1000; raton.y = -1000; });
    if ("ResizeObserver" in window) new ResizeObserver(medir).observe(canvas);
    else addEventListener("resize", medir, { passive: true });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && raf) { cancelAnimationFrame(raf); raf = 0; }
      else if (!document.hidden && visible && !reducirMovimiento && !raf) raf = requestAnimationFrame(dibujar);
    });
    medir();
    if (!reducirMovimiento) raf = requestAnimationFrame(dibujar);
  }
  const campo = document.querySelector("#particle-field");
  if (campo) iniciarParticulas(campo, innerWidth < 650 ? 35 : 72);
  document.querySelectorAll(".card-particles").forEach(canvas => iniciarParticulas(canvas, 34));

  // Tilt con coordenadas locales: no reemplaza otras transformaciones del contenedor.
  if (punteroFino && !reducirMovimiento) {
    document.querySelectorAll(".preview-tilt").forEach(preview => {
      const tarjeta = preview.querySelector(".tilt-demo");
      preview.addEventListener("pointermove", e => {
        const r = preview.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5;
        const y = (e.clientY - r.top) / r.height - .5;
        tarjeta.style.transform = `perspective(650px) rotateX(${-y * 22}deg) rotateY(${x * 26}deg) translateZ(12px)`;
      });
      preview.addEventListener("pointerleave", () => {
        tarjeta.style.transform = "perspective(650px) rotateX(0) rotateY(0)";
      });
    });
    document.querySelectorAll(".magnetic").forEach(elemento => {
      elemento.addEventListener("pointermove", e => {
        const r = elemento.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        elemento.style.transform = `translate3d(${x * .16}px,${y * .2}px,0)`;
      });
      elemento.addEventListener("pointerleave", () => { elemento.style.transform = ""; });
    });
    const arte = document.querySelector(".hero-art");
    if (arte) arte.addEventListener("pointermove", e => {
      const r = arte.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5;
      const y = (e.clientY - r.top) / r.height - .5;
      arte.style.transform = `rotateY(${x * 9}deg) rotateX(${-y * 9}deg)`;
    });
    if (arte) arte.addEventListener("pointerleave", () => { arte.style.transform = ""; });
  }

  // Filtros combinables con búsqueda.
  const filtros = [...document.querySelectorAll(".filter")];
  const tarjetas = [...document.querySelectorAll(".effect-card")];
  const busqueda = document.querySelector("#effect-search");
  const vacio = document.querySelector("#empty-state");
  let categoriaActiva = "all";
  function filtrar() {
    const termino = (busqueda?.value || "").trim().toLocaleLowerCase("es");
    let visibles = 0;
    tarjetas.forEach(tarjeta => {
      const coincideCategoria = categoriaActiva === "all" || tarjeta.dataset.category === categoriaActiva;
      const coincideTexto = tarjeta.dataset.name.includes(termino) || tarjeta.textContent.toLocaleLowerCase("es").includes(termino);
      const mostrar = coincideCategoria && coincideTexto;
      tarjeta.hidden = !mostrar;
      if (mostrar) visibles++;
    });
    if (vacio) vacio.hidden = visibles !== 0;
  }
  filtros.forEach(boton => boton.addEventListener("click", () => {
    categoriaActiva = boton.dataset.filter;
    filtros.forEach(f => {
      const activo = f === boton;
      f.classList.toggle("active", activo);
      f.setAttribute("aria-pressed", String(activo));
    });
    filtrar();
  }));
  busqueda?.addEventListener("input", filtrar);

  // Código fuente breve y autónomo para copiar y adaptar.
  const fragmentos = {
    orbit: { titulo: "Órbita gravitacional", descripcion: "Un núcleo esférico y tres anillos con planos distintos. El movimiento se puede adaptar a un objeto real.", codigo: `.escena { perspective: 900px; transform-style: preserve-3d; }\n.esfera {\n  width: 180px; aspect-ratio: 1; border-radius: 50%;\n  background: radial-gradient(circle at 30% 25%, #efffff, #62cde7 12%, #5358b6 42%, #10172f 75%);\n  box-shadow: inset -22px -26px 40px #06091b, 0 0 55px #5969ed66;\n  animation: flotar 6s ease-in-out infinite;\n}\n.orbita { position: absolute; width: 280px; height: 90px; border: 1px solid #7deaff88; border-radius: 50%; transform: rotateX(68deg); animation: girar 18s linear infinite; }\n@keyframes flotar { 50% { translate: 0 -12px; rotate: 5deg; } }\n@keyframes girar { to { rotate: 360deg; } }` },
    depth: { titulo: "Capas de profundidad", descripcion: "Tres planos con desplazamientos diferentes. Cambia las variables según el recorrido de scroll.", codigo: `.escena { position: relative; perspective: 900px; overflow: hidden; }\n.capa { position: absolute; inset: 12%; transition: transform .2s linear; }\n.capa--fondo { transform: translateZ(-120px) scale(1.25); }\n.capa--medio { transform: translateZ(-40px) scale(1.08); }\n.capa--frente { transform: translateZ(35px); }\n/* Actualiza --avance con el progreso de scroll */\n.capa--fondo { translate: 0 calc(var(--avance, 0) * -30px); }\n.capa--frente { translate: 0 calc(var(--avance, 0) * 24px); }` },
    type: { titulo: "Tipografía cinética", descripcion: "Una animación tipográfica sencilla que funciona sin imágenes ni dependencias.", codigo: `.titular { font-size: clamp(4rem, 12vw, 10rem); font-weight: 800; letter-spacing: -.1em; animation: pulso 3s ease-in-out infinite; }\n.titular span { color: #66e7ed; }\n@keyframes pulso {\n  0%, 100% { transform: scale(1); letter-spacing: -.1em; }\n  50% { transform: scale(1.045); letter-spacing: -.065em; }\n}\n@media (prefers-reduced-motion: reduce) { .titular { animation: none; } }` },
    tilt: { titulo: "Tarjeta con tilt 3D", descripcion: "JavaScript calcula la inclinación a partir de la posición local del puntero. En móvil se conserva una inclinación estática.", codigo: `const tarjeta = document.querySelector(".tarjeta");\ntarjeta.addEventListener("pointermove", (evento) => {\n  const caja = tarjeta.getBoundingClientRect();\n  const x = (evento.clientX - caja.left) / caja.width - .5;\n  const y = (evento.clientY - caja.top) / caja.height - .5;\n  tarjeta.style.transform = \`perspective(700px) rotateX(\${-y * 18}deg) rotateY(\${x * 22}deg)\`;\n});\ntarjeta.addEventListener("pointerleave", () => { tarjeta.style.transform = ""; });` },
    particles: { titulo: "Campo de partículas", descripcion: "Base mínima de Canvas para puntos animados. Se puede ampliar con conexiones y repulsión del cursor.", codigo: `const canvas = document.querySelector("canvas");\nconst ctx = canvas.getContext("2d");\nconst puntos = Array.from({ length: 60 }, () => ({\n  x: Math.random() * canvas.width, y: Math.random() * canvas.height,\n  vx: (Math.random() - .5) * .5, vy: (Math.random() - .5) * .5\n}));\nfunction dibujar() {\n  ctx.clearRect(0, 0, canvas.width, canvas.height);\n  puntos.forEach(p => {\n    p.x += p.vx; p.y += p.vy;\n    if (p.x < 0 || p.x > canvas.width) p.vx *= -1;\n    if (p.y < 0 || p.y > canvas.height) p.vy *= -1;\n    ctx.beginPath(); ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);\n    ctx.fillStyle = "#9bdcff"; ctx.fill();\n  });\n  requestAnimationFrame(dibujar);\n}\ndibujar();` },
    magnetic: { titulo: "Botón magnético", descripcion: "Desplaza el botón hacia el puntero solo en dispositivos con hover y puntero fino.", codigo: `const boton = document.querySelector(".magnetico");\nconst punteroFino = matchMedia("(hover: hover) and (pointer: fine)").matches;\nif (punteroFino) {\n  boton.addEventListener("pointermove", e => {\n    const r = boton.getBoundingClientRect();\n    const x = e.clientX - r.left - r.width / 2;\n    const y = e.clientY - r.top - r.height / 2;\n    boton.style.transform = \`translate(\${x * .15}px, \${y * .18}px)\`;\n  });\n  boton.addEventListener("pointerleave", () => boton.style.transform = "");\n}` },
    reveal: { titulo: "Máscara expansiva", descripcion: "Clip-path revela una pieza visual. Para una secuencia de scroll, vincula el progreso a una custom property.", codigo: `.revelado { clip-path: inset(0 100% 0 0); animation: abrir 1.2s cubic-bezier(.7,0,.2,1) forwards; }\n@keyframes abrir { to { clip-path: inset(0 0 0 0); } }\n/* Alternativa vinculada al scroll, en navegadores compatibles */\n@supports (animation-timeline: view()) {\n  .revelado { animation-timeline: view(); animation-range: entry 0% cover 45%; }\n}\n@media (prefers-reduced-motion: reduce) { .revelado { clip-path: none; animation: none; } }` },
    waves: { titulo: "Ondas de luz", descripcion: "Capas elípticas desenfocadas que generan una sensación de flujo.", codigo: `.onda { position: absolute; width: 140%; height: 70%; border: 2px solid #66e7ed77; border-radius: 45%; filter: blur(1px); animation: flujo 8s ease-in-out infinite; }\n.onda:nth-child(2) { border-color: #9c72ff99; animation-delay: -2s; }\n@keyframes flujo {\n  0%, 100% { translate: -3% 0; scale: 1; }\n  50% { translate: 3% -8%; scale: 1.1; }\n}\n@media (prefers-reduced-motion: reduce) { .onda { animation: none; } }` },
    cubes: { titulo: "Prismas en suspensión", descripcion: "Caras 3D creadas con transformaciones CSS. Cada cara debe compartir un origen y conservar preserve-3d.", codigo: `.cubo { position: relative; width: 100px; height: 100px; transform-style: preserve-3d; animation: giro 12s linear infinite; }\n.cara { position: absolute; inset: 0; border: 1px solid #8deeff88; background: #4d7bca22; }\n.frente { transform: translateZ(50px); }\n.derecha { transform: rotateY(90deg) translateZ(50px); }\n.arriba { transform: rotateX(90deg) translateZ(50px); }\n@keyframes giro { to { transform: rotateX(335deg) rotateY(395deg); } }` }
  };
  const dialogo = document.querySelector("#code-dialog");
  const tituloDialogo = document.querySelector("#dialog-title");
  const descripcionDialogo = document.querySelector("#dialog-description");
  const codigo = document.querySelector("#code-content");
  let codigoActual = "";
  document.querySelectorAll(".code-trigger").forEach(boton => boton.addEventListener("click", () => {
    const fragmento = fragmentos[boton.dataset.code];
    if (!fragmento || !dialogo) return;
    tituloDialogo.textContent = fragmento.titulo;
    descripcionDialogo.textContent = fragmento.descripcion;
    codigoActual = fragmento.codigo;
    codigo.textContent = codigoActual;
    if (typeof dialogo.showModal === "function") dialogo.showModal();
    else dialogo.setAttribute("open", "");
  }));
  const cerrar = () => { if (dialogo?.open) dialogo.close(); else dialogo?.removeAttribute("open"); };
  document.querySelector("#dialog-close")?.addEventListener("click", cerrar);
  dialogo?.addEventListener("click", e => { if (e.target === dialogo) cerrar(); });
  document.querySelector("#copy-code")?.addEventListener("click", async e => {
    const boton = e.currentTarget;
    try {
      await navigator.clipboard.writeText(codigoActual);
      boton.textContent = "Copiado ✓";
      setTimeout(() => { boton.textContent = "Copiar código ↗"; }, 1600);
    } catch {
      const rango = document.createRange();
      rango.selectNodeContents(codigo);
      const seleccion = getSelection();
      seleccion.removeAllRanges(); seleccion.addRange(rango);
      boton.textContent = "Selecciona y copia";
    }
  });

  // Reveal de entrada sin ocultar el contenido si JavaScript o movimiento están desactivados.
  if (!reducirMovimiento && "IntersectionObserver" in window) {
    const observador = new IntersectionObserver(entradas => {
      entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("is-visible");
          observador.unobserve(entrada.target);
        }
      });
    }, { threshold: .12 });
    document.querySelectorAll(".effect-card,.manifesto,.intro-strip").forEach(elemento => {
      elemento.classList.add("will-reveal");
      observador.observe(elemento);
    });
  }
})();