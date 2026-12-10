'use client';

import { useEffect, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import { salvarCrianca } from '@rumo/application';
import { ErroDeDominio } from '@rumo/domain';
import {
  aceitarConvite,
  criarFamilia,
  dependenciasSupabase,
  entrarNaFamiliaDeExemplo,
  meusConvites,
  mensagemDeEntrada,
  minhaFamilia,
  type ConviteRecebido,
} from '@rumo/infra/supabase';
import { uuidV4 } from '@rumo/infra';
import { CORES_DE_PERFIL } from '../lib/constantes';
import { supabase } from '../lib/supabase';
import { Avatar, Botao, Logo } from './ui';

const mensagem = (e: unknown) =>
  e instanceof ErroDeDominio ? e.message : mensagemDeEntrada(e instanceof Error ? e.message : String(e));

/**
 * Entrada do responsável com Supabase (RN-02) e primeiro acesso (RN-08):
 * criar a família com o primeiro filho, aceitar um convite (RN-05) ou usar a família de exemplo.
 */
export function Entrada({ aoEntrarNaFamilia }: { aoEntrarNaFamilia: () => Promise<void> }) {
  const [sessao, setSessao] = useState<Session | null | undefined>(undefined);
  useEffect(() => {
    const db = supabase();
    db.auth.getSession().then(({ data }) => setSessao(data.session));
    const { data } = db.auth.onAuthStateChange((_e, s) => setSessao(s));
    return () => data.subscription.unsubscribe();
  }, []);

  if (sessao === undefined) return null;
  return (
    <main className="tela-de-entrada">
      <Logo />
      {sessao ? <PrimeiroAcesso sessao={sessao} aoEntrarNaFamilia={aoEntrarNaFamilia} /> : <Conta />}
    </main>
  );
}

function Conta() {
  const [criando, setCriando] = useState(false);
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);

  const enviar = async () => {
    setErro(null);
    setEnviando(true);
    const db = supabase();
    const r = criando
      ? await db.auth.signUp({ email, password: senha, options: { data: { nome: nome.trim() } } })
      : await db.auth.signInWithPassword({ email, password: senha });
    setEnviando(false);
    if (r.error) setErro(mensagemDeEntrada(r.error.message));
    else if (criando && !r.data.session)
      setErro('Conta criada. Confirme o e-mail para entrar (ou desligue "Confirm email" no Supabase).');
  };

  return (
    <form
      className="cartao entrada-cartao"
      onSubmit={(e) => (e.preventDefault(), void enviar())}
      aria-labelledby="t-conta"
    >
      <h1 id="t-conta">{criando ? 'Criar conta do responsável' : 'Entrar como responsável'}</h1>
      <p className="texto-suave">
        {criando
          ? 'Depois você cria a família e adiciona os filhos.'
          : 'Os filhos usam o app no aparelho da família, sem senha.'}
      </p>
      {criando && (
        <label className="campo">
          <span>Seu nome</span>
          <input
            className="entrada"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            autoComplete="name"
            required
          />
        </label>
      )}
      <label className="campo">
        <span>E-mail</span>
        <input
          type="email"
          className="entrada"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          required
        />
      </label>
      <label className="campo">
        <span>Senha {criando && <em>· pelo menos 6 caracteres</em>}</span>
        <input
          type="password"
          className="entrada"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          autoComplete={criando ? 'new-password' : 'current-password'}
          required
        />
      </label>
      {erro && (
        <p className="erro" role="alert">
          {erro}
        </p>
      )}
      <Botao type="submit" disabled={enviando}>
        {enviando ? 'Aguarde…' : criando ? 'Criar conta' : 'Entrar'}
      </Botao>
      <button type="button" className="link-acao" onClick={() => (setErro(null), setCriando(!criando))}>
        {criando ? 'Já tenho conta: entrar' : 'Primeira vez? Criar conta'}
      </button>
    </form>
  );
}

