import { ErroDeDominio } from './erros';
import type { Turno } from './tipos';

/** Faixas de horário de cada turno, em minutos desde a meia-noite (RN-10a, RT-26). */
export interface FaixasDeTurno {
  inicioManha: number;
  inicioTarde: number;
  inicioNoite: number;
}

export const FAIXAS_PADRAO: FaixasDeTurno = {
  inicioManha: 5 * 60,
  inicioTarde: 12 * 60,
  inicioNoite: 18 * 60,
};

export function minutosDaHora(hora: string): number {
  const m = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(hora);
  if (!m) throw new ErroDeDominio('HORA_INVALIDA', `Hora inválida: "${hora}". Use HH:MM.`);
  return Number(m[1]) * 60 + Number(m[2]);
}

/** Turno atual a partir do horário do aparelho (RN-10a). */
export function turnoDe(minutos: number, faixas: FaixasDeTurno = FAIXAS_PADRAO): Turno {
  if (minutos >= faixas.inicioManha && minutos < faixas.inicioTarde) return 'manha';
  if (minutos >= faixas.inicioTarde && minutos < faixas.inicioNoite) return 'tarde';
  return 'noite';
}

export function turnoDaData(data: Date, faixas: FaixasDeTurno = FAIXAS_PADRAO): Turno {
  return turnoDe(data.getHours() * 60 + data.getMinutes(), faixas);
}

export const ORDEM_DOS_TURNOS: readonly Turno[] = ['manha', 'tarde', 'noite'];
