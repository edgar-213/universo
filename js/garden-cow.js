/* Una ocurrencia que solo suena así entre ellos. */
(() => {
  const escena = document.querySelector('.jardin-escena');
  const sorpresa = crear('div','vaquita-sorpresa');
  const boton = crear('button','vaquita-boton');
  boton.type='button'; boton.setAttribute('aria-label','Descubrir la vaquita escondida en el jardín');
  boton.setAttribute('aria-expanded','false'); boton.setAttribute('aria-controls','mensaje-vaquita');
  boton.innerHTML = '<svg viewBox="0 0 120 100" aria-hidden="true"><g class="vaquita-cabeza"><path d="M35 31Q19 7 16 21Q13 33 33 40M85 31Q101 7 104 21Q107 33 87 40" fill="#faf0e9" stroke="#987b9e" stroke-width="2"/><path d="M41 24Q32 8 37 6Q45 9 47 23M73 24Q82 8 87 6Q89 15 80 29" fill="#dfc9a6" stroke="#987b9e" stroke-width="1.5"/><path d="M31 43Q29 21 59 21Q91 21 89 47L85 70Q59 88 34 68Z" fill="#fff5ed" stroke="#987b9e" stroke-width="2"/><path d="M34 30Q46 19 52 28Q59 41 43 47L31 43Z" fill="#705575"/><path d="M75 26Q91 29 88 46Q74 48 72 39Z" fill="#705575"/><ellipse cx="60" cy="65" rx="30" ry="18" fill="#e7b4cc" stroke="#b98ca9" stroke-width="1.5"/><ellipse cx="47" cy="62" rx="3" ry="4" fill="#946880"/><ellipse cx="73" cy="62" rx="3" ry="4" fill="#946880"/><path d="M51 72Q60 80 69 72" stroke="#946880" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M40 47q4-5 8 0m24 0q4-5 8 0" stroke="#62466c" stroke-width="2" stroke-linecap="round"/><path d="m57 16 3-4 4 5" stroke="#987b9e" stroke-width="2" stroke-linecap="round"/></g><path d="M1 98Q19 76 32 91Q46 68 58 91Q76 75 86 91Q104 71 119 98Z" fill="#7d7d91"/><path d="m21 98 5-13m26 13 3-18m35 18 7-14" stroke="#acbba3" stroke-width="2" stroke-linecap="round"/></svg>';
  const mensaje=crear('div','vaquita-mensaje'); mensaje.id='mensaje-vaquita';mensaje.hidden=true;
  mensaje.append(crear('p','vaquita-frase','Te amo como la vaca: muuuuuuuuuuuuuuchoooo ♡'),crear('p','vaquita-firma','Así de mucho te ama tu simple mortal, jskjsk.'));
  sorpresa.append(boton,mensaje);escena.after(sorpresa);
  boton.addEventListener('click',()=>{
    const abrir=boton.getAttribute('aria-expanded')!=='true';
    boton.setAttribute('aria-expanded',String(abrir));
    boton.setAttribute('aria-label',abrir?'Guardar el mensaje de la vaquita':'Descubrir la vaquita escondida en el jardín');
    mensaje.hidden=!abrir;sorpresa.classList.toggle('vaquita-despierta',abrir);
  });
})();
