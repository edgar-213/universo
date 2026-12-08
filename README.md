# 🌹 El pequeño universo de mi rosa

Web estática (HTML, CSS y JavaScript). Sin servidor, sin instalación, sin servicios externos.
Para probarla en tu PC basta con abrir `index.html`.

## Estructura
- `data/` → **lo único que necesitas editar**: `story.js`, `letter.js`, `messages.js`, `media.js`
- `assets/` → fotos, audios, fuentes (licencia OFL) e icono
- `css/`, `js/` → diseño y funcionamiento

## Diseño
- Navegación: portada → universo → cuento, cielo, voz, carta y rincón (una sección a la vez).
- Colores: noche #17112F, morado #291B4D, lavanda #A78BFA, rosa #F4B8D0, blanco #FFF7F5, oro #E9D5A3.
- Cormorant Garamond para títulos y Nunito para interfaz y lectura.
- Movimiento lento y se desactiva si el celular pide "reducir movimiento".

## 1. Fotografías
1. Reduce cada foto a unos 1600 px de lado mayor y menos de 400 KB (por ejemplo con squoosh.app).
2. Cópiala en `assets/images/recuerdos/`.
3. En `data/media.js`:
   `{ archivo: "assets/images/recuerdos/recuerdo-01.jpg", leyenda: "Tu leyenda", forma: "vertical" },`

Quita o añade líneas según la cantidad de fotos. Las fotos del celular pueden guardar la ubicación: elimínala antes de subirlas.

## 2. Grabaciones de voz
Usa MP3 o M4A. Cópialas en `assets/audio/` y escribe la ruta en `data/media.js`:
`bienvenida: "assets/audio/bienvenida.mp3"` y, en `audios`, `archivo: "assets/audio/mensaje-01.mp3"`.
Renombrar la extensión no convierte un audio (un .opus de WhatsApp debe convertirse).

## 3. Canción
Copia tu archivo como `assets/audio/musica.mp3` y pon `musica: "assets/audio/musica.mp3"`.
`volumenMusica` va de 0 a 1. Ten en cuenta que publicar canciones comerciales puede infringir derechos de autor.

## 4. Cuento y carta
- `data/story.js`: un bloque por capítulo, más `epilogo` y su firma final (`dedicatoria`).
- `data/letter.js`: saludo, texto, despedida y firma.
- Deja una línea en blanco entre párrafos. No uses el carácter ` dentro del texto.

## 5. Mensajes
`data/messages.js`: cada frase entre comillas, separadas por comas.

## 6. Publicar en GitHub Pages
1. En github.com crea un repositorio nuevo y **público**, por ejemplo `universo-rosa`.
2. *Add file → Upload files*: arrastra el **contenido** de esta carpeta (`index.html` debe quedar en la raíz). Desde una PC es más fácil.
3. *Settings → Pages → Build and deployment*: *Deploy from a branch*, rama `main`, carpeta `/ (root)`, *Save*.

> ⚠️ Privacidad: cualquiera que tenga el enlace o encuentre el repositorio puede ver las fotos, audios y textos.
> La etiqueta `noindex` pide a los buscadores no listar la página, pero no la protege ni oculta el repositorio.

## 7. URL pública
Tras uno o varios minutos aparece en *Settings → Pages*:
`https://TU-USUARIO.github.io/universo-rosa/`

## 8. Código QR
Con la URL final, usa un generador de QR **estático** (el QR contiene tu URL directamente, no un enlace intermedio que pueda caducar),
por ejemplo la opción *Crear código QR* del menú compartir de Chrome. Pruébalo con otro celular antes de imprimirlo.

## Antes de regalarla
- [ ] No queda ningún texto entre [corchetes]
- [ ] Fotos y audios se abren en un Android real (los nombres distinguen mayúsculas)
- [ ] El QR abre la página
- Si actualizas algo y no se ve, recarga o espera unos minutos.

Sin conexión: una vez cargada la página puedes recorrerla; las fotos o audios que aún no se descargaron necesitan internet.

## Dónde va cada foto
La primera línea de `recuerdos` en `data/media.js` es la "foto 1" del álbum, la segunda la "foto 2", y así sucesivamente.
