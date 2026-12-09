import { concluir, concluirEtapa, creditar, pedirAjuda, type Execucao } from '@rumo/domain';
import { NaoEncontrado } from '../erros';
import type { Dependencias } from '../portas';

type Deps = Pick<Dependencias, 'tarefas' | 'execucoes' | 'carteiras' | 'relogio'>;

async function carregar(d: Pick<Dependencias, 'tarefas' | 'execucoes'>, execucaoId: string) {
  const execucao = await d.execucoes.porId(execucaoId);
  if (!execucao) throw new NaoEncontrado('Execução', execucaoId);
  const tarefa = await d.tarefas.porId(execucao.tarefaId);
  if (!tarefa) throw new NaoEncontrado('Tarefa', execucao.tarefaId);
  return { execucao, tarefa };
}

/** A criança conclui a tarefa (RN-28, RN-31). Credita na hora se a confirmação for automática. */
export function concluirTarefa(d: Deps) {
  return async (entrada: { execucaoId: string; fotoUrl?: string; opcaoEscolhida?: string }): Promise<Execucao> => {
    const { execucao, tarefa } = await carregar(d, entrada.execucaoId);
    const r = concluir(tarefa, execucao, {
      agora: d.relogio.agora(),
      ...(entrada.fotoUrl ? { fotoUrl: entrada.fotoUrl } : {}),
      ...(entrada.opcaoEscolhida ? { opcaoEscolhida: entrada.opcaoEscolhida } : {}),
    });
    if (r.pontosACreditar > 0) {
      const carteira = await d.carteiras.daCrianca(execucao.criancaId);
      await d.carteiras.salvar(creditar(carteira, r.pontosACreditar));
    }
    await d.execucoes.salvar(r.execucao);
    return r.execucao;
  };
}

/** Avança uma etapa da tarefa guiada (RN-11). */
export function concluirEtapaDaTarefa(d: Pick<Dependencias, 'tarefas' | 'execucoes'>) {
  return async (execucaoId: string): Promise<Execucao> => {
    const { execucao, tarefa } = await carregar(d, execucaoId);
    const atualizada = concluirEtapa(tarefa, execucao);
    await d.execucoes.salvar(atualizada);
    return atualizada;
  };
}

/** "Preciso de ajuda" (RN-16): avisa os responsáveis na hora, sem mexer em pontos. */
export function pedirAjudaNaTarefa(d: Pick<Dependencias, 'tarefas' | 'execucoes' | 'notificador' | 'relogio'>) {
  return async (execucaoId: string): Promise<Execucao> => {
    const { execucao, tarefa } = await carregar(d, execucaoId);
    const atualizada = pedirAjuda(execucao, d.relogio.agora());
    await d.execucoes.salvar(atualizada);
    await d.notificador.pedidoDeAjuda({
      familiaId: tarefa.familiaId,
      criancaId: execucao.criancaId,
      execucaoId: execucao.id,
      tituloDaTarefa: tarefa.titulo,
      etapa: Math.min(execucao.etapasConcluidas + 1, Math.max(tarefa.etapas.length, 1)),
    });
    return atualizada;
  };
}
