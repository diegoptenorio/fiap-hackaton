import { describe, expect, it } from 'vitest';
import { criarConvite, criarCrianca, ErroDeDominio } from '../src';

describe('família (RN-03, RN-05, RN-25)', () => {
  const base = { id: 'bia', familiaId: 'f', nome: ' Bia ', cor: '#3456D9' };
  it('valida e limpa o cadastro do filho', () => {
    expect(criarCrianca({ ...base, turma: ' 5º ano B ', escola: '' })).toEqual({
      id: 'bia',
      familiaId: 'f',
      nome: 'Bia',
      cor: '#3456D9',
      turma: '5º ano B',
    });
    expect(() => criarCrianca({ ...base, nome: ' ' })).toThrow(ErroDeDominio);
    expect(() => criarCrianca({ ...base, cor: 'azul' })).toThrow(ErroDeDominio);
    expect(() => criarCrianca({ ...base, nascimento: '2030-01-01' }, new Date(2026, 11, 9))).toThrow(ErroDeDominio);
  });

  it('convite exige e-mail válido e normaliza', () => {
    const c = criarConvite({ id: 'c', familiaId: 'f', email: ' Vovo@Email.com ', criadoPor: 'ana', criadoEm: 'x' });
    expect(c.email).toBe('vovo@email.com');
    expect(() => criarConvite({ id: 'c', familiaId: 'f', email: 'vovo', criadoPor: 'ana', criadoEm: 'x' })).toThrow(
      ErroDeDominio,
    );
  });
});
