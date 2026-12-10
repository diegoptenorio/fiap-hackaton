'use client';

import Link from 'next/link';
import { Avatar, Logo } from '../components/ui';
import { FAMILIA_ID, RESPONSAVEL_ATUAL } from '../lib/constantes';
import { useApp, useDados } from '../lib/estado';

/** Escolha de perfil: a criança só toca no próprio perfil, sem PIN (RN-07). */
export default function QuemEstaUsando() {
  const { restaurarExemplo, modo, sair } = useApp();
  const { dados: criancas } = useDados((d) => d.criancas.daFamilia(FAMILIA_ID));

  return (
    <main className="perfis">
      <Logo />
      <h1>Quem está usando?</h1>
      <p className="texto-suave">Escolha o seu perfil</p>
      <div className="perfis-grade">
        {(criancas ?? []).map((c) => (
          <Link
            key={c.id}
            href={`/crianca/${c.id}`}
            className="perfil"
            aria-label={`Entrar como ${c.nome}`}
            style={{ textDecoration: 'none', color: 'inherit' }}
          >
            <Avatar nome={c.nome} cor={c.cor} tamanho={88} />
            {c.nome}
          </Link>
        ))}
      </div>
      <div style={{ display: 'grid', gap: 8 }}>
        <Link href="/responsavel" className="botao botao-contorno" style={{ textDecoration: 'none' }}>
          Entrar como responsável ({RESPONSAVEL_ATUAL.nome})
        </Link>
        {modo === 'exemplo' ? (
          <button type="button" className="link" onClick={restaurarExemplo}>
            Restaurar dados de exemplo
          </button>
        ) : (
          <button type="button" className="link" onClick={() => void sair()}>
            Sair da conta
          </button>
        )}
      </div>
    </main>
  );
}
