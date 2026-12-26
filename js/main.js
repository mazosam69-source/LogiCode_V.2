(() => {
  "use strict";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".site-header nav");
  menuButton?.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") !== "true";
    menuButton.setAttribute("aria-expanded", String(open));
    navigation?.classList.toggle("open", open);
  });
  navigation?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
  }));
  document.getElementById("year").textContent = new Date().getFullYear();

  const orbit = document.querySelector(".orbit-stage");
  const orbitCards = [...document.querySelectorAll(".orbit-card")];
  if (!reduceMotion && orbit && window.matchMedia("(pointer:fine)").matches) {
    orbit.addEventListener("pointermove", event => {
      const bounds = orbit.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - .5;
      const y = (event.clientY - bounds.top) / bounds.height - .5;
      orbitCards.forEach((card, index) => {
        card.style.translate = `${x * (index % 2 ? -13 : 13)}px ${y * 12}px`;
      });
    });
    orbit.addEventListener("pointerleave", () => orbitCards.forEach(card => card.style.translate = ""));
  }

  if (window.gsap && window.ScrollTrigger && !reduceMotion) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.from(".hero-copy > *", {y: 35, opacity: 0, duration: .9, stagger: .12, ease: "power3.out", delay: .15});
    gsap.to(".orbit-stage", {yPercent: 12, scale: .82, opacity: .35, ease: "none", scrollTrigger: {trigger: ".hero", start: "top top", end: "bottom top", scrub: 1}});
    gsap.to(".orbit-card", {scale: .78, rotateZ: 0, ease: "none", stagger: .04, scrollTrigger: {trigger: ".hero", start: "center top", end: "bottom top", scrub: 1}});
    gsap.utils.toArray(".section-kicker,.intro-grid,.project-feature,.services-heading,.service-list article,.computer-copy,.contact-inner").forEach((element, index) => {
      gsap.from(element, {y: 42, opacity: 0, duration: .85, ease: "power3.out", scrollTrigger: {trigger: element, start: "top 86%", once: true}});
    });
    gsap.from(".project-visual", {clipPath: "inset(12% 12% 12% 12% round 5px)", duration: 1.2, ease: "power3.out", scrollTrigger: {trigger: ".project-feature", start: "top 75%", once: true}});
  } else {
    document.querySelectorAll(".reveal").forEach(el => el.classList.add("is-visible"));
  }
  initComputer();
})();

function initComputer() {
  const canvas = document.getElementById("computer-canvas");
  const host = canvas?.parentElement;
  if (!canvas || !host || !window.THREE) {
    if (host) host.classList.add("computer-fallback");
    return;
  }
  const THREE = window.THREE;
  let renderer, scene, camera, computer, frame = 0, dragging = false, lastX = 0, lastY = 0;
  try {
    renderer = new THREE.WebGLRenderer({canvas, alpha:true, antialias:true, powerPreference:"low-power"});
  } catch (error) {
    host.classList.add("computer-fallback");
    console.warn("WebGL no está disponible; se conserva el contenido de la sección.", error);
    return;
  }
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(34, 1, .1, 100);
  camera.position.set(0, 2.5, 11.5);
  camera.lookAt(0, .3, 0);
  scene.add(new THREE.HemisphereLight(0xe7edff, 0x4b4c55, 2));
  const key = new THREE.DirectionalLight(0xffffff, 3.1); key.position.set(-4, 7, 6); scene.add(key);
  const blueLight = new THREE.PointLight(0x164bdf, 22, 14); blueLight.position.set(3, 2, 4); scene.add(blueLight);
  computer = new THREE.Group(); scene.add(computer);
  const shell = new THREE.MeshStandardMaterial({color:0xd8d0bd, roughness:.42, metalness:.18});
  const dark = new THREE.MeshStandardMaterial({color:0x333944, roughness:.35, metalness:.3});
  const screen = new THREE.MeshStandardMaterial({color:0x164bdf, emissive:0x082b91, emissiveIntensity:.6, roughness:.25});
  const white = new THREE.MeshStandardMaterial({color:0xf2eee4, roughness:.55});
  function block(w,h,d,mat,x,y,z, bevel=0) {
    const geo = new THREE.BoxGeometry(w,h,d);
    const mesh = new THREE.Mesh(geo,mat); mesh.position.set(x,y,z); computer.add(mesh); return mesh;
  }
  // Retro monitor: body, bezel, glowing display, stand and base.
  block(4.1,2.75,.48,shell,0,1.45,0);
  block(3.62,2.25,.08,dark,0,1.49,.27);
  block(3.38,2.01,.035,screen,0,1.51,.325);
  block(1.05,.25,.42,shell,0,-.05,-.02);
  block(2.1,.18,1.05,shell,0,-.27,.05);
  // Screen highlights and interface lines.
  const lineMat = new THREE.MeshBasicMaterial({color:0xa9c4ff});
  for(let i=0;i<4;i++) block(1.55-i*.18,.035,.012,lineMat,-.55,2.1-i*.22,.35);
  block(.9,.07,.012,new THREE.MeshBasicMaterial({color:0xffffff}),.62,.95,.35);
  // Keyboard and individual keys.
  block(3.65,.18,1.22,shell,0,-1.1,1.35);
  const keyMat = new THREE.MeshStandardMaterial({color:0x5b6270,roughness:.55});
  for(let row=0;row<4;row++) for(let col=0;col<13;col++) {
    const k=block(.19,.055,.17,keyMat,-1.48+col*.245,-.985, .91+row*.25);
    k.position.y += Math.sin(col*.4+row)*.008;
  }
  // Mouse.
  const mouse = new THREE.Mesh(new THREE.SphereGeometry(.25,24,16),shell);
  mouse.scale.set(.8,.55,1.35); mouse.position.set(2.35,-1.04,1.45); computer.add(mouse);
  block(.035,.012,.18,dark,2.35,-.9,1.35);
  // Subtle floating platform and light ring.
  const platform = new THREE.Mesh(new THREE.CylinderGeometry(3.25,3.25,.045,80),new THREE.MeshBasicMaterial({color:0x7898ff,transparent:true,opacity:.22}));
  platform.position.y=-1.72; computer.add(platform);
  computer.rotation.y=-.32; computer.rotation.x=-.08;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.6));
  renderer.shadowMap.enabled=true;
  const resize = () => {
    const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;
    camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);
  };
  const observer = new ResizeObserver(resize); observer.observe(host); resize();
  const draw = () => {
    frame=requestAnimationFrame(draw);
    if(!dragging && !reduceMotionSafe()) computer.rotation.y += .0018;
    renderer.render(scene,camera);
  };
  function reduceMotionSafe(){return window.matchMedia("(prefers-reduced-motion: reduce)").matches}
  draw();
  canvas.addEventListener("pointerdown",e=>{dragging=true;lastX=e.clientX;lastY=e.clientY;canvas.setPointerCapture(e.pointerId)});
  canvas.addEventListener("pointermove",e=>{if(!dragging)return;computer.rotation.y+=(e.clientX-lastX)*.009;computer.rotation.x=Math.max(-.45,Math.min(.3,computer.rotation.x+(e.clientY-lastY)*.006));lastX=e.clientX;lastY=e.clientY});
  const stop=()=>{dragging=false};canvas.addEventListener("pointerup",stop);canvas.addEventListener("pointercancel",stop);
  document.addEventListener("visibilitychange",()=>{if(document.hidden)cancelAnimationFrame(frame);else draw()});
}
