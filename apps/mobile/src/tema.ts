import { cores, raio, toque, tipografia, type Esquema } from '@rumo/tokens';

/** Mesmos tokens da web (UX-06). */
export function tema(esquema: Esquema = 'claro') {
  return { cor: cores[esquema], raio, toque, tipo: tipografia };
}
