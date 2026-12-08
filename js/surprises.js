(() => {
  const rincon = document.querySelector('#descanso');
  const bloque = (clase, titulo, intro) => {
    const el = crear('article', 'sorpresa ' + clase);
    el.append(crear('p', 'sorpresa-etiqueta', 'Solo entre nosotros'), crear('h3', '', titulo), crear('p', 'sorpresa-intro', intro));
    rincon.append(el); return el;
  };
  const razones = [
    ['ojitos', 'Tus ojitos', 'Porque tus ojitos son mi debilidad. Me encanta mirarte y reconocer esa mirada tan tuya.'],
    ['ocurrencias', 'Tus ocurrencias', 'Porque sales con cada ocurrencia que me dejas sonriendo como tonto. Me encanta conocerte así, siendo tú.'],
    ['sonrisa', 'Tu sonrisa', 'Porque una sonrisa tuya hace más bonito un día pesado. Qué suerte poder verte sonreír, mi Lyly.'],
    ['suenos', 'Tus sueños', 'Porque quiero ser testigo de tus logros y conocer esos sueños que todavía estás construyendo.'],
    ['nosotros', 'Nuestra historia', 'Porque no tuvimos que esperar hasta los 30 para elegirnos. Amo cómo empezó nuestro nosotros.'],
    ['tu', 'Porque eres tú', 'Porque amo seguir descubriéndote: tu voz, tus ideas, tus pequeños detalles. Mi niña más bonita del mundo mundial.']
  ];
  const jardin = bloque('jardin-lyly', 'Un jardín para mi rosa', 'Toca una semilla. Cada flor guarda algo que amo de ti.');
  const semillas = crear('div', 'semillas');
  let abiertas = new Set();
  try { const datos = JSON.parse(localStorage.getItem('lyly-jardin-v1') || '[]'); if (Array.isArray(datos)) abiertas = new Set(datos.filter(id => razones.some(r => r[0] === id))); } catch {}
  const mensaje = crear('p', 'jardin-mensaje', 'Mi niña, este jardín va floreciendo contigo.'); mensaje.setAttribute('aria-live', 'polite');
  const cuenta = crear('p', 'jardin-cuenta');
  const actualizar = () => { cuenta.textContent = abiertas.size === razones.length ? 'Todas tus flores están despiertas. Puedes volver a tocarlas para leer sus mensajes. ♡' : `${abiertas.size} de ${razones.length} flores despiertas`; };
  razones.forEach(([id, nombre, texto], i) => {
    const b = crear('button', 'semilla'); b.style.setProperty('--tono-flor', ['#d8b5f8','#e9b7d5','#c8b8ff','#e1c7fa','#cbb3e9','#efc4eb'][i]);
    b.innerHTML = '<svg viewBox="0 0 100 130" aria-hidden="true"><ellipse class="tierra" cx="50" cy="117" rx="32" ry="7"/><g class="flor-crece"><path d="M50 115V53" stroke="#96b7a3" stroke-width="3"/><path d="M50 96c-21-1-25-16-25-16 19-2 25 16 25 16Zm0-13c21-1 25-16 25-16-19-2-25 16-25 16Z" fill="#96b7a3"/><g class="corola"><ellipse cx="50" cy="37" rx="12" ry="21"/><ellipse cx="50" cy="37" rx="12" ry="21" transform="rotate(72 50 51)"/><ellipse cx="50" cy="37" rx="12" ry="21" transform="rotate(144 50 51)"/><ellipse cx="50" cy="37" rx="12" ry="21" transform="rotate(216 50 51)"/><ellipse cx="50" cy="37" rx="12" ry="21" transform="rotate(288 50 51)"/><circle cx="50" cy="51" r="10" fill="#f5dba5"/></g></g><ellipse class="grano" cx="50" cy="111" rx="7" ry="10" transform="rotate(25 50 111)"/></svg>';
    b.append(crear('span', '', nombre));
    const pintar = () => { b.classList.toggle('florecida', abiertas.has(id)); b.setAttribute('aria-label', (abiertas.has(id) ? 'Leer la flor: ' : 'Hacer florecer: ') + nombre); };
    pintar();
    b.addEventListener('click', () => { abiertas.add(id); pintar(); mensaje.textContent = texto; actualizar(); try { localStorage.setItem('lyly-jardin-v1', JSON.stringify([...abiertas])); } catch {} });
    semillas.append(b);
  });
  jardin.append(semillas, mensaje, cuenta); actualizar();

  const pacto = bloque('pacto-treinta', 'Teníamos un trato…', 'Un pequeño recuerdo que todavía me hace sonreír.');
  const caja = crear('details', 'cajita-recuerdo');
  caja.append(crear('summary', '', 'Abrir nuestro pacto de los 30 ♡'), crear('p', '', 'Decíamos que, si a los 30 no encontrábamos pareja, seríamos novios. Y tú te ponías triste pensando que yo sí encontraría a alguien y tú te quedarías solita. Ouu, mi ternurita :c.'), crear('p', '', 'Pero no tuvimos que esperar hasta los 30, mi Lyly. Terminamos eligiéndonos mucho antes, aquel 17 de julio de 2024. Amo que este recuerdo también sea parte de nuestra historia.'));
  pacto.append(caja);

  const abrazo = bloque('abrazo-lyly', 'Te dejo un abrazo aquí', 'Si te apetece, mantén el corazón un momentito. Con el teclado, pulsa Enter.');
  const corazon = crear('button', 'corazon-abrazo', '♡'); corazon.setAttribute('aria-label', 'Recibir un abrazo de tu simple mortal');
  const respuesta = crear('p', 'abrazo-respuesta', 'Un poquito de cariño, a tu ritmo.'); respuesta.setAttribute('aria-live', 'polite');
  let temporizador = null;
  const cancelar = () => { clearTimeout(temporizador); temporizador = null; corazon.classList.remove('abrazando'); };
  const completar = () => { cancelar(); corazon.classList.add('abrazo-recibido'); respuesta.textContent = 'Aquí va un abrazo suave de tu simple mortal, mi niña. Quédate un ratito si te hace bien. ♡'; };
  corazon.addEventListener('pointerdown', e => { if (e.button !== 0) return; cancelar(); corazon.classList.remove('abrazo-recibido'); corazon.setPointerCapture(e.pointerId); corazon.classList.add('abrazando'); temporizador = setTimeout(completar, 1600); });
  ['pointerup','pointercancel','lostpointercapture','blur'].forEach(ev => corazon.addEventListener(ev, cancelar));
  corazon.addEventListener('click', e => { if (e.detail === 0) completar(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) cancelar(); }); addEventListener('hashchange', cancelar);
  abrazo.append(corazon, respuesta);

  const ocurrencias = bloque('caja-ocurrencias', 'Nuestro pequeño idioma', 'Frases que suenan mucho más bonitas porque son nuestras.');
  const lista = crear('div', 'ocurrencias-lista');
  [
    ['Muejeje', 'Sí, soy un loco enamorado de ti. Y lo digo abiertamente. Muejeje ♡'],
    ['Tu simple mortal', 'Yo, con mis nervios y mis ocurrencias, construyéndole un universo a mi Lyly.'],
    ['Mini Lulu o mini Lyly', 'Así le ponemos nombre a ese futuro que hemos imaginado juntos.'],
    ['La niña más bonita', 'Del mundo mundial. Sí, tú, mi Lyly.']
  ].forEach(([titulo,texto]) => { const d=crear('details','ocurrencia'); d.append(crear('summary','',titulo),crear('p','',texto)); lista.append(d); });
  ocurrencias.append(lista);
  const creditos = crear('footer', 'creditos-amor');
  creditos.append(crear('span','', 'Hecho con amor ♡'), crear('p','', 'Programa desarrollado por un simple mortal para el amor de su vida, Lyly.'));
  document.querySelector('main').append(creditos);
})();
