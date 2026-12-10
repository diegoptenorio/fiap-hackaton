import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { listarAgenda, removerEventoEscolar, salvarEventoEscolar, sincronizarFiapSchool } from '@rumo/application';
import { dataLocal, ErroDeDominio, eventosPorDia, type EventoEscolar, type TipoDeEventoEscolar } from '@rumo/domain';
import { useApp } from '../estado/contexto';
import { useDados } from '../estado/usar-dados';
import {
  FAMILIA_ID,
  horaCurta,
  ICONE_DO_TIPO_DE_EVENTO,
  moverData,
  NOME_DO_TIPO_DE_EVENTO,
  nomeDoDia,
  RESPONSAVEL_ATUAL,
  TOM_DO_TIPO_DE_EVENTO,
} from '../constantes';
import { Avatar, Botao, Cartao, Opcao, Selo, Vazio, Carga } from '../ui/componentes';
import { t } from '../ui/tema';

type Rascunho = {
  criancaId: string;
  tipo: TipoDeEventoEscolar;
  titulo: string;
  detalhe: string;
  data: string;
  hora: string;
};

/** Agenda escolar (RN-26): linha do tempo da família, sincronização simulada com a FIAP School e cadastro manual. */
export function AgendaEscolar() {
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
  const dias = eventosPorDia(agenda.map((a) => a.evento));

  const sincronizar = () =>
    executar(async () => {
      const r = await sincronizarFiapSchool(deps)(FAMILIA_ID);
      setSincronizado(`${r.quantidade} eventos · agora ${horaCurta(r.em)}`);
      atualizar();
    });

  const novo = () => {
    setErro(null);
    setRascunho({
      criancaId: criancas[0]?.id ?? '',
      tipo: 'prova',
      titulo: '',
      detalhe: '',
      data: moverData(dataLocal(hoje), 1),
      hora: '',
    });
  };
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
          ...(rascunho.hora.trim() ? { hora: rascunho.hora.trim() } : {}),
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
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={st.lista}>
        <Pressable
          onPress={sincronizar}
          accessibilityRole="button"
          accessibilityLabel="Sincronizar agenda com a FIAP School"
          style={st.sinc}
        >
          <Ionicons name="school-outline" size={20} color={t.cor.escola} />
          <Text style={st.sincTexto}>
            {sincronizado ? `FIAP School sincronizada · ${sincronizado}` : 'Sincronizar com a FIAP School'}
          </Text>
          <Ionicons name="sync-outline" size={18} color={t.cor.escola} />
        </Pressable>

        {dias.length === 0 ? (
          <Vazio
            emoji="🏫"
            titulo="Agenda vazia"
            texto="Sincronize com a FIAP School ou adicione provas e entregas à mão."
          />
        ) : (
          dias.map((dia) => (
            <View key={dia.data} style={{ gap: 8 }}>
              <Text style={st.dia} accessibilityRole="header">
                {nomeDoDia(dia.data, hoje)}
              </Text>
              {dia.eventos.map((e) => {
                const c = criancaDe.get(e.criancaId);
                return (
                  <Cartao key={e.id} style={st.item}>
                    <View>
                      <View style={st.icone}>
                        <Text style={{ fontSize: 24 }}>{ICONE_DO_TIPO_DE_EVENTO[e.tipo]}</Text>
                      </View>
                      {c && (
                        <View style={st.quem}>
                          <Avatar nome={c.nome} cor={c.cor} tamanho={20} />
                        </View>
                      )}
                    </View>
                    <View style={{ flex: 1, gap: 2 }}>
                      <Text style={st.itemTitulo}>{e.titulo}</Text>
                      <Text style={st.sub}>{[e.hora, e.detalhe, c?.nome].filter(Boolean).join(' · ')}</Text>
                    </View>
                    <View style={{ alignItems: 'flex-end', gap: 6 }}>
                      <Selo texto={NOME_DO_TIPO_DE_EVENTO[e.tipo]} tom={TOM_DO_TIPO_DE_EVENTO[e.tipo]} />
                      {e.origem === 'manual' && (
                        <Pressable
                          onPress={() => remover(e)}
                          accessibilityRole="button"
                          accessibilityLabel={`Remover ${e.titulo}`}
                          hitSlop={8}
                        >
                          <Text style={st.remover}>Remover</Text>
                        </Pressable>
                      )}
                    </View>
                  </Cartao>
                );
              })}
            </View>
          ))
        )}
      </ScrollView>

      <Pressable
        style={st.fab}
        accessibilityRole="button"
        accessibilityLabel="Adicionar evento da escola"
        onPress={novo}
      >
        <Text style={st.fabTexto}>＋ Adicionar</Text>
      </Pressable>

      <Modal visible={!!rascunho} transparent animationType="slide" onRequestClose={() => setRascunho(null)}>
        <Pressable style={st.fundoModal} onPress={() => setRascunho(null)} accessibilityLabel="Fechar" />
        {rascunho && (
          <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={st.gaveta}>
            <ScrollView contentContainerStyle={{ gap: 14 }} keyboardShouldPersistTaps="handled">
              <Text style={st.gavetaTitulo} accessibilityRole="header">
                Novo evento da escola
              </Text>
              <Text style={st.rotulo}>Para quem</Text>
              <View style={st.opcoes}>
                {criancas.map((c) => (
                  <Opcao
                    key={c.id}
                    titulo={c.nome}
                    selecionada={rascunho.criancaId === c.id}
                    aoTocar={() => muda({ criancaId: c.id })}
                  />
                ))}
              </View>
              <Text style={st.rotulo}>Tipo</Text>
              <View style={st.opcoes}>
                {(Object.keys(NOME_DO_TIPO_DE_EVENTO) as TipoDeEventoEscolar[]).map((tp) => (
                  <Opcao
                    key={tp}
                    titulo={NOME_DO_TIPO_DE_EVENTO[tp]}
                    selecionada={rascunho.tipo === tp}
                    aoTocar={() => muda({ tipo: tp })}
                  />
                ))}
              </View>
              <Text style={st.rotulo}>Título</Text>
              <TextInput
                value={rascunho.titulo}
                onChangeText={(titulo) => muda({ titulo })}
                placeholder="Ex.: Prova de matemática"
                style={st.entrada}
                accessibilityLabel="Título"
              />
              <Text style={st.rotulo}>Detalhe · opcional</Text>
              <TextInput
                value={rascunho.detalhe}
                onChangeText={(detalhe) => muda({ detalhe })}
                placeholder="Ex.: capítulos 4 e 5"
                style={st.entrada}
                accessibilityLabel="Detalhe"
              />
              <Text style={st.rotulo}>Dia</Text>
              <View style={st.stepper}>
                <Pressable
                  onPress={() => muda({ data: moverData(rascunho.data, -1) })}
                  accessibilityRole="button"
                  accessibilityLabel="Dia anterior"
                  style={st.stepBotao}
                >
                  <Text style={st.stepSinal}>‹</Text>
                </Pressable>
                <Text style={st.stepValor} accessibilityLiveRegion="polite">
                  {nomeDoDia(rascunho.data, hoje)}
                </Text>
                <Pressable
                  onPress={() => muda({ data: moverData(rascunho.data, 1) })}
                  accessibilityRole="button"
                  accessibilityLabel="Próximo dia"
                  style={st.stepBotao}
                >
                  <Text style={st.stepSinal}>›</Text>
                </Pressable>
              </View>
              <Text style={st.rotulo}>Hora · opcional</Text>
              <TextInput
                value={rascunho.hora}
                onChangeText={(hora) => muda({ hora })}
                placeholder="08:00"
                keyboardType="numbers-and-punctuation"
                style={st.entrada}
                accessibilityLabel="Hora, opcional"
              />
              {erro && (
                <Text style={st.erro} accessibilityRole="alert">
                  {erro}
                </Text>
              )}
              <Botao titulo="Salvar" aoTocar={salvar} />
              <Botao titulo="Cancelar" variante="secundario" aoTocar={() => setRascunho(null)} />
            </ScrollView>
          </KeyboardAvoidingView>
        )}
      </Modal>
    </View>
  );
}

