import { confirmar, creditar, desfazerConfirmacao, estornar, type Execucao } from '@rumo/domain';
import { NaoEncontrado } from '../erros';
import type { Dependencias } from '../portas';

type Deps = Pick<Dependencias, 'tarefas' | 'execucoes' | 'carteiras' | 'historico' | 'relogio'>;

/**
 * Aprovação com 1 toque ou em lote (RN-21). Cada aprovação credita os pontos (RN-31)
 * e fica no histórico com o nome de quem aprovou (RN-24).
 */
export function aprovarTarefas(d: Deps) {
  return async (entrada: { execucaoIds: string[]; responsavelId: string }): Promise<Execucao[]> => {
    const agora = d.relogio.agora();
    const aprovadas: Execucao[] = [];
    for (const id of entrada.execucaoIds) {
      const execucao = await d.execucoes.porId(id);
      if (!execucao) throw new NaoEncontrado('Execução', id);
      const tarefa = await d.tarefas.porId(execucao.tarefaId);
      if (!tarefa) throw new NaoEncontrado('Tarefa', execucao.tarefaId);

      const r = confirmar(execucao, entrada.responsavelId, agora);
      const carteira = await d.carteiras.daCrianca(execucao.criancaId);
      await d.carteiras.salvar(creditar(carteira, r.pontosACreditar));
      await d.execucoes.salvar(r.execucao);
      await d.historico.registrar({
        familiaId: tarefa.familiaId,
        responsavelId: entrada.responsavelId,
        acao: 'aprovou_tarefa',
        alvoId: execucao.id,
        descricao: tarefa.titulo,
        em: agora.toISOString(),
      });
      aprovadas.push(r.execucao);
    }
    return aprovadas;
  };
}

/** "Desfazer" logo após aprovar (RN-21). */
export function desfazerAprovacao(d: Deps) {
  return async (entrada: { execucaoId: string; responsavelId: string }): Promise<Execucao> => {
    const execucao = await d.execucoes.porId(entrada.execucaoId);
    if (!execucao) throw new NaoEncontrado('Execução', entrada.execucaoId);
    const tarefa = await d.tarefas.porId(execucao.tarefaId);
    if (!tarefa) throw new NaoEncontrado('Tarefa', execucao.tarefaId);

    const r = desfazerConfirmacao(execucao);
    const carteira = await d.carteiras.daCrianca(execucao.criancaId);
    await d.carteiras.salvar(estornar(carteira, r.pontosAEstornar));
    await d.execucoes.salvar(r.execucao);
    await d.historico.registrar({
      familiaId: tarefa.familiaId,
      responsavelId: entrada.responsavelId,
      acao: 'desfez_aprovacao',
      alvoId: execucao.id,
      descricao: tarefa.titulo,
      em: d.relogio.agora().toISOString(),
    });
    return r.execucao;
  };
}
