import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { listarRecompensas, salvarRecompensa } from '@rumo/application';
import { ErroDeDominio, type Recompensa } from '@rumo/domain';
import { useApp } from '../../src/estado/contexto';
import { useDados } from '../../src/estado/usar-dados';
import {
  ajustarCusto,
  dadosDaRecompensa,
  FAMILIA_ID,
  formularioDaRecompensa,
  formularioDeRecompensaVazio,
  ICONES_DE_RECOMPENSA,
  RESPONSAVEL_ATUAL,
  type FormularioDeRecompensa,
} from '../../src/constantes';
import { Botao, Cartao, Opcao, Selo, Tela, Vazio, Carga } from '../../src/ui/componentes';
import { t } from '../../src/ui/tema';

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
            Loja
          </Text>
          <Text style={st.sub}>Experiências que os filhos podem trocar por pontos</Text>
        </View>
        <Botao titulo="+ Nova" compacto aoTocar={() => abrir(null)} rotulo="Nova experiência" />
      </View>

      {lista.length === 0 ? (
        <Vazio
          emoji="🎁"
          titulo="Nenhuma experiência"
          texto="Cadastre combinados como escolher o filme, pizza em família ou um passeio."
        />
      ) : (
        <ScrollView contentContainerStyle={st.lista}>
          {lista.map((r) => (
            <Pressable
              key={r.id}
              onPress={() => abrir(r)}
              accessibilityRole="button"
              accessibilityLabel={`${r.titulo}, ${r.custo} pontos${r.ativa ? '' : ', oculta da loja'}. Editar`}
            >
              <Cartao style={[st.item, !r.ativa && { opacity: 0.6 }]}>
                <View style={st.icone}>
                  <Text style={{ fontSize: 28 }}>{r.icone}</Text>
                </View>
                <View style={{ flex: 1, gap: 4 }}>
                  <Text style={st.itemTitulo}>{r.titulo}</Text>
                  <View style={{ flexDirection: 'row', gap: 6 }}>
                    <Selo texto={`★ ${r.custo}`} tom="pontos" />
                    {!r.ativa && <Selo texto="Oculta da loja" />}
                  </View>
                </View>
                <Text style={st.editar}>Editar</Text>
              </Cartao>
            </Pressable>
          ))}
        </ScrollView>
      )}

      <Modal visible={!!editando} transparent animationType="slide" onRequestClose={() => setEditando(null)}>
        <Pressable style={st.fundoModal} onPress={() => setEditando(null)} accessibilityLabel="Fechar" />
        {editando && (
          <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={st.gaveta}>
            <ScrollView contentContainerStyle={{ gap: 14 }} keyboardShouldPersistTaps="handled">
              <Text style={st.gavetaTitulo} accessibilityRole="header">
                {editando.id ? 'Editar experiência' : 'Nova experiência'}
              </Text>
              <View style={{ gap: 6 }}>
                <Text style={st.rotulo}>Nome</Text>
                <TextInput
                  value={editando.f.titulo}
                  onChangeText={(titulo) => muda({ titulo })}
                  placeholder="Ex.: Escolher o filme de sexta"
                  style={st.entrada}
                  accessibilityLabel="Nome da experiência"
                />
              </View>
              <View style={{ gap: 6 }}>
                <Text style={st.rotulo}>Ícone</Text>
                <View style={st.opcoes}>
                  {ICONES_DE_RECOMPENSA.map((i) => (
                    <Opcao
                      key={i}
                      titulo={i}
                      quadrada
                      selecionada={editando.f.icone === i}
                      aoTocar={() => muda({ icone: i })}
                    />
                  ))}
                </View>
              </View>
              <View style={{ gap: 6 }}>
                <Text style={st.rotulo}>Custo</Text>
                <View style={st.stepper}>
                  <Pressable
                    onPress={() => muda({ custo: ajustarCusto(editando.f.custo, -1) })}
                    accessibilityRole="button"
                    accessibilityLabel="Menos 10 pontos"
                    style={st.stepBotao}
                  >
                    <Text style={st.stepSinal}>−</Text>
                  </Pressable>
                  <Text style={st.stepValor} accessibilityLiveRegion="polite">
                    ★ {editando.f.custo}
                  </Text>
                  <Pressable
                    onPress={() => muda({ custo: ajustarCusto(editando.f.custo, 1) })}
                    accessibilityRole="button"
                    accessibilityLabel="Mais 10 pontos"
                    style={st.stepBotao}
                  >
                    <Text style={st.stepSinal}>+</Text>
                  </Pressable>
                </View>
              </View>
              <View style={st.linhaSwitch}>
                <View style={{ flex: 1 }}>
                  <Text style={st.rotulo}>Mostrar na loja</Text>
                  <Text style={st.sub}>Desligue para ocultar sem apagar. Pedidos já feitos continuam valendo.</Text>
                </View>
                <Switch
                  value={editando.f.ativa}
                  onValueChange={(ativa) => muda({ ativa })}
                  accessibilityLabel="Mostrar na loja"
                />
              </View>
              {erro && (
                <Text style={st.erro} accessibilityRole="alert">
                  {erro}
                </Text>
              )}
              <Botao titulo="Salvar" aoTocar={salvar} />
              <Botao titulo="Cancelar" variante="secundario" aoTocar={() => setEditando(null)} />
            </ScrollView>
          </KeyboardAvoidingView>
        )}
      </Modal>
    </Tela>
  );
}

const st = StyleSheet.create({
  topo: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 8 },
  titulo: { fontSize: 26, fontWeight: '800', color: t.cor.texto },
  sub: { fontSize: 14, color: t.cor.textoSuave },
  lista: { padding: 16, gap: 10, paddingBottom: 32 },
  item: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  icone: {
    width: 52,
    height: 52,
    borderRadius: 14,
    backgroundColor: t.cor.superficie2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemTitulo: { fontSize: 16, fontWeight: '800', color: t.cor.texto },
  editar: { color: t.cor.primaria, fontWeight: '800', fontSize: 15 },
  fundoModal: { flex: 1, backgroundColor: 'rgba(12,16,36,.5)' },
  gaveta: {
    backgroundColor: t.cor.superficie,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 20,
    paddingBottom: 36,
    maxHeight: '88%',
  },
  gavetaTitulo: { fontSize: 22, fontWeight: '800', color: t.cor.texto },
  rotulo: { fontSize: 14, fontWeight: '800', color: t.cor.texto },
  entrada: {
    minHeight: 52,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: t.cor.linha,
    backgroundColor: t.cor.superficie,
    paddingHorizontal: 14,
    fontSize: 16,
    color: t.cor.texto,
  },
  opcoes: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    borderWidth: 2,
    borderColor: t.cor.linha,
    backgroundColor: t.cor.superficie,
    overflow: 'hidden',
  },
  stepBotao: { width: 56, height: 48, alignItems: 'center', justifyContent: 'center' },
  stepSinal: { fontSize: 24, fontWeight: '800', color: t.cor.primaria },
  stepValor: { flex: 1, textAlign: 'center', fontSize: 20, fontWeight: '800', color: t.cor.texto },
  linhaSwitch: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: t.cor.superficie2,
    borderRadius: 14,
    padding: 12,
  },
  erro: { color: t.cor.perigo, fontWeight: '700', fontSize: 15 },
});
