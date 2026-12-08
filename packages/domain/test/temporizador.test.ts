import { describe, expect, it } from 'vitest';
import {
  duracaoDaTarefa,
  DURACAO_PADRAO_MINUTOS,
  ErroDeDominio,
  estaPausado,
  fracaoRestante,
  iniciarTemporizador,
  pausarTemporizador,
  restanteMs,
  retomarTemporizador,
  tempoEsgotado,
} from '../src';
import { tarefa } from './fabrica';

describe('temporizador visual (RN-11, RN-13)', () => {
  it('conta o tempo restante e a fração do anel', () => {
    const t = iniciarTemporizador(60_000, 1_000);
    expect(restanteMs(t, 31_000)).toBe(30_000);
    expect(fracaoRestante(t, 31_000)).toBe(0.5);
  });

  it('pausa congela o tempo e retomar continua de onde parou', () => {
    let t = iniciarTemporizador(60_000, 0);
    t = pausarTemporizador(t, 10_000);
    expect(estaPausado(t)).toBe(true);
    expect(restanteMs(t, 40_000)).toBe(50_000);
    t = retomarTemporizador(t, 40_000);
    expect(estaPausado(t)).toBe(false);
    expect(restanteMs(t, 45_000)).toBe(45_000);
  });

  it('tempo esgotado não fica negativo (sem punição: só informa)', () => {
    const t = iniciarTemporizador(5_000, 0);
    expect(restanteMs(t, 60_000)).toBe(0);
    expect(tempoEsgotado(t, 60_000)).toBe(true);
  });
});

describe('tempo estimado da tarefa', () => {
  it('usa o padrão quando os responsáveis não informam', () => {
    expect(duracaoDaTarefa(tarefa())).toBe(DURACAO_PADRAO_MINUTOS);
    expect(duracaoDaTarefa(tarefa({ duracaoMinutos: 25 }))).toBe(25);
  });

  it('recusa tempo fora de 1 a 180 minutos', () => {
    expect(() => tarefa({ duracaoMinutos: 0 })).toThrow(ErroDeDominio);
    expect(() => tarefa({ duracaoMinutos: 2.5 })).toThrow(ErroDeDominio);
  });
});
