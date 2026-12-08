import { describe, expect, it } from 'vitest';
import {
  carregarLoja,
  carregarPedidosDaLoja,
  carregarProgresso,
  concluirTarefa,
  carregarMeuDia,
  pedirTroca,
  salvarTarefa,
} from '../src';
import { depsFalsas } from './fakes';

describe('loja de trocas (RN-15, RN-23, RN-36)', () => {
  it('mostra só experiências ativas, da mais barata, e o pedido aguardando', async () => {
    const f = depsFalsas();
    await f.deps.carteiras.salvar({ criancaId: 'bia', disponivel: 100, reservado: 0 });
    await f.deps.recompensas.salvar({
      id: 'pizza',
      familiaId: 'souza',
      titulo: 'Pizza',
      icone: '🍕',
      custo: 80,
      ativa: true,
    });
    await f.deps.recompensas.salvar({
      id: 'filme',
      familiaId: 'souza',
      titulo: 'Filme',
      icone: '🎬',
      custo: 50,
      ativa: true,
    });
    await f.deps.recompensas.salvar({
      id: 'acampar',
      familiaId: 'souza',
      titulo: 'Acampar',
      icone: '⛺',
      custo: 200,
      ativa: false,
    });
    await pedirTroca(f.deps)({ criancaId: 'bia', recompensaId: 'filme' });

    const loja = await carregarLoja(f.deps)('bia');
    expect(loja.recompensas.map((r) => r.id)).toEqual(['filme', 'pizza']);
    expect(loja.carteira).toMatchObject({ disponivel: 50, reservado: 50 });
    expect(loja.aguardando.map((p) => p.recompensa.titulo)).toEqual(['Filme']);

    const fila = await carregarPedidosDaLoja(f.deps)('souza');
    expect(fila).toHaveLength(1);
    expect(fila[0]!.crianca.nome).toBe('Bia');
  });
});

describe('meu progresso (RN-14, RN-31)', () => {
  it('soma os pontos aguardando confirmação e conta a habilidade só após confirmar', async () => {
    const f = depsFalsas();
    await salvarTarefa(f.deps)(
      {
        id: 'licao',
        familiaId: 'souza',
        criancaId: 'bia',
        titulo: 'Lição',
        icone: '📚',
        categoria: 'estudos',
        local: 'sala',
        etapas: [],
        recorrencia: [0, 1, 2, 3, 4, 5, 6],
        horario: { tipo: 'turno', turno: 'tarde' },
        nivelConfirmacao: 'responsavel',
        pontos: 20,
      },
      'ana',
    );
    const dia = await carregarMeuDia(f.deps)('bia');
    await concluirTarefa(f.deps)({ execucaoId: dia.atividades[0]!.execucao.id });

    const p = await carregarProgresso(f.deps)('bia');
    expect(p.aguardandoConfirmacao).toBe(20);
    expect(p.habilidades.find((h) => h.habilidade === 'estudos')!.progresso.experiencia).toBe(0);
    expect(p.semana).toHaveLength(7);
    expect(p.conquistas).toHaveLength(4);
  });
});
