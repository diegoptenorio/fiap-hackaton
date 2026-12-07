import type { Crianca, Execucao, Tarefa } from '@rumo/domain';
import type { Dependencias } from '../portas';

export interface ItemDaFila {
  execucao: Execucao;
  tarefa: Tarefa;
  crianca: Crianca;
}

/** Fila de confirmação da família, mais recentes primeiro (RN-21). */
export function carregarFilaDeAprovacao(d: Pick<Dependencias, 'execucoes' | 'tarefas' | 'criancas'>) {
  return async (familiaId: string): Promise<ItemDaFila[]> => {
    const execucoes = await d.execucoes.aguardandoNaFamilia(familiaId);
    const criancas = new Map((await d.criancas.daFamilia(familiaId)).map((c) => [c.id, c]));
    const itens: ItemDaFila[] = [];
    for (const execucao of execucoes) {
      const tarefa = await d.tarefas.porId(execucao.tarefaId);
      const crianca = criancas.get(execucao.criancaId);
      if (tarefa && crianca) itens.push({ execucao, tarefa, crianca });
    }
    return itens.sort((a, b) => (b.execucao.concluidaEm ?? '').localeCompare(a.execucao.concluidaEm ?? ''));
  };
}
