/* Interfaz del tocadiscos; utiliza el mismo Audio y la misma lista de Sonido. */
const Tocadiscos = (() => {
  const icono = tipo => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+({
    play:'<path d="m9 5 11 7-11 7Z" fill="currentColor" stroke="none"/>',
    pause:'<path d="M8 5v14M16 5v14" stroke-width="4"/>',
    anterior:'<path d="M5 5v14m14-14L8 12l11 7Z"/>',
    siguiente:'<path d="M19 5v14M5 5l11 7-11 7Z"/>',
    sonido:'<path d="m11 4-6 5H2v6h3l6 5Zm4 4q4 4 0 8m3-11q7 7 0 14"/>',
    silencio:'<path d="m11 4-6 5H2v6h3l6 5Zm5 5 6 6m0-6-6 6"/>',
    cerrar:'<path d="m6 6 12 12M18 6 6 18"/>'
  })[tipo]+'</svg>';
  const reloj = s => {s=Number.isFinite(s)?Math.max(0,s):0;return Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');};
  let listaBotones=[];
  function sincronizar(audio,pista) {
    const sonando=!audio.paused&&!audio.ended;
    document.querySelector('.musica').classList.toggle('reproduciendo',sonando);
    const play=$('#musica-play'), mute=$('#musica-mute');
    play.innerHTML=icono(sonando?'pause':'play');play.setAttribute('aria-label',sonando?'Pausar':'Reproducir');
    mute.innerHTML=icono(audio.muted?'silencio':'sonido');mute.setAttribute('aria-label',audio.muted?'Activar sonido':'Silenciar');mute.setAttribute('aria-pressed',String(audio.muted));
    listaBotones.forEach((b,i)=>b.setAttribute('aria-current',String(i===pista)));
  }
  function iniciar(audio,canciones,seleccionar) {
    const panel=$('#musica-panel'), boton=$('#musica-boton');
    const titulo=$('#musica-titulo'),estado=$('#musica-estado'),posicion=$('#musica-posicion');
    const play=$('#musica-play'),mute=$('#musica-mute'),volumen=$('#musica-volumen').closest('label');
    const [anterior,siguiente]=panel.querySelectorAll('.musica-navegacion button');
    play.className='disco-control disco-play';mute.className='disco-control disco-mute';
    anterior.className=siguiente.className='disco-control';anterior.innerHTML=icono('anterior');siguiente.innerHTML=icono('siguiente');
    const cabecera=crear('div','disco-cabecera'),cerrar=crear('button','disco-cerrar');
    cerrar.innerHTML=icono('cerrar');cerrar.setAttribute('aria-label','Cerrar reproductor de música');
    cerrar.addEventListener('click',()=>{panel.hidden=true;boton.setAttribute('aria-expanded','false');boton.focus();});
    cabecera.append(crear('span','disco-edicion','PARA MI LYLY · LADO ♡'),cerrar);
    const escenario=crear('div','tocadiscos');escenario.setAttribute('aria-hidden','true');
    const vinilo=crear('div','vinilo'),etiqueta=crear('span','vinilo-etiqueta');
    etiqueta.innerHTML='<svg viewBox="0 0 60 70" fill="none"><path d="M30 62V35m0 16Q10 51 12 39q14 0 18 12m0-7q20 0 18-12-14 0-18 12" stroke="#bcd0a6" stroke-width="2"/><path d="M30 39C6 37 7 18 19 20C21 6 43 9 43 23C57 29 44 42 30 39Z" fill="#f0bfdc" stroke="#ffe6f7"/><path d="M19 24q12-13 19 0t-15 7q-6-8 8-8" stroke="#9862a5" stroke-width="2"/></svg>';
    vinilo.append(etiqueta);escenario.append(vinilo,crear('span','tocadiscos-brazo'));
    const subtitulo=crear('p','disco-subtitulo','La música de nuestro pequeño universo');
    const linea=crear('div','disco-linea'),avance=crear('input');avance.id='musica-avance';avance.type='range';avance.min='0';avance.max='1000';avance.step='1';avance.value='0';avance.setAttribute('aria-label','Avance de la canción');
    const tiempos=crear('div','disco-tiempos'),actual=crear('span'),duracion=crear('span');tiempos.append(actual,duracion);linea.append(avance,tiempos);
    const pintarTiempo=()=>{
      const total=Number.isFinite(audio.duration)&&audio.duration>0?audio.duration:0;
      const valor=total?audio.currentTime/total*1000:0;
      avance.disabled=!total||Boolean(audio.error);
      if(document.activeElement!==avance)avance.value=valor;
      avance.style.setProperty('--avance-musica',valor/10+'%');
      avance.setAttribute('aria-valuetext',reloj(audio.currentTime)+' de '+reloj(total));
      actual.textContent=reloj(audio.currentTime);duracion.textContent=reloj(total);
    };
    avance.addEventListener('input',()=>{if(Number.isFinite(audio.duration)&&audio.duration>0){audio.currentTime=Number(avance.value)/1000*audio.duration;pintarTiempo();}});
    avance.addEventListener('change',pintarTiempo);
    ['timeupdate','loadedmetadata','durationchange','emptied','error'].forEach(ev=>audio.addEventListener(ev,pintarTiempo));
    const controles=crear('div','disco-controles');controles.append(anterior,play,siguiente);
    const volumenFila=crear('div','disco-volumen');volumenFila.append(mute,volumen);
    const lista=crear('details','disco-lista');lista.append(crear('summary','','Nuestras canciones'));
    listaBotones=canciones.map((c,i)=>{
      const b=crear('button','disco-cancion');b.append(crear('span','disco-numero',String(i+1).padStart(2,'0')),crear('span','',c.titulo));
      b.setAttribute('aria-label','Escuchar '+c.titulo);b.addEventListener('click',()=>seleccionar(i));lista.append(b);return b;
    });
    panel.setAttribute('role','region');panel.setAttribute('aria-label','Tocadiscos de Lyly');
    panel.replaceChildren(cabecera,escenario,titulo,subtitulo,linea,controles,volumenFila,lista,estado,posicion);
    const mini=crear('span','mini-vinilo');mini.setAttribute('aria-hidden','true');mini.append(crear('span','','♡'));boton.replaceChildren(mini);
    document.addEventListener('visibilitychange',()=>document.querySelector('.musica').classList.toggle('disco-en-pausa',document.hidden));
    pintarTiempo();
  }
  return {iniciar,sincronizar};
})();
