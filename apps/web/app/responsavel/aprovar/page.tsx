'use client';

import { useCallback, useState } from 'react';
import {
  aprovarTarefas,
  carregarFilaDeAprovacao,
  carregarPedidosDaLoja,
  decidirPedidoDeTroca,
  desfazerAprovacao,
  type ItemDaFila,
  type PedidoNaFila,
} from '@rumo/application';
import { Avatar, Aviso, Botao, Selo, Vazio, IconeDaTarefa, Carga } from '../../../components/ui';
import { FAMILIA_ID, horaCurta, NOME_DO_LOCAL, RESPONSAVEL_ATUAL } from '../../../lib/constantes';
import { useApp, useDados } from '../../../lib/estado';

/** Fila de confirmação: pedidos da loja e tarefas em tabela; 1 toque, lote e desfazer (RN-21, RN-24, RN-36, UX-03). */
export default function Aprovar() {
  const { deps, atualizar, executar } = useApp();
  const {
    dados,
    erro: erroDeCarga,
    carregando,
    recarregar,
  } = useDados(async (d) => ({
    fila: await carregarFilaDeAprovacao(d)(FAMILIA_ID),
    pedidos: await carregarPedidosDaLoja(d)(FAMILIA_ID),
  }));
  const [selecionados, setSelecionados] = useState<Set<string>>(new Set());
  const [aviso, setAviso] = useState<{ titulo: string; detalhe: string; ids: string[] } | null>(null);
  const fecharAviso = useCallback(() => setAviso(null), []);
  const [avisoDaLoja, setAvisoDaLoja] = useState<{ titulo: string; detalhe: string } | null>(null);
  const fecharAvisoDaLoja = useCallback(() => setAvisoDaLoja(null), []);
  const itens = dados?.fila ?? [];
  const pedidos = dados?.pedidos ?? [];

  const decidir = (p: PedidoNaFila, decisao: 'aprovar' | 'recusar') =>
    executar(async () => {
      await decidirPedidoDeTroca(deps)({ trocaId: p.troca.id, decisao, responsavelId: RESPONSAVEL_ATUAL.id });
      setAvisoDaLoja(
        decisao === 'aprovar'
          ? { titulo: `${p.recompensa.titulo}: aprovado`, detalhe: `Combinem quando vai ser com ${p.crianca.nome}.` }
          : {
              titulo: `${p.recompensa.titulo}: recusado`,
              detalhe: `Os ${p.troca.custo} pontos voltaram para ${p.crianca.nome}.`,
            },
      );
      atualizar();
    });

  const aprovar = (lista: ItemDaFila[]) =>
    executar(async () => {
      const ids = lista.map((i) => i.execucao.id);
      await aprovarTarefas(deps)({ execucaoIds: ids, responsavelId: RESPONSAVEL_ATUAL.id });
      const pontos = lista.reduce((s, i) => s + i.execucao.pontos, 0);
      setAviso(
        lista.length === 1
          ? {
              titulo: `${lista[0]!.tarefa.titulo} aprovada`,
              detalhe: `+${pontos} pontos para ${lista[0]!.crianca.nome}`,
              ids,
            }
          : { titulo: `${lista.length} tarefas aprovadas`, detalhe: `+${pontos} pontos no total`, ids },
      );
      setSelecionados(new Set());
      atualizar();
    });

  const desfazer = (ids: string[]) =>
    executar(async () => {
      for (const id of ids) await desfazerAprovacao(deps)({ execucaoId: id, responsavelId: RESPONSAVEL_ATUAL.id });
      setAviso(null);
      atualizar();
    });

  const alternar = (id: string) =>
    setSelecionados((s) => {
      const n = new Set(s);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });

  const escolhidos = itens.filter((i) => selecionados.has(i.execucao.id));
  const todos = itens.length > 0 && escolhidos.length === itens.length;

  if (!dados) return <Carga erro={erroDeCarga} carregando={carregando} aoTentar={recarregar} />;
  return (
    <>
      <div className="conteudo-topo">
        <div>
          <h1>Aprovar</h1>
          <p className="texto-suave">Tarefas e pedidos da loja</p>
        </div>
      </div>

      {pedidos.length > 0 && (
        <section className="pedidos-loja" aria-labelledby="t-pedidos">
          <h2 id="t-pedidos">Pedidos da loja · {pedidos.length}</h2>
          <ul>
            {pedidos.map((p) => (
              <li key={p.troca.id} className="cartao pedido-loja">
                <span className="icone-tarefa" aria-hidden>
                  {p.recompensa.icone}
                </span>
                <div style={{ flex: 1 }}>
                  <b>{p.recompensa.titulo}</b>
                  <span className="texto-suave">
                    <Avatar nome={p.crianca.nome} cor={p.crianca.cor} tamanho={20} /> {p.crianca.nome} · pediu{' '}
                    {horaCurta(p.troca.pedidaEm)}
                  </span>
                </div>
                <Selo tom="pontos">★ {p.troca.custo} reservados</Selo>
                <Botao
                  variante="contorno"
                  compacto
                  onClick={() => decidir(p, 'recusar')}
                  aria-label={`Recusar ${p.recompensa.titulo} para ${p.crianca.nome}`}
                >
                  Recusar
                </Botao>
                <Botao
                  variante="sucesso"
                  compacto
                  onClick={() => decidir(p, 'aprovar')}
                  aria-label={`Aprovar ${p.recompensa.titulo} para ${p.crianca.nome}`}
                >
                  ✓ Aprovar
                </Botao>
              </li>
            ))}
          </ul>
        </section>
      )}

      {itens.length === 0 ? (
        pedidos.length === 0 && (
          <Vazio
            emoji="✅"
            titulo="Tudo em dia"
            texto="Nada esperando sua aprovação. Quando um filho concluir uma tarefa ou pedir uma troca, aparece aqui."
          />
        )
      ) : (
        <div style={{ maxWidth: 960 }}>
          {pedidos.length > 0 && <h2 className="titulo-secao">Tarefas · {itens.length}</h2>}
          {escolhidos.length > 0 && (
            <div className="lote">
              <span>
                {escolhidos.length} selecionadas · ★ {escolhidos.reduce((s, i) => s + i.execucao.pontos, 0)}
              </span>
              <Botao variante="sucesso" compacto onClick={() => aprovar(escolhidos)}>
                ✓ Aprovar selecionadas
              </Botao>
            </div>
          )}
          <div className="tabela-wrap">
            <table className="tabela">
              <thead>
                <tr>
                  <th style={{ width: 44 }}>
                    <input
                      type="checkbox"
                      className="caixa"
                      aria-label="Selecionar todas"
                      checked={todos}
                      onChange={() => setSelecionados(todos ? new Set() : new Set(itens.map((i) => i.execucao.id)))}
                    />
                  </th>
                  <th>Tarefa</th>
                  <th>Filho</th>
                  <th>Enviada</th>
                  <th>Detalhes</th>
                  <th>Pontos</th>
                  <th>
                    <span className="sr">Ação</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {itens.map((item) => {
                  const marcado = selecionados.has(item.execucao.id);
                  return (
                    <tr key={item.execucao.id} className={marcado ? 'sel' : ''}>
                      <td>
                        <input
                          type="checkbox"
                          className="caixa"
                          checked={marcado}
                          onChange={() => alternar(item.execucao.id)}
                          aria-label={`Selecionar ${item.tarefa.titulo} de ${item.crianca.nome}`}
                        />
                      </td>
                      <td>
                        <div className="celula-tarefa">
                          <span className="icone-tarefa" aria-hidden>
                            <IconeDaTarefa icone={item.tarefa.icone} />
                          </span>
                          <div>
                            <b>{item.tarefa.titulo}</b>
                            <span className="texto-suave">{NOME_DO_LOCAL[item.tarefa.local]}</span>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>
                          <Avatar nome={item.crianca.nome} cor={item.crianca.cor} tamanho={26} />
                          {item.crianca.nome}
                        </span>
                      </td>
                      <td>{horaCurta(item.execucao.concluidaEm)}</td>
                      <td>
                        <span style={{ display: 'inline-flex', gap: 6, flexWrap: 'wrap' }}>
                          {item.execucao.fotoUrl && <Selo tom="primario">📷 Foto</Selo>}
                          {item.execucao.opcaoEscolhida && <Selo tom="primario">{item.execucao.opcaoEscolhida}</Selo>}
                          {!item.execucao.fotoUrl && !item.execucao.opcaoEscolhida && (
                            <span className="texto-suave">—</span>
                          )}
                        </span>
                      </td>
                      <td>
                        <b>★ {item.execucao.pontos}</b>
                      </td>
                      <td>
                        <Botao
                          variante="sucesso"
                          compacto
                          onClick={() => aprovar([item])}
                          aria-label={`Aprovar ${item.tarefa.titulo} de ${item.crianca.nome}`}
                        >
                          ✓ Aprovar
                        </Botao>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {avisoDaLoja && <Aviso titulo={avisoDaLoja.titulo} detalhe={avisoDaLoja.detalhe} aoFechar={fecharAvisoDaLoja} />}
      {aviso && (
        <Aviso
          titulo={aviso.titulo}
          detalhe={aviso.detalhe}
          acao={{ titulo: 'Desfazer', aoTocar: () => desfazer(aviso.ids) }}
          aoFechar={fecharAviso}
        />
      )}
    </>
  );
}
