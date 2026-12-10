import { cores, fontes, raio, tons, toque, type Esquema } from '@rumo/tokens';
import type { CSSProperties } from 'react';

/** Converte os tokens em variáveis CSS (UX-06: os mesmos valores do mobile). */
export function variaveisCss(
  esquema: Esquema = 'claro',
  opcoes: { leituraFacilitada?: boolean; escala?: number } = {},
): CSSProperties {
  const c = cores[esquema];
  const tom = tons[esquema];
  const texto = opcoes.leituraFacilitada
    ? `'${fontes.leituraFacilitada}', system-ui, sans-serif`
    : `'${fontes.texto}', system-ui, sans-serif`;
  const titulo = opcoes.leituraFacilitada ? texto : `'${fontes.titulo}', system-ui, sans-serif`;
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
    '--fonte-titulo': titulo,
    '--fonte-texto': texto,
    '--tom-primaria': tom.primaria,
    '--tom-sucesso': tom.sucesso,
    '--tom-destaque': tom.destaque,
    '--tom-aguardando': tom.aguardando,
    '--tom-hora': tom.hora,
    '--tom-escola': tom.escola,
    '--escala-do-texto': opcoes.escala ?? 1,
  } as CSSProperties;
}
