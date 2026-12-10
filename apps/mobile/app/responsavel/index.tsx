import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { carregarPainelDaSemana } from '@rumo/application';
import {
  DIAS_CURTOS,
  DIAS_POR_EXTENSO,
  FAMILIA_ID,
  haQuanto,
  ICONE_DO_TIPO_DE_EVENTO,
  intervaloDaSemana,
  NOME_DO_TIPO_DE_EVENTO,
  nomeDaHabilidade,
  quandoDoEvento,
  TOM_DO_TIPO_DE_EVENTO,
} from '../../src/constantes';
import { useDados } from '../../src/estado/usar-dados';
import { Avatar, Botao, Cartao, Selo, Tela, Carga } from '../../src/ui/componentes';
import { t } from '../../src/ui/tema';

/** Painel da semana (RN-20): por filho, feitas/aguardando/pendentes, gráfico por dia, ajuda em destaque e a escola. */
export default function Semana() {
  const { dados, erro: erroDeCarga, carregando, recarregar } = useDados((d) => carregarPainelDaSemana(d)(FAMILIA_ID));
  const [criancaId, setCriancaId] = useState<string | null>(null);
  const hoje = new Date();
  if (!dados)
    return (
      <Tela>
        <Carga erro={erroDeCarga} carregando={carregando} aoTentar={recarregar} />
      </Tela>
    );

  const atual = dados.criancas.find((c) => c.crianca.id === criancaId) ?? dados.criancas[0];
  const maior = Math.max(1, ...(atual?.semana.dias.map((d) => d.total) ?? [1]));

  return (
    <Tela>
      <ScrollView contentContainerStyle={st.conteudo}>
        <View style={st.topo}>
          <View style={{ flex: 1 }}>
            <Text style={st.titulo} accessibilityRole="header">
              Semana
            </Text>
            <Text style={st.sub}>
              {intervaloDaSemana(hoje)} · hoje é {DIAS_POR_EXTENSO[hoje.getDay()]!.toLowerCase()}
            </Text>
          </View>
          <Botao
            titulo="Sair"
            variante="contorno"
            compacto
            aoTocar={() => router.replace('/')}
            rotulo="Sair da área dos responsáveis"
          />
        </View>

        {dados.ajudas.map((a) => (
          <View key={a.execucao.id} style={st.ajuda} accessibilityRole="alert">
            <Text style={{ fontSize: 26 }}>🙋</Text>
            <View style={{ flex: 1 }}>
              <Text style={st.ajudaTitulo}>{a.crianca.nome} pediu ajuda</Text>
              <Text style={st.ajudaTexto}>
                {[
                  a.tarefa.titulo,
                  a.tarefa.etapas.length
                    ? `etapa ${Math.min(a.execucao.etapasConcluidas + 1, a.tarefa.etapas.length)}`
                    : null,
                  haQuanto(a.execucao.ultimaAjudaEm, hoje),
                ]
                  .filter(Boolean)
                  .join(' · ')}
              </Text>
            </View>
          </View>
        ))}

        <View style={st.filhos} accessibilityRole="tablist">
          {dados.criancas.map(({ crianca: c }) => {
            const sel = c.id === atual?.crianca.id;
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

        {atual && (
          <>
            <View style={st.numeros}>
              <Numero valor={atual.semana.feitas} rotulo="Feitas" cor={t.cor.sucesso} />
              <Numero valor={atual.semana.aguardando} rotulo="A confirmar" cor={t.cor.destaque} />
              <Numero valor={atual.semana.pendentes} rotulo="Pendentes" cor={t.cor.linha} />
            </View>

            <Cartao style={{ gap: 10 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={st.secao}>Tarefas por dia</Text>
                <Text style={st.sub}>Hoje: {DIAS_POR_EXTENSO[hoje.getDay()]!.toLowerCase()}</Text>
              </View>
              <View style={st.grafico}>
                {atual.semana.dias.map((d) => (
                  <View
                    key={d.data}
                    style={st.coluna}
                    accessible
                    accessibilityLabel={`${DIAS_POR_EXTENSO[d.diaDaSemana]}: ${d.feitas} feitas, ${d.aguardando} a confirmar, ${d.pendentes} pendentes`}
                  >
                    <View style={[st.barra, { height: 12 + (88 * d.total) / maior }, d.hoje && st.barraHoje]}>
                      <View style={{ flex: d.pendentes, backgroundColor: t.cor.linha }} />
                      <View style={{ flex: d.aguardando, backgroundColor: t.cor.destaque }} />
                      <View style={{ flex: d.feitas, backgroundColor: t.cor.sucesso }} />
                    </View>
                    <Text style={[st.diaLetra, d.hoje && { color: t.cor.primaria }]}>{DIAS_CURTOS[d.diaDaSemana]}</Text>
                  </View>
                ))}
              </View>
            </Cartao>

            <Cartao style={st.habilidades}>
              {atual.habilidades.map(({ habilidade, progresso }) => (
                <View
                  key={habilidade}
                  style={st.habilidade}
                  accessible
                  accessibilityLabel={`${nomeDaHabilidade(habilidade)}, nível ${progresso.nivel}`}
                >
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                    <Text style={st.habilidadeNome} numberOfLines={1}>
                      {nomeDaHabilidade(habilidade)}
                    </Text>
                    <Text style={st.sub}>Nível {progresso.nivel}</Text>
                  </View>
                  <View style={st.trilho}>
                    <View style={[st.trilhoCheio, { width: `${progresso.percentual}%` }]} />
                  </View>
                </View>
              ))}
            </Cartao>
          </>
        )}

        {dados.paraAprovar.length > 0 && (
          <Pressable onPress={() => router.push('/responsavel/aprovar')} accessibilityRole="button">
            <Cartao style={st.linhaLink}>
              <Ionicons name="checkmark-done-outline" size={22} color={t.cor.primaria} />
              <Text style={[st.secao, { flex: 1 }]}>
                {dados.paraAprovar.length}{' '}
                {dados.paraAprovar.length === 1 ? 'tarefa para aprovar' : 'tarefas para aprovar'}
              </Text>
              <Text style={st.link}>Ver</Text>
            </Cartao>
          </Pressable>
        )}

        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text style={st.secao} accessibilityRole="header">
            Próximos na escola
          </Text>
          <Pressable
            onPress={() => router.push({ pathname: '/responsavel/tarefas', params: { aba: 'escola' } })}
            accessibilityRole="link"
            hitSlop={8}
          >
            <Text style={st.link}>Ver agenda</Text>
          </Pressable>
        </View>
        {dados.proximosNaEscola.length === 0 && <Text style={st.sub}>Nada marcado nos próximos dias.</Text>}
        {dados.proximosNaEscola.map(({ evento: e, crianca: c }) => (
          <Cartao key={e.id} style={st.evento}>
            <View style={st.eventoIcone}>
              <Text style={{ fontSize: 22 }}>{ICONE_DO_TIPO_DE_EVENTO[e.tipo]}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={st.habilidadeNome}>{e.titulo}</Text>
              <Text style={st.sub}>{quandoDoEvento(e, hoje, c)}</Text>
            </View>
            <Selo texto={NOME_DO_TIPO_DE_EVENTO[e.tipo]} tom={TOM_DO_TIPO_DE_EVENTO[e.tipo]} />
          </Cartao>
        ))}
      </ScrollView>
    </Tela>
  );
}

function Numero({ valor, rotulo, cor }: { valor: number; rotulo: string; cor: string }) {
  return (
    <Cartao style={{ flex: 1, gap: 2 }}>
      <Text style={st.numero}>{valor}</Text>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
        <View style={{ width: 10, height: 10, borderRadius: 3, backgroundColor: cor }} />
        <Text style={st.sub}>{rotulo}</Text>
      </View>
    </Cartao>
  );
}

const st = StyleSheet.create({
  conteudo: { padding: 16, gap: 12, paddingBottom: 32 },
  topo: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  titulo: { fontSize: 26, fontWeight: '800', color: t.cor.texto },
  sub: { fontSize: 13, color: t.cor.textoSuave },
  ajuda: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#FFF1D6',
    borderRadius: 16,
    padding: 14,
  },
  ajudaTitulo: { fontSize: 16, fontWeight: '800', color: '#5A3700' },
  ajudaTexto: { fontSize: 14, color: '#7A4A00' },
  filhos: { flexDirection: 'row', gap: 8 },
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
  numeros: { flexDirection: 'row', gap: 8 },
  numero: { fontSize: 28, fontWeight: '800', color: t.cor.texto },
  secao: { fontSize: 15, fontWeight: '800', color: t.cor.texto },
  grafico: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', height: 124 },
  coluna: { flex: 1, alignItems: 'center', gap: 6 },
  barra: { width: 26, borderRadius: 8, overflow: 'hidden', backgroundColor: t.cor.superficie2 },
  barraHoje: { borderWidth: 2, borderColor: t.cor.primaria },
  diaLetra: { fontSize: 12, fontWeight: '800', color: t.cor.textoSuave },
  habilidades: { flexDirection: 'row', flexWrap: 'wrap', rowGap: 12, columnGap: 16 },
  habilidade: { width: '46%', flexGrow: 1, gap: 6 },
  habilidadeNome: { fontSize: 14, fontWeight: '800', color: t.cor.texto, flexShrink: 1 },
  trilho: { height: 6, borderRadius: 3, backgroundColor: t.cor.linha, overflow: 'hidden' },
  trilhoCheio: { height: 6, backgroundColor: t.cor.sucesso },
  linhaLink: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  link: { color: t.cor.primaria, fontWeight: '800', fontSize: 14 },
  evento: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  eventoIcone: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: t.cor.superficie2,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
