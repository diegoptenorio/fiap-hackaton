import { ErroDeDominio } from './erros';
import { minutosDaHora } from './turno';
import type { Id } from './tipos';

/** Agenda escolar (RN-26): provas, entregas, eventos e ações (ex.: autorização) da escola. */
export type TipoDeEventoEscolar = 'prova' | 'entrega' | 'evento' | 'acao';
export type OrigemDoEvento = 'fiap_school' | 'manual';

export interface EventoEscolar {
  id: Id;
  familiaId: Id;
  criancaId: Id;
  tipo: TipoDeEventoEscolar;
  titulo: string;
  detalhe?: string;
  /** AAAA-MM-DD */
  data: string;
  /** HH:MM, opcional */
  hora?: string;
  /** Sincronizado com a FIAP School (simulado) ou cadastrado à mão (RN-26). */
  origem: OrigemDoEvento;
}

export function criarEventoEscolar(dados: EventoEscolar): EventoEscolar {
  const titulo = dados.titulo.trim();
  if (!titulo) throw new ErroDeDominio('TITULO_OBRIGATORIO', 'O evento precisa de um título.');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dados.data) || Number.isNaN(new Date(`${dados.data}T12:00:00`).getTime())) {
    throw new ErroDeDominio('DATA_INVALIDA', 'Informe a data no formato AAAA-MM-DD.');
  }
  if (dados.hora) minutosDaHora(dados.hora);
  const detalhe = dados.detalhe?.trim();
  const { detalhe: _d, hora, ...resto } = dados;
  return { ...resto, titulo, ...(detalhe ? { detalhe } : {}), ...(hora ? { hora } : {}) };
}

const chave = (e: EventoEscolar) => `${e.data} ${e.hora ?? '99:99'}`;

/** Eventos de hoje em diante, em ordem de data e hora. */
export function proximosEventos(eventos: EventoEscolar[], hoje: string, limite = Infinity): EventoEscolar[] {
  return eventos
    .filter((e) => e.data >= hoje)
    .sort((a, b) => chave(a).localeCompare(chave(b)))
    .slice(0, limite);
}

/** Agrupa por dia para a linha do tempo da agenda. */
export function eventosPorDia(eventos: EventoEscolar[]): { data: string; eventos: EventoEscolar[] }[] {
  const ordenados = [...eventos].sort((a, b) => chave(a).localeCompare(chave(b)));
  const dias: { data: string; eventos: EventoEscolar[] }[] = [];
  for (const e of ordenados) {
    const ultimo = dias.at(-1);
    if (ultimo?.data === e.data) ultimo.eventos.push(e);
    else dias.push({ data: e.data, eventos: [e] });
  }
  return dias;
}
