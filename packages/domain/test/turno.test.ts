import { describe, expect, it } from 'vitest';
import { minutosDaHora, turnoDaData, turnoDe } from '../src';

describe('turno automático (RN-10a)', () => {
  it('usa as faixas padrão', () => {
    expect(turnoDe(minutosDaHora('05:00'))).toBe('manha');
    expect(turnoDe(minutosDaHora('11:59'))).toBe('manha');
    expect(turnoDe(minutosDaHora('12:00'))).toBe('tarde');
    expect(turnoDe(minutosDaHora('17:59'))).toBe('tarde');
    expect(turnoDe(minutosDaHora('18:00'))).toBe('noite');
    expect(turnoDe(minutosDaHora('02:00'))).toBe('noite');
  });

  it('lê o horário de uma data', () => {
    expect(turnoDaData(new Date(2026, 11, 2, 15, 20))).toBe('tarde');
  });

  it('aceita faixas personalizadas', () => {
    expect(turnoDe(minutosDaHora('06:30'), { inicioManha: 7 * 60, inicioTarde: 12 * 60, inicioNoite: 18 * 60 })).toBe('noite');
  });
});
