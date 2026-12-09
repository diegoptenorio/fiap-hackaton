import type { Carteira, EventoEscolar, Execucao, Recompensa, Tarefa, Troca } from '@rumo/domain';

/** Conversão entre linhas do banco (snake_case) e objetos do domínio. */

export interface LinhaTarefa {
  id: string;
  familia_id: string;
  crianca_id: string;
  titulo: string;
  icone: string;
  categoria: Tarefa['categoria'];
  local: Tarefa['local'];
  etapas: string[];
  recorrencia: number[];
  horario: Tarefa['horario'];
  nivel_confirmacao: Tarefa['nivelConfirmacao'];
  pontos: number;
  eu_escolho: Tarefa['euEscolho'] | null;
  duracao_minutos: number | null;
  ativa: boolean;
}

export const tarefaDaLinha = (l: LinhaTarefa): Tarefa => ({
  id: l.id,
  familiaId: l.familia_id,
  criancaId: l.crianca_id,
  titulo: l.titulo,
  icone: l.icone,
  categoria: l.categoria,
  local: l.local,
  etapas: l.etapas,
  recorrencia: l.recorrencia as Tarefa['recorrencia'],
  horario: l.horario,
  nivelConfirmacao: l.nivel_confirmacao,
  pontos: l.pontos,
  ...(l.eu_escolho ? { euEscolho: l.eu_escolho } : {}),
  ...(l.duracao_minutos ? { duracaoMinutos: l.duracao_minutos } : {}),
  ativa: l.ativa,
});

export const linhaDaTarefa = (t: Tarefa): LinhaTarefa => ({
  id: t.id,
  familia_id: t.familiaId,
  crianca_id: t.criancaId,
  titulo: t.titulo,
  icone: t.icone,
  categoria: t.categoria,
  local: t.local,
  etapas: t.etapas,
  recorrencia: t.recorrencia,
  horario: t.horario,
  nivel_confirmacao: t.nivelConfirmacao,
  pontos: t.pontos,
  eu_escolho: t.euEscolho ?? null,
  duracao_minutos: t.duracaoMinutos ?? null,
  ativa: t.ativa,
});

export interface LinhaExecucao {
  id: string;
  tarefa_id: string;
  crianca_id: string;
  data: string;
  status: Execucao['status'];
  pontos: number;
  etapas_concluidas: number;
  foto_url: string | null;
  opcao_escolhida: string | null;
  concluida_em: string | null;
  confirmada_em: string | null;
  confirmada_por: string | null;
  pedidos_de_ajuda: number;
  ultima_ajuda_em: string | null;
}

export const execucaoDaLinha = (l: LinhaExecucao): Execucao => ({
  id: l.id,
  tarefaId: l.tarefa_id,
  criancaId: l.crianca_id,
  data: l.data,
  status: l.status,
  pontos: l.pontos,
  etapasConcluidas: l.etapas_concluidas,
  pedidosDeAjuda: l.pedidos_de_ajuda,
  ...(l.ultima_ajuda_em ? { ultimaAjudaEm: l.ultima_ajuda_em } : {}),
  ...(l.foto_url ? { fotoUrl: l.foto_url } : {}),
  ...(l.opcao_escolhida ? { opcaoEscolhida: l.opcao_escolhida } : {}),
  ...(l.concluida_em ? { concluidaEm: l.concluida_em } : {}),
  ...(l.confirmada_em ? { confirmadaEm: l.confirmada_em } : {}),
  ...(l.confirmada_por ? { confirmadaPor: l.confirmada_por } : {}),
});

export const linhaDaExecucao = (e: Execucao): LinhaExecucao => ({
  id: e.id,
  tarefa_id: e.tarefaId,
  crianca_id: e.criancaId,
  data: e.data,
  status: e.status,
  pontos: e.pontos,
  etapas_concluidas: e.etapasConcluidas,
  foto_url: e.fotoUrl ?? null,
  opcao_escolhida: e.opcaoEscolhida ?? null,
  concluida_em: e.concluidaEm ?? null,
  confirmada_em: e.confirmadaEm ?? null,
  confirmada_por: e.confirmadaPor ?? null,
  pedidos_de_ajuda: e.pedidosDeAjuda,
  ultima_ajuda_em: e.ultimaAjudaEm ?? null,
});

export interface LinhaCarteira {
  crianca_id: string;
  disponivel: number;
  reservado: number;
}
export const carteiraDaLinha = (l: LinhaCarteira): Carteira => ({
  criancaId: l.crianca_id,
  disponivel: l.disponivel,
  reservado: l.reservado,
});
export const linhaDaCarteira = (c: Carteira): LinhaCarteira => ({
  crianca_id: c.criancaId,
  disponivel: c.disponivel,
  reservado: c.reservado,
});

export interface LinhaRecompensa {
  id: string;
  familia_id: string;
  titulo: string;
  icone: string;
  custo: number;
  ativa: boolean;
}
export const recompensaDaLinha = (l: LinhaRecompensa): Recompensa => ({
  id: l.id,
  familiaId: l.familia_id,
  titulo: l.titulo,
  icone: l.icone,
  custo: l.custo,
  ativa: l.ativa,
});
export const linhaDaRecompensa = (r: Recompensa): LinhaRecompensa => ({
  id: r.id,
  familia_id: r.familiaId,
  titulo: r.titulo,
  icone: r.icone,
  custo: r.custo,
  ativa: r.ativa,
});

export interface LinhaTroca {
  id: string;
  crianca_id: string;
  recompensa_id: string;
  custo: number;
  status: Troca['status'];
  pedida_em: string;
  decidida_em: string | null;
  decidida_por: string | null;
}
export const trocaDaLinha = (l: LinhaTroca): Troca => ({
  id: l.id,
  criancaId: l.crianca_id,
  recompensaId: l.recompensa_id,
  custo: l.custo,
  status: l.status,
  pedidaEm: l.pedida_em,
  ...(l.decidida_em ? { decididaEm: l.decidida_em } : {}),
  ...(l.decidida_por ? { decididaPor: l.decidida_por } : {}),
});
export interface LinhaEvento {
  id: string;
  familia_id: string;
  crianca_id: string;
  tipo: EventoEscolar['tipo'];
  titulo: string;
  detalhe: string | null;
  data: string;
  hora: string | null;
  origem: EventoEscolar['origem'];
}

export const eventoDaLinha = (l: LinhaEvento): EventoEscolar => ({
  id: l.id,
  familiaId: l.familia_id,
  criancaId: l.crianca_id,
  tipo: l.tipo,
  titulo: l.titulo,
  ...(l.detalhe ? { detalhe: l.detalhe } : {}),
  data: l.data,
  ...(l.hora ? { hora: l.hora.slice(0, 5) } : {}),
  origem: l.origem,
});

export const linhaDoEvento = (e: EventoEscolar): LinhaEvento => ({
  id: e.id,
  familia_id: e.familiaId,
  crianca_id: e.criancaId,
  tipo: e.tipo,
  titulo: e.titulo,
  detalhe: e.detalhe ?? null,
  data: e.data,
  hora: e.hora ?? null,
  origem: e.origem,
});

export const linhaDaTroca = (t: Troca): LinhaTroca => ({
  id: t.id,
  crianca_id: t.criancaId,
  recompensa_id: t.recompensaId,
  custo: t.custo,
  status: t.status,
  pedida_em: t.pedidaEm,
  decidida_em: t.decididaEm ?? null,
  decidida_por: t.decididaPor ?? null,
});
