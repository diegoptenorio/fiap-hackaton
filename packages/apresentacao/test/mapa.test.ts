import { describe, expect, it } from 'vitest';
import { criarTarefa, marcadoresDoMapa, montarAtividade, novaExecucao, type Local } from '@rumo/domain';
import { temasDoMapa } from '@rumo/tokens';
import { dadosDoFormulario, formularioVazio, posicionarMarcadores } from '../src';

function atividade(id: string, local: Local) {
  const t = criarTarefa(dadosDoFormulario({ ...formularioVazio('bia'), titulo: id, local }, { id, familiaId: 'f' }));
  return montarAtividade(t, novaExecucao(`e-${id}`, t, '2026-12-07'));
}

describe('marcadores no mapa (RT-27, RN-10c)', () => {
  it('usa uma vaga diferente para cada atividade do cômodo', () => {
    const lista = [atividade('a', 'sala'), atividade('b', 'sala'), atividade('c', 'quarto')];
    const p = posicionarMarcadores(marcadoresDoMapa(lista, lista[0]!), 'classico');
    const sala = p.filter((m) => m.marcador.local === 'sala');
    expect(sala.map((m) => [m.x, m.y])).toEqual(temasDoMapa.classico.vagas.sala.map((v) => [v.x, v.y]));
    expect(sala[0]!.descricao.startsWith('Agora: ')).toBe(true);
  });

  it('grupo usa a primeira vaga e descreve a quantidade', () => {
    const lista = [atividade('a', 'cozinha'), atividade('b', 'cozinha'), atividade('c', 'cozinha')];
    const [g] = posicionarMarcadores(marcadoresDoMapa(lista, null), 'natal');
    expect(g!.rotulo).toBe('3 tarefas');
    expect(g!.x).toBe(temasDoMapa.natal.vagas.cozinha[0].x);
  });
});
