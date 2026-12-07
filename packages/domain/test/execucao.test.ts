import { describe, expect, it } from 'vitest';
import { concluir, concluirEtapa, confirmar, desfazerConfirmacao, novaExecucao, pedirAjuda } from '../src';
import { tarefa } from './fabrica';

const agora = new Date('2026-12-02T18:20:00Z');

describe('concluir tarefa (RN-28, RN-31)', () => {
  it('confirmação automática credita na hora', () => {
    const t = tarefa({ nivelConfirmacao: 'automatica', pontos: 5 });
    const r = concluir(t, novaExecucao('e1', t, '2026-12-02'), { agora });
    expect(r.execucao.status).toBe('confirmada');
    expect(r.execucao.confirmadaPor).toBe('automatica');
    expect(r.pontosACreditar).toBe(5);
  });

  it('confirmação do responsável vai para a fila sem creditar', () => {
    const t = tarefa();
    const r = concluir(t, novaExecucao('e1', t, '2026-12-02'), { agora });
    expect(r.execucao.status).toBe('aguardando');
    expect(r.pontosACreditar).toBe(0);
    expect(r.execucao.etapasConcluidas).toBe(4);
  });

  it('com foto exige a foto', () => {
    const t = tarefa({ nivelConfirmacao: 'foto' });
    const ex = novaExecucao('e1', t, '2026-12-02');
    expect(() => concluir(t, ex, { agora })).toThrow('foto');
    expect(concluir(t, ex, { agora, fotoUrl: 'f.jpg' }).execucao.fotoUrl).toBe('f.jpg');
  });

  it('"Eu escolho" exige uma das 3 opções (RN-12)', () => {
    const t = tarefa({ euEscolho: { modo: 'opcoes', opcoes: ['A', 'B', 'C'] } });
    const ex = novaExecucao('e1', t, '2026-12-02');
    expect(() => concluir(t, ex, { agora, opcaoEscolhida: 'Z' })).toThrow('3 opções');
    expect(concluir(t, ex, { agora, opcaoEscolhida: 'B' }).execucao.opcaoEscolhida).toBe('B');
  });

  it('não conclui duas vezes', () => {
    const t = tarefa();
    const { execucao } = concluir(t, novaExecucao('e1', t, '2026-12-02'), { agora });
    expect(() => concluir(t, execucao, { agora })).toThrow('já foi concluída');
  });
});

describe('aprovação (RN-21)', () => {
  const t = tarefa({ pontos: 20 });
  const aguardando = concluir(t, novaExecucao('e1', t, '2026-12-02'), { agora }).execucao;

  it('responsável confirma e os pontos são creditados', () => {
    const r = confirmar(aguardando, 'ana', agora);
    expect(r.execucao.status).toBe('confirmada');
    expect(r.execucao.confirmadaPor).toBe('ana');
    expect(r.pontosACreditar).toBe(20);
  });

  it('só aprova o que está aguardando', () => {
    expect(() => confirmar(novaExecucao('e2', t, '2026-12-02'), 'ana', agora)).toThrow('aguardando');
  });

  it('desfazer volta para a fila e indica o estorno', () => {
    const confirmada = confirmar(aguardando, 'ana', agora).execucao;
    const r = desfazerConfirmacao(confirmada);
    expect(r.execucao.status).toBe('aguardando');
    expect(r.execucao.confirmadaPor).toBeUndefined();
    expect(r.pontosAEstornar).toBe(20);
  });

  it('não desfaz confirmação automática', () => {
    const auto = tarefa({ nivelConfirmacao: 'automatica' });
    const ex = concluir(auto, novaExecucao('e3', auto, '2026-12-02'), { agora }).execucao;
    expect(() => desfazerConfirmacao(ex)).toThrow();
  });
});

describe('tarefa guiada e ajuda', () => {
  it('avança etapas sem passar do total (RN-11)', () => {
    const t = tarefa({ etapas: ['a', 'b'] });
    let ex = novaExecucao('e1', t, '2026-12-02');
    ex = concluirEtapa(t, concluirEtapa(t, concluirEtapa(t, ex)));
    expect(ex.etapasConcluidas).toBe(2);
  });

  it('pedir ajuda não mexe em pontos nem status (RN-16)', () => {
    const t = tarefa();
    const ex = novaExecucao('e1', t, '2026-12-02');
    const depois = pedirAjuda(ex);
    expect(depois.pedidosDeAjuda).toBe(1);
    expect(depois.pontos).toBe(ex.pontos);
    expect(depois.status).toBe('pendente');
  });
});
