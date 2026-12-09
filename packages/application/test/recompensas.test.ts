import { describe, expect, it } from 'vitest';
import { ErroDeDominio } from '@rumo/domain';
import { carregarLoja, listarRecompensas, salvarRecompensa } from '../src';
import { depsFalsas } from './fakes';

describe('recompensas da família (RN-23)', () => {
  it('cadastra, oculta da loja e continua listada para os responsáveis', async () => {
    const f = depsFalsas();
    const salvar = salvarRecompensa(f.deps);
    const r = await salvar({ id: 'sorvete', familiaId: 'souza', titulo: '  Sorvete  ', icone: '🍦', custo: 60 }, 'ana');
    expect(r.titulo).toBe('Sorvete');
    expect(r.ativa).toBe(true);
    await salvar({ ...r, ativa: false }, 'ana');

    expect((await carregarLoja(f.deps)('bia')).recompensas).toHaveLength(0);
    expect((await listarRecompensas(f.deps)('souza')).map((x) => x.ativa)).toEqual([false]);
    expect(f.historico.at(-1)?.descricao).toBe('Sorvete (oculta)');
  });

  it('recusa nome vazio e custo fora do limite', async () => {
    const f = depsFalsas();
    const salvar = salvarRecompensa(f.deps);
    await expect(salvar({ id: 'x', familiaId: 'souza', titulo: ' ', icone: '🍦', custo: 10 }, 'ana')).rejects.toThrow(
      ErroDeDominio,
    );
    await expect(salvar({ id: 'x', familiaId: 'souza', titulo: 'A', icone: '🍦', custo: 0 }, 'ana')).rejects.toThrow(
      ErroDeDominio,
    );
  });
});
