import { minutosDaHora, ORDEM_DOS_TURNOS, turnoDe, FAIXAS_PADRAO, type FaixasDeTurno } from './turno';
import { turnoDaTarefa, type Tarefa } from './tarefa';
import type { Execucao } from './execucao';
import type { Local, Turno } from './tipos';

export interface AtividadeDoDia {
  tarefa: Tarefa;
  execucao: Execucao;
  turno: Turno;
}

export const LIMITE_AGRUPAMENTO = 3;

export type MarcadorDoMapa =
  | { tipo: 'atividade'; local: Local; atividade: AtividadeDoDia; prioritaria: boolean }
  | { tipo: 'grupo'; local: Local; atividades: AtividadeDoDia[]; contemPrioritaria: boolean };

function chaveDeOrdem(a: AtividadeDoDia, faixas: FaixasDeTurno): number {
  const h = a.tarefa.horario;
  if (h.tipo === 'hora') return minutosDaHora(h.hora);
  // tarefas por turno vão para o começo do turno
  const inicio = { manha: faixas.inicioManha, tarde: faixas.inicioTarde, noite: faixas.inicioNoite };
  return inicio[h.turno];
}

/** Ordena as atividades do dia: turno, depois horário. */
export function ordenarDoDia(atividades: AtividadeDoDia[], faixas: FaixasDeTurno = FAIXAS_PADRAO): AtividadeDoDia[] {
  return [...atividades].sort((a, b) => {
    const t = ORDEM_DOS_TURNOS.indexOf(a.turno) - ORDEM_DOS_TURNOS.indexOf(b.turno);
    return t !== 0 ? t : chaveDeOrdem(a, faixas) - chaveDeOrdem(b, faixas);
  });
}

/**
 * A atividade em destaque "Agora" (RN-10): a primeira pendente do turno atual;
 * se o turno atual já acabou, a próxima pendente do dia.
 */
export function atividadePrioritaria(
  atividades: AtividadeDoDia[],
  minutosAgora: number,
  faixas: FaixasDeTurno = FAIXAS_PADRAO,
): AtividadeDoDia | null {
  const turnoAtual = turnoDe(minutosAgora, faixas);
  const pendentes = ordenarDoDia(atividades, faixas).filter((a) => a.execucao.status === 'pendente');
  const idx = ORDEM_DOS_TURNOS.indexOf(turnoAtual);
  return (
    pendentes.find((a) => a.turno === turnoAtual) ??
    pendentes.find((a) => ORDEM_DOS_TURNOS.indexOf(a.turno) > idx) ??
    null
  );
}

/** Atividades do turno, montadas a partir das tarefas e execuções do dia. */
export function atividadesDoTurno(atividades: AtividadeDoDia[], turno: Turno): AtividadeDoDia[] {
  return atividades.filter((a) => a.turno === turno);
}

export function montarAtividade(tarefa: Tarefa, execucao: Execucao, faixas: FaixasDeTurno = FAIXAS_PADRAO): AtividadeDoDia {
  return { tarefa, execucao, turno: turnoDaTarefa(tarefa, faixas) };
}

/**
 * Marcadores do mapa (RN-10b, RN-10c): com 3 ou mais atividades no mesmo cômodo,
 * um marcador agrupado substitui os individuais.
 */
export function marcadoresDoMapa(atividades: AtividadeDoDia[], prioritaria: AtividadeDoDia | null): MarcadorDoMapa[] {
  const porLocal = new Map<Local, AtividadeDoDia[]>();
  for (const a of atividades) {
    const lista = porLocal.get(a.tarefa.local) ?? [];
    lista.push(a);
    porLocal.set(a.tarefa.local, lista);
  }
  const marcadores: MarcadorDoMapa[] = [];
  for (const [local, lista] of porLocal) {
    const ehPrioritaria = (a: AtividadeDoDia) => prioritaria !== null && a.execucao.id === prioritaria.execucao.id;
    if (lista.length >= LIMITE_AGRUPAMENTO) {
      marcadores.push({ tipo: 'grupo', local, atividades: lista, contemPrioritaria: lista.some(ehPrioritaria) });
    } else {
      for (const atividade of lista) {
        marcadores.push({ tipo: 'atividade', local, atividade, prioritaria: ehPrioritaria(atividade) });
      }
    }
  }
  return marcadores;
}
