import { describe, expect, it } from 'vitest';
import { carteiraVazia, creditar, decidirTroca, estornar, faltaPara, reservar, solicitarTroca, type Recompensa } from '../src';

const agora = new Date('2026-12-02T18:20:00Z');
const filme: Recompensa = { id: 'r1', familiaId: 'f1', titulo: 'Escolher o filme', icone: '🎬', custo: 50, ativa: true };

describe('carteira (RN-31, RN-32, RN-35)', () => {
  it('credita e reserva sem ficar negativa', () => {
    const c = creditar(carteiraVazia('bia'), 40);
    expect(() => reservar(c, 50)).toThrow('Faltam 10 pontos');
    expect(faltaPara(c, 50)).toBe(10);
    expect(reservar(c, 30)).toEqual({ criancaId: 'bia', disponivel: 10, reservado: 30 });
  });

  it('rejeita valores inválidos', () => {
    expect(() => creditar(carteiraVazia('bia'), -5)).toThrow();
    expect(() => reservar(carteiraVazia('bia'), 0)).toThrow();
  });

  it('estorno de aprovação desfeita não deixa saldo negativo', () => {
    expect(() => estornar(creditar(carteiraVazia('bia'), 10), 20)).toThrow('já foram usados');
    expect(estornar(creditar(carteiraVazia('bia'), 30), 20).disponivel).toBe(10);
  });
});

describe('troca na loja (RN-15, RN-36)', () => {
  const comSaldo = creditar(carteiraVazia('bia'), 240);

  it('pedir reserva os pontos', () => {
    const r = solicitarTroca('x1', comSaldo, filme, agora);
    expect(r.troca.status).toBe('aguardando');
    expect(r.carteira).toEqual({ criancaId: 'bia', disponivel: 190, reservado: 50 });
  });

  it('aprovar consome a reserva', () => {
    const p = solicitarTroca('x1', comSaldo, filme, agora);
    const r = decidirTroca(p.troca, p.carteira, 'aprovar', 'ana', agora);
    expect(r.troca.status).toBe('aprovada');
    expect(r.carteira).toEqual({ criancaId: 'bia', disponivel: 190, reservado: 0 });
  });

  it('recusar devolve os pontos', () => {
    const p = solicitarTroca('x1', comSaldo, filme, agora);
    const r = decidirTroca(p.troca, p.carteira, 'recusar', 'ana', agora);
    expect(r.troca.status).toBe('recusada');
    expect(r.carteira.disponivel).toBe(240);
  });

  it('não troca recompensa oculta nem decide duas vezes', () => {
    expect(() => solicitarTroca('x1', comSaldo, { ...filme, ativa: false }, agora)).toThrow('não está disponível');
    const p = solicitarTroca('x1', comSaldo, filme, agora);
    const r = decidirTroca(p.troca, p.carteira, 'aprovar', 'ana', agora);
    expect(() => decidirTroca(r.troca, r.carteira, 'recusar', 'ana', agora)).toThrow('já foi decidido');
  });
});
