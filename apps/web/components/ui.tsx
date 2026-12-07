'use client';

import { useEffect, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { inicial } from '@rumo/domain';
import { chaveDoIcone } from '@rumo/apresentacao';

type Variante = 'primario' | 'secundario' | 'contorno' | 'ajuda' | 'sucesso';

export function Botao({
  variante = 'primario',
  compacto,
  className,
  ...resto
}: ButtonHTMLAttributes<HTMLButtonElement> & { variante?: Variante; compacto?: boolean }) {
  return <button type="button" className={`botao botao-${variante}${compacto ? ' botao-compacto' : ''} ${className ?? ''}`} {...resto} />;
}

export type TomDoSelo = 'neutro' | 'pontos' | 'sucesso' | 'aguardando' | 'hora' | 'escola' | 'primario';

export function Selo({ children, tom = 'neutro' }: { children: ReactNode; tom?: TomDoSelo }) {
  return <span className={`selo selo-${tom}`}>{children}</span>;
}

export function Avatar({ nome, cor, tamanho = 44 }: { nome: string; cor: string; tamanho?: number }) {
  return (
    <span
      className="avatar"
      aria-hidden
      style={{ width: tamanho, height: tamanho, borderRadius: tamanho * 0.32, background: cor, fontSize: tamanho * 0.42 }}
    >
      {inicial(nome)}
    </span>
  );
}

export function Opcao({ children, selecionada, aoTocar, rotulo }: { children: ReactNode; selecionada: boolean; aoTocar: () => void; rotulo?: string }) {
  return (
    <button type="button" className={`opcao${selecionada ? ' opcao-sel' : ''}`} aria-pressed={selecionada} aria-label={rotulo} onClick={aoTocar}>
      {children}
    </button>
  );
}

/** Aviso temporário com o resultado da ação (UX-03). */
export function Aviso({
  titulo,
  detalhe,
  acao,
  aoFechar,
}: {
  titulo: string;
  detalhe?: string;
  acao?: { titulo: string; aoTocar: () => void };
  aoFechar: () => void;
}) {
  useEffect(() => {
    const id = setTimeout(aoFechar, 5000);
    return () => clearTimeout(id);
  }, [aoFechar, titulo]);
  return (
    <div className="aviso" role="status" aria-live="polite">
      <span className="aviso-icone" aria-hidden>
        ✓
      </span>
      <div style={{ flex: 1 }}>
        <b>{titulo}</b>
        {detalhe && <small>{detalhe}</small>}
      </div>
      {acao && (
        <button type="button" className="aviso-acao" onClick={acao.aoTocar}>
          {acao.titulo}
        </button>
      )}
    </div>
  );
}

export function Vazio({ emoji, titulo, texto }: { emoji: string; titulo: string; texto: string }) {
  return (
    <div className="vazio">
      <span className="vazio-icone" aria-hidden>
        {emoji}
      </span>
      <h2>{titulo}</h2>
      <p>{texto}</p>
    </div>
  );
}

export function Logo() {
  return (
    <span className="logo">
      <span className="logo-icone" aria-hidden>
        🧭
      </span>
      Rumo
    </span>
  );
}

/** Ícone flat da tarefa (SVG em /public/icones); emojis sem desenho aparecem como texto. Decorativo. */
export function IconeDaTarefa({ icone }: { icone: string }) {
  const chave = chaveDoIcone(icone);
  if (!chave) return <>{icone}</>;
  return <img src={`/icones/${chave}.svg`} alt="" className="icone-img" draggable={false} />;
}
