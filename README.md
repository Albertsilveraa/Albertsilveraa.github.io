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

La presentación personal se edita en `src/pages/sobre-mi.astro`.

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

El sitio se publica solo cada vez que se suben cambios al repositorio:

1. Sube el proyecto a un repositorio de GitHub.
2. En Cloudflare Pages, crea un proyecto conectado a ese repositorio, con comando de construcción `npm run build` y carpeta de salida `dist`.
3. Conecta tu dominio en Cloudflare Pages.

El sitio necesita Node 22.23.4 o superior. El archivo `.nvmrc` le indica a Cloudflare Pages que use Node 24.

Pendiente: definir el dominio y cambiar `site` en `astro.config.mjs` (hoy dice `https://example.com`). Ese valor se usa en los enlaces del feed RSS.

## Diseño

Paleta Pizarra y tipografías en `src/styles/global.css`. El diseño acordado está en `docs/diseno.md`.
