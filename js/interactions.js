/* Utilidades, ilustraciones originales, estrellas, pétalos, carta y rincón */
const $ = (s) => document.querySelector(s);
const crear = (tag, clase, texto) => {
  const el = document.createElement(tag);
  if (clase) el.className = clase;
  if (texto !== undefined) el.textContent = texto;
  return el;
};
const parrafos = (texto) => String(texto || "").trim().split(/\n\s*\n/).map((t) => crear("p", "", t.trim()));
const sinMovimiento = matchMedia("(prefers-reduced-motion: reduce)");

const Arte = (() => {
  const rosa = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M0 18C-4 45 5 62 0 88" stroke="#8fbfa5" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M0 55q-26-4-30-20q24-3 30 20M1 69q24-3 29-20q-23-2-29 20" fill="#8fbfa5"/>
    <circle r="29" fill="#F4B8D0"/><path d="M-27-6Q-34 25 0 27Q34 25 27-6Q15 14 0 10Q-17 14-27-6" fill="#df8fb2"/>
    <path d="M-14-6C-12-25 20-22 15-2C11 13-13 10-9-4C-6-14 9-12 6-3C4 3-4 2-2-3" fill="none" stroke="#8d446b" stroke-width="2.5" stroke-linecap="round"/></g>`;
  const estrella = (x, y, r = 2) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#E9D5A3"/>`;
  const cielo = [[25,40],[205,30],[180,85,3],[40,110],[215,150],[65,20,1.5],[130,15]].map((p) => estrella(...p)).join("");
  const escenas = {
    rosa: `<circle cx="120" cy="100" r="78" fill="#F4B8D0" opacity=".12"/><circle cx="120" cy="100" r="55" fill="#F4B8D0" opacity=".14"/>${rosa(120,80,1.2)}`,
    planeta: `${rosa(120,53,.65)}<circle cx="120" cy="164" r="55" fill="#7f6bc4"/><circle cx="100" cy="150" r="11" fill="#A78BFA"/><circle cx="143" cy="180" r="8" fill="#A78BFA"/><ellipse cx="120" cy="164" rx="94" ry="19" fill="none" stroke="#E9D5A3" stroke-width="2" opacity=".6" transform="rotate(-10 120 164)"/>`,
    luna: `<path d="M145 38a68 68 0 1 0 40 103A58 58 0 0 1 145 38" fill="#E9D5A3"/><path d="M30 185q8-30 42-20q14-26 44-8q28-12 38 12q30-8 36 16z" fill="#A78BFA" opacity=".55"/>`,
    jardin: `<path d="M0 190Q70 140 120 180T240 165V220H0z" fill="#3d3170"/>${rosa(55,115,.8)}${rosa(125,85,1)}${rosa(190,125,.7)}`,
    castillo: `<path d="M65 170V95l15-35l15 35v25h12V70l18-42l18 42v50h12V90l15-30l15 30v80z" fill="#7f6bc4"/><path d="M118 170v-22a8 8 0 0 1 16 0v22" fill="#E9D5A3"/><path d="M0 185Q90 145 240 180V220H0z" fill="#3d3170"/><path d="M125 170q-35 20 5 30t-30 20" stroke="#E9D5A3" stroke-width="4" fill="none" opacity=".6"/>`,
    constelacion: `<path d="M45 150L75 80L120 115L165 55L198 125L130 178Z" fill="none" stroke="#A78BFA" stroke-width="1.5"/>${[[45,150],[75,80],[120,115],[165,55],[198,125],[130,178]].map((p) => estrella(...p, 5)).join("")}`
  };
  return (nombre) => `<svg class="ilustracion" viewBox="0 0 240 220" aria-hidden="true">${cielo}${escenas[nombre] || escenas.rosa}</svg>`;
})();

