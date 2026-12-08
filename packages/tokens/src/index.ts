/**
 * Design tokens do Rumo, os mesmos do protótipo (docs/produto/diretrizes-ux-acessibilidade.md).
 * Web (CSS variables) e mobile (StyleSheet) leem daqui: coerência garantida (UX-06).
 */

export interface Cores {
  fundo: string;
  superficie: string;
  superficie2: string;
  texto: string;
  textoSuave: string;
  primaria: string;
  sobrePrimaria: string;
  destaque: string;
  sobreDestaque: string;
  sucesso: string;
  aguardando: string;
  escola: string;
  horaMarcada: string;
  linha: string;
  perigo: string;
}

export type Esquema = 'claro' | 'escuro' | 'altoContraste';

export const cores: Record<Esquema, Cores> = {
  claro: {
    fundo: '#EEF2F7',
    superficie: '#FFFFFF',
    superficie2: '#F1F4F9',
    texto: '#1C2440',
    textoSuave: '#56607E',
    primaria: '#3456D9',
    sobrePrimaria: '#FFFFFF',
    destaque: '#FFB020',
    sobreDestaque: '#1C2440',
    sucesso: '#12805F',
    aguardando: '#B45309',
    escola: '#7247D1',
    horaMarcada: '#0E7490',
    linha: '#DCE2EC',
    perigo: '#B4233F',
  },
  escuro: {
    fundo: '#131A2D',
    superficie: '#1E2640',
    superficie2: '#27304F',
    texto: '#F1F4FF',
    textoSuave: '#B9C2E2',
    primaria: '#86A6FF',
    sobrePrimaria: '#0E1430',
    destaque: '#FFB020',
    sobreDestaque: '#1C2440',
    sucesso: '#5BE0B3',
    aguardando: '#FBBF24',
    escola: '#C3A6FF',
    horaMarcada: '#67E8F9',
    linha: '#34406A',
    perigo: '#FF8FA3',
  },
  altoContraste: {
    fundo: '#000000',
    superficie: '#000000',
    superficie2: '#111111',
    texto: '#FFFFFF',
    textoSuave: '#FFFFFF',
    primaria: '#FFE600',
    sobrePrimaria: '#000000',
    destaque: '#FFE600',
    sobreDestaque: '#000000',
    sucesso: '#7DFF9A',
    aguardando: '#FFE600',
    escola: '#FFFFFF',
    horaMarcada: '#7DF9FF',
    linha: '#FFFFFF',
    perigo: '#FF8FA3',
  },
};

export const fontes = {
  titulo: 'Sora',
  texto: 'Atkinson Hyperlegible',
  /** Leitura facilitada / dislexia (RN-42). */
  leituraFacilitada: 'Lexend',
} as const;

/** Tamanhos base em px (nível de texto 2). Multiplique por ESCALA_DO_TEXTO do domínio (RN-40). */
export const tipografia = {
  legenda: 13,
  corpo: 16,
  corpoGrande: 17,
  subtitulo: 20,
  titulo: 26,
  tituloGrande: 32,
  numero: 60,
} as const;

export const espaco = { xs: 4, s: 8, m: 12, l: 16, xl: 24, xxl: 32 } as const;

export const raio = { s: 10, m: 14, l: 18, xl: 24, pilula: 999 } as const;

/** Alvo de toque mínimo (UX-02) e altura dos botões principais. */
export const toque = { minimo: 44, botao: 54, botaoCrianca: 56 } as const;

/** Durações em ms. Com movimento reduzido, use 0 (UX-05). */
export const movimento = { rapido: 120, normal: 220, lento: 400 } as const;

export function duracao(ms: number, animacoesLigadas: boolean): number {
  return animacoesLigadas ? ms : 0;
}

/** Turnos do dia (mesmos do domínio): a hora do aparelho escolhe a iluminação do mapa. */
export type TurnoDoMapa = 'manha' | 'tarde' | 'noite';

export type LocalDoMapa = 'quarto' | 'banheiro' | 'cozinha' | 'sala' | 'fora' | 'escola';

export interface VagaNoMapa {
  x: number;
  y: number;
}

/** Uma ilustração do mapa: imagem, cor das sobras, proporção, ponto central da casa e vagas dos marcadores. */
export interface CenarioDoMapa {
  imagem: string;
  fundo: string;
  /** Imagem escura: marcadores em tom quente para contrastar. */
  escuro: boolean;
  proporcao: number;
  /** Altura (% da imagem) do centro da casa: quando a imagem sobra na vertical, é esse ponto que fica no meio da tela. */
  foco: number;
  /**
   * % da largura/altura da imagem, no ponto onde a "ponta" do marcador encosta no chão.
   * Um cômodo tem até 2 vagas; com 3 ou mais atividades, o marcador agrupado usa a primeira (RN-10c).
   */
  vagas: Record<LocalDoMapa, readonly VagaNoMapa[]>;
}

