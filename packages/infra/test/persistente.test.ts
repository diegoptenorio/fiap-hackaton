import { describe, expect, it } from 'vitest';
import { carregarMeuDia, concluirTarefa } from '@rumo/application';
import { armazenamentoEmMemoria, CHAVE_DO_ESTADO, dependenciasLocais, FAMILIA_EXEMPLO } from '../src';
import { desserializar } from '../src/local/persistente';

const BIA = FAMILIA_EXEMPLO.criancas[0].id;
const agora = () => new Date(2026, 11, 2, 7, 30);

describe('dados locais persistentes (Fases 1 e 2)', () => {
  it('começa com os dados de exemplo e grava cada alteração', async () => {
    const arm = armazenamentoEmMemoria();
    const { deps } = await dependenciasLocais(arm, { agora });
    const dia = await carregarMeuDia(deps)(BIA);
    const cama = dia.atividades.find((a) => a.tarefa.titulo === 'Arrumar a cama')!;
    await concluirTarefa(deps)({ execucaoId: cama.execucao.id });
    expect(arm.dados[CHAVE_DO_ESTADO]).toContain('"confirmada"');
  });

  it('ao reabrir, continua de onde parou', async () => {
    const arm = armazenamentoEmMemoria();
    const primeira = await dependenciasLocais(arm, { agora });
    const dia = await carregarMeuDia(primeira.deps)(BIA);
    const cama = dia.atividades.find((a) => a.tarefa.titulo === 'Arrumar a cama')!;
    await concluirTarefa(primeira.deps)({ execucaoId: cama.execucao.id });

    const segunda = await dependenciasLocais(arm, { agora });
    expect((await segunda.deps.carteiras.daCrianca(BIA)).disponivel).toBe(245);
    expect((await segunda.deps.execucoes.porId(cama.execucao.id))?.status).toBe('confirmada');
  });

  it('restaurar volta para o exemplo', async () => {
    const arm = armazenamentoEmMemoria();
    const local = await dependenciasLocais(arm, { agora });
    await local.deps.carteiras.salvar({ criancaId: BIA, disponivel: 1, reservado: 0 });
    await local.restaurarExemplo();
    expect((await local.deps.carteiras.daCrianca(BIA)).disponivel).toBe(240);
  });

  it('dado corrompido recomeça do exemplo', async () => {
    const { deps } = await dependenciasLocais(armazenamentoEmMemoria({ [CHAVE_DO_ESTADO]: '{quebrado' }));
    expect((await deps.criancas.daFamilia(FAMILIA_EXEMPLO.id)).map((c) => c.nome)).toEqual(['Bia', 'Theo']);
  });
});

describe('preferências salvas no aparelho (RN-45)', () => {
  it('tema escolhido continua ao reabrir', async () => {
    const arm = armazenamentoEmMemoria();
    const a = await dependenciasLocais(arm);
    await a.deps.preferencias.salvar(BIA, { ...(await a.deps.preferencias.daCrianca(BIA)), temaDoMapa: 'natal' });
    const b = await dependenciasLocais(arm);
    expect((await b.deps.preferencias.daCrianca(BIA)).temaDoMapa).toBe('natal');
  });

  it('temas antigos (Neon, Noite estrelada) salvos viram Clássico', () => {
    for (const antigo of ['neon', 'noite']) {
      const json = JSON.stringify({ preferencias: [[BIA, { criancaId: BIA, temaDoMapa: antigo }]] });
      expect(desserializar(json).preferencias.get(BIA)?.temaDoMapa).toBe('classico');
    }
  });
});