/* Cielo estrellado: pocas estrellas, ~20 cuadros por segundo, se pausa en segundo plano */
function iniciarEstrellas() {
  const c = $("#cielo-estrellas"), x = c.getContext("2d");
  let estrellas = [], ancho = 0, ultimo = 0;
  const preparar = () => {
    const r = Math.min(devicePixelRatio || 1, 2);
    c.width = innerWidth * r; c.height = innerHeight * r; x.setTransform(r, 0, 0, r, 0, 0);
    if (innerWidth !== ancho) {
      ancho = innerWidth;
      estrellas = Array.from({ length: Math.min(110, Math.round(ancho / 5)) }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 1.3 + .3, f: Math.random() * 6 }));
    }
    pintar(0);
  };
  const pintar = (t) => {
    x.clearRect(0, 0, innerWidth, innerHeight); x.fillStyle = "#FFF7F5";
    for (const e of estrellas) {
      x.globalAlpha = .25 + .55 * Math.abs(Math.sin(t / 1800 + e.f));
      x.beginPath(); x.arc(e.x * innerWidth, e.y * innerHeight, e.r, 0, 7); x.fill();
    }
  };
  const ciclo = (t) => {
    if (!sinMovimiento.matches && t - ultimo > 50) { pintar(t); ultimo = t; }
    requestAnimationFrame(ciclo);
  };
  addEventListener("resize", preparar); preparar(); requestAnimationFrame(ciclo);
}

function lluviaDePetalos(origen) {
  const caja = origen.getBoundingClientRect();
  for (let i = 0; i < (sinMovimiento.matches ? 1 : 12); i++) {
    const p = crear("i", "petalo");
    p.setAttribute('aria-hidden', 'true');
    if (sinMovimiento.matches) p.classList.add('petalo-quieto');
    p.style.left = caja.left + caja.width / 2 + "px";
    p.style.top = caja.top + caja.height / 3 + "px";
    p.style.setProperty("--dx", (Math.random() - .5) * 220 + "px");
    p.style.setProperty("--dy", 60 + Math.random() * 180 + "px");
    p.addEventListener("animationend", () => p.remove());
    setTimeout(() => p.remove(), 2400);
    document.body.append(p);
  }
}

