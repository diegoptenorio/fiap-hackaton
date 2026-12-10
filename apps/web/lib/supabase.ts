import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const chave = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

/** Sem URL e chave anon no .env.local, o app roda com os dados de exemplo no navegador (Fases 1 e 2). */
export const supabaseConfigurado = Boolean(url && chave && !chave.startsWith('sua-'));

let cliente: SupabaseClient | null = null;

export function supabase(): SupabaseClient {
  if (!supabaseConfigurado) throw new Error('Supabase não configurado: preencha apps/web/.env.local.');
  cliente ??= createClient(url!, chave!, { auth: { persistSession: true, autoRefreshToken: true } });
  return cliente;
}
