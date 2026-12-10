'use client';

import { useCallback, useState } from 'react';
import { excluirTarefa, listarTarefas, salvarTarefa } from '@rumo/application';
import {
  ErroDeDominio,
  type Categoria,
  type DiaDaSemana,
  type Local,
  type NivelConfirmacao,
  type Tarefa,
  type Turno,
} from '@rumo/domain';
import { Avatar, Aviso, Botao, Opcao, Selo, IconeDaTarefa } from '../../../components/ui';
import {
  alternarDia,
  dadosDoFormulario,
  descreverQuando,
  DIAS_CURTOS,
  DIAS_POR_EXTENSO,
  FAMILIA_ID,
  formularioDaTarefa,
  formularioVazio,
  ICONES_DE_TAREFA,
  ajustarDuracao,
  NOME_DO_ICONE,
  chaveDoIcone,
  NOME_DA_CATEGORIA,
  NOME_DO_LOCAL,
  NOME_DO_NIVEL,
  NOME_DO_TURNO,
  RESPONSAVEL_ATUAL,
  type FormularioDeTarefa,
} from '../../../lib/constantes';
import { useApp, useDados } from '../../../lib/estado';

/** CRUD de tarefas (RN-22): tabela + edição em painel lateral, sem sair da lista. */
export default function Rotina() {
  const { deps, atualizar, executar } = useApp();
  const { dados: criancas } = useDados((d) => d.criancas.daFamilia(FAMILIA_ID));
  const [criancaId, setCriancaId] = useState<string | null>(null);
  const atual = criancaId ?? criancas?.[0]?.id ?? null;
  const { dados: tarefas } = useDados(
    async (d) => (atual ? listarTarefas(d)({ familiaId: FAMILIA_ID, criancaId: atual }) : []),
    [atual],
  );
  const [editando, setEditando] = useState<{ tarefa: Tarefa | null; form: FormularioDeTarefa } | null>(null);
  const [aviso, setAviso] = useState<string | null>(null);
  const fecharAviso = useCallback(() => setAviso(null), []);

  const abrir = (tarefa: Tarefa | null) =>
    atual && setEditando({ tarefa, form: tarefa ? formularioDaTarefa(tarefa) : formularioVazio(atual) });

  const salvar = async (form: FormularioDeTarefa) => {
    await salvarTarefa(deps)(
      dadosDoFormulario(form, { id: editando?.tarefa?.id ?? deps.ids.novo(), familiaId: FAMILIA_ID }),
      RESPONSAVEL_ATUAL.id,
    );
    setAviso(editando?.tarefa ? 'Tarefa salva' : 'Tarefa criada');
    setEditando(null);
    atualizar();
  };

  const excluir = (tarefa: Tarefa) =>
    executar(async () => {
      await excluirTarefa(deps)({ tarefaId: tarefa.id, responsavelId: RESPONSAVEL_ATUAL.id });
      setAviso('Tarefa excluída');
      setEditando(null);
      atualizar();
    });

  return (
    <>
      <div className="conteudo-topo">
        <h1>Rotina</h1>
        <div className="chips" role="group" aria-label="Filho">
          {(criancas ?? []).map((c) => (
            <button
              key={c.id}
              type="button"
              className="chip-filho"
              aria-pressed={c.id === atual}
              onClick={() => (setCriancaId(c.id), setEditando(null))}
            >
              <Avatar nome={c.nome} cor={c.cor} tamanho={30} />
              {c.nome}
            </button>
          ))}
        </div>
        <span className="espaco" />
        <Botao onClick={() => abrir(null)}>＋ Nova tarefa</Botao>
      </div>

      <div className={editando ? 'com-gaveta' : ''}>
        <div className="tabela-wrap">
          <table className="tabela">
            <thead>
              <tr>
                <th>Tarefa</th>
                <th>Quando</th>
                <th>Confirmação</th>
                <th>Pontos</th>
              </tr>
            </thead>
            <tbody>
              {(tarefas ?? []).map((t) => (
                <tr
                  key={t.id}
                  className={`clicavel${editando?.tarefa?.id === t.id ? ' sel' : ''}`}
                  onClick={() => abrir(t)}
                  onKeyDown={(e) => e.key === 'Enter' && abrir(t)}
                  tabIndex={0}
                  aria-label={`Editar ${t.titulo}`}
                >
                  <td>
                    <div className="celula-tarefa">
                      <span className="icone-tarefa" aria-hidden>
                        <IconeDaTarefa icone={t.icone} />
                      </span>
                      <div>
                        <b>{t.titulo}</b>
                        <span className="texto-suave">
                          {NOME_DO_LOCAL[t.local]}
                          {t.etapas.length ? ` · ${t.etapas.length} etapas` : ''}
                          {t.euEscolho ? ' · Eu escolho' : ''}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td>{descreverQuando(t, false)}</td>
                  <td>
                    <Selo tom="primario">{NOME_DO_NIVEL[t.nivelConfirmacao].titulo}</Selo>
                  </td>
                  <td>
                    <b>★ {t.pontos}</b>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {editando && (
          <FormularioLateral
            key={editando.tarefa?.id ?? 'nova'}
            inicial={editando.form}
            titulo={editando.tarefa ? 'Editar tarefa' : 'Nova tarefa'}
            criancas={criancas ?? []}
            aoSalvar={salvar}
            aoExcluir={editando.tarefa ? () => excluir(editando.tarefa!) : undefined}
            aoFechar={() => setEditando(null)}
          />
        )}
      </div>

      {aviso && <Aviso titulo={aviso} aoFechar={fecharAviso} />}
    </>
  );
}

function FormularioLateral({
  inicial,
  titulo,
  criancas,
  aoSalvar,
  aoExcluir,
  aoFechar,
}: {
  inicial: FormularioDeTarefa;
  titulo: string;
  criancas: { id: string; nome: string }[];
  aoSalvar: (f: FormularioDeTarefa) => Promise<void>;
  aoExcluir?: () => void;
  aoFechar: () => void;
}) {
  const [f, setF] = useState(inicial);
  const [novaEtapa, setNovaEtapa] = useState('');
  const [erro, setErro] = useState<string | null>(null);
  const muda = (p: Partial<FormularioDeTarefa>) => setF({ ...f, ...p });
  const addEtapa = () => novaEtapa.trim() && (muda({ etapas: [...f.etapas, novaEtapa.trim()] }), setNovaEtapa(''));

  const salvar = async () => {
    try {
      setErro(null);
      await aoSalvar(f);
    } catch (e) {
      setErro(e instanceof ErroDeDominio ? e.message : 'Não foi possível salvar. Tente de novo.');
    }
  };

  return (
    <aside className="gaveta" aria-label={titulo}>
      <div className="gaveta-topo">
        <h2>{titulo}</h2>
        <button type="button" className="voltar" onClick={aoFechar} aria-label="Fechar">
          ×
        </button>
      </div>

      <label className="campo">
        <span>Título</span>
        <input
          className="entrada"
          value={f.titulo}
          onChange={(e) => muda({ titulo: e.target.value })}
          placeholder="Ex.: Lição de casa"
        />
      </label>

      <div className="campo">
        <span>Ícone</span>
        <div className="opcoes">
          {ICONES_DE_TAREFA.map((i) => (
            <button
              key={i}
              type="button"
              className={`opcao opcao-icone${f.icone === i ? ' opcao-sel' : ''}`}
              aria-pressed={f.icone === i}
              aria-label={NOME_DO_ICONE[chaveDoIcone(i)!]}
              onClick={() => muda({ icone: i })}
            >
              <IconeDaTarefa icone={i} />
            </button>
          ))}
        </div>
      </div>

      <div className="duas">
        <div className="campo">
          <span>Para quem</span>
          <div className="opcoes">
            {criancas.map((c) => (
              <Opcao key={c.id} selecionada={f.criancaId === c.id} aoTocar={() => muda({ criancaId: c.id })}>
                {c.nome}
              </Opcao>
            ))}
          </div>
        </div>
        <label className="campo">
          <span>Local no mapa</span>
          <select className="entrada" value={f.local} onChange={(e) => muda({ local: e.target.value as Local })}>
            {(Object.keys(NOME_DO_LOCAL) as Local[]).map((l) => (
              <option key={l} value={l}>
                {NOME_DO_LOCAL[l]}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="campo">
        <span>
          Categoria <em>· alimenta a habilidade</em>
        </span>
        <div className="opcoes">
          {(Object.keys(NOME_DA_CATEGORIA) as Categoria[]).map((c) => (
            <Opcao key={c} selecionada={f.categoria === c} aoTocar={() => muda({ categoria: c })}>
              {NOME_DA_CATEGORIA[c]}
            </Opcao>
          ))}
        </div>
      </div>

      <div className="campo">
        <span>Repetir</span>
        <div className="dias">
          {DIAS_CURTOS.map((d, i) => {
            const dia = i as DiaDaSemana;
            const sel = f.recorrencia.includes(dia);
            return (
              <button
                key={i}
                type="button"
                className={`opcao${sel ? ' opcao-sel' : ''}`}
                style={sel ? { background: 'var(--cor-primaria)', color: '#fff' } : undefined}
                aria-pressed={sel}
                aria-label={DIAS_POR_EXTENSO[i]}
                onClick={() => muda({ recorrencia: alternarDia(f.recorrencia, dia) })}
              >
                {d}
              </button>
            );
          })}
        </div>
      </div>

      <div className="campo">
        <span>Quando</span>
        <div className="opcoes">
          {(['manha', 'tarde', 'noite'] as Turno[]).map((tu) => (
            <Opcao key={tu} selecionada={f.quando === tu} aoTocar={() => muda({ quando: tu })}>
              {NOME_DO_TURNO[tu]}
            </Opcao>
          ))}
          <Opcao selecionada={f.quando === 'hora'} aoTocar={() => muda({ quando: 'hora' })}>
            Hora marcada
          </Opcao>
          {f.quando === 'hora' && (
            <input
              type="time"
              className="entrada"
              style={{ width: 140 }}
              value={f.hora}
              onChange={(e) => muda({ hora: e.target.value })}
              aria-label="Hora marcada"
            />
          )}
        </div>
      </div>

      <div className="campo" role="radiogroup" aria-label="Como confirmar">
        <span>Como confirmar</span>
        {(Object.keys(NOME_DO_NIVEL) as NivelConfirmacao[]).map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={f.nivelConfirmacao === n}
            className="nivel"
            onClick={() => muda({ nivelConfirmacao: n })}
          >
            <span className="radio" />
            <span>
              <b>{NOME_DO_NIVEL[n].titulo}</b>
              <small>{NOME_DO_NIVEL[n].descricao}</small>
            </span>
          </button>
        ))}
      </div>

      <div className="campo">
        <span>Pontos</span>
        <div className="stepper">
          <button type="button" onClick={() => muda({ pontos: Math.max(0, f.pontos - 5) })} aria-label="Menos 5 pontos">
            −
          </button>
          <b aria-live="polite">★ {f.pontos}</b>
          <button
            type="button"
            onClick={() => muda({ pontos: Math.min(500, f.pontos + 5) })}
            aria-label="Mais 5 pontos"
          >
            +
          </button>
        </div>
      </div>

      <div className="campo">
        <span>
          Tempo estimado <em>· para o temporizador da tarefa</em>
        </span>
        <div className="stepper">
          <button
            type="button"
            onClick={() => muda({ duracao: ajustarDuracao(f.duracao, -1) })}
            aria-label="Menos tempo"
          >
            −
          </button>
          <b aria-live="polite">{f.duracao} min</b>
          <button type="button" onClick={() => muda({ duracao: ajustarDuracao(f.duracao, 1) })} aria-label="Mais tempo">
            +
          </button>
        </div>
      </div>

      <div className="campo">
        <span>
          Etapas <em>· opcional</em>
        </span>
        {f.etapas.map((e, i) => (
          <div key={i} className="etapa-form">
            <span>{i + 1}</span>
            <span>{e}</span>
            <button
              type="button"
              onClick={() => muda({ etapas: f.etapas.filter((_, j) => j !== i) })}
              aria-label={`Remover etapa ${e}`}
            >
              ✕
            </button>
          </div>
        ))}
        <div style={{ display: 'flex', gap: 8 }}>
          <input
            className="entrada"
            value={novaEtapa}
            onChange={(e) => setNovaEtapa(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addEtapa())}
            placeholder="Nova etapa"
            aria-label="Nova etapa"
          />
          <Botao variante="secundario" compacto onClick={addEtapa}>
            Adicionar
          </Botao>
        </div>
      </div>

      <label className="linha-switch">
        <div>
          <b>Eu escolho</b>
          <small>Deixar escolher a ordem ou 1 entre 3 opções</small>
        </div>
        <input
          type="checkbox"
          className="switch"
          checked={f.euEscolho !== 'nao'}
          onChange={(e) => muda({ euEscolho: e.target.checked ? 'ordem' : 'nao' })}
        />
      </label>
      {f.euEscolho !== 'nao' && (
        <div className="campo">
          <div className="opcoes">
            <Opcao selecionada={f.euEscolho === 'ordem'} aoTocar={() => muda({ euEscolho: 'ordem' })}>
              Ordem livre
            </Opcao>
            <Opcao selecionada={f.euEscolho === 'opcoes'} aoTocar={() => muda({ euEscolho: 'opcoes' })}>
              1 de 3 opções
            </Opcao>
          </div>
          {f.euEscolho === 'opcoes' &&
            f.opcoes.map((o, i) => (
              <input
                key={i}
                className="entrada"
                value={o}
                placeholder={`Opção ${i + 1}`}
                aria-label={`Opção ${i + 1}`}
                onChange={(e) => {
                  const opcoes = [...f.opcoes] as FormularioDeTarefa['opcoes'];
                  opcoes[i] = e.target.value;
                  muda({ opcoes });
                }}
              />
            ))}
        </div>
      )}

      {erro && (
        <p className="erro" role="alert">
          {erro}
        </p>
      )}
      <div className="duas">
        <Botao onClick={salvar}>Salvar</Botao>
        {aoExcluir ? (
          <Botao variante="contorno" onClick={aoExcluir}>
            Excluir tarefa
          </Botao>
        ) : (
          <Botao variante="contorno" onClick={aoFechar}>
            Cancelar
          </Botao>
        )}
      </div>
    </aside>
  );
}
