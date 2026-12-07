import { describe, expect, it } from 'vitest';
import { ErroDeDominio, horaMarcada, ocorreNoDia, turnoDaTarefa } from '../src';
import { tarefa } from './fabrica';

describe('criarTarefa (RN-22)', () => {
  it('normaliza título, etapas e recorrência', () => {
    const t = tarefa({ titulo: '  Lição de casa ', etapas: [' Separar material '], recorrencia: [5, 1, 1, 3] });
    expect(t.titulo).toBe('Lição de casa');
    expect(t.etapas).toEqual(['Separar material']);
    expect(t.recorrencia).toEqual([1, 3, 5]);
    expect(t.ativa).toBe(true);
  });

  it('exige título', () => {
    expect(() => tarefa({ titulo: '   ' })).toThrow(ErroDeDominio);
  });

  it('exige pontos inteiros entre 0 e 500', () => {
    expect(() => tarefa({ pontos: -1 })).toThrow('Pontos');
    expect(() => tarefa({ pontos: 2.5 })).toThrow('Pontos');
    expect(() => tarefa({ pontos: 501 })).toThrow('Pontos');
    expect(tarefa({ pontos: 0 }).pontos).toBe(0);
  });

  it('exige pelo menos um dia', () => {
    expect(() => tarefa({ recorrencia: [] })).toThrow('dia');
  });

  it('valida a hora marcada', () => {
    expect(() => tarefa({ horario: { tipo: 'hora', hora: '25:00' } })).toThrow('Hora inválida');
    expect(horaMarcada(tarefa({ horario: { tipo: 'hora', hora: '16:00' } }))).toBe('16:00');
    expect(horaMarcada(tarefa())).toBeNull();
  });

  it('"Eu escolho" com opções precisa de 3 opções preenchidas (RN-12)', () => {
    expect(() => tarefa({ euEscolho: { modo: 'opcoes', opcoes: ['Livro', '', 'Revista'] } })).toThrow('3 opções');
    expect(tarefa({ euEscolho: { modo: 'opcoes', opcoes: ['A', 'B', 'C'] } }).euEscolho?.modo).toBe('opcoes');
  });
});

describe('agenda da tarefa', () => {
  it('ocorre só nos dias da recorrência e quando ativa', () => {
    const quarta = new Date(2026, 11, 2);
    expect(ocorreNoDia(tarefa({ recorrencia: [3] }), quarta)).toBe(true);
    expect(ocorreNoDia(tarefa({ recorrencia: [4] }), quarta)).toBe(false);
    expect(ocorreNoDia(tarefa({ recorrencia: [3], ativa: false }), quarta)).toBe(false);
  });

  it('turno vem do horário marcado quando houver (RN-10a)', () => {
    expect(turnoDaTarefa(tarefa({ horario: { tipo: 'hora', hora: '16:00' } }))).toBe('tarde');
    expect(turnoDaTarefa(tarefa({ horario: { tipo: 'turno', turno: 'noite' } }))).toBe('noite');
  });
});
