import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useApp } from '../src/estado/contexto';
import { useDados } from '../src/estado/usar-dados';
import { FAMILIA_ID, RESPONSAVEL_ATUAL } from '../src/constantes';
import { Avatar, Botao, Tela } from '../src/ui/componentes';
import { t } from '../src/ui/tema';

/** Escolha de perfil: a criança só toca no próprio perfil, sem PIN (RN-07). */
export default function QuemEstaUsando() {
  const { restaurarExemplo, modo, sair } = useApp();
  const { dados: criancas } = useDados((d) => d.criancas.daFamilia(FAMILIA_ID));

  return (
    <Tela style={{ paddingHorizontal: 24 }}>
      <View style={st.logo}>
        <View style={st.logoIcone}>
          <Text style={{ color: '#fff', fontSize: 20 }}>🧭</Text>
        </View>
        <Text style={st.logoTexto}>Rumo</Text>
      </View>

      <Text style={st.titulo} accessibilityRole="header">
        Quem está usando?
      </Text>
      <Text style={st.sub}>Toque no seu perfil</Text>

      <View style={st.grade}>
        {(criancas ?? []).map((c) => (
          <Pressable
            key={c.id}
            style={st.perfil}
            accessibilityRole="button"
            accessibilityLabel={`Entrar como ${c.nome}`}
            onPress={() => router.push(`/crianca/${c.id}`)}
          >
            <Avatar nome={c.nome} cor={c.cor} tamanho={88} />
            <Text style={st.nome}>{c.nome}</Text>
          </Pressable>
        ))}
      </View>

      <View style={st.rodape}>
        <Botao
          titulo="Entrar como responsável"
          variante="contorno"
          rotulo={`Entrar como responsável (${RESPONSAVEL_ATUAL.nome})`}
          aoTocar={() => router.push('/responsavel')}
        />
        <Pressable
          onPress={() => void (modo === 'exemplo' ? restaurarExemplo() : sair())}
          accessibilityRole="button"
          style={st.restaurar}
        >
          <Text style={st.restaurarTexto}>{modo === 'exemplo' ? 'Restaurar dados de exemplo' : 'Sair da conta'}</Text>
        </Pressable>
      </View>
    </Tela>
  );
}

const st = StyleSheet.create({
  logo: { flexDirection: 'row', alignItems: 'center', gap: 10, justifyContent: 'center', marginTop: 40 },
  logoIcone: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: t.cor.primaria,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoTexto: { fontSize: 30, fontWeight: '800', color: t.cor.texto },
  titulo: { fontSize: 24, fontWeight: '800', color: t.cor.texto, textAlign: 'center', marginTop: 44 },
  sub: { fontSize: 16, color: t.cor.textoSuave, textAlign: 'center', marginTop: 6 },
  grade: { flexDirection: 'row', gap: 14, marginTop: 28 },
  perfil: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: t.cor.superficie,
    borderRadius: 24,
    paddingVertical: 20,
    elevation: 2,
  },
  nome: { fontSize: 19, fontWeight: '800', color: t.cor.texto, marginTop: 12 },
  rodape: { marginTop: 'auto', marginBottom: 24, gap: 8 },
  restaurar: { minHeight: t.toque.minimo, alignItems: 'center', justifyContent: 'center' },
  restaurarTexto: { color: t.cor.textoSuave, fontSize: 14, fontWeight: '700', textDecorationLine: 'underline' },
});
