import { ErroDeDominio } from './erros';
import type { Tarefa } from './tarefa';
import type { Id } from './tipos';

/**
 * Uma ocorrência da tarefa num dia (ex.: "Escovar os dentes" de quarta-feira de manhã).
 * pendente → aguardando (precisa de responsável) → confirmada
 * pendente → confirmada (automática)
 */
export type StatusExecucao = 'pendente' | 'aguardando' | 'confirmada';

export interface Execucao {
  id: Id;
  tarefaId: Id;
  criancaId: Id;
  /** Data da ocorrência, AAAA-MM-DD. */
  data: string;
  status: StatusExecucao;
  pontos: number;
  etapasConcluidas: number;
  fotoUrl?: string;
  /** Opção escolhida no "Eu escolho" (RN-12). */
  opcaoEscolhida?: string;
  concluidaEm?: string;
  confirmadaEm?: string;
  confirmadaPor?: Id | 'automatica';
  /** Pedidos de ajuda não afetam pontos nem status (RN-16). */
  pedidosDeAjuda: number;
  /** Quando foi o último pedido de ajuda, para o destaque no painel da semana (RN-20). */
  ultimaAjudaEm?: string;
}

export function novaExecucao(id: Id, tarefa: Tarefa, data: string): Execucao {
  return {
    id,
    tarefaId: tarefa.id,
    criancaId: tarefa.criancaId,
    data,
    status: 'pendente',
    pontos: tarefa.pontos,
    etapasConcluidas: 0,
    pedidosDeAjuda: 0,
  };
}

export interface DadosConclusao {
  agora: Date;
  fotoUrl?: string;
  opcaoEscolhida?: string;
}

export interface ResultadoConclusao {
  execucao: Execucao;
  /** Pontos a creditar agora (só quando a confirmação é automática). */
  pontosACreditar: number;
}

/** A criança conclui a tarefa (RN-28, RN-31). */
export function concluir(tarefa: Tarefa, ex: Execucao, dados: DadosConclusao): ResultadoConclusao {
  if (ex.status !== 'pendente') {
    throw new ErroDeDominio('TRANSICAO_INVALIDA', 'Esta tarefa já foi concluída.');
  }
  if (tarefa.nivelConfirmacao === 'foto' && !dados.fotoUrl) {
    throw new ErroDeDominio('FOTO_OBRIGATORIA', 'Esta tarefa pede uma foto para conferência.');
  }
  if (tarefa.euEscolho?.modo === 'opcoes') {
    if (!dados.opcaoEscolhida || !tarefa.euEscolho.opcoes.includes(dados.opcaoEscolhida)) {
      throw new ErroDeDominio('OPCAO_INVALIDA', 'Escolha uma das 3 opções.');
    }
  }

  const concluidaEm = dados.agora.toISOString();
  const base: Execucao = {
    ...ex,
    etapasConcluidas: tarefa.etapas.length,
    concluidaEm,
    ...(dados.fotoUrl ? { fotoUrl: dados.fotoUrl } : {}),
    ...(dados.opcaoEscolhida ? { opcaoEscolhida: dados.opcaoEscolhida } : {}),
  };

  if (tarefa.nivelConfirmacao === 'automatica') {
    return {
      execucao: { ...base, status: 'confirmada', confirmadaEm: concluidaEm, confirmadaPor: 'automatica' },
      pontosACreditar: ex.pontos,
    };
  }
  return { execucao: { ...base, status: 'aguardando' }, pontosACreditar: 0 };
}

/** Um responsável confirma a tarefa (RN-21). Retorna os pontos a creditar. */
export function confirmar(ex: Execucao, responsavelId: Id, agora: Date): ResultadoConclusao {
  if (ex.status !== 'aguardando') {
    throw new ErroDeDominio('TRANSICAO_INVALIDA', 'Só é possível aprovar tarefas que estão aguardando.');
  }
  return {
    execucao: { ...ex, status: 'confirmada', confirmadaEm: agora.toISOString(), confirmadaPor: responsavelId },
    pontosACreditar: ex.pontos,
  };
}

/** Desfazer a aprovação logo depois (RN-21): volta para a fila e indica quanto estornar. */
export function desfazerConfirmacao(ex: Execucao): { execucao: Execucao; pontosAEstornar: number } {
  if (ex.status !== 'confirmada' || ex.confirmadaPor === 'automatica') {
    throw new ErroDeDominio('TRANSICAO_INVALIDA', 'Só aprovações feitas por um responsável podem ser desfeitas.');
  }
  const { confirmadaEm: _c, confirmadaPor: _p, ...resto } = ex;
  return { execucao: { ...resto, status: 'aguardando' }, pontosAEstornar: ex.pontos };
}

/** Avança uma etapa da tarefa guiada (RN-11). */
export function concluirEtapa(tarefa: Tarefa, ex: Execucao): Execucao {
  if (ex.status !== 'pendente') throw new ErroDeDominio('TRANSICAO_INVALIDA', 'A tarefa já foi concluída.');
  return { ...ex, etapasConcluidas: Math.min(ex.etapasConcluidas + 1, tarefa.etapas.length) };
}

/** "Preciso de ajuda" (RN-16): só registra o pedido, sem tocar em pontos ou status. */
export function pedirAjuda(ex: Execucao, agora: Date = new Date()): Execucao {
  return { ...ex, pedidosDeAjuda: ex.pedidosDeAjuda + 1, ultimaAjudaEm: agora.toISOString() };
}
