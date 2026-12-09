import type { Dependencias } from '@rumo/application';
import { dependenciasEmMemoria, estadoVazio, type EstadoEmMemoria } from '../memoria/dependencias';
import { estadoDeExemplo } from '../memoria/dados-de-exemplo';

/**
 * Onde gravar: localStorage na web, AsyncStorage no mobile.
 * Os apps passam um objeto com estas duas funções.
 */
export interface Armazenamento {
  ler(chave: string): Promise<string | null>;
  gravar(chave: string, valor: string): Promise<void>;
}

export const CHAVE_DO_ESTADO = 'rumo:estado:v1';

type Serializado = {
  [K in keyof EstadoEmMemoria]: EstadoEmMemoria[K] extends Map<string, infer V> ? [string, V][] : EstadoEmMemoria[K];
};

export function serializar(e: EstadoEmMemoria): string {
  const s: Serializado = {
    criancas: [...e.criancas],
    tarefas: [...e.tarefas],
    execucoes: [...e.execucoes],
    carteiras: [...e.carteiras],
    recompensas: [...e.recompensas],
    trocas: [...e.trocas],
    preferencias: [...e.preferencias],
    eventos: [...e.eventos],
    responsaveis: [...e.responsaveis],
    convites: [...e.convites],
    historico: e.historico,
  };
  return JSON.stringify(s);
}

export function desserializar(json: string): EstadoEmMemoria {
  const s = JSON.parse(json) as Partial<Serializado>;
  const vazio = estadoVazio();
  return {
    criancas: new Map(s.criancas ?? vazio.criancas),
    tarefas: new Map(s.tarefas ?? vazio.tarefas),
    execucoes: new Map(s.execucoes ?? vazio.execucoes),
    carteiras: new Map(s.carteiras ?? vazio.carteiras),
    recompensas: new Map(s.recompensas ?? vazio.recompensas),
    trocas: new Map(s.trocas ?? vazio.trocas),
    // Neon e Noite estrelada deixaram de ser temas (a noite agora vem da hora do aparelho): viram Clássico.
    preferencias: new Map(
      (s.preferencias ?? []).map(
        ([id, p]) =>
          [
            id,
            ['neon', 'noite'].includes(p.temaDoMapa as string) ? { ...p, temaDoMapa: 'classico' as const } : p,
          ] as const,
      ),
    ),
    eventos: new Map(s.eventos ?? []),
    responsaveis: new Map(s.responsaveis ?? vazio.responsaveis),
    convites: new Map(s.convites ?? []),
    historico: s.historico ?? [],
  };
}

export interface DependenciasLocais {
  deps: Dependencias;
  /** Volta para os dados de exemplo (botão "restaurar" das telas). */
  restaurarExemplo(): Promise<void>;
}

/**
 * Dados de exemplo que sobrevivem ao fechar o app (Fases 1 e 2).
 * Grava o estado inteiro depois de cada alteração. Na Fase 3, troque por dependenciasSupabase.
 */
export async function dependenciasLocais(
  armazenamento: Armazenamento,
  opcoes: { agora?: () => Date; aoPedirAjuda?: (dados: unknown) => void } = {},
): Promise<DependenciasLocais> {
  const hoje = () => opcoes.agora?.() ?? new Date();
  let estado: EstadoEmMemoria;
  try {
    const salvo = await armazenamento.ler(CHAVE_DO_ESTADO);
    estado = salvo ? desserializar(salvo) : estadoDeExemplo(hoje());
  } catch {
    estado = estadoDeExemplo(hoje()); // dado corrompido: recomeça do exemplo
  }

  const gravar = () => armazenamento.gravar(CHAVE_DO_ESTADO, serializar(estado));
  const comGravacao =
    <A extends unknown[]>(f: (...a: A) => Promise<void>) =>
    async (...a: A) => {
      await f(...a);
      await gravar();
    };

  // As funções leem `estado` a cada chamada, então restaurar troca os dados por baixo.
  const proxyEstado = new Proxy({} as EstadoEmMemoria, { get: (_, k) => estado[k as keyof EstadoEmMemoria] });
  const base = dependenciasEmMemoria(proxyEstado, opcoes);

  const deps: Dependencias = {
    ...base,
    criancas: { ...base.criancas, salvar: comGravacao(base.criancas.salvar) },
    tarefas: { ...base.tarefas, salvar: comGravacao(base.tarefas.salvar) },
    execucoes: { ...base.execucoes, salvar: comGravacao(base.execucoes.salvar) },
    carteiras: { ...base.carteiras, salvar: comGravacao(base.carteiras.salvar) },
    recompensas: { ...base.recompensas, salvar: comGravacao(base.recompensas.salvar) },
    trocas: { ...base.trocas, salvar: comGravacao(base.trocas.salvar) },
    preferencias: { ...base.preferencias, salvar: comGravacao(base.preferencias.salvar) },
    eventos: { ...base.eventos, salvar: comGravacao(base.eventos.salvar), remover: comGravacao(base.eventos.remover) },
    convites: { ...base.convites, salvar: comGravacao(base.convites.salvar) },
    historico: { ...base.historico, registrar: comGravacao(base.historico.registrar) },
  };

  return {
    deps,
    async restaurarExemplo() {
      estado = estadoDeExemplo(hoje());
      await gravar();
    },
  };
}

/** Armazenamento em memória, para testes. */
export function armazenamentoEmMemoria(
  inicial: Record<string, string> = {},
): Armazenamento & { dados: Record<string, string> } {
  const dados = { ...inicial };
  return {
    dados,
    ler: async (k) => dados[k] ?? null,
    gravar: async (k, v) => void (dados[k] = v),
  };
}
