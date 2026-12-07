import type { Categoria, Local, NivelConfirmacao, StatusExecucao, Tarefa, Turno } from '@rumo/domain';

/**
 * Textos e formatações compartilhados por web e mobile (UX-06: mesma nomenclatura).
 * Sem React: só funções e constantes.
 */
export const NOME_DO_TURNO: Record<Turno, string> = { manha: 'Manhã', tarde: 'Tarde', noite: 'Noite' };
export const NOME_DO_STATUS: Record<StatusExecucao, string> = { pendente: 'Pendente', aguardando: 'A confirmar', confirmada: 'Feita' };
export const NOME_DO_LOCAL: Record<Local, string> = { quarto: 'Quarto', banheiro: 'Banheiro', cozinha: 'Cozinha', sala: 'Sala', fora: 'Lá fora' };
export const NOME_DA_CATEGORIA: Record<Categoria, string> = { autocuidado: 'Autocuidado', organizacao: 'Organização', estudos: 'Estudos', casa: 'Casa' };
export const NOME_DO_NIVEL: Record<NivelConfirmacao, { titulo: string; descricao: string }> = {
  automatica: { titulo: 'Automática', descricao: 'Conta assim que for marcada como feita' },
  responsavel: { titulo: 'Responsável confirma', descricao: 'Vai para a fila de aprovação' },
  foto: { titulo: 'Com foto', descricao: 'Envia uma foto junto para você conferir' },
};
export const DIAS_CURTOS = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'] as const;
export const DIAS_POR_EXTENSO = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'] as const;
export const ICONES_DE_TAREFA = ['📚', '🪥', '🛏️', '🍽️', '🧺', '🪴', '🚿', '🧹', '📖', '🎒', '🐕', '📝', '🥕', '🛒', '🧼', '🎹'];

const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

/** "Segunda, 7 dez" sem depender do Intl do aparelho. */
export function dataPorExtenso(d: Date): string {
  return `${DIAS_POR_EXTENSO[d.getDay()]}, ${d.getDate()} ${MESES[d.getMonth()]}`;
}

/** "16:40" a partir de um ISO, no fuso do aparelho. */
export function horaCurta(iso?: string): string {
  if (!iso) return '';
  const d = new Date(iso);
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

/** "Seg a sex · 16:00 · Sala" */
export function descreverQuando(tarefa: Tarefa, comLocal = true): string {
  const r = [...tarefa.recorrencia].sort();
  const dias =
    r.length === 7 ? 'Todo dia' : r.join(',') === '1,2,3,4,5' ? 'Seg a sex' : r.join(',') === '0,6' ? 'Fim de semana' : r.map((d) => DIAS_CURTOS[d]).join(' ');
  const h = tarefa.horario.tipo === 'hora' ? tarefa.horario.hora : NOME_DO_TURNO[tarefa.horario.turno].toLowerCase();
  return [dias, h, comLocal ? NOME_DO_LOCAL[tarefa.local] : null].filter(Boolean).join(' · ');
}
