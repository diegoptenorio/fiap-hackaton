import { describe, expect, it } from 'vitest';
import { aprovarTarefas, carregarMeuDia, concluirTarefa } from '@rumo/application';
import { dependenciasEmMemoria, estadoDeExemplo, FAMILIA_EXEMPLO } from '../src';

const BIA = FAMILIA_EXEMPLO.criancas[0].id;

describe('adaptadores em memória + dados de exemplo', () => {
  it('quarta 15:20: tarefas "da tarde" vêm antes das de hora marcada e a cozinha agrupa (RN-10, RN-10c)', async () => {
    const deps = dependenciasEmMemoria(estadoDeExemplo(new Date(2026, 11, 2)), {
      agora: () => new Date(2026, 11, 2, 15, 20),
    });
    const dia = await carregarMeuDia(deps)(BIA);
    expect(dia.turnoAtual).toBe('tarde');
    expect(dia.agora?.tarefa.titulo).toBe('Lavar a louça do lanche');
    const cozinha = dia.marcadores.find((m) => m.local === 'cozinha');
    expect(cozinha?.tipo).toBe('grupo');
    expect(cozinha?.tipo === 'grupo' && cozinha.contemPrioritaria).toBe(true);
  });

  it('não vaza referências: alterar o objeto lido não muda o estado', async () => {
    const estado = estadoDeExemplo();
    const deps = dependenciasEmMemoria(estado);
    const c = await deps.carteiras.daCrianca(BIA);
    c.disponivel = 0;
    expect((await deps.carteiras.daCrianca(BIA)).disponivel).toBe(240);
  });

  it('fluxo com foto: concluir e aprovar credita 20', async () => {
    const deps = dependenciasEmMemoria(estadoDeExemplo(new Date(2026, 11, 2)), {
      agora: () => new Date(2026, 11, 2, 16, 40),
    });
    const dia = await carregarMeuDia(deps)(BIA);
    const licao = dia.atividades.find((a) => a.tarefa.titulo === 'Lição de casa')!;
    await concluirTarefa(deps)({ execucaoId: licao.execucao.id, fotoUrl: 'licao.jpg' });
    await aprovarTarefas(deps)({ execucaoIds: [licao.execucao.id], responsavelId: 'ana' });
    expect((await deps.carteiras.daCrianca(BIA)).disponivel).toBe(260);
  });
});
