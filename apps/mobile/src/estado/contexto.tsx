import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Dependencias } from '@rumo/application';
import { ErroDeDominio } from '@rumo/domain';
import { dependenciasLocais, type Armazenamento } from '@rumo/infra';
import { View } from 'react-native';
import { Aviso } from '../ui/componentes';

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
  /**
   * Executa uma ação da tela; se falhar, mostra um aviso de erro (UX-03) em vez de quebrar.
   * Devolve true quando deu certo.
   */
  executar(acao: () => Promise<unknown>): Promise<boolean>;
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
        executar,
      }}
    >
      <View style={{ flex: 1 }}>
        {children}
        {falha && <Aviso tipo="erro" titulo="Algo não deu certo" detalhe={falha} aoFechar={fecharFalha} />}
      </View>
    </Contexto.Provider>
  );
}

export function useApp(): ValorDoApp {
  const v = useContext(Contexto);
  if (!v) throw new Error('useApp precisa estar dentro de <ProvedorDoApp>.');
  return v;
}
