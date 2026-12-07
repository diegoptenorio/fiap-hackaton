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

/**
 * Temas do mapa (RN-45): uma imagem de fundo por tema (RT-27), com a proporção da imagem
 * e as vagas dos marcadores daquela imagem.
 *
 * Vagas: % da largura/altura da imagem, no ponto onde a "ponta" do marcador encosta no chão.
 * Um cômodo tem até 2 vagas; com 3 ou mais atividades, o marcador agrupado usa a primeira (RN-10c).
 * Cada tema tem as suas porque as ilustrações não são idênticas (docs/prototipo/mapa).
 * Se trocar uma imagem, remarque as vagas dela.
 */
export const temasDoMapa = {
  classico: {
    nome: 'Clássico',
    imagem: 'mapa-classico.jpg',
    fundo: '#3D5921',
    escuro: false,
    proporcao: 1271 / 1237,
    vagas: {
      quarto: [{ x: 38.6, y: 30.7 }, { x: 58.2, y: 31.5 }],
      banheiro: [{ x: 68.5, y: 37.2 }, { x: 77.9, y: 47.7 }],
      cozinha: [{ x: 37.0, y: 59.8 }, { x: 56.6, y: 45.3 }],
      sala: [{ x: 15.7, y: 46.1 }, { x: 33.8, y: 38.0 }],
      fora: [{ x: 7.1, y: 56.6 }, { x: 33.0, y: 78.4 }],
      escola: [{ x: 82.6, y: 64.7 }],
    },
  },
  noite: {
    nome: 'Noite estrelada',
    imagem: 'mapa-noite.jpg',
    fundo: '#23382B',
    escuro: true,
    proporcao: 1271 / 1238,
    vagas: {
      quarto: [{ x: 38.4, y: 30.9 }, { x: 57.9, y: 31.5 }],
      banheiro: [{ x: 68.1, y: 37.0 }, { x: 77.5, y: 47.3 }],
      cozinha: [{ x: 37.1, y: 59.7 }, { x: 56.5, y: 45.1 }],
      sala: [{ x: 16.0, y: 46.4 }, { x: 33.8, y: 38.1 }],
      fora: [{ x: 7.6, y: 56.8 }, { x: 33.4, y: 78.1 }],
      escola: [{ x: 82.3, y: 64.1 }],
    },
  },
  natal: {
    nome: 'Natal',
    imagem: 'mapa-natal.jpg',
    fundo: '#99A2C9',
    escuro: false,
    proporcao: 1312 / 1199,
    vagas: {
      quarto: [{ x: 38.1, y: 29.2 }, { x: 57.9, y: 33.4 }],
      banheiro: [{ x: 67.1, y: 37.5 }, { x: 76.2, y: 44.2 }],
      cozinha: [{ x: 36.6, y: 57.5 }, { x: 57.9, y: 43.4 }],
      sala: [{ x: 17.5, y: 45.9 }, { x: 34.3, y: 35.0 }],
      fora: [{ x: 9.1, y: 52.5 }, { x: 41.2, y: 72.6 }],
      escola: [{ x: 76.2, y: 62.6 }],
    },
  },
} as const satisfies Record<string, TemaVisualDoMapa>;

export interface VagaNoMapa {
  x: number;
  y: number;
}

export type LocalDoMapa = 'quarto' | 'banheiro' | 'cozinha' | 'sala' | 'fora' | 'escola';

export interface TemaVisualDoMapa {
  nome: string;
  imagem: string;
  fundo: string;
  escuro: boolean;
  proporcao: number;
  vagas: Record<LocalDoMapa, readonly VagaNoMapa[]>;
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