export interface TemaVisualDoMapa {
  nome: string;
  /** Uma ilustração por turno (RN-45): manhã, tarde e noite, pela hora do aparelho (RN-10a). */
  turnos: Record<TurnoDoMapa, CenarioDoMapa>;
}

const CLASSICO_DIA: CenarioDoMapa = {
  imagem: 'mapa-classico.jpg',
  fundo: '#3D6B1E',
  escuro: false,
  proporcao: 1024 / 1536,
  foco: 52,
  vagas: {
    quarto: [{ x: 39.1, y: 39.1 }, { x: 64.5, y: 40.4 }],
    banheiro: [{ x: 65.4, y: 44.3 }, { x: 78.1, y: 47.5 }],
    cozinha: [{ x: 41.0, y: 51.4 }, { x: 43.0, y: 61.2 }],
    sala: [{ x: 17.6, y: 49.5 }, { x: 32.2, y: 42.3 }],
    fora: [{ x: 5.9, y: 54.0 }, { x: 35.2, y: 68.4 }],
    escola: [{ x: 85.9, y: 58.6 }],
  },
};

const CLASSICO_NOITE: CenarioDoMapa = {
  imagem: 'mapa-classico-noite.jpg',
  fundo: '#0F1E22',
  escuro: true,
  proporcao: 1024 / 1536,
  foco: 53,
  vagas: {
    quarto: [{ x: 40.2, y: 39.4 }, { x: 66.2, y: 40.8 }],
    banheiro: [{ x: 67.3, y: 44.7 }, { x: 80.3, y: 48.1 }],
    cozinha: [{ x: 42.2, y: 52.1 }, { x: 44.1, y: 62.1 }],
    sala: [{ x: 18.2, y: 50.1 }, { x: 33.2, y: 42.7 }],
    fora: [{ x: 6.1, y: 54.8 }, { x: 36.1, y: 69.5 }],
    escola: [{ x: 88.3, y: 59.4 }],
  },
};

const NATAL: CenarioDoMapa = {
  imagem: 'mapa-natal.jpg',
  fundo: '#B9C0DD',
  escuro: false,
  proporcao: 1024 / 1536,
  foco: 50,
  vagas: {
    quarto: [{ x: 39.7, y: 35.2 }, { x: 66.0, y: 36.8 }],
    banheiro: [{ x: 67.0, y: 40.9 }, { x: 80.1, y: 44.3 }],
    cozinha: [{ x: 41.5, y: 48.0 }, { x: 43.3, y: 58.2 }],
    sala: [{ x: 17.2, y: 45.8 }, { x: 32.5, y: 38.5 }],
    fora: [{ x: 4.9, y: 50.4 }, { x: 28.3, y: 69.3 }],
    escola: [{ x: 87.9, y: 55.9 }],
  },
};

/**
 * Temas do mapa (RN-45), escolhidos pela criança; cada um com uma ilustração por turno (RT-27).
 * Cada ilustração tem as suas vagas, porque as imagens não são idênticas (docs/prototipo/mapa).
 * Turnos sem ilustração própria ainda reaproveitam a mais próxima. Ao trocar uma imagem, remarque as vagas dela.
 */
export const temasDoMapa = {
  classico: { nome: 'Clássico', turnos: { manha: CLASSICO_DIA, tarde: CLASSICO_DIA, noite: CLASSICO_NOITE } },
  natal: { nome: 'Natal', turnos: { manha: NATAL, tarde: NATAL, noite: NATAL } },
} as const satisfies Record<string, TemaVisualDoMapa>;

export type TemaVisual = keyof typeof temasDoMapa;

/** Ilustração do tema para o turno atual. */
export function cenarioDoMapa(tema: TemaVisual, turno: TurnoDoMapa): CenarioDoMapa {
  return temasDoMapa[tema].turnos[turno];
}

/** Contraste WCAG entre duas cores hex (#RRGGBB). */
export function contraste(a: string, b: string): number {
  const lum = (hex: string) => {
    const [r, g, bl] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) =>
      c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4,
    ) as [number, number, number];
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m) as [number, number];
  return (x + 0.05) / (y + 0.05);
}
