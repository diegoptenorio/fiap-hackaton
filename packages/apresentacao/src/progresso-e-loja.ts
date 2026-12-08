import { faltaPara, NOME_DA_HABILIDADE, type Carteira, type Habilidade, type SituacaoDoDia } from '@rumo/domain';

/** Ícone flat de cada habilidade (mesmos desenhos das tarefas). */
export const ICONE_DA_HABILIDADE: Record<Habilidade, string> = {
  autocuidado: '🧼',
  organizacao: '🧹',
  estudos: '📚',
  colaboracao: '🍽️',
};

export function nomeDaHabilidade(h: Habilidade): string {
  return NOME_DA_HABILIDADE[h];
}

export const NOME_DA_SITUACAO_DO_DIA: Record<SituacaoDoDia, string> = {
  completo: 'tudo feito',
  parcial: 'parte feita',
  nada: 'nada feito',
  futuro: 'ainda não chegou',
};

/** Botão de cada experiência na loja (RN-32): trocar, ou quanto falta (sem saldo negativo). */
export function botaoDaLoja(carteira: Carteira, custo: number): { pode: boolean; texto: string } {
  const falta = faltaPara(carteira, custo);
  return falta === 0 ? { pode: true, texto: 'Trocar' } : { pode: false, texto: `Faltam ${falta}` };
}

/** "1 pedido aguardando" / "2 pedidos aguardando". */
export function textoDePedidos(n: number): string {
  return n === 1 ? '1 pedido aguardando' : `${n} pedidos aguardando`;
}
