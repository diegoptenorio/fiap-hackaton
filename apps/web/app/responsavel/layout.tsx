'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { carregarFilaDeAprovacao, carregarPedidosDaLoja } from '@rumo/application';
import { Avatar, Logo } from '../../components/ui';
import { FAMILIA_ID, RESPONSAVEL_ATUAL } from '../../lib/constantes';
import { useDados } from '../../lib/estado';

/** Área dos responsáveis na web: menu lateral (as abas do mobile viram menu, UX-06). */
export default function LayoutDoResponsavel({ children }: { children: ReactNode }) {
  const caminho = usePathname();
  const { dados: aguardando } = useDados(
    async (d) =>
      (await carregarFilaDeAprovacao(d)(FAMILIA_ID)).length + (await carregarPedidosDaLoja(d)(FAMILIA_ID)).length,
  );
  const itens = [
    { href: '/responsavel/semana', titulo: 'Semana', icone: '🏠', contador: 0 },
    { href: '/responsavel/aprovar', titulo: 'Aprovar', icone: '📥', contador: aguardando ?? 0 },
    { href: '/responsavel/rotina', titulo: 'Rotina', icone: '📅', contador: 0 },
    { href: '/responsavel/agenda', titulo: 'Agenda', icone: '🏫', contador: 0 },
    { href: '/responsavel/recompensas', titulo: 'Loja', icone: '🎁', contador: 0 },
    { href: '/responsavel/familia', titulo: 'Família', icone: '👪', contador: 0 },
  ];
  return (
    <div className="painel">
      <aside className="lateral">
        <Logo />
        <nav aria-label="Menu dos responsáveis" style={{ display: 'grid', gap: 4 }}>
          {itens.map((i) => (
            <Link
              key={i.href}
              href={i.href}
              className="nav"
              aria-current={caminho.startsWith(i.href) ? 'page' : undefined}
            >
              <span aria-hidden>{i.icone}</span>
              {i.titulo}
              {i.contador > 0 && (
                <span className="n" aria-label={`${i.contador} aguardando`}>
                  {i.contador}
                </span>
              )}
            </Link>
          ))}
        </nav>
        <div className="eu">
          <Avatar nome={RESPONSAVEL_ATUAL.nome} cor="#B35F8A" tamanho={38} />
          <div style={{ flex: 1 }}>
            <b>{RESPONSAVEL_ATUAL.nome}</b>
            <Link href="/" className="texto-suave" style={{ fontSize: 13 }}>
              Sair
            </Link>
          </div>
        </div>
      </aside>
      <div className="conteudo">{children}</div>
    </div>
  );
}
