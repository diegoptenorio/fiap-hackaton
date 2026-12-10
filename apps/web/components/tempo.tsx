'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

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

/** Relógio visual em anel (RN-11, RN-13). `fracao` vai de 1 (cheio) a 0, no sentido horário a partir do topo. */
export function Anel({
  tamanho,
  espessura,
  fracao,
  cor,
  trilho,
  children,
}: {
  tamanho: number;
  espessura: number;
  fracao: number;
  cor: string;
  trilho: string;
  children?: ReactNode;
}) {
  const r = (tamanho - espessura) / 2;
  const c = 2 * Math.PI * r;
  const f = Math.min(1, Math.max(0, fracao));
  return (
    <div className="anel" style={{ width: tamanho, height: tamanho }}>
      <svg width={tamanho} height={tamanho} viewBox={`0 0 ${tamanho} ${tamanho}`} aria-hidden>
        <circle cx={tamanho / 2} cy={tamanho / 2} r={r} fill="none" stroke={trilho} strokeWidth={espessura} />
        {f > 0 && (
          <circle
            cx={tamanho / 2}
            cy={tamanho / 2}
            r={r}
            fill="none"
            stroke={cor}
            strokeWidth={espessura}
            strokeLinecap="round"
            strokeDasharray={`${c * f} ${c}`}
            transform={`rotate(-90 ${tamanho / 2} ${tamanho / 2})`}
          />
        )}
      </svg>
      <div className="anel-centro">{children}</div>
    </div>
  );
}

/** Mantém a tela acesa durante o modo foco, onde o navegador permite (Screen Wake Lock). */
export function useTelaAcesa(ativo: boolean) {
  useEffect(() => {
    if (!ativo || !('wakeLock' in navigator)) return;
    let trava: { release: () => Promise<void> } | null = null;
    navigator.wakeLock
      .request('screen')
      .then((t) => (trava = t))
      .catch(() => undefined);
    return () => void trava?.release();
  }, [ativo]);
}

/** Botão que só age depois de mantido pressionado (mouse, toque ou Enter/Espaço) por `ms` (RN-13: sair do foco). */
export function BotaoSegurar({
  ms,
  aoConcluir,
  className,
  children,
}: {
  ms: number;
  aoConcluir: () => void;
  className?: string;
  children: ReactNode;
}) {
  const [segurando, setSegurando] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const comecar = () => {
    if (timer.current) return;
    setSegurando(true);
    timer.current = setTimeout(() => {
      timer.current = null;
      setSegurando(false);
      aoConcluir();
    }, ms);
  };
  const soltar = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
    setSegurando(false);
  };
  useEffect(() => soltar, []);
  return (
    <button
      type="button"
      className={`${className ?? ''} segurar${segurando ? ' segurando' : ''}`}
      style={{ ['--segurar-ms' as string]: `${ms}ms` }}
      onPointerDown={comecar}
      onPointerUp={soltar}
      onPointerLeave={soltar}
      onPointerCancel={soltar}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), comecar())}
      onKeyUp={(e) => (e.key === 'Enter' || e.key === ' ') && soltar()}
      aria-describedby="dica-segurar"
    >
      <span className="segurar-preenchimento" aria-hidden />
      <span style={{ position: 'relative' }}>{children}</span>
    </button>
  );
}
