import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { listarHistorico } from '@rumo/application';
import { dataLocal } from '@rumo/domain';
import { useDados } from '../src/estado/usar-dados';
import { FAMILIA_ID, fraseDoHistorico, horaCurta, nomeDoDia } from '../src/constantes';
import { Avatar, Cartao, Tela, Vazio, Carga } from '../src/ui/componentes';
import { t } from '../src/ui/tema';

/** Histórico de quem aprovou o quê (RN-24), agrupado por dia. */
export default function Historico() {
  const { dados, erro: erroDeCarga, carregando, recarregar } = useDados((d) => listarHistorico(d)(FAMILIA_ID, 60));
  const hoje = new Date();
  const grupos = new Map<string, NonNullable<typeof dados>>();
  for (const r of dados ?? []) {
    const dia = dataLocal(new Date(r.em));
    grupos.set(dia, [...(grupos.get(dia) ?? []), r]);
  }

  if (!dados)
    return (
      <Tela>
        <Carga erro={erroDeCarga} carregando={carregando} aoTentar={recarregar} />
      </Tela>
    );
  return (
    <Tela>
      <View style={st.topo}>
        <Pressable
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="Voltar"
          style={st.voltar}
        >
          <Ionicons name="chevron-back" size={22} color={t.cor.texto} />
        </Pressable>
        <Text style={st.titulo} accessibilityRole="header">
          Histórico de aprovações
        </Text>
      </View>
      {dados && dados.length === 0 ? (
        <Vazio
          emoji="🕘"
          titulo="Nada por aqui ainda"
          texto="Aprovações, trocas e edições aparecem aqui com quem fez e quando."
        />
      ) : (
        <ScrollView contentContainerStyle={st.lista}>
          {[...grupos].map(([dia, registros]) => (
            <View key={dia} style={{ gap: 8 }}>
              <Text style={st.dia} accessibilityRole="header">
                {nomeDoDia(dia, hoje)}
              </Text>
              {registros.map((r, i) => (
                <Cartao key={`${r.alvoId}-${r.em}-${i}`} style={st.item}>
                  <Avatar nome={r.autor} cor="#B35F8A" tamanho={36} />
                  <Text style={st.frase}>{fraseDoHistorico(r)}</Text>
                  <Text style={st.hora}>{horaCurta(r.em)}</Text>
                </Cartao>
              ))}
            </View>
          ))}
        </ScrollView>
      )}
    </Tela>
  );
}

const st = StyleSheet.create({
  topo: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 16, paddingVertical: 8 },
  voltar: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: t.cor.superficie,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titulo: { flex: 1, fontSize: 20, fontWeight: '800', color: t.cor.texto },
  lista: { padding: 16, gap: 14, paddingBottom: 32 },
  dia: { fontSize: 14, fontWeight: '800', color: t.cor.textoSuave },
  item: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  frase: { flex: 1, fontSize: 15, fontWeight: '700', color: t.cor.texto },
  hora: { fontSize: 13, fontWeight: '700', color: t.cor.textoSuave },
});
