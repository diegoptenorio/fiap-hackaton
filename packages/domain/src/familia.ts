import type { Id } from './tipos';

export interface Crianca {
  id: Id;
  familiaId: Id;
  nome: string;
  /** Cor do perfil (avatar com inicial). */
  cor: string;
  nascimento?: string;
  escola?: string;
  turma?: string;
}

export interface Responsavel {
  id: Id;
  familiaId: Id;
  nome: string;
  email: string;
}

/** Idade em anos completos a partir da data de nascimento (AAAA-MM-DD). */
export function idade(nascimento: string, hoje: Date): number {
  const [a, m, d] = nascimento.split('-').map(Number) as [number, number, number];
  let anos = hoje.getFullYear() - a;
  if (hoje.getMonth() + 1 < m || (hoje.getMonth() + 1 === m && hoje.getDate() < d)) anos--;
  return anos;
}

export function inicial(nome: string): string {
  return nome.trim().charAt(0).toUpperCase() || '?';
}
