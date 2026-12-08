/* Láminas del cuento: tinta lila, luz de luna y una rosa en cada mundo. */
const ArteLibro = (() => {
  let serie = 0;
  return (nombre) => {
    const id = 'lamina-' + (++serie);
    const rosa = (x,y,s=1) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="rosa-crece"><path d="M0 12Q-6 46 0 76" fill="none" stroke="#799a87" stroke-width="3"/><path d="M-1 48Q-32 25-27 48Q-15 63-1 48M0 62Q31 39 28 59Q14 74 0 62" fill="#93ad91"/><g class="rosa-florece"><path d="M0 20C-45 12-36-27-16-23C-7-45 15-39 21-23C46-23 44 11 0 20" fill="url(#${id}-petalo)"/><path d="M-27-8Q0 28 29-8M-19-19Q-29 12 4 12Q28 7 18-16M-11-11C-6-28 19-20 11-6C3 8-14 1-6-8Q3-16 5-7" fill="none" stroke="#fff0fa" stroke-opacity=".75" stroke-width="2"/></g></g></g>`;
    const estrellas = [[35,55],[72,27],[213,40],[266,85],[240,160],[48,165],[175,24]].map(([x,y])=>`<path d="M${x-3} ${y}h6m-3-3v6" stroke="#f4dfb1" stroke-width="1.4"/>`).join('');
    const escenas = {
      rosa: `<path d="M82 225V115a68 68 0 0 1 136 0v110" fill="#ffffff0b" stroke="#ead7ff" stroke-width="2"/><ellipse cx="150" cy="225" rx="83" ry="14" fill="#84679f" stroke="#d6bae8"/>${rosa(150,120,1.15)}<path d="M93 147v-30q0-29 21-45" stroke="#ffffff80" stroke-width="4" fill="none" stroke-linecap="round"/>`,
      planeta: `<circle cx="150" cy="200" r="61" fill="url(#${id}-mundo)"/><circle cx="125" cy="186" r="13" fill="#e6c9ff30"/><circle cx="172" cy="218" r="9" fill="#32234e30"/><ellipse cx="150" cy="200" rx="112" ry="23" transform="rotate(-18 150 200)" fill="none" stroke="#e8c9ef" stroke-width="2"/>${rosa(150,87,.85)}`,
      luna: `<path d="M188 49a69 69 0 1 0 30 111A61 61 0 0 1 188 49" fill="#f4dfb1"/><path d="M32 224Q78 172 129 212Q174 172 268 222" fill="#82669c"/>${rosa(167,157,.72)}`,
      jardin: `<path d="M23 226Q100 189 150 220T277 217V264H23Z" fill="#6b5a82"/>${rosa(84,147,.7)}${rosa(153,115,1)}${rosa(223,157,.62)}<path d="M49 247q99-38 206-3" stroke="#ddc2e8" fill="none"/>`,
      castillo: `<path d="M73 225V135l20-37 20 37v22h18V98l20-47 21 47v59h17v-22l20-37 20 37v90Z" fill="#a58ab9" stroke="#dec9e5"/><path d="M138 225v-34a14 14 0 0 1 28 0v34" fill="#f3dbb5"/><path d="M151 224q-55 19-8 39" stroke="#e9d5b6" fill="none" stroke-width="5"/>`,
      constelacion: `<path d="M64 111L104 72L151 112L196 72L240 114L151 210Z" fill="#deb9e21a" stroke="#edc9ec" stroke-width="1.5"/>${[[64,111],[104,72],[151,112],[196,72],[240,114],[151,210]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#fff0d7"/><circle cx="${x}" cy="${y}" r="10" fill="#fff0d715"/>`).join('')}`
    };
    return `<svg class="ilustracion lamina-ilustrada" viewBox="0 0 300 290" aria-hidden="true"><defs><radialGradient id="${id}-cielo"><stop stop-color="#715386"/><stop offset="1" stop-color="#302341"/></radialGradient><linearGradient id="${id}-petalo" x2=".7" y2="1"><stop stop-color="#f7d0ef"/><stop offset=".5" stop-color="#c68bd4"/><stop offset="1" stop-color="#8758a2"/></linearGradient><radialGradient id="${id}-mundo" cx=".3" cy=".2"><stop stop-color="#dab9f1"/><stop offset="1" stop-color="#79549b"/></radialGradient></defs><path d="M26 264V143a124 124 0 0 1 248 0v121Z" fill="url(#${id}-cielo)"/><path d="M33 258V143a117 117 0 0 1 234 0v115Z" fill="none" stroke="#dfc19c" stroke-opacity=".5"/>${estrellas}${escenas[nombre] || escenas.rosa}${["castillo","constelacion"].includes(nombre) ? rosa(65,180,.55) : ""}<path d="M113 278h28m18 0h28m-37-5 5 5-5 5-5-5Z" fill="none" stroke="#aa829f"/></svg>`;
  };
})();
