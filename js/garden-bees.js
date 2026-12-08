/* Exploran los brotes y se reparten entre las rosas que Lyly despierta. */
(() => {
  const escena = document.querySelector('.jardin-escena');
  const panel = escena.closest('[role="tabpanel"]');
  const vista = escena.closest('.vista');
  const flores = [...escena.querySelectorAll('.semilla')];
  const modelo = document.querySelector('.abeja-cuerpo svg');
  if (!modelo) return;
  const capa = crear('div','jardin-abejitas'); capa.setAttribute('aria-hidden','true'); escena.append(capa);
  const reducir = matchMedia('(prefers-reduced-motion: reduce)');
  const visitantes = Array.from({length:4},(_,i) => {
    const el = crear('span','jardin-abeja'); el.append(modelo.cloneNode(true)); el.hidden = true; capa.append(el);
    return {el,i,timer:null,animacion:null,generacion:0,ultima:null,paso:0};
  });
  let visible = true, activo = false;
  const abiertas = () => flores.filter(b => b.classList.contains('florecida'));
  const limpiar = v => {
    v.generacion++; clearTimeout(v.timer);
    if(v.animacion) { v.el.style.transform=getComputedStyle(v.el).transform; v.animacion.cancel(); v.animacion=null; }
    v.el.classList.remove('jardin-abeja-volando');
  };
  const punto = flor => {
    const svg=flor.querySelector('svg'), e=escena.getBoundingClientRect();
    // Coordenada de la rosa abierta: no depende de la escala animada del brote.
    const r=new DOMPoint(65,43).matrixTransform(svg.getScreenCTM());
    return {x:Math.max(5,Math.min(escena.clientWidth-31,r.x-e.left-12)),y:Math.max(10,r.y-e.top-12)};
  };
  function destellos(p) {
    if (reducir.matches) return;
    for(let i=0;i<4;i++) {
      const luz=crear('i','polen-jardin'); luz.style.left=p.x+12+'px';luz.style.top=p.y+15+'px';
      luz.style.setProperty('--polen-x', Math.cos(i*1.9)*22+'px');luz.style.setProperty('--polen-y',-15-i*6+'px');
      capa.append(luz); luz.addEventListener('animationend',()=>luz.remove(),{once:true});
    }
  }
  async function visitar(v, flor, explorando=false, rapida=false) {
    limpiar(v); if(!activo || (!flor&&!explorando)) return;
    if(explorando&&abiertas().length) { visitar(v,abiertas()[v.i%abiertas().length]);return; }
    if(explorando&&reducir.matches) {v.el.hidden=true;return;}
    const generacion=v.generacion;
    const destino=explorando ? {
      x:v.paso%2 ? (v.i%2?8:escena.clientWidth-35) : escena.clientWidth*(v.i%2?.38:.63),
      y:v.paso%2 ? 35+v.i*12 : 120+v.i*34
    } : punto(flor);
    if(!explorando) {destino.x=Math.max(4,Math.min(escena.clientWidth-31,destino.x+[-12,9,-6,15][v.i]));destino.y+=[-5,4,-17,15][v.i];}
    const er=escena.getBoundingClientRect(), br=v.el.getBoundingClientRect();
    const origen=v.el.hidden ? {x:v.i?escena.clientWidth-36:12,y:30+v.i*18} : {x:br.left-er.left,y:br.top-er.top};
    v.el.hidden=false; if(flor)v.ultima=flor;
    if(reducir.matches) {v.el.style.transform=`translate(${destino.x}px,${destino.y}px)`;return;}
    const sentido=destino.x>=origen.x?1:-1;
    const frames=Array.from({length:61},(_,i)=>{
      const t=i/60,u=1-t;
      const c1={x:origen.x+(destino.x-origen.x)*.28,y:Math.max(12,origen.y-65)};
      const c2={x:destino.x-sentido*40,y:Math.max(12,destino.y-65)};
      const x=u*u*u*origen.x+3*u*u*t*c1.x+3*u*t*t*c2.x+t*t*t*destino.x;
      const y=u*u*u*origen.y+3*u*u*t*c1.y+3*u*t*t*c2.y+t*t*t*destino.y;
      return{offset:t,transform:`translate(${x}px,${y}px) rotate(${Math.sin(t*Math.PI*2)*9}deg) scaleX(${sentido})`};
    });
    v.el.classList.add('jardin-abeja-volando');
    const a=v.el.animate(frames,{duration:explorando?3000+v.i*600:rapida?950+v.i*130:1800+v.i*260,easing:'cubic-bezier(.3,.1,.3,1)',fill:'forwards'});v.animacion=a;
    await a.finished.catch(()=>{});
    if(generacion!==v.generacion || !activo)return;
    v.el.style.transform=frames.at(-1).transform; a.cancel(); v.animacion=null;
    v.el.classList.remove('jardin-abeja-volando');
    if(explorando) {
      v.paso++; if(v.paso%2===0)v.el.hidden=true;
      v.timer=setTimeout(()=>visitar(v,null,true),v.paso%2?450:2500+v.i*500);return;
    }
    destellos(destino);
    v.timer=setTimeout(()=>{
      const opciones=abiertas(), indice=opciones.indexOf(v.ultima);
      visitar(v,opciones[(indice+1)%opciones.length]);
    },1900+v.i*650);
  }
  function actualizar(forzar=false) {
    const siguiente=!document.hidden&&!panel.hidden&&!vista.hidden&&visible;
    if(siguiente===activo&&!forzar)return;
    activo=siguiente;
    visitantes.forEach(v=>{limpiar(v);v.el.hidden=true;});
    capa.querySelectorAll('.polen-jardin').forEach(el=>el.remove());
    if(!activo)return;
    const lista=abiertas();
    if(lista.length) visitantes.forEach((v,i)=>{
      if(reducir.matches&&i>1)return;
      v.timer=setTimeout(()=>visitar(v,lista[i%lista.length]),reducir.matches?0:i*350);
    });
    else visitantes.slice(0,2).forEach((v,i)=>{
      v.paso=0;v.timer=setTimeout(()=>visitar(v,null,true),i*1100);
    });
  }
  flores.forEach(b=>b.addEventListener('click',()=>{
    if(!activo)return;
    const otras=abiertas().filter(f=>f!==b);
    visitantes.forEach((v,i)=>{
      limpiar(v);if(reducir.matches&&i>1){v.el.hidden=true;return;}
      // Dos acuden a la rosa nueva; las demás siguen visitando las anteriores.
      const destino=i<2||!otras.length?b:otras[(i-2)%otras.length];
      v.timer=setTimeout(()=>visitar(v,destino,false,true),reducir.matches?0:850+i*140);
    });
  }));
  new MutationObserver(()=>actualizar()).observe(panel,{attributes:true,attributeFilter:['hidden']});
  new MutationObserver(()=>actualizar()).observe(vista,{attributes:true,attributeFilter:['hidden']});
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;actualizar();}).observe(escena);
  new ResizeObserver(()=>actualizar(true)).observe(escena);
  document.addEventListener('visibilitychange',()=>actualizar());
  reducir.addEventListener('change',()=>actualizar(true));
  actualizar();
})();
