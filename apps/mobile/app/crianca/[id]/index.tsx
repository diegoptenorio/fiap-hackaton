import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { carregarMeuDia } from '@rumo/application';
import { horaMarcada, ORDEM_DOS_TURNOS, type AtividadeDoDia, type Turno } from '@rumo/domain';
import { useDados } from '../../../src/estado/usar-dados';
import { dataPorExtenso, NOME_DO_LOCAL, NOME_DO_STATUS, NOME_DO_TURNO } from '../../../src/constantes';
import { Avatar, Botao, Cartao, Selo, Tela, type TomDoSelo } from '../../../src/ui/componentes';
import { t } from '../../../src/ui/tema';

/** Meu dia em Lista (RN-10, RN-10a, RN-10d): linha do tempo por turno, uma atividade em destaque. */
export default function MeuDia() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { dados } = useDados(
    async (d) => {
      const [dia, crianca, carteira] = await Promise.all([carregarMeuDia(d)(id), d.criancas.porId(id), d.carteiras.daCrianca(id)]);
      return { dia, crianca, carteira };
    },
    [id],
  );
  const [abertos, setAbertos] = useState<Partial<Record<Turno, boolean>>>({});

  if (!dados?.crianca) return <Tela />;
  const { dia, crianca, carteira } = dados;
  const idxAtual = ORDEM_DOS_TURNOS.indexOf(dia.turnoAtual);
  const abrir = (a: AtividadeDoDia) => router.push(`/tarefa/${a.execucao.id}`);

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

      <ScrollView contentContainerStyle={st.conteudo}>
        {ORDEM_DOS_TURNOS.map((turno, i) => {
          const doTurno = dia.atividades.filter((a) => a.turno === turno);
          if (doTurno.length === 0) return null;
          const feitas = doTurno.filter((a) => a.execucao.status !== 'pendente').length;
          const atual = i === idxAtual;
          const aberto = abertos[turno] ?? atual;

          if (!aberto) {
            const resumo = i < idxAtual ? `${feitas} de ${doTurno.length} feitas` : `${doTurno.length} atividades`;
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
    </Tela>
  );
}

function Destaque({ atividade: a, aoComecar }: { atividade: AtividadeDoDia; aoComecar: () => void }) {
  const hora = horaMarcada(a.tarefa);
  const etapas = a.tarefa.etapas.length;
  return (
    <Cartao destaque style={{ padding: 14 }}>
      <View style={{ flexDirection: 'row', gap: 14, alignItems: 'center' }}>
        <View style={st.tile}>
          <Text style={{ fontSize: 44 }}>{a.tarefa.icone}</Text>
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
      <Cartao style={[st.item, a.execucao.status === 'confirmada' && { opacity: 0.7 }, hora && a.execucao.status === 'pendente' ? st.itemHora : null]}>
        <View style={st.icone}>
          <Text style={{ fontSize: 26 }}>{a.tarefa.icone}</Text>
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

const st = StyleSheet.create({
  topo: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 20, paddingVertical: 8 },
  nome: { fontSize: 20, fontWeight: '800', color: t.cor.texto },
  data: { fontSize: 14, color: t.cor.textoSuave },
  pontos: { backgroundColor: t.cor.superficie, borderRadius: 999, paddingHorizontal: 14, minHeight: 40, justifyContent: 'center', elevation: 2 },
  pontosTexto: { fontSize: 16, fontWeight: '800', color: t.cor.texto },
  conteudo: { padding: 16, gap: 14, paddingBottom: 32 },
  recolhido: { minHeight: 52, borderRadius: 16, backgroundColor: t.cor.superficie2, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16 },
  recolhidoTexto: { fontSize: 15, fontWeight: '700', color: t.cor.texto },
  ver: { fontSize: 14, color: t.cor.textoSuave, fontWeight: '700' },
  turno: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', minHeight: 32 },
  turnoTexto: { fontSize: 15, fontWeight: '800', color: t.cor.texto },
  tile: { width: 84, height: 84, borderRadius: 20, backgroundColor: '#FFF0CC', alignItems: 'center', justifyContent: 'center' },
  destaqueTitulo: { fontSize: 22, fontWeight: '800', color: t.cor.texto },
  meta: { fontSize: 14, color: t.cor.textoSuave },
  item: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 68 },
  itemHora: { borderWidth: 2, borderColor: '#B8E0E8', borderStyle: 'dashed' },
  icone: { width: 48, height: 48, borderRadius: 14, backgroundColor: t.cor.superficie2, alignItems: 'center', justifyContent: 'center' },
  itemTitulo: { fontSize: 16, fontWeight: '800', color: t.cor.texto },
});
