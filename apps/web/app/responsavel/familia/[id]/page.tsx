'use client';

import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState, type ReactNode } from 'react';
import { carregarPreferencias, salvarAcessibilidade, salvarCrianca } from '@rumo/application';
import { ErroDeDominio, type NivelDeTexto, type Preferencias } from '@rumo/domain';
import { Avatar, Botao, Carga } from '../../../../components/ui';
import {
  CORES_DE_PERFIL,
  FAMILIA_ID,
  RESPONSAVEL_ATUAL,
  TEXTO_DAS_PREFERENCIAS as TX,
} from '../../../../lib/constantes';
import { useApp, useDados } from '../../../../lib/estado';

/** Perfil do filho (RN-03, RN-25) e preferências de acessibilidade (RN-40 a RN-44). "novo" cadastra um filho. */
export default function Filho() {
  const { id } = useParams<{ id: string }>();
  const novo = id === 'novo';
  const router = useRouter();
  const { deps, atualizar } = useApp();
  const {
    dados,
    erro: erroDeCarga,
    carregando,
    recarregar,
  } = useDados(
    async (d) =>
      novo
        ? { crianca: null, preferencias: null }
        : { crianca: await d.criancas.porId(id), preferencias: await carregarPreferencias(d)(id) },
    [id],
  );
  const [f, setF] = useState({ nome: '', nascimento: '', turma: '', escola: '', cor: CORES_DE_PERFIL[0]! });
  const [erro, setErro] = useState<string | null>(null);
  const [salvo, setSalvo] = useState(false);

  useEffect(() => {
    const c = dados?.crianca;
    if (c)
      setF({ nome: c.nome, nascimento: c.nascimento ?? '', turma: c.turma ?? '', escola: c.escola ?? '', cor: c.cor });
  }, [dados?.crianca]);

  if (!dados) return <Carga erro={erroDeCarga} carregando={carregando} aoTentar={recarregar} />;
  const p = dados.preferencias;
  const muda = (m: Partial<typeof f>) => (setSalvo(false), setF({ ...f, ...m }));

  const salvar = async () => {
    try {
      setErro(null);
      await salvarCrianca(deps)(
        {
          id: novo ? deps.ids.novo() : id,
          familiaId: FAMILIA_ID,
          nome: f.nome,
          cor: f.cor,
          nascimento: f.nascimento,
          turma: f.turma,
          escola: f.escola,
        },
        RESPONSAVEL_ATUAL.id,
      );
      atualizar();
      if (novo) router.push('/responsavel/familia');
      else setSalvo(true);
    } catch (e) {
      setErro(e instanceof ErroDeDominio ? e.message : 'Não foi possível salvar agora. Tente de novo.');
    }
  };

  const ajustar = async (m: Partial<Omit<Preferencias, 'temaDoMapa'>>) => {
    await salvarAcessibilidade(deps)(id, m);
    atualizar();
  };

  return (
    <>
      <div className="conteudo-topo">
        <Link href="/responsavel/familia" className="voltar" aria-label="Voltar para Família">
          ‹
        </Link>
        <h1>{novo ? 'Adicionar filho' : f.nome || 'Filho'}</h1>
      </div>

      <div className="familia-grade">
        <form className="cartao bloco-lado" onSubmit={(e) => (e.preventDefault(), salvar())} aria-labelledby="t-perfil">
          <h2 id="t-perfil" style={{ fontSize: 17 }}>
            Perfil
          </h2>
          <label className="campo">
            <span>Nome</span>
            <input
              className="entrada"
              value={f.nome}
              onChange={(e) => muda({ nome: e.target.value })}
              placeholder="Ex.: Bia"
            />
          </label>
          <label className="campo">
            <span>Nascimento</span>
            <input
              type="date"
              className="entrada"
              value={f.nascimento}
              onChange={(e) => muda({ nascimento: e.target.value })}
            />
          </label>
          <div style={{ display: 'flex', gap: 12 }}>
            <label className="campo" style={{ flex: 1 }}>
              <span>
                Escola <em>· opcional</em>
              </span>
              <input
                className="entrada"
                value={f.escola}
                onChange={(e) => muda({ escola: e.target.value })}
                placeholder="FIAP School"
              />
            </label>
            <label className="campo" style={{ flex: 1 }}>
              <span>
                Turma <em>· opcional</em>
              </span>
              <input
                className="entrada"
                value={f.turma}
                onChange={(e) => muda({ turma: e.target.value })}
                placeholder="5º ano B"
              />
            </label>
          </div>
          <div className="campo">
            <span>Cor do perfil</span>
            <div className="opcoes" role="radiogroup" aria-label="Cor do perfil">
              {CORES_DE_PERFIL.map((cor) => (
                <button
                  key={cor}
                  type="button"
                  role="radio"
                  aria-checked={f.cor === cor}
                  aria-label={`Cor ${cor}`}
                  className={`cor-perfil${f.cor === cor ? ' cor-sel' : ''}`}
                  onClick={() => muda({ cor })}
                >
                  <Avatar nome={f.nome || '?'} cor={cor} tamanho={40} />
                </button>
              ))}
            </div>
          </div>
          {erro && (
            <p className="erro" role="alert">
              {erro}
            </p>
          )}
          <Botao type="submit" variante={salvo ? 'sucesso' : 'primario'}>
            {salvo ? 'Perfil salvo ✓' : novo ? 'Adicionar filho' : 'Salvar perfil'}
          </Botao>
        </form>

        {p && (
          <section className="cartao bloco-lado" aria-labelledby="t-acess">
            <h2 id="t-acess" style={{ fontSize: 17 }}>
              Acessibilidade
            </h2>
            <p className="texto-suave">
              Vale na hora, no celular e na web. O tema do mapa é escolha de {f.nome || 'cada filho'}.
            </p>
            <Grupo rotulo={TX.nivelDeTexto.titulo} dica={TX.nivelDeTexto.dica}>
              {([1, 2, 3, 4] as NivelDeTexto[]).map((n) => (
                <button
                  key={n}
                  type="button"
                  role="radio"
                  aria-checked={p.nivelDeTexto === n}
                  aria-label={`Tamanho ${n} de 4`}
                  className={`opcao tamanho-texto${p.nivelDeTexto === n ? ' opcao-sel' : ''}`}
                  style={{ fontSize: 13 + n * 4 }}
                  onClick={() => ajustar({ nivelDeTexto: n })}
                >
                  A
                </button>
              ))}
            </Grupo>
            <Par
              rotulo={TX.altoContraste.titulo}
              nao={TX.altoContraste.nao}
              sim={TX.altoContraste.sim}
              valor={p.altoContraste}
              aoMudar={(v) => ajustar({ altoContraste: v })}
            />
            <Par
              rotulo={TX.temaEscuro.titulo}
              nao={TX.temaEscuro.nao}
              sim={TX.temaEscuro.sim}
              valor={p.temaEscuro}
              aoMudar={(v) => ajustar({ temaEscuro: v })}
            />
            <Par
              rotulo={TX.leituraFacilitada.titulo}
              nao={TX.leituraFacilitada.nao}
              sim={TX.leituraFacilitada.sim}
              valor={p.leituraFacilitada}
              aoMudar={(v) => ajustar({ leituraFacilitada: v })}
            />
            <Par
              rotulo={TX.modoSimples.titulo}
              nao={TX.modoSimples.nao}
              sim={TX.modoSimples.sim}
              valor={p.modoSimples}
              aoMudar={(v) => ajustar({ modoSimples: v })}
            />
            <label className="linha-switch">
              <div>
                <b>{TX.movimentoReduzido.titulo}</b>
                <small>{TX.movimentoReduzido.dica}</small>
              </div>
              <input
                type="checkbox"
                className="switch"
                checked={p.movimentoReduzido}
                onChange={(e) => ajustar({ movimentoReduzido: e.target.checked })}
              />
            </label>
            <label className="linha-switch">
              <div>
                <b>{TX.sons.titulo}</b>
                <small>{TX.sons.dica}</small>
              </div>
              <input
                type="checkbox"
                className="switch"
                checked={p.sons}
                onChange={(e) => ajustar({ sons: e.target.checked })}
              />
            </label>
          </section>
        )}
      </div>
    </>
  );
}

function Grupo({ rotulo, dica, children }: { rotulo: string; dica?: string; children: ReactNode }) {
  return (
    <div className="campo">
      <span>
        {rotulo}
        {dica && <em> · {dica}</em>}
      </span>
      <div className="opcoes" role="radiogroup" aria-label={rotulo}>
        {children}
      </div>
    </div>
  );
}

function Par({
  rotulo,
  nao,
  sim,
  valor,
  aoMudar,
}: {
  rotulo: string;
  nao: string;
  sim: string;
  valor: boolean;
  aoMudar: (v: boolean) => void;
}) {
  return (
    <Grupo rotulo={rotulo}>
      <button
        type="button"
        role="radio"
        aria-checked={!valor}
        className={`opcao${!valor ? ' opcao-sel' : ''}`}
        onClick={() => aoMudar(false)}
      >
        {nao}
      </button>
      <button
        type="button"
        role="radio"
        aria-checked={valor}
        className={`opcao${valor ? ' opcao-sel' : ''}`}
        onClick={() => aoMudar(true)}
      >
        {sim}
      </button>
    </Grupo>
  );
}
