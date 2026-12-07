import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { concluirEtapaDaTarefa, concluirTarefa, pedirAjudaNaTarefa } from '@rumo/application';
import { ErroDeDominio, type Execucao } from '@rumo/domain';
import { useApp } from '../../src/estado/contexto';
import { useDados } from '../../src/estado/usar-dados';
import { NOME_DO_LOCAL } from '../../src/constantes';
import { Botao, Cartao, Opcao, Selo, Tela } from '../../src/ui/componentes';
import { t } from '../../src/ui/tema';
import { IconeDaTarefa } from '../../src/ui/icone';

/**
 * Fazer a tarefa (Fase 1): etapas (RN-11), "Eu escolho" (RN-12), foto simulada (RN-28),
 * pedir ajuda (RN-16) e concluir. O temporizador e o modo foco entram na Fase 2.
 */
export default function FazerTarefa() {
  const { execucaoId } = useLocalSearchParams<{ execucaoId: string }>();
  const { deps, atualizar } = useApp();
  const { dados } = useDados(
    async (d) => {
      const execucao = await d.execucoes.porId(execucaoId);
      const tarefa = execucao ? await d.tarefas.porId(execucao.tarefaId) : null;
      return execucao && tarefa ? { execucao, tarefa } : null;
    },
    [execucaoId],
  );
  const [opcao, setOpcao] = useState<string | null>(null);
  const [foto, setFoto] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [ajudaEnviada, setAjudaEnviada] = useState(false);
  const [resultado, setResultado] = useState<Execucao | null>(null);

  if (!dados) return <Tela />;
  const { execucao, tarefa } = dados;

  const executar = async (acao: () => Promise<unknown>) => {
    try {
      setErro(null);
      await acao();
      atualizar();
    } catch (e) {
      setErro(e instanceof ErroDeDominio ? e.message : 'Não foi possível concluir agora. Tente de novo.');
    }
  };

  if (resultado || execucao.status !== 'pendente') {
    const ex = resultado ?? execucao;
    const confirmada = ex.status === 'confirmada';
    return (
      <Tela style={st.fim}>
        <View style={st.fimIcone}>
          <Text style={{ fontSize: 56, color: '#fff' }}>✓</Text>
        </View>
        <Text style={st.fimTitulo} accessibilityRole="header">
          {confirmada ? 'Tarefa concluída' : 'Tarefa enviada'}
        </Text>
        <Text style={st.fimTexto}>
          {confirmada
            ? `"${tarefa.titulo}" está feita. ${tarefa.pontos > 0 ? `+${tarefa.pontos} pontos na sua conta.` : ''}`
            : `"${tarefa.titulo}" foi enviada para confirmação. Os pontos entram assim que um responsável confirmar.`}
        </Text>
        <View style={{ alignSelf: 'stretch', marginTop: 32 }}>
          <Botao titulo="Voltar para Meu dia" aoTocar={() => router.back()} />
        </View>
      </Tela>
    );
  }

  const etapas = tarefa.etapas;
  const opcoes = tarefa.euEscolho?.modo === 'opcoes' ? tarefa.euEscolho.opcoes : null;

  return (
    <Tela>
      <View style={st.topo}>
        <Pressable onPress={() => router.back()} accessibilityRole="button" accessibilityLabel="Voltar" style={st.voltar}>
          <Text style={{ fontSize: 22, color: t.cor.texto }}>‹</Text>
        </Pressable>
        <Text style={st.titulo} accessibilityRole="header">
          {tarefa.titulo}
        </Text>
        <Selo texto={`★ ${tarefa.pontos}`} tom="pontos" />
      </View>

      <ScrollView contentContainerStyle={st.conteudo}>
        <Cartao style={st.capa}>
          <IconeDaTarefa icone={tarefa.icone} tamanho={74} />
          <Text style={st.meta}>{NOME_DO_LOCAL[tarefa.local]}</Text>
        </Cartao>

        {etapas.length > 0 && (
          <View style={{ gap: 6 }}>
            <Text style={st.secao}>
              Etapas · {Math.min(execucao.etapasConcluidas, etapas.length)} de {etapas.length}
            </Text>
            {etapas.map((e, i) => {
              const feita = i < execucao.etapasConcluidas;
              const atual = i === execucao.etapasConcluidas;
              return (
                <View key={i} style={[st.etapa, atual && st.etapaAtual]} accessibilityLabel={`Etapa ${i + 1}: ${e}${feita ? ', feita' : ''}`}>
                  <View style={[st.bolinha, feita && { backgroundColor: t.cor.sucesso }, atual && { backgroundColor: t.cor.primaria }]}>
                    <Text style={{ color: feita || atual ? '#fff' : t.cor.texto, fontWeight: '800', fontSize: 13 }}>{feita ? '✓' : i + 1}</Text>
                  </View>
                  <Text style={[st.etapaTexto, atual && { fontWeight: '800' }]}>{e}</Text>
                </View>
              );
            })}
            {execucao.etapasConcluidas < etapas.length && (
              <Botao titulo="Concluir etapa" variante="secundario" aoTocar={() => executar(() => concluirEtapaDaTarefa(deps)(execucao.id))} />
            )}
          </View>
        )}

        {opcoes && (
          <View style={{ gap: 8 }}>
            <Text style={st.secao}>Escolha uma opção</Text>
            {opcoes.map((o) => (
              <Opcao key={o} titulo={o} selecionada={opcao === o} aoTocar={() => setOpcao(o)} />
            ))}
          </View>
        )}

        {tarefa.nivelConfirmacao === 'foto' && (
          <View style={{ gap: 8 }}>
            <Text style={st.secao}>Foto para conferência</Text>
            {/* Fase 2: câmera de verdade (expo-image-picker). Por enquanto a foto é simulada. */}
            <Botao
              titulo={foto ? 'Foto adicionada ✓' : 'Tirar foto'}
              variante={foto ? 'sucesso' : 'contorno'}
              aoTocar={() => setFoto(true)}
            />
          </View>
        )}

        {erro && (
          <Text style={st.erro} accessibilityRole="alert">
            {erro}
          </Text>
        )}
        {ajudaEnviada && (
          <Cartao style={{ backgroundColor: '#FFF7E6' }}>
            <Text style={{ fontWeight: '800', color: '#5A3700' }}>Pedido de ajuda enviado</Text>
            <Text style={{ color: '#5A3700', marginTop: 2 }}>Seus responsáveis foram avisados. Pedir ajuda não altera seus pontos.</Text>
          </Cartao>
        )}
      </ScrollView>

      <View style={st.acoes}>
        <Botao
          titulo="Concluir tarefa"
          aoTocar={() =>
            executar(async () =>
              setResultado(
                await concluirTarefa(deps)({
                  execucaoId: execucao.id,
                  ...(foto ? { fotoUrl: `simulada://${execucao.id}.jpg` } : {}),
                  ...(opcao ? { opcaoEscolhida: opcao } : {}),
                }),
              ),
            )
          }
        />
        <Botao
          titulo="Preciso de ajuda"
          variante="ajuda"
          aoTocar={() => executar(async () => (await pedirAjudaNaTarefa(deps)(execucao.id), setAjudaEnviada(true)))}
        />
      </View>
    </Tela>
  );
}

