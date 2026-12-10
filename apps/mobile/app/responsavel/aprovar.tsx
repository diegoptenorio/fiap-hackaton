import { router } from 'expo-router';
import { useCallback, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import {
  aprovarTarefas,
  carregarFilaDeAprovacao,
  carregarPedidosDaLoja,
  decidirPedidoDeTroca,
  desfazerAprovacao,
  type ItemDaFila,
  type PedidoNaFila,
} from '@rumo/application';
import { useApp } from '../../src/estado/contexto';
import { useDados } from '../../src/estado/usar-dados';
import { FAMILIA_ID, horaCurta, NOME_DO_LOCAL, RESPONSAVEL_ATUAL } from '../../src/constantes';
import { Avatar, Aviso, Botao, Cartao, Selo, Tela, Vazio, Carga } from '../../src/ui/componentes';
import { t } from '../../src/ui/tema';
import { IconeDaTarefa } from '../../src/ui/icone';

/** Fila de confirmação: tarefas e pedidos da loja; aprovar com 1 toque, em lote, e desfazer (RN-21, RN-24, RN-36, UX-03). */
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
  const [selecionando, setSelecionando] = useState(false);
  const [selecionados, setSelecionados] = useState<Set<string>>(new Set());
  const [aviso, setAviso] = useState<{ titulo: string; detalhe: string; ids: string[] } | null>(null);
  const [avisoDaLoja, setAvisoDaLoja] = useState<{ titulo: string; detalhe: string } | null>(null);
  const fecharAvisoDaLoja = useCallback(() => setAvisoDaLoja(null), []);
  const fecharAviso = useCallback(() => setAviso(null), []);

  const aprovar = (itens: ItemDaFila[]) =>
    executar(async () => {
      const ids = itens.map((i) => i.execucao.id);
      await aprovarTarefas(deps)({ execucaoIds: ids, responsavelId: RESPONSAVEL_ATUAL.id });
      const pontos = itens.reduce((s, i) => s + i.execucao.pontos, 0);
      setAviso(
        itens.length === 1
          ? {
              titulo: `${itens[0]!.tarefa.titulo} aprovada`,
              detalhe: `+${pontos} pontos para ${itens[0]!.crianca.nome}`,
              ids,
            }
          : { titulo: `${itens.length} tarefas aprovadas`, detalhe: `+${pontos} pontos no total`, ids },
      );
      setSelecionando(false);
      setSelecionados(new Set());
      atualizar();
    });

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

  const itens = dados?.fila ?? [];
  const pedidos = dados?.pedidos ?? [];
  const escolhidos = itens.filter((i) => selecionados.has(i.execucao.id));

  if (!dados)
    return (
      <Tela>
        <Carga erro={erroDeCarga} carregando={carregando} aoTentar={recarregar} />
      </Tela>
    );
  return (
    <Tela>
      <View style={st.topo}>
        <View style={{ flex: 1 }}>
          <Text style={st.titulo} accessibilityRole="header">
            Aprovar
          </Text>
          <Text style={st.sub}>Tarefas e pedidos da loja</Text>
        </View>
        <Botao
          titulo="Sair"
          variante="contorno"
          compacto
          aoTocar={() => router.replace('/')}
          rotulo="Sair da área dos responsáveis"
        />
      </View>

      {itens.length === 0 && pedidos.length === 0 ? (
        <Vazio
          emoji="✅"
          titulo="Tudo em dia"
          texto="Nada esperando sua aprovação. Quando um filho concluir uma tarefa ou pedir uma troca, aparece aqui."
        />
      ) : (
        <ScrollView contentContainerStyle={st.lista}>
          {pedidos.length > 0 && (
            <>
              <Text style={st.secao}>Pedidos da loja · {pedidos.length}</Text>
              {pedidos.map((p) => (
                <Cartao key={p.troca.id} style={st.item}>
                  <View>
                    <View style={st.icone}>
                      <Text style={{ fontSize: 26 }}>{p.recompensa.icone}</Text>
                    </View>
                    <View style={st.quem}>
                      <Avatar nome={p.crianca.nome} cor={p.crianca.cor} tamanho={22} />
                    </View>
                  </View>
                  <View style={{ flex: 1, gap: 4 }}>
                    <Text style={st.itemTitulo}>{p.recompensa.titulo}</Text>
                    <Text style={st.sub}>
                      {p.crianca.nome} · pediu {horaCurta(p.troca.pedidaEm)}
                    </Text>
                    <View style={{ flexDirection: 'row', gap: 6 }}>
                      <Selo texto={`★ ${p.troca.custo} reservados`} tom="pontos" />
                    </View>
                  </View>
                  <View style={{ gap: 6 }}>
                    <Botao
                      titulo="Aprovar"
                      variante="sucesso"
                      compacto
                      rotulo={`Aprovar ${p.recompensa.titulo} para ${p.crianca.nome}`}
                      aoTocar={() => decidir(p, 'aprovar')}
                    />
                    <Botao
                      titulo="Recusar"
                      variante="contorno"
                      compacto
                      rotulo={`Recusar ${p.recompensa.titulo} para ${p.crianca.nome}`}
                      aoTocar={() => decidir(p, 'recusar')}
                    />
                  </View>
                </Cartao>
              ))}
            </>
          )}
          {itens.length > 0 && (
            <>
              <View style={st.linhaSecao}>
                <Text style={st.secao}>Tarefas · {itens.length} aguardando</Text>
                <Pressable
                  onPress={() => (setSelecionando(!selecionando), setSelecionados(new Set()))}
                  accessibilityRole="button"
                  style={st.link}
                >
                  <Text style={st.linkTexto}>{selecionando ? 'Cancelar' : 'Selecionar'}</Text>
                </Pressable>
              </View>
              {itens.map((item) => {
                const marcado = selecionados.has(item.execucao.id);
                return (
                  <Pressable
                    key={item.execucao.id}
                    disabled={!selecionando}
                    onPress={() => alternar(item.execucao.id)}
                    accessibilityRole={selecionando ? 'checkbox' : undefined}
                    accessibilityState={selecionando ? { checked: marcado } : undefined}
                  >
                    <Cartao style={st.item}>
                      {selecionando && (
                        <View style={[st.caixa, marcado && st.caixaMarcada]}>
                          {marcado && <Text style={{ color: '#fff', fontWeight: '800' }}>✓</Text>}
                        </View>
                      )}
                      <View>
                        <View style={st.icone}>
                          <IconeDaTarefa icone={item.tarefa.icone} tamanho={28} />
                        </View>
                        <View style={st.quem}>
                          <Avatar nome={item.crianca.nome} cor={item.crianca.cor} tamanho={22} />
                        </View>
                      </View>
                      <View style={{ flex: 1, gap: 4 }}>
                        <Text style={st.itemTitulo}>{item.tarefa.titulo}</Text>
                        <Text style={st.sub}>
                          {item.crianca.nome} · {horaCurta(item.execucao.concluidaEm)} ·{' '}
                          {NOME_DO_LOCAL[item.tarefa.local]}
                        </Text>
                        <View style={{ flexDirection: 'row', gap: 6 }}>
                          <Selo texto={`★ ${item.execucao.pontos}`} />
                          {item.execucao.fotoUrl && <Selo texto="📷 Foto" tom="primario" />}
                          {item.execucao.opcaoEscolhida && <Selo texto={item.execucao.opcaoEscolhida} tom="primario" />}
                        </View>
                      </View>
                      {!selecionando && (
                        <Botao
                          titulo="Aprovar"
                          variante="sucesso"
                          compacto
                          rotulo={`Aprovar ${item.tarefa.titulo} de ${item.crianca.nome}`}
                          aoTocar={() => aprovar([item])}
                        />
                      )}
                    </Cartao>
                  </Pressable>
                );
              })}
            </>
          )}
        </ScrollView>
      )}

      {selecionando && escolhidos.length > 0 && (
        <View style={st.lote}>
          <Text style={st.loteTexto}>{escolhidos.length} selecionadas</Text>
          <Botao titulo="Aprovar todas" variante="sucesso" compacto aoTocar={() => aprovar(escolhidos)} />
        </View>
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
    </Tela>
  );
}

const st = StyleSheet.create({
  topo: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 20, paddingVertical: 8 },
  titulo: { fontSize: 24, fontWeight: '800', color: t.cor.texto },
  sub: { fontSize: 13, color: t.cor.textoSuave },
  lista: { padding: 16, gap: 8, paddingBottom: 120 },
  linhaSecao: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  secao: { fontSize: 15, fontWeight: '800', color: t.cor.texto },
  link: { minHeight: t.toque.minimo, justifyContent: 'center', paddingHorizontal: 4 },
  linkTexto: { color: t.cor.primaria, fontWeight: '800', fontSize: 15 },
  item: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  icone: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: t.cor.superficie2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quem: { position: 'absolute', right: -6, bottom: -6, borderWidth: 2, borderColor: t.cor.superficie, borderRadius: 9 },
  itemTitulo: { fontSize: 16, fontWeight: '800', color: t.cor.texto },
  caixa: {
    width: 26,
    height: 26,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: t.cor.linha,
    alignItems: 'center',
    justifyContent: 'center',
  },
  caixaMarcada: { backgroundColor: t.cor.primaria, borderColor: t.cor.primaria },
  lote: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: t.cor.texto,
    borderRadius: 18,
    padding: 8,
    paddingLeft: 16,
  },
  loteTexto: { flex: 1, color: t.cor.fundo, fontWeight: '800', fontSize: 15 },
});
