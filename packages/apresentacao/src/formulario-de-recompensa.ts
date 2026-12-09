import type { Recompensa } from '@rumo/domain';

/** Ícones para as experiências da família (RN-23). */
export const ICONES_DE_RECOMPENSA = [
  '🎬',
  '🍕',
  '🎮',
  '🌳',
  '⛺',
  '🍦',
  '🎨',
  '🏊',
  '🚲',
  '🎳',
  '🧁',
  '🎤',
  '📚',
  '🏕️',
  '🧩',
  '⚽',
];

export interface FormularioDeRecompensa {
  titulo: string;
  icone: string;
  custo: number;
  ativa: boolean;
}

export const formularioDeRecompensaVazio = (): FormularioDeRecompensa => ({
  titulo: '',
  icone: ICONES_DE_RECOMPENSA[0]!,
  custo: 50,
  ativa: true,
});

export const formularioDaRecompensa = (r: Recompensa): FormularioDeRecompensa => ({
  titulo: r.titulo,
  icone: r.icone,
  custo: r.custo,
  ativa: r.ativa,
});

export function dadosDaRecompensa(f: FormularioDeRecompensa, ids: { id: string; familiaId: string }): Recompensa {
  return { id: ids.id, familiaId: ids.familiaId, titulo: f.titulo, icone: f.icone, custo: f.custo, ativa: f.ativa };
}

/** Botões − e + do custo: de 10 em 10 pontos, nunca abaixo de 10. */
export function ajustarCusto(custo: number, direcao: 1 | -1): number {
  return Math.max(10, Math.round(custo / 10) * 10 + direcao * 10);
}
