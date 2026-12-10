import type { SupabaseClient } from '@supabase/supabase-js';
import type { Responsavel } from '@rumo/domain';

/**
 * Entrada pelo Supabase (RN-02, RN-05, RN-08): conta do responsável, família e convites.
 * Fica fora das portas porque é sessão, não regra de negócio: os apps chamam direto.
 */

export interface MinhaFamilia {
  familiaId: string;
  responsavel: Responsavel;
}

/** Família do usuário logado, ou null se ele ainda não entrou em nenhuma (primeiro acesso). */
export async function minhaFamilia(db: SupabaseClient): Promise<MinhaFamilia | null> {
  const { data: usuario } = await db.auth.getUser();
  if (!usuario.user) return null;
  const { data, error } = await db
    .from('responsaveis')
    .select('id, familia_id, nome, email')
    .eq('user_id', usuario.user.id)
    .maybeSingle<{ id: string; familia_id: string; nome: string; email: string }>();
  if (error) throw new Error(error.message);
  if (!data) return null;
  return {
    familiaId: data.familia_id,
    responsavel: { id: data.id, familiaId: data.familia_id, nome: data.nome, email: data.email },
  };
}

/** Cria a família com o usuário logado como primeiro responsável (RN-08). */
export async function criarFamilia(
  db: SupabaseClient,
  nomeDaFamilia: string,
  nomeDoResponsavel: string,
): Promise<string> {
  const { data, error } = await db.rpc('criar_familia', {
    nome_familia: nomeDaFamilia,
    nome_responsavel: nomeDoResponsavel,
  });
  if (error) throw new Error(error.message);
  return data as string;
}

export interface ConviteRecebido {
  id: string;
  familiaId: string;
  nomeDaFamilia: string;
  criadoEm: string;
}

/** Convites pendentes para o e-mail do usuário logado (RN-05). */
export async function meusConvites(db: SupabaseClient): Promise<ConviteRecebido[]> {
  const { data, error } = await db.rpc('meus_convites');
  if (error) throw new Error(error.message);
  return ((data ?? []) as { id: string; familia_id: string; familia_nome: string; criado_em: string }[]).map((c) => ({
    id: c.id,
    familiaId: c.familia_id,
    nomeDaFamilia: c.familia_nome,
    criadoEm: c.criado_em,
  }));
}

export async function aceitarConvite(
  db: SupabaseClient,
  conviteId: string,
  nomeDoResponsavel: string,
): Promise<string> {
  const { data, error } = await db.rpc('aceitar_convite', { convite: conviteId, nome_responsavel: nomeDoResponsavel });
  if (error) throw new Error(error.message);
  return data as string;
}

/** Atalho de demonstração: entra na Família Souza do seed.sql (precisa ter rodado o seed). */
export async function entrarNaFamiliaDeExemplo(db: SupabaseClient): Promise<void> {
  const { error } = await db.rpc('vincular_exemplo');
  if (error) throw new Error(error.message);
}

/**
 * Tempo real: avisa quando algo da família muda em outro aparelho
 * (tarefa concluída ou aprovada, pontos, trocas, pedido de ajuda). Devolve a função que para de ouvir.
 */
export function ouvirMudancasDaFamilia(db: SupabaseClient, familiaId: string, aoMudar: () => void): () => void {
  const canal = db.channel(`familia-${familiaId}`);
  for (const tabela of ['execucoes', 'carteiras', 'trocas', 'avisos']) {
    canal.on(
      'postgres_changes',
      { event: '*', schema: 'public', table: tabela, filter: `familia_id=eq.${familiaId}` },
      aoMudar,
    );
  }
  canal.subscribe();
  return () => {
    void db.removeChannel(canal);
  };
}

/** Mensagens do Supabase Auth em português, para a tela de entrada. */
export function mensagemDeEntrada(mensagem: string): string {
  const m = mensagem.toLowerCase();
  if (m.includes('invalid login credentials')) return 'E-mail ou senha incorretos.';
  if (m.includes('already registered') || m.includes('already been registered'))
    return 'Esse e-mail já tem conta. Use "Entrar".';
  if (m.includes('password should be at least')) return 'A senha precisa ter pelo menos 6 caracteres.';
  if (m.includes('email not confirmed'))
    return 'Confirme o e-mail antes de entrar (ou desligue "Confirm email" no Supabase).';
  if (m.includes('unable to validate email') || m.includes('invalid email')) return 'Informe um e-mail válido.';
  if (m.includes('failed to fetch') || m.includes('network')) return 'Sem conexão com o servidor. Tente de novo.';
  return mensagem;
}
