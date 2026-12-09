/* Un recuerdo por vez, sin prisa y sin perder ninguna de sus palabras. */
(() => {
  const caja=document.querySelector('.recuerdos-cartitas'), lista=caja?.querySelector('.dedicatorias');
  if(!lista)return;
  const tarjetas=[...lista.children], reducir=matchMedia('(prefers-reduced-motion: reduce)');
  caja.classList.add('jardin-recuerdos');
  const intro=crear('p','jardin-recuerdos-intro','Hay recuerdos que todavía florecen cuando pienso en ti.');
  const escena=crear('div','dedicatorias-escena');
  lista.before(intro,escena);escena.append(lista);
  lista.tabIndex=0;lista.setAttribute('role','region');lista.setAttribute('aria-label','Dedicatorias: desliza hacia arriba para seguir');
  const controles=crear('div','dedicatorias-pasos'), estado=crear('span');estado.setAttribute('aria-live','polite');
  const anterior=crear('button','','↑ Anterior'), siguiente=crear('button','','Siguiente ↓');
  anterior.type=siguiente.type='button';controles.append(anterior,estado,siguiente);escena.after(controles);
  let actual=0, visible=false, vuelos=[];
  tarjetas.forEach((tarjeta,i)=>{
    const contenido=crear('div','dedicatoria-lectura');contenido.tabIndex=0;
    contenido.setAttribute('aria-label','Leer '+tarjeta.querySelector('h3').textContent);
    while(tarjeta.firstChild)contenido.append(tarjeta.firstChild);
    const flor=crear('div','recuerdo-rosa');flor.setAttribute('aria-hidden','true');
    const modelo=document.querySelector('.semilla svg');if(modelo)flor.append(modelo.cloneNode(true));
    flor.querySelectorAll('[id]').forEach(el=>{const viejo=el.id,nuevo='recuerdo-'+i+'-'+viejo;el.id=nuevo;flor.querySelectorAll('[fill]').forEach(p=>{if(p.getAttribute('fill')==='url(#'+viejo+')')p.setAttribute('fill','url(#'+nuevo+')');});});
    flor.append(crear('span','recuerdo-leer','Desliza para leer · sigue con ↓'));
    tarjeta.append(contenido,flor);
    let toque=null;
    contenido.addEventListener('touchstart',e=>{toque={y:e.touches[0].clientY,x:e.touches[0].clientX,arriba:contenido.scrollTop<2,abajo:contenido.scrollTop+contenido.clientHeight>=contenido.scrollHeight-2};},{passive:true});
    contenido.addEventListener('touchend',e=>{if(!toque)return;const dy=e.changedTouches[0].clientY-toque.y,dx=e.changedTouches[0].clientX-toque.x;if(Math.abs(dy)>65&&Math.abs(dy)>Math.abs(dx)*1.4&&((dy<0&&toque.abajo)||(dy>0&&toque.arriba)))ir(i+(dy<0?1:-1));toque=null;},{passive:true});
    contenido.addEventListener('touchcancel',()=>toque=null,{passive:true});
  });
  const capa=crear('div','recuerdos-abejas');capa.setAttribute('aria-hidden','true');escena.append(capa);
  const modelo=document.querySelector('.abeja-cuerpo svg');
  if(modelo)for(let i=0;i<4;i++){const abeja=crear('span','recuerdo-abeja');abeja.append(modelo.cloneNode(true));capa.append(abeja);}
  function volar(){
    vuelos.forEach(a=>a.cancel());vuelos=[];
    capa.hidden=!visible||reducir.matches;
    if(capa.hidden)return;
    const w=escena.clientWidth,h=escena.clientHeight;
    [...capa.children].forEach((b,i)=>{
      // Curvas continuas: cruzan la foto, rodean la flor y vuelven por otro lado.
      const puntos=[[.04,.2],[.3,.1],[.8,.3],[.92,.7],[.75,.86],[.9,.78],[.55,.55],[.08,.7],[.04,.2]];
      const ruta=puntos.map(([x,y],n)=>({transform:`translate(${(i%2?1-x:x)*(w-25)}px,${Math.max(8,(y*h+i*13)%(h-25))}px) rotate(${Math.sin(n*2+i)*12}deg) scaleX(${i%2?-1:1})`}));
      vuelos.push(b.animate(ruta,{duration:15500+i*2300,delay:-i*3700,iterations:Infinity,easing:'ease-in-out'}));
    });
  }
  function pintar(i){actual=i;if(caja.open)tarjetas[i].classList.add('recuerdo-florecido');estado.textContent=(i+1)+' / '+tarjetas.length;anterior.disabled=i===0;siguiente.disabled=i===tarjetas.length-1;}
  function ir(i){i=Math.max(0,Math.min(tarjetas.length-1,i));lista.scrollTo({top:tarjetas[i].offsetTop-lista.offsetTop,behavior:reducir.matches?'auto':'smooth'});}
  anterior.addEventListener('click',()=>ir(actual-1));siguiente.addEventListener('click',()=>ir(actual+1));
  lista.addEventListener('keydown',e=>{if(e.target!==lista)return;if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();ir(actual+(e.key==='ArrowDown'?1:-1));}});
  const observador=new IntersectionObserver(entradas=>{for(const e of entradas)if(e.isIntersecting&&e.intersectionRatio>.6)pintar(tarjetas.indexOf(e.target));},{root:lista,threshold:.65});
  tarjetas.forEach(t=>observador.observe(t));
  const vista=document.querySelector('#recuerdos');let enPantalla=false;
  function activar(){const nuevo=caja.open&&!vista.hidden&&!document.hidden&&enPantalla;if(nuevo===visible)return;visible=nuevo;volar();}
  new IntersectionObserver(e=>{enPantalla=e[0].isIntersecting;activar();},{threshold:.05}).observe(escena);
  caja.addEventListener('toggle',activar);document.addEventListener('visibilitychange',activar);
  new MutationObserver(activar).observe(vista,{attributes:true,attributeFilter:['hidden']});
  new ResizeObserver(()=>{if(visible)volar();}).observe(escena);reducir.addEventListener('change',volar);
  pintar(0);
})();
