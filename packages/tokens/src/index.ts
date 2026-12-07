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
  /** Títulos do tema Neon do mapa. */
  neon: 'Chakra Petch',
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

/** Temas do mapa (RN-45): uma imagem de fundo por tema (RT-27). */
export const temasDoMapa = {
  classico: { nome: 'Clássico', imagem: 'mapa-classico.png', fundo: '#AED394', escuro: false },
  neon: { nome: 'Neon', imagem: 'mapa-neon.png', fundo: '#0D0820', escuro: true },
  natal: { nome: 'Natal', imagem: 'mapa-natal.png', fundo: '#E8F0F6', escuro: false },
} as const;

/** Proporção largura/altura das imagens do mapa (todas iguais). */
export const PROPORCAO_DO_MAPA = 390 / 596;

/**
 * Vagas para marcadores em cada cômodo, em % da largura/altura da imagem (RT-27).
 * O ponto é onde a "ponta" do marcador encosta no chão. Um cômodo tem até 2 vagas;
 * com 3 ou mais atividades, o marcador agrupado usa a primeira (RN-10c).
 * Geradas junto com as imagens em docs/prototipo/fonte (função house_svg).
 */
export const VAGAS_NO_MAPA = {
  quarto: [{ x: 38.9, y: 29.0 }, { x: 58.3, y: 28.0 }],
  banheiro: [{ x: 74.0, y: 32.5 }, { x: 87.8, y: 37.7 }],
  cozinha: [{ x: 65.7, y: 43.3 }, { x: 46.3, y: 51.3 }],
  sala: [{ x: 15.8, y: 38.4 }, { x: 40.8, y: 38.8 }],
  fora: [{ x: 19.5, y: 48.6 }, { x: 43.5, y: 60.4 }],
  escola: [{ x: 64.8, y: 58.7 }],
} as const satisfies Record<string, readonly { x: number; y: number }[]>;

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
