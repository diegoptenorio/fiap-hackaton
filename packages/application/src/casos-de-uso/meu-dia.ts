import {
  atividadePrioritaria,
  marcadoresDoMapa,
  montarAtividade,
  novaExecucao,
  ocorreNoDia,
  ordenarDoDia,
  turnoDaData,
  type AtividadeDoDia,
  type MarcadorDoMapa,
  type Turno,
} from '@rumo/domain';
import type { Dependencias } from '../portas';

export interface MeuDia {
  data: string;
  turnoAtual: Turno;
  atividades: AtividadeDoDia[];
  agora: AtividadeDoDia | null;
  /** Marcadores do turno atual para o mapa (RN-10b, RN-10c). */
  marcadores: MarcadorDoMapa[];
}

function dataLocal(d: Date): string {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

/**
 * Monta o "Meu dia" da criança (RN-10): gera as execuções do dia que ainda não existem,
 * ordena por turno e horário e escolhe a atividade em destaque.
 */
export function carregarMeuDia(d: Pick<Dependencias, 'tarefas' | 'execucoes' | 'relogio' | 'ids'>) {
  return async (criancaId: string): Promise<MeuDia> => {
    const agora = d.relogio.agora();
    const data = dataLocal(agora);
    const tarefas = (await d.tarefas.daCrianca(criancaId)).filter((t) => ocorreNoDia(t, agora));
    const existentes = await d.execucoes.doDia(criancaId, data);

    const atividades: AtividadeDoDia[] = [];
    for (const tarefa of tarefas) {
      let execucao = existentes.find((e) => e.tarefaId === tarefa.id);
      if (!execucao) {
        execucao = novaExecucao(d.ids.novo(), tarefa, data);
        await d.execucoes.salvar(execucao);
      }
      atividades.push(montarAtividade(tarefa, execucao));
    }

    const ordenadas = ordenarDoDia(atividades);
    const turnoAtual = turnoDaData(agora);
    const destaque = atividadePrioritaria(ordenadas, agora.getHours() * 60 + agora.getMinutes());
    return {
      data,
      turnoAtual,
      atividades: ordenadas,
      agora: destaque,
      marcadores: marcadoresDoMapa(
        ordenadas.filter((a) => a.turno === turnoAtual),
        destaque,
      ),
    };
  };
}
