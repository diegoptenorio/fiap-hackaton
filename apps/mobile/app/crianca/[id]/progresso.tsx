import { useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { carregarProgresso } from '@rumo/application';
import { useDados } from '../../../src/estado/usar-dados';
import {
  DIAS_CURTOS,
  DIAS_POR_EXTENSO,
  ICONE_DA_HABILIDADE,
  NOME_DA_SITUACAO_DO_DIA,
  nomeDaHabilidade,
} from '../../../src/constantes';
import { Cartao, Tela, Carga } from '../../../src/ui/componentes';
import { IconeDaTarefa } from '../../../src/ui/icone';
import { useEstilos, useTema, type Tema } from '../../../src/ui/tema';

/** Meu progresso (RN-14): pontos, habilidades (RN-33), conquistas (RN-34) e a semana. Nada aqui pune (RN-35). */
export default function Progresso() {
  const t = useTema();
  const st = useEstilos(criarEstilos);
  const { id } = useLocalSearchParams<{ id: string }>();
  const { dados, erro: erroDeCarga, carregando, recarregar } = useDados((d) => carregarProgresso(d)(id), [id]);
  if (!dados)
    return (
      <Tela>
        <Carga erro={erroDeCarga} carregando={carregando} aoTentar={recarregar} />
      </Tela>
    );
  const { carteira, aguardandoConfirmacao, habilidades, conquistas, semana } = dados;

  return (
    <Tela>
      <ScrollView contentContainerStyle={st.conteudo}>
        <Text style={st.titulo} accessibilityRole="header">
          Progresso
        </Text>

        <View style={st.linha}>
          <Cartao style={st.numeroCartao}>
            <Text style={st.numero}>{carteira.disponivel} ★</Text>
            <Text style={st.legenda}>disponíveis para troca</Text>
          </Cartao>
          <Cartao style={st.numeroCartao}>
            <Text style={st.numero}>{aguardandoConfirmacao} ★</Text>
            <Text style={st.legenda}>aguardando confirmação</Text>
          </Cartao>
        </View>

        <Text style={st.secao} accessibilityRole="header">
          Habilidades
        </Text>
        {habilidades.map(({ habilidade, progresso }) => (
          <Cartao key={habilidade} style={st.habilidade}>
            <View style={st.habilidadeIcone}>
              <IconeDaTarefa icone={ICONE_DA_HABILIDADE[habilidade]} tamanho={26} />
            </View>
            <View
              style={{ flex: 1, gap: 6 }}
              accessible
              accessibilityLabel={`${nomeDaHabilidade(habilidade)}, nível ${progresso.nivel}, ${progresso.percentual}% para o próximo nível`}
            >
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={st.habilidadeNome}>{nomeDaHabilidade(habilidade)}</Text>
                <Text style={st.legenda}>Nível {progresso.nivel}</Text>
              </View>
              <View style={st.barra}>
                <View style={[st.barraCheia, { width: `${progresso.percentual}%` }]} />
              </View>
            </View>
          </Cartao>
        ))}

        <Text style={st.secao} accessibilityRole="header">
          Conquistas
        </Text>
        <View style={st.conquistas}>
          {conquistas.map((c) => (
            <View
              key={c.id}
              style={st.conquista}
              accessible
              accessibilityLabel={`${c.titulo}: ${c.descricao}. ${c.alcancada ? 'Conquistada' : `${c.atual} de ${c.meta}`}`}
            >
              <View style={[st.conquistaIcone, !c.alcancada && st.conquistaApagada]}>
                <Text style={{ fontSize: 28, opacity: c.alcancada ? 1 : 0.45 }}>{c.icone}</Text>
              </View>
              <Text style={[st.conquistaNome, !c.alcancada && { color: t.cor.textoSuave }]} numberOfLines={2}>
                {c.titulo}
              </Text>
              {!c.alcancada && (
                <Text style={st.conquistaProgresso}>
                  {c.atual}/{c.meta}
                </Text>
              )}
            </View>
          ))}
        </View>

        <Text style={st.secao} accessibilityRole="header">
          Semana
        </Text>
        <Cartao style={st.semana}>
          {semana.map((d) => (
            <View
              key={d.data}
              style={st.dia}
              accessible
              accessibilityLabel={`${DIAS_POR_EXTENSO[d.diaDaSemana]}: ${NOME_DA_SITUACAO_DO_DIA[d.situacao]}${d.hoje ? ', hoje' : ''}`}
            >
              <Text style={[st.diaLetra, d.hoje && { color: t.cor.primaria }]}>{DIAS_CURTOS[d.diaDaSemana]}</Text>
              <View
                style={[
                  st.diaQuadro,
                  {
                    backgroundColor:
                      d.situacao === 'completo'
                        ? t.cor.sucesso
                        : d.situacao === 'parcial'
                          ? t.cor.destaque
                          : t.cor.superficie2,
                  },
                  d.hoje && st.diaHoje,
                ]}
              />
            </View>
          ))}
        </Cartao>
        <View style={st.legendaSemana}>
          <Legenda cor={t.cor.sucesso} texto="Tudo feito" />
          <Legenda cor={t.cor.destaque} texto="Parte feita" />
        </View>
      </ScrollView>
    </Tela>
  );
}

function Legenda({ cor, texto }: { cor: string; texto: string }) {
  const st = useEstilos(criarEstilos);
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
      <View style={{ width: 12, height: 12, borderRadius: 4, backgroundColor: cor }} />
      <Text style={st.legenda}>{texto}</Text>
    </View>
  );
}

