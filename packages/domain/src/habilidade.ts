import type { Categoria } from './tipos';

/** As 4 habilidades (RN-33). */
export type Habilidade = 'autocuidado' | 'organizacao' | 'estudos' | 'colaboracao';

export const HABILIDADE_DA_CATEGORIA: Record<Categoria, Habilidade> = {
  autocuidado: 'autocuidado',
  organizacao: 'organizacao',
  estudos: 'estudos',
  casa: 'colaboracao',
};

export const NOME_DA_HABILIDADE: Record<Habilidade, string> = {
  autocuidado: 'Autocuidado',
  organizacao: 'Organização',
  estudos: 'Estudos',
  colaboracao: 'Colaboração em casa',
};

/**
 * Experiência acumulada para alcançar cada nível (nível 1 começa em 0).
 * Cada tarefa confirmada vale 1 de experiência na habilidade da sua categoria,
 * independente dos pontos: domínio vem de constância, não de "tarefas caras" (P-02).
 */
export const LIMIARES_DE_NIVEL = [0, 5, 15, 30, 50, 80, 120] as const;

export interface ProgressoHabilidade {
  nivel: number;
  /** 0 a 100: quanto falta para o próximo nível. No nível máximo, 100. */
  percentual: number;
  experiencia: number;
}

export function progressoDaHabilidade(experiencia: number): ProgressoHabilidade {
  const xp = Math.max(0, Math.floor(experiencia));
  let nivel = 1;
  for (let i = 1; i < LIMIARES_DE_NIVEL.length; i++) {
    if (xp >= LIMIARES_DE_NIVEL[i]!) nivel = i + 1;
  }
  const atual = LIMIARES_DE_NIVEL[nivel - 1]!;
  const proximo = LIMIARES_DE_NIVEL[nivel];
  const percentual = proximo === undefined ? 100 : Math.floor(((xp - atual) / (proximo - atual)) * 100);
  return { nivel, percentual, experiencia: xp };
}