function iniciarDetalles() {
  /* Sorpresas del universo */
  let turno = 0;
  const rosa = $('#rosa-central');
  const estrellasBotones = [...document.querySelectorAll('.estrella')];
  const constelacion = document.querySelector('.constelacion');
  const trazo = crear('div', 'trazo-constelacion');
  trazo.setAttribute('aria-hidden', 'true');
  trazo.innerHTML = '<svg viewBox="0 0 260 260" fill="none"><path d="M24 24L246 71L192 128L29 226L24 24" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 8"/></svg>';
  constelacion.prepend(trazo);
  estrellasBotones.forEach((b, i) => {
    b.innerHTML = '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="m24 5 5.8 12 13.2 1.9-9.5 9.3 2.2 13.1L24 35.1l-11.7 6.2 2.2-13.1L5 18.9 18.2 17Z"/></svg>';
    b.setAttribute('aria-label', 'Encender la estrella ' + (i + 1) + ' y descubrir un mensaje');
  });
  const iluminar = (b) => {
    b.classList.add('encendida');
    b.setAttribute('aria-label', 'Estrella encendida. Toca para descubrir otro mensaje');
    constelacion.classList.toggle('cielo-encendido', estrellasBotones.every(e => e.classList.contains('encendida')));
  };
  const florecer = () => {
    rosa.classList.add('rosa-despierta');
    rosa.setAttribute('aria-label', 'Tu rosa está iluminada. Toca para descubrir otro detalle');
  };
  const susurrar = (e) => {
    const origen = e.currentTarget;
    const lista = window.MENSAJES.estrellas;
    const indice = turno++ % Math.max(1, lista.length);
    if (lista.length) $("#susurro").textContent = lista[indice];
    // Cada estrella conserva su luz; cada frase activa su propio detalle.
    if (origen === rosa) florecer(); else iluminar(origen);
    if (indice === 0) iluminar(origen === rosa ? estrellasBotones.find(b => !b.classList.contains('encendida')) || estrellasBotones[0] : origen);
    if (indice === 1) florecer();
    if (indice === 2 || origen === rosa) lluviaDePetalos(origen);
    origen.classList.remove('toque-magico');
    void origen.offsetWidth;
    origen.classList.add('toque-magico');
  };
  document.querySelectorAll(".estrella, #rosa-central").forEach((b) => b.addEventListener("click", susurrar));

  /* Carta */
  const carta = window.CARTA, papel = $("#papel"), sobre = $("#sobre");
  const cerrar = crear("button", "enlace", "Doblarla y guardarla");
  cerrar.style.fontFamily = "var(--texto)";
  papel.append(crear("p", "", carta.saludo), ...parrafos(carta.texto), crear("p", "firma", `${carta.despedida}\n${carta.firma}`), cerrar);
  const escena = crear('div', 'escena-carta');
  sobre.before(escena); escena.append(sobre, papel);
  const adelanto = crear('span', 'carta-asomada'); adelanto.setAttribute('aria-hidden', 'true');
  adelanto.append(crear('span', '', carta.saludo), crear('span', 'lineas-carta', 'Con todo mi amor…'));
  const solapa = crear('span', 'solapa-carta'); solapa.setAttribute('aria-hidden', 'true');
  sobre.prepend(adelanto, solapa);
  const estampilla = crear('span', 'estampilla-carta');
  estampilla.setAttribute('aria-hidden', 'true');
  estampilla.innerHTML = '<svg viewBox="0 0 32 40" fill="none"><path d="M16 32V18m0 8c-7 0-9-5-9-5 6-1 9 5 9 5Zm0-4c7 0 9-5 9-5-6-1-9 5-9 5Z" stroke="currentColor" stroke-width="1.2"/><path d="M16 19c-13-1-12-13-5-13 1-6 12-6 13 1 7 4 2 13-8 12Z" stroke="currentColor" stroke-width="1.2"/><path d="M12 10c0-5 10-5 10 0s-8 6-7 1c1-2 4-2 4 0" stroke="currentColor" stroke-width="1.2"/></svg>';
  const sello = sobre.querySelector('.sello');
  sello.replaceChildren();
  sello.setAttribute('aria-hidden', 'true');
  const cera = '<svg viewBox="0 0 100 100" fill="none" aria-hidden="true"><defs><radialGradient id="cera-lyly-ID" cx=".3" cy=".2"><stop stop-color="#e6acd0"/><stop offset=".55" stop-color="#b877ac"/><stop offset="1" stop-color="#754582"/></radialGradient></defs><path d="M50 89C39 79 6 59 6 32C6 8 35 1 50 23C65 1 94 8 94 32C94 59 61 79 50 89Z" fill="url(#cera-lyly-ID)" stroke="#f0c6dd" stroke-width="2"/><path d="M50 81C35 68 14 53 14 33C14 16 36 11 50 33C64 11 86 16 86 33C86 53 65 68 50 81Z" stroke="#f9d8d1" stroke-opacity=".65"/><path d="M49 51V39m0 9q-12-1-14-9 11-1 14 9m0-4q12-1 14-9-11-1-14 9" stroke="#f9dcc1" stroke-width="1.5"/><path d="M49 40C30 38 31 23 41 25C43 16 59 18 59 27C71 31 61 42 49 40Z" fill="#eac2d9" stroke="#fff0dd" stroke-width="1.2"/><path d="M41 29q9-9 15 0t-10 6q-5-6 5-6" stroke="#a66d9f" stroke-width="1.6"/><text x="50" y="70" fill="#ffe9d4" text-anchor="middle" font-family="Georgia,serif" font-size="23" font-style="italic">L</text></svg>';
  const ceraEntera = crear('span', 'sello-cera');
  ceraEntera.innerHTML = cera.replaceAll('ID', 'entero'); sello.append(ceraEntera);
  const direccion = sobre.lastElementChild;
  direccion.className = 'direccion-carta';
  direccion.replaceChildren(crear('span', 'destinataria-carta', 'Para mi Lyly'), crear('span', 'remitente-carta', 'De tu simple mortal'));
  direccion.append(estampilla);
  const fechaSobre = crear('span', 'fecha-sobre', '17 · VII · 2024'); direccion.append(fechaSobre);
  adelanto.firstElementChild.textContent = 'Mi niña hermosa…';
  const pista = crear('p', 'pista-carta', 'Toca el sello. Hay algo escrito solo para ti.');
  pista.setAttribute('aria-live', 'polite'); escena.before(pista);
  sobre.setAttribute('aria-label', 'Abrir el sello de la carta para Lyly');
  const secreto = crear('details', 'secreto-carta');
  const corazon = crear('summary', '', '♡'); corazon.setAttribute('aria-label', 'Descubrir un mensaje junto a mi firma');
  secreto.append(corazon, crear('p', '', 'Sí, sigo siendo tu loco enamorado. Muejeje ♡'));
  cerrar.before(secreto);
  const adorno = crear('div', 'rosita-papel'); adorno.setAttribute('aria-hidden', 'true'); adorno.innerHTML = Arte('rosa'); papel.prepend(adorno);
  papel.tabIndex = -1;
  let selloAbierto = false;
  let cartaEnMovimiento = false;
  const esperar = ms => new Promise(resolve => setTimeout(resolve, ms));
  const desplegarPapel = async () => {
    const viaje = crear('div', 'papel-desplegable');
    viaje.setAttribute('aria-hidden', 'true');
    const arriba = crear('span', 'pliegue-carta pliegue-superior');
    const centro = crear('span', 'pliegue-carta pliegue-central');
    const abajo = crear('span', 'pliegue-carta pliegue-inferior');
    arriba.append(crear('span', 'renglones-pliegue', ''));
    centro.append(crear('span', 'saludo-pliegue', carta.saludo), crear('span', 'firma-pliegue', 'De tu simple mortal, para ti.'));
    abajo.append(crear('span', 'renglones-pliegue', ''), crear('span', 'flor-pliegue', '❧'));
    viaje.append(arriba,centro,abajo); escena.append(viaje);
    const animaciones = [];
    const animar = async (el, pasos, opciones) => {
      const a = el.animate(pasos, {...opciones,fill:'forwards'}); animaciones.push(a);
      await a.finished.catch(() => {});
    };
    try {
      // El papel sigue plegado mientras se acomoda fuera del sobre.
      await animar(viaje,[
        {opacity:0,transform:'translateY(45px) rotate(-3deg) scale(.88)'},
        {opacity:1,transform:'translateY(0) rotate(0deg) scale(1)'}
      ],{duration:550,easing:'cubic-bezier(.2,.8,.2,1)'});
      // Primero se abre el tercio superior; el inferior lo sigue con una pequeña pausa.
      await Promise.all([
        animar(arriba,[{transform:'rotateX(-178deg)',filter:'brightness(.86)'},{transform:'rotateX(0deg)',filter:'brightness(1)'}],{duration:850,easing:'cubic-bezier(.3,.6,.2,1)'}),
        animar(abajo,[{transform:'rotateX(178deg)',filter:'brightness(.86)'},{transform:'rotateX(0deg)',filter:'brightness(1)'}],{duration:900,delay:230,easing:'cubic-bezier(.3,.6,.2,1)'})
      ]);
      await animar(viaje,[{opacity:1},{opacity:0}],{duration:180});
    } finally { animaciones.forEach(a => a.cancel()); viaje.remove(); }
  };
  const alternar = async (abrir) => {
    if (cartaEnMovimiento) return;
    cartaEnMovimiento = true;
    try {
      if (abrir) {
        if (!selloAbierto) {
          sobre.classList.add('sello-apartado');
          if (!sinMovimiento.matches) await esperar(620);
          sobre.classList.add('sobre-abriendo');
          if (!sinMovimiento.matches) await esperar(850);
          selloAbierto = true;
          sobre.classList.add('sobre-listo');
          sobre.setAttribute('aria-label', 'Sacar y desplegar la carta de tu simple mortal');
          pista.textContent = 'Mi niña hermosa… Toca la carta para sacarla.';
          return;
        }
        sobre.setAttribute('aria-expanded', 'true');
        sobre.classList.add('sobre-extrayendo');
        pista.textContent = 'Unas palabras de tu simple mortal, para leer a tu ritmo.';
          if (!sinMovimiento.matches) await esperar(700);
          sobre.hidden = true;
        escena.classList.add('carta-en-lectura');
          escena.classList.add('carta-desplegando');
          if (!sinMovimiento.matches && papel.animate) await desplegarPapel();
          escena.classList.remove('carta-desplegando');
          papel.hidden = false;
        if (!sinMovimiento.matches && papel.animate) {
          await papel.animate([
              { opacity: 0, transform: 'translateY(8px)' },
              { opacity: 1, transform: 'translateY(0)' }
            ], {duration:420,easing:'ease-out'}).finished.catch(() => {});
        }
        if (!$('#carta').hidden) papel.focus({preventScroll:true});
      } else {
        if (!sinMovimiento.matches && papel.animate) await papel.animate([
          {opacity:1,transform:'perspective(1600px) rotateX(0) scale(1)'},
          {opacity:.3,transform:'perspective(1600px) rotateX(-6deg) scale(.96)'},
          {opacity:0,transform:'translateY(25px) scale(.94)'}
        ], {duration:480,easing:'ease-in'}).finished.catch(() => {});
        papel.hidden = true; sobre.hidden = false;
        escena.classList.remove('carta-en-lectura');
        sobre.setAttribute('aria-expanded', 'false');
        selloAbierto = false; secreto.open = false;
        sobre.setAttribute('aria-label', 'Abrir el sello de la carta para Lyly');
        pista.textContent = 'Tu carta está guardada. Puedes volver a abrirla cuando quieras.';
        // Reaparece con la solapa abierta y el corazón todavía apartado.
        if (!sinMovimiento.matches && sobre.animate) await sobre.animate([
          {opacity:0,transform:'translateY(12px)'}, {opacity:1,transform:'translateY(0)'}
        ], {duration:350,easing:'ease-out'}).finished.catch(() => {});
        sobre.classList.remove('sobre-abriendo', 'sobre-listo', 'sobre-extrayendo');
        if (!sinMovimiento.matches) await esperar(720);
        // Una vez cerrada la solapa, vuelve el corazón completo a su lugar.
        sobre.classList.remove('sello-apartado');
        if (!sinMovimiento.matches) await esperar(650);
        if (!$('#carta').hidden) { sobre.focus({preventScroll:true}); sobre.scrollIntoView({block:'center',behavior:sinMovimiento.matches?'auto':'smooth'}); }
      }
    } finally { cartaEnMovimiento = false; }
  };
  sobre.addEventListener("click", () => alternar(true));
  cerrar.addEventListener("click", () => alternar(false));
  papel.addEventListener('guardar-para-final', async () => {
    if(cartaEnMovimiento)return;
    await alternar(false);location.hash='despedida';
  });

  /* Rincón */
  window.MENSAJES.descanso.forEach((mensaje) => {
    const b = crear("button", "flor"), s = crear("span", "icono", "❀");
    b.setAttribute("aria-expanded", "false"); b.setAttribute("aria-label", "Abrir un mensaje"); b.append(s);
    b.addEventListener("click", () => {
      const abrir = b.getAttribute("aria-expanded") !== "true";
      b.setAttribute("aria-expanded", abrir);
      s.className = abrir ? "" : "icono"; s.textContent = abrir ? mensaje : "❀";
      abrir ? b.removeAttribute("aria-label") : b.setAttribute("aria-label", "Abrir un mensaje");
    });
    $("#mensajes").append(b);
  });
}
