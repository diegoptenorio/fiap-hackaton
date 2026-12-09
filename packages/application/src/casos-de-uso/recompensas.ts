import { criarRecompensa, type Recompensa } from '@rumo/domain';
import type { Dependencias } from '../portas';

/** Experiências da família para os responsáveis, inclusive as ocultas da loja (RN-23). */
export function listarRecompensas(d: Pick<Dependencias, 'recompensas'>) {
  return async (familiaId: string): Promise<Recompensa[]> =>
    (await d.recompensas.daFamilia(familiaId)).sort(
      (a, b) => Number(b.ativa) - Number(a.ativa) || a.custo - b.custo || a.titulo.localeCompare(b.titulo),
    );
}

/** Cria ou edita uma experiência; ocultar da loja é salvar com `ativa: false` (RN-23). Fica no histórico (RN-24). */
export function salvarRecompensa(d: Pick<Dependencias, 'recompensas' | 'historico' | 'relogio'>) {
  return async (dados: Omit<Recompensa, 'ativa'> & { ativa?: boolean }, responsavelId: string): Promise<Recompensa> => {
    const recompensa = criarRecompensa(dados);
    await d.recompensas.salvar(recompensa);
    await d.historico.registrar({
      familiaId: recompensa.familiaId,
      responsavelId,
      acao: 'salvou_recompensa',
      alvoId: recompensa.id,
      descricao: `${recompensa.titulo}${recompensa.ativa ? '' : ' (oculta)'}`,
      em: d.relogio.agora().toISOString(),
    });
    return recompensa;
  };
}
