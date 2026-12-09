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
  const resumen=caja.querySelector('summary'), despliegue=crear('div','recuerdos-despliegue');
  resumen.after(despliegue);despliegue.append(intro,escena,controles);
  const corazon=crear('span','recuerdos-llave','♡'), titulo=crear('span','','Hay recuerdos que merecen unas palabras más'), flecha=crear('span','recuerdos-chevron','⌄');
  corazon.setAttribute('aria-hidden','true');flecha.setAttribute('aria-hidden','true');resumen.replaceChildren(corazon,titulo,flecha);
  let apertura=null,entrada=null,version=0,quererAbrir=caja.open;
  resumen.addEventListener('click',async e=>{
    e.preventDefault();quererAbrir=!quererAbrir;
    const turno=++version,abrir=quererAbrir;
    const desde=caja.open?despliegue.getBoundingClientRect().height:0;
    apertura?.cancel();entrada?.cancel();caja.open=true;
    caja.classList.toggle('recuerdos-abiertos',abrir);
    if(!abrir&&despliegue.contains(document.activeElement))resumen.focus({preventScroll:true});
    despliegue.inert=!abrir;
    if(reducir.matches){caja.open=abrir;despliegue.style.height='';return;}
    const hasta=abrir?despliegue.scrollHeight:0;
    apertura=despliegue.animate([{height:desde+'px',opacity:abrir?.25:1},{height:hasta+'px',opacity:abrir?1:0}],{duration:abrir?780:540,easing:'cubic-bezier(.22,.75,.2,1)',fill:'both'});
    if(abrir)entrada=escena.animate([{transform:'translateY(20px) scale(.975)',filter:'blur(3px)'},{transform:'translateY(0) scale(1)',filter:'blur(0)'}],{duration:850,easing:'cubic-bezier(.2,.8,.2,1)'});
    await apertura.finished.catch(()=>{});
    if(turno!==version)return;
    caja.open=abrir;apertura.cancel();apertura=null;
    if(abrir&&visible)volar();
  });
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
  const capa=crear('div','recuerdos-abejas');capa.setAttribute('aria-hidden','true');despliegue.append(capa);
  const modelo=document.querySelector('.abeja-cuerpo svg');
  if(modelo)for(let i=0;i<4;i++){const abeja=crear('span','recuerdo-abeja');abeja.append(modelo.cloneNode(true));capa.append(abeja);}
  const abejas=[...capa.children], amor=crear('span','abejitas-amor','♥');capa.append(amor);
  let generacionVuelos=0;
  function volar(){
    const generacion=++generacionVuelos;
    vuelos.forEach(a=>a.cancel());vuelos=[];
    capa.hidden=!visible||reducir.matches;
    if(capa.hidden)return;
    const w=despliegue.clientWidth-26,h=despliegue.clientHeight-28;
    const marco=despliegue.getBoundingClientRect(),flor=tarjetas[actual].querySelector('.recuerdo-rosa svg').getBoundingClientRect();
    const fx=Math.max(15,Math.min(w-8,flor.left-marco.left+flor.width*.5-12));
    const fy=Math.max(15,Math.min(h-8,flor.top-marco.top+flor.height*.28-12));
    // Dos visitantes libres y una pareja con una pequeña historia sincronizada.
    function ruta(puntos,pareja=false,lado=1){
      return Array.from({length:401},(_,n)=>{
        const t=n/400;let j=0;while(j<puntos.length-2&&t>puntos[j+1][0])j++;
        const a=puntos[j],b=puntos[j+1],u=(t-a[0])/(b[0]-a[0]);
        const previo=puntos[Math.max(0,j-1)],proximo=puntos[Math.min(puntos.length-1,j+2)];
        const curva=k=>.5*((2*a[k])+(-previo[k]+b[k])*u+(2*previo[k]-5*a[k]+4*b[k]-proximo[k])*u*u+(-previo[k]+3*a[k]-3*b[k]+proximo[k])*u*u*u);
        const x=Math.max(3,Math.min(w,curva(1))),y=Math.max(3,Math.min(h,curva(2)));
        const mirando=pareja&&t>=.39&&t<=.55;
        const sentido=mirando?lado:(b[1]>=a[1]?1:-1);
        const golpe=pareja&&t>.32&&t<.41?Math.sin((t-.32)/.09*Math.PI)*lado*68:Math.sin(t*25)*9;
        return {offset:t,transform:`translate(${x}px,${y}px) rotate(${golpe}deg) scaleX(${sentido})`};
      });
    }
    const azar=(a,b)=>a+Math.random()*(b-a);
    const punto=()=>[azar(.08,.92)*w,azar(.08,.88)*h];
    function animar(el,frames,duracion){
      vuelos=vuelos.filter(a=>{if(a.playState==='finished'||a.playState==='idle'){a.cancel();return false;}return true;});
      const a=el.animate(frames,{duration:duracion,easing:'linear',fill:'forwards'});vuelos.push(a);return a;
    }
    // Cada exploradora continúa desde donde llegó; nunca reinician todas arriba.
    function explorar(i,origen,vuelta=0){
      if(generacion!==generacionVuelos)return;
      const puntos=[[0,...origen],[.18,...punto()],[.35,...punto()]];
      if(vuelta%2===0)puntos.push([.52,fx+(i===2?-17:12),fy-8],[.59,fx+(i===2?-17:12),fy-8]);
      else puntos.push([.52,azar(.1,.9)*w,h*.88]);
      const destino=punto();puntos.push([.76,...punto()],[1,...destino]);
      const a=animar(abejas[i],ruta(puntos),azar(17000,24000));
      a.finished.then(()=>explorar(i,destino,vuelta+1)).catch(()=>{});
    }
    explorar(2,[w*.08,h*.73]);explorar(3,[w*.9,h*.37],1);
    let encuentro=0;
    function pareja(origenes){
      if(generacion!==generacionVuelos)return;
      const tipo=encuentro++%3,duracion=azar(25000,33000),cx=azar(.35,.65)*w,cy=azar(.23,.48)*h;
      const destinos=[punto(),punto()];
      const animaciones=abejas.slice(0,2).map((b,i)=>{
        const lado=i===0?1:-1;let puntos;
        if(tipo===0){
          puntos=[[0,...origenes[i]],[.12,...punto()],[.22,cx-lado*80,cy-45],[.29,cx-lado*55,cy-30],[.33,cx-lado*8,cy],[.36,cx-lado*15,cy+32],[.4,cx-lado*20,cy+65],[.46,cx-lado*20,cy+63],[.54,cx-lado*20,cy+60],[.65,...punto()],[.76,fx-lado*15,fy-12],[.81,fx-lado*15,fy-12],[.91,...punto()],[1,...destinos[i]]];
        }else if(tipo===1){
          // Se persiguen en una vuelta amplia, se separan y vuelven a cruzarse.
          puntos=[[0,...origenes[i]],[.14,w*.18+lado*16,h*.22],[.28,w*.76+lado*18,h*.13],[.42,w*.84+lado*12,h*.61],[.57,w*.3+lado*20,h*.8],[.7,w*.12+lado*14,h*.43],[.84,...punto()],[1,...destinos[i]]];
        }else{
          // Una invita a la otra a bailar alrededor de la rosa.
          puntos=[[0,...origenes[i]],[.16,...punto()],[.3,fx-lado*30,fy-65],[.42,fx-lado*22,fy-12],[.48,fx-lado*20,fy-12],[.54,fx-lado*20,fy-12],[.65,fx-lado*40,fy-70],[.8,...punto()],[1,...destinos[i]]];
        }
        return animar(b,ruta(puntos,tipo===0,lado),duracion);
      });
      amor.style.left=(tipo===2?fx+10:cx+10)+'px';amor.style.top=(tipo===2?fy-30:cy+42)+'px';
      animar(amor,[{offset:0,opacity:0,transform:'translate(-50%,8px) scale(.3)'},{offset:.42,opacity:0,transform:'translate(-50%,8px) scale(.3)'},{offset:.46,opacity:tipo===1?0:1,transform:'translate(-50%,-3px) scale(1.15)'},{offset:.5,opacity:tipo===1?0:1,transform:'translate(-50%,-8px) scale(1)'},{offset:.55,opacity:0,transform:'translate(-50%,-25px) scale(.8)'},{offset:1,opacity:0}],duracion);
      Promise.all(animaciones.map(a=>a.finished)).then(()=>pareja(destinos)).catch(()=>{});
    }
    pareja([[w*.07,h*.12],[w*.92,h*.62]]);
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
