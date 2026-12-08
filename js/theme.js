(() => {
  const trazos = {
    universo: '<path d="m3 11 9-8 9 8M5 10v11h5v-7h4v7h5V10"/>',
    cuento: '<path d="M12 5C8 2 3 3 2 4v16c3-2 7-1 10 1 3-2 7-3 10-1V4c-3-2-7-1-10 1Zm0 0v16"/>',
    recuerdos: '<path d="m12 2 3 6.5 7 .9-5 5 1.2 7L12 18l-6.2 3.4 1.2-7-5-5 7-.9Z"/>',
    voz: '<path d="M9 18V5l11-2v13M9 8l11-2"/><ellipse cx="6" cy="18" rx="3" ry="2.5"/><ellipse cx="17" cy="16" rx="3" ry="2.5"/>',
    carta: '<rect x="2" y="5" width="20" height="16" rx="3"/><path d="m3 7 9 7 9-7M12 5c-4-5-8 0 0 5 8-5 4-10 0-5Z"/>',
    descanso: '<path d="M19 15A8 8 0 0 1 9 4a9 9 0 1 0 10 11Z"/>'
  };
  const icono = id => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + trazos[id] + '</svg>';
  document.querySelectorAll('.menu a').forEach(a => { const id = a.hash.slice(1); if (trazos[id]) a.querySelector('span').innerHTML = icono(id); });
  document.querySelectorAll('.planetas a').forEach(a => { const id = a.hash.slice(1); if (trazos[id]) a.querySelector('i').innerHTML = icono(id); });
  const h = document.querySelector('#t-universo');
  h.replaceChildren(document.createTextNode('Hay un pequeño universo que quiero mostrarte,'));
  const rosa = document.createElement('em'); rosa.textContent = 'mi rosa ♡'; h.append(rosa);
  const nota = document.createElement('span'); nota.className='musica-nota'; nota.innerHTML=icono('voz');
  document.querySelector('#musica-boton').prepend(nota);
})();
