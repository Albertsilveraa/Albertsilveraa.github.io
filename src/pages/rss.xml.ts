import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { AUTOR, PRESENTACION, notasPublicadas } from '../lib/notas';

export async function GET(context: APIContext) {
  const notas = await notasPublicadas();
  return rss({
    title: AUTOR,
    description: PRESENTACION,
    site: context.site!,
    items: notas.map((nota) => ({
      title: nota.data.titulo,
      description: nota.data.descripcion,
      pubDate: nota.data.fecha,
      link: `/notas/${nota.id}/`,
    })),
    customData: '<language>es</language>',
  });
}
