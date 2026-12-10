'use client';

import { useState } from 'react';
import { listarAgenda, removerEventoEscolar, salvarEventoEscolar, sincronizarFiapSchool } from '@rumo/application';
import { dataLocal, ErroDeDominio, eventosPorDia, type EventoEscolar, type TipoDeEventoEscolar } from '@rumo/domain';
import { Avatar, Botao, Selo, Vazio, Carga } from '../../../components/ui';
import {
  FAMILIA_ID,
  horaCurta,
  ICONE_DO_TIPO_DE_EVENTO,
  moverData,
  NOME_DO_TIPO_DE_EVENTO,
  nomeDoDia,
  RESPONSAVEL_ATUAL,
  TOM_DO_TIPO_DE_EVENTO,
} from '../../../lib/constantes';
import { useApp, useDados } from '../../../lib/estado';

type Rascunho = {
  criancaId: string;
  tipo: TipoDeEventoEscolar;
  titulo: string;
  detalhe: string;
  data: string;
  hora: string;
};

/** Agenda escolar (RN-26): linha do tempo da família, sincronização simulada com a FIAP School e cadastro manual. */
export default function Agenda() {
  const { deps, atualizar, executar } = useApp();
  const {
    dados,
    erro: erroDeCarga,
    carregando,
    recarregar,
  } = useDados(async (d) => ({
    agenda: await listarAgenda(d)(FAMILIA_ID),
    criancas: await d.criancas.daFamilia(FAMILIA_ID),
  }));
  const [sincronizado, setSincronizado] = useState<string | null>(null);
  const [rascunho, setRascunho] = useState<Rascunho | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const hoje = new Date();
  if (!dados) return <Carga erro={erroDeCarga} carregando={carregando} aoTentar={recarregar} />;
  const { agenda, criancas } = dados;
  const criancaDe = new Map(criancas.map((c) => [c.id, c]));

  const sincronizar = () =>
    executar(async () => {
      const r = await sincronizarFiapSchool(deps)(FAMILIA_ID);
      setSincronizado(`${r.quantidade} eventos · agora ${horaCurta(r.em)}`);
      atualizar();
    });
  const muda = (m: Partial<Rascunho>) => setRascunho((r) => (r ? { ...r, ...m } : r));
  const salvar = async () => {
    if (!rascunho) return;
    try {
      await salvarEventoEscolar(deps)(
        {
          id: deps.ids.novo(),
          familiaId: FAMILIA_ID,
          criancaId: rascunho.criancaId,
          tipo: rascunho.tipo,
          titulo: rascunho.titulo,
          ...(rascunho.detalhe.trim() ? { detalhe: rascunho.detalhe } : {}),
          data: rascunho.data,
          ...(rascunho.hora ? { hora: rascunho.hora } : {}),
          origem: 'manual',
        },
        RESPONSAVEL_ATUAL.id,
      );
      setRascunho(null);
      atualizar();
    } catch (e) {
      setErro(e instanceof ErroDeDominio ? e.message : 'Não foi possível salvar agora. Tente de novo.');
    }
  };
  const remover = (e: EventoEscolar) =>
    executar(async () => {
      await removerEventoEscolar(deps)(e, RESPONSAVEL_ATUAL.id);
      atualizar();
    });

  return (
    <>
      <div className="conteudo-topo">
        <div>
          <h1>Agenda escolar</h1>
          <p className="texto-suave">Provas, entregas e eventos da escola de todos os filhos</p>
        </div>
        <span className="espaco" />
        <Botao variante="contorno" onClick={sincronizar}>
          ⟳ Sincronizar FIAP School
        </Botao>
        <Botao
          onClick={() => (
            setErro(null),
            setRascunho({
              criancaId: criancas[0]?.id ?? '',
              tipo: 'prova',
              titulo: '',
              detalhe: '',
              data: moverData(dataLocal(hoje), 1),
              hora: '',
            })
          )}
        >
          + Adicionar
        </Botao>
      </div>
      {sincronizado && (
        <p className="sinc-ok" role="status">
          🎓 Agenda da FIAP School sincronizada · {sincronizado}
        </p>
      )}

      {agenda.length === 0 ? (
        <Vazio
          emoji="🏫"
          titulo="Agenda vazia"
          texto="Sincronize com a FIAP School ou adicione provas e entregas à mão."
        />
      ) : (
        <ol className="linha-do-tempo">
          {eventosPorDia(agenda.map((a) => a.evento)).map((dia) => (
            <li key={dia.data}>
              <h2>{nomeDoDia(dia.data, hoje)}</h2>
              <ul>
                {dia.eventos.map((e) => {
                  const c = criancaDe.get(e.criancaId);
                  return (
                    <li key={e.id} className="cartao evento-escola">
                      <span className="icone-tarefa" aria-hidden>
                        {ICONE_DO_TIPO_DE_EVENTO[e.tipo]}
                      </span>
                      <div style={{ flex: 1 }}>
                        <b>{e.titulo}</b>
                        <small className="texto-suave">{[e.hora, e.detalhe].filter(Boolean).join(' · ')}</small>
                      </div>
                      {c && (
                        <span className="quem-evento">
                          <Avatar nome={c.nome} cor={c.cor} tamanho={24} /> {c.nome}
                        </span>
                      )}
                      <Selo tom={TOM_DO_TIPO_DE_EVENTO[e.tipo]}>{NOME_DO_TIPO_DE_EVENTO[e.tipo]}</Selo>
                      {e.origem === 'manual' ? (
                        <button
                          type="button"
                          className="link-perigo"
                          onClick={() => remover(e)}
                          aria-label={`Remover ${e.titulo}`}
                        >
                          Remover
                        </button>
                      ) : (
                        <small className="texto-suave" title="Vem da FIAP School">
                          FIAP School
                        </small>
                      )}
                    </li>
                  );
                })}
              </ul>
            </li>
          ))}
        </ol>
      )}

      {rascunho && (
        <div className="dialogo-fundo" onClick={() => setRascunho(null)}>
          <form
            className="dialogo"
            role="dialog"
            aria-modal="true"
            aria-labelledby="t-evento"
            onClick={(e) => e.stopPropagation()}
            onSubmit={(e) => (e.preventDefault(), salvar())}
          >
            <h2 id="t-evento" style={{ fontSize: 22 }}>
              Novo evento da escola
            </h2>
            <div className="campo">
              <span>Para quem</span>
              <div className="opcoes">
                {criancas.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    className={`opcao${rascunho.criancaId === c.id ? ' opcao-sel' : ''}`}
                    aria-pressed={rascunho.criancaId === c.id}
                    onClick={() => muda({ criancaId: c.id })}
                  >
                    {c.nome}
                  </button>
                ))}
              </div>
            </div>
            <div className="campo">
              <span>Tipo</span>
              <div className="opcoes">
                {(Object.keys(NOME_DO_TIPO_DE_EVENTO) as TipoDeEventoEscolar[]).map((tp) => (
                  <button
                    key={tp}
                    type="button"
                    className={`opcao${rascunho.tipo === tp ? ' opcao-sel' : ''}`}
                    aria-pressed={rascunho.tipo === tp}
                    onClick={() => muda({ tipo: tp })}
                  >
                    {NOME_DO_TIPO_DE_EVENTO[tp]}
                  </button>
                ))}
              </div>
            </div>
            <label className="campo">
              <span>Título</span>
              <input
                className="entrada"
                value={rascunho.titulo}
                onChange={(e) => muda({ titulo: e.target.value })}
                placeholder="Ex.: Prova de matemática"
                autoFocus
              />
            </label>
            <label className="campo">
              <span>
                Detalhe <em>· opcional</em>
              </span>
              <input
                className="entrada"
                value={rascunho.detalhe}
                onChange={(e) => muda({ detalhe: e.target.value })}
                placeholder="Ex.: capítulos 4 e 5"
              />
            </label>
            <div style={{ display: 'flex', gap: 12 }}>
              <label className="campo" style={{ flex: 1 }}>
                <span>Dia</span>
                <input
                  type="date"
                  className="entrada"
                  value={rascunho.data}
                  onChange={(e) => muda({ data: e.target.value })}
                />
              </label>
              <label className="campo">
                <span>
                  Hora <em>· opcional</em>
                </span>
                <input
                  type="time"
                  className="entrada"
                  value={rascunho.hora}
                  onChange={(e) => muda({ hora: e.target.value })}
                />
              </label>
            </div>
            {erro && (
              <p className="erro" role="alert">
                {erro}
              </p>
            )}
            <Botao type="submit">Salvar</Botao>
            <Botao variante="secundario" onClick={() => setRascunho(null)}>
              Cancelar
            </Botao>
          </form>
        </div>
      )}
    </>
  );
}
