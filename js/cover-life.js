/* La rosa despierta y una mensajera acompaña la entrada al universo. */
(() => {
  const portada=document.querySelector('#portada'),arte=document.querySelector('#portada-arte');
  if(window.MEDIA.portada)return;
  fetch('assets/images/portada/universo-lyly.svg?v=20261209-flor').then(r=>{if(!r.ok)throw Error('Portada');return r.text();}).then(texto=>{
    const doc=new DOMParser().parseFromString(texto,'image/svg+xml');
    if(doc.querySelector('parsererror'))return;
    const svg=document.importNode(doc.documentElement,true);svg.classList.add('portada-ilustracion-viva');svg.setAttribute('aria-hidden','true');
    arte.replaceChildren(svg);
    const modelo=document.querySelector('.abeja-cuerpo svg');if(!modelo)return;
    const mensajera=document.createElement('span');mensajera.className='portada-mensajera';mensajera.setAttribute('aria-hidden','true');mensajera.append(modelo.cloneNode(true));portada.append(mensajera);
    const reducir=matchMedia('(prefers-reduced-motion: reduce)');
    let vuelo=null,terminado=false;
    const detener=()=>{vuelo?.cancel();vuelo=null;portada.classList.remove('portada-viva');mensajera.classList.remove('mensajera-volando');mensajera.hidden=true;terminado=false;};
    function despertar() {
      if(portada.hidden||portada.classList.contains('saliendo'))return;
      portada.classList.add('portada-viva');
      const base=portada.getBoundingClientRect(),boton=document.querySelector('#abrir').getBoundingClientRect();
      const matriz=svg.getScreenCTM();if(!matriz)return;
      const flor=new DOMPoint(300,100).matrixTransform(matriz);
      const x=flor.x-base.left,y=flor.y-base.top;
      const fin=[Math.min(portada.clientWidth-35,boton.right-base.left-28),boton.top-base.top-19];
      const puntos=[[12,Math.max(15,y-50)],[x-65,y-35],[x+15,y-10],[x+15,y-10],[x-65,y+5],[15,y+90],[18,fin[1]-65],fin,fin];
      if(terminado||reducir.matches){mensajera.hidden=false;mensajera.style.transform=`translate(${fin[0]}px,${fin[1]}px)`;return;}
      vuelo?.cancel();mensajera.hidden=false;mensajera.classList.add('mensajera-volando');
      const frames=Array.from({length:161},(_,i)=>{
        const t=i/160,z=t*(puntos.length-1),k=Math.min(puntos.length-2,Math.floor(z)),u=z-k;
        const a=puntos[Math.max(0,k-1)],b=puntos[k],c=puntos[k+1],d=puntos[Math.min(puntos.length-1,k+2)];
        const v=e=>.5*(2*b[e]+(-a[e]+c[e])*u+(2*a[e]-5*b[e]+4*c[e]-d[e])*u*u+(-a[e]+3*b[e]-3*c[e]+d[e])*u*u*u);
        const sentido=c[0]>=b[0]?1:-1;
        return{offset:t,opacity:Math.min(1,t*15),transform:`translate(${Math.max(5,Math.min(portada.clientWidth-35,v(0)))}px,${v(1)}px) rotate(${Math.sin(t*Math.PI*5)*8}deg) scaleX(${sentido})`};
      });
      const a=mensajera.animate(frames,{duration:11000,delay:2600,easing:'linear',fill:'both'});vuelo=a;
      a.finished.then(()=>{if(vuelo!==a)return;mensajera.style.transform=frames.at(-1).transform;mensajera.classList.remove('mensajera-volando');terminado=true;a.cancel();vuelo=null;}).catch(()=>{});
    }
    new MutationObserver(cambios=>{
      const cambioReal=cambios.some(c=>c.attributeName==='hidden'||String(c.oldValue||'').split(/\s+/).includes('saliendo')!==portada.classList.contains('saliendo'));
      if(!cambioReal)return;
      if(portada.hidden||portada.classList.contains('saliendo'))detener();else despertar();
    }).observe(portada,{attributes:true,attributeFilter:['hidden','class'],attributeOldValue:true});
    new ResizeObserver(()=>{if(!portada.hidden&&!vuelo)despertar();}).observe(portada);
    document.addEventListener('visibilitychange',()=>{if(vuelo){document.hidden?vuelo.pause():vuelo.play();}});
    reducir.addEventListener('change',()=>{detener();despertar();});
    despertar();
  }).catch(()=>{/* La ilustración original permanece disponible si no se puede cargar. */});
})();
