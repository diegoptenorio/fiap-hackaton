import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { listarTarefas } from '@rumo/application';
import { useDados } from '../../src/estado/usar-dados';
import { descreverQuando, FAMILIA_ID, NOME_DO_NIVEL } from '../../src/constantes';
import { Avatar, Cartao, Selo, Tela } from '../../src/ui/componentes';
import { t } from '../../src/ui/tema';
import { IconeDaTarefa } from '../../src/ui/icone';
import { AgendaEscolar } from '../../src/telas/agenda-escolar';

/** Rotina: tarefas por filho (RN-22) e agenda escolar (RN-26). */
export default function Tarefas() {
  const { aba } = useLocalSearchParams<{ aba?: string }>();
  const [visao, setVisao] = useState<'tarefas' | 'escola'>(aba === 'escola' ? 'escola' : 'tarefas');
  const { dados: criancas } = useDados((d) => d.criancas.daFamilia(FAMILIA_ID));
  const [criancaId, setCriancaId] = useState<string | null>(null);
  const atual = criancaId ?? criancas?.[0]?.id ?? null;
  const { dados: tarefas } = useDados(
    async (d) => (atual ? listarTarefas(d)({ familiaId: FAMILIA_ID, criancaId: atual }) : []),
    [atual],
  );

  return (
    <Tela>
      <View style={st.topo}>
        <Text style={st.titulo} accessibilityRole="header">
          Rotina
        </Text>
      </View>
      <View style={st.seg} accessibilityRole="tablist">
        {(['tarefas', 'escola'] as const).map((v) => (
          <Pressable
            key={v}
            onPress={() => setVisao(v)}
            accessibilityRole="tab"
            accessibilityState={{ selected: visao === v }}
            style={[st.segItem, visao === v && st.segItemSel]}
          >
            <Text style={[st.segTexto, visao === v && { color: t.cor.texto }]}>
              {v === 'tarefas' ? 'Tarefas' : 'Escola'}
            </Text>
          </Pressable>
        ))}
      </View>
      {visao === 'escola' ? (
        <AgendaEscolar />
      ) : (
        <>
          <View style={st.filhos}>
            {(criancas ?? []).map((c) => {
              const sel = c.id === atual;
              return (
                <Pressable
                  key={c.id}
                  onPress={() => setCriancaId(c.id)}
                  accessibilityRole="tab"
                  accessibilityState={{ selected: sel }}
                  style={[st.filho, sel && st.filhoSel]}
                >
                  <Avatar nome={c.nome} cor={c.cor} tamanho={30} />
                  <Text style={[st.filhoNome, sel && { color: t.cor.fundo }]}>{c.nome}</Text>
                </Pressable>
              );
            })}
          </View>

          <ScrollView contentContainerStyle={st.lista}>
            {(tarefas ?? []).map((tarefa) => (
              <Pressable
                key={tarefa.id}
                onPress={() => router.push({ pathname: '/editar-tarefa', params: { id: tarefa.id } })}
                accessibilityRole="button"
                accessibilityLabel={`Editar ${tarefa.titulo}`}
              >
                <Cartao style={st.item}>
                  <View style={st.icone}>
                    <IconeDaTarefa icone={tarefa.icone} tamanho={28} />
                  </View>
                  <View style={{ flex: 1, gap: 4 }}>
                    <Text style={st.itemTitulo}>{tarefa.titulo}</Text>
                    <Text style={st.sub}>{descreverQuando(tarefa)}</Text>
                    <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap' }}>
                      <Selo texto={`★ ${tarefa.pontos}`} />
                      <Selo texto={NOME_DO_NIVEL[tarefa.nivelConfirmacao].titulo} tom="primario" />
                      {tarefa.etapas.length > 0 && <Selo texto={`${tarefa.etapas.length} etapas`} />}
                      {tarefa.euEscolho && <Selo texto="Eu escolho" tom="primario" />}
                    </View>
                  </View>
                  <Text style={{ fontSize: 22, color: t.cor.textoSuave }}>›</Text>
                </Cartao>
              </Pressable>
            ))}
          </ScrollView>

          {atual && (
            <Pressable
              style={st.fab}
              accessibilityRole="button"
              accessibilityLabel="Nova tarefa"
              onPress={() => router.push({ pathname: '/editar-tarefa', params: { criancaId: atual } })}
            >
              <Text style={st.fabTexto}>＋ Nova tarefa</Text>
            </Pressable>
          )}
        </>
      )}
    </Tela>
  );
}

const st = StyleSheet.create({
  topo: { paddingHorizontal: 20, paddingVertical: 8 },
  seg: {
    flexDirection: 'row',
    backgroundColor: t.cor.superficie2,
    borderRadius: 14,
    padding: 4,
    marginHorizontal: 16,
    marginBottom: 10,
  },
  segItem: { flex: 1, minHeight: 40, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  segItemSel: { backgroundColor: t.cor.superficie },
  segTexto: { fontSize: 15, fontWeight: '800', color: t.cor.textoSuave },
  titulo: { fontSize: 24, fontWeight: '800', color: t.cor.texto },
  filhos: { flexDirection: 'row', gap: 8, paddingHorizontal: 16 },
  filho: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    minHeight: 44,
    paddingLeft: 6,
    paddingRight: 14,
    borderRadius: 999,
    backgroundColor: t.cor.superficie,
  },
  filhoSel: { backgroundColor: t.cor.texto },
  filhoNome: { fontSize: 15, fontWeight: '800', color: t.cor.texto },
  lista: { padding: 16, gap: 8, paddingBottom: 110 },
  item: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  icone: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: t.cor.superficie2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemTitulo: { fontSize: 16, fontWeight: '800', color: t.cor.texto },
  sub: { fontSize: 13, color: t.cor.textoSuave },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 16,
    minHeight: 56,
    paddingHorizontal: 20,
    borderRadius: 18,
    backgroundColor: t.cor.primaria,
    justifyContent: 'center',
    elevation: 6,
  },
  fabTexto: { color: t.cor.sobrePrimaria, fontWeight: '800', fontSize: 16 },
});
