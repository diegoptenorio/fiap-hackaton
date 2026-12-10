import type { SupabaseClient } from '@supabase/supabase-js';
import { carteiraVazia, PREFERENCIAS_PADRAO, type Crianca, type Preferencias } from '@rumo/domain';
import type { Dependencias, Notificador, RegistroDoHistorico } from '@rumo/application';
import { uuidV4 } from '../memoria/dependencias';
import {
  carteiraDaLinha,
  eventoDaLinha,
  linhaDoEvento,
  type LinhaEvento,
  execucaoDaLinha,
  linhaDaCarteira,
  linhaDaExecucao,
  linhaDaRecompensa,
  linhaDaTarefa,
  linhaDaTroca,
  recompensaDaLinha,
  tarefaDaLinha,
  trocaDaLinha,
  type LinhaCarteira,
  type LinhaExecucao,
  type LinhaRecompensa,
  type LinhaTarefa,
  type LinhaTroca,
} from './linhas';

/** Erro de acesso ao banco, com a mensagem original do Supabase. */
export class ErroDeBanco extends Error {
  constructor(operacao: string, mensagem: string) {
    super(`${operacao}: ${mensagem}`);
    this.name = 'ErroDeBanco';
  }
}

function checar<T>(operacao: string, r: { data: T; error: { message: string } | null }): T {
  if (r.error) throw new ErroDeBanco(operacao, r.error.message);
  return r.data;
}

/**
 * Adaptadores Supabase (RT-05, RT-12). O domínio e os casos de uso não sabem que o Supabase existe.
 * A segurança (cada família só vê os próprios dados) fica nas políticas RLS do banco.
 */
