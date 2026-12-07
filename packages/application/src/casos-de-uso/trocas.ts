import { decidirTroca, solicitarTroca, type Troca } from '@rumo/domain';
import { NaoEncontrado } from '../erros';
import type { Dependencias } from '../portas';

/** A criança pede uma troca na loja; os pontos ficam reservados (RN-15, RN-36). */
export function pedirTroca(d: Pick<Dependencias, 'carteiras' | 'recompensas' | 'trocas' | 'relogio' | 'ids'>) {
  return async (entrada: { criancaId: string; recompensaId: string }): Promise<Troca> => {
    const recompensa = await d.recompensas.porId(entrada.recompensaId);
    if (!recompensa) throw new NaoEncontrado('Recompensa', entrada.recompensaId);
    const carteira = await d.carteiras.daCrianca(entrada.criancaId);
    const r = solicitarTroca(d.ids.novo(), carteira, recompensa, d.relogio.agora());
    await d.carteiras.salvar(r.carteira);
    await d.trocas.salvar(r.troca);
    return r.troca;
  };
}

/** O responsável aprova ou recusa o pedido (RN-36). Fica no histórico (RN-24). */
export function decidirPedidoDeTroca(
  d: Pick<Dependencias, 'carteiras' | 'recompensas' | 'trocas' | 'historico' | 'relogio'>,
) {
  return async (entrada: { trocaId: string; decisao: 'aprovar' | 'recusar'; responsavelId: string }): Promise<Troca> => {
    const troca = await d.trocas.porId(entrada.trocaId);
    if (!troca) throw new NaoEncontrado('Troca', entrada.trocaId);
    const recompensa = await d.recompensas.porId(troca.recompensaId);
    if (!recompensa) throw new NaoEncontrado('Recompensa', troca.recompensaId);
    const agora = d.relogio.agora();
    const carteira = await d.carteiras.daCrianca(troca.criancaId);
    const r = decidirTroca(troca, carteira, entrada.decisao, entrada.responsavelId, agora);
    await d.carteiras.salvar(r.carteira);
    await d.trocas.salvar(r.troca);
    await d.historico.registrar({
      familiaId: recompensa.familiaId,
      responsavelId: entrada.responsavelId,
      acao: entrada.decisao === 'aprovar' ? 'aprovou_troca' : 'recusou_troca',
      alvoId: troca.id,
      descricao: recompensa.titulo,
      em: agora.toISOString(),
    });
    return r.troca;
  };
}
