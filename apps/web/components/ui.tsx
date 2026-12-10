'use client';

import { useEffect, useState, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { inicial } from '@rumo/domain';
import { chaveDoIcone } from '@rumo/apresentacao';

type Variante = 'primario' | 'secundario' | 'contorno' | 'ajuda' | 'sucesso';

export function Botao({
  variante = 'primario',
  compacto,
  className,
  ...resto
}: ButtonHTMLAttributes<HTMLButtonElement> & { variante?: Variante; compacto?: boolean }) {
  return (
    <button
      type="button"
      className={`botao botao-${variante}${compacto ? ' botao-compacto' : ''} ${className ?? ''}`}
      {...resto}
    />
  );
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
      style={{
        width: tamanho,
        height: tamanho,
        borderRadius: tamanho * 0.32,
        background: cor,
        fontSize: tamanho * 0.42,
      }}
    >
      {inicial(nome)}
    </span>
  );
}

export function Opcao({
  children,
  selecionada,
  aoTocar,
  rotulo,
}: {
  children: ReactNode;
  selecionada: boolean;
  aoTocar: () => void;
  rotulo?: string;
}) {
  return (
    <button
      type="button"
      className={`opcao${selecionada ? ' opcao-sel' : ''}`}
      aria-pressed={selecionada}
      aria-label={rotulo}
      onClick={aoTocar}
    >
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
  tipo = 'sucesso',
}: {
  titulo: string;
  detalhe?: string;
  acao?: { titulo: string; aoTocar: () => void };
  aoFechar: () => void;
  /** Erro usa role=alert e ícone de atenção (UX-03). */
  tipo?: 'sucesso' | 'erro';
}) {
  useEffect(() => {
    const id = setTimeout(aoFechar, 5000);
    return () => clearTimeout(id);
  }, [aoFechar, titulo]);
  return (
    <div
      className={`aviso${tipo === 'erro' ? ' aviso-erro' : ''}`}
      role={tipo === 'erro' ? 'alert' : 'status'}
      aria-live={tipo === 'erro' ? 'assertive' : 'polite'}
    >
      <span className="aviso-icone" aria-hidden>
        {tipo === 'erro' ? '!' : '✓'}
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

/**
 * Estado de carga de uma tela (UX-03): carregando, falha com "Tentar de novo",
 * ou "não encontrado" quando terminou sem dados.
 */
export function Carga({
  erro,
  carregando,
  aoTentar,
}: {
  erro: string | null;
  carregando: boolean;
  aoTentar: () => void;
}) {
  if (erro) {
    return (
      <div className="vazio" role="alert">
        <div className="vazio-icone vazio-icone-erro" aria-hidden>
          ⚠️
        </div>
        <h2>Não deu para carregar</h2>
        <p>Confira a conexão e tente de novo. Nada do que você fez foi perdido.</p>
        <Botao onClick={aoTentar} style={{ marginTop: 16 }}>
          Tentar de novo
        </Botao>
      </div>
    );
  }
  if (carregando) {
    return (
      <div className="carga" role="status" aria-live="polite">
        <span className="carga-giro" aria-hidden />
        Carregando…
      </div>
    );
  }
  return <Vazio emoji="🔎" titulo="Não encontramos isso" texto="Pode ter sido removido. Volte e escolha de novo." />;
}

/** Aviso fixo quando o navegador fica sem internet (UX-03). Os dados de exemplo continuam salvos aqui. */
export function SemConexao() {
  const [online, setOnline] = useState(true);
  useEffect(() => {
    setOnline(navigator.onLine);
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    return () => {
      window.removeEventListener('online', on);
      window.removeEventListener('offline', off);
    };
  }, []);
  if (online) return null;
  return (
    <div className="sem-conexao" role="status">
      <b>Sem conexão.</b> Você pode continuar: o que fizer fica salvo neste aparelho.
    </div>
  );
}
