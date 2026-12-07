import { ICONES_DE_TAREFA } from './textos';

/**
 * Ícones flat das tarefas. A tarefa guarda o emoji (dado legível e já salvo),
 * e a interface troca pelo desenho correspondente. Emojis sem desenho aparecem como estão.
 * Os desenhos ficam em apps/web/public/icones (SVG) e apps/mobile/assets/icones (PNG).
 */
export const CHAVES_DE_ICONE = [
  'licao', 'escova', 'cama', 'louca', 'roupa', 'planta', 'banho', 'vassoura',
  'leitura', 'mochila', 'pet', 'prova', 'cenoura', 'compras', 'sabonete', 'musica',
] as const;

export type ChaveDeIcone = (typeof CHAVES_DE_ICONE)[number];

const DO_EMOJI: Record<string, ChaveDeIcone> = Object.fromEntries(
  ICONES_DE_TAREFA.map((emoji, i) => [emoji, CHAVES_DE_ICONE[i]!]),
);

/** Nome falado pelo leitor de tela na escolha do ícone. */
export const NOME_DO_ICONE: Record<ChaveDeIcone, string> = {
  licao: 'Lição de casa', escova: 'Escova de dentes', cama: 'Cama', louca: 'Louça',
  roupa: 'Roupa', planta: 'Planta', banho: 'Banho', vassoura: 'Limpeza',
  leitura: 'Leitura', mochila: 'Mochila', pet: 'Animal de estimação', prova: 'Prova',
  cenoura: 'Alimentação', compras: 'Compras', sabonete: 'Higiene', musica: 'Música',
};

/** Desenho do ícone para o emoji guardado na tarefa, ou null se não houver. */
export function chaveDoIcone(icone: string): ChaveDeIcone | null {
  return DO_EMOJI[icone] ?? null;
}
