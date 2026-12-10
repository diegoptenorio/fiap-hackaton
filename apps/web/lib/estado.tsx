'use client';

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Dependencias } from '@rumo/application';
import { ErroDeDominio } from '@rumo/domain';
import { dependenciasLocais, FAMILIA_EXEMPLO, type Armazenamento } from '@rumo/infra';
import { dependenciasSupabase, minhaFamilia, ouvirMudancasDaFamilia } from '@rumo/infra/supabase';
import { Aviso, SemConexao } from '../components/ui';
import { Entrada } from '../components/entrada';
import { definirSessao } from './constantes';
import { supabase, supabaseConfigurado } from './supabase';

const armazenamento: Armazenamento = {
  ler: async (k) => window.localStorage.getItem(k),
  gravar: async (k, v) => window.localStorage.setItem(k, v),
};

interface ValorDoApp {
  deps: Dependencias;
  /** "exemplo": dados no navegador; "supabase": conta, família e tempo real. */
  modo: 'exemplo' | 'supabase';
  /** Muda a cada alteração; as telas recarregam quando ela muda. */
  versao: number;
  atualizar(): void;
  /** Só no modo exemplo. */
  restaurarExemplo(): Promise<void>;
  /** Só no modo Supabase: sai da conta do responsável. */
  sair(): Promise<void>;
  /**
   * Executa uma ação da tela; se falhar, mostra um aviso de erro (UX-03) em vez de quebrar.
   * Devolve true quando deu certo.
   */
  executar(acao: () => Promise<unknown>): Promise<boolean>;
}

const Contexto = createContext<ValorDoApp | null>(null);

type Estado =
  | { tipo: 'carregando' }
  | { tipo: 'entrada' }
  | { tipo: 'pronto'; deps: Dependencias; familiaId: string; restaurar?: () => Promise<void> };

/**
 * Sem Supabase configurado: dados de exemplo salvos no navegador (localStorage).
 * Com Supabase: entrada do responsável (RN-02, RN-08) e dados da família, em tempo real.
 * As telas não mudam entre os dois modos (RT-12).
 */
export function ProvedorDoApp({ children }: { children: ReactNode }) {
  const [estado, setEstado] = useState<Estado>({ tipo: 'carregando' });
  const [versao, setVersao] = useState(0);
  const atualizar = useCallback(() => setVersao((v) => v + 1), []);
  const [falha, setFalha] = useState<string | null>(null);
  const fecharFalha = useCallback(() => setFalha(null), []);
  const executar = useCallback(async (acao: () => Promise<unknown>) => {
    try {
      await acao();
      return true;
    } catch (e) {
      setFalha(e instanceof ErroDeDominio ? e.message : 'Não foi possível concluir agora. Tente de novo.');
      return false;
    }
  }, []);

  const verificarConta = useCallback(async () => {
    const db = supabase();
    try {
      const f = await minhaFamilia(db);
      if (!f) return setEstado({ tipo: 'entrada' });
      definirSessao(f.familiaId, f.responsavel);
      setEstado({ tipo: 'pronto', deps: dependenciasSupabase(db), familiaId: f.familiaId });
    } catch {
      setEstado({ tipo: 'entrada' });
    }
  }, []);

  useEffect(() => {
    if (!supabaseConfigurado) {
      definirSessao(FAMILIA_EXEMPLO.id, FAMILIA_EXEMPLO.responsaveis[0]);
      dependenciasLocais(armazenamento).then((l) =>
        setEstado({ tipo: 'pronto', deps: l.deps, familiaId: FAMILIA_EXEMPLO.id, restaurar: l.restaurarExemplo }),
      );
      return;
    }
    void verificarConta();
    const { data } = supabase().auth.onAuthStateChange((evento) => {
      if (evento === 'SIGNED_IN' || evento === 'SIGNED_OUT') void verificarConta();
    });
    return () => data.subscription.unsubscribe();
  }, [verificarConta]);

  // Tempo real: o que muda em outro aparelho aparece aqui sem recarregar
  const familiaPronta = estado.tipo === 'pronto' ? estado.familiaId : null;
  useEffect(() => {
    if (!supabaseConfigurado || !familiaPronta) return;
    return ouvirMudancasDaFamilia(supabase(), familiaPronta, atualizar);
  }, [familiaPronta, atualizar]);

  if (estado.tipo === 'carregando') {
    return (
      <div className="carga" role="status">
        <span className="carga-giro" aria-hidden />
        Carregando…
      </div>
    );
  }
  if (estado.tipo === 'entrada') return <Entrada aoEntrarNaFamilia={verificarConta} />;

  return (
    <Contexto.Provider
      key={estado.familiaId}
      value={{
        deps: estado.deps,
        modo: supabaseConfigurado ? 'supabase' : 'exemplo',
        versao,
        atualizar,
        restaurarExemplo: async () => {
          await estado.restaurar?.();
          atualizar();
        },
        sair: async () => {
          if (supabaseConfigurado) await supabase().auth.signOut();
        },
        executar,
      }}
    >
      <SemConexao />
      {children}
      {falha && <Aviso tipo="erro" titulo="Algo não deu certo" detalhe={falha} aoFechar={fecharFalha} />}
    </Contexto.Provider>
  );
}

export function useApp(): ValorDoApp {
  const v = useContext(Contexto);
  if (!v) throw new Error('useApp precisa estar dentro de <ProvedorDoApp>.');
  return v;
}

/**
 * Carrega dados com um caso de uso e recarrega quando algo muda no app.
 * `carregando` e `erro` alimentam os estados de carga e falha (UX-03); `recarregar` é o "Tentar de novo".
 */
export function useDados<T>(carregar: (deps: Dependencias) => Promise<T>, chaves: unknown[] = []) {
  const { deps, versao } = useApp();
  const [dados, setDados] = useState<T | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [tentativa, setTentativa] = useState(0);

  useEffect(() => {
    let ativo = true;
    setCarregando(true);
    carregar(deps)
      .then((d) => {
        if (ativo) {
          setDados(d);
          setErro(null);
        }
      })
      .catch((e: unknown) => ativo && setErro(e instanceof Error ? e.message : String(e)))
      .finally(() => ativo && setCarregando(false));
    return () => {
      ativo = false;
    };
    // carregar muda a cada render; as chaves dizem quando recarregar
  }, [deps, versao, tentativa, ...chaves]);

  const recarregar = useCallback(() => setTentativa((n) => n + 1), []);
  return { dados, erro, carregando, recarregar };
}
