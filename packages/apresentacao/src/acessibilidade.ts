import { animacoesLigadas, ESCALA_DO_TEXTO, type Preferencias } from '@rumo/domain';
import type { Esquema } from '@rumo/tokens';

/**
 * O que as preferências da criança mudam na interface (RN-40 a RN-44), igual na web e no mobile.
 * Alto contraste vence o tema escuro (é o mais legível). Movimento reduzido do sistema também vale (RT-21).
 */
export interface AjustesDeInterface {
  esquema: Esquema;
  escalaDoTexto: number;
  leituraFacilitada: boolean;
  simples: boolean;
  animacoes: boolean;
  sons: boolean;
}

export function ajustesDasPreferencias(p: Preferencias, movimentoReduzidoDoSistema = false): AjustesDeInterface {
  return {
    esquema: p.altoContraste ? 'altoContraste' : p.temaEscuro ? 'escuro' : 'claro',
    escalaDoTexto: ESCALA_DO_TEXTO[p.nivelDeTexto],
    leituraFacilitada: p.leituraFacilitada,
    simples: p.modoSimples,
    animacoes: animacoesLigadas(p, movimentoReduzidoDoSistema),
    sons: p.sons,
  };
}
