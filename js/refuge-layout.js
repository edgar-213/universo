(() => {
  const rincon = document.querySelector('#descanso');
  const mensajes = rincon.querySelector('#mensajes');
  const grupos = [
    ['hoy', 'Para hoy', 'Un sobre, un poquito de compañía.', [mensajes, rincon.querySelector('.abrazo-lyly')]],
    ['jardin', 'Tu jardín', 'Aquí florecen las pequeñas cosas que amo de ti.', [rincon.querySelector('.jardin-lyly')]],
    ['nosotros', 'Nosotros', 'Recuerdos y palabras que solo suenan así entre tú y yo.', [rincon.querySelector('.pacto-treinta'), rincon.querySelector('.caja-ocurrencias')]]
  ];
  const selector = crear('div', 'rincon-selector');
  selector.setAttribute('role', 'tablist'); selector.setAttribute('aria-label', 'Explorar tu rincón');
  mensajes.before(selector);
  const paneles = grupos.map(([id, titulo, descripcion, elementos], i) => {
    const panel = crear('div', 'rincon-panel'); panel.id = 'rincon-' + id;
    panel.setAttribute('role', 'tabpanel'); panel.setAttribute('aria-labelledby', 'elegir-' + id);
    panel.hidden = i !== 0;
    panel.append(crear('p', 'rincon-descripcion', descripcion));
    elementos.filter(Boolean).forEach(el => panel.append(el)); rincon.append(panel);
    const b = crear('button', 'rincon-opcion', titulo); b.id = 'elegir-' + id;
    b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', panel.id);
    b.setAttribute('aria-selected', String(i === 0)); b.tabIndex = i === 0 ? 0 : -1;
    selector.append(b); return { panel, b };
  });
  const elegir = (indice, enfocar = false) => paneles.forEach(({panel,b}, i) => {
    panel.hidden = i !== indice; b.setAttribute('aria-selected', String(i === indice)); b.tabIndex = i === indice ? 0 : -1;
    if (enfocar && i === indice) b.focus();
  });
  paneles.forEach(({b},i) => {
    b.addEventListener('click', () => elegir(i));
    b.addEventListener('keydown', e => {
      const destino = {ArrowRight:(i+1)%3, ArrowLeft:(i+2)%3, Home:0, End:2}[e.key];
      if (destino !== undefined) { e.preventDefault(); elegir(destino,true); }
    });
  });
  const sellos = ['☂', '☁', '☾', '✧', '✦', '☕', '❀', '♡'];
  mensajes.querySelectorAll('.refugio-carta').forEach((carta,i) => {
    carta.querySelector('.refugio-icono').textContent = sellos[i];
    const firma = crear('p', 'refugio-firma', 'Con cariño, tu simple mortal ♡');
    carta.querySelector('.refugio-texto').append(firma);
  });
})();
