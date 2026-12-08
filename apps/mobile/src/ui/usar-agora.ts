import { useEffect, useState } from 'react';

/** Instante atual, atualizado a cada segundo enquanto `ativo` (relógio visual da tarefa guiada). */
export function useAgora(ativo = true): number {
  const [agora, setAgora] = useState(() => Date.now());
  useEffect(() => {
    if (!ativo) return;
    const id = setInterval(() => setAgora(Date.now()), 1000);
    return () => clearInterval(id);
  }, [ativo]);
  return agora;
}
