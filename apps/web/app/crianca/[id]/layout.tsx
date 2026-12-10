'use client';

import Link from 'next/link';
import { useParams, usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { Avatar, Logo } from '../../../components/ui';
import { AreaDaCrianca } from '../../../components/area-da-crianca';
import { useDados } from '../../../lib/estado';

/** Área da criança na web: abas no topo (Meu dia · Progresso · Loja), coerentes com o mobile (UX-06). */
export default function LayoutDaCrianca({ children }: { children: ReactNode }) {
  const { id } = useParams<{ id: string }>();
  const caminho = usePathname();
  const { dados } = useDados(
    async (d) => ({ crianca: await d.criancas.porId(id), carteira: await d.carteiras.daCrianca(id) }),
    [id],
  );
  const abas = [
    { href: `/crianca/${id}`, titulo: 'Meu dia', icone: '🗺️' },
    { href: `/crianca/${id}/progresso`, titulo: 'Progresso', icone: '⭐' },
    { href: `/crianca/${id}/loja`, titulo: 'Loja', icone: '🎁' },
  ];

  return (
    <AreaDaCrianca criancaId={id}>
      <header className="cabecalho-crianca">
        <Logo />
        <nav className="abas" aria-label="Menu">
          {abas.map((a) => (
            <Link key={a.href} href={a.href} className="aba" aria-current={caminho === a.href ? 'page' : undefined}>
              <span aria-hidden>{a.icone}</span>
              <span>{a.titulo}</span>
            </Link>
          ))}
        </nav>
        {dados?.crianca && (
          <Link href="/" className="quem" aria-label={`${dados.crianca.nome}. Trocar de perfil`}>
            <span className="pontos" aria-label={`${dados.carteira.disponivel} pontos`}>
              ★ {dados.carteira.disponivel}
            </span>
            <Avatar nome={dados.crianca.nome} cor={dados.crianca.cor} />
          </Link>
        )}
      </header>
      {children}
    </AreaDaCrianca>
  );
}
