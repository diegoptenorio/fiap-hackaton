import {
  dataLocal,
  progressoDasHabilidades,
  resumoDaSemana,
  type Crianca,
  type Execucao,
  type Habilidade,
  type ProgressoHabilidade,
  type ResumoDaSemana,
  type Tarefa,
} from '@rumo/domain';
import type { Dependencias } from '../portas';
import { listarAgenda, type EventoComCrianca } from './agenda';
import { carregarFilaDeAprovacao, type ItemDaFila } from './fila';

export interface PedidoDeAjuda {
  crianca: Crianca;
  tarefa: Tarefa;
  execucao: Execucao;
}

export interface PainelDaSemana {
  criancas: {
    crianca: Crianca;
    semana: ResumoDaSemana;
    habilidades: { habilidade: Habilidade; progresso: ProgressoHabilidade }[];
  }[];
  /** Pedidos de ajuda de hoje em tarefas ainda abertas, mais recentes primeiro (RN-16, RN-20). */
  ajudas: PedidoDeAjuda[];
  paraAprovar: ItemDaFila[];
  proximosNaEscola: EventoComCrianca[];
}

/** Painel da semana dos responsáveis (RN-20): por filho, com ajuda em destaque e a escola. */
export function carregarPainelDaSemana(
  d: Pick<Dependencias, 'criancas' | 'tarefas' | 'execucoes' | 'eventos' | 'relogio'>,
) {
  return async (familiaId: string): Promise<PainelDaSemana> => {
    const agora = d.relogio.agora();
    const hoje = dataLocal(agora);
    const criancas = await d.criancas.daFamilia(familiaId);
    const ajudas: PedidoDeAjuda[] = [];
    const porCrianca = await Promise.all(
      criancas.map(async (crianca) => {
        const [tarefas, execucoes] = await Promise.all([
          d.tarefas.daCrianca(crianca.id),
          d.execucoes.daCrianca(crianca.id),
        ]);
        const porId = new Map(tarefas.map((t) => [t.id, t]));
        for (const e of execucoes) {
          const tarefa = porId.get(e.tarefaId);
          if (tarefa && e.data === hoje && e.status === 'pendente' && e.pedidosDeAjuda > 0)
            ajudas.push({ crianca, tarefa, execucao: e });
        }
        return {
          crianca,
          semana: resumoDaSemana(tarefas, execucoes, agora),
          habilidades: progressoDasHabilidades(execucoes, porId),
        };
      }),
    );
    return {
      criancas: porCrianca,
      ajudas: ajudas.sort((a, b) => (b.execucao.ultimaAjudaEm ?? '').localeCompare(a.execucao.ultimaAjudaEm ?? '')),
      paraAprovar: await carregarFilaDeAprovacao(d)(familiaId),
      proximosNaEscola: await listarAgenda(d)(familiaId, 3),
    };
  };
}
