/* Álbum tipo Polaroid y visor ampliado */
const Galeria = (() => {
  const fotos = window.MEDIA.recuerdos;
  let actual = 0;
  function marco(f, i, grande) {
    const caja = crear("span", "foto " + (grande ? "" : f.forma || "cuadrada"));
    if (f.giro) { caja.classList.add('foto-girada'); caja.style.setProperty('--giro', f.giro + 'deg'); }
    const hueco = () => caja.replaceChildren(crear("span", "hueco", `✧ Aquí vivirá un recuerdo · foto ${i + 1}`));
    if (!f.archivo) hueco();
    else {
      const img = crear("img"); img.alt = f.leyenda; img.loading = grande ? "eager" : "lazy"; img.decoding = "async";
      img.addEventListener("error", hueco); img.src = f.archivo; caja.append(img);
    }
    return caja;
  }
  function mostrar(i) {
    actual = (i + fotos.length) % fotos.length;
    $("#visor-foto").replaceChildren(marco(fotos[actual], actual, true));
    $("#visor-leyenda").textContent = fotos[actual].leyenda;
    $("#visor-num").textContent = `${actual + 1} / ${fotos.length}`;
    Sonido.callarVoz();
    let voz = $('#visor-voz');
    if (!voz) { voz = crear('div'); voz.id = 'visor-voz'; $('#visor').append(voz); }
    voz.replaceChildren();
    if (fotos[actual].audio) voz.append(Sonido.crearTarjeta({archivo:fotos[actual].audio,titulo:'Lo que sentí en este recuerdo',descripcion:fotos[actual].leyenda}));
    voz.hidden = !fotos[actual].audio;
  }
  const cerrar = () => { if ($("#visor").open) { Sonido.callarVoz(); $("#visor").close(); } };
  function iniciar() {
    const visor = $("#visor");
    visor.addEventListener('close', () => Sonido.callarVoz());
    fotos.forEach((f, i) => {
      const b = crear("button", "polaroid"); b.append(marco(f, i), crear("span", "", f.leyenda));
      b.addEventListener("click", () => { mostrar(i); visor.showModal(); });
      $("#album").append(b);
    });
    $("#visor-cerrar").addEventListener("click", cerrar);
    $("#visor-ant").addEventListener("click", () => mostrar(actual - 1));
    $("#visor-sig").addEventListener("click", () => mostrar(actual + 1));
    visor.addEventListener("click", (e) => { if (e.target === visor) cerrar(); });
    visor.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") mostrar(actual - 1); if (e.key === "ArrowRight") mostrar(actual + 1); });
    deslizar(visor, (d) => mostrar(actual + d));
  }
  const abrir = i => { mostrar(i); $('#visor').showModal(); };
  return { iniciar, cerrar, abrir };
})();
