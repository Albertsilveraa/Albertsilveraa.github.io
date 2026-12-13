# Blog de Albert Jesús De la Cruz Silvera

Notas sobre IA, cultura, política y realidad. Sitio estático hecho con Astro.

## Escribir una nota

1. Crea un archivo en `src/content/notas/`, por ejemplo `mi-primera-opinion.md`. El nombre del archivo será la dirección de la nota: `/notas/mi-primera-opinion/`.
2. Empieza el archivo con este encabezado y escribe debajo en Markdown:

```markdown
---
titulo: "El título de la nota"
fecha: 2026-12-15
descripcion: "Una línea que resume la nota (opcional)."
borrador: false
---

Aquí va el texto.
```

- `titulo` y `fecha` son obligatorios.
- La fecha va como `AAAA-MM-DD`, sin comillas y sin hora (por ejemplo `2026-12-15`). Con otro formato el sitio no se construye y avisa del error.
- Nombra los archivos en minúsculas, sin tildes ni espacios y con guiones: `mi-opinion-sobre-la-ia.md`. Puedes ordenarlos en subcarpetas; la carpeta pasa a formar parte de la dirección.
- `descripcion` es opcional; se usa en buscadores y en el feed RSS.
- Con `borrador: true` la nota no se publica: no aparece en la portada, ni en el RSS, ni tiene página.

- Si la nota tiene dos o más secciones (líneas que empiezan con `## `), aparece sola un índice "Contenido": al margen izquierdo en pantallas anchas y bajo el título en el celular.

La presentación personal se edita en `src/pages/sobre-mi.astro`.

## Imágenes y archivos

Guarda la imagen junto a las notas, en `src/content/notas/imagenes/`, y ponla en el texto así:

```markdown
![Descripción de lo que muestra la imagen](./imagenes/mi-grafico.png)
*Figura 1. El pie de imagen va en la línea siguiente, entre asteriscos.*
```

- El texto entre corchetes describe la imagen para quien no puede verla; no lo dejes vacío.
- El pie es opcional. Tiene que ir pegado a la imagen, sin línea en blanco en medio.
- Puedes subir la imagen grande (PNG o JPG): al publicar se convierte sola a un formato liviano y nunca se sale de la columna.
- Si la nota está en una subcarpeta, la ruta cambia: desde `src/content/notas/2027/` sería `../imagenes/mi-grafico.png`.

Para adjuntar un PDF u otro archivo (un informe, datos de una investigación), guárdalo en `public/archivos/` y enlázalo así:

```markdown
[Descargar el informe completo (PDF)](/archivos/mi-informe.pdf)
```

## Verla en tu computadora

```bash
npm install     # solo la primera vez
npm run dev
```

Abre la dirección que muestra la terminal (normalmente `http://localhost:4321`). Los cambios se ven al guardar.

Para comprobar que todo sigue en orden antes de publicar:

```bash
npm test
```

Las pruebas usan notas de ejemplo propias (`tests/fixtures/notas/`), así que no dependen de lo que escribas ni lo modifican.

## Publicar

El sitio vive en GitHub Pages y se publica solo: cada vez que subes cambios a la rama `main`, GitHub lo reconstruye (archivo `.github/workflows/publicar.yml`) y en un par de minutos está en línea.

```bash
git add .
git commit -m "nota: el título de la nota"
git push
```

Dirección actual: `https://albertsilveraa.github.io`.

Para usar un dominio propio:

1. En GitHub, en el repositorio: Settings → Pages → Custom domain, escribe el dominio.
2. En el proveedor del dominio, apunta el dominio a GitHub como indica esa misma pantalla.
3. Cambia `site` en `astro.config.mjs` por el dominio nuevo. Ese valor se usa en los enlaces del feed RSS.

El sitio necesita Node 22.23.4 o superior; al publicar se usa Node 24.

## Diseño

Paleta Pizarra y tipografías en `src/styles/global.css`. El diseño acordado está en `docs/diseno.md`.
