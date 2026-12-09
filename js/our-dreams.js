/* Planes pequeños, sueños grandes y espacio para elegirlos entre los dos. */
(() => {
  const lugar=document.querySelector('#rincon-nosotros');if(!lugar)return;
  const planes=[
    ['cine','Otra película, de tu mano','Volver al cine contigo, compartir algo rico y salir hablando de nuestra parte favorita. Aunque ya sabes: mi parte favorita también sería estar a tu lado.','m4 7 16-3 1 5-16 3Zm1 5h16v9H5Zm3-6 3 4m3-5 3 4'],
    ['cocina','Una receta y nuestras ocurrencias','Preparar algo juntos, equivocarnos un poquito y reírnos mucho. Quiero esos días sencillos en los que hasta lavar los platos se vuelva un recuerdo nuestro.','M7 3v7m-3-7v4q0 4 6 0V3M7 11v10M17 3q-4 6 0 9V3Zm0 9v9'],
    ['paseo','Una tarde sin apuro','Caminar, buscar un lugar bonito y conversar sin mirar tanto la hora. Que tengamos espacio para escucharnos y para esas ocurrencias tuyas que tanto amo.','M12 21s-8-7-8-12a8 8 0 0 1 16 0c0 5-8 12-8 12ZM9 9a3 3 0 1 0 6 0 3 3 0 0 0-6 0'],
    ['metas','Celebrar un logro tuyo','Quiero verte descubrir tu camino y cumplir tus metas. Medicina, enfermería o el sueño que tú elijas: me ilusiona poder decirte, mirándote a los ojitos, cuánto admiro tu esfuerzo.','m2 8 10-5 10 5-10 5Zm4 3v6q6 5 12 0v-6m4-3v9'],
    ['charla','Hablar de nuestro mañana','Encontrar un momento tranquilo, en persona, para contarnos qué queremos, qué nos da miedo y cómo nos gustaría acompañarnos. Escucharte también es una forma de amarte.','M4 4h16v12H9l-5 4V4Zm4 5h8m-8 4h5'],
    ['sencillo','Un día cualquiera contigo','No todo tiene que ser enorme. Una merienda, una foto inesperada, verte sonreír. Quiero ser testigo de tus ocurrencias y de tus logros, desde lo más simple hasta esos sueños gigantes.','M12 20S3 15 3 8a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 7-9 12-9 12Z']
  ];
  const clave='lyly-planes-v1';let hechos=new Set();
  try{const guardados=JSON.parse(localStorage.getItem(clave)||'[]');if(Array.isArray(guardados))hechos=new Set(guardados.filter(id=>planes.some(p=>p[0]===id)));}catch{}
  if(window.FIREBASE_CONFIG)hechos.clear();
  const caja=crear('section','suenos-compartidos');caja.setAttribute('aria-labelledby','suenos-titulo');
  const arriba=crear('p','suenos-etiqueta','Todavía hay tantas primeras veces…');
  const titulo=crear('h3','','Nos queda por vivir');titulo.id='suenos-titulo';
  const intro=crear('p','suenos-intro','Quiero ser testigo de tus ocurrencias y de tus logros, mi Lyly. Estas son algunas ilusiones que me gustaría compartir contigo, si tú también las eliges.');
  const cinta=crear('div','suenos-cinta');cinta.setAttribute('role','region');cinta.setAttribute('aria-label','Nuestros planes, desliza para descubrirlos');cinta.tabIndex=0;
  const estado=crear('p','suenos-estado');estado.setAttribute('aria-live','polite');
  const controles=crear('div','suenos-controles'),anterior=crear('button','','←'),siguiente=crear('button','','→'),numero=crear('span');
  anterior.type=siguiente.type='button';anterior.setAttribute('aria-label','Plan anterior');siguiente.setAttribute('aria-label','Plan siguiente');controles.append(anterior,numero,siguiente);
  const nota=crear('p','suenos-nota','Cada plan cumplido se recuerda en este navegador. Podemos cambiar de idea y soñar otros también.');
  caja.append(arriba,titulo,intro,cinta,controles,estado,nota);lugar.querySelector('.rincon-descripcion').after(caja);
  let actual=0,conectado=!window.FIREBASE_CONFIG;const botones=[];
  if(window.FIREBASE_CONFIG)nota.textContent='Entra a su espacio para guardar los planes en ambos celulares. Los cambios anteriores de este navegador no se suben automáticamente.';
  const tarjetas=planes.map(([id,nombre,texto,dibujo],i)=>{
    const tarjeta=crear('article','sueno-tarjeta');
    const icono=crear('div','sueno-icono');icono.setAttribute('aria-hidden','true');icono.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="'+dibujo+'"/></svg>';
    const etiqueta=crear('p','sueno-numero','Un pequeño sueño · '+String(i+1).padStart(2,'0'));
    const h=crear('h4','',nombre),p=crear('p','sueno-palabras',texto),boton=crear('button','sueno-cumplido');boton.type='button';
    boton.addEventListener('click',async()=>{
      if(!conectado)return;
      const cumplir=!hechos.has(id);
      if(window.FIREBASE_CONFIG){try{await window.EspacioLyly.guardar(id,cumplir);}catch{estado.textContent='El cambio no pudo confirmarse. Revisa el estado de conexión de su espacio.';return;}}
      else {if(cumplir)hechos.add(id);else hechos.delete(id);pintar();
      try{localStorage.setItem(clave,JSON.stringify([...hechos]));}catch{estado.textContent+=' No se pudo guardar el cambio en este navegador.';}
      }
      if(cumplir&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
        icono.animate([{transform:'scale(1)'},{transform:'scale(1.18) rotate(-8deg)'},{transform:'scale(1)'}],{duration:650,easing:'ease-out'});
        for(let n=0;n<5;n++){const petalo=crear('span','sueno-destello','♡');petalo.setAttribute('aria-hidden','true');petalo.style.setProperty('--salto',(n-2)*24+'px');petalo.style.left=(35+n*7)+'%';tarjeta.append(petalo);petalo.addEventListener('animationend',()=>petalo.remove(),{once:true});}
      }
    });
    botones.push(boton);tarjeta.append(icono,etiqueta,h,p,boton);cinta.append(tarjeta);return tarjeta;
  });
  function pintar(){botones.forEach((b,i)=>{const si=hechos.has(planes[i][0]);b.disabled=!conectado;b.setAttribute('aria-pressed',String(si));b.textContent=si?'♡ Ya lo vivimos · desmarcar':'Guardar como un plan cumplido';tarjetas[i].classList.toggle('sueno-vivido',si);});estado.textContent=hechos.size?hechos.size+' de '+planes.length+' sueños ya tienen un recuerdo.':'Aún nos quedan todos estos recuerdos por crear.';}
  function posicion(i){actual=i;numero.textContent=(i+1)+' / '+planes.length;anterior.disabled=i===0;siguiente.disabled=i===planes.length-1;}
  function ir(i){i=Math.max(0,Math.min(planes.length-1,i));cinta.scrollTo({left:tarjetas[i].offsetLeft-cinta.offsetLeft,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}
  anterior.addEventListener('click',()=>ir(actual-1));siguiente.addEventListener('click',()=>ir(actual+1));
  cinta.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();ir(actual+(e.key==='ArrowRight'?1:-1));}});
  const obs=new IntersectionObserver(entradas=>{entradas.forEach(e=>{if(e.isIntersecting&&e.intersectionRatio>.65)posicion(tarjetas.indexOf(e.target));});},{root:cinta,threshold:.7});tarjetas.forEach(t=>obs.observe(t));
  window.PlanesLyly={
    recibir(ids){hechos=new Set(ids.filter(id=>planes.some(p=>p[0]===id)));pintar();},
    conexion(valor){conectado=valor;pintar();if(valor)nota.textContent='Los planes se comparten entre sus dos cuentas. Podemos cambiar de idea y soñar otros también.';}
  };
  posicion(0);pintar();
})();