function PrimeiroAcesso({ sessao, aoEntrarNaFamilia }: { sessao: Session; aoEntrarNaFamilia: () => Promise<void> }) {
  const nomeDaConta = String(sessao.user.user_metadata?.nome ?? '').trim();
  const [nome, setNome] = useState(nomeDaConta);
  const sobrenome = nomeDaConta.split(' ').slice(1).join(' ');
  const [familia, setFamilia] = useState(sobrenome ? `Família ${sobrenome}` : '');
  const [filho, setFilho] = useState('');
  const [convites, setConvites] = useState<ConviteRecebido[]>([]);
  const [erro, setErro] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    meusConvites(supabase())
      .then(setConvites)
      .catch(() => setConvites([]));
  }, []);

  const fazer = async (acao: () => Promise<unknown>) => {
    setErro(null);
    setEnviando(true);
    try {
      await acao();
      await aoEntrarNaFamilia();
    } catch (e) {
      setErro(mensagem(e));
    } finally {
      setEnviando(false);
    }
  };

  const criar = () =>
    fazer(async () => {
      if (!nome.trim() || !familia.trim() || !filho.trim())
        throw new Error('Preencha seu nome, o nome da família e o do primeiro filho.');
      const db = supabase();
      const familiaId = await criarFamilia(db, familia.trim(), nome.trim());
      const eu = await minhaFamilia(db);
      await salvarCrianca(dependenciasSupabase(db))(
        { id: uuidV4(), familiaId, nome: filho, cor: CORES_DE_PERFIL[0]! },
        eu?.responsavel.id ?? 'primeiro-acesso',
      );
    });

  return (
    <div className="entrada-coluna">
      <section className="cartao entrada-cartao" aria-labelledby="t-familia">
        <h1 id="t-familia">Primeiro acesso</h1>
        <p className="texto-suave">Conta: {sessao.user.email}</p>
        <label className="campo">
          <span>Seu nome</span>
          <input className="entrada" value={nome} onChange={(e) => setNome(e.target.value)} />
        </label>

        {convites.length > 0 && (
          <div className="campo">
            <span>Convites para você</span>
            {convites.map((c) => (
              <Botao
                key={c.id}
                variante="sucesso"
                disabled={enviando}
                onClick={() => fazer(() => aceitarConvite(supabase(), c.id, nome.trim() || 'Responsável'))}
              >
                Entrar na {c.nomeDaFamilia}
              </Botao>
            ))}
          </div>
        )}

        <h2 style={{ fontSize: 17, marginTop: 8 }}>Criar a família</h2>
        <label className="campo">
          <span>Nome da família</span>
          <input
            className="entrada"
            value={familia}
            onChange={(e) => setFamilia(e.target.value)}
            placeholder="Família Souza"
          />
        </label>
        <label className="campo">
          <span>Primeiro filho</span>
          <span style={{ display: 'flex', gap: 10, alignItems: 'center', fontWeight: 400 }}>
            <Avatar nome={filho || '?'} cor={CORES_DE_PERFIL[0]!} tamanho={44} />
            <input className="entrada" value={filho} onChange={(e) => setFilho(e.target.value)} placeholder="Nome" />
          </span>
        </label>
        {erro && (
          <p className="erro" role="alert">
            {erro}
          </p>
        )}
        <Botao disabled={enviando} onClick={() => void criar()}>
          Criar família
        </Botao>
        <p className="texto-suave" style={{ fontSize: 14 }}>
          Depois, em Família, você completa o perfil, adiciona outros filhos e convida outro responsável.
        </p>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="link-acao"
            disabled={enviando}
            onClick={() => void fazer(() => entrarNaFamiliaDeExemplo(supabase()))}
          >
            Usar a família de exemplo
          </button>
          <button type="button" className="link-acao" onClick={() => void supabase().auth.signOut()}>
            Sair da conta
          </button>
        </div>
      </section>
    </div>
  );
}
