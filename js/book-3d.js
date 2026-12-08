(() => {
  const libro = document.querySelector('#libro');
  const escenario = document.createElement('div'); escenario.className = 'escenario-libro';
  escenario.setAttribute('role', 'group'); escenario.setAttribute('aria-label', 'Libro con movimiento tridimensional');
  libro.before(escenario); escenario.append(libro);
  const controles = document.createElement('div'); controles.className = 'controles-libro-3d';
  const mover = document.createElement('button'); mover.textContent = 'Mover en 3D'; mover.setAttribute('aria-pressed', 'false');
  const centrar = document.createElement('button'); centrar.textContent = 'Centrar libro';
  const ayuda = document.createElement('p'); ayuda.className = 'ayuda-libro-3d'; ayuda.textContent = 'Activa el movimiento para girarlo y desplazarlo suavemente.';
  ayuda.id = 'ayuda-libro-3d'; escenario.setAttribute('aria-describedby', ayuda.id);
  controles.append(mover, centrar); escenario.before(controles, ayuda);
  let activo = false, arrastre = null, x = 0, y = 0, rx = 0, ry = 0;
  const limitar = (n, a, b) => Math.min(b, Math.max(a, n));
  const pintar = () => {
    escenario.style.setProperty('--libro-x', x + 'px'); escenario.style.setProperty('--libro-y', y + 'px');
    escenario.style.setProperty('--libro-rx', rx + 'deg'); escenario.style.setProperty('--libro-ry', ry + 'deg');
  };
  const reposo = () => { x = y = rx = ry = 0; pintar(); };
  const soltar = () => {
    if (arrastre && escenario.hasPointerCapture(arrastre.id)) escenario.releasePointerCapture(arrastre.id);
    arrastre = null; escenario.classList.remove('libro-arrastrando');
  };
  const modo = valor => {
    soltar(); activo = valor; mover.setAttribute('aria-pressed', String(activo));
    escenario.classList.toggle('libro-movible', activo); escenario.tabIndex = activo ? 0 : -1;
    ayuda.textContent = activo ? 'Arrastra el libro. Con el teclado, usa las flechas; Escape lo centra y desactiva el movimiento.' : 'Activa el movimiento para girarlo y desplazarlo suavemente.';
    if (!activo) reposo();
  };
  mover.addEventListener('click', () => { modo(!activo); if (activo) escenario.focus({preventScroll:true}); });
  centrar.addEventListener('click', () => { soltar(); reposo(); });
  escenario.addEventListener('pointerdown', e => {
    if (!activo || e.button !== 0 || e.target.closest('button,a,input,select,summary')) return;
    e.preventDefault(); arrastre = { id:e.pointerId, px:e.clientX, py:e.clientY, x, y, rx, ry };
    escenario.setPointerCapture(e.pointerId); escenario.classList.add('libro-arrastrando');
  });
  escenario.addEventListener('pointermove', e => {
    if (arrastre && e.pointerId === arrastre.id) {
      const dx = e.clientX-arrastre.px, dy = e.clientY-arrastre.py;
      const ancho = Math.min(60, innerWidth * .08);
      x = limitar(arrastre.x + dx * .35, -ancho, ancho); y = limitar(arrastre.y + dy * .25, -40, 40);
      // Con movimiento reducido solo se desplaza; evita el giro de perspectiva.
      rx = sinMovimiento.matches ? 0 : limitar(arrastre.rx-dy*.08,-12,12);
      ry = sinMovimiento.matches ? 0 : limitar(arrastre.ry+dx*.08,-16,16); pintar(); return;
    }
    if (activo || sinMovimiento.matches || e.pointerType !== 'mouse' || !libro.classList.contains('libro-cerrado')) return;
    const r = escenario.getBoundingClientRect();
    ry = limitar((e.clientX-r.left)/r.width-.5,-.5,.5)*10;
    rx = -limitar((e.clientY-r.top)/r.height-.5,-.5,.5)*6; pintar();
  });
  ['pointerup','pointercancel','lostpointercapture'].forEach(ev => escenario.addEventListener(ev, soltar));
  escenario.addEventListener('pointerleave', () => { if (!activo && !arrastre) reposo(); });
  // En modo 3D, el gesto se dedica al libro y no pasa páginas por accidente.
  ['touchstart','touchend'].forEach(ev => libro.addEventListener(ev, e => { if (activo) e.stopImmediatePropagation(); }, {capture:true,passive:true}));
  escenario.addEventListener('keydown', e => {
    if (!activo || e.target !== escenario) return;
    if (e.key === 'Escape') { e.preventDefault(); modo(false); mover.focus({preventScroll:true}); return; }
    if (!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)) return;
    e.preventDefault(); e.stopPropagation();
    const dx = e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;
    const dy = e.key==='ArrowDown'?1:e.key==='ArrowUp'?-1:0;
    x=limitar(x+dx*5,-30,30); y=limitar(y+dy*5,-40,40);
    if (!sinMovimiento.matches) {ry=limitar(ry+dx*2,-16,16);rx=limitar(rx-dy*2,-12,12);} pintar();
  });
  // Volver a leer siempre devuelve el libro a una posición recta.
  libro.addEventListener('click', e => { if (e.target.closest('button,a')) modo(false); }, true);
  addEventListener('hashchange', () => modo(false)); addEventListener('resize', reposo);
  document.addEventListener('visibilitychange', () => { if (document.hidden) soltar(); });
})();
