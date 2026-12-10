'use client';

import { useState } from 'react';
import { listarRecompensas, salvarRecompensa } from '@rumo/application';
import { ErroDeDominio, type Recompensa } from '@rumo/domain';
import { Botao, Selo, Vazio, Carga } from '../../../components/ui';
import {
  ajustarCusto,
  dadosDaRecompensa,
  FAMILIA_ID,
  formularioDaRecompensa,
  formularioDeRecompensaVazio,
  ICONES_DE_RECOMPENSA,
  RESPONSAVEL_ATUAL,
  type FormularioDeRecompensa,
} from '../../../lib/constantes';
import { useApp, useDados } from '../../../lib/estado';

/** Experiências da família para a loja (RN-23): criar, editar o custo e ocultar da loja. */
export default function Recompensas() {
  const { deps, atualizar } = useApp();
  const { dados, erro: erroDeCarga, carregando, recarregar } = useDados((d) => listarRecompensas(d)(FAMILIA_ID));
  const [editando, setEditando] = useState<{ id: string | null; f: FormularioDeRecompensa } | null>(null);
  const [erro, setErro] = useState<string | null>(null);

  const abrir = (r: Recompensa | null) => {
    setErro(null);
    setEditando({ id: r?.id ?? null, f: r ? formularioDaRecompensa(r) : formularioDeRecompensaVazio() });
  };
  const muda = (m: Partial<FormularioDeRecompensa>) => setEditando((e) => (e ? { ...e, f: { ...e.f, ...m } } : e));

  const salvar = async () => {
    if (!editando) return;
    try {
      await salvarRecompensa(deps)(
        dadosDaRecompensa(editando.f, { id: editando.id ?? deps.ids.novo(), familiaId: FAMILIA_ID }),
        RESPONSAVEL_ATUAL.id,
      );
      setEditando(null);
      atualizar();
    } catch (e) {
      setErro(e instanceof ErroDeDominio ? e.message : 'Não foi possível salvar agora. Tente de novo.');
    }
  };

  const lista = dados ?? [];
  if (!dados) return <Carga erro={erroDeCarga} carregando={carregando} aoTentar={recarregar} />;
  return (
    <>
      <div className="conteudo-topo">
        <div>
          <h1>Loja</h1>
          <p className="texto-suave">Experiências que os filhos podem trocar por pontos</p>
        </div>
        <span className="espaco" />
        <Botao onClick={() => abrir(null)}>+ Nova experiência</Botao>
      </div>

      {lista.length === 0 ? (
        <Vazio
          emoji="🎁"
          titulo="Nenhuma experiência"
          texto="Cadastre combinados como escolher o filme, pizza em família ou um passeio."
        />
      ) : (
        <ul className="recompensas-grade">
          {lista.map((r) => (
            <li key={r.id} className={`cartao recompensa${r.ativa ? '' : ' recompensa-oculta'}`}>
              <span className="loja-icone" aria-hidden>
                {r.icone}
              </span>
              <b>{r.titulo}</b>
              <span style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                <Selo tom="pontos">★ {r.custo}</Selo>
                {!r.ativa && <Selo>Oculta da loja</Selo>}
              </span>
              <Botao variante="contorno" compacto onClick={() => abrir(r)} aria-label={`Editar ${r.titulo}`}>
                Editar
              </Botao>
            </li>
          ))}
        </ul>
      )}

      {editando && (
        <div className="dialogo-fundo" onClick={() => setEditando(null)}>
          <form
            className="dialogo"
            role="dialog"
            aria-modal="true"
            aria-labelledby="t-recompensa"
            onClick={(e) => e.stopPropagation()}
            onSubmit={(e) => (e.preventDefault(), salvar())}
          >
            <h2 id="t-recompensa" style={{ fontSize: 22 }}>
              {editando.id ? 'Editar experiência' : 'Nova experiência'}
            </h2>
            <label className="campo">
              <span>Nome</span>
              <input
                className="entrada"
                value={editando.f.titulo}
                onChange={(e) => muda({ titulo: e.target.value })}
                placeholder="Ex.: Escolher o filme de sexta"
                autoFocus
              />
            </label>
            <div className="campo">
              <span>Ícone</span>
              <div className="opcoes" role="group" aria-label="Ícone">
                {ICONES_DE_RECOMPENSA.map((i) => (
                  <button
                    key={i}
                    type="button"
                    className={`opcao opcao-icone${editando.f.icone === i ? ' opcao-sel' : ''}`}
                    aria-pressed={editando.f.icone === i}
                    onClick={() => muda({ icone: i })}
                  >
                    {i}
                  </button>
                ))}
              </div>
            </div>
            <div className="campo">
              <span>Custo</span>
              <div className="stepper">
                <button
                  type="button"
                  onClick={() => muda({ custo: ajustarCusto(editando.f.custo, -1) })}
                  aria-label="Menos 10 pontos"
                >
                  −
                </button>
                <b aria-live="polite">★ {editando.f.custo}</b>
                <button
                  type="button"
                  onClick={() => muda({ custo: ajustarCusto(editando.f.custo, 1) })}
                  aria-label="Mais 10 pontos"
                >
                  +
                </button>
              </div>
            </div>
            <label className="linha-switch">
              <div style={{ flex: 1 }}>
                <b>Mostrar na loja</b>
                <small>Desligue para ocultar sem apagar. Pedidos já feitos continuam valendo.</small>
              </div>
              <input
                type="checkbox"
                className="switch"
                checked={editando.f.ativa}
                onChange={(e) => muda({ ativa: e.target.checked })}
              />
            </label>
            {erro && (
              <p className="erro" role="alert">
                {erro}
              </p>
            )}
            <Botao type="submit">Salvar</Botao>
            <Botao variante="secundario" onClick={() => setEditando(null)}>
              Cancelar
            </Botao>
          </form>
        </div>
      )}
    </>
  );
}
