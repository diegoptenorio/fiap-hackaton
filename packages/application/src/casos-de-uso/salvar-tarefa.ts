import { criarTarefa, type DadosNovaTarefa, type Tarefa } from '@rumo/domain';
import type { Dependencias } from '../portas';

/** CRUD de tarefas: criar ou editar (RN-22). Registra no histórico (RN-24). */
export function salvarTarefa(d: Pick<Dependencias, 'tarefas' | 'historico' | 'relogio'>) {
  return async (dados: DadosNovaTarefa, responsavelId: string): Promise<Tarefa> => {
    const tarefa = criarTarefa(dados);
    await d.tarefas.salvar(tarefa);
    await d.historico.registrar({
      familiaId: tarefa.familiaId,
      responsavelId,
      acao: 'salvou_tarefa',
      alvoId: tarefa.id,
      descricao: tarefa.titulo,
      em: d.relogio.agora().toISOString(),
    });
    return tarefa;
  };
}
