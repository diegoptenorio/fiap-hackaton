import { describe, expect, it } from 'vitest';
import {
  criarEventoEscolar,
  ErroDeDominio,
  eventosPorDia,
  idade,
  novaExecucao,
  proximosEventos,
  resumoDaSemana,
  type EventoEscolar,
} from '../src';
import { tarefa } from './fabrica';

const ev = (id: string, data: string, hora?: string): EventoEscolar =>
  criarEventoEscolar({
    id,
    familiaId: 'f',
    criancaId: 'bia',
    tipo: 'prova',
    titulo: ` ${id} `,
    data,
    ...(hora ? { hora } : {}),
    origem: 'manual',
  });

describe('agenda escolar (RN-26)', () => {
  it('valida título e data e ordena os próximos por data e hora', () => {
    expect(() => ev('', '2026-12-10')).toThrow(ErroDeDominio);
    expect(() => ev('x', '10/12/2026')).toThrow(ErroDeDominio);
    const lista = [
      ev('c', '2026-12-11'),
      ev('b', '2026-12-10', '14:00'),
      ev('a', '2026-12-10', '08:00'),
      ev('velho', '2026-12-01'),
    ];
    expect(lista[0]!.titulo).toBe('c');
    expect(proximosEventos(lista, '2026-12-09').map((e) => e.id)).toEqual(['a', 'b', 'c']);
    expect(eventosPorDia(proximosEventos(lista, '2026-12-09')).map((d) => d.eventos.length)).toEqual([2, 1]);
  });
});

describe('painel da semana (RN-20)', () => {
  it('conta feitas, aguardando e pendentes, incluindo os dias que ainda não chegaram', () => {
    const t = tarefa({ id: 'escovar', recorrencia: [0, 1, 2, 3, 4, 5, 6] });
    const seg = { ...novaExecucao('e1', t, '2026-12-07'), status: 'confirmada' as const };
    const ter = { ...novaExecucao('e2', t, '2026-12-08'), status: 'aguardando' as const };
    const r = resumoDaSemana([t], [seg, ter], new Date(2026, 11, 9, 10));
    expect([r.feitas, r.aguardando, r.pendentes]).toEqual([1, 1, 5]);
    expect(r.dias[2]).toMatchObject({ hoje: true, total: 1, pendentes: 1 });
  });

  it('calcula a idade em anos completos', () => {
    expect(idade('2017-03-10', new Date(2026, 11, 9))).toBe(9);
    expect(idade('2012-12-10', new Date(2026, 11, 9))).toBe(13);
  });
});
