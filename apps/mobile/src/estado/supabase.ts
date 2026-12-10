import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const chave = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

/** Sem URL e chave anon no apps/mobile/.env, o app roda com os dados de exemplo no aparelho. */
export const supabaseConfigurado = Boolean(url && chave && !chave.startsWith('sua-'));

let cliente: SupabaseClient | null = null;

export function supabase(): SupabaseClient {
  if (!supabaseConfigurado) throw new Error('Supabase não configurado: preencha apps/mobile/.env.');
  cliente ??= createClient(url!, chave!, {
    auth: { storage: AsyncStorage, autoRefreshToken: true, persistSession: true, detectSessionInUrl: false },
  });
  return cliente;
}
