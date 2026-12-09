(() => {
  const vista=$('#despedida'),detalle=$('#cierre-mensaje'),semilla=$('#florecer-futuro');
  const invitacion=crear('div','invitacion-final');
  invitacion.append(crear('p','','Mi niña, todavía me queda algo por decirte…'));
  const entrar=crear('button','boton','Una última cosa, mi Lyly ♡');
  entrar.addEventListener('click',()=>$('#papel').dispatchEvent(new Event('guardar-para-final')));
  invitacion.append(entrar);$('#papel > .enlace').before(invitacion);
  window.CIERRE.parrafos.forEach(texto=>$('#cierre-prosa').append(crear('p','',texto)));
  $('#cierre-camino').innerHTML='<svg viewBox="0 0 600 200" fill="none"><path d="M95 178Q100 90 240 128T505 36" class="sendero-final"/><g class="estrellas-final">'+[[115,150],[170,124],[245,129],[322,133],[395,107],[452,73],[505,36]].map(([x,y],i)=>`<path style="--espera:${i*.27}s" d="m${x} ${y-7} 2 5 5 2-5 2-2 5-2-5-5-2 5-2Z"/>`).join('')+'<path d="M79 180v-43m0 24q-22-1-22-16 18 0 22 16m0-12q20 0 20-14-16 0-20 14" stroke="#9fba9c" stroke-width="2"/><path d="M79 138c-31 0-28-25-12-24 1-17 27-17 27 0 19 6 8 26-15 24Z" fill="#d3a3e7" stroke="#f2d2f6"/><path d="M69 120q14-14 18 0t-14 5q-4-8 8-6" stroke="#f6dff9"/></g></svg>';
  semilla.innerHTML='<svg viewBox="0 0 180 210" aria-hidden="true"><ellipse cx="90" cy="190" rx="55" ry="9" fill="#cfa8df20"/><g class="futuro-rosa"><path d="M90 189q-7-39 0-89" stroke="#a8c4a6" stroke-width="3" fill="none"/><path d="M87 160q-37 0-32-27 25 0 32 27m3-20q35 0 33-27-25 0-33 27" fill="#95ad91"/><g class="futuro-petalos"><path d="M90 110C47 107 40 75 55 62C45 37 78 30 91 47C113 23 141 49 128 65C147 91 119 114 90 110Z" fill="#d6a9e9" stroke="#f5d9fb"/><path d="M55 62q19 46 61 23m-47-37q-14 37 19 43 38 0 28-36M79 60c6-16 32-6 24 11-8 17-29 1-17-7q12-7 10 4" stroke="#f8e2fc" stroke-width="2" fill="none"/></g></g><g class="futuro-brote"><path d="M90 190v-22" stroke="#b0c5a7" stroke-width="2"/><path d="M90 180q-25 0-22-18 18 0 22 18m0-6q22 0 22-17-18 1-22 17" fill="#aac5a0"/></g></svg>';
  detalle.addEventListener('toggle',()=>{if(detalle.open)$('#cierre-semilla').hidden=false;});
  semilla.addEventListener('click',()=>{
    if(semilla.getAttribute('aria-expanded')==='true')return;
    semilla.classList.add('ha-florecido');semilla.setAttribute('aria-expanded','true');semilla.setAttribute('aria-label','Tu rosa de los sueños ha florecido');
    $('#cierre-promesa').hidden=false;
  });
  if(window.CIERRE.audio){
    const caja=$('#cierre-voz');caja.hidden=false;detalle.insertBefore(caja,$('#cierre-prosa'));
    const audio=document.createElement('audio');audio.id='grabacion-final';audio.controls=true;audio.preload='metadata';audio.src=window.CIERRE.audio;
    audio.setAttribute('aria-label','Mensaje de tu simple mortal para esta nueva etapa');
    const estado=crear('p','cierre-voz-estado','Al abrir este mensaje escucharás mi voz. Puedes pausarla cuando quieras.');estado.setAttribute('aria-live','polite');
    caja.append(crear('p','cierre-voz-titulo','Esto también quería decírtelo mirándote a los ojitos'),audio,estado);
    Sonido.prepararVoz(audio);
    const resumen=detalle.querySelector('summary');
    resumen.replaceChildren(document.createTextNode('Abrir mensaje y escuchar mi voz'),crear('span','','♡'));
    resumen.lastChild.setAttribute('aria-hidden','true');
    let fin=null,ciclo=0,leido=false;
    const cancelarCierre=()=>{ciclo++;fin?.cancel();fin=null;};
    const pausar=()=>{audio.pause();};
    resumen.addEventListener('click',()=>{
      cancelarCierre();
      if(detalle.open){pausar();return;}
      // Se inicia dentro del toque para que también funcione en celulares.
      audio.currentTime=0;
      estado.textContent='Preparando mi mensaje para ti…';
      Sonido.tocarVoz(audio).catch(()=>{estado.textContent='Pulsa reproducir para escucharme. También puedes leer a tu ritmo.';});
    });
    detalle.addEventListener('toggle',()=>{if(!detalle.open){cancelarCierre();pausar();}});
    audio.addEventListener('playing',()=>{estado.textContent='Mi voz para ti. La música queda bajita mientras me escuchas.';});
    audio.addEventListener('pause',()=>{if(!audio.ended)estado.textContent='En pausa. Sigue cuando tú quieras, mi Lyly.';});
    audio.addEventListener('error',()=>{estado.textContent='No se pudo cargar mi grabación. Puedes leer el mensaje y volver a intentarlo.';});
    audio.addEventListener('ended',async()=>{
      cancelarCierre();const actual=ciclo;leido=true;
      estado.textContent='Con todo mi amor, tu simple mortal. Puedes volver a escucharme.';
      if(!detalle.open||vista.hidden)return;
      const contenido=$('#cierre-prosa');
      if(!sinMovimiento.matches){
        fin=contenido.animate([{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(-6px)'}],{duration:650,easing:'ease-in-out',fill:'forwards'});
        await fin.finished.catch(()=>{});
      }
      if(actual!==ciclo||vista.hidden)return;
      const teniaFoco=detalle.contains(document.activeElement);
      detalle.open=false;fin?.cancel();fin=null;
      resumen.replaceChildren(document.createTextNode('Volver a abrir y escuchar'),crear('span','','♡'));
      resumen.lastChild.setAttribute('aria-hidden','true');
      if(teniaFoco)resumen.focus({preventScroll:true});
      if(resumen.getBoundingClientRect().bottom<0)resumen.scrollIntoView({block:'center',behavior:sinMovimiento.matches?'auto':'smooth'});
    });
    new MutationObserver(()=>{
      if(vista.hidden){cancelarCierre();pausar();detalle.open=false;}
      else if(leido)estado.textContent='Puedes abrirlo otra vez: mi mensaje empieza desde el principio.';
    }).observe(vista,{attributes:true,attributeFilter:['hidden']});
  }
  const encender=()=>vista.classList.toggle('cierre-visible',!vista.hidden);
  new MutationObserver(encender).observe(vista,{attributes:true,attributeFilter:['hidden']});encender();
})();
