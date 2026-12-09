import { describe, expect, it } from 'vitest';
import {
  carregarMeuDia,
  carregarPainelDaSemana,
  listarAgenda,
  pedirAjudaNaTarefa,
  removerEventoEscolar,
  salvarEventoEscolar,
  salvarTarefa,
  sincronizarFiapSchool,
} from '../src';
import { depsFalsas } from './fakes';

describe('agenda escolar (RN-26)', () => {
  it('sincroniza a FIAP School sem duplicar, cadastra e remove à mão', async () => {
    const f = depsFalsas();
    await sincronizarFiapSchool(f.deps)('souza');
    const r = await sincronizarFiapSchool(f.deps)('souza');
    expect(r.quantidade).toBe(2);
    expect(await listarAgenda(f.deps)('souza')).toHaveLength(2);

    const ev = await salvarEventoEscolar(f.deps)(
      {
        id: 'feira',
        familiaId: 'souza',
        criancaId: 'bia',
        tipo: 'evento',
        titulo: 'Feira',
        data: '2026-12-20',
        origem: 'manual',
      },
      'ana',
    );
    expect((await listarAgenda(f.deps)('souza')).map((x) => x.evento.titulo).at(-1)).toBe('Feira');
    await removerEventoEscolar(f.deps)(ev, 'ana');
    expect(await listarAgenda(f.deps)('souza')).toHaveLength(2);
  });
});

describe('painel da semana (RN-20)', () => {
  it('destaca o pedido de ajuda de hoje e traz a semana por filho', async () => {
    const f = depsFalsas();
    await salvarTarefa(f.deps)(
      {
        id: 'dentes',
        familiaId: 'souza',
        criancaId: 'bia',
        titulo: 'Escovar',
        icone: '🪥',
        categoria: 'autocuidado',
        local: 'banheiro',
        etapas: ['a', 'b'],
        recorrencia: [0, 1, 2, 3, 4, 5, 6],
        horario: { tipo: 'turno', turno: 'tarde' },
        nivelConfirmacao: 'responsavel',
        pontos: 10,
      },
      'ana',
    );
    const dia = await carregarMeuDia(f.deps)('bia');
    await pedirAjudaNaTarefa(f.deps)(dia.atividades[0]!.execucao.id);

    const p = await carregarPainelDaSemana(f.deps)('souza');
    expect(p.ajudas.map((a) => a.tarefa.titulo)).toEqual(['Escovar']);
    expect(p.criancas[0]!.semana.dias).toHaveLength(7);
    expect(p.criancas[0]!.semana.pendentes).toBe(7);
  });
});
