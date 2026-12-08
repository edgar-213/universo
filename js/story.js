/* Libro: portada -> índice -> capítulos -> epílogo */
const Libro = (() => {
  const C = window.CUENTO;
  const capitulos = [...C.capitulos, { ...C.epilogo, esEpilogo: true }];
  const huella = JSON.stringify(C).split('').reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261).toString(16);
  const clavePagina = 'rosa-libro-hoja-' + huella;
  const paginas = capitulos.flatMap(capitulo => {
    const hojas = []; let texto = [], palabras = 0;
    for (const bloque of String(capitulo.texto || '').trim().split(/\n\s*\n/)) {
      const cantidad = bloque.trim().split(/\s+/).length;
      if (palabras + cantidad > 170 && texto.length) { hojas.push(texto.join('\n\n')); texto = []; palabras = 0; }
      texto.push(bloque); palabras += cantidad;
    }
    if (texto.length) hojas.push(texto.join('\n\n'));
    return hojas.map((texto, i) => ({ ...capitulo, texto, primera: i === 0,
      numero: typeof capitulo.numero === 'number' ? 'Capítulo ' + capitulo.numero : capitulo.numero,
      esEpilogo: Boolean(capitulo.esEpilogo && i === hojas.length - 1),
      dedicatoria: i === hojas.length - 1 ? capitulo.dedicatoria : '' }));
  });
  let actual = "portada"; // "portada", "indice" o número de página
  let tamano = 1;
  try { tamano = Math.min(1.3, Math.max(.9, Number(localStorage.getItem('rosa-letra')) || 1)); } catch {}

  const leer = () => { try { const n = Number(localStorage.getItem(clavePagina)); return Number.isInteger(n) && n > 0 && n < paginas.length ? n : 0; } catch { return 0; } };
  const guardar = (n) => { try { localStorage.setItem(clavePagina, n); } catch {} };
  const boton = (texto, destino, clase = "boton") => { const b = crear("button", clase, texto); b.addEventListener("click", () => ir(destino)); return b; };
  const dibujo = (p) => {
    const caja = crear("div"); caja.innerHTML = ArteLibro(p.ilustracion);
    if (p.imagen) {
      const img = crear("img", "ilustracion"); img.alt = "Ilustración: " + p.titulo; img.src = p.imagen;
      img.addEventListener("error", () => (caja.innerHTML = ArteLibro(p.ilustracion)));
      caja.replaceChildren(img);
    }
    return caja;
  };

  let cambiandoHoja = false;
  async function ir(destino, mover = true) {
    if (cambiandoHoja || destino === actual && mover) return;
    const libro = $('#libro');
    const saliente = libro.querySelector('.pagina');
    const cubierta = (actual === 'portada') !== (destino === 'portada');
    if (cubierta && mover && !sinMovimiento.matches && saliente && typeof libro.animate === 'function') {
      await moverCubierta(destino, mover); return;
    }
    const animar = mover && typeof actual === 'number' && typeof destino === 'number' && !sinMovimiento.matches && saliente && typeof saliente.animate === 'function';
    if (!animar) { renderizar(destino, mover); return; }
    cambiandoHoja = true;
    const direccion = destino > actual ? -1 : 1;
    const altoPrevio = libro.style.minHeight;
    libro.style.minHeight = libro.getBoundingClientRect().height + 'px';
    libro.setAttribute('aria-busy', 'true');
    libro.classList.add('pasando-hoja');
    try {
      saliente.style.animation = 'none';
      await saliente.animate([
        { opacity: 1, transform: 'perspective(1400px) rotateY(0deg) translateX(0)' },
        { opacity: 0, transform: `perspective(1400px) rotateY(${direccion * 9}deg) translateX(${direccion * 8}px)` }
      ], { duration: 220, easing: 'cubic-bezier(.4,0,1,1)', fill: 'forwards' }).finished.catch(() => {});
      renderizar(destino, mover);
      const entrante = libro.querySelector('.pagina');
      entrante.style.animation = 'none';
      await entrante.animate([
        { opacity: 0, transform: `perspective(1400px) rotateY(${-direccion * 9}deg) translateX(${-direccion * 8}px)` },
        { opacity: 1, transform: 'perspective(1400px) rotateY(0deg) translateX(0)' }
      ], { duration: 380, easing: 'cubic-bezier(.16,1,.3,1)' }).finished.catch(() => {});
    } finally {
      libro.style.minHeight = altoPrevio;
      libro.removeAttribute('aria-busy');
      libro.classList.remove('pasando-hoja');
      cambiandoHoja = false;
    }
  }

  async function moverCubierta(destino, mover) {
    const libro = $('#libro');
    const abriendo = actual === 'portada';
    cambiandoHoja = true;
    libro.classList.add('moviendo-cubierta');
    libro.setAttribute('aria-busy', 'true');
    let animacion;
    const hojasAnimadas = [];
    const distancia = Number(getComputedStyle(libro).getPropertyValue('--distancia-libro')) || .9;
    const reposo = `perspective(1800px) translateY(10px) rotateX(3deg) rotateY(-5deg) scale(${distancia})`;
    try {
      const saliente = libro.querySelector('.pagina');
      saliente.style.animation = 'none';
      // Primero gira la cubierta real desde el lomo; después se descubren las hojas.
      if (abriendo) {
        animacion = libro.animate([
          {transform:reposo,opacity:1,filter:'brightness(.95)'},
          {transform:'perspective(1800px) translateY(2px) rotateY(-12deg) scale(.97)',opacity:1,filter:'brightness(1)',offset:.35},
          {transform:'perspective(1800px) rotateY(-45deg) scale(1)',opacity:.95,filter:'brightness(.85)',offset:.75},
          {transform:'perspective(1800px) rotateY(-78deg) scale(1)',opacity:0,filter:'brightness(.78)'}
        ], {duration:900,easing:'cubic-bezier(.4,0,.25,1)',fill:'forwards'});
      } else {
        // Des feuillets décoratifs se rassemblent avant le retour de la couverture.
        libro.classList.add('recueille-hojas');
        for (let i = 0; i < 6; i++) {
          const hoja = crear('span', 'hoja-que-cierra'); hoja.setAttribute('aria-hidden', 'true');
          hoja.style.zIndex = 10 + i; libro.append(hoja);
          const movimiento = hoja.animate([
            {transform:`perspective(1300px) rotateY(${25 + i * 6}deg) translateX(${12 + i * 4}px)`,opacity:0},
            {transform:`perspective(1300px) rotateY(${6 + i}deg) translateX(${i}px)`,opacity:.65,offset:.5},
            {transform:`perspective(1300px) rotateY(0deg) translateX(${i * .7}px)`,opacity:1}
          ], {duration:500,delay:i*55,easing:'cubic-bezier(.25,.8,.25,1)',fill:'forwards'});
          hojasAnimadas.push(movimiento);
        }
        await Promise.all(hojasAnimadas.map(a => a.finished.catch(() => {})));
        animacion = libro.animate([
          {transform:'perspective(1800px) rotateY(0deg)',opacity:1},
          {transform:'perspective(1800px) rotateY(12deg) scale(.98)',opacity:0}
        ], {duration:240,easing:'ease-in',fill:'forwards'});
      }
      await animacion.finished.catch(() => {});
      renderizar(destino, false);
      libro.querySelector('.pagina').style.animation = 'none';
      animacion.cancel();
      animacion = libro.animate(abriendo ? [
        {transform:'perspective(1800px) rotateY(9deg) scale(.97)',opacity:0,filter:'brightness(.88)'},
        {transform:'perspective(1800px) rotateY(0deg)',opacity:1,filter:'brightness(1)'}
      ] : [
        {transform:'perspective(1800px) rotateY(-78deg) scale(.98)',opacity:0,filter:'brightness(.8)'},
        {transform:'perspective(1800px) rotateY(-8deg) scale(.98)',opacity:1,filter:'brightness(1)',offset:.55},
        {transform:reposo,opacity:1,filter:'brightness(1)'}
      ], {duration:abriendo?650:950,easing:'cubic-bezier(.2,.8,.2,1)',fill:'forwards'});
      await animacion.finished.catch(() => {});
      if (mover && !$('#cuento').hidden) {
        const hoja = libro.querySelector('.pagina'); hoja.tabIndex=-1; hoja.focus({preventScroll:true});
        if (libro.getBoundingClientRect().top < 0) $('#t-cuento').scrollIntoView({block:'start',behavior:'smooth'});
      }
    } finally {
      animacion?.cancel();
      hojasAnimadas.forEach(a => a.cancel());
      libro.querySelectorAll('.hoja-que-cierra').forEach(h => h.remove());
      libro.classList.remove('moviendo-cubierta', 'recueille-hojas');
      libro.removeAttribute('aria-busy');
      cambiandoHoja = false;
    }
  }

  function renderizar(destino, mover = true) {
    const anterior = actual;
    actual = destino;
    const hoja = crear("div", "pagina");
    $("#libro").classList.toggle('libro-cerrado', destino === 'portada');
    $("#libro").classList.toggle('libro-abierto', destino !== 'portada');
    hoja.classList.add(typeof destino === 'number' && typeof anterior === 'number' && destino < anterior ? 'hoja-atras' : 'hoja-adelante');
    if (destino === "portada") {
      const acciones = crear("div", "acciones"), guardada = leer();
      acciones.append(boton("Comenzar a leer", 0), boton("Ver el índice", "indice", "boton suave"));
      if (guardada) acciones.append(boton("Continuar donde quedaste", guardada, "boton suave"));
      hoja.append(crear('p', 'edicion-libro', 'Edición única · para mi Lyly'), dibujo({ ilustracion: "rosa", titulo: C.titulo }), crear("h3", "", C.titulo), crear('div', 'ornamento-libro', '✦ ── ♡ ── ✦'), crear("p", "subtitulo", C.subtitulo || ""), crear('p', 'autor-libro', 'De tu simple mortal, con todo mi amor'), acciones);
    } else if (destino === "indice") {
      const lista = crear("ol", "lista");
      paginas.forEach((p, i) => {
        if (!p.primera) return;
        const li = crear("li"), b = boton("", i, "");
        const nombre = crear("span", "", p.titulo);
        if (p.numero) nombre.prepend(crear("small", "", p.numero));
        b.append(nombre, crear("span", "", "❧")); li.append(b); lista.append(li);
      });
      hoja.append(crear("h3", "", "Índice"), lista, boton("Volver a la portada del libro", "portada", "enlace"));
    } else {
      const p = paginas[destino], prosa = crear("div", "prosa");
      prosa.append(...parrafos(p.texto));
      hoja.append(crear("p", "num", (p.numero || 'Epílogo') + (p.primera ? '' : ' · continuación')), crear("h3", "", p.titulo));
      if (p.primera) hoja.append(dibujo(p));
      hoja.append(prosa, crear('p', 'folio', `— ${destino + 1} —`));
      if (p.esEpilogo) {
        if (p.dedicatoria) hoja.append(crear("p", "libro-dedicatoria", p.dedicatoria));
        const acciones = crear("div", "acciones"); acciones.append(boton("Volver al principio del cuento", "portada")); hoja.append(acciones);
      }
      guardar(destino);
    }
    const leyendo = typeof destino === "number";
    if (leyendo) {
      const p = paginas[destino];
      const apertura = crear('div', 'pliego-libro');
      const izquierda = crear('aside', 'lamina-libro');
      izquierda.setAttribute('aria-label', 'Ilustración del capítulo');
      izquierda.append(crear('p', 'edicion-libro', p.numero || 'Nuestra historia'), dibujo(p), crear('p', 'lamina-titulo', p.titulo), crear('div', 'ornamento-libro', '✦  ♡  ✦'), crear('p', 'lamina-firma', 'Para la niña más bonita\ndel mundo mundial.'));
      apertura.append(izquierda, hoja);
      $("#libro").replaceChildren(apertura);
    } else $("#libro").replaceChildren(hoja);
    $("#cuento").classList.toggle('modo-lectura', leyendo);
    $("#libro").style.setProperty('--escala-letra', tamano);
    $("#libro-nav").hidden = !leyendo;
    if (leyendo) {
      $("#anterior").disabled = false;
      $("#anterior").textContent = destino === 0 ? '‹ Cubierta' : '‹ Anterior';
      $("#siguiente").disabled = destino === paginas.length - 1;
      $('#libro-posicion').textContent = `Página ${destino + 1} de ${paginas.length}`;
    }
    if (mover) {
      if ($('#libro').getBoundingClientRect().top < 0) $('#t-cuento').scrollIntoView({block:'start', behavior:sinMovimiento.matches ? 'auto' : 'smooth'});
      hoja.tabIndex = -1; hoja.focus({preventScroll:true});
    }
    progreso();
  }

  /* Progreso = capítulos pasados + desplazamiento dentro del actual */
  function progreso() {
    let valor = 0;
    if (typeof actual === "number" && !$("#cuento").hidden) {
      const r = $("#libro").getBoundingClientRect(), recorrido = r.bottom + scrollY - innerHeight + 90;
      const parte = recorrido <= 0 ? 1 : Math.min(1, scrollY / recorrido);
      valor = Math.round(((actual + parte) / paginas.length) * 100);
    }
    $("#barra").style.width = valor + "%";
    $(".progreso").setAttribute("aria-valuenow", valor);
  }
  const paso = (d) => { if (actual === 'portada' && d > 0) return ir(0); if (typeof actual !== "number") return; const n = actual + d; if (n === -1) ir('portada'); else if (n >= 0 && n < paginas.length) ir(n); };

  function iniciar() {
    const herramientas = crear('div', 'herramientas-libro');
    herramientas.setAttribute('aria-label', 'Opciones de lectura');
    const posicion = crear('span', '', ''); posicion.id = 'libro-posicion'; posicion.setAttribute('aria-live', 'polite');
    const etiqueta = crear('span', 'etiqueta-letra', 'Letra');
    const ajustar = (texto, cambio, nombre) => {
      const b = crear('button', 'ajustar-letra', texto); b.setAttribute('aria-label', nombre);
      b.addEventListener('click', () => { tamano = Math.min(1.3, Math.max(.9, Math.round((tamano + cambio) * 10) / 10)); $('#libro').style.setProperty('--escala-letra', tamano); try { localStorage.setItem('rosa-letra', tamano); } catch {} }); return b;
    };
    herramientas.append(posicion, etiqueta, ajustar('A−', -.1, 'Reducir tamaño de letra'), ajustar('A+', .1, 'Aumentar tamaño de letra'));
    $('#libro').before(herramientas);
    const cerrarLibro = boton('Cerrar el libro', 'portada', 'enlace cerrar-libro'); $('#libro-nav').after(cerrarLibro);
    const ayuda = crear('p', 'ayuda-libro', 'Desliza para pasar las hojas · también puedes usar las flechas del teclado'); $('#libro-nav').after(ayuda);
    $("#anterior").addEventListener("click", () => paso(-1));
    $("#siguiente").addEventListener("click", () => paso(1));
    $("#indice").addEventListener("click", () => ir("indice"));
    deslizar($("#libro"), paso);
    document.addEventListener('keydown', e => {
      if ($('#app').hidden || $('#cuento').hidden || e.altKey || e.ctrlKey || e.metaKey || e.target.closest('button,a,input,textarea,select,summary,[contenteditable]')) return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); paso(e.key === 'ArrowRight' ? 1 : -1); }
    });
    addEventListener("scroll", progreso, { passive: true });
    ir("portada", false);
  }
  return { iniciar, progreso };
})();

/* Gesto horizontal: izquierda = siguiente, derecha = anterior */
function deslizar(el, accion) {
  let x = 0, y = 0;
  el.addEventListener("touchstart", (e) => { x = e.touches[0].clientX; y = e.touches[0].clientY; }, { passive: true });
  el.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - x, dy = e.changedTouches[0].clientY - y;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.7) accion(dx < 0 ? 1 : -1);
  }, { passive: true });
}
