import type { Responsavel } from '@rumo/domain';
import { FAMILIA_EXEMPLO } from '@rumo/infra';

export * from '@rumo/apresentacao';

/**
 * Família e responsável da sessão. Com dados de exemplo (sem Supabase), são os da Família Souza;
 * com Supabase, vêm do login (RN-02). São `let` exportados: quem importa sempre lê o valor atual.
 */
export let FAMILIA_ID: string = FAMILIA_EXEMPLO.id;
export let RESPONSAVEL_ATUAL: Pick<Responsavel, 'id' | 'nome' | 'email'> = FAMILIA_EXEMPLO.responsaveis[0];

/** Chamado pelo provedor do app ao entrar ou trocar de conta, antes de mostrar as telas. */
export function definirSessao(familiaId: string, responsavel: Pick<Responsavel, 'id' | 'nome' | 'email'>): void {
  FAMILIA_ID = familiaId;
  RESPONSAVEL_ATUAL = responsavel;
}
