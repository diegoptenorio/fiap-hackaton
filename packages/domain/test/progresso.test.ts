import { describe, expect, it } from 'vitest';
import { conquistas, novaExecucao, progressoDasHabilidades, semanaDoProgresso, type Execucao } from '../src';
import { tarefa } from './fabrica';

const escovar = tarefa({ id: 'escovar', categoria: 'autocuidado', horario: { tipo: 'turno', turno: 'manha' } });
const licao = tarefa({ id: 'licao', categoria: 'estudos', horario: { tipo: 'hora', hora: '16:00' } });
const tarefas = new Map([escovar, licao].map((t) => [t.id, t]));

function ex(t: typeof escovar, data: string, status: Execucao['status']): Execucao {
  return { ...novaExecucao(`${t.id}-${data}`, t, data), status };
}

describe('progresso (RN-14, RN-33, RN-34)', () => {
  it('cada tarefa confirmada vale 1 de experiência na habilidade da categoria', () => {
    const lista = ['2026-12-01', '2026-12-02', '2026-12-03', '2026-12-04', '2026-12-05'].map((d) =>
      ex(licao, d, 'confirmada'),
    );
    const estudos = progressoDasHabilidades([...lista, ex(licao, '2026-12-06', 'aguardando')], tarefas).find(
      (h) => h.habilidade === 'estudos',
    )!;
    expect(estudos.progresso.nivel).toBe(2);
    expect(estudos.progresso.experiencia).toBe(5);
  });

  it('conquista de manhãs e de dias seguidos contam constância', () => {
    const dias = ['2026-12-01', '2026-12-02', '2026-12-03'];
    const lista = dias.flatMap((d) => [ex(escovar, d, 'confirmada'), ex(licao, d, 'aguardando')]);
    lista.push(ex(escovar, '2026-12-05', 'confirmada'), ex(licao, '2026-12-05', 'pendente'));
    const c = new Map(conquistas(lista, tarefas).map((x) => [x.id, x]));
    expect(c.get('manhas')).toMatchObject({ atual: 4, meta: 5, alcancada: false });
    expect(c.get('sequencia')).toMatchObject({ atual: 3, alcancada: true });
  });

  it('semana de segunda a domingo, com dias completos, parciais e futuros', () => {
    const lista = [
      ex(escovar, '2026-12-07', 'confirmada'),
      ex(escovar, '2026-12-08', 'confirmada'),
      ex(licao, '2026-12-08', 'pendente'),
    ];
    const s = semanaDoProgresso(lista, new Date(2026, 11, 9, 10));
    expect(s.map((d) => d.situacao)).toEqual(['completo', 'parcial', 'nada', 'futuro', 'futuro', 'futuro', 'futuro']);
    expect(s[2]!.hoje).toBe(true);
    expect(s[0]!.diaDaSemana).toBe(1);
  });
});
