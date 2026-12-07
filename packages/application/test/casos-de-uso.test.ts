import { describe, expect, it } from 'vitest';
import type { DadosNovaTarefa } from '@rumo/domain';
import {
  aprovarTarefas,
  carregarFilaDeAprovacao,
  carregarPreferencias,
  escolherTemaDoMapa,
  salvarAcessibilidade,
  carregarMeuDia,
  concluirEtapaDaTarefa,
  concluirTarefa,
  decidirPedidoDeTroca,
  desfazerAprovacao,
  excluirTarefa,
  listarTarefas,
  pedirAjudaNaTarefa,
  pedirTroca,
  salvarTarefa,
} from '../src';
import { depsFalsas } from './fakes';

const base: DadosNovaTarefa = {
  id: 'licao',
  familiaId: 'souza',
  criancaId: 'bia',
  titulo: 'Lição de casa',
  icone: '📚',
  categoria: 'estudos',
  local: 'sala',
  etapas: ['Separar o material', 'Fazer os exercícios'],
  recorrencia: [1, 2, 3, 4, 5],
  horario: { tipo: 'hora', hora: '16:00' },
  nivelConfirmacao: 'responsavel',
  pontos: 20,
};

async function cenario() {
  const f = depsFalsas();
  await salvarTarefa(f.deps)(base, 'ana');
  await salvarTarefa(f.deps)(
    { ...base, id: 'cama', titulo: 'Arrumar a cama', local: 'quarto', categoria: 'organizacao', horario: { tipo: 'turno', turno: 'manha' }, nivelConfirmacao: 'automatica', pontos: 5 },
    'ana',
  );
  const dia = await carregarMeuDia(f.deps)('bia');
  return { f, dia };
}

describe('fluxo principal: tarefa → aprovação → pontos (RN-21, RN-31)', () => {
  it('monta o dia com o turno atual e a atividade em destaque (RN-10)', async () => {
    const { dia } = await cenario();
    expect(dia.data).toBe('2026-12-02');
    expect(dia.turnoAtual).toBe('tarde');
    expect(dia.atividades.map((a) => a.tarefa.id)).toEqual(['cama', 'licao']);
    expect(dia.agora?.tarefa.id).toBe('licao');
    expect(dia.marcadores).toHaveLength(1);
  });

  it('não duplica execuções ao recarregar o dia', async () => {
    const { f } = await cenario();
    await carregarMeuDia(f.deps)('bia');
    expect(f.mapas.execucoes.size).toBe(2);
  });

  it('concluir → aguardando → aprovar credita os pontos e registra no histórico', async () => {
    const { f, dia } = await cenario();
    const ex = dia.agora!.execucao;
    expect((await concluirTarefa(f.deps)({ execucaoId: ex.id })).status).toBe('aguardando');
    expect((await f.deps.carteiras.daCrianca('bia')).disponivel).toBe(0);

    await aprovarTarefas(f.deps)({ execucaoIds: [ex.id], responsavelId: 'ana' });
    expect((await f.deps.carteiras.daCrianca('bia')).disponivel).toBe(20);
    expect(f.historico.at(-1)?.acao).toBe('aprovou_tarefa');
    expect(f.historico.at(-1)?.responsavelId).toBe('ana');
  });

  it('confirmação automática credita na hora', async () => {
    const { f, dia } = await cenario();
    const cama = dia.atividades.find((a) => a.tarefa.id === 'cama')!.execucao;
    await concluirTarefa(f.deps)({ execucaoId: cama.id });
    expect((await f.deps.carteiras.daCrianca('bia')).disponivel).toBe(5);
  });

  it('desfazer aprovação estorna e devolve para a fila', async () => {
    const { f, dia } = await cenario();
    const ex = dia.agora!.execucao;
    await concluirTarefa(f.deps)({ execucaoId: ex.id });
    await aprovarTarefas(f.deps)({ execucaoIds: [ex.id], responsavelId: 'ana' });
    const volta = await desfazerAprovacao(f.deps)({ execucaoId: ex.id, responsavelId: 'ana' });
    expect(volta.status).toBe('aguardando');
    expect((await f.deps.carteiras.daCrianca('bia')).disponivel).toBe(0);
  });

  it('aprova em lote', async () => {
    const { f, dia } = await cenario();
    const ex = dia.agora!.execucao;
    const concluida = await concluirTarefa(f.deps)({ execucaoId: ex.id });
    const outro = { ...concluida, id: 'x2' };
    await f.deps.execucoes.salvar(outro);
    const r = await aprovarTarefas(f.deps)({ execucaoIds: [ex.id, 'x2'], responsavelId: 'carlos' });
    expect(r).toHaveLength(2);
    expect((await f.deps.carteiras.daCrianca('bia')).disponivel).toBe(40);
  });
});

