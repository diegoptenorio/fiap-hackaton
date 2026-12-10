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

/** Tons de fundo para selos, destaques e seleções, em cada esquema (o texto por cima usa a cor cheia). */
export interface Tons {
  primaria: string;
  sucesso: string;
  destaque: string;
  aguardando: string;
  hora: string;
  escola: string;
}

export const tons: Record<Esquema, Tons> = {
  claro: {
    primaria: '#EEF2FD',
    sucesso: '#E3F4EE',
    destaque: '#FFF0CC',
    aguardando: '#FFF1D6',
    hora: '#E0F2F5',
    escola: '#EEE8FA',
  },
  escuro: {
    primaria: '#26335E',
    sucesso: '#163D35',
    destaque: '#3D3218',
    aguardando: '#3D3218',
    hora: '#163A44',
    escola: '#2E2752',
  },
  altoContraste: {
    primaria: '#1A1A1A',
    sucesso: '#1A1A1A',
    destaque: '#1A1A1A',
    aguardando: '#1A1A1A',
    hora: '#1A1A1A',
    escola: '#1A1A1A',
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

const CLASSICO_MANHA: CenarioDoMapa = {
  imagem: 'mapa-classico-manha.jpg',
  fundo: '#3C6014',
  escuro: false,
  proporcao: 1024 / 1535,
  foco: 52,
  vagas: {
    quarto: [
      { x: 39.1, y: 38.7 },
      { x: 64.7, y: 40.0 },
    ],
    banheiro: [
      { x: 65.7, y: 43.9 },
      { x: 78.5, y: 47.1 },
    ],
    cozinha: [
      { x: 41.0, y: 51.1 },
      { x: 43.0, y: 61.0 },
    ],
    sala: [
      { x: 17.3, y: 49.2 },
      { x: 32.1, y: 41.9 },
    ],
    fora: [
      { x: 5.5, y: 53.8 },
      { x: 35.2, y: 68.3 },
    ],
    escola: [{ x: 86.4, y: 58.4 }],
  },
};

const CLASSICO_TARDE: CenarioDoMapa = {
  imagem: 'mapa-classico-tarde.jpg',
  fundo: '#394513',
  escuro: false,
  proporcao: 1024 / 1535,
  foco: 52,
  vagas: {
    quarto: [
      { x: 39.0, y: 39.0 },
      { x: 64.5, y: 40.3 },
    ],
    banheiro: [
      { x: 65.4, y: 44.2 },
      { x: 78.2, y: 47.4 },
    ],
    cozinha: [
      { x: 41.0, y: 51.4 },
      { x: 43.0, y: 61.2 },
    ],
    sala: [
      { x: 17.5, y: 49.5 },
      { x: 32.1, y: 42.2 },
    ],
    fora: [
      { x: 5.7, y: 54.0 },
      { x: 35.2, y: 68.5 },
    ],
    escola: [{ x: 86.1, y: 58.6 }],
  },
};

const CLASSICO_NOITE: CenarioDoMapa = {
  imagem: 'mapa-classico-noite.jpg',
  fundo: '#18301A',
  escuro: true,
  proporcao: 1024 / 1536,
  foco: 53,
  vagas: {
    quarto: [
      { x: 39.7, y: 39.4 },
      { x: 66.0, y: 40.6 },
    ],
    banheiro: [
      { x: 67.0, y: 44.6 },
      { x: 80.2, y: 47.9 },
    ],
    cozinha: [
      { x: 41.8, y: 52.1 },
      { x: 44.0, y: 62.3 },
    ],
    sala: [
      { x: 17.5, y: 50.3 },
      { x: 32.6, y: 42.8 },
    ],
    fora: [
      { x: 5.5, y: 55.0 },
      { x: 36.0, y: 69.8 },
    ],
    escola: [{ x: 88.4, y: 59.4 }],
  },
};

const NATAL_MANHA: CenarioDoMapa = {
  imagem: 'mapa-natal-manha.jpg',
  fundo: '#E4E9F4',
  escuro: false,
  proporcao: 1024 / 1535,
  foco: 47,
  vagas: {
    quarto: [
      { x: 39.8, y: 32.1 },
      { x: 66.0, y: 33.7 },
    ],
    banheiro: [
      { x: 67.0, y: 37.8 },
      { x: 80.1, y: 41.1 },
    ],
    cozinha: [
      { x: 41.6, y: 44.9 },
      { x: 43.4, y: 55.1 },
    ],
    sala: [
      { x: 17.3, y: 42.7 },
      { x: 32.6, y: 35.4 },
    ],
    fora: [
      { x: 5.1, y: 47.3 },
      { x: 28.5, y: 66.1 },
    ],
    escola: [{ x: 87.9, y: 52.7 }],
  },
};

const NATAL_TARDE: CenarioDoMapa = {
  imagem: 'mapa-natal-tarde.jpg',
  fundo: '#F1E6DE',
  escuro: false,
  proporcao: 1024 / 1536,
  foco: 50,
  vagas: {
    quarto: [
      { x: 39.8, y: 35.3 },
      { x: 66.2, y: 37.0 },
    ],
    banheiro: [
      { x: 67.2, y: 41.1 },
      { x: 80.4, y: 44.6 },
    ],
    cozinha: [
      { x: 41.5, y: 48.2 },
      { x: 43.3, y: 58.5 },
    ],
    sala: [
      { x: 17.1, y: 46.0 },
      { x: 32.5, y: 38.6 },
    ],
    fora: [
      { x: 4.7, y: 50.6 },
      { x: 28.2, y: 69.6 },
    ],
    escola: [{ x: 88.1, y: 56.2 }],
  },
};

const NATAL_NOITE: CenarioDoMapa = {
  imagem: 'mapa-natal-noite.jpg',
  fundo: '#B9C0DD',
  escuro: false,
  proporcao: 1024 / 1536,
  foco: 50,
  vagas: {
    quarto: [
      { x: 39.7, y: 35.2 },
      { x: 66.0, y: 36.8 },
    ],
    banheiro: [
      { x: 67.0, y: 40.9 },
      { x: 80.1, y: 44.3 },
    ],
    cozinha: [
      { x: 41.5, y: 48.0 },
      { x: 43.3, y: 58.2 },
    ],
    sala: [
      { x: 17.2, y: 45.8 },
      { x: 32.5, y: 38.5 },
    ],
    fora: [
      { x: 4.9, y: 50.4 },
      { x: 28.3, y: 69.3 },
    ],
    escola: [{ x: 87.9, y: 55.9 }],
  },
};

/**
 * Temas do mapa (RN-45), escolhidos pela criança; cada um com uma ilustração por turno (RT-27).
 * Cada ilustração tem as suas vagas, porque as imagens não são idênticas (docs/prototipo/mapa).
 * Ao trocar uma imagem, remarque as vagas dela.
 */
export const temasDoMapa = {
  classico: { nome: 'Clássico', turnos: { manha: CLASSICO_MANHA, tarde: CLASSICO_TARDE, noite: CLASSICO_NOITE } },
  natal: { nome: 'Natal', turnos: { manha: NATAL_MANHA, tarde: NATAL_TARDE, noite: NATAL_NOITE } },
} as const satisfies Record<string, TemaVisualDoMapa>;

export type TemaVisual = keyof typeof temasDoMapa;

/** Ilustração do tema para o turno atual. */
export function cenarioDoMapa(tema: TemaVisual, turno: TurnoDoMapa): CenarioDoMapa {
  return temasDoMapa[tema].turnos[turno];
}

/** Contraste WCAG entre duas cores hex (#RRGGBB). */
export function contraste(a: string, b: string): number {
  const lum = (hex: string) => {
    const [r, g, bl] = [1, 3, 5]
      .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
      .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)) as [number, number, number];
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m) as [number, number];
  return (x + 0.05) / (y + 0.05);
}
