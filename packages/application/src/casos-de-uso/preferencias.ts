import type { Preferencias, TemaDoMapa } from '@rumo/domain';
import type { Dependencias } from '../portas';

export function carregarPreferencias(d: Pick<Dependencias, 'preferencias'>) {
  return (criancaId: string): Promise<Preferencias> => d.preferencias.daCrianca(criancaId);
}

/** A própria criança escolhe o tema do mapa, a qualquer momento (RN-45). Só o tema muda. */
export function escolherTemaDoMapa(d: Pick<Dependencias, 'preferencias'>) {
  return async (criancaId: string, tema: TemaDoMapa): Promise<Preferencias> => {
    const atual = await d.preferencias.daCrianca(criancaId);
    const nova = { ...atual, temaDoMapa: tema };
    await d.preferencias.salvar(criancaId, nova);
    return nova;
  };
}

/**
 * Os responsáveis ajustam a acessibilidade (RN-40 a RN-44). O tema do mapa
 * não é alterado aqui: ele pertence à criança (RN-45).
 */
export function salvarAcessibilidade(d: Pick<Dependencias, 'preferencias'>) {
  return async (criancaId: string, mudancas: Partial<Omit<Preferencias, 'temaDoMapa'>>): Promise<Preferencias> => {
    const atual = await d.preferencias.daCrianca(criancaId);
    const { temaDoMapa: _ignorado, ...semTema } = mudancas as Partial<Preferencias>;
    const nova = { ...atual, ...semTema };
    await d.preferencias.salvar(criancaId, nova);
    return nova;
  };
}
