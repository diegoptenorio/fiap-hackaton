import { useCallback, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import { useApp } from './contexto';
import type { Dependencias } from '@rumo/application';

/**
 * Carrega dados com um caso de uso e recarrega quando a tela ganha foco
 * ou quando algo muda no app (versao).
 */
export function useDados<T>(carregar: (deps: Dependencias) => Promise<T>, chaves: unknown[] = []) {
  const { deps, versao } = useApp();
  const [dados, setDados] = useState<T | null>(null);
  const [erro, setErro] = useState<string | null>(null);

  useFocusEffect(
    useCallback(() => {
      let ativo = true;
      carregar(deps)
        .then((d) => ativo && (setDados(d), setErro(null)))
        .catch((e: unknown) => ativo && setErro(e instanceof Error ? e.message : String(e)));
      return () => {
        ativo = false;
      };
    }, [deps, versao, ...chaves]),
  );

  return { dados, erro };
}
