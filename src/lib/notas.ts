import { getCollection, type CollectionEntry } from 'astro:content';

export const AUTOR = 'Albert Jesús De la Cruz Silvera';
export const PRESENTACION = 'Notas sobre IA, cultura, política y realidad.';

/** Notas sin borradores, de la más reciente a la más antigua. */
export async function notasPublicadas(): Promise<CollectionEntry<'notas'>[]> {
  const notas = await getCollection('notas', ({ data }) => !data.borrador);
  return notas.sort((a, b) => b.data.fecha.getTime() - a.data.fecha.getTime());
}

const formato = new Intl.DateTimeFormat('es', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

/** Ejemplo: 12 de diciembre de 2026. */
export function fechaLarga(d: Date): string {
  return formato.format(d);
}
