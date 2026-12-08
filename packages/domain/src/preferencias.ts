/** Preferências de acessibilidade por criança (RN-40 a RN-44) e tema do mapa (RN-45). */
export type NivelDeTexto = 1 | 2 | 3 | 4;
/** Visual do mapa escolhido pela criança; a iluminação (manhã, tarde, noite) vem da hora do aparelho (RN-45). */
export type TemaDoMapa = 'classico' | 'natal';

export interface Preferencias {
  nivelDeTexto: NivelDeTexto;
  altoContraste: boolean;
  temaEscuro: boolean;
  leituraFacilitada: boolean;
  modoSimples: boolean;
  movimentoReduzido: boolean;
  sons: boolean;
  /** Escolhido pela própria criança (RN-45). */
  temaDoMapa: TemaDoMapa;
}

export const PREFERENCIAS_PADRAO: Preferencias = {
  nivelDeTexto: 2,
  altoContraste: false,
  temaEscuro: false,
  leituraFacilitada: false,
  modoSimples: false,
  movimentoReduzido: false,
  sons: true,
  temaDoMapa: 'classico',
};

/** Multiplicador do texto por nível; soma com a escala do sistema (RN-40, RT-20). */
export const ESCALA_DO_TEXTO: Record<NivelDeTexto, number> = { 1: 0.9, 2: 1, 3: 1.15, 4: 1.3 };

/**
 * Com modo simples ou baixo estímulo, "Meu dia" abre na Lista (RN-10d, RN-44).
 * `movimentoReduzidoDoSistema` vem da configuração do aparelho (RT-21).
 */
export function visaoInicialDoDia(p: Preferencias, movimentoReduzidoDoSistema = false): 'mapa' | 'lista' {
  return p.modoSimples || p.movimentoReduzido || movimentoReduzidoDoSistema ? 'lista' : 'mapa';
}

/** Animações ligadas só quando nem o app nem o sistema pedem movimento reduzido (UX-05). */
export function animacoesLigadas(p: Preferencias, movimentoReduzidoDoSistema = false): boolean {
  return !p.movimentoReduzido && !movimentoReduzidoDoSistema;
}
