import { useCallback, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import { useApp } from './contexto';
import type { Dependencias } from '@rumo/application';

/**
 * Carrega dados com um caso de uso e recarrega quando a tela ganha foco
 * ou quando algo muda no app (versao). `carregando` e `erro` alimentam os estados
 * de carga e falha (UX-03); `recarregar` é o "Tentar de novo".
 */
export function useDados<T>(carregar: (deps: Dependencias) => Promise<T>, chaves: unknown[] = []) {
  const { deps, versao } = useApp();
  const [dados, setDados] = useState<T | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [tentativa, setTentativa] = useState(0);

  useFocusEffect(
    useCallback(() => {
      let ativo = true;
      setCarregando(true);
      carregar(deps)
        .then((d) => ativo && (setDados(d), setErro(null)))
        .catch((e: unknown) => ativo && setErro(e instanceof Error ? e.message : String(e)))
        .finally(() => ativo && setCarregando(false));
      return () => {
        ativo = false;
      };
    }, [deps, versao, tentativa, ...chaves]),
  );

  const recarregar = useCallback(() => setTentativa((n) => n + 1), []);
  return { dados, erro, carregando, recarregar };
}
