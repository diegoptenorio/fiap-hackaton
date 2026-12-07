import { reservar, consumirReserva, liberarReserva, type Carteira } from './carteira';
import { ErroDeDominio } from './erros';
import type { Id } from './tipos';

/** Experiência cadastrada pela família (RN-23). */
export interface Recompensa {
  id: Id;
  familiaId: Id;
  titulo: string;
  icone: string;
  custo: number;
  /** Oculta da loja quando falsa. */
  ativa: boolean;
}

export type StatusTroca = 'aguardando' | 'aprovada' | 'recusada';

export interface Troca {
  id: Id;
  criancaId: Id;
  recompensaId: Id;
  custo: number;
  status: StatusTroca;
  pedidaEm: string;
  decididaEm?: string;
  decididaPor?: Id;
}

/** A criança pede a troca; os pontos ficam reservados (RN-15, RN-36). */
export function solicitarTroca(
  id: Id,
  carteira: Carteira,
  recompensa: Recompensa,
  agora: Date,
): { troca: Troca; carteira: Carteira } {
  if (!recompensa.ativa) throw new ErroDeDominio('RECOMPENSA_INATIVA', 'Esta experiência não está disponível.');
  return {
    carteira: reservar(carteira, recompensa.custo),
    troca: {
      id,
      criancaId: carteira.criancaId,
      recompensaId: recompensa.id,
      custo: recompensa.custo,
      status: 'aguardando',
      pedidaEm: agora.toISOString(),
    },
  };
}

export function decidirTroca(
  troca: Troca,
  carteira: Carteira,
  decisao: 'aprovar' | 'recusar',
  responsavelId: Id,
  agora: Date,
): { troca: Troca; carteira: Carteira } {
  if (troca.status !== 'aguardando') {
    throw new ErroDeDominio('TRANSICAO_INVALIDA', 'Este pedido já foi decidido.');
  }
  const decidida = { ...troca, decididaEm: agora.toISOString(), decididaPor: responsavelId };
  return decisao === 'aprovar'
    ? { troca: { ...decidida, status: 'aprovada' }, carteira: consumirReserva(carteira, troca.custo) }
    : { troca: { ...decidida, status: 'recusada' }, carteira: liberarReserva(carteira, troca.custo) };
}
