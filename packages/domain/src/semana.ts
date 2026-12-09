import { dataLocal, somarDias } from './datas';
import type { Execucao } from './execucao';
import { ocorreNoDia, type Tarefa } from './tarefa';
import type { DiaDaSemana } from './tipos';

/** Um dia no painel da semana dos responsáveis (RN-20). */
export interface DiaDoPainel {
  data: string;
  diaDaSemana: DiaDaSemana;
  hoje: boolean;
  /** Tarefas previstas para o dia. */
  total: number;
  feitas: number;
  aguardando: number;
  pendentes: number;
}

export interface ResumoDaSemana {
  dias: DiaDoPainel[];
  feitas: number;
  aguardando: number;
  pendentes: number;
}

/**
 * Semana de segunda a domingo de uma criança: feitas (confirmadas), aguardando confirmação e pendentes.
 * Dias sem execução registrada contam as tarefas previstas como pendentes (inclui os próximos dias).
 */
export function resumoDaSemana(tarefas: Tarefa[], execucoes: Execucao[], hoje: Date): ResumoDaSemana {
  const segunda = somarDias(hoje, -((hoje.getDay() + 6) % 7));
  const hojeStr = dataLocal(hoje);
  const ativas = tarefas.filter((t) => t.ativa);
  const dias = Array.from({ length: 7 }, (_, i): DiaDoPainel => {
    const d = somarDias(segunda, i);
    const data = dataLocal(d);
    const doDia = execucoes.filter((e) => e.data === data);
    const previstas = ativas.filter((t) => ocorreNoDia(t, d) && !doDia.some((e) => e.tarefaId === t.id)).length;
    const feitas = doDia.filter((e) => e.status === 'confirmada').length;
    const aguardando = doDia.filter((e) => e.status === 'aguardando').length;
    const pendentes = doDia.filter((e) => e.status === 'pendente').length + previstas;
    return {
      data,
      diaDaSemana: d.getDay() as DiaDaSemana,
      hoje: data === hojeStr,
      total: feitas + aguardando + pendentes,
      feitas,
      aguardando,
      pendentes,
    };
  });
  const soma = (k: 'feitas' | 'aguardando' | 'pendentes') => dias.reduce((s, d) => s + d[k], 0);
  return { dias, feitas: soma('feitas'), aguardando: soma('aguardando'), pendentes: soma('pendentes') };
}
