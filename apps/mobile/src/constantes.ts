import { FAMILIA_EXEMPLO } from '@rumo/infra';
import type { Categoria, Local, NivelConfirmacao, StatusExecucao, Turno } from '@rumo/domain';

/** Fases 1 e 2: família e responsável fixos dos dados de exemplo. Na Fase 3 vêm do login. */
export const FAMILIA_ID = FAMILIA_EXEMPLO.id;
export const RESPONSAVEL_ATUAL = FAMILIA_EXEMPLO.responsaveis[0];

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
export const ICONES_DE_TAREFA = ['📚', '🪥', '🛏️', '🍽️', '🧺', '🪴', '🚿', '🧹', '📖', '🎒', '🐕', '📝', '🥕', '🛒', '🧼', '🎹'];

const DIAS = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

/** "Segunda, 7 dez" sem depender do Intl do aparelho. */
export function dataPorExtenso(d: Date): string {
  return `${DIAS[d.getDay()]}, ${d.getDate()} ${MESES[d.getMonth()]}`;
}

export function horaCurta(iso?: string): string {
  if (!iso) return '';
  const d = new Date(iso);
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}
