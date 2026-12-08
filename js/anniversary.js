(() => {
  const inicio = new Date(window.ANIVERSARIO.inicio);
  const zona = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Lima', year: 'numeric', month: '2-digit', day: '2-digit' });
  const tarjeta = document.createElement('div'); tarjeta.className = 'tiempo-juntos';
  tarjeta.innerHTML = '<p class="tiempo-etiqueta">Llevamos juntos…</p><div class="reloj-amor" role="timer" aria-label="Tiempo juntos"><span><strong data-unidad="dias">0</strong>días</span><span><strong data-unidad="horas">00</strong>horas</span><span><strong data-unidad="minutos">00</strong>minutos</span><span><strong data-unidad="segundos">00</strong>segundos</span></div><p class="tiempo-pie">17 de julio de 2024 · 11:00 a. m. · Perú</p>';
  document.querySelector('#abrir').before(tarjeta);
  const origen = document.createElement('article'); origen.className = 'origen-amor';
  origen.innerHTML = '<h3>El mensaje que empezó nuestro nosotros</h3><p>17 de julio de 2024. Yo, con mis nervios y mi forma de escribir, te hice una pregunta que todavía me hace sonreír.</p><blockquote>«¿Te gustaría ser mi primera novia, mylof?»</blockquote><p>A las 11:52 a. m. llegó tu respuesta: «Bueno sí, sí me gustaría ser tu novia».</p><p>Amo cómo empezó todo, mi niña. Esa conversación tan nuestra, las risas, los nervios y la alegría de poder decir que éramos novios. Ahí empezó una historia que sigo queriendo vivir contigo.</p>';
  document.querySelector('#universo .planetas').before(origen);
  const recuerdo = document.createElement('details'); recuerdo.className = 'recuerdo-inicio';
  const abrirRecuerdo = document.createElement('summary'); abrirRecuerdo.textContent = 'Ver cómo empezó todo ♡';
  const fotoInicio = document.createElement('img');
  fotoInicio.alt = 'Nuestra conversación del 17 de julio de 2024: la pregunta y el sí que iniciaron nuestra historia.';
  fotoInicio.loading = 'lazy'; fotoInicio.decoding = 'async';
  const avisoFoto = document.createElement('p'); avisoFoto.hidden = true;
  avisoFoto.textContent = 'No se pudo abrir este recuerdo. Inténtalo de nuevo en un momento.';
  fotoInicio.addEventListener('error', () => { fotoInicio.hidden = true; avisoFoto.hidden = false; });
  fotoInicio.addEventListener('load', () => { fotoInicio.hidden = false; avisoFoto.hidden = true; });
  recuerdo.addEventListener('toggle', () => {
    if (recuerdo.open && !fotoInicio.getAttribute('src')) fotoInicio.src = window.ANIVERSARIO.capturaInicio;
  });
  const pieFoto = document.createElement('p'); pieFoto.className = 'recuerdo-inicio-pie';
  pieFoto.textContent = 'No tuvimos que esperar hasta los 30, mi ternurita.';
  recuerdo.append(abrirRecuerdo, fotoInicio, avisoFoto, pieFoto); origen.append(recuerdo);
  const mensual = document.createElement('article'); mensual.className = 'carta-mensual';
  document.querySelector('#carta').append(mensual);
  let periodo = '';
  function actualizar() {
    const ahora = new Date();
    const total = Math.max(0, Math.floor((ahora - inicio) / 1000));
    const valores = { dias: Math.floor(total / 86400), horas: Math.floor(total / 3600) % 24, minutos: Math.floor(total / 60) % 60, segundos: total % 60 };
    for (const [u, v] of Object.entries(valores)) tarjeta.querySelector('[data-unidad="' + u + '"]').textContent = u === 'dias' ? String(v) : String(v).padStart(2, '0');
    const partes = Object.fromEntries(zona.formatToParts(ahora).map(p => [p.type, p.value]));
    const clave = partes.year + '-' + partes.month + '-' + partes.day;
    if (clave === periodo) return; periodo = clave;
    mensual.replaceChildren();
    const titulo = document.createElement('h3'); titulo.textContent = 'Nuestros días 17'; mensual.append(titulo);
    if (Number(partes.day) !== 17) {
      const p = document.createElement('p'); p.textContent = 'Cada 17 de mes, vuelve a este lugar. Hay unas palabras esperando para celebrar un mes más de nosotros.'; mensual.append(p); return;
    }
    const meses = (Number(partes.year) - 2024) * 12 + Number(partes.month) - 7;
    if (meses < 1) return;
    const textos = [
      'Un mes más de nosotros, mi Lyly. Me siguen encantando tus ocurrencias y esa sonrisa que reconozco entre todas. Gracias por los pequeños momentos que hemos compartido. Hoy quiero celebrar que seguimos descubriéndonos y recordarte cuánto te amo.',
      'Mi niña de los ojitos hermosos: hoy vuelvo a pensar en aquel primer sí. Me gustaría abrazarte y decirte que sigo soñando con mil etapas contigo. Quiero cuidar nuestro presente con escucha, respeto y pequeños detalles de amor.',
      'Mi rosa, feliz día 17. Ojalá hoy encontremos un ratito para nosotros: una conversación, una risa, una foto más. Quiero seguir conociendo tus sueños y compartiendo los míos contigo. Con todo mi amor, tu simple mortal.'
    ];
    const detalles = document.createElement('details'); const resumen = document.createElement('summary'); resumen.textContent = 'Abrir tu carta · ' + meses + ' meses juntos ♡';
    const p = document.createElement('p'); p.textContent = textos[(meses - 1) % textos.length]; detalles.append(resumen, p); mensual.append(detalles);
  }
  actualizar(); setInterval(() => { if (!document.hidden) actualizar(); }, 1000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) actualizar(); });
})();
