(() => {
  "use strict";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const header = document.querySelector(".floating-header");
  const menu = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".desktop-nav");
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Navegación móvil: se abre con toque y se cierra al elegir una sección.
  menu?.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") !== "true";
    menu.setAttribute("aria-expanded", String(open));
    nav?.classList.toggle("open", open);
    menu.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  });
  nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menu?.setAttribute("aria-expanded", "false");
  }));

  // Cabecera flotante que cambia de presencia al comenzar el recorrido.
  let scrollTick = false;
  window.addEventListener("scroll", () => {
    if (scrollTick) return;
    scrollTick = true;
    requestAnimationFrame(() => {
      header?.classList.toggle("scrolled", window.scrollY > 30);
      scrollTick = false;
    });
  }, { passive: true });

  // Cursor magnético muy sutil, solo en dispositivos con puntero preciso.
  const cursor = document.querySelector(".cursor-dot");
  if (cursor && matchMedia("(pointer:fine)").matches && !reduceMotion.matches) {
    let x = 0, y = 0, raf = 0;
    window.addEventListener("pointermove", event => {
      x = event.clientX; y = event.clientY;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        cursor.style.left = x + "px";
        cursor.style.top = y + "px";
        cursor.style.opacity = "1";
        raf = 0;
      });
    }, { passive: true });
    document.addEventListener("pointerleave", () => cursor.style.opacity = "0");
    document.querySelectorAll("a,button").forEach(el => {
      el.addEventListener("pointerenter", () => cursor.classList.add("is-over"));
      el.addEventListener("pointerleave", () => cursor.classList.remove("is-over"));
    });
  }

  // Coreografía de scroll: entrada, profundidad de galería y titulares.
  if (window.gsap && window.ScrollTrigger && !reduceMotion.matches) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.from(".hero-kicker", { y: 22, opacity: 0, duration: .8, delay: .15, ease: "power3.out" });
    gsap.from(".hero h1", { y: 90, opacity: 0, duration: 1.15, delay: .25, ease: "power4.out" });
    gsap.from(".hero-side-note", { x: 35, opacity: 0, duration: .9, delay: .65, ease: "power3.out" });
    gsap.to(".hero-sticker", { y: -24, rotation: 22, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 } });
    gsap.to(".hero-title-wrap", { yPercent: -16, opacity: .35, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 } });

    gsap.from(".intro-content p", { y: 70, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".intro", start: "top 70%", once: true } });
    gsap.utils.toArray(".project-card").forEach((card, index) => {
      gsap.from(card, { y: 75, opacity: 0, duration: 1, delay: index * .12, ease: "power3.out", scrollTrigger: { trigger: card, start: "top 86%", once: true } });
      const image = card.querySelector("img");
      if (image) gsap.fromTo(image, { scale: 1.13 }, { scale: 1, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: 1 } });
    });
    gsap.from(".statement h2", { y: 75, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".statement", start: "top 70%", once: true } });
    gsap.from(".service-row", { x: 45, opacity: 0, stagger: .12, duration: .8, ease: "power3.out", scrollTrigger: { trigger: ".services-list", start: "top 78%", once: true } });
    gsap.from(".contact h2", { y: 80, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".contact", start: "top 65%", once: true } });
  }

  // Pausar animaciones externas al ocultar la pestaña.
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && window.ScrollTrigger) ScrollTrigger.getAll().forEach(trigger => trigger.disable(false));
    else if (window.ScrollTrigger && !reduceMotion.matches) ScrollTrigger.getAll().forEach(trigger => trigger.enable(false));
  });
})();