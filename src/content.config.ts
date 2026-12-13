import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// NOTAS_DIR solo lo usan las pruebas, para construir con notas de ejemplo.
const carpeta = process.env.NOTAS_DIR ?? './src/content/notas';

const notas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: carpeta }),
  schema: z.object({
    titulo: z.string(),
    fecha: z.date({ error: "La fecha debe ir como AAAA-MM-DD, sin comillas (por ejemplo 2026-12-15)." }),
    descripcion: z.string().optional(),
    borrador: z.boolean().default(false),
  }),
});

export const collections = { notas };
