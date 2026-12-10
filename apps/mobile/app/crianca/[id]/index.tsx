import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { AccessibilityInfo, Image, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { carregarMeuDia, carregarPreferencias, escolherTemaDoMapa } from '@rumo/application';
import {
  horaMarcada,
  ORDEM_DOS_TURNOS,
  visaoInicialDoDia,
  type AtividadeDoDia,
  type TemaDoMapa,
  type Turno,
} from '@rumo/domain';
import Ionicons from '@expo/vector-icons/Ionicons';
import { temasDoMapa } from '@rumo/tokens';
import { useApp } from '../../../src/estado/contexto';
import { imagemDoMapa, MapaDoDia } from '../../../src/ui/mapa';
import { useDados } from '../../../src/estado/usar-dados';
import { dataPorExtenso, NOME_DO_LOCAL, NOME_DO_STATUS, NOME_DO_TURNO } from '../../../src/constantes';
import { Avatar, Botao, Cartao, Selo, Tela, type TomDoSelo, Carga } from '../../../src/ui/componentes';
import { useEstilos, useTema, type Tema } from '../../../src/ui/tema';
import { IconeDaTarefa } from '../../../src/ui/icone';

/**
 * Meu dia (RN-10): Mapa da casa ou Lista por turno, com uma atividade em destaque.
 * Abre na Lista com modo simples, baixo estímulo ou movimento reduzido do sistema (RN-10d, RN-44).
 */
export default function MeuDia() {
  const t = useTema();
  const st = useEstilos(criarEstilos);
  const { id } = useLocalSearchParams<{ id: string }>();
  const {
    dados,
    erro: erroDeCarga,
    carregando,
    recarregar,
  } = useDados(
    async (d) => {
      const [dia, crianca, carteira, preferencias] = await Promise.all([
        carregarMeuDia(d)(id),
        d.criancas.porId(id),
        d.carteiras.daCrianca(id),
        carregarPreferencias(d)(id),
      ]);
      return { dia, crianca, carteira, preferencias };
    },
    [id],
  );
  const { deps, atualizar, executar } = useApp();
  const [abertos, setAbertos] = useState<Partial<Record<Turno, boolean>>>({});
  const [visao, setVisao] = useState<'mapa' | 'lista' | null>(null);
  const [escolhendoTema, setEscolhendoTema] = useState(false);
  const [movimentoReduzido, setMovimentoReduzido] = useState(false);

  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(setMovimentoReduzido);
  }, []);

  if (!dados?.crianca)
    return (
      <Tela>
        <Carga erro={erroDeCarga} carregando={carregando} aoTentar={recarregar} />
      </Tela>
    );
  const { dia, crianca, carteira, preferencias } = dados;
  const idxAtual = ORDEM_DOS_TURNOS.indexOf(dia.turnoAtual);
  const abrir = (a: AtividadeDoDia) => router.push(`/tarefa/${a.execucao.id}`);
  // modo simples: uma coisa por tela, só a Lista (RN-43)
  const visaoAtual = t.simples ? 'lista' : (visao ?? visaoInicialDoDia(preferencias, movimentoReduzido));
  const trocarTema = (tema: TemaDoMapa) =>
    executar(async () => {
      await escolherTemaDoMapa(deps)(id, tema);
      setEscolhendoTema(false);
      atualizar();
    });

  return (
    <Tela>
      <View style={st.topo}>
        <Pressable onPress={() => router.replace('/')} accessibilityRole="button" accessibilityLabel="Trocar de perfil">
          <Avatar nome={crianca.nome} cor={crianca.cor} />
        </Pressable>
        <View style={{ flex: 1 }}>
          <Text style={st.nome} accessibilityRole="header">
            {crianca.nome}
          </Text>
          <Text style={st.data}>
            {dataPorExtenso(new Date())} · {NOME_DO_TURNO[dia.turnoAtual]}
          </Text>
        </View>
        <View style={st.pontos} accessibilityLabel={`${carteira.disponivel} pontos`}>
          <Text style={st.pontosTexto}>★ {carteira.disponivel}</Text>
        </View>
      </View>

      {!t.simples && (
        <View style={st.controles}>
          <View style={st.seg} accessibilityRole="tablist">
            {(['mapa', 'lista'] as const).map((v) => (
              <Pressable
                key={v}
                onPress={() => setVisao(v)}
                accessibilityRole="tab"
                accessibilityState={{ selected: visaoAtual === v }}
                style={[st.segItem, visaoAtual === v && st.segItemSel]}
              >
                <Ionicons
                  name={v === 'mapa' ? 'map-outline' : 'list-outline'}
                  size={20}
                  color={visaoAtual === v ? t.cor.sobrePrimaria : t.cor.textoSuave}
                />
                <Text style={[st.segTexto, visaoAtual === v && { color: t.cor.sobrePrimaria }]}>
                  {v === 'mapa' ? 'Mapa' : 'Lista'}
                </Text>
              </Pressable>
            ))}
          </View>
          {visaoAtual === 'mapa' && (
            <Pressable
              onPress={() => setEscolhendoTema(true)}
              accessibilityRole="button"
              accessibilityLabel="Trocar tema do mapa"
              style={st.paleta}
            >
              <Ionicons name="color-palette-outline" size={24} color={t.cor.textoSuave} />
            </Pressable>
          )}
        </View>
      )}

      {visaoAtual === 'mapa' ? (
        <View style={{ flex: 1 }}>
          <MapaDoDia
            marcadores={dia.marcadores}
            tema={preferencias.temaDoMapa}
            turno={dia.turnoAtual}
            aoAbrir={abrir}
          />
          {dia.agora && (
            <Cartao style={st.agoraCartao}>
              <View style={st.agoraIcone}>
                <IconeDaTarefa icone={dia.agora.tarefa.icone} tamanho={30} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={st.agoraRotulo}>Agora · {NOME_DO_LOCAL[dia.agora.tarefa.local]}</Text>
                <Text style={st.itemTitulo}>{dia.agora.tarefa.titulo}</Text>
              </View>
              <Botao
                titulo="Começar"
                compacto
                aoTocar={() => abrir(dia.agora!)}
                rotulo={`Começar ${dia.agora.tarefa.titulo}`}
              />
            </Cartao>
          )}
        </View>
      ) : (
        <ScrollView contentContainerStyle={st.conteudo}>
          {ORDEM_DOS_TURNOS.map((turno, i) => {
            const doTurno = dia.atividades.filter((a) => a.turno === turno);
            if (doTurno.length === 0) return null;
            const feitas = doTurno.filter((a) => a.execucao.status !== 'pendente').length;
            const atual = i === idxAtual;
            const aberto = abertos[turno] ?? atual;

            if (!aberto) {
              const resumo =
                i < idxAtual
                  ? `${feitas} de ${doTurno.length} feitas`
                  : `${doTurno.length} ${doTurno.length === 1 ? 'atividade' : 'atividades'}`;
              return (
                <Pressable
                  key={turno}
                  style={st.recolhido}
                  accessibilityRole="button"
                  accessibilityLabel={`${NOME_DO_TURNO[turno]}, ${resumo}. Mostrar`}
                  onPress={() => setAbertos((a) => ({ ...a, [turno]: true }))}
                >
                  <Text style={st.recolhidoTexto}>
                    {NOME_DO_TURNO[turno]} · {resumo}
                  </Text>
                  <Text style={st.ver}>Ver</Text>
                </Pressable>
              );
            }

            const destaque = atual && dia.agora && dia.agora.turno === turno ? dia.agora : null;
            return (
              <View key={turno} style={{ gap: 8 }}>
                <Pressable style={st.turno} onPress={() => !atual && setAbertos((a) => ({ ...a, [turno]: false }))}>
                  <Text style={st.turnoTexto} accessibilityRole="header">
                    {NOME_DO_TURNO[turno]}
                  </Text>
                  {atual && <Selo texto="Agora" tom="pontos" />}
                </Pressable>
                {destaque && <Destaque atividade={destaque} aoComecar={() => abrir(destaque)} />}
                {doTurno
                  .filter((a) => a !== destaque)
                  .map((a) => (
                    <ItemDoDia key={a.execucao.id} atividade={a} aoTocar={() => abrir(a)} />
                  ))}
              </View>
            );
          })}
          {dia.atividades.length === 0 && <Text style={st.data}>Nenhuma atividade hoje.</Text>}
        </ScrollView>
      )}

      <Modal
        visible={escolhendoTema}
        transparent
        animationType={t.animacoes ? 'slide' : 'none'}
        onRequestClose={() => setEscolhendoTema(false)}
      >
        <Pressable style={st.fundoModal} onPress={() => setEscolhendoTema(false)} accessibilityLabel="Fechar" />
        <View style={st.gaveta}>
          <Text style={st.gavetaTitulo} accessibilityRole="header">
            Tema do mapa
          </Text>
          <Text style={st.data}>Escolha o visual da sua casa. A luz muda sozinha de manhã, à tarde e à noite.</Text>
          <View style={st.temas}>
            {(Object.keys(temasDoMapa) as TemaDoMapa[]).map((tema) => {
              const sel = preferencias.temaDoMapa === tema;
              return (
                <Pressable
                  key={tema}
                  onPress={() => trocarTema(tema)}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: sel }}
                  accessibilityLabel={`Tema ${temasDoMapa[tema].nome}`}
                  style={[st.tema, sel && st.temaSel]}
                >
                  <Image
                    source={imagemDoMapa(tema, dia.turnoAtual)}
                    style={[st.temaImagem, { backgroundColor: temasDoMapa[tema].turnos[dia.turnoAtual].fundo }]}
                    resizeMode="contain"
                  />
                  <Text style={st.temaNome}>
                    {temasDoMapa[tema].nome}
                    {sel ? ' ✓' : ''}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      </Modal>
    </Tela>
  );
}

function Destaque({ atividade: a, aoComecar }: { atividade: AtividadeDoDia; aoComecar: () => void }) {
  const st = useEstilos(criarEstilos);
  const hora = horaMarcada(a.tarefa);
  const etapas = a.tarefa.etapas.length;
  return (
    <Cartao destaque style={{ padding: 14 }}>
      <View style={{ flexDirection: 'row', gap: 14, alignItems: 'center' }}>
        <View style={st.tile}>
          <IconeDaTarefa icone={a.tarefa.icone} tamanho={51} />
        </View>
        <View style={{ flex: 1, gap: 4 }}>
          <Text style={st.destaqueTitulo}>{a.tarefa.titulo}</Text>
          <Text style={st.meta}>
            {NOME_DO_LOCAL[a.tarefa.local]}
            {hora ? ` · ${hora}` : ''}
            {etapas ? ` · ${etapas} etapas` : ''}
          </Text>
          <Selo texto={`★ ${a.tarefa.pontos} pontos`} tom="pontos" />
        </View>
      </View>
      <View style={{ marginTop: 12 }}>
        <Botao titulo="Começar" aoTocar={aoComecar} rotulo={`Começar ${a.tarefa.titulo}`} />
      </View>
    </Cartao>
  );
}

function ItemDoDia({ atividade: a, aoTocar }: { atividade: AtividadeDoDia; aoTocar: () => void }) {
  const st = useEstilos(criarEstilos);
  const hora = horaMarcada(a.tarefa);
  const selo: { texto: string; tom: TomDoSelo } =
    a.execucao.status === 'confirmada'
      ? { texto: 'Feita', tom: 'sucesso' }
      : a.execucao.status === 'aguardando'
        ? { texto: 'A confirmar', tom: 'aguardando' }
        : hora
          ? { texto: hora, tom: 'hora' }
          : { texto: `★ ${a.tarefa.pontos}`, tom: 'neutro' };
  return (
    <Pressable
      onPress={aoTocar}
      accessibilityRole="button"
      accessibilityLabel={`${a.tarefa.titulo}, ${NOME_DO_LOCAL[a.tarefa.local]}, ${hora ? `às ${hora}, ` : ''}${NOME_DO_STATUS[a.execucao.status]}`}
    >
      <Cartao
        style={[
          st.item,
          a.execucao.status === 'confirmada' && { opacity: 0.7 },
          hora && a.execucao.status === 'pendente' ? st.itemHora : null,
        ]}
      >
        <View style={st.icone}>
          <IconeDaTarefa icone={a.tarefa.icone} tamanho={30} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={st.itemTitulo}>{a.tarefa.titulo}</Text>
          <Text style={st.meta}>{NOME_DO_LOCAL[a.tarefa.local]}</Text>
        </View>
        <Selo texto={selo.texto} tom={selo.tom} />
      </Cartao>
    </Pressable>
  );
}

const criarEstilos = (t: Tema) =>
  StyleSheet.create({
    topo: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 20, paddingVertical: 8 },
    nome: { fontSize: 20, fontWeight: '800', color: t.cor.texto },
    data: { fontSize: 14, color: t.cor.textoSuave },
    pontos: {
      backgroundColor: t.cor.superficie,
      borderRadius: 999,
      paddingHorizontal: 14,
      minHeight: 40,
      justifyContent: 'center',
      elevation: 2,
    },
    pontosTexto: { fontSize: 16, fontWeight: '800', color: t.cor.texto },
    conteudo: { padding: 16, gap: 14, paddingBottom: 32 },
    recolhido: {
      minHeight: 52,
      borderRadius: 16,
      backgroundColor: t.cor.superficie2,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 16,
    },
    recolhidoTexto: { fontSize: 15, fontWeight: '700', color: t.cor.texto },
    ver: { fontSize: 14, color: t.cor.textoSuave, fontWeight: '700' },
    turno: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', minHeight: 32 },
    turnoTexto: { fontSize: 15, fontWeight: '800', color: t.cor.texto },
    tile: {
      width: 84,
      height: 84,
      borderRadius: 20,
      backgroundColor: t.tom.destaque,
      alignItems: 'center',
      justifyContent: 'center',
    },
    destaqueTitulo: { fontSize: 22, fontWeight: '800', color: t.cor.texto },
    meta: { fontSize: 14, color: t.cor.textoSuave },
    item: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 68 },
    itemHora: { borderWidth: 2, borderColor: t.cor.horaMarcada, borderStyle: 'dashed' },
    icone: {
      width: 48,
      height: 48,
      borderRadius: 14,
      backgroundColor: t.cor.superficie2,
      alignItems: 'center',
      justifyContent: 'center',
    },
    itemTitulo: { fontSize: 16, fontWeight: '800', color: t.cor.texto },
    controles: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 16, paddingBottom: 8 },
    seg: { flex: 1, flexDirection: 'row', backgroundColor: t.cor.superficie, borderRadius: 14, padding: 4 },
    segItem: {
      flex: 1,
      minHeight: t.toque.minimo,
      borderRadius: 10,
      flexDirection: 'row',
      gap: 8,
      alignItems: 'center',
      justifyContent: 'center',
    },
    segItemSel: { backgroundColor: t.cor.primaria },
    segTexto: { fontSize: 15, fontWeight: '800', color: t.cor.textoSuave },
    paleta: { width: t.toque.minimo, height: t.toque.minimo, alignItems: 'center', justifyContent: 'center' },
    agoraCartao: {
      position: 'absolute',
      left: 12,
      right: 12,
      bottom: 12,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    },
    agoraIcone: {
      width: 52,
      height: 52,
      borderRadius: 14,
      backgroundColor: t.tom.destaque,
      alignItems: 'center',
      justifyContent: 'center',
    },
    agoraRotulo: { fontSize: 13, fontWeight: '700', color: t.cor.textoSuave },
    fundoModal: { flex: 1, backgroundColor: 'rgba(12,16,36,.5)' },
    gaveta: {
      backgroundColor: t.cor.superficie,
      borderTopLeftRadius: 28,
      borderTopRightRadius: 28,
      padding: 20,
      paddingBottom: 36,
      gap: 8,
    },
    gavetaTitulo: { fontSize: 22, fontWeight: '800', color: t.cor.texto },
    temas: { flexDirection: 'row', gap: 10, marginTop: 8 },
    tema: {
      flex: 1,
      borderRadius: 16,
      borderWidth: 3,
      borderColor: t.cor.linha,
      overflow: 'hidden',
      backgroundColor: t.cor.superficie,
    },
    temaSel: { borderColor: t.cor.primaria },
    temaImagem: { width: '100%', height: 150 },
    temaNome: { fontSize: 15, fontWeight: '800', color: t.cor.texto, padding: 8 },
  });
