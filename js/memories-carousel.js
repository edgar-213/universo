/* Cada foto tiene su momento; Lyly elige el ritmo del recorrido. */
(() => {
  const album=$('#album'),datos=window.MEDIA.recuerdos;
  if(!datos.length)return;
  const originales=[...album.querySelectorAll('.polaroid')];
  const carrusel=crear('div','recuerdos-carrusel');
  carrusel.setAttribute('role','region');carrusel.setAttribute('aria-roledescription','carrusel');carrusel.setAttribute('aria-label','Nuestros recuerdos');carrusel.tabIndex=0;
  const cabecera=crear('div','recuerdo-cabecera'),numero=crear('span','recuerdo-numero'),adorno=crear('span','recuerdo-simbolo','♡');adorno.setAttribute('aria-hidden','true');
  cabecera.append(crear('span','recuerdo-etiqueta','Instantes de nuestro nosotros'),adorno,numero);
  const escenario=crear('div','recuerdo-escenario');
  const foto=crear('button','recuerdo-principal');foto.type='button';
  const pie=crear('div','recuerdo-dedicatoria');
  const leyenda=crear('p','recuerdo-frase');leyenda.setAttribute('aria-live','polite');leyenda.setAttribute('aria-atomic','true');
  pie.append(crear('span','recuerdo-comillas','“'),leyenda,crear('span','recuerdo-firma','Un instante nuestro. Un lugar entre mis estrellas.'));
  const controles=crear('div','recuerdo-controles');
  const anterior=crear('button','recuerdo-flecha'),siguiente=crear('button','recuerdo-flecha');
  const flecha=lado=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${lado?'m9 5 7 7-7 7':'m15 5-7 7 7 7'}"/></svg>`;
  anterior.innerHTML=flecha(false);siguiente.innerHTML=flecha(true);anterior.setAttribute('aria-label','Recuerdo anterior');siguiente.setAttribute('aria-label','Recuerdo siguiente');
  const pista=crear('p','recuerdo-ayuda','Desliza para recordar · toca la foto para ampliarla');controles.append(anterior,pista,siguiente);
  escenario.append(foto);carrusel.append(cabecera,escenario,pie,controles);album.before(carrusel);
  album.classList.add('album-miniaturas');album.setAttribute('role','group');album.setAttribute('aria-label','Elegir un recuerdo');
  album.replaceChildren();
  let actual=0,solicitud=0,animacion=null,tacto=null,ignorarClick=false;
  const miniaturas=originales.map((b,i)=>{
    const mini=b.cloneNode(true);mini.classList.add('miniatura-recuerdo');mini.setAttribute('aria-label',`Ver recuerdo ${i+1}: ${datos[i].leyenda}`);
    mini.addEventListener('click',()=>ir(i));album.append(mini);return mini;
  });
  function marco(dato) {
    const caja=crear('span','recuerdo-foto'+(dato.giro?' recuerdo-girada':''));
    const img=crear('img');img.src=dato.archivo;img.alt=dato.leyenda;img.decoding='async';
    if(dato.giro)caja.style.setProperty('--giro-recuerdo',dato.giro+'deg');
    img.addEventListener('error',()=>caja.replaceChildren(crear('span','recuerdo-error','Este recuerdo no pudo cargar. Prueba con la siguiente foto.')),{once:true});
    caja.append(img);return caja;
  }
  async function ir(indice,animar=true) {
    const destino=(indice+datos.length)%datos.length,turno=++solicitud;
    const nuevo=marco(datos[destino]);
    try{await nuevo.querySelector('img').decode();}catch{}
    if(turno!==solicitud)return;
    const direccion=destino>=actual?1:-1;
    animacion?.cancel();actual=destino;
    foto.replaceChildren(nuevo);foto.setAttribute('aria-label','Ampliar recuerdo '+(actual+1)+': '+datos[actual].leyenda);
    leyenda.textContent=datos[actual].leyenda;numero.textContent=String(actual+1).padStart(2,'0')+' / '+String(datos.length).padStart(2,'0');
    miniaturas.forEach((b,i)=>b.setAttribute('aria-current',String(i===actual)));
    if(animar&&!sinMovimiento.matches){
      animacion=escenario.animate([{opacity:.25,transform:`translateX(${direccion*22}px) scale(.985)`},{opacity:1,transform:'translateX(0) scale(1)'}],{duration:600,easing:'cubic-bezier(.2,.8,.2,1)'});
      pie.animate([{opacity:.25,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}],{duration:650,easing:'ease-out'});
    }
    // Mantiene la miniatura elegida a la vista sin mover verticalmente la página.
    const mini=miniaturas[actual];album.scrollTo({left:mini.offsetLeft-album.offsetLeft-album.clientWidth/2+mini.clientWidth/2,behavior:sinMovimiento.matches?'auto':'smooth'});
    [actual-1,actual+1].forEach(i=>{const img=new Image();img.src=datos[(i+datos.length)%datos.length].archivo;});
  }
  anterior.addEventListener('click',()=>ir(actual-1));siguiente.addEventListener('click',()=>ir(actual+1));
  foto.addEventListener('click',()=>{if(!ignorarClick)Galeria.abrir(actual);});
  carrusel.addEventListener('keydown',e=>{
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();ir(actual+(e.key==='ArrowRight'?1:-1));}
  });
  escenario.addEventListener('touchstart',e=>{tacto={x:e.touches[0].clientX,y:e.touches[0].clientY};ignorarClick=false;},{passive:true});
  escenario.addEventListener('touchend',e=>{
    if(!tacto)return;
    const dx=e.changedTouches[0].clientX-tacto.x,dy=e.changedTouches[0].clientY-tacto.y;tacto=null;
    if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3){ignorarClick=true;ir(actual+(dx<0?1:-1));setTimeout(()=>ignorarClick=false,400);}
  },{passive:true});
  escenario.addEventListener('touchcancel',()=>{tacto=null;},{passive:true});
  // Las dedicatorias extensas siguen disponibles sin alargar el álbum al entrar.
  const dedicatorias=document.querySelector('.dedicatorias');
  if(dedicatorias){const caja=crear('details','recuerdos-cartitas');caja.append(crear('summary','','Hay recuerdos que merecen unas palabras más ♡'));dedicatorias.before(caja);caja.append(dedicatorias);}
  ir(0,false);
})();