export function dependenciasSupabase(db: SupabaseClient, opcoes: { notificador?: Notificador } = {}): Dependencias {
  type LinhaCrianca = {
    id: string;
    familia_id: string;
    nome: string;
    cor: string;
    nascimento: string | null;
    escola: string | null;
    turma: string | null;
  };
  const criancaDaLinha = (l: LinhaCrianca): Crianca => ({
    id: l.id,
    familiaId: l.familia_id,
    nome: l.nome,
    cor: l.cor,
    ...(l.nascimento ? { nascimento: l.nascimento } : {}),
    ...(l.escola ? { escola: l.escola } : {}),
    ...(l.turma ? { turma: l.turma } : {}),
  });

  return {
    criancas: {
      async porId(id) {
        const l = checar(
          'criancas.porId',
          await db.from('criancas').select('*').eq('id', id).maybeSingle<LinhaCrianca>(),
        );
        return l ? criancaDaLinha(l) : null;
      },
      async daFamilia(familiaId) {
        const ls = checar(
          'criancas.daFamilia',
          await db.from('criancas').select('*').eq('familia_id', familiaId).order('nome').returns<LinhaCrianca[]>(),
        );
        return (ls ?? []).map(criancaDaLinha);
      },
      async salvar(c) {
        checar(
          'criancas.salvar',
          await db.from('criancas').upsert({
            id: c.id,
            familia_id: c.familiaId,
            nome: c.nome,
            cor: c.cor,
            nascimento: c.nascimento ?? null,
            escola: c.escola ?? null,
            turma: c.turma ?? null,
          }),
        );
      },
    },
    tarefas: {
      async porId(id) {
        const l = checar('tarefas.porId', await db.from('tarefas').select('*').eq('id', id).maybeSingle<LinhaTarefa>());
        return l ? tarefaDaLinha(l) : null;
      },
      async daCrianca(criancaId) {
        const ls = checar(
          'tarefas.daCrianca',
          await db.from('tarefas').select('*').eq('crianca_id', criancaId).returns<LinhaTarefa[]>(),
        );
        return (ls ?? []).map(tarefaDaLinha);
      },
      async daFamilia(familiaId) {
        const ls = checar(
          'tarefas.daFamilia',
          await db.from('tarefas').select('*').eq('familia_id', familiaId).returns<LinhaTarefa[]>(),
        );
        return (ls ?? []).map(tarefaDaLinha);
      },
      async salvar(t) {
        checar('tarefas.salvar', await db.from('tarefas').upsert(linhaDaTarefa(t)));
      },
    },
    execucoes: {
      async porId(id) {
        const l = checar(
          'execucoes.porId',
          await db.from('execucoes').select('*').eq('id', id).maybeSingle<LinhaExecucao>(),
        );
        return l ? execucaoDaLinha(l) : null;
      },
      async doDia(criancaId, data) {
        const ls = checar(
          'execucoes.doDia',
          await db
            .from('execucoes')
            .select('*')
            .eq('crianca_id', criancaId)
            .eq('data', data)
            .returns<LinhaExecucao[]>(),
        );
        return (ls ?? []).map(execucaoDaLinha);
      },
      async aguardandoNaFamilia(familiaId) {
        const ls = checar(
          'execucoes.aguardando',
          await db
            .from('execucoes')
            .select('*')
            .eq('familia_id', familiaId)
            .eq('status', 'aguardando')
            .order('concluida_em', { ascending: false })
            .returns<LinhaExecucao[]>(),
        );
        return (ls ?? []).map(execucaoDaLinha);
      },
      async daCrianca(criancaId) {
        const ls = checar(
          'execucoes.daCrianca',
          await db.from('execucoes').select('*').eq('crianca_id', criancaId).returns<LinhaExecucao[]>(),
        );
        return (ls ?? []).map(execucaoDaLinha);
      },
      async salvar(e) {
        // familia_id é preenchido por trigger a partir da tarefa
        checar('execucoes.salvar', await db.from('execucoes').upsert(linhaDaExecucao(e)));
      },
    },
    carteiras: {
      async daCrianca(criancaId) {
        const l = checar(
          'carteiras.daCrianca',
          await db.from('carteiras').select('*').eq('crianca_id', criancaId).maybeSingle<LinhaCarteira>(),
        );
        return l ? carteiraDaLinha(l) : carteiraVazia(criancaId);
      },
      async salvar(c) {
        checar('carteiras.salvar', await db.from('carteiras').upsert(linhaDaCarteira(c)));
      },
    },
    recompensas: {
      async porId(id) {
        const l = checar(
          'recompensas.porId',
          await db.from('recompensas').select('*').eq('id', id).maybeSingle<LinhaRecompensa>(),
        );
        return l ? recompensaDaLinha(l) : null;
      },
      async daFamilia(familiaId) {
        const ls = checar(
          'recompensas.daFamilia',
          await db
            .from('recompensas')
            .select('*')
            .eq('familia_id', familiaId)
            .order('custo')
            .returns<LinhaRecompensa[]>(),
        );
        return (ls ?? []).map(recompensaDaLinha);
      },
      async salvar(r) {
        checar('recompensas.salvar', await db.from('recompensas').upsert(linhaDaRecompensa(r)));
      },
    },
    trocas: {
      async porId(id) {
        const l = checar('trocas.porId', await db.from('trocas').select('*').eq('id', id).maybeSingle<LinhaTroca>());
        return l ? trocaDaLinha(l) : null;
      },
      async daCrianca(criancaId) {
        const ls = checar(
          'trocas.daCrianca',
          await db
            .from('trocas')
            .select('*')
            .eq('crianca_id', criancaId)
            .order('pedida_em', { ascending: false })
            .returns<LinhaTroca[]>(),
        );
        return (ls ?? []).map(trocaDaLinha);
      },
      async aguardandoNaFamilia(familiaId) {
        const ls = checar(
          'trocas.aguardando',
          await db
            .from('trocas')
            .select('*')
            .eq('familia_id', familiaId)
            .eq('status', 'aguardando')
            .order('pedida_em', { ascending: false })
            .returns<LinhaTroca[]>(),
        );
        return (ls ?? []).map(trocaDaLinha);
      },
      async salvar(t) {
        checar('trocas.salvar', await db.from('trocas').upsert(linhaDaTroca(t)));
      },
    },
    eventos: {
      async daFamilia(familiaId) {
        const ls = checar(
          'eventos.daFamilia',
          await db
            .from('eventos_escolares')
            .select('*')
            .eq('familia_id', familiaId)
            .order('data')
            .returns<LinhaEvento[]>(),
        );
        return (ls ?? []).map(eventoDaLinha);
      },
      async salvar(e) {
        checar('eventos.salvar', await db.from('eventos_escolares').upsert(linhaDoEvento(e)));
      },
      async remover(id) {
        checar('eventos.remover', await db.from('eventos_escolares').delete().eq('id', id));
      },
    },
    preferencias: {
      async daCrianca(criancaId) {
        const l = checar(
          'preferencias.daCrianca',
          await db
            .from('preferencias')
            .select('dados')
            .eq('crianca_id', criancaId)
            .maybeSingle<{ dados: Partial<Preferencias> }>(),
        );
        return { ...PREFERENCIAS_PADRAO, ...(l?.dados ?? {}) };
      },
      async salvar(criancaId, p) {
        // familia_id é preenchido por trigger a partir da criança
        checar('preferencias.salvar', await db.from('preferencias').upsert({ crianca_id: criancaId, dados: p }));
      },
    },
    historico: {
      async registrar(r) {
        checar(
          'historico.registrar',
          await db.from('historico').insert({
            familia_id: r.familiaId,
            responsavel_id: r.responsavelId,
            acao: r.acao,
            alvo_id: r.alvoId,
            descricao: r.descricao,
            em: r.em,
          }),
        );
      },
      async daFamilia(familiaId, limite = 200) {
        const ls = checar(
          'historico.daFamilia',
          await db
            .from('historico')
            .select('familia_id, responsavel_id, acao, alvo_id, descricao, em')
            .eq('familia_id', familiaId)
            .order('em', { ascending: false })
            .limit(limite)
            .returns<
              {
                familia_id: string;
                responsavel_id: string;
                acao: RegistroDoHistorico['acao'];
                alvo_id: string;
                descricao: string;
                em: string;
              }[]
            >(),
        );
        return (ls ?? []).map((l) => ({
          familiaId: l.familia_id,
          responsavelId: l.responsavel_id,
          acao: l.acao,
          alvoId: l.alvo_id,
          descricao: l.descricao,
          em: l.em,
        }));
      },
    },
    responsaveis: {
      async daFamilia(familiaId) {
        const ls = checar(
          'responsaveis.daFamilia',
          await db
            .from('responsaveis')
            .select('id, familia_id, nome, email')
            .eq('familia_id', familiaId)
            .order('criado_em')
            .returns<{ id: string; familia_id: string; nome: string; email: string }[]>(),
        );
        return (ls ?? []).map((l) => ({ id: l.id, familiaId: l.familia_id, nome: l.nome, email: l.email }));
      },
    },
    convites: {
      async daFamilia(familiaId) {
        const ls = checar(
          'convites.daFamilia',
          await db
            .from('convites')
            .select('*')
            .eq('familia_id', familiaId)
            .order('criado_em', { ascending: false })
            .returns<
              {
                id: string;
                familia_id: string;
                email: string;
                criado_por: string;
                criado_em: string;
                aceito_em: string | null;
              }[]
            >(),
        );
        return (ls ?? []).map((l) => ({
          id: l.id,
          familiaId: l.familia_id,
          email: l.email,
          criadoPor: l.criado_por,
          criadoEm: l.criado_em,
          ...(l.aceito_em ? { aceitoEm: l.aceito_em } : {}),
        }));
      },
      async salvar(c) {
        checar(
          'convites.salvar',
          await db.from('convites').upsert({
            id: c.id,
            familia_id: c.familiaId,
            email: c.email,
            criado_por: c.criadoPor,
            criado_em: c.criadoEm,
            aceito_em: c.aceitoEm ?? null,
          }),
        );
      },
    },
    notificador: opcoes.notificador ?? {
      async pedidoDeAjuda(dados) {
        // Fase 3 (RN-27): trocar por push. Por enquanto grava o aviso para o painel ler em tempo real.
        checar(
          'avisos.ajuda',
          await db.from('avisos').insert({
            familia_id: dados.familiaId,
            crianca_id: dados.criancaId,
            tipo: 'ajuda',
            dados: { execucaoId: dados.execucaoId, tarefa: dados.tituloDaTarefa, etapa: dados.etapa },
          }),
        );
      },
    },
    relogio: { agora: () => new Date() },
    ids: {
      novo: () => {
        const c = (globalThis as { crypto?: { randomUUID?: () => string } }).crypto;
        // No Hermes (React Native) não há crypto.randomUUID: usa o gerador v4 do adaptador em memória
        return c?.randomUUID ? c.randomUUID() : uuidV4();
      },
    },
  };
}
