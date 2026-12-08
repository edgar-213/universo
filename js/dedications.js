/* Dedicatorias personales. Las fotografías se configuran en data/media.js. */
(() => {
  const recuerdos = document.querySelector('#recuerdos');
  const entrada = document.createElement('div');
  entrada.className = 'dedicatorias';
  const momentos = [
    ['promocion', 'Una noche para recordarte', 'La niña más bonita del mundo mundial',
      'Así te vi en tu promoción, mi Lyly. Tan linda, tan tú. Me siento afortunado de poder acompañarte en una etapa tan especial de tu vida. Quiero verte cumplir tus sueños y celebrar contigo todo lo que todavía viene.'],
    ['ojitos', 'Mi debilidad', 'Hay un universo en tus ojitos',
      'Me encantan tus ojitos, tu sonrisa y esas pequeñas expresiones que son solamente tuyas. A veces te miro y no sé cómo explicarte todo lo que siento. Entonces vuelvo a pensarlo: qué suerte tan bonita haberte encontrado.'],
    ['pequena', 'Un lugar muy especial', 'Para la pequeña Lyly',
      'Si pudiera volver al tiempo en que eras esa niñita, me gustaría acercarme con mucho cuidado y decirte: eres valiosa, mereces ternura y nunca tienes que ganarte el derecho a ser amada. Mereces que te escuchen y que cuiden tu corazón.',
      'Hoy quiero querer también a esa pequeña que vive en ti: respetar sus miedos, celebrar sus alegrías y escucharla sin hacerla sentir que molesta. Sé que te he lastimado y lo siento. No puedo cambiarlo con una frase bonita; me corresponde cambiar mis acciones y respetar lo que tú necesites.',
      'Mi niña hermosa, quiero que a mi lado puedas ser tú. Sin tener que esconder tu tristeza ni apresurarte a estar bien. Tu voz y tus límites importan.'],
    ['futuro', 'Las etapas que sueño contigo', 'Una mano, mil futuros posibles',
      'Cuando veo nuestras manos juntas y ese anillo en la tuya, pienso en todas las etapas que me gustaría compartir contigo. Las grandes y las pequeñas: celebrar tus logros, reírnos por tonterías y acompañarnos en un día cualquiera.',
      'Sueño con un futuro a tu lado. Quiero construirlo contigo, paso a paso, con respeto, con hechos y con el deseo de los dos. Con todo mi amor, tu simple mortal.']
  ];
  momentos.forEach(([id, etiqueta, titulo, ...texto]) => {
    const bloque = document.createElement('article');
    bloque.className = 'dedicatoria dedicatoria-' + id;
    const pequeno = document.createElement('p');
    pequeno.className = 'dedicatoria-etiqueta'; pequeno.textContent = etiqueta;
    const h = document.createElement('h3'); h.textContent = titulo;
    bloque.append(pequeno, h);
    const foto = window.MEDIA.especiales?.[id];
    if (foto) {
      const img = document.createElement('img');
      img.src = foto; img.alt = titulo; img.loading = 'lazy'; img.decoding = 'async';
      img.addEventListener('error', () => { img.hidden = true; });
      if (window.MEDIA.girosEspeciales?.[id]) {
        const marco = document.createElement('div'); marco.className = 'foto-girada dedicatoria-marco';
        marco.style.setProperty('--giro', window.MEDIA.girosEspeciales[id] + 'deg');
        marco.append(img); bloque.append(marco);
      } else bloque.append(img);
    }
    texto.forEach(t => { const p = document.createElement('p'); p.textContent = t; bloque.append(p); });
    entrada.append(bloque);
  });
  recuerdos.append(entrada);
})();