const st = StyleSheet.create({
  lista: { padding: 16, gap: 12, paddingBottom: 110 },
  sinc: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#EEE8FA',
    borderRadius: 14,
    padding: 12,
    minHeight: 48,
  },
  sincTexto: { flex: 1, color: t.cor.escola, fontWeight: '800', fontSize: 14 },
  dia: { fontSize: 14, fontWeight: '800', color: t.cor.textoSuave, marginTop: 4 },
  item: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  icone: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: t.cor.superficie2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quem: { position: 'absolute', right: -6, bottom: -6 },
  itemTitulo: { fontSize: 16, fontWeight: '800', color: t.cor.texto },
  sub: { fontSize: 13, color: t.cor.textoSuave },
  remover: { color: t.cor.perigo, fontWeight: '700', fontSize: 13 },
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
  fabTexto: { color: '#fff', fontWeight: '800', fontSize: 16 },
  fundoModal: { flex: 1, backgroundColor: 'rgba(12,16,36,.5)' },
  gaveta: {
    backgroundColor: t.cor.superficie,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 20,
    paddingBottom: 36,
    maxHeight: '90%',
  },
  gavetaTitulo: { fontSize: 22, fontWeight: '800', color: t.cor.texto },
  rotulo: { fontSize: 14, fontWeight: '800', color: t.cor.texto },
  opcoes: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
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
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    borderWidth: 2,
    borderColor: t.cor.linha,
    overflow: 'hidden',
  },
  stepBotao: { width: 56, height: 48, alignItems: 'center', justifyContent: 'center' },
  stepSinal: { fontSize: 26, fontWeight: '800', color: t.cor.primaria },
  stepValor: { flex: 1, textAlign: 'center', fontSize: 17, fontWeight: '800', color: t.cor.texto },
  erro: { color: t.cor.perigo, fontWeight: '700', fontSize: 15 },
});
