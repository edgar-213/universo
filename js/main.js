/* Arranque, portada y navegación por secciones (#hash) */
(() => {
  const vistas = [...document.querySelectorAll(".vista")];
  let abierto = false;

  function navegar(enfocar = true) {
    const id = location.hash.slice(1);
    const destino = vistas.find((v) => v.id === id) || vistas[0];
    if (vistas.find(v=>!v.hidden)?.id !== destino.id) Sonido.callarVoz();
    Sonido.ambientarFinal(destino.id === 'despedida');
    Galeria.cerrar();
    vistas.forEach((v) => (v.hidden = v !== destino));
    document.querySelectorAll(".menu a").forEach((a) => a.hash === "#" + destino.id ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
    scrollTo(0, 0);
    if (enfocar) destino.querySelector("h2").focus({ preventScroll: true });
    Libro.progreso();
  }

  function entrar() {
    if (abierto) return;
    abierto = true;
    Sonido.comenzar(); // dentro del toque: requisito de Android/iOS
    const portada = $("#portada");
    portada.classList.add("saliendo");
    setTimeout(() => {
      portada.hidden = true; $("#app").hidden = false;
      navegar();
    }, sinMovimiento.matches ? 0 : 1200);
  }

  function volverAPortada() {
    abierto = false; Sonido.callarVoz();
    Sonido.ambientarFinal(false);
    history.replaceState(null, "", location.pathname + location.search);
    $("#app").hidden = true;
    $("#portada").hidden = false; $("#portada").classList.remove("saliendo");
    scrollTo(0, 0);
  }

  function arte() {
    const caja = $("#portada-arte");
    const ilustracion = new Image(); ilustracion.src = "assets/images/portada/universo-lyly.svg"; ilustracion.alt = ""; caja.replaceChildren(ilustracion);
    if (window.MEDIA.portada) {
      const img = new Image(); img.alt = ""; 
      img.onload = () => caja.replaceChildren(img); img.src = window.MEDIA.portada;
    }
    const rosaCristal = new Image(); rosaCristal.src = 'assets/images/ilustraciones/rosa-cristal.svg'; rosaCristal.alt = ''; rosaCristal.className = 'rosa-cristal';
    $("#rosa-central").replaceChildren(rosaCristal);
  }

  arte(); iniciarEstrellas(); iniciarDetalles(); Sonido.iniciar(); Libro.iniciar(); Galeria.iniciar();
  $("#abrir").addEventListener("click", entrar);
  $("#volver-portada").addEventListener("click", volverAPortada);
  addEventListener("hashchange", () => { if (abierto) navegar(); });
})();
