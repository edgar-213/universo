/* Dos pistas ligeras: el comienzo entra antes de que termine la anterior.
   Si el navegador no permite la segunda pista, queda la repetición nativa. */
class MusicaContinua extends EventTarget {
  constructor(segundos = 4) {
    super();
    this.pistas = [new Audio(), new Audio()];
    this.activa = 0; this.fundido = segundos; this.mezcla = null;
    this.nivel = 1; this.silenciada = false; this.reloj = null; this.generacion = 0;
    this.reintentar = true;
    this.pistas.forEach((p, i) => {
      ['play', 'pause', 'error'].forEach(tipo => p.addEventListener(tipo, () => {
        if (i === this.activa) this.dispatchEvent(new Event(tipo));
      }));
      p.addEventListener('timeupdate', () => { if (i === this.activa) this.revisar(); });
    });
  }
  set src(v) { this.pause(); this.pistas.forEach(p => { p.src = v; }); this.reintentar = true; }
  set loop(v) { this.pistas.forEach(p => { p.loop = v; }); }
  set preload(v) { this.pistas.forEach(p => { p.preload = v; }); }
  get paused() { return this.pistas[this.activa].paused; }
  get muted() { return this.silenciada; }
  set muted(v) { this.silenciada = Boolean(v); this.pistas.forEach(p => { p.muted = this.silenciada; }); }
  get volume() { return this.nivel; }
  set volume(v) { this.nivel = Math.min(1, Math.max(0, Number(v) || 0)); this.aplicar(); }
  aplicar() {
    const progreso = this.mezcla?.progreso || 0;
    this.pistas[this.activa].volume = this.nivel * (1 - progreso);
    this.pistas[1 - this.activa].volume = this.nivel * progreso;
  }
  play() {
    const generacion = this.generacion;
    this.aplicar();
    return this.pistas[this.activa].play().then(() => {
      if (generacion !== this.generacion || this.paused) return;
      if (!this.reloj) this.reloj = setInterval(() => this.revisar(), 100);
    });
  }
  pause() {
    this.generacion++;
    clearInterval(this.reloj); this.reloj = null;
    this.mezcla = null;
    this.pistas.forEach(p => p.pause()); this.aplicar();
  }
  revisar() {
    const actual = this.pistas[this.activa], siguiente = this.pistas[1 - this.activa];
    if (actual.paused) return;
    if (this.mezcla) {
      // El avance del audio, y no el reloj, evita fundir hacia una pista detenida.
      if (this.mezcla.pendiente) return;
      if (siguiente.error || siguiente.paused) { this.mezcla = null; this.reintentar = false; this.aplicar(); return; }
      this.mezcla.progreso = Math.min(1, siguiente.currentTime / this.mezcla.duracion);
      this.aplicar();
      if (this.mezcla.progreso >= 1) {
        this.activa = 1 - this.activa; this.mezcla = null;
        actual.pause(); actual.currentTime = 0; this.aplicar();
      }
      return;
    }
    const restante = actual.duration - actual.currentTime;
    const duracion = Math.min(this.fundido, actual.duration / 4);
    if (!this.reintentar || !Number.isFinite(restante) || actual.duration < 2 || restante <= .15 || restante > duracion + .2 || siguiente.readyState < 2) return;
    const generacion = this.generacion;
    siguiente.currentTime = 0; siguiente.volume = 0;
    this.mezcla = { pendiente: true, progreso: 0, duracion: Math.max(.1, restante - .2) };
    siguiente.play().then(() => {
      if (generacion !== this.generacion) { siguiente.pause(); return; }
      if (this.mezcla) this.mezcla.pendiente = false;
    }).catch(() => {
      if (generacion !== this.generacion) return;
      siguiente.pause(); this.mezcla = null; this.reintentar = false; this.aplicar();
    });
  }
}
