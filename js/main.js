(() => {
  "use strict";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const coarse = window.matchMedia("(pointer:coarse)").matches;
  const header = document.querySelector(".floating-header");
  const menu = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".desktop-nav");
  const cursor = document.querySelector(".cursor-dot");
  const progress = document.querySelector(".scroll-progress span");
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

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

  let scrollQueued = false;
  const updateHeader = () => {
    header?.classList.toggle("scrolled", window.scrollY > 30);
    scrollQueued = false;
  };
  window.addEventListener("scroll", () => {
    if (scrollQueued) return;
    scrollQueued = true;
    requestAnimationFrame(updateHeader);
  }, { passive:true });

  if (cursor && !coarse && !reduceMotion.matches) {
    let cx=0, cy=0, cursorRaf=0;
    window.addEventListener("pointermove", event => {
      cx=event.clientX; cy=event.clientY;
      if(cursorRaf) return;
      cursorRaf=requestAnimationFrame(()=>{
        cursor.style.left=cx+"px"; cursor.style.top=cy+"px";
        cursor.style.opacity="1"; cursorRaf=0;
      });
    },{passive:true});
    document.addEventListener("pointerleave",()=>cursor.style.opacity="0");
    document.querySelectorAll("a,button").forEach(el=>{
      el.addEventListener("pointerenter",()=>cursor.classList.add("is-over"));
      el.addEventListener("pointerleave",()=>cursor.classList.remove("is-over"));
    });
  }

  if (!window.gsap || !window.ScrollTrigger) {
    document.documentElement.classList.add("motion-fallback");
    return;
  }
  gsap.registerPlugin(ScrollTrigger);
  gsap.config({ nullTargetWarn:false });
  const mm=gsap.matchMedia();

  if (!reduceMotion.matches) {
    const intro=gsap.timeline({defaults:{ease:"power4.out"}});
    intro.from(".floating-header",{y:-35,opacity:0,duration:.85})
      .from(".hero-topline span",{y:16,opacity:0,stagger:.1,duration:.6},"-=.48")
      .from(".hero-kicker",{y:28,opacity:0,duration:.75},"-=.3")
      .from(".hero h1",{y:105,opacity:0,rotateX:-16,transformOrigin:"50% 100%",duration:1.2},"-=.48")
      .from(".hero-side-note",{x:35,opacity:0,duration:.75},"-=.75")
      .from(".hero-sticker",{scale:0,rotation:-40,duration:.8,ease:"back.out(1.8)"},"-=.7")
      .from(".orbit-core",{scale:.25,opacity:0,duration:1.15,ease:"elastic.out(1,.65)"},"-=1")
      .from(".orbit-node",{scale:0,opacity:0,stagger:.12,duration:.65,ease:"back.out(1.7)"},"-=.8")
      .from(".orbit",{scale:.65,opacity:0,stagger:.12,duration:1},"-=1");

    gsap.to(".hero-visual",{yPercent:-18,scale:.78,rotate:9,ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:1}});
    gsap.to(".hero-title-wrap",{yPercent:-23,opacity:.18,ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:1}});
    gsap.to(".hero-sticker",{y:-95,rotation:70,ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:1}});
    gsap.to(".orbit-one",{rotation:28,ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:1}});
    gsap.to(".orbit-two",{rotation:-32,ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:1}});
    gsap.to(".orbit-node",{y:(i)=>i%2?-45:42,x:(i)=>i%2?28:-24,ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:1}});

    gsap.utils.toArray(".intro,.work-section,.statement,.services,.contact").forEach((section,index)=>{
      const heading=section.querySelector("h2,.intro-content p");
      if(heading) gsap.fromTo(heading,{y:75,opacity:0,rotateX:-8},{y:0,opacity:1,rotateX:0,ease:"none",scrollTrigger:{trigger:section,start:"top 82%",end:"top 38%",scrub:1}});
      gsap.fromTo(section,{ "--scene-glow":0 },{"--scene-glow":1,ease:"none",scrollTrigger:{trigger:section,start:"top bottom",end:"top 15%",scrub:1}});
    });

    gsap.utils.toArray(".project-card").forEach((card,index)=>{
      gsap.fromTo(card,{y:110,rotateY:index%2?8:-8,opacity:0},{y:0,rotateY:0,opacity:1,ease:"none",scrollTrigger:{trigger:card,start:"top 92%",end:"top 48%",scrub:1}});
      const image=card.querySelector("img");
      if(image) gsap.fromTo(image,{scale:1.22,yPercent:-5},{scale:1,yPercent:5,ease:"none",scrollTrigger:{trigger:card,start:"top bottom",end:"bottom top",scrub:1}});
    });
    gsap.fromTo(".service-row",{x:90,rotateY:8,opacity:0},{x:0,rotateY:0,opacity:1,stagger:.08,ease:"none",scrollTrigger:{trigger:".services-list",start:"top 88%",end:"bottom 55%",scrub:1}});
    gsap.fromTo(".statement-orbit",{rotation:-35,scale:.7},{rotation:45,scale:1.18,ease:"none",scrollTrigger:{trigger:".statement",start:"top bottom",end:"bottom top",scrub:1}});
    gsap.fromTo(".contact-orb",{scale:.55,x:90,opacity:.25},{scale:1.35,x:-30,opacity:1,ease:"none",scrollTrigger:{trigger:".contact",start:"top bottom",end:"bottom top",scrub:1}});

    ScrollTrigger.create({trigger:document.body,start:"top top",end:"bottom bottom",onUpdate:self=>{if(progress)gsap.set(progress,{scaleX:self.progress});}});
    mm.add("(min-width: 621px) and (pointer:fine)",()=>{
      const visual=document.querySelector(".hero-visual");
      const move=e=>{
        const r=visual.getBoundingClientRect();
        const px=(e.clientX-r.left)/r.width-.5, py=(e.clientY-r.top)/r.height-.5;
        gsap.to(visual,{rotateY:px*10,rotateX:-py*8,duration:.65,ease:"power3.out",overwrite:true});
      };
      visual?.addEventListener("pointermove",move);
      visual?.addEventListener("pointerleave",()=>gsap.to(visual,{rotateX:0,rotateY:0,duration:1,ease:"power3.out"}));
      return ()=>visual?.removeEventListener("pointermove",move);
    });
  } else {
    gsap.set(".hero-visual,.hero-title-wrap,.hero-sticker,.project-card,.service-row",{clearProps:"all"});
    if(progress) progress.style.transform="scaleX(1)";
  }

  document.addEventListener("visibilitychange",()=>{
    if(document.hidden) gsap.globalTimeline.pause();
    else if(!reduceMotion.matches) gsap.globalTimeline.resume();
  });
  window.addEventListener("load",()=>ScrollTrigger.refresh(),{once:true});
})();