const st = StyleSheet.create({
  topo: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 16, paddingVertical: 8 },
  voltar: { width: 48, height: 48, borderRadius: 14, backgroundColor: t.cor.superficie, alignItems: 'center', justifyContent: 'center' },
  titulo: { flex: 1, fontSize: 19, fontWeight: '800', color: t.cor.texto },
  conteudo: { padding: 16, gap: 16, paddingBottom: 24 },
  capa: { alignItems: 'center', paddingVertical: 20 },
  meta: { fontSize: 14, color: t.cor.textoSuave, marginTop: 4 },
  secao: { fontSize: 15, fontWeight: '800', color: t.cor.texto },
  etapa: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10, borderRadius: 12, minHeight: 44 },
  etapaAtual: { backgroundColor: '#EEF2FD' },
  bolinha: { width: 28, height: 28, borderRadius: 14, backgroundColor: t.cor.linha, alignItems: 'center', justifyContent: 'center' },
  etapaTexto: { fontSize: 16, color: t.cor.texto, flex: 1 },
  erro: { color: t.cor.perigo, fontWeight: '700', fontSize: 15 },
  acoes: { padding: 16, gap: 10, borderTopWidth: 1, borderTopColor: t.cor.linha, backgroundColor: t.cor.fundo },
  fim: { alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24 },
  fimIcone: { width: 112, height: 112, borderRadius: 34, backgroundColor: t.cor.sucesso, alignItems: 'center', justifyContent: 'center' },
  fimTitulo: { fontSize: 28, fontWeight: '800', color: t.cor.texto, marginTop: 24 },
  fimTexto: { fontSize: 17, color: t.cor.textoSuave, textAlign: 'center', marginTop: 8, lineHeight: 25 },
});