describe('tarefa guiada e ajuda (RN-11, RN-16)', () => {
  it('avança etapa e avisa o responsável sem mexer em pontos', async () => {
    const { f, dia } = await cenario();
    const ex = dia.agora!.execucao;
    expect((await concluirEtapaDaTarefa(f.deps)(ex.id)).etapasConcluidas).toBe(1);
    const depois = await pedirAjudaNaTarefa(f.deps)(ex.id);
    expect(depois.pedidosDeAjuda).toBe(1);
    expect(depois.status).toBe('pendente');
    expect(f.ajudas).toHaveLength(1);
  });
});

describe('loja (RN-15, RN-36)', () => {
  it('pedir reserva, recusar devolve', async () => {
    const f = depsFalsas();
    await f.deps.carteiras.salvar({ criancaId: 'bia', disponivel: 100, reservado: 0 });
    await f.deps.recompensas.salvar({ id: 'filme', familiaId: 'souza', titulo: 'Filme de sexta', icone: '🎬', custo: 50, ativa: true });
    const troca = await pedirTroca(f.deps)({ criancaId: 'bia', recompensaId: 'filme' });
    expect((await f.deps.carteiras.daCrianca('bia')).disponivel).toBe(50);

    await decidirPedidoDeTroca(f.deps)({ trocaId: troca.id, decisao: 'recusar', responsavelId: 'ana' });
    expect(await f.deps.carteiras.daCrianca('bia')).toEqual({ criancaId: 'bia', disponivel: 100, reservado: 0 });
    expect(f.historico.at(-1)?.acao).toBe('recusou_troca');
  });

  it('sem saldo suficiente, o pedido é recusado pela regra (RN-32)', async () => {
    const f = depsFalsas();
    await f.deps.recompensas.salvar({ id: 'filme', familiaId: 'souza', titulo: 'Filme', icone: '🎬', custo: 50, ativa: true });
    await expect(pedirTroca(f.deps)({ criancaId: 'bia', recompensaId: 'filme' })).rejects.toThrow('Faltam 50');
  });
});

describe('fila e CRUD (RN-21, RN-22)', () => {
  it('fila traz tarefa e criança de cada envio', async () => {
    const { f, dia } = await cenario();
    await concluirTarefa(f.deps)({ execucaoId: dia.agora!.execucao.id });
    const fila = await carregarFilaDeAprovacao(f.deps)('souza');
    expect(fila).toHaveLength(1);
    expect(fila[0]!.tarefa.titulo).toBe('Lição de casa');
    expect(fila[0]!.crianca.nome).toBe('Bia');
  });

  it('excluir desativa e some da lista, com registro no histórico', async () => {
    const { f } = await cenario();
    expect((await listarTarefas(f.deps)({ familiaId: 'souza' })).map((t) => t.titulo)).toEqual(['Arrumar a cama', 'Lição de casa']);
    await excluirTarefa(f.deps)({ tarefaId: 'cama', responsavelId: 'ana' });
    expect((await listarTarefas(f.deps)({ familiaId: 'souza', criancaId: 'bia' })).map((t) => t.id)).toEqual(['licao']);
    expect(f.historico.at(-1)?.acao).toBe('excluiu_tarefa');
  });
});

describe('preferências (RN-40 a RN-45)', () => {
  it('a criança troca o tema; os responsáveis não mexem no tema ao salvar acessibilidade', async () => {
    const f = depsFalsas();
    expect((await carregarPreferencias(f.deps)('bia')).temaDoMapa).toBe('classico');
    await escolherTemaDoMapa(f.deps)('bia', 'noite');
    const p = await salvarAcessibilidade(f.deps)('bia', { altoContraste: true, temaDoMapa: 'natal' } as never);
    expect(p.temaDoMapa).toBe('noite');
    expect(p.altoContraste).toBe(true);
  });
});
