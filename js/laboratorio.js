import * as THREE from "three";

(() => {
  "use strict";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover:hover) and (pointer:fine)").matches;
  const clamp = (value,min=0,max=1)=>Math.min(max,Math.max(min,value));
  const $ = (selector,root=document)=>root.querySelector(selector);

  // Progreso global y progreso local de cada experimento.
  const progressBar=$("#progress-bar");
  const cards=[...document.querySelectorAll(".experiment-card")];
  let scrollPending=false;
  const introSection=$("#intro-lg");
  const introStage=$(".brand-intro-stage");
  const introLabel=$("#intro-progress-label");
  function updateBrandIntro(){
    if(!introSection||!introStage)return;
    const rect=introSection.getBoundingClientRect();
    const travel=Math.max(1,introSection.offsetHeight-innerHeight);
    const progress=clamp(-rect.top/travel);
    introStage.style.setProperty("--intro-progress",progress.toFixed(4));
    if(introLabel)introLabel.textContent=progress<.34?"01 / 03 — THE SIGNATURE":progress<.82?"02 / 03 — FOLLOW THE LINE":"03 / 03 — YOUR BRAND";
  }
  function updateScroll(){
    if(scrollPending)return;
    scrollPending=true;
    requestAnimationFrame(()=>{
      scrollPending=false;
      updateBrandIntro();
      const max=document.documentElement.scrollHeight-innerHeight;
      if(progressBar)progressBar.style.width=(max>0?scrollY/max*100:0)+"%";
      cards.forEach(card=>{
        const rect=card.getBoundingClientRect();
        const progress=clamp((innerHeight-rect.top)/(innerHeight+rect.height));
        card.style.setProperty("--scroll-progress",progress.toFixed(3));
        card.style.setProperty("--card-progress",progress.toFixed(3));
      });
    });
  }
  addEventListener("scroll",updateScroll,{passive:true});
  addEventListener("resize",updateScroll,{passive:true});
  updateScroll();

  // Entrada progresiva sin ocultar contenido si JavaScript o el observer fallan.
  if("IntersectionObserver" in window){
    const revealObserver=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){entry.target.classList.add("is-visible");revealObserver.unobserve(entry.target);}
      });
    },{threshold:.12});
    cards.forEach(card=>revealObserver.observe(card));
  }else cards.forEach(card=>card.classList.add("is-visible"));

  // Motor Three.js: bienvenida 3D real, geometría, materiales, luces y partículas.
  function createRenderer(canvas){
    if(!canvas) return null;
    try{
      const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:!matchMedia("(max-width:700px)").matches,powerPreference:"low-power"});
      renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));
      renderer.setSize(canvas.clientWidth||innerWidth,canvas.clientHeight||innerHeight,false);
      renderer.outputColorSpace=THREE.SRGBColorSpace;
      renderer.toneMapping=THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure=1.1;
      return renderer;
    }catch(error){
      console.warn("WebGL no disponible para esta escena:",error);
      return null;
    }
  }

  function initWelcome(){
    const canvas=$("#welcome-canvas");
    const renderer=createRenderer(canvas);
    if(!renderer){const fallback=$("#welcome-fallback");if(fallback)fallback.hidden=false;return;}
    const scene=new THREE.Scene();
    const camera=new THREE.PerspectiveCamera(34,1,.1,100);
    camera.position.set(0,0,8.5);
    const root=new THREE.Group();
    root.position.set(2.2,.05,0);
    scene.add(root);

    const crystalGeometry=new THREE.IcosahedronGeometry(1.42,2);
    const crystalMaterial=new THREE.MeshPhysicalMaterial({
      color:0x9d94ff,metalness:.24,roughness:.13,transmission:.48,thickness:1.1,
      ior:1.35,clearcoat:1,clearcoatRoughness:.12,emissive:0x211b57,emissiveIntensity:.45
    });
    const crystal=new THREE.Mesh(crystalGeometry,crystalMaterial);
    root.add(crystal);
    const wire=new THREE.Mesh(crystalGeometry,new THREE.MeshBasicMaterial({color:0xc8c3ff,wireframe:true,transparent:true,opacity:.19}));
    wire.scale.setScalar(1.012);root.add(wire);

    const ringMaterial=new THREE.MeshStandardMaterial({color:0x8eeaf2,metalness:.75,roughness:.2,emissive:0x174e65,emissiveIntensity:.8});
    for(let i=0;i<3;i++){
      const ring=new THREE.Mesh(new THREE.TorusGeometry(2.15+i*.22,.009,8,180),ringMaterial.clone());
      ring.rotation.set(.55+i*.54,.2+i*.45,.35*i);
      root.add(ring);
    }
    const coreLight=new THREE.PointLight(0xa89aff,35,12);coreLight.position.set(1.8,2.5,3);scene.add(coreLight);
    const cyanLight=new THREE.PointLight(0x5ce9ff,20,10);cyanLight.position.set(-3,-1,2);scene.add(cyanLight);
    scene.add(new THREE.AmbientLight(0x9ca8ff,.7));
    const starCount=420,positions=new Float32Array(starCount*3);
    for(let i=0;i<starCount;i++){
      positions[i*3]=(Math.random()-.5)*18;
      positions[i*3+1]=(Math.random()-.5)*12;
      positions[i*3+2]=(Math.random()-.5)*9-2;
    }
    const starGeometry=new THREE.BufferGeometry();starGeometry.setAttribute("position",new THREE.BufferAttribute(positions,3));
    const stars=new THREE.Points(starGeometry,new THREE.PointsMaterial({color:0xbac5ff,size:.018,transparent:true,opacity:.7}));
    scene.add(stars);

    let pointerX=0,pointerY=0,scrollProgress=0,frame=0,visible=true;
    const welcome=$("#bienvenida");
    welcome?.addEventListener("pointermove",event=>{
      const rect=welcome.getBoundingClientRect();
      pointerX=(event.clientX-rect.left)/rect.width-.5;
      pointerY=(event.clientY-rect.top)/rect.height-.5;
    },{passive:true});
    function resize(){
      const w=Math.max(1,canvas.clientWidth),h=Math.max(1,canvas.clientHeight);
      renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();
    }
    const resizeObserver=new ResizeObserver(resize);resizeObserver.observe(canvas);resize();
    function render(){
      frame=0;if(document.hidden||!visible)return;
      if(!reduceMotion){
        root.rotation.y+=(pointerX*.32+scrollProgress*.35-root.rotation.y)*.035;
        root.rotation.x+=(-pointerY*.22+Math.sin(performance.now()*.00035)*.06-root.rotation.x)*.035;
        crystal.rotation.y+=.0025;crystal.rotation.x+=.0012;
        stars.rotation.y+=.00008;
      }
      renderer.render(scene,camera);
      frame=requestAnimationFrame(render);
    }
    function start(){if(!frame&&!document.hidden&&visible&&!reduceMotion)frame=requestAnimationFrame(render);else if(reduceMotion)renderer.render(scene,camera);}
    function stop(){if(frame){cancelAnimationFrame(frame);frame=0;}}
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;visible?start():stop();});
    observer.observe(canvas);
    addEventListener("scroll",()=>{
      const rect=welcome.getBoundingClientRect();
      scrollProgress=clamp(-rect.top/Math.max(1,rect.height));
    },{passive:true});
    document.addEventListener("visibilitychange",()=>document.hidden?stop():start());
    start();
  }

  // Menú orbital WebGL. El canvas es visual; los botones HTML conservan navegación accesible.
  function initSpatialMenu(){
    const canvas=$("#menu-canvas"),renderer=createRenderer(canvas);
    if(!renderer){const stage=$(".spatial-stage");stage?.classList.add("webgl-fallback");return;}
    const scene=new THREE.Scene();
    const camera=new THREE.PerspectiveCamera(42,1,.1,80);camera.position.set(0,0,9.5);
    const group=new THREE.Group();scene.add(group);
    const central=new THREE.Mesh(new THREE.IcosahedronGeometry(.8,2),new THREE.MeshPhysicalMaterial({color:0x9284ff,metalness:.4,roughness:.16,clearcoat:1,emissive:0x302070,emissiveIntensity:.8}));
    group.add(central);
    const halo=new THREE.Mesh(new THREE.TorusGeometry(1.35,.012,8,160),new THREE.MeshBasicMaterial({color:0x87eaf2,transparent:true,opacity:.8}));
    halo.rotation.x=1.1;group.add(halo);
    const outer=new THREE.Mesh(new THREE.TorusGeometry(2.45,.008,8,180),new THREE.MeshBasicMaterial({color:0x9a8aff,transparent:true,opacity:.38}));
    outer.rotation.set(.8,.4,.3);group.add(outer);
    scene.add(new THREE.AmbientLight(0x8794c8,.8));
    const lightA=new THREE.PointLight(0x9c88ff,42,15);lightA.position.set(3,3,4);scene.add(lightA);
    const lightB=new THREE.PointLight(0x56e8f5,25,12);lightB.position.set(-4,-2,3);scene.add(lightB);

    const options=[
      {id:"orbita",label:"ÓRBITA",color:0x9d8cff,geometry:new THREE.TorusKnotGeometry(.34,.12,96,12)},
      {id:"cristal",label:"CRISTAL",color:0x8beaf2,geometry:new THREE.OctahedronGeometry(.48,1)},
      {id:"liquido",label:"MATERIA",color:0xe39cff,geometry:new THREE.IcosahedronGeometry(.45,2)},
      {id:"particulas",label:"ENERGÍA",color:0x88f1c9,geometry:new THREE.DodecahedronGeometry(.46,1)},
      {id:"portal",label:"PORTAL",color:0xffc28d,geometry:new THREE.TorusGeometry(.34,.12,16,48)}
    ];
    const nodes=[];
    options.forEach((option,index)=>{
      const angle=index/options.length*Math.PI*2-Math.PI/2;
      const node=new THREE.Group();node.position.set(Math.cos(angle)*2.35,Math.sin(angle)*2.35,Math.sin(angle*2)*.22);
      const material=new THREE.MeshPhysicalMaterial({color:option.color,metalness:.32,roughness:.2,clearcoat:1,emissive:option.color,emissiveIntensity:.2});
      const mesh=new THREE.Mesh(option.geometry,material);mesh.userData.optionId=option.id;node.add(mesh);
      const haloNode=new THREE.Mesh(new THREE.SphereGeometry(.63,24,16),new THREE.MeshBasicMaterial({color:option.color,transparent:true,opacity:.055,wireframe:true}));
      node.add(haloNode);group.add(node);nodes.push({node,mesh,option});
    });
    const raycaster=new THREE.Raycaster();const pointer=new THREE.Vector2();
    let down=null,dragging=false,rotationY=0,rotationX=0,manualUntil=0,frame=0,visible=true,activeIndex=0;
    const status=$("#menu-status");
    function resize(){
      const w=Math.max(1,canvas.clientWidth),h=Math.max(1,canvas.clientHeight);
      renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();
    }
    const resizeObserver=new ResizeObserver(resize);resizeObserver.observe(canvas);resize();
    function selectOption(id){
      const option=options.find(item=>item.id===id);if(!option)return;
      activeIndex=options.indexOf(option);
      if(status)status.textContent="ENTERING / "+option.label;
      document.querySelectorAll("[data-menu-target]").forEach(button=>button.classList.toggle("is-active",button.dataset.menuTarget===id));
      const target=document.getElementById(id);
      target?.scrollIntoView({behavior:reduceMotion?"auto":"smooth",block:"center"});
    }
    document.querySelectorAll("[data-menu-target]").forEach(button=>button.addEventListener("click",()=>selectOption(button.dataset.menuTarget)));
    const reset=$("#menu-reset"),next=$("#menu-next");
    reset?.addEventListener("click",()=>{rotationX=0;rotationY=0;group.rotation.set(0,0,0);if(reduceMotion)renderer.render(scene,camera);if(status)status.textContent="VIEW RESET";});
    next?.addEventListener("click",()=>selectOption(options[(activeIndex+1)%options.length].id));

    canvas.addEventListener("pointerdown",event=>{
      down={x:event.clientX,y:event.clientY,lastX:event.clientX,lastY:event.clientY,moved:false};
      dragging=false;canvas.setPointerCapture?.(event.pointerId);
    });
    canvas.addEventListener("pointermove",event=>{
      if(!down)return;
      const dx=event.clientX-down.lastX,dy=event.clientY-down.lastY;
      if(Math.hypot(event.clientX-down.x,event.clientY-down.y)>6){down.moved=true;dragging=true;}
      if(dragging){
        rotationY+=dx*.008;rotationX=clamp(rotationX+dy*.006,-.75,.75);manualUntil=performance.now()+1800;
        group.rotation.set(rotationX,rotationY,0);
        if(status)status.textContent="ROTATING / SPATIAL VIEW";
      }
      down.lastX=event.clientX;down.lastY=event.clientY;
    },{passive:true});
    canvas.addEventListener("pointerup",event=>{
      if(down&&!down.moved){
        const rect=canvas.getBoundingClientRect();
        pointer.x=((event.clientX-rect.left)/rect.width)*2-1;
        pointer.y=-((event.clientY-rect.top)/rect.height)*2+1;
        raycaster.setFromCamera(pointer,camera);
        const hit=raycaster.intersectObjects(nodes.map(item=>item.mesh),false)[0];
        if(hit?.object.userData.optionId)selectOption(hit.object.userData.optionId);
      }
      down=null;dragging=false;
    });
    canvas.addEventListener("pointercancel",()=>{down=null;dragging=false;});
    function render(){
      frame=0;if(document.hidden||!visible)return;
      if(!reduceMotion){
        if(performance.now()>manualUntil)rotationY+=.0014;
        group.rotation.set(rotationX,rotationY,0);
        central.rotation.x+=.002;central.rotation.y+=.003;
        halo.rotation.z-=.002;outer.rotation.y+=.0008;
        nodes.forEach((item,index)=>{item.mesh.rotation.x+=.003+index*.0003;item.mesh.rotation.y+=.004;item.node.position.z=Math.sin(performance.now()*.0007+index)*.12;});
      }
      renderer.render(scene,camera);frame=requestAnimationFrame(render);
    }
    function start(){if(!frame&&!document.hidden&&visible&&!reduceMotion)frame=requestAnimationFrame(render);else if(reduceMotion)renderer.render(scene,camera);}
    function stop(){if(frame){cancelAnimationFrame(frame);frame=0;}}
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;visible?start():stop();});
    observer.observe(canvas);document.addEventListener("visibilitychange",()=>document.hidden?stop():start());start();
  }

  // Acciones de cada experimento: alternan un estado real de la demostración.
  const labels={orbita:"CAMBIAR ÓRBITA ↗",cristal:"GIRAR CRISTAL ↗",liquido:"MUTAR MATERIA ↗",particulas:"PULSAR ENERGÍA ↗",producto:"EXPLORAR OBJETO ↗",tipografia:"DESPLAZAR TEXTO ↗",portal:"ABRIR PORTAL ↗",despiece:"SEPARAR PIEZAS ↗",scrollfilm:"REINICIAR SECUENCIA ↗"};
  cards.forEach(card=>{
    const visual=$(".experiment-visual",card);const action=$(".experiment-action",card);if(!visual||!action)return;
    action.setAttribute("aria-pressed","false");
    action.addEventListener("click",()=>{
      const active=visual.classList.toggle("is-engaged");
      action.setAttribute("aria-pressed",String(active));
      action.textContent=active?"REINICIAR ↺":labels[card.dataset.effect];
    });
    visual.addEventListener("pointermove",event=>{
      const rect=visual.getBoundingClientRect();
      visual.style.setProperty("--px",((event.clientX-rect.left)/rect.width*100)+"%");
      visual.style.setProperty("--py",((event.clientY-rect.top)/rect.height*100)+"%");
    },{passive:true});
  });

  // Campo de partículas Canvas: interacción con puntero, pausa fuera de pantalla y DPR limitado.
  function initParticles(){
    const canvas=$("#particle-canvas");if(!canvas)return;
    const ctx=canvas.getContext("2d");if(!ctx)return;
    let width=0,height=0,points=[],frame=0,visible=false;
    const pointer={x:-999,y:-999};
    const dpr=Math.min(devicePixelRatio||1,1.25);
    function resize(){
      const rect=canvas.getBoundingClientRect();width=rect.width;height=rect.height;
      canvas.width=Math.max(1,Math.round(width*dpr));canvas.height=Math.max(1,Math.round(height*dpr));
      ctx.setTransform(dpr,0,0,dpr,0,0);
      const count=Math.min(70,Math.max(24,Math.floor(width/9)));
      points=Array.from({length:count},()=>({x:Math.random()*width,y:Math.random()*height,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35}));
    }
    function draw(){
      frame=0;if(!visible||document.hidden||reduceMotion)return;
      ctx.clearRect(0,0,width,height);
      points.forEach((p,index)=>{
        p.x+=p.vx;p.y+=p.vy;
        if(p.x<0||p.x>width)p.vx*=-1;if(p.y<0||p.y>height)p.vy*=-1;
        const dx=p.x-pointer.x,dy=p.y-pointer.y,distance=Math.hypot(dx,dy);
        if(distance<115&&distance>0){p.vx+=dx/distance*.012;p.vy+=dy/distance*.012;}
        p.vx=clamp(p.vx,-.8,.8);p.vy=clamp(p.vy,-.8,.8);
        ctx.beginPath();ctx.arc(p.x,p.y,1.5,0,Math.PI*2);ctx.fillStyle="#a8eaff";ctx.fill();
        for(let j=index+1;j<points.length;j++){
          const q=points[j],d=Math.hypot(p.x-q.x,p.y-q.y);
          if(d<105){ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.strokeStyle="rgba(132,197,255,"+((1-d/105)*.22)+")";ctx.lineWidth=.7;ctx.stroke();}
        }
      });
      frame=requestAnimationFrame(draw);
    }
    function start(){if(visible&&!document.hidden&&!reduceMotion&&!frame)frame=requestAnimationFrame(draw);}
    function stop(){if(frame){cancelAnimationFrame(frame);frame=0;}}
    canvas.addEventListener("pointermove",event=>{const rect=canvas.getBoundingClientRect();pointer.x=event.clientX-rect.left;pointer.y=event.clientY-rect.top;},{passive:true});
    canvas.addEventListener("pointerdown",event=>{const rect=canvas.getBoundingClientRect();pointer.x=event.clientX-rect.left;pointer.y=event.clientY-rect.top;},{passive:true});
    canvas.addEventListener("pointerleave",()=>{pointer.x=-999;pointer.y=-999;});
    const resizeObserver=new ResizeObserver(resize);resizeObserver.observe(canvas);resize();
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;visible?start():stop();});
    observer.observe(canvas);document.addEventListener("visibilitychange",()=>document.hidden?stop():start());
    if(reduceMotion){ctx.fillStyle="#8be9f2";points.forEach(p=>{ctx.fillRect(p.x,p.y,2,2);});}else start();
  }

  // GSAP mejora el ritmo de entrada cuando está disponible; la página sigue funcionando sin él.
  function initMotion(){
    if(reduceMotion||!window.gsap)return;
    const gsap=window.gsap;
    if(window.ScrollTrigger){gsap.registerPlugin(window.ScrollTrigger);}
    gsap.from(".section-kicker",{opacity:0,y:16,duration:.7,stagger:.12,ease:"power2.out",scrollTrigger:{trigger:".manifesto",start:"top 85%"}});
    gsap.from(".manifesto h2",{opacity:0,y:35,duration:1,ease:"power3.out",scrollTrigger:{trigger:".manifesto-grid",start:"top 78%"}});
    gsap.from(".spatial-heading",{opacity:0,y:28,duration:.8,ease:"power3.out",scrollTrigger:{trigger:".spatial-heading",start:"top 85%"}});
    gsap.from(".experiments-intro",{opacity:0,y:30,duration:.8,ease:"power3.out",scrollTrigger:{trigger:".experiments-intro",start:"top 85%"}});
    gsap.from(".system-grid>div",{opacity:0,y:20,duration:.65,stagger:.12,ease:"power2.out",scrollTrigger:{trigger:".system-grid",start:"top 85%"}});
  }

  // Navegación por anclas con scroll nativo y respeto por movimiento reducido.
  document.querySelectorAll('a[href^="#"]').forEach(link=>{
    link.addEventListener("click",event=>{
      const target=document.querySelector(link.getAttribute("href"));if(!target)return;
      event.preventDefault();target.scrollIntoView({behavior:reduceMotion?"auto":"smooth",block:"start"});
    });
  });

  initWelcome();
  initSpatialMenu();
  initParticles();
  initMotion();
})();
