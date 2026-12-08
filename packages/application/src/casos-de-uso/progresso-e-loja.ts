import {
  conquistas,
  progressoDasHabilidades,
  semanaDoProgresso,
  type Carteira,
  type Conquista,
  type Crianca,
  type DiaDaSemanaNoProgresso,
  type Habilidade,
  type ProgressoHabilidade,
  type Recompensa,
  type Troca,
} from '@rumo/domain';
import { NaoEncontrado } from '../erros';
import type { Dependencias } from '../portas';

export interface MeuProgresso {
  carteira: Carteira;
  /** Pontos de tarefas enviadas que ainda esperam confirmação (RN-31). */
  aguardandoConfirmacao: number;
  habilidades: { habilidade: Habilidade; progresso: ProgressoHabilidade }[];
  conquistas: Conquista[];
  semana: DiaDaSemanaNoProgresso[];
}

/** "Meu progresso" da criança (RN-14, RN-31, RN-33, RN-34). */
export function carregarProgresso(d: Pick<Dependencias, 'carteiras' | 'execucoes' | 'tarefas' | 'relogio'>) {
  return async (criancaId: string): Promise<MeuProgresso> => {
    const [carteira, execucoes, tarefasDaCrianca] = await Promise.all([
      d.carteiras.daCrianca(criancaId),
      d.execucoes.daCrianca(criancaId),
      d.tarefas.daCrianca(criancaId),
    ]);
    const tarefas = new Map(tarefasDaCrianca.map((t) => [t.id, t]));
    return {
      carteira,
      aguardandoConfirmacao: execucoes.filter((e) => e.status === 'aguardando').reduce((s, e) => s + e.pontos, 0),
      habilidades: progressoDasHabilidades(execucoes, tarefas),
      conquistas: conquistas(execucoes, tarefas),
      semana: semanaDoProgresso(execucoes, d.relogio.agora()),
    };
  };
}

export interface PedidoDaLoja {
  troca: Troca;
  recompensa: Recompensa;
}

export interface Loja {
  carteira: Carteira;
  /** Experiências visíveis na loja, da mais barata para a mais cara (RN-15, RN-23). */
  recompensas: Recompensa[];
  /** Pedidos esperando um responsável (RN-36). */
  aguardando: PedidoDaLoja[];
}

/** Loja de trocas da criança (RN-15, RN-23, RN-32, RN-36). */
export function carregarLoja(d: Pick<Dependencias, 'criancas' | 'carteiras' | 'recompensas' | 'trocas'>) {
  return async (criancaId: string): Promise<Loja> => {
    const crianca = await d.criancas.porId(criancaId);
    if (!crianca) throw new NaoEncontrado('Criança', criancaId);
    const [carteira, todas, trocas] = await Promise.all([
      d.carteiras.daCrianca(criancaId),
      d.recompensas.daFamilia(crianca.familiaId),
      d.trocas.daCrianca(criancaId),
    ]);
    const porId = new Map(todas.map((r) => [r.id, r]));
    return {
      carteira,
      recompensas: todas.filter((r) => r.ativa).sort((a, b) => a.custo - b.custo || a.titulo.localeCompare(b.titulo)),
      aguardando: trocas
        .filter((t) => t.status === 'aguardando' && porId.has(t.recompensaId))
        .sort((a, b) => b.pedidaEm.localeCompare(a.pedidaEm))
        .map((troca) => ({ troca, recompensa: porId.get(troca.recompensaId)! })),
    };
  };
}

export interface PedidoNaFila extends PedidoDaLoja {
  crianca: Crianca;
}

/** Pedidos da loja na fila de confirmação dos responsáveis (RN-21, RN-36). */
export function carregarPedidosDaLoja(d: Pick<Dependencias, 'criancas' | 'recompensas' | 'trocas'>) {
  return async (familiaId: string): Promise<PedidoNaFila[]> => {
    const [trocas, criancas, recompensas] = await Promise.all([
      d.trocas.aguardandoNaFamilia(familiaId),
      d.criancas.daFamilia(familiaId),
      d.recompensas.daFamilia(familiaId),
    ]);
    const c = new Map(criancas.map((x) => [x.id, x]));
    const r = new Map(recompensas.map((x) => [x.id, x]));
    return trocas
      .filter((t) => c.has(t.criancaId) && r.has(t.recompensaId))
      .sort((a, b) => b.pedidaEm.localeCompare(a.pedidaEm))
      .map((troca) => ({ troca, crianca: c.get(troca.criancaId)!, recompensa: r.get(troca.recompensaId)! }));
  };
}
