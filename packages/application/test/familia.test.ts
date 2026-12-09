import { describe, expect, it } from 'vitest';
import { carregarFamilia, convidarResponsavel, listarHistorico, salvarCrianca } from '../src';
import { depsFalsas } from './fakes';

describe('família (RN-04, RN-05, RN-24, RN-25)', () => {
  it('cadastra filho, convida responsável e registra no histórico com o autor', async () => {
    const f = depsFalsas();
    await salvarCrianca(f.deps)(
      { id: 'theo', familiaId: 'souza', nome: 'Theo', cor: '#12805F', turma: '9º ano A' },
      'ana',
    );
    await convidarResponsavel(f.deps)({ familiaId: 'souza', email: 'Vovo@Email.com', responsavelId: 'carlos' });

    const fam = await carregarFamilia(f.deps)('souza');
    expect(fam.criancas.map((c) => c.nome)).toEqual(['Bia', 'Theo']);
    expect(fam.convitesPendentes.map((c) => c.email)).toEqual(['vovo@email.com']);

    const h = await listarHistorico(f.deps)('souza');
    expect(h.map((r) => [r.autor, r.acao])).toEqual([
      ['Ana', 'salvou_crianca'],
      ['Carlos', 'convidou_responsavel'],
    ]);
  });

  it('não convida quem já está na família nem repete convite', async () => {
    const f = depsFalsas();
    const convidar = convidarResponsavel(f.deps);
    await expect(convidar({ familiaId: 'souza', email: 'ana@email.com', responsavelId: 'carlos' })).rejects.toThrow(
      'já faz parte',
    );
    await convidar({ familiaId: 'souza', email: 'vovo@email.com', responsavelId: 'carlos' });
    await expect(convidar({ familiaId: 'souza', email: 'vovo@email.com', responsavelId: 'ana' })).rejects.toThrow(
      'Já existe',
    );
  });
});
