/* Las abejitas visitan únicamente las rosas descubiertas. */
(() => {
  const escena = document.querySelector('.jardin-escena');
  const panel = escena.closest('[role="tabpanel"]');
  const vista = escena.closest('.vista');
  const flores = [...escena.querySelectorAll('.semilla')];
  const modelo = document.querySelector('.abeja-cuerpo svg');
  if (!modelo) return;
  const capa = crear('div','jardin-abejitas'); capa.setAttribute('aria-hidden','true'); escena.append(capa);
  const reducir = matchMedia('(prefers-reduced-motion: reduce)');
  const visitantes = Array.from({length:2},(_,i) => {
    const el = crear('span','jardin-abeja'); el.append(modelo.cloneNode(true)); el.hidden = true; capa.append(el);
    return {el,i,timer:null,animacion:null,generacion:0,ultima:null};
  });
  let visible = true, activo = false;
  const abiertas = () => flores.filter(b => b.classList.contains('florecida'));
  const limpiar = v => {
    v.generacion++; clearTimeout(v.timer); v.animacion?.cancel(); v.animacion=null;
    v.el.classList.remove('jardin-abeja-volando');
  };
  const punto = flor => {
    const r = flor.querySelector('.corola-rosa').getBoundingClientRect(), e=escena.getBoundingClientRect();
    return {x:Math.max(5,Math.min(escena.clientWidth-31,r.left-e.left+r.width*.7-12)),y:Math.max(10,r.top-e.top+r.height*.35-12)};
  };
  function destellos(p) {
    if (reducir.matches) return;
    for(let i=0;i<4;i++) {
      const luz=crear('i','polen-jardin'); luz.style.left=p.x+12+'px';luz.style.top=p.y+15+'px';
      luz.style.setProperty('--polen-x', Math.cos(i*1.9)*22+'px');luz.style.setProperty('--polen-y',-15-i*6+'px');
      capa.append(luz); luz.addEventListener('animationend',()=>luz.remove(),{once:true});
    }
  }
  async function visitar(v, flor) {
    limpiar(v); if(!activo || !flor) return;
    const generacion=v.generacion, destino=punto(flor);
    const er=escena.getBoundingClientRect(), br=v.el.getBoundingClientRect();
    const origen=v.el.hidden ? {x:v.i?escena.clientWidth-36:12,y:30+v.i*18} : {x:br.left-er.left,y:br.top-er.top};
    v.el.hidden=false; v.ultima=flor;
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
    const a=v.el.animate(frames,{duration:2400+v.i*500,easing:'cubic-bezier(.3,.1,.3,1)',fill:'forwards'});v.animacion=a;
    await a.finished.catch(()=>{});
    if(generacion!==v.generacion || !activo)return;
    v.el.style.transform=frames.at(-1).transform; a.cancel(); v.animacion=null;
    v.el.classList.remove('jardin-abeja-volando');destellos(destino);
    v.timer=setTimeout(()=>{
      const opciones=abiertas(), indice=opciones.indexOf(v.ultima);
      visitar(v,opciones[(indice+1+v.i)%opciones.length]);
    },3600+v.i*1100);
  }
  function actualizar(forzar=false) {
    const siguiente=!document.hidden&&!panel.hidden&&!vista.hidden&&visible;
    if(siguiente===activo&&!forzar)return;
    activo=siguiente;
    visitantes.forEach(v=>{limpiar(v);v.el.hidden=true;});
    capa.querySelectorAll('.polen-jardin').forEach(el=>el.remove());
    if(!activo)return;
    const lista=abiertas();
    if(lista.length)visitar(visitantes[0],lista[0]);
    if(lista.length===flores.length) visitantes[1].timer=setTimeout(()=>visitar(visitantes[1],lista[3]),reducir.matches?0:1200);
  }
  flores.forEach(b=>b.addEventListener('click',()=>{
    if(!activo)return;
    limpiar(visitantes[0]);
    visitantes[0].timer=setTimeout(()=>visitar(visitantes[0],b),reducir.matches?0:1550);
    if(abiertas().length===flores.length&&visitantes[1].el.hidden) {
      limpiar(visitantes[1]);visitantes[1].timer=setTimeout(()=>visitar(visitantes[1],abiertas().find(f=>f!==b)),reducir.matches?0:2300);
    }
  }));
  new MutationObserver(()=>actualizar()).observe(panel,{attributes:true,attributeFilter:['hidden']});
  new MutationObserver(()=>actualizar()).observe(vista,{attributes:true,attributeFilter:['hidden']});
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;actualizar();}).observe(escena);
  new ResizeObserver(()=>actualizar(true)).observe(escena);
  document.addEventListener('visibilitychange',()=>actualizar());
  reducir.addEventListener('change',()=>actualizar(true));
  actualizar();
})();
