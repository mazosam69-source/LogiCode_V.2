(() => {
  "use strict";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const progressBar = document.querySelector("#progress-bar");
  const welcomeTrack = document.querySelector(".welcome-track");
  const welcomeContent = document.querySelector(".welcome-content");
  const welcomeObject = document.querySelector(".welcome-monolith");
  const welcomeProgress = document.querySelector("#welcome-progress");
  const parallax = document.querySelector(".demo-parallax");
  const reveal = document.querySelector(".demo-reveal");
  const scrollObject = document.querySelector(".demo-scrollobject");
  let pending = false;

  const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
  const sectionProgress = (element) => {
    const rect = element.getBoundingClientRect();
    const distance = rect.height - innerHeight;
    return clamp(-rect.top / Math.max(1, distance));
  };
  function updateScroll() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => {
      pending = false;
      const maxScroll = document.documentElement.scrollHeight - innerHeight;
      if (progressBar) progressBar.style.width = (maxScroll > 0 ? scrollY / maxScroll * 100 : 0) + "%";
      if (welcomeTrack) {
        const p = sectionProgress(welcomeTrack);
        if (welcomeProgress) welcomeProgress.textContent = String(Math.round(p * 100)).padStart(2, "0") + "%";
        if (!reduce) {
          if (welcomeContent) {
            welcomeContent.style.opacity = String(clamp(p * 5) * clamp((1 - p) * 5));
            welcomeContent.style.transform = `translate3d(0,${(1-p)*38-12}px,0) scale(${.94 + p*.06})`;
            welcomeContent.style.filter = `blur(${Math.max(0, (1-clamp(p*5))*8)}px)`;
          }
          if (welcomeObject) {
            welcomeObject.style.transform = `translateY(-50%) rotateY(${-24 + p*42}deg) rotateX(${5 + p*18}deg) translate3d(0,${Math.sin(p*Math.PI*2)*45}px,0) scale(${.72 + p*.42})`;
            welcomeObject.style.opacity = String(.3 + .7 * Math.sin(p*Math.PI));
          }
        }
      }
      if (parallax) {
        const p = sectionProgress(parallax);
        parallax.style.setProperty("--scroll-progress", p.toFixed(3));
        const scene = parallax.querySelector(".parallax-scene");
        if (scene && !reduce) scene.style.transform = `translateY(${(p-.5)*-18}px) scale(${1.03+p*.05})`;
      }
      if (reveal) {
        const p = sectionProgress(reveal);
        const art = reveal.querySelector(".reveal-art");
        if (art && !reduce) art.style.clipPath = `inset(0 ${Math.round((1-p)*100)}% 0 0)`;
      }
      if (scrollObject) {
        const p = sectionProgress(scrollObject);
        const object = scrollObject.querySelector(".scroll-object");
        if (object && !reduce) object.style.transform = `rotateX(${p*270-35}deg) rotateY(${p*540}deg) scale(${.65+p*.65}) translateY(${Math.sin(p*Math.PI)*-25}px)`;
      }
      // Cada tarjeta tiene su propio tramo de recorrido: la escena gana profundidad al entrar y salir.
      const depthAngles = {orbita:28,cubo:18,glass:10,parallax:7,product:20,type:8,liquid:22,tilt:12,particles:8,reveal:5,tunnel:12,scrollobject:16};
      document.querySelectorAll(".effect-card").forEach(card => {
        const r = card.getBoundingClientRect();
        const p = clamp((innerHeight - r.top) / (innerHeight + r.height));
        card.style.setProperty("--card-progress", p.toFixed(3));
        card.style.setProperty("--card-tilt", ((p-.5)*(depthAngles[card.dataset.effect]||10)).toFixed(2)+"deg");
        card.style.setProperty("--card-depth", (p*8).toFixed(2)+"px");
      });
    });
  }
  addEventListener("scroll", updateScroll, {passive:true});
  addEventListener("resize", updateScroll, {passive:true});
  updateScroll();

  // Entrada de tarjetas: se anima una sola vez y no oculta el contenido si no hay JS.
  const cards = document.querySelectorAll(".effect-card");
  if (!reduce && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("card-visible");
          observer.unobserve(entry.target);
        }
      });
    }, {threshold:.08});
    cards.forEach(card => { card.classList.add("card-enter"); observer.observe(card); });
  } else cards.forEach(card => card.classList.add("card-visible"));

  // INTERACTION LAB / FLOATING CURSOR
  // Controles reales por tarjeta: cada demo puede activarse y reiniciarse con ratón, toque o teclado.
  const actionLabels = {
    orbita:"CAMBIAR ÓRBITA", cubo:"ROTAR EL PRISMA", glass:"ACTIVAR REFLEJOS",
    parallax:"CAMBIAR PERSPECTIVA", product:"GIRAR PRODUCTO", type:"REVELAR TEXTO",
    liquid:"MUTAR GEOMETRÍA", tilt:"AMPLIAR PROFUNDIDAD", particles:"PULSAR ENERGÍA",
    reveal:"ABRIR MÁSCARA", tunnel:"ENTRAR AL PORTAL", scrollobject:"CAMBIAR ÓRBITA"
  };
  cards.forEach(card => {
    const demo = card.querySelector(".demo");
    if (!demo) return;
    const action = document.createElement("button");
    action.type = "button";
    action.className = "demo-action";
    action.textContent = actionLabels[card.dataset.effect] || "INTERACTUAR";
    action.setAttribute("aria-pressed", "false");
    action.setAttribute("aria-label", action.textContent);
    demo.append(action);
    action.addEventListener("click", () => {
      const active = demo.classList.toggle("is-engaged");
      action.setAttribute("aria-pressed", String(active));
      action.textContent = active ? "REINICIAR ↺" : actionLabels[card.dataset.effect];
      action.setAttribute("aria-label", action.textContent);
      demo.classList.remove("tap-flash");
      void demo.offsetWidth;
      demo.classList.add("tap-flash");
    });
    // En pantallas táctiles, tocar la escena también deja una respuesta visual.
    demo.addEventListener("pointerdown", event => {
      if (event.target.closest(".demo-action")) return;
      demo.style.setProperty("--touch-x", ((event.clientX-demo.getBoundingClientRect().left)/demo.clientWidth*100)+"%");
      demo.style.setProperty("--touch-y", ((event.clientY-demo.getBoundingClientRect().top)/demo.clientHeight*100)+"%");
      demo.classList.add("tap-flash");
    }, {passive:true});
    demo.addEventListener("animationend", event => {
      if (event.animationName === "demoTapFlash") demo.classList.remove("tap-flash");
    });
  });

  // Cursor flotante con seguimiento suave, etiqueta contextual y pulso al hacer clic.
  if (finePointer && !reduce) {
    const cursor = document.createElement("div");
    cursor.className = "floating-cursor";
    cursor.setAttribute("aria-hidden", "true");
    cursor.innerHTML = '<span class="cursor-core"></span><span class="cursor-label">EXPLORE</span>';
    document.body.append(cursor);
    let cx = innerWidth/2, cy = innerHeight/2, tx = cx, ty = cy, cursorFrame = 0;
    const moveCursor = () => {
      cx += (tx-cx)*.18; cy += (ty-cy)*.18;
      cursor.style.transform = `translate3d(${cx}px,${cy}px,0)`;
      if (Math.abs(tx-cx)+Math.abs(ty-cy)>.2) cursorFrame=requestAnimationFrame(moveCursor);
      else cursorFrame=0;
    };
    addEventListener("pointermove", event => {
      tx=event.clientX; ty=event.clientY;
      if (!cursorFrame) cursorFrame=requestAnimationFrame(moveCursor);
      const target=event.target.closest("a,button,.demo,.welcome-stage");
      cursor.classList.toggle("is-over",!!target);
      const label=target?.classList.contains("demo")?"DRAG / TAP":target?.tagName==="BUTTON"?"ACTIVATE":target?.tagName==="A"?"OPEN":"EXPLORE";
      cursor.querySelector(".cursor-label").textContent=label;
    }, {passive:true});
    addEventListener("pointerdown",()=>cursor.classList.add("is-pressed"));
    addEventListener("pointerup",()=>cursor.classList.remove("is-pressed"));
    addEventListener("blur",()=>{cursor.classList.remove("is-over","is-pressed");});
  }

  // Tarjeta 3D reactiva al puntero, sin exigir hover en pantallas táctiles.
  if (finePointer && !reduce) {
    const demo = document.querySelector(".demo-tilt");
    const card = demo?.querySelector(".tilt-card");
    if (demo && card) {
      demo.addEventListener("pointermove", event => {
        const r = demo.getBoundingClientRect();
        const x = (event.clientX-r.left)/r.width-.5;
        const y = (event.clientY-r.top)/r.height-.5;
        card.style.transform = `perspective(700px) rotateX(${-y*24}deg) rotateY(${x*28}deg) translateZ(15px)`;
        card.style.background = `radial-gradient(circle at ${(x+.5)*100}% ${(y+.5)*100}%,#7286c9,#151d3b 72%)`;
      });
      demo.addEventListener("pointerleave", () => {
        card.style.transform = "";
        card.style.background = "";
      });
    }
    const hero = document.querySelector(".opening-object");
    if (hero) hero.addEventListener("pointermove", event => {
      const r = hero.getBoundingClientRect();
      const x = (event.clientX-r.left)/r.width-.5;
      const y = (event.clientY-r.top)/r.height-.5;
      hero.style.transform = `rotateY(${x*9}deg) rotateX(${-y*9}deg)`;
    });
    if (hero) hero.addEventListener("pointerleave", () => hero.style.transform = "");
  }

  // Campo Canvas con densidad limitada y pausa fuera de pantalla.
  const canvas = document.querySelector("#particle-demo");
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext("2d");
    let width = 0, height = 0, points = [], frame = 0, visible = false;
    const pointer = {x:-999,y:-999};
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    function resize() {
      const r = canvas.getBoundingClientRect();
      width = r.width; height = r.height;
      canvas.width = Math.max(1, Math.round(width*dpr));
      canvas.height = Math.max(1, Math.round(height*dpr));
      ctx.setTransform(dpr,0,0,dpr,0,0);
      const count = Math.min(65, Math.max(25, Math.round(width/9)));
      points = Array.from({length:count},()=>({x:Math.random()*width,y:Math.random()*height,vx:(Math.random()-.5)*.45,vy:(Math.random()-.5)*.45}));
    }
    function draw() {
      frame = 0;
      if (!visible || document.hidden || reduce) return;
      ctx.clearRect(0,0,width,height);
      points.forEach((p,i)=>{
        p.x+=p.vx;p.y+=p.vy;
        if(p.x<0||p.x>width)p.vx*=-1;
        if(p.y<0||p.y>height)p.vy*=-1;
        const dx=p.x-pointer.x,dy=p.y-pointer.y,distance=Math.hypot(dx,dy);
        if(distance<110&&distance>0){p.vx+=dx/distance*.012;p.vy+=dy/distance*.012;}
        ctx.beginPath();ctx.arc(p.x,p.y,1.6,0,Math.PI*2);ctx.fillStyle="#a7edff";ctx.fill();
        for(let j=i+1;j<points.length;j++){
          const q=points[j],d=Math.hypot(p.x-q.x,p.y-q.y);
          if(d<100){ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.strokeStyle=`rgba(121,211,255,${(1-d/100)*.24})`;ctx.lineWidth=.7;ctx.stroke();}
        }
      });
      frame=requestAnimationFrame(draw);
    }
    function start(){if(visible&&!document.hidden&&!reduce&&!frame)frame=requestAnimationFrame(draw);}
    function stop(){if(frame){cancelAnimationFrame(frame);frame=0;}}
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;visible?start():stop();});
    observer.observe(canvas);
    canvas.addEventListener("pointermove",e=>{const r=canvas.getBoundingClientRect();pointer.x=e.clientX-r.left;pointer.y=e.clientY-r.top;},{passive:true});
    canvas.addEventListener("pointerleave",()=>{pointer.x=-999;pointer.y=-999;});
    new ResizeObserver(resize).observe(canvas);
    document.addEventListener("visibilitychange",()=>document.hidden?stop():start());
    resize();start();
  }
  // Navegación de anclas con cierre visual limpio; no secuestra el scroll nativo.
  document.querySelectorAll('a[href^="#"]').forEach(link=>{
    link.addEventListener("click",event=>{
      const target=document.querySelector(link.getAttribute("href"));
      if(!target)return;
      event.preventDefault();
      target.scrollIntoView({behavior:reduce?"auto":"smooth",block:"start"});
    });
  });
})();