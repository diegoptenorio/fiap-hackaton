import { describe, expect, it } from 'vitest';
import { criarTarefa } from '@rumo/domain';
import { alternarDia, dadosDoFormulario, dataPorExtenso, descreverQuando, formularioDaTarefa, formularioVazio } from '../src';

describe('textos (UX-06)', () => {
  it('data por extenso', () => {
    expect(dataPorExtenso(new Date(2026, 11, 7))).toBe('Segunda, 7 dez');
  });

  it('descreve quando a tarefa acontece', () => {
    const base = formularioVazio('bia');
    const t = criarTarefa(dadosDoFormulario({ ...base, titulo: 'Lição', quando: 'hora', hora: '16:00', local: 'sala' }, { id: 'x', familiaId: 'f' }));
    expect(descreverQuando(t)).toBe('Seg a sex · 16:00 · Sala');
    expect(descreverQuando({ ...t, recorrencia: [0, 6], horario: { tipo: 'turno', turno: 'manha' } }, false)).toBe('Fim de semana · manhã');
  });
});

describe('formulário de tarefa (RN-22)', () => {
  it('ida e volta sem perder dados', () => {
    const f = {
      ...formularioVazio('bia'),
      titulo: 'Leitura',
      etapas: ['Abrir o livro'],
      euEscolho: 'opcoes' as const,
      opcoes: ['A', 'B', 'C'] as [string, string, string],
    };
    const t = criarTarefa(dadosDoFormulario(f, { id: 't1', familiaId: 'f' }));
    expect(formularioDaTarefa(t)).toEqual(f);
  });

  it('sem "Eu escolho" não envia o campo', () => {
    const d = dadosDoFormulario({ ...formularioVazio('bia'), titulo: 'X' }, { id: 't', familiaId: 'f' });
    expect('euEscolho' in d).toBe(false);
  });

  it('alterna dias mantendo a ordem', () => {
    expect(alternarDia([1, 5], 3)).toEqual([1, 3, 5]);
    expect(alternarDia([1, 3, 5], 3)).toEqual([1, 5]);
  });
});
