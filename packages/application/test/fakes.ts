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
  type Tarefa,
  type Troca,
} from '@rumo/domain';
import type { Dependencias, RegistroDoHistorico } from '../src';

/** Dependências em memória para testar os casos de uso. */
export function depsFalsas(agora = new Date(2026, 11, 2, 15, 20)) {
  const criancas = new Map<string, Crianca>([['bia', { id: 'bia', familiaId: 'souza', nome: 'Bia', cor: '#3456D9' }]]);
  const tarefas = new Map<string, Tarefa>();
  const execucoes = new Map<string, Execucao>();
  const carteiras = new Map<string, Carteira>();
  const recompensas = new Map<string, Recompensa>();
  const trocas = new Map<string, Troca>();
  const preferencias = new Map<string, Preferencias>();
  const eventos = new Map<string, EventoEscolar>();
  const convites = new Map<string, Convite>();
  const historico: RegistroDoHistorico[] = [];
  const ajudas: unknown[] = [];
  let seq = 0;

  const deps: Dependencias = {
    criancas: {
      porId: async (id) => criancas.get(id) ?? null,
      daFamilia: async (f) => [...criancas.values()].filter((c) => c.familiaId === f),
      salvar: async (c) => void criancas.set(c.id, c),
    },
    tarefas: {
      porId: async (id) => tarefas.get(id) ?? null,
      daCrianca: async (c) => [...tarefas.values()].filter((t) => t.criancaId === c),
      daFamilia: async (f) => [...tarefas.values()].filter((t) => t.familiaId === f),
      salvar: async (t) => void tarefas.set(t.id, t),
    },
    execucoes: {
      porId: async (id) => execucoes.get(id) ?? null,
      doDia: async (c, data) => [...execucoes.values()].filter((e) => e.criancaId === c && e.data === data),
      aguardandoNaFamilia: async () => [...execucoes.values()].filter((e) => e.status === 'aguardando'),
      daCrianca: async (c) => [...execucoes.values()].filter((e) => e.criancaId === c),
      salvar: async (e) => void execucoes.set(e.id, e),
    },
    carteiras: {
      daCrianca: async (c) => carteiras.get(c) ?? carteiraVazia(c),
      salvar: async (c) => void carteiras.set(c.criancaId, c),
    },
    recompensas: {
      porId: async (id) => recompensas.get(id) ?? null,
      daFamilia: async (f) => [...recompensas.values()].filter((r) => r.familiaId === f),
      salvar: async (r) => void recompensas.set(r.id, r),
    },
    trocas: {
      porId: async (id) => trocas.get(id) ?? null,
      daCrianca: async (c) => [...trocas.values()].filter((t) => t.criancaId === c),
      aguardandoNaFamilia: async () => [...trocas.values()].filter((t) => t.status === 'aguardando'),
      salvar: async (t) => void trocas.set(t.id, t),
    },
    preferencias: {
      daCrianca: async (c) => preferencias.get(c) ?? PREFERENCIAS_PADRAO,
      salvar: async (c, p) => void preferencias.set(c, p),
    },
    eventos: {
      daFamilia: async (f) => [...eventos.values()].filter((e) => e.familiaId === f),
      salvar: async (e) => void eventos.set(e.id, e),
      remover: async (id) => void eventos.delete(id),
    },
    responsaveis: {
      daFamilia: async (f) =>
        [
          { id: 'ana', familiaId: 'souza', nome: 'Ana Souza', email: 'ana@email.com' },
          { id: 'carlos', familiaId: 'souza', nome: 'Carlos Souza', email: 'carlos@email.com' },
        ].filter((r) => r.familiaId === f),
    },
    convites: {
      daFamilia: async (f) => [...convites.values()].filter((c) => c.familiaId === f),
      salvar: async (c) => void convites.set(c.id, c),
    },
    historico: {
      registrar: async (r) => void historico.push(r),
      daFamilia: async (f, limite = Infinity) =>
        historico
          .filter((r) => r.familiaId === f)
          .sort((a, b) => b.em.localeCompare(a.em))
          .slice(0, limite),
    },
    notificador: { pedidoDeAjuda: async (a) => void ajudas.push(a) },
    relogio: { agora: () => agora },
    ids: { novo: () => `id-${++seq}` },
  };
  return { deps, mapas: { tarefas, execucoes, carteiras, recompensas, trocas }, historico, ajudas };
}
