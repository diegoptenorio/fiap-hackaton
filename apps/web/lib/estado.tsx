'use client';

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Dependencias } from '@rumo/application';
import { ErroDeDominio } from '@rumo/domain';
import { dependenciasLocais, type Armazenamento } from '@rumo/infra';
import { Aviso, SemConexao } from '../components/ui';

const armazenamento: Armazenamento = {
  ler: async (k) => window.localStorage.getItem(k),
  gravar: async (k, v) => window.localStorage.setItem(k, v),
};

interface ValorDoApp {
  deps: Dependencias;
  versao: number;
  atualizar(): void;
  restaurarExemplo(): Promise<void>;
  /**
   * Executa uma ação da tela; se falhar, mostra um aviso de erro (UX-03) em vez de quebrar.
   * Devolve true quando deu certo.
   */
  executar(acao: () => Promise<unknown>): Promise<boolean>;
}

const Contexto = createContext<ValorDoApp | null>(null);

/**
 * Fases 1 e 2: dados de exemplo salvos no navegador (localStorage).
 * Fase 3: trocar dependenciasLocais por dependenciasSupabase — nenhuma tela muda (RT-12).
 */
export function ProvedorDoApp({ children }: { children: ReactNode }) {
  const [valor, setValor] = useState<{ deps: Dependencias; restaurar: () => Promise<void> } | null>(null);
  const [versao, setVersao] = useState(0);

  useEffect(() => {
    dependenciasLocais(armazenamento).then((l) => setValor({ deps: l.deps, restaurar: l.restaurarExemplo }));
  }, []);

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

  if (!valor) {
    return (
      <div className="carga" role="status">
        <span className="carga-giro" aria-hidden />
        Carregando…
      </div>
    );
  }
  return (
    <Contexto.Provider
      value={{
        deps: valor.deps,
        versao,
        atualizar,
        restaurarExemplo: async () => {
          await valor.restaurar();
          atualizar();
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
