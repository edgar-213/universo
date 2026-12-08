/* El jardín conserva los mismos recuerdos y el progreso que ya guardaba Lyly. */
(() => {
  const jardin = document.querySelector('.jardin-lyly');
  const semillas = jardin.querySelector('.semillas');
  const botones = [...semillas.querySelectorAll('.semilla')];
  const escena = crear('div','jardin-escena');
  const cielo = crear('div','jardin-cielo'); cielo.setAttribute('aria-hidden','true');
  cielo.innerHTML = '<svg viewBox="0 0 600 95" preserveAspectRatio="xMidYMid meet"><path d="M535 15a27 27 0 1 0 20 39A25 25 0 0 1 535 15Z" fill="#f1d9b5"/><g fill="#f3dfc7"><circle cx="38" cy="28" r="1.5"/><circle cx="108" cy="54" r="2"/><circle cx="186" cy="20" r="1.4"/><circle cx="265" cy="45" r="1.5"/><circle cx="355" cy="17" r="2"/><circle cx="430" cy="58" r="1.4"/><path d="m321 63 2 6 6 2-6 2-2 6-2-6-6-2 6-2Z"/></g><path d="M35 83Q180 67 300 82T565 79" stroke="#c8a4dd" stroke-opacity=".2" fill="none"/></svg>';
  semillas.before(escena); escena.append(cielo,semillas);
  jardin.querySelector('.sorpresa-intro').textContent = 'Seis pequeñas razones para amarte. Toca un brote y mira lo que florece para ti.';
  botones.forEach((b,i) => {
    b.querySelector('svg').outerHTML = `<svg viewBox="0 0 110 150" aria-hidden="true"><defs><radialGradient id="petalos-jardin-${i}" cx=".3" cy=".2"><stop stop-color="#fff0fa"/><stop offset=".45" stop-color="${['#d8b5f8','#e9b7d5','#c8b8ff','#e1c7fa','#cbb3e9','#efc4eb'][i]}"/><stop offset="1" stop-color="#855599"/></radialGradient></defs><ellipse class="tierra" cx="55" cy="137" rx="32" ry="7"/><g class="flor-crece"><path d="M55 135Q49 104 55 65" stroke="#98b9a2" stroke-width="2.5" fill="none"/><path d="M53 113Q24 117 27 95Q47 94 53 113M54 99Q81 104 85 81Q64 79 54 99" fill="#8fab98"/><path d="m32 99 18 11m31-24-24 12" stroke="#cce0bd" stroke-opacity=".5" stroke-width="1"/><g class="corola corola-rosa"><path d="M55 75C28 72 18 52 27 41C21 24 43 15 55 28C72 10 94 30 85 43C99 61 77 77 55 75Z" fill="url(#petalos-jardin-${i})"/><path d="M27 41Q44 72 76 63Q94 47 74 33M36 31Q24 60 55 64Q78 62 76 42M43 35C50 22 72 35 65 48C57 61 40 48 47 40Q55 32 60 41Q62 47 55 46" fill="none" stroke="#fff0fa" stroke-opacity=".75" stroke-width="1.8" stroke-linecap="round"/></g></g><g class="brote-jardin"><path d="M55 136v-15" stroke="#a0c7ac" stroke-width="2"/><path d="M55 128Q36 128 39 115Q52 114 55 128M55 125Q71 125 70 113Q57 114 55 125" fill="#b7d0b0"/></g></svg>`;
    b.setAttribute('aria-pressed','false');
  });
  const mensaje = jardin.querySelector('.jardin-mensaje');
  const tarjeta = crear('div','jardin-dedicatoria');
  const etiqueta = crear('p','jardin-dedicatoria-etiqueta','Una flor, unas palabras para ti');
  mensaje.before(tarjeta); tarjeta.append(etiqueta,mensaje);
  const firma = crear('p','jardin-firma','Con amor, tu simple mortal ♡'); tarjeta.append(firma);
  const progreso = crear('div','jardin-progreso');
  progreso.setAttribute('role','progressbar'); progreso.setAttribute('aria-label','Flores descubiertas');
  progreso.setAttribute('aria-valuemin','0'); progreso.setAttribute('aria-valuemax',String(botones.length));
  progreso.append(crear('span','jardin-progreso-relleno'));
  jardin.querySelector('.jardin-cuenta').before(progreso);
  const pintar = () => {
    const total = botones.filter(b => b.classList.contains('florecida')).length;
    progreso.setAttribute('aria-valuenow',String(total)); progreso.firstChild.style.width = total/botones.length*100+'%';
    escena.classList.toggle('jardin-completo',total === botones.length);
  };
  botones.forEach(b => b.addEventListener('click',() => {
    botones.forEach(otro => otro.setAttribute('aria-pressed',String(otro === b)));
    etiqueta.textContent = b.querySelector(':scope > span').textContent;
    pintar();
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) tarjeta.animate([{opacity:.45,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],{duration:400,easing:'ease-out'});
  }));
  pintar();
})();
