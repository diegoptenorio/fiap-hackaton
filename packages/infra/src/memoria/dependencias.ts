import {
  carteiraVazia,
  PREFERENCIAS_PADRAO,
  type Preferencias,
  type Carteira,
  type Convite,
  type Crianca,
  type EventoEscolar,
  type Execucao,
  type Recompensa,
  type Responsavel,
  type Tarefa,
  type Troca,
} from '@rumo/domain';
import type { Dependencias, RegistroDoHistorico } from '@rumo/application';

export interface EstadoEmMemoria {
  criancas: Map<string, Crianca>;
  tarefas: Map<string, Tarefa>;
  execucoes: Map<string, Execucao>;
  carteiras: Map<string, Carteira>;
  recompensas: Map<string, Recompensa>;
  trocas: Map<string, Troca>;
  preferencias: Map<string, Preferencias>;
  eventos: Map<string, EventoEscolar>;
  responsaveis: Map<string, Responsavel>;
  convites: Map<string, Convite>;
  historico: RegistroDoHistorico[];
}

export function estadoVazio(): EstadoEmMemoria {
  return {
    criancas: new Map(),
    tarefas: new Map(),
    execucoes: new Map(),
    carteiras: new Map(),
    recompensas: new Map(),
    trocas: new Map(),
    eventos: new Map(),
    responsaveis: new Map(),
    convites: new Map(),
    preferencias: new Map(),
    historico: [],
  };
}

/**
 * Adaptadores em memória (RT-12). Servem para testes, para rodar os apps sem Supabase
 * e para a demonstração no vídeo. `agora` permite congelar o relógio.
 */
export function dependenciasEmMemoria(
  estado: EstadoEmMemoria = estadoVazio(),
  opcoes: { agora?: () => Date; aoPedirAjuda?: (dados: unknown) => void } = {},
): Dependencias {
  let seq = 0;
  // dados do domínio são objetos simples: cópia por JSON evita vazar referências
  const copia = <T>(v: T): T => (v === null || v === undefined ? v : (JSON.parse(JSON.stringify(v)) as T));
  return {
    criancas: {
      porId: async (id) => copia(estado.criancas.get(id) ?? null),
      daFamilia: async (f) => [...estado.criancas.values()].filter((c) => c.familiaId === f).map(copia),
      salvar: async (c) => void estado.criancas.set(c.id, copia(c)),
    },
    tarefas: {
      porId: async (id) => copia(estado.tarefas.get(id) ?? null),
      daCrianca: async (c) => [...estado.tarefas.values()].filter((t) => t.criancaId === c).map(copia),
      daFamilia: async (f) => [...estado.tarefas.values()].filter((t) => t.familiaId === f).map(copia),
      salvar: async (t) => void estado.tarefas.set(t.id, copia(t)),
    },
    execucoes: {
      porId: async (id) => copia(estado.execucoes.get(id) ?? null),
      doDia: async (c, data) =>
        [...estado.execucoes.values()].filter((e) => e.criancaId === c && e.data === data).map(copia),
      aguardandoNaFamilia: async (familiaId) =>
        [...estado.execucoes.values()]
          .filter((e) => e.status === 'aguardando' && estado.tarefas.get(e.tarefaId)?.familiaId === familiaId)
          .map(copia),
      daCrianca: async (c) => [...estado.execucoes.values()].filter((e) => e.criancaId === c).map(copia),
      salvar: async (e) => void estado.execucoes.set(e.id, copia(e)),
    },
    carteiras: {
      daCrianca: async (c) => copia(estado.carteiras.get(c) ?? carteiraVazia(c)),
      salvar: async (c) => void estado.carteiras.set(c.criancaId, copia(c)),
    },
    recompensas: {
      porId: async (id) => copia(estado.recompensas.get(id) ?? null),
      daFamilia: async (f) => [...estado.recompensas.values()].filter((r) => r.familiaId === f).map(copia),
      salvar: async (r) => void estado.recompensas.set(r.id, copia(r)),
    },
    trocas: {
      porId: async (id) => copia(estado.trocas.get(id) ?? null),
      daCrianca: async (c) => [...estado.trocas.values()].filter((t) => t.criancaId === c).map(copia),
      aguardandoNaFamilia: async (f) =>
        [...estado.trocas.values()]
          .filter((t) => t.status === 'aguardando' && estado.criancas.get(t.criancaId)?.familiaId === f)
          .map(copia),
      salvar: async (t) => void estado.trocas.set(t.id, copia(t)),
    },
    preferencias: {
      daCrianca: async (c) => ({ ...PREFERENCIAS_PADRAO, ...copia(estado.preferencias.get(c) ?? {}) }),
      salvar: async (c, p) => void estado.preferencias.set(c, copia(p)),
    },
    eventos: {
      daFamilia: async (f) => [...estado.eventos.values()].filter((e) => e.familiaId === f).map(copia),
      salvar: async (e) => void estado.eventos.set(e.id, copia(e)),
      remover: async (id) => void estado.eventos.delete(id),
    },
    responsaveis: {
      daFamilia: async (f) => [...estado.responsaveis.values()].filter((r) => r.familiaId === f).map(copia),
    },
    convites: {
      daFamilia: async (f) => [...estado.convites.values()].filter((c) => c.familiaId === f).map(copia),
      salvar: async (c) => void estado.convites.set(c.id, copia(c)),
    },
    historico: {
      registrar: async (r) => void estado.historico.push(copia(r)),
      daFamilia: async (f, limite = Infinity) =>
        estado.historico
          .filter((r) => r.familiaId === f)
          .sort((a, b) => b.em.localeCompare(a.em))
          .slice(0, limite)
          .map(copia),
    },
    notificador: { pedidoDeAjuda: async (dados) => opcoes.aoPedirAjuda?.(dados) },
    relogio: { agora: opcoes.agora ?? (() => new Date()) },
    ids: { novo: () => uuidV4(++seq) },
  };
}

/** UUID v4 sem depender de crypto (funciona em Node, navegador e React Native). */
export function uuidV4(seq: number = Math.floor(Math.random() * 4)): string {
  const hex = (n: number) =>
    Math.floor(Math.random() * 16 ** n)
      .toString(16)
      .padStart(n, '0');
  const variante = (8 + (seq % 4)).toString(16);
  return `${hex(8)}-${hex(4)}-4${hex(3)}-${variante}${hex(3)}-${hex(12)}`;
}
