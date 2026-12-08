import { ErroDeDominio } from './erros';
import { minutosDaHora, turnoDe, type FaixasDeTurno, FAIXAS_PADRAO } from './turno';
import type { Categoria, DiaDaSemana, Id, Local, NivelConfirmacao, Turno } from './tipos';

/** Quando a tarefa acontece: num turno ou numa hora marcada (RN-10a). */
export type Horario = { tipo: 'turno'; turno: Turno } | { tipo: 'hora'; hora: string };

/** "Eu escolho" (RN-12): a criança decide a ordem das etapas ou escolhe 1 entre 3 opções. */
export type EuEscolho = { modo: 'ordem' } | { modo: 'opcoes'; opcoes: [string, string, string] };

export interface Tarefa {
  id: Id;
  familiaId: Id;
  criancaId: Id;
  titulo: string;
  icone: string;
  categoria: Categoria;
  local: Local;
  etapas: string[];
  recorrencia: DiaDaSemana[];
  horario: Horario;
  nivelConfirmacao: NivelConfirmacao;
  pontos: number;
  euEscolho?: EuEscolho;
  /** Tempo estimado em minutos, base do temporizador visual (RN-11). Sem valor, usa DURACAO_PADRAO_MINUTOS. */
  duracaoMinutos?: number;
  ativa: boolean;
}

export const PONTOS_MAXIMOS_POR_TAREFA = 500;

/** Tempo estimado quando os responsáveis não informam (RN-11). */
export const DURACAO_PADRAO_MINUTOS = 10;
export const DURACAO_MAXIMA_MINUTOS = 180;

export type DadosNovaTarefa = Omit<Tarefa, 'ativa'> & { ativa?: boolean };

/** Valida e normaliza uma tarefa (RN-22). Lança ErroDeDominio se algo estiver inválido. */
export function criarTarefa(dados: DadosNovaTarefa): Tarefa {
  const titulo = dados.titulo.trim();
  if (!titulo) throw new ErroDeDominio('TITULO_OBRIGATORIO', 'A tarefa precisa de um título.');

  if (!Number.isInteger(dados.pontos) || dados.pontos < 0 || dados.pontos > PONTOS_MAXIMOS_POR_TAREFA) {
    throw new ErroDeDominio('PONTOS_INVALIDOS', `Pontos devem ser um inteiro entre 0 e ${PONTOS_MAXIMOS_POR_TAREFA}.`);
  }

  const recorrencia = [...new Set(dados.recorrencia)].sort() as DiaDaSemana[];
  if (recorrencia.length === 0) {
    throw new ErroDeDominio('RECORRENCIA_VAZIA', 'Escolha pelo menos um dia da semana.');
  }

  if (dados.horario.tipo === 'hora') minutosDaHora(dados.horario.hora);

  if (
    dados.duracaoMinutos !== undefined &&
    (!Number.isInteger(dados.duracaoMinutos) || dados.duracaoMinutos < 1 || dados.duracaoMinutos > DURACAO_MAXIMA_MINUTOS)
  ) {
    throw new ErroDeDominio('DURACAO_INVALIDA', `O tempo estimado deve ser de 1 a ${DURACAO_MAXIMA_MINUTOS} minutos.`);
  }

  const etapas = dados.etapas.map((e) => e.trim());
  if (etapas.some((e) => !e)) throw new ErroDeDominio('ETAPA_VAZIA', 'Etapas não podem ficar em branco.');

  if (dados.euEscolho?.modo === 'opcoes') {
    const opcoes = dados.euEscolho.opcoes.map((o) => o.trim());
    if (opcoes.length !== 3 || opcoes.some((o) => !o)) {
      throw new ErroDeDominio('OPCOES_EU_ESCOLHO', '"Eu escolho" com opções precisa de exatamente 3 opções preenchidas.');
    }
  }

  return { ...dados, titulo, etapas, recorrencia, ativa: dados.ativa ?? true };
}

/** Tempo estimado da tarefa inteira, em minutos (RN-11). */
export function duracaoDaTarefa(tarefa: Pick<Tarefa, 'duracaoMinutos'>): number {
  return tarefa.duracaoMinutos ?? DURACAO_PADRAO_MINUTOS;
}

export function ocorreNoDia(tarefa: Tarefa, data: Date): boolean {
  return tarefa.ativa && tarefa.recorrencia.includes(data.getDay() as DiaDaSemana);
}

export function turnoDaTarefa(tarefa: Tarefa, faixas: FaixasDeTurno = FAIXAS_PADRAO): Turno {
  return tarefa.horario.tipo === 'turno' ? tarefa.horario.turno : turnoDe(minutosDaHora(tarefa.horario.hora), faixas);
}

/** Atividades com hora marcada mostram um selo de horário (RN-10a). */
export function horaMarcada(tarefa: Tarefa): string | null {
  return tarefa.horario.tipo === 'hora' ? tarefa.horario.hora : null;
}
