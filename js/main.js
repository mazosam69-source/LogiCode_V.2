(() => {
"use strict";
const reduce=matchMedia("(prefers-reduced-motion: reduce)");
const fine=matchMedia("(pointer:fine)").matches;
const menu=document.querySelector(".menu-toggle"),nav=document.querySelector(".site-header nav");
menu?.addEventListener("click",()=>{const open=menu.getAttribute("aria-expanded")!=="true";menu.setAttribute("aria-expanded",String(open));nav?.classList.toggle("open",open);});
nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu?.setAttribute("aria-expanded","false");}));
const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();
const stage=document.querySelector(".orbit-stage"),cards=[...document.querySelectorAll(".orbit-card")],core=document.querySelector(".orbit-core");
let raf=0,px=0,py=0;
if(stage&&!reduce.matches){
 const move=(x,y)=>{px=x;py=y;if(raf)return;raf=requestAnimationFrame(()=>{raf=0;stage.style.setProperty("--pointer-x",px+"px");stage.style.setProperty("--pointer-y",py+"px");cards.forEach((c,i)=>{const d=1+(i%3)*.4;c.style.setProperty("--tilt-x",(-py*.1*d)+"deg");c.style.setProperty("--tilt-y",(px*.1*d)+"deg");});if(core)core.style.transform=`translate3d(${px*.1}px,${py*.1}px,28px) rotateX(${-py*.03}deg) rotateY(${px*.03}deg)`;});};
 if(fine){stage.addEventListener("pointermove",e=>{const r=stage.getBoundingClientRect();move(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2);});stage.addEventListener("pointerleave",()=>move(0,0));}
 cards.forEach(card=>{card.tabIndex=0;card.setAttribute("role","button");card.setAttribute("aria-pressed","false");const activate=()=>{const on=card.classList.toggle("is-active");card.setAttribute("aria-pressed",String(on));cards.filter(c=>c!==card).forEach(c=>{c.classList.remove("is-active");c.setAttribute("aria-pressed","false");});};card.addEventListener("click",activate);card.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();activate();}});card.addEventListener("pointerdown",e=>{if(e.pointerType==="touch")card.classList.add("is-pressed");});["pointerup","pointercancel","pointerleave"].forEach(t=>card.addEventListener(t,()=>card.classList.remove("is-pressed")));});
}
if(window.gsap&&window.ScrollTrigger&&!reduce.matches){
 gsap.registerPlugin(ScrollTrigger);
 gsap.from(".hero-copy > *",{y:35,opacity:0,duration:.9,stagger:.12,ease:"power3.out",delay:.12});
 gsap.to(".orbit-stage",{yPercent:9,scale:.88,rotateZ:-5,ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:1}});
 gsap.to(".orbit-card",{y:i=>i%2?-90:75,x:i=>i%2?45:-35,rotateZ:i=>i%2?12:-12,scale:.76,ease:"none",stagger:.025,scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:1}});
 gsap.utils.toArray(".section-kicker,.intro-grid,.project-feature,.services-heading,.service-list article,.computer-copy,.contact-inner").forEach(el=>gsap.from(el,{y:48,opacity:0,duration:.9,ease:"power3.out",scrollTrigger:{trigger:el,start:"top 88%",once:true}}));
 gsap.from(".project-visual",{clipPath:"inset(14% 14% 14% 14% round 8px)",scale:.92,duration:1.2,ease:"power3.out",scrollTrigger:{trigger:".project-feature",start:"top 78%",once:true}});
 gsap.to(".browser-frame",{rotateY:8,rotateX:-4,y:-14,ease:"none",scrollTrigger:{trigger:".project-feature",start:"top bottom",end:"bottom top",scrub:1}});
 gsap.to(".contact-mark",{rotate:12,x:-35,ease:"none",scrollTrigger:{trigger:".contact",start:"top bottom",end:"bottom top",scrub:1}});
}else{document.querySelectorAll(".reveal").forEach(e=>e.classList.add("is-visible"));}
initComputer();
})();
function initComputer(){
const canvas=document.getElementById("computer-canvas"),host=canvas?.parentElement;if(!canvas||!host||!window.THREE){host?.classList.add("computer-fallback");return;}
const T=THREE;let renderer,scene,camera,obj,raf=0,drag=false,lx=0,ly=0,velocity=0;
try{renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:"low-power"});}catch(e){host.classList.add("computer-fallback");return;}
scene=new T.Scene();camera=new T.PerspectiveCamera(34,1,.1,100);camera.position.set(0,2.5,11.5);camera.lookAt(0,.3,0);scene.add(new T.HemisphereLight(0xe7edff,0x4b4c55,2));const light=new T.DirectionalLight(0xffffff,3);light.position.set(-4,7,6);scene.add(light);const blue=new T.PointLight(0x164bdf,22,14);blue.position.set(3,2,4);scene.add(blue);obj=new T.Group();scene.add(obj);
const m=(color,roughness=.42,metalness=.18)=>new T.MeshStandardMaterial({color,roughness,metalness}),shell=m(0xd8d0bd),dark=m(0x333944,.35,.3),screen=m(0x164bdf,.25,.1),keys=m(0x5b6270,.55);
const block=(w,h,d,mat,x,y,z)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),mat);o.position.set(x,y,z);obj.add(o);return o;};
block(4.1,2.75,.48,shell,0,1.45,0);block(3.62,2.25,.08,dark,0,1.49,.27);block(3.38,2.01,.035,screen,0,1.51,.325);block(1.05,.25,.42,shell,0,-.05,-.02);block(2.1,.18,1.05,shell,0,-.27,.05);const line=new T.MeshBasicMaterial({color:0xa9c4ff});for(let i=0;i<4;i++)block(1.55-i*.18,.035,.012,line,-.55,2.1-i*.22,.35);block(3.65,.18,1.22,shell,0,-1.1,1.35);for(let r=0;r<4;r++)for(let c=0;c<13;c++)block(.19,.055,.17,keys,-1.48+c*.245,-.985,.91+r*.25);const mouse=new T.Mesh(new T.SphereGeometry(.25,24,16),shell);mouse.scale.set(.8,.55,1.35);mouse.position.set(2.35,-1.04,1.45);obj.add(mouse);const base=new T.Mesh(new T.CylinderGeometry(3.25,3.25,.045,64),new T.MeshBasicMaterial({color:0x7898ff,transparent:true,opacity:.22}));base.position.y=-1.72;obj.add(base);obj.rotation.set(-.08,-.32,0);renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));
const resize=()=>{const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);};const observer=new ResizeObserver(resize);observer.observe(host);resize();
const reduced=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;function draw(){raf=requestAnimationFrame(draw);if(!drag&&!reduced()){obj.rotation.y+=velocity+.001;velocity*=.94;}renderer.render(scene,camera);}draw();
canvas.addEventListener("pointerdown",e=>{drag=true;lx=e.clientX;ly=e.clientY;canvas.setPointerCapture(e.pointerId);});canvas.addEventListener("pointermove",e=>{if(!drag)return;const dx=e.clientX-lx,dy=e.clientY-ly;obj.rotation.y+=dx*.009;obj.rotation.x=Math.max(-.45,Math.min(.3,obj.rotation.x+dy*.006));velocity=dx*.0015;lx=e.clientX;ly=e.clientY;});const stop=()=>drag=false;canvas.addEventListener("pointerup",stop);canvas.addEventListener("pointercancel",stop);document.addEventListener("visibilitychange",()=>{if(document.hidden)cancelAnimationFrame(raf);else if(!reduced())draw();});
}