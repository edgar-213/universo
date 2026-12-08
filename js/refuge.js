/* Pequeñas cartas que Lyly puede abrir a su ritmo. */
function crearRefugio() {
  const cartas = [
    ['☁', 'Cuando estés triste', 'Mi niña, hoy no tienes que fingir que todo está bien. Me gustaría sentarme contigo, escucharte y darte un abrazo si te apetece. Puedes llorar, hablar o simplemente descansar. Te quiero también en estos días, sin pedirte una sonrisa a cambio.'],
    ['☂', 'Cuando estés enojada', 'Mi Lyly, lo que sientes importa. Puedes tomarte un momento y decirme qué te molestó cuando estés lista. Si fui yo quien te hizo daño, quiero escucharte sin minimizarlo ni buscar excusas. Podemos hablar con calma; no tienes que guardarte lo que te duele para que yo esté cómodo.'],
    ['☾', 'Cuando te sientas sola', 'Ojalá pudiera dejarte un abrazo dentro de estas palabras. Si te apetece, escríbeme o busca a alguien de confianza con quien hablar. No necesitas encontrar las palabras perfectas para pedir compañía. Aquí te dejo un poquito de mi cariño, mi niña hermosa.'],
    ['✧', 'Cuando tengas miedo', 'No tienes que resolverlo todo de una vez, mi rosa. Podemos empezar por entender qué te preocupa y pensar en un paso pequeño. Puedo escucharte sin apresurarte. Tener miedo no hace menos valiente a mi Lyly.'],
    ['♡', 'Cuando dudes de ti', 'Me encanta verte descubrir de lo que eres capaz, pero tu valor no depende de que todo te salga bien. Eres mucho más que un resultado o un día difícil. Quiero seguir conociendo tus ideas, tus ocurrencias y los sueños que todavía no le has contado al mundo.'],
    ['✿', 'Cuando necesites descansar', 'Haz una pausita, mi niña. Busca una postura cómoda, toma un poquito de agua si te apetece y deja para después lo que pueda esperar. No tienes que ganarte el descanso. Puedes cerrar este rincón y volver cuando quieras.'],
    ['✦', 'Cuando logres algo bonito', '¡Esa es mi Lyly! Quiero ser testigo de tus logros, de los enormes y de esos que solo tú sabes cuánto costaron. Cuéntamelo para celebrar contigo. Ojalá también puedas darte un momento para sentirte orgullosa de ti.'],
    ['∞', 'Cuando quieras recordar cuánto te amo', 'Sí, soy un loco enamorado de ti, y lo digo abiertamente, muejeje. Me encantan tus ojitos, tus ocurrencias y tu sonrisa. Quiero seguir demostrándotelo con tiempo, respeto y detalles. Con todo mi amor, tu simple mortal.']
  ];
  const contenedor = document.querySelector('#mensajes'); contenedor.replaceChildren();
  cartas.forEach(([icono, titulo, texto]) => {
    const carta = document.createElement('details'); carta.className = 'refugio-carta';
    const abrir = document.createElement('summary');
    const dibujo = document.createElement('span'); dibujo.className = 'refugio-icono'; dibujo.textContent = icono; dibujo.setAttribute('aria-hidden', 'true');
    const nombre = document.createElement('span'); nombre.textContent = titulo;
    const contenido = document.createElement('div'); contenido.className = 'refugio-texto';
    const p = document.createElement('p'); p.textContent = texto;
    contenido.append(p); abrir.append(dibujo, nombre); carta.append(abrir, contenido); contenedor.append(carta);
  });
  const intro = document.querySelector('#descanso .intro');
  intro.textContent = 'Mi Lyly, elige lo que necesites hoy. Cada sobre guarda un poquito de mi cariño.';
}
