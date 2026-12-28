(() => {
"use strict";
const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const progress=document.querySelector(".scroll-progress span");
if(!window.gsap||!window.ScrollTrigger){document.documentElement.classList.add("motion-fallback");return;}
gsap.registerPlugin(ScrollTrigger);gsap.config({nullTargetWarn:false});
if(reduce){if(progress)progress.style.transform="scaleX(1)";return;}
const intro=gsap.timeline({defaults:{ease:"power4.out"}});
intro.from(".cabecera",{y:-35,opacity:0,duration:.8})
.from(".mensaje h1",{y:90,opacity:0,rotateX:-16,transformOrigin:"50% 100%",duration:1.15},"-=.35")
.from(".mensaje>p",{y:28,opacity:0,duration:.75},"-=.6")
.from(".mensaje .acciones>*",{y:22,opacity:0,stagger:.12,duration:.6},"-=.4")
.from(".escenario-3d",{scale:.72,rotateY:-18,rotateX:12,opacity:0,duration:1.35,ease:"back.out(1.25)"},"-=1")
.from(".ilustracion:after",{scale:.5,opacity:0,duration:1.1},"-=1");
gsap.to(".escenario-3d",{y:-35,rotateY:7,rotateX:-4,scale:1.035,ease:"none",scrollTrigger:{trigger:".presentacion",start:"top top",end:"bottom top",scrub:1}});
gsap.to(".mensaje",{y:-55,rotateY:3,ease:"none",scrollTrigger:{trigger:".presentacion",start:"top top",end:"bottom top",scrub:1}});
gsap.utils.toArray(".seccion").forEach(section=>{const heading=section.querySelector("h2");if(heading)gsap.fromTo(heading,{y:65,rotateX:-12,opacity:0},{y:0,rotateX:0,opacity:1,ease:"none",scrollTrigger:{trigger:section,start:"top 86%",end:"top 42%",scrub:1}});});
gsap.utils.toArray(".galeria article").forEach((card,i)=>{gsap.fromTo(card,{y:100,rotateY:i%2?10:-10,rotateX:5,opacity:0},{y:0,rotateY:0,rotateX:0,opacity:1,ease:"none",scrollTrigger:{trigger:card,start:"top 92%",end:"top 48%",scrub:1}});const image=card.querySelector(".vista");if(image)gsap.fromTo(image,{scale:.9,z:-60},{scale:1,z:0,ease:"none",scrollTrigger:{trigger:card,start:"top bottom",end:"center center",scrub:1}});});
gsap.fromTo(".demostracion",{y:75,rotateX:9,opacity:0},{y:0,rotateX:0,opacity:1,ease:"none",scrollTrigger:{trigger:".demostracion",start:"top 90%",end:"top 48%",scrub:1}});
gsap.utils.toArray(".servicios details,.personal details").forEach(el=>gsap.fromTo(el,{x:55,rotateY:7,opacity:0},{x:0,rotateY:0,opacity:1,ease:"none",scrollTrigger:{trigger:el,start:"top 92%",end:"top 62%",scrub:1}}));
gsap.fromTo(".contacto h2",{y:70,rotateX:-12,opacity:0},{y:0,rotateX:0,opacity:1,ease:"none",scrollTrigger:{trigger:".contacto",start:"top 82%",end:"top 35%",scrub:1}});
ScrollTrigger.create({trigger:document.body,start:"top top",end:"bottom bottom",onUpdate:self=>{if(progress)gsap.set(progress,{scaleX:self.progress});}});
const scene=document.querySelector(".escenario-3d");
if(scene&&window.matchMedia("(pointer:fine)").matches){scene.addEventListener("pointermove",e=>{const r=scene.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;gsap.to(scene,{rotateY:x*5,rotateX:-y*4,duration:.5,ease:"power3.out",overwrite:true});});scene.addEventListener("pointerleave",()=>gsap.to(scene,{rotateX:0,rotateY:0,duration:.8,ease:"power3.out"}));}
window.addEventListener("load",()=>ScrollTrigger.refresh(),{once:true});
})();