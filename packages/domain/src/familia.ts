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

export function inicial(nome: string): string {
  return nome.trim().charAt(0).toUpperCase() || '?';
}
