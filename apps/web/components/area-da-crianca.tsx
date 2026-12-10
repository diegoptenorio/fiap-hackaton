'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { carregarPreferencias } from '@rumo/application';
import { ajustesDasPreferencias } from '@rumo/apresentacao';
import { useDados } from '../lib/estado';
import { variaveisCss } from '../lib/tema';

/** Movimento reduzido do sistema (RT-21), acompanhando mudanças. */
function useMovimentoReduzidoDoSistema(): boolean {
  const [reduzido, setReduzido] = useState(false);
  useEffect(() => {
    const m = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduzido(m.matches);
    const ouvir = (e: MediaQueryListEvent) => setReduzido(e.matches);
    m.addEventListener('change', ouvir);
    return () => m.removeEventListener('change', ouvir);
  }, []);
  return reduzido;
}

/**
 * Tudo que a criança vê segue as preferências dela (RN-40 a RN-44): cores e contraste,
 * tamanho do texto (somado ao zoom do navegador), fonte de leitura facilitada, modo simples e movimento reduzido.
 */
export function AreaDaCrianca({ criancaId, children }: { criancaId: string | null | undefined; children: ReactNode }) {
  const sistema = useMovimentoReduzidoDoSistema();
  const { dados: preferencias } = useDados(
    async (d) => (criancaId ? carregarPreferencias(d)(criancaId) : null),
    [criancaId],
  );
  if (!preferencias) return <div className="area-crianca">{children}</div>;
  const a = ajustesDasPreferencias(preferencias, sistema);
  const classes = [
    'area-crianca',
    a.esquema === 'altoContraste' ? 'alto-contraste' : '',
    a.esquema === 'escuro' ? 'tema-escuro' : '',
    a.animacoes ? '' : 'movimento-reduzido',
    a.simples ? 'simples' : '',
  ].join(' ');
  return (
    <div
      className={classes}
      style={variaveisCss(a.esquema, { leituraFacilitada: a.leituraFacilitada, escala: a.escalaDoTexto })}
      data-esquema={a.esquema}
    >
      {children}
    </div>
  );
}
