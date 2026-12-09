import { dataLocal, idade, somarDias, type Crianca, type EventoEscolar, type TipoDeEventoEscolar } from '@rumo/domain';
import { dataPorExtenso } from './textos';

const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

export const NOME_DO_TIPO_DE_EVENTO: Record<TipoDeEventoEscolar, string> = {
  prova: 'Prova',
  entrega: 'Entrega',
  evento: 'Evento',
  acao: 'Ação',
};

export const ICONE_DO_TIPO_DE_EVENTO: Record<TipoDeEventoEscolar, string> = {
  prova: '📝',
  entrega: '🔬',
  evento: '🎭',
  acao: '✍️',
};

/** Tom do selo: ação pede algo dos pais (autorização), por isso o tom de atenção. */
export const TOM_DO_TIPO_DE_EVENTO: Record<TipoDeEventoEscolar, 'escola' | 'aguardando' | 'primario'> = {
  prova: 'escola',
  entrega: 'escola',
  evento: 'primario',
  acao: 'aguardando',
};

const dataDe = (iso: string) => {
  const [a, m, d] = iso.split('-').map(Number) as [number, number, number];
  return new Date(a, m - 1, d);
};

/** "Hoje", "Amanhã", "Ontem" ou "Sexta, 11 dez". */
export function nomeDoDia(data: string, hoje: Date): string {
  if (data === dataLocal(hoje)) return 'Hoje';
  if (data === dataLocal(somarDias(hoje, 1))) return 'Amanhã';
  if (data === dataLocal(somarDias(hoje, -1))) return 'Ontem';
  return dataPorExtenso(dataDe(data));
}

/** "Amanhã · 08:00 · Bia" para as listas da agenda. */
export function quandoDoEvento(e: EventoEscolar, hoje: Date, crianca?: Crianca): string {
  return [nomeDoDia(e.data, hoje), e.hora, crianca?.nome].filter(Boolean).join(' · ');
}

/** "7 a 13 dez" (ou "30 nov a 6 dez") para o cabeçalho da semana. */
export function intervaloDaSemana(hoje: Date): string {
  const seg = somarDias(hoje, -((hoje.getDay() + 6) % 7));
  const dom = somarDias(seg, 6);
  return seg.getMonth() === dom.getMonth()
    ? `${seg.getDate()} a ${dom.getDate()} ${MESES[dom.getMonth()]}`
    : `${seg.getDate()} ${MESES[seg.getMonth()]} a ${dom.getDate()} ${MESES[dom.getMonth()]}`;
}

/** "há 4 min", "há 2 h", "agora". */
export function haQuanto(iso: string | undefined, agora: Date): string {
  if (!iso) return '';
  const min = Math.max(0, Math.round((agora.getTime() - new Date(iso).getTime()) / 60_000));
  if (min < 1) return 'agora';
  if (min < 60) return `há ${min} min`;
  return `há ${Math.floor(min / 60)} h`;
}

/** "9 anos · 5º ano B" */
export function descreverCrianca(c: Crianca, hoje: Date): string {
  return [c.nascimento ? `${idade(c.nascimento, hoje)} anos` : null, c.turma ?? null].filter(Boolean).join(' · ');
}

/** Data AAAA-MM-DD deslocada em dias, para o seletor de data dos formulários. */
export function moverData(data: string, dias: number): string {
  return dataLocal(somarDias(dataDe(data), dias));
}
