import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Dependencias } from '@rumo/application';
import { dependenciasLocais, type Armazenamento } from '@rumo/infra';

const armazenamento: Armazenamento = {
  ler: (k) => AsyncStorage.getItem(k),
  gravar: (k, v) => AsyncStorage.setItem(k, v),
};

interface ValorDoApp {
  deps: Dependencias;
  /** Muda a cada alteração; as telas recarregam quando ela muda. */
  versao: number;
  atualizar(): void;
  restaurarExemplo(): Promise<void>;
}

const Contexto = createContext<ValorDoApp | null>(null);

/**
 * Fases 1 e 2: dados de exemplo salvos no aparelho (AsyncStorage).
 * Fase 3: trocar dependenciasLocais por dependenciasSupabase — nenhuma tela muda (RT-12).
 */
export function ProvedorDoApp({ children, carregando }: { children: ReactNode; carregando: ReactNode }) {
  const [valor, setValor] = useState<{ deps: Dependencias; restaurar: () => Promise<void> } | null>(null);
  const [versao, setVersao] = useState(0);

  useEffect(() => {
    dependenciasLocais(armazenamento).then((l) => setValor({ deps: l.deps, restaurar: l.restaurarExemplo }));
  }, []);

  const atualizar = useCallback(() => setVersao((v) => v + 1), []);

  if (!valor) return <>{carregando}</>;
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
