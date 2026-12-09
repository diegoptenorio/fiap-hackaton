import { ErroDeDominio } from './erros';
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

/** Convite para outro responsável entrar na família (RN-05). O envio do e-mail é simulado até a Fase 3. */
export interface Convite {
  id: Id;
  familiaId: Id;
  email: string;
  criadoPor: Id;
  criadoEm: string;
  aceitoEm?: string;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const COR = /^#[0-9A-Fa-f]{6}$/;

/** Cadastro e edição do filho pelos responsáveis (RN-03, RN-25). */
export function criarCrianca(dados: Crianca, hoje: Date = new Date()): Crianca {
  const nome = dados.nome.trim();
  if (!nome) throw new ErroDeDominio('TITULO_OBRIGATORIO', 'Informe o nome.');
  if (!COR.test(dados.cor)) throw new ErroDeDominio('VALOR_INVALIDO', 'Cor do perfil inválida.');
  const nascimento = dados.nascimento?.trim();
  if (nascimento) {
    const ok = /^\d{4}-\d{2}-\d{2}$/.test(nascimento) && !Number.isNaN(new Date(`${nascimento}T12:00:00`).getTime());
    if (!ok) throw new ErroDeDominio('DATA_INVALIDA', 'Informe a data de nascimento no formato AAAA-MM-DD.');
    if (new Date(`${nascimento}T12:00:00`) > hoje)
      throw new ErroDeDominio('DATA_INVALIDA', 'A data de nascimento não pode ser no futuro.');
  }
  const { nascimento: _n, escola: _e, turma: _t, ...resto } = dados;
  const escola = dados.escola?.trim();
  const turma = dados.turma?.trim();
  return {
    ...resto,
    nome,
    ...(nascimento ? { nascimento } : {}),
    ...(escola ? { escola } : {}),
    ...(turma ? { turma } : {}),
  };
}

export function criarConvite(dados: Omit<Convite, 'email'> & { email: string }): Convite {
  const email = dados.email.trim().toLowerCase();
  if (!EMAIL.test(email)) throw new ErroDeDominio('VALOR_INVALIDO', 'Informe um e-mail válido.');
  return { ...dados, email };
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
