/**
 * Temporizador visual da tarefa guiada (RN-11) e do modo foco (RN-13).
 * Só mostra o tempo: acabar o tempo não pune nem muda pontos; a criança continua no seu ritmo.
 * Puro: recebe o instante atual (ms) em vez de ler o relógio.
 */
export interface Temporizador {
  duracaoMs: number;
  inicioMs: number;
  /** Instante em que foi pausado, se estiver pausado. */
  pausadoEmMs?: number;
  /** Soma das pausas já encerradas. */
  pausadoTotalMs: number;
}

export function iniciarTemporizador(duracaoMs: number, agoraMs: number): Temporizador {
  return { duracaoMs: Math.max(0, duracaoMs), inicioMs: agoraMs, pausadoTotalMs: 0 };
}

export function estaPausado(t: Temporizador): boolean {
  return t.pausadoEmMs !== undefined;
}

export function pausarTemporizador(t: Temporizador, agoraMs: number): Temporizador {
  return estaPausado(t) ? t : { ...t, pausadoEmMs: agoraMs };
}

export function retomarTemporizador(t: Temporizador, agoraMs: number): Temporizador {
  if (t.pausadoEmMs === undefined) return t;
  const { pausadoEmMs, ...resto } = t;
  return { ...resto, pausadoTotalMs: t.pausadoTotalMs + Math.max(0, agoraMs - pausadoEmMs) };
}

export function decorridoMs(t: Temporizador, agoraMs: number): number {
  const fim = t.pausadoEmMs ?? agoraMs;
  return Math.max(0, fim - t.inicioMs - t.pausadoTotalMs);
}

export function restanteMs(t: Temporizador, agoraMs: number): number {
  return Math.max(0, t.duracaoMs - decorridoMs(t, agoraMs));
}

/** De 1 (tempo cheio) a 0 (tempo esgotado), para o anel do relógio visual. */
export function fracaoRestante(t: Temporizador, agoraMs: number): number {
  return t.duracaoMs === 0 ? 0 : restanteMs(t, agoraMs) / t.duracaoMs;
}

export function tempoEsgotado(t: Temporizador, agoraMs: number): boolean {
  return restanteMs(t, agoraMs) === 0;
}
