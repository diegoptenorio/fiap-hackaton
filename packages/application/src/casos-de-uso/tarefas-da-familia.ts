import type { Tarefa } from '@rumo/domain';
import { NaoEncontrado } from '../erros';
import type { Dependencias } from '../portas';

/** Lista para o CRUD (RN-22): só as tarefas ativas, por título. */
export function listarTarefas(d: Pick<Dependencias, 'tarefas'>) {
  return async (filtro: { familiaId: string; criancaId?: string }): Promise<Tarefa[]> => {
    const todas = filtro.criancaId ? await d.tarefas.daCrianca(filtro.criancaId) : await d.tarefas.daFamilia(filtro.familiaId);
    return todas.filter((t) => t.ativa).sort((a, b) => a.titulo.localeCompare(b.titulo, 'pt-BR'));
  };
}

/**
 * "Excluir" uma tarefa = desativar: some da rotina e da lista, mas o histórico
 * de execuções e aprovações continua consistente (RN-24).
 */
export function excluirTarefa(d: Pick<Dependencias, 'tarefas' | 'historico' | 'relogio'>) {
  return async (entrada: { tarefaId: string; responsavelId: string }): Promise<void> => {
    const tarefa = await d.tarefas.porId(entrada.tarefaId);
    if (!tarefa) throw new NaoEncontrado('Tarefa', entrada.tarefaId);
    await d.tarefas.salvar({ ...tarefa, ativa: false });
    await d.historico.registrar({
      familiaId: tarefa.familiaId,
      responsavelId: entrada.responsavelId,
      acao: 'excluiu_tarefa',
      alvoId: tarefa.id,
      descricao: tarefa.titulo,
      em: d.relogio.agora().toISOString(),
    });
  };
}