const criarEstilos = (t: Tema) =>
  StyleSheet.create({
    conteudo: { padding: 16, gap: 12, paddingBottom: 32 },
    titulo: { fontSize: 28, fontWeight: '800', color: t.cor.texto },
    linha: { flexDirection: 'row', gap: 10 },
    numeroCartao: { flex: 1, gap: 2 },
    numero: { fontSize: 26, fontWeight: '800', color: t.cor.texto },
    legenda: { fontSize: 14, color: t.cor.textoSuave },
    secao: { fontSize: 16, fontWeight: '800', color: t.cor.texto, marginTop: 8 },
    habilidade: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    habilidadeIcone: {
      width: 44,
      height: 44,
      borderRadius: 12,
      backgroundColor: t.cor.superficie2,
      alignItems: 'center',
      justifyContent: 'center',
    },
    habilidadeNome: { fontSize: 16, fontWeight: '800', color: t.cor.texto },
    barra: { height: 8, borderRadius: 4, backgroundColor: t.cor.linha, overflow: 'hidden' },
    barraCheia: { height: 8, borderRadius: 4, backgroundColor: t.cor.sucesso },
    conquistas: { flexDirection: 'row', gap: 8 },
    conquista: { flex: 1, alignItems: 'center', gap: 4 },
    conquistaIcone: {
      width: 60,
      height: 60,
      borderRadius: 18,
      backgroundColor: t.tom.destaque,
      alignItems: 'center',
      justifyContent: 'center',
    },
    conquistaApagada: { backgroundColor: t.cor.superficie2 },
    conquistaNome: { fontSize: 13, fontWeight: '800', color: t.cor.texto, textAlign: 'center' },
    conquistaProgresso: { fontSize: 12, color: t.cor.textoSuave },
    semana: { flexDirection: 'row', justifyContent: 'space-between' },
    dia: { alignItems: 'center', gap: 6, flex: 1 },
    diaLetra: { fontSize: 13, fontWeight: '800', color: t.cor.textoSuave },
    diaQuadro: { width: 32, height: 32, borderRadius: 9 },
    diaHoje: { borderWidth: 2, borderColor: t.cor.primaria },
    legendaSemana: { flexDirection: 'row', gap: 16 },
  });
