# Blog personal de IA: diseño

Fecha: 2026-12-12

## Para qué

Un sitio propio, con dominio y marca propios, donde publicar opiniones y notas sobre inteligencia artificial y su impacto. Tono sobrio, centrado en el texto.

## Referencias elegidas

darioamodei.com, paulgraham.com y blog.samaltman.com: una columna, buena tipografía, lista de ensayos y casi nada más.

## Objetivos

- Publicar notas largas y cortas que se lean bien en computadora y celular.
- Identidad propia: paleta Pizarra y nombre o marca del autor.
- Costo cercano a cero y nada que mantener.

## Fuera de alcance (por ahora)

- Comentarios, newsletter, buscador, etiquetas, modo oscuro, analítica.
- Panel web para escribir (se puede agregar después sin rehacer el sitio).

## Lo que sería un fracaso

- Un sitio recargado, con adornos que compitan con el texto.
- Que publicar una nota sea engorroso.

## Formas de construirlo que se consideraron

- **A. Sitio estático con notas en Markdown (elegida).** Rápido, gratis de alojar, diseño totalmente propio. Se publica desde la computadora.
- **B. Lo mismo con editor en el navegador.** Más cómodo para publicar, pero más piezas. Queda como ampliación futura.
- **C. Ghost o WordPress.** Trae panel y newsletter, pero cuesta al mes o exige servidor, y es más difícil dejarlo tan limpio.

Se va con A por ser la más fiel a las referencias. Fue recomendación de Claude; el autor no objetó.

## Diseño

**Identidad (definida por el autor)**

- Encabezado: Albert Jesús De la Cruz Silvera.
- Temas: IA, cultura, política y realidad. Línea de presentación propuesta por Claude: "Notas sobre IA, cultura, política y realidad."

**Páginas**

- Portada: nombre, una línea de presentación y la lista de notas (fecha y título), de la más reciente a la más antigua.
- Nota: título, fecha y texto en una columna de unos 65 caracteres de ancho.
- Sobre mí.
- Feed RSS.

**Paleta Pizarra (elegida por el autor)**

| Uso | Color |
|---|---|
| Fondo | #F5F6F7 |
| Texto | #1B2430 |
| Texto secundario | #5A6472 |
| Acento y enlaces | #0F6B6B |
| Líneas | #D9DDE2 |

**Decisiones de Claude (corregibles)**

- Astro como generador; cada nota es un archivo Markdown en `src/content/notas/`.
- Tipografía: Source Serif 4 para lectura, Inter para fechas y menú.
- Alojamiento en Cloudflare Pages, conectado a un repositorio de GitHub; cada cambio subido publica el sitio.
- Sitio en español.
- Carpeta del proyecto: `~/Desktop/blog-ia`.

## Pendiente del autor

- Dominio: si ya lo tiene o hay que comprarlo.
- Texto de "Sobre mí" y la primera nota.
