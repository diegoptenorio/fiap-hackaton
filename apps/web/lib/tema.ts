import { cores, fontes, raio, toque, type Esquema } from '@rumo/tokens';
import type { CSSProperties } from 'react';

/** Converte os tokens em variáveis CSS (UX-06: os mesmos valores do mobile). */
export function variaveisCss(esquema: Esquema = 'claro'): CSSProperties {
  const c = cores[esquema];
  return {
    '--cor-fundo': c.fundo,
    '--cor-superficie': c.superficie,
    '--cor-superficie-2': c.superficie2,
    '--cor-texto': c.texto,
    '--cor-texto-suave': c.textoSuave,
    '--cor-primaria': c.primaria,
    '--cor-sobre-primaria': c.sobrePrimaria,
    '--cor-destaque': c.destaque,
    '--cor-sucesso': c.sucesso,
    '--cor-escola': c.escola,
    '--cor-hora': c.horaMarcada,
    '--cor-linha': c.linha,
    '--raio-m': `${raio.m}px`,
    '--raio-l': `${raio.l}px`,
    '--toque-minimo': `${toque.minimo}px`,
    '--fonte-titulo': `'${fontes.titulo}', system-ui, sans-serif`,
    '--fonte-texto': `'${fontes.texto}', system-ui, sans-serif`,
  } as CSSProperties;
}
