/* Un pequeño jardín vivo: visitantes de la rosa y vuelos que cruzan el pliego. */
(() => {
  const libro = document.querySelector('#libro');
  const cuento = document.querySelector('#cuento');
  const escenario = libro.closest('.escenario-libro');
  const jardin = document.createElement('div');
  jardin.className = 'abejitas-libro'; jardin.setAttribute('aria-hidden', 'true'); jardin.hidden = true;
  const abeja = `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><g class="abeja-alas"><ellipse cx="26" cy="22" rx="9" ry="15" transform="rotate(-29 26 22)" fill="#fff6ff" fill-opacity=".8" stroke="#cdb5e4"/><ellipse cx="39" cy="23" rx="8" ry="13" transform="rotate(25 39 23)" fill="#e9def9" fill-opacity=".7" stroke="#cdb5e4"/></g><path d="m15 38-7 3 8 2" fill="#705052"/><ellipse cx="30" cy="40" rx="18" ry="12" fill="#edcd81" stroke="#9c7658" stroke-width="1.4"/><path d="M23 29q-4 11 0 22M33 29q-3 11 0 22" stroke="#795654" stroke-width="5"/><circle cx="47" cy="37" r="10" fill="#f3d995" stroke="#9c7658" stroke-width="1.4"/><path d="m43 28-2-7m9 7 4-6" stroke="#795654" stroke-width="1.5" stroke-linecap="round"/><circle cx="49" cy="35" r="1.5" fill="#59414b"/><path d="M47 41q3 3 6 0" stroke="#795654" stroke-width="1.2" stroke-linecap="round"/><ellipse cx="53" cy="39" rx="2.4" ry="1.6" fill="#df9ca6" fill-opacity=".8"/></svg>`;
  for (let i = 0; i < 6; i++) {
    const ruta = document.createElement('span'); ruta.className = 'abeja-ruta abeja-ruta-' + (i + 1);
    const cuerpo = document.createElement('span'); cuerpo.className = 'abeja-cuerpo'; cuerpo.innerHTML = abeja;
    ruta.style.setProperty('--tamano-abeja', [32,28,24,27,22,25][i] + 'px');
    ruta.append(cuerpo); jardin.append(ruta);
  }
  escenario.append(jardin);
  let aLaVista = true, firma = '', vuelos = [];
  const movimiento = matchMedia('(prefers-reduced-motion: reduce)');
  function prepararVuelo() {
    if (jardin.hidden || libro.classList.contains('moviendo-cubierta') || libro.classList.contains('pasando-hoja')) return;
    const ilustracion = [...libro.querySelectorAll('.ilustracion')].find(el => el.getBoundingClientRect().width > 0);
    if (!ilustracion) { jardin.hidden = true; return; }
    const marco = escenario.getBoundingClientRect(), r = ilustracion.getBoundingClientRect();
    const escala = escenario.offsetWidth / marco.width;
    // La coordenada de la flor procede del propio SVG, incluso en el jardín de tres rosas.
    const flor = ilustracion.querySelector('.rosa-florece');
    const origen = flor?.parentElement.parentElement;
    const matriz = origen?.getScreenCTM?.();
    const centro = matriz ? new DOMPoint(0,0).matrixTransform(matriz) : null;
    const x = ((centro ? centro.x : r.left + r.width / 2) - marco.left) * escala;
    const y = ((centro ? centro.y : r.top + r.height * .4) - marco.top) * escala;
    const ancho = escenario.offsetWidth;
    const alto = Math.min(escenario.offsetHeight - 35, Math.max(y + 175, 380));
    const nueva = [Math.round(x),Math.round(y),Math.round(r.width),ancho,movimiento.matches].join(':');
    if (nueva === firma) return;
    firma = nueva; vuelos.forEach(a => a.cancel()); vuelos = [];
    jardin.querySelectorAll('.abeja-ruta').forEach((el,i) => {
      const lado = i % 2 ? 1 : -1;
      const destinos = [
        [[8,y+105],[x*.45,y+30],[x-55,y-40],[x-29,y-12],[x-29,y-12],[x-65,y-50],[8,y+70]],
        [[ancho-36,alto-30],[ancho*.65,y+85],[x+62,y-22],[x+8,y-12],[x+8,y-12],[x+80,y-65],[ancho-36,90]],
        [[5,65],[ancho*.24,115],[ancho*.48,55],[ancho*.76,130],[ancho-30,220]],
        [[ancho-30,45],[ancho*.72,110],[ancho*.52,210],[ancho*.24,155],[5,255]],
        [[5,alto-20],[ancho*.2,alto-90],[x, y+25],[ancho*.65,95],[ancho-30,40]],
        [[ancho-30,alto-40],[ancho*.75,alto-100],[ancho*.55,alto-30],[ancho*.3,alto-115],[5,alto-65]]
      ];
      const puntos = destinos[i].map(([px,py]) => [Math.max(3,Math.min(ancho-30,px)),Math.max(12,Math.min(alto,py))]);
      el.style.transform = `translate(${x + lado*18-14}px,${y-12}px)`;
      if (movimiento.matches) return;
      // Muestreo Catmull–Rom: las curvas no hacen esquinas entre puntos.
      const fotogramas = Array.from({length:97},(_,n) => {
        const t = n/96, tramo = t*(puntos.length-1), k = Math.min(puntos.length-2,Math.floor(tramo)), u=tramo-k;
        const p0=puntos[Math.max(0,k-1)],p1=puntos[k],p2=puntos[k+1],p3=puntos[Math.min(puntos.length-1,k+2)];
        const valor = eje => .5*((2*p1[eje])+(-p0[eje]+p2[eje])*u+(2*p0[eje]-5*p1[eje]+4*p2[eje]-p3[eje])*u*u+(-p0[eje]+3*p1[eje]-3*p2[eje]+p3[eje])*u*u*u);
        const direccion = p2[0] >= p1[0] ? 1 : -1;
        const giro = Math.max(-18,Math.min(18,(p2[1]-p1[1])*.12))*direccion;
        const px=Math.max(3,Math.min(ancho-30,valor(0)));
        return {offset:t,transform:`translate(${px}px,${valor(1)}px) rotate(${giro}deg) scaleX(${direccion})`,opacity:Math.min(1,t*12,(1-t)*12)*(i<2?1:.78)};
      });
      const a = el.animate(fotogramas, {duration:[16000,19500,21000,24500,26000,28500][i],delay:2200+i*1100,iterations:Infinity,fill:'both',easing:'linear'});
      vuelos.push(a);
    });
  }
  const actualizar = () => {
    const leyendo = cuento.classList.contains('modo-lectura') && !cuento.hidden;
    jardin.hidden = !leyendo;
    jardin.classList.toggle('abejas-apartadas', libro.classList.contains('pasando-hoja') || libro.classList.contains('moviendo-cubierta'));
    jardin.classList.toggle('abejas-en-pausa', document.hidden || !aLaVista);
    prepararVuelo();
    vuelos.forEach(a => { if (document.hidden || !aLaVista || jardin.hidden) a.pause(); else a.play(); });
  };
  new MutationObserver(cambios => {
    if (cambios.some(c => c.type === 'childList')) firma = '';
    actualizar();
  }).observe(libro, {attributes:true, attributeFilter:['class'],childList:true});
  new MutationObserver(actualizar).observe(cuento, {attributes:true, attributeFilter:['class','hidden']});
  if ('IntersectionObserver' in window) new IntersectionObserver(([entrada]) => {
    aLaVista = entrada.isIntersecting; actualizar();
  }).observe(escenario);
  document.addEventListener('visibilitychange', actualizar);
  new ResizeObserver(actualizar).observe(escenario);
  movimiento.addEventListener('change', () => { firma = ''; actualizar(); });
  actualizar();
})();
