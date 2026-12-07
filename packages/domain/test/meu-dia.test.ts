import { describe, expect, it } from 'vitest';
import {
  atividadePrioritaria,
  marcadoresDoMapa,
  minutosDaHora,
  montarAtividade,
  novaExecucao,
  progressoDaHabilidade,
  visaoInicialDoDia,
  animacoesLigadas,
  PREFERENCIAS_PADRAO,
  type Local,
  type Horario,
} from '../src';
import { tarefa } from './fabrica';

function atividade(id: string, local: Local, horario: Horario, status: 'pendente' | 'aguardando' = 'pendente') {
  const t = tarefa({ id, local, horario });
  return montarAtividade(t, { ...novaExecucao(`e-${id}`, t, '2026-12-02'), status });
}

describe('atividade em destaque (RN-10)', () => {
  const dia = [
    atividade('cama', 'quarto', { tipo: 'turno', turno: 'manha' }),
    atividade('licao', 'sala', { tipo: 'hora', hora: '16:00' }),
    atividade('maos', 'banheiro', { tipo: 'turno', turno: 'tarde' }, 'aguardando'),
    atividade('banho', 'banheiro', { tipo: 'turno', turno: 'noite' }),
  ];

  it('é a primeira pendente do turno atual', () => {
    expect(atividadePrioritaria(dia, minutosDaHora('15:20'))?.tarefa.id).toBe('licao');
  });

  it('se o turno não tem pendentes, pega a próxima do dia', () => {
    const semTarde = dia.filter((a) => a.tarefa.id !== 'licao');
    expect(atividadePrioritaria(semTarde, minutosDaHora('15:20'))?.tarefa.id).toBe('banho');
  });

  it('é nula quando não há pendentes', () => {
    expect(atividadePrioritaria([dia[2]!], minutosDaHora('15:20'))).toBeNull();
  });
});

describe('marcadores do mapa (RN-10c)', () => {
  it('agrupa 3 ou mais atividades no mesmo cômodo', () => {
    const tarde: Horario = { tipo: 'turno', turno: 'tarde' };
    const lista = [
      atividade('a', 'cozinha', tarde),
      atividade('b', 'cozinha', tarde),
      atividade('c', 'cozinha', tarde),
      atividade('d', 'sala', tarde),
    ];
    const m = marcadoresDoMapa(lista, lista[3]!);
    expect(m).toHaveLength(2);
    const grupo = m.find((x) => x.tipo === 'grupo');
    expect(grupo && grupo.tipo === 'grupo' ? grupo.atividades.length : 0).toBe(3);
    const sala = m.find((x) => x.tipo === 'atividade');
    expect(sala && sala.tipo === 'atividade' ? sala.prioritaria : false).toBe(true);
  });

  it('mantém marcadores individuais com menos de 3', () => {
    const tarde: Horario = { tipo: 'turno', turno: 'tarde' };
    const m = marcadoresDoMapa([atividade('a', 'cozinha', tarde), atividade('b', 'cozinha', tarde)], null);
    expect(m.every((x) => x.tipo === 'atividade')).toBe(true);
  });
});

describe('habilidades (RN-33)', () => {
  it('calcula nível e percentual', () => {
    expect(progressoDaHabilidade(0)).toEqual({ nivel: 1, percentual: 0, experiencia: 0 });
    expect(progressoDaHabilidade(10)).toEqual({ nivel: 2, percentual: 50, experiencia: 10 });
    expect(progressoDaHabilidade(999).nivel).toBe(7);
    expect(progressoDaHabilidade(999).percentual).toBe(100);
  });
});

describe('preferências (RN-10d, RN-44, UX-05)', () => {
  it('abre na Lista com modo simples, baixo estímulo ou movimento reduzido do sistema', () => {
    expect(visaoInicialDoDia(PREFERENCIAS_PADRAO)).toBe('mapa');
    expect(visaoInicialDoDia({ ...PREFERENCIAS_PADRAO, modoSimples: true })).toBe('lista');
    expect(visaoInicialDoDia({ ...PREFERENCIAS_PADRAO, movimentoReduzido: true })).toBe('lista');
    expect(visaoInicialDoDia(PREFERENCIAS_PADRAO, true)).toBe('lista');
  });

  it('desliga animações se o app ou o sistema pedirem', () => {
    expect(animacoesLigadas(PREFERENCIAS_PADRAO)).toBe(true);
    expect(animacoesLigadas(PREFERENCIAS_PADRAO, true)).toBe(false);
  });
});
