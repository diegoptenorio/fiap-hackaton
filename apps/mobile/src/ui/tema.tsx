import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { AccessibilityInfo, StyleSheet } from 'react-native';
import { useEffect, useState } from 'react';
import type { Preferencias } from '@rumo/domain';
import { cores, espaco, raio, tipografia, tons, toque, type Cores, type Esquema, type Tons } from '@rumo/tokens';
import { ajustesDasPreferencias } from '@rumo/apresentacao';

/** Nomes registrados no expo-font (app/_layout.tsx). */
export const FONTES_LEXEND = { regular: 'Lexend_400Regular', negrito: 'Lexend_700Bold' } as const;

/** Tokens da interface já com as preferências da criança aplicadas (RN-40 a RN-44, UX-06). */
export interface Tema {
  esquema: Esquema;
  cor: Cores;
  tom: Tons;
  espaco: typeof espaco;
  raio: typeof raio;
  tipo: typeof tipografia;
  toque: typeof toque;
  /** Multiplicador do texto (RN-40); soma com a escala do sistema, que o React Native já aplica. */
  escala: number;
  /** Lexend para leitura facilitada (RN-42), ou null para a fonte do sistema. */
  lexend: boolean;
  simples: boolean;
  animacoes: boolean;
  escuro: boolean;
}

function montarTema(esquema: Esquema, extra: Partial<Tema> = {}): Tema {
  return {
    esquema,
    cor: cores[esquema],
    tom: tons[esquema],
    espaco,
    raio,
    tipo: tipografia,
    toque,
    escala: 1,
    lexend: false,
    simples: false,
    animacoes: true,
    escuro: esquema !== 'claro',
    ...extra,
  };
}

/** Tema padrão: área dos responsáveis e telas sem criança escolhida. */
export const temaPadrao = montarTema('claro');
/** Atalho para telas que não mudam com as preferências (área dos responsáveis). */
export const t = temaPadrao;

const ContextoDoTema = createContext<Tema>(temaPadrao);

/** Aplica as preferências da criança a tudo que estiver dentro (RN-40 a RN-44). */
export function ProvedorDeTema({
  preferencias,
  children,
}: {
  preferencias: Preferencias | null | undefined;
  children: ReactNode;
}) {
  const [movimentoDoSistema, setMovimentoDoSistema] = useState(false);
  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(setMovimentoDoSistema);
    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', setMovimentoDoSistema);
    return () => sub.remove();
  }, []);
  const tema = useMemo(() => {
    if (!preferencias) return temaPadrao;
    const a = ajustesDasPreferencias(preferencias, movimentoDoSistema);
    return montarTema(a.esquema, {
      escala: a.escalaDoTexto,
      lexend: a.leituraFacilitada,
      simples: a.simples,
      animacoes: a.animacoes,
    });
  }, [preferencias, movimentoDoSistema]);
  return <ContextoDoTema.Provider value={tema}>{children}</ContextoDoTema.Provider>;
}

export function useTema(): Tema {
  return useContext(ContextoDoTema);
}

type Estilo = Record<string, unknown>;

/** Aplica escala do texto e fonte de leitura facilitada a um estilo (fontSize, lineHeight, fontWeight). */
export function ajustarTexto<T extends Estilo>(estilo: T, tema: Tema): T {
  if (!('fontSize' in estilo) && !('fontWeight' in estilo)) return estilo;
  const r: Estilo = { ...estilo };
  if (typeof r.fontSize === 'number') r.fontSize = Math.round(r.fontSize * tema.escala);
  if (typeof r.lineHeight === 'number') r.lineHeight = Math.round(r.lineHeight * tema.escala);
  if (tema.lexend) {
    const peso = Number(r.fontWeight ?? 400);
    r.fontFamily = peso >= 600 ? FONTES_LEXEND.negrito : FONTES_LEXEND.regular;
    delete r.fontWeight; // no Android, a fonte própria já carrega o peso
  }
  return r as T;
}

/**
 * Estilos que dependem do tema: `fabrica` recebe o tema e devolve os estilos;
 * o texto ganha a escala e a fonte da criança automaticamente.
 */
export function useEstilos<T extends Record<string, Estilo>>(fabrica: (t: Tema) => T): T {
  const tema = useTema();
  return useMemo(() => {
    const base = fabrica(tema);
    const ajustado = Object.fromEntries(Object.entries(base).map(([k, v]) => [k, ajustarTexto(v, tema)])) as T;
    return StyleSheet.create(ajustado) as T;
  }, [tema, fabrica]);
}
