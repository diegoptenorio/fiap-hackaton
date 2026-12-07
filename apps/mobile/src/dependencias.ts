import type { Dependencias } from '@rumo/application';
import { dependenciasEmMemoria, estadoDeExemplo } from '@rumo/infra';

/**
 * Fase 0: dados em memória (família Souza do protótipo).
 * Fase 1: trocar por dependenciasSupabase(createClient(url, chave)) de '@rumo/infra/supabase'
 * (no React Native, instale um polyfill de crypto.randomUUID, ex.: expo-crypto).
 */
export function criarDependencias(): Dependencias {
  return dependenciasEmMemoria(estadoDeExemplo());
}
