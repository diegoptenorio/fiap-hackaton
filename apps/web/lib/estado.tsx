'use client';

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Dependencias } from '@rumo/application';
import { dependenciasLocais, type Armazenamento } from '@rumo/infra';

const armazenamento: Armazenamento = {
  ler: async (k) => window.localStorage.getItem(k),
  gravar: async (k, v) => window.localStorage.setItem(k, v),
};

interface ValorDoApp {
  deps: Dependencias;
  versao: number;
  atualizar(): void;
  restaurarExemplo(): Promise<void>;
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

  if (!valor) {
    return (
      <div className="carregando" role="status">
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
      }}
    >
      {children}
    </Contexto.Provider>
  );
}

export function useApp(): ValorDoApp {
  const v = useContext(Contexto);
  if (!v) throw new Error('useApp precisa estar dentro de <ProvedorDoApp>.');
  return v;
}

/** Carrega dados com um caso de uso e recarrega quando algo muda no app. */
export function useDados<T>(carregar: (deps: Dependencias) => Promise<T>, chaves: unknown[] = []) {
  const { deps, versao } = useApp();
  const [dados, setDados] = useState<T | null>(null);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    let ativo = true;
    carregar(deps)
      .then((d) => {
        if (ativo) {
          setDados(d);
          setErro(null);
        }
      })
      .catch((e: unknown) => ativo && setErro(e instanceof Error ? e.message : String(e)));
    return () => {
      ativo = false;
    };
    // carregar muda a cada render; as chaves dizem quando recarregar
  }, [deps, versao, ...chaves]);

  return { dados, erro };
}
