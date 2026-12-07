import type { Dependencias } from '@rumo/application';
import { dependenciasEmMemoria, estadoDeExemplo } from '@rumo/infra';

/**
 * Fase 0: dados em memória (família Souza do protótipo).
 * Fase 1: trocar por dependenciasSupabase(createClient(url, chave)) de '@rumo/infra/supabase'.
 */
export function criarDependencias(): Dependencias {
  return dependenciasEmMemoria(estadoDeExemplo());
}
