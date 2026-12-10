'use client';

import Link from 'next/link';
import { useCallback, useState } from 'react';
import { carregarFamilia, convidarResponsavel, listarHistorico } from '@rumo/application';
import { dataLocal, ErroDeDominio } from '@rumo/domain';
import { Avatar, Aviso, Botao, Selo, Carga } from '../../../components/ui';
import {
  descreverCrianca,
  FAMILIA_ID,
  fraseDoHistorico,
  horaCurta,
  nomeDoDia,
  RESPONSAVEL_ATUAL,
} from '../../../lib/constantes';
import { useApp, useDados } from '../../../lib/estado';

/** Família (RN-04, RN-05, RN-24, RN-25): filhos, responsáveis, convite e histórico de quem fez o quê. */
export default function Familia() {
  const { deps, atualizar } = useApp();
  const {
    dados,
    erro: erroDeCarga,
    carregando,
    recarregar,
  } = useDados(async (d) => ({
    familia: await carregarFamilia(d)(FAMILIA_ID),
    historico: await listarHistorico(d)(FAMILIA_ID, 30),
  }));
  const [convidando, setConvidando] = useState(false);
  const [email, setEmail] = useState('');
  const [erro, setErro] = useState<string | null>(null);
  const [aviso, setAviso] = useState<string | null>(null);
  const fecharAviso = useCallback(() => setAviso(null), []);
  const hoje = new Date();
  if (!dados) return <Carga erro={erroDeCarga} carregando={carregando} aoTentar={recarregar} />;
  const { familia, historico } = dados;

  const convidar = async () => {
    try {
      setErro(null);
      const c = await convidarResponsavel(deps)({ familiaId: FAMILIA_ID, email, responsavelId: RESPONSAVEL_ATUAL.id });
      setConvidando(false);
      setEmail('');
      setAviso(c.email);
      atualizar();
    } catch (e) {
      setErro(e instanceof ErroDeDominio ? e.message : 'Não foi possível convidar agora. Tente de novo.');
    }
  };

  const grupos = new Map<string, typeof historico>();
  for (const r of historico) {
    const dia = dataLocal(new Date(r.em));
    grupos.set(dia, [...(grupos.get(dia) ?? []), r]);
  }

  return (
    <>
      <div className="conteudo-topo">
        <div>
          <h1>Família</h1>
          <p className="texto-suave">Filhos, responsáveis e o histórico de quem fez o quê</p>
        </div>
      </div>

      <div className="familia-grade">
        <div style={{ display: 'grid', gap: 24, alignContent: 'start' }}>
          <section aria-labelledby="t-filhos">
            <div className="bloco-topo">
              <h2 id="t-filhos">Filhos</h2>
              <Link href="/responsavel/familia/novo">+ Adicionar filho</Link>
            </div>
            <ul className="lista-familia">
              {familia.criancas.map((c) => (
                <li key={c.id}>
                  <Link href={`/responsavel/familia/${c.id}`} className="cartao pessoa">
                    <Avatar nome={c.nome} cor={c.cor} tamanho={44} />
                    <span style={{ flex: 1 }}>
                      <b>{c.nome}</b>
                      <small className="texto-suave">{descreverCrianca(c, hoje) || 'Complete o perfil'}</small>
                    </span>
                    <span className="texto-suave">Perfil e preferências ›</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="t-resp">
            <div className="bloco-topo">
              <h2 id="t-resp">Responsáveis</h2>
              <button type="button" className="link-acao" onClick={() => (setErro(null), setConvidando(true))}>
                + Convidar responsável
              </button>
            </div>
            <ul className="lista-familia">
              {familia.responsaveis.map((r) => (
                <li key={r.id} className="cartao pessoa">
                  <Avatar nome={r.nome} cor="#B35F8A" tamanho={44} />
                  <span style={{ flex: 1 }}>
                    <b>{r.nome}</b>
                    <small className="texto-suave">{r.id === RESPONSAVEL_ATUAL.id ? 'Você' : r.email}</small>
                  </span>
                </li>
              ))}
              {familia.convitesPendentes.map((c) => (
                <li key={c.id} className="cartao pessoa">
                  <Avatar nome={c.email} cor="#8A93B0" tamanho={44} />
                  <span style={{ flex: 1 }}>
                    <b>{c.email}</b>
                    <small className="texto-suave">Convite enviado · aguardando</small>
                  </span>
                  <Selo tom="aguardando">Pendente</Selo>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="cartao bloco-lado" aria-labelledby="t-hist">
          <h2 id="t-hist" style={{ fontSize: 16 }}>
            Histórico de aprovações
          </h2>
          {historico.length === 0 && (
            <p className="texto-suave">Aprovações, trocas e edições aparecem aqui com quem fez e quando.</p>
          )}
          {[...grupos].map(([dia, registros]) => (
            <div key={dia} style={{ display: 'grid', gap: 6 }}>
              <h3 className="dia-historico">{nomeDoDia(dia, hoje)}</h3>
              <ul className="lista-familia">
                {registros.map((r, i) => (
                  <li key={`${r.alvoId}-${r.em}-${i}`} className="linha-lado">
                    <Avatar nome={r.autor} cor="#B35F8A" tamanho={30} />
                    <span style={{ flex: 1, fontWeight: 700 }}>{fraseDoHistorico(r)}</span>
                    <small className="texto-suave">{horaCurta(r.em)}</small>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      </div>

      {convidando && (
        <div className="dialogo-fundo" onClick={() => setConvidando(false)}>
          <form
            className="dialogo"
            role="dialog"
            aria-modal="true"
            aria-labelledby="t-convite"
            onClick={(e) => e.stopPropagation()}
            onSubmit={(e) => (e.preventDefault(), convidar())}
          >
            <h2 id="t-convite" style={{ fontSize: 22 }}>
              Convidar responsável
            </h2>
            <p className="texto-suave">
              A pessoa recebe um link, cria a própria senha e entra com as mesmas permissões que você.
            </p>
            <label className="campo">
              <span>E-mail</span>
              <input
                type="email"
                className="entrada"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@exemplo.com"
                autoFocus
              />
            </label>
            {erro && (
              <p className="erro" role="alert">
                {erro}
              </p>
            )}
            <Botao type="submit">Enviar convite</Botao>
            <Botao variante="secundario" onClick={() => setConvidando(false)}>
              Cancelar
            </Botao>
          </form>
        </div>
      )}
      {aviso && (
        <Aviso
          titulo="Convite enviado"
          detalhe={`${aviso} recebe o link para entrar na família.`}
          aoFechar={fecharAviso}
        />
      )}
    </>
  );
}
