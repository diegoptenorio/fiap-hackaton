import { describe, expect, it } from 'vitest';
import { estadoDeExemplo } from '../src';
import { execucaoDaLinha, linhaDaExecucao, linhaDaTarefa, tarefaDaLinha } from '../src/supabase/linhas';
import { concluir, novaExecucao } from '@rumo/domain';

describe('conversão linha ↔ domínio (Supabase)', () => {
  it('tarefa ida e volta sem perder campos', () => {
    for (const t of estadoDeExemplo().tarefas.values()) {
      expect(tarefaDaLinha(linhaDaTarefa(t))).toEqual(t);
    }
  });

  it('execução ida e volta, inclusive campos opcionais', () => {
    const t = [...estadoDeExemplo().tarefas.values()].find((x) => x.nivelConfirmacao === 'foto')!;
    const ex = concluir(t, novaExecucao('e1', t, '2026-12-02'), { agora: new Date('2026-12-02T19:40:00Z'), fotoUrl: 'f.jpg' }).execucao;
    expect(execucaoDaLinha(linhaDaExecucao(ex))).toEqual(ex);
    expect(linhaDaExecucao(novaExecucao('e2', t, '2026-12-02')).foto_url).toBeNull();
  });
});
