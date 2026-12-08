import { duracaoDaTarefa, HABILIDADE_DA_CATEGORIA, NOME_DA_HABILIDADE, type Execucao, type Tarefa } from '@rumo/domain';

/**
 * Tarefa guiada (RN-11) e modo foco (RN-13): o que a tela mostra a cada momento,
 * igual na web e no mobile. O relógio fica nos apps; aqui só a regra de apresentação.
 */
export interface PassoDaTarefa {
  /** Etapa atual, começando em 0. */
  indice: number;
  total: number;
  texto: string;
  ultimo: boolean;
}

/** Etapa em andamento, ou null se a tarefa não tem etapas ou já passou de todas. */
export function passoAtual(tarefa: Tarefa, execucao: Execucao): PassoDaTarefa | null {
  const total = tarefa.etapas.length;
  const indice = execucao.etapasConcluidas;
  if (total === 0 || indice >= total) return null;
  return { indice, total, texto: tarefa.etapas[indice]!, ultimo: indice === total - 1 };
}

/** Tempo do temporizador: a duração da tarefa dividida pelas etapas (ou inteira, sem etapas). */
export function duracaoDoPassoMs(tarefa: Tarefa): number {
  return (duracaoDaTarefa(tarefa) * 60_000) / Math.max(1, tarefa.etapas.length);
}

/** Botão principal: concluir a etapa atual ou a tarefa inteira na última etapa. */
export function rotuloDoBotaoPrincipal(tarefa: Tarefa, execucao: Execucao): 'Concluir etapa' | 'Concluir tarefa' {
  const passo = passoAtual(tarefa, execucao);
  return passo && !passo.ultimo ? 'Concluir etapa' : 'Concluir tarefa';
}

/** "0:40", "12:05". Arredonda para cima, para não mostrar 0:00 com tempo sobrando. */
export function formatarTempo(ms: number): string {
  const s = Math.ceil(Math.max(0, ms) / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

/** Número grande do modo foco: minutos restantes (ou segundos, no último minuto). */
export function tempoGrande(ms: number): { valor: string; unidade: string } {
  const s = Math.ceil(Math.max(0, ms) / 1000);
  if (s >= 60) {
    const m = Math.ceil(s / 60);
    return { valor: String(m), unidade: m === 1 ? 'minuto restante' : 'minutos restantes' };
  }
  return { valor: String(s), unidade: s === 1 ? 'segundo restante' : 'segundos restantes' };
}

/**
 * Texto para leitor de tela, com granularidade grossa para não anunciar a cada segundo
 * (UX: leitores de tela e baixo estímulo).
 */
export function tempoParaLeitor(ms: number): string {
  const s = Math.ceil(Math.max(0, ms) / 1000);
  if (s === 0) return 'Tempo esgotado. Pode continuar com calma.';
  if (s < 60) return 'Menos de 1 minuto restante';
  const m = Math.ceil(s / 60);
  return m === 1 ? 'Cerca de 1 minuto restante' : `Cerca de ${m} minutos restantes`;
}

/** Recado quando o tempo acaba: informa, sem punir (RN-11, RN-16). */
export const TEMPO_ESGOTADO = 'O tempo acabou, mas não tem problema. Continue no seu ritmo.';

/** Resumo da conclusão (RN-31, RN-33): pontos e habilidade que a tarefa desenvolve. */
export function resumoDaConclusao(tarefa: Tarefa, execucao: Execucao): { pontos: string; situacao: string; habilidade: string } {
  const confirmada = execucao.status === 'confirmada';
  return {
    pontos: `+${execucao.pontos} ★`,
    situacao: confirmada ? 'na sua conta' : 'aguardando confirmação',
    habilidade: NOME_DA_HABILIDADE[HABILIDADE_DA_CATEGORIA[tarefa.categoria]],
  };
}
