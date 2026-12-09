/* Un único reproductor de música y una sola voz a la vez.
   Mientras suena una voz, la música baja suavemente. */
const Sonido = (() => {
  const M = window.MEDIA;
  const musica = new Audio();
  const canciones = (M.playlist?.length ? M.playlist : [{archivo:M.musica,titulo:M.tituloMusica}]).filter(c => c.archivo);
  let pista = 0, ganancia = 0;
  let ambienteFinal = 1;
  let disponible = canciones.length > 0, voz = null, iniciada = false;
  let volumen = M.volumenMusica;
  try { const v = localStorage.getItem("rosa-volumen"); if (v !== null && Number.isFinite(Number(v))) volumen = Math.min(1, Math.max(0, Number(v))); } catch {}
  if (disponible) { musica.src = canciones[0].archivo; musica.loop = false; musica.preload = "auto"; }

  let atenuacion=1,objetivoVoz=1,rampaVoz=null;
  const aplicarNivel=()=>{musica.volume=Math.min(1,Math.max(0,volumen*ambienteFinal*atenuacion*ganancia));};
  const nivel = () => {
    const destino=voz?.12:1;
    if(destino===objetivoVoz){aplicarNivel();return;}
    objetivoVoz=destino;cancelAnimationFrame(rampaVoz);
    const desde=atenuacion,inicio=performance.now();
    const paso=ahora=>{
      const t=Math.min(1,(ahora-inicio)/550);
      atenuacion=desde+(destino-desde)*(t*t*(3-2*t));aplicarNivel();
      if(t<1)rampaVoz=requestAnimationFrame(paso);
    };
    rampaVoz=requestAnimationFrame(paso);
  };
  const ambientarFinal = activo => { ambienteFinal = activo ? .55 : 1; nivel(); };
  const suavizar = () => {
    const restante = musica.duration - musica.currentTime;
    ganancia = Math.min(1, musica.currentTime / 1.8, Number.isFinite(restante) ? Math.max(0, restante / 1.5) : 1);
    nivel();
  };
  const cambiarCancion = (paso) => {
    if (!canciones.length) return;
    musica.pause(); pista = (pista + paso + canciones.length) % canciones.length;
    ganancia = 0; nivel(); musica.src = canciones[pista].archivo;
    disponible = true; tocarMusica(); pintar();
  };

  function pintar() {
    const titulo = $('#musica-titulo');
    if (titulo) titulo.textContent = canciones[pista]?.titulo || 'La música de nuestro universo';
    const posicion = $('#musica-posicion');
    if (posicion) posicion.textContent = `${pista + 1} de ${canciones.length} · una canción tras otra`;
    const sonando = disponible && !musica.paused;
    $("#musica-boton").classList.toggle("sonando", sonando && !musica.muted);
    $("#musica-play").textContent = sonando ? "Pausar" : "Reproducir";
    $("#musica-mute").textContent = musica.muted ? "Activar sonido" : "Silenciar";
    $("#musica-estado").textContent = !disponible ? "La canción aún no ha llegado a este universo."
      : !sonando ? "Música en pausa" : musica.muted ? "Música silenciada" : "♪ Sonando";
    ["#musica-play", "#musica-mute", "#musica-volumen"].forEach((s) => ($(s).disabled = !disponible));
    Tocadiscos.sincronizar(musica,pista);
  }
  const tocarMusica = () => { if (disponible) { nivel(); musica.play().catch(pintar); } };

  /* Detiene la voz actual (si hay) */
  function callarVoz() {
    if (!voz) return;
    const anterior = voz; voz = null;
    anterior.pause(); nivel();
  }
  function tocarVoz(audio) {
    if (voz && voz !== audio) callarVoz();
    voz = audio; nivel();
    return audio.play().catch((e) => { if (voz === audio) { voz = null; nivel(); } throw e; });
  }
  function vigilar(audio) {
    const soltar = () => { if (voz === audio && (audio.paused || audio.ended || audio.error)) { voz = null; nivel(); } };
    ["pause", "ended", "error"].forEach((ev) => audio.addEventListener(ev, soltar));
  }
  function prepararVoz(audio) {
    vigilar(audio);
    audio.addEventListener('play',()=>{
      if(voz&&voz!==audio)callarVoz();
      voz=audio;nivel();
    });
  }

  let bienvenida = null;
  if (M.bienvenida) { bienvenida = new Audio(M.bienvenida); bienvenida.preload = "auto"; vigilar(bienvenida); }

  /* Debe llamarse dentro de un toque del usuario */
  function comenzar() {
    if (bienvenida) { bienvenida.currentTime = 0; tocarVoz(bienvenida).catch(() => {}); }
    if (!iniciada) { iniciada = true; tocarMusica(); }
  }

  const reloj = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

  function crearTarjeta(dato) {
    const t = crear("article", "tarjeta"), fila = crear("div", "control"), barras = crear("div", "barras");
    const boton = crear("button", "play", "▶"), pie = crear("div", "estado");
    const estado = crear("span", "", "Listo para escuchar"), tiempo = crear("span");
    const avance = crear("input"); avance.type = "range"; avance.min = 0; avance.max = 1000; avance.value = 0;
    avance.setAttribute("aria-label", "Avance de " + dato.titulo);
    for (let i = 0; i < 30; i++) { const b = crear("i"); b.style.height = 25 + Math.abs(Math.sin(i * 1.7)) * 75 + "%"; barras.append(b); }
    boton.setAttribute("aria-label", "Reproducir " + dato.titulo);
    fila.append(boton, barras); pie.append(estado, tiempo);
    t.append(crear("h3", "", dato.titulo), crear("p", "", dato.descripcion), fila, avance, pie);

    const apagar = (texto) => { boton.disabled = avance.disabled = true; estado.textContent = texto; t.classList.remove("sonando"); };
    if (!dato.archivo) { apagar("Este susurro todavía está en camino ✧"); return t; }

    const audio = new Audio(); audio.preload = "metadata"; audio.src = dato.archivo; vigilar(audio);
    const duracion = () => (Number.isFinite(audio.duration) ? reloj(audio.duration) : "");
    const marcar = (sonando, texto) => {
      t.classList.toggle("sonando", sonando); boton.textContent = sonando ? "❚❚" : "▶";
      boton.setAttribute("aria-label", (sonando ? "Pausar " : "Reproducir ") + dato.titulo); estado.textContent = texto;
    };
    audio.addEventListener("loadedmetadata", () => (tiempo.textContent = duracion()));
    audio.addEventListener("durationchange", () => (tiempo.textContent = duracion()));
    audio.addEventListener("playing", () => marcar(true, "Sonando…"));
    audio.addEventListener("pause", () => marcar(false, audio.ended ? "Escuchado" : "En pausa"));
    audio.addEventListener("ended", () => { marcar(false, "Escuchado"); avance.value = 0; });
    audio.addEventListener("timeupdate", () => {
      if (!Number.isFinite(audio.duration)) return;
      avance.value = (audio.currentTime / audio.duration) * 1000;
      tiempo.textContent = `${reloj(audio.currentTime)} / ${duracion()}`;
    });
    audio.addEventListener("error", () => apagar("No pude encontrar esta grabación todavía."));
    avance.addEventListener("input", () => { if (Number.isFinite(audio.duration)) audio.currentTime = (avance.value / 1000) * audio.duration; });
    boton.addEventListener("click", () => {
      if (audio.paused) tocarVoz(audio).catch(() => marcar(false, "Toca de nuevo para escuchar"));
      else audio.pause();
    });
    return t;
  }

  function iniciar() {
    const titulo = crear('p', 'musica-titulo', M.tituloMusica || 'La música de nuestro universo');
    titulo.id = 'musica-titulo';
    $('#musica-panel').prepend(titulo);
    const posicion = crear('p', 'musica-posicion'); posicion.id = 'musica-posicion';
    const navegacion = crear('div', 'musica-navegacion');
    const anterior = crear('button', 'boton suave', '‹ Anterior'), siguiente = crear('button', 'boton suave', 'Siguiente ›');
    anterior.setAttribute('aria-label', 'Canción anterior'); siguiente.setAttribute('aria-label', 'Canción siguiente');
    anterior.addEventListener('click', () => cambiarCancion(-1)); siguiente.addEventListener('click', () => cambiarCancion(1));
    anterior.disabled = siguiente.disabled = canciones.length < 2;
    navegacion.append(anterior, siguiente); $('#musica-panel').append(posicion, navegacion);
    const panel = $("#musica-panel"), boton = $("#musica-boton"), control = $("#musica-volumen");
    const abrir = (v) => { panel.hidden = !v; boton.setAttribute("aria-expanded", v); };
    boton.addEventListener("click", () => abrir(panel.hidden));
    document.addEventListener("click", (e) => { if (!e.target.closest(".musica")) abrir(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") abrir(false); });
    $("#musica-play").addEventListener("click", () => (musica.paused ? tocarMusica() : musica.pause()));
    $("#musica-mute").addEventListener("click", () => { musica.muted = !musica.muted; pintar(); });
    control.value = Math.round(volumen * 100);
    control.addEventListener("input", () => {
      volumen = control.value / 100; nivel();
      try { localStorage.setItem("rosa-volumen", volumen); } catch {}
    });
    ["play", "pause"].forEach((ev) => musica.addEventListener(ev, pintar));
    musica.addEventListener('timeupdate', suavizar);
    musica.addEventListener('playing', suavizar);
    musica.addEventListener('ended', () => cambiarCancion(1));
    musica.addEventListener("error", () => { disponible = false; pintar(); });
    M.audios.forEach((a) => $("#audios").append(crearTarjeta(a)));
    Tocadiscos.iniciar(musica,canciones,i=>{if(i===pista)tocarMusica();else cambiarCancion(i-pista);});
    pintar();
  }
  return { iniciar, comenzar, callarVoz, crearTarjeta, ambientarFinal, tocarVoz, prepararVoz };
})();
