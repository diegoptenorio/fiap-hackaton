import Ionicons from '@expo/vector-icons/Ionicons';
import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useKeepAwake } from 'expo-keep-awake';
import { useEffect, useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import {
  carregarMeuDia,
  carregarPreferencias,
  concluirEtapaDaTarefa,
  concluirTarefa,
  pedirAjudaNaTarefa,
} from '@rumo/application';
import {
  ErroDeDominio,
  estaPausado,
  fracaoRestante,
  iniciarTemporizador,
  pausarTemporizador,
  restanteMs,
  retomarTemporizador,
  type AtividadeDoDia,
  type Execucao,
  type Tarefa,
  type Temporizador,
} from '@rumo/domain';
import { useApp } from '../../src/estado/contexto';
import { useDados } from '../../src/estado/usar-dados';
import {
  duracaoDoPassoMs,
  formatarTempo,
  NOME_DO_LOCAL,
  passoAtual,
  resumoDaConclusao,
  rotuloDoBotaoPrincipal,
  TEMPO_ESGOTADO,
  tempoGrande,
  tempoParaLeitor,
} from '../../src/constantes';
import { Anel } from '../../src/ui/anel';
import { Botao, Cartao, Opcao, Selo, Tela, Carga } from '../../src/ui/componentes';
import { IconeDaTarefa } from '../../src/ui/icone';
import { ProvedorDeTema, useEstilos, useTema, type Tema } from '../../src/ui/tema';
import { useAgora } from '../../src/ui/usar-agora';

const FOCO = {
  fundo: '#1C2440',
  superficie: '#27304F',
  texto: '#F1F4FF',
  suave: '#B9C2E2',
  anel: '#8FB0FF',
  trilho: '#33406A',
};

/**
 * Fazer a tarefa: "Eu escolho" antes de começar (RN-12), etapas com temporizador visual (RN-11),
 * modo foco em tela cheia (RN-13), pedir ajuda sem punição (RN-16) e conclusão (RN-31).
 * O tempo só informa: acabar o tempo não muda pontos nem status.
 */
export default function FazerTarefa() {
  const { execucaoId } = useLocalSearchParams<{ execucaoId: string }>();
  const { dados: preferencias } = useDados(
    async (d) => {
      const ex = await d.execucoes.porId(execucaoId);
      return ex ? carregarPreferencias(d)(ex.criancaId) : null;
    },
    [execucaoId],
  );
  return (
    <ProvedorDeTema preferencias={preferencias}>
      <Conteudo />
    </ProvedorDeTema>
  );
}

function Conteudo() {
  const t = useTema();
  const st = useEstilos(criarEstilos);
  const { execucaoId } = useLocalSearchParams<{ execucaoId: string }>();
  const { deps, atualizar } = useApp();
  const {
    dados,
    erro: erroDeCarga,
    carregando,
    recarregar,
  } = useDados(
    async (d) => {
      const execucao = await d.execucoes.porId(execucaoId);
      const tarefa = execucao ? await d.tarefas.porId(execucao.tarefaId) : null;
      return execucao && tarefa ? { execucao, tarefa } : null;
    },
    [execucaoId],
  );
  const [opcao, setOpcao] = useState<string | null>(null);
  const [comecou, setComecou] = useState(false);
  const [foto, setFoto] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [ajuda, setAjuda] = useState(false);
  const [foco, setFoco] = useState(false);
  const [resultado, setResultado] = useState<Execucao | null>(null);
  const [proxima, setProxima] = useState<AtividadeDoDia | null>(null);
  const [tempo, setTempo] = useState<Temporizador | null>(null);
  const agora = useAgora(!!tempo && !resultado);

  const etapa = dados?.execucao.etapasConcluidas ?? 0;
  // um temporizador por etapa: recomeça quando a etapa muda
  useEffect(() => {
    if (dados) setTempo(iniciarTemporizador(duracaoDoPassoMs(dados.tarefa), Date.now()));
  }, [dados?.tarefa.id, etapa]);

  if (!dados || !tempo)
    return (
      <Tela>
        <Carga erro={erroDeCarga} carregando={carregando} aoTentar={recarregar} />
      </Tela>
    );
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

  const terminar = () =>
    executar(async () => {
      const ex = await concluirTarefa(deps)({
        execucaoId: execucao.id,
        ...(foto ? { fotoUrl: `simulada://${execucao.id}.jpg` } : {}),
        ...(opcao ? { opcaoEscolhida: opcao } : {}),
      });
      setFoco(false);
      setResultado(ex);
      const dia = await carregarMeuDia(deps)(execucao.criancaId);
      setProxima(dia.agora && dia.agora.execucao.id !== execucao.id ? dia.agora : null);
    });

  const avancar = () => {
    const passo = passoAtual(tarefa, execucao);
    if (passo && !passo.ultimo) return executar(() => concluirEtapaDaTarefa(deps)(execucao.id));
    return terminar();
  };

  const pedirAjuda = () => executar(async () => (await pedirAjudaNaTarefa(deps)(execucao.id), setAjuda(true)));
  const pausado = estaPausado(tempo);
  const alternarPausa = () =>
    setTempo(pausado ? retomarTemporizador(tempo, Date.now()) : pausarTemporizador(tempo, Date.now()));

  // Conclusão
  if (resultado || execucao.status !== 'pendente') {
    return <Conclusao tarefa={tarefa} execucao={resultado ?? execucao} proxima={proxima} />;
  }

  const opcoes = tarefa.euEscolho?.modo === 'opcoes' ? tarefa.euEscolho.opcoes : null;

  // "Eu escolho" (RN-12): escolher antes de começar
  if (opcoes && !comecou) {
    return (
      <Tela>
        <Topo titulo={tarefa.titulo} />
        <ScrollView contentContainerStyle={st.conteudo}>
          <Text style={st.tituloGrande} accessibilityRole="header">
            Escolha uma opção
          </Text>
          <Text style={st.meta}>Todas valem {tarefa.pontos} pontos.</Text>
          {opcoes.map((o) => (
            <Opcao key={o} titulo={o} selecionada={opcao === o} aoTocar={() => setOpcao(o)} />
          ))}
        </ScrollView>
        <View style={st.acoes}>
          <Botao
            titulo="Começar"
            desativado={!opcao}
            aoTocar={() => setComecou(true)}
            rotulo={opcao ? `Começar: ${opcao}` : 'Escolha uma opção para começar'}
          />
        </View>
      </Tela>
    );
  }

  const passo = passoAtual(tarefa, execucao);
  const restante = restanteMs(tempo, agora);
  const fracao = fracaoRestante(tempo, agora);
  const rotulo = rotuloDoBotaoPrincipal(tarefa, execucao);
  const precisaFoto = tarefa.nivelConfirmacao === 'foto' && rotulo === 'Concluir tarefa';
  const subtitulo = opcao ?? NOME_DO_LOCAL[tarefa.local];

  const gavetaDeAjuda = (
    <Modal
      visible={ajuda}
      transparent
      animationType={t.animacoes ? 'slide' : 'none'}
      onRequestClose={() => setAjuda(false)}
    >
      <Pressable style={st.fundoModal} onPress={() => setAjuda(false)} accessibilityLabel="Fechar" />
      <View style={st.gaveta}>
        <View style={st.alca} />
        <Text style={st.gavetaTitulo} accessibilityRole="header">
          Pedido de ajuda enviado
        </Text>
        <Text style={st.meta}>
          Seus responsáveis foram avisados. Você pode pausar enquanto espera ou continuar tentando.
        </Text>
        <View style={{ alignSelf: 'flex-start', marginVertical: 6 }}>
          <Selo texto="Pedir ajuda não altera seus pontos" tom="neutro" />
        </View>
        <Botao titulo="Continuar tentando" aoTocar={() => setAjuda(false)} />
        <Botao
          titulo={pausado ? 'Retomar tarefa' : 'Pausar tarefa'}
          variante="secundario"
          icone={<Ionicons name={pausado ? 'play' : 'pause'} size={18} color={t.cor.texto} />}
          aoTocar={() => (alternarPausa(), setAjuda(false))}
        />
      </View>
    </Modal>
  );

  // Modo foco (RN-13): tela cheia, sem distrações, relógio grande
  if (foco) {
    const grande = tempoGrande(restante);
    return (
      <View style={st.foco}>
        <ManterTelaAcesa />
        <StatusBar style="light" />
        <View style={st.focoAviso} accessibilityLabel="Avisos do app pausados durante o foco">
          <Ionicons name="notifications-off-outline" size={16} color={FOCO.suave} />
          <Text style={st.focoAvisoTexto}>Avisos pausados</Text>
        </View>
        <Text style={st.focoTitulo} accessibilityRole="header">
          {tarefa.titulo}
        </Text>
        <Text style={st.focoSub}>
          {passo ? `Etapa ${passo.indice + 1} de ${passo.total} · ${passo.texto}` : subtitulo}
        </Text>
        <View
          style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}
          accessible
          accessibilityLabel={tempoParaLeitor(restante)}
        >
          <Anel tamanho={250} espessura={16} fracao={fracao} cor={FOCO.anel} trilho={FOCO.trilho}>
            <Text style={st.focoNumero}>{restante === 0 ? '✓' : grande.valor}</Text>
            <Text style={st.focoUnidade}>{restante === 0 ? 'no seu ritmo' : pausado ? 'pausado' : grande.unidade}</Text>
          </Anel>
          {restante === 0 && <Text style={[st.focoSub, { marginTop: 16, textAlign: 'center' }]}>{TEMPO_ESGOTADO}</Text>}
        </View>
        {erro && (
          <Text style={[st.erro, { color: '#FFB3C1' }]} accessibilityRole="alert">
            {erro}
          </Text>
        )}
        <View style={{ gap: 10 }}>
          {precisaFoto && (
            <Botao
              titulo={foto ? 'Foto adicionada ✓' : 'Tirar foto'}
              variante={foto ? 'sucesso' : 'secundario'}
              aoTocar={() => setFoto(true)}
            />
          )}
          <Pressable onPress={avancar} accessibilityRole="button" accessibilityLabel={rotulo} style={st.focoPrincipal}>
            <Ionicons name="checkmark" size={22} color={FOCO.fundo} />
            <Text style={st.focoPrincipalTexto}>{rotulo}</Text>
          </Pressable>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <Pressable
              onPress={pedirAjuda}
              accessibilityRole="button"
              style={[st.focoSecundario, { backgroundColor: '#3A3524' }]}
            >
              <Ionicons name="help-circle-outline" size={20} color="#FFD27A" />
              <Text style={[st.focoSecundarioTexto, { color: '#FFD27A' }]}>Preciso de ajuda</Text>
            </Pressable>
            <Pressable
              onLongPress={() => setFoco(false)}
              delayLongPress={2000}
              accessibilityRole="button"
              accessibilityLabel="Sair do foco"
              accessibilityHint="Mantenha pressionado por 2 segundos para sair"
              style={({ pressed }) => [st.focoSecundario, st.focoSair, pressed && { backgroundColor: FOCO.superficie }]}
            >
              <Text style={st.focoSecundarioTexto}>Sair do foco</Text>
            </Pressable>
          </View>
          <Text style={st.focoDica}>Para sair, mantenha pressionado por 2 segundos</Text>
        </View>
        {gavetaDeAjuda}
      </View>
    );
  }

  // Tarefa guiada (RN-11)
  return (
    <Tela>
      <Topo titulo={tarefa.titulo} pontos={tarefa.pontos} />
      {passo && (
        <View style={st.progresso} accessibilityLabel={`Etapa ${passo.indice + 1} de ${passo.total}`}>
          {tarefa.etapas.map((_, i) => (
            <View
              key={i}
              style={[
                st.traco,
                i < passo.indice && { backgroundColor: t.cor.sucesso },
                i === passo.indice && { backgroundColor: t.cor.primaria },
              ]}
            />
          ))}
        </View>
      )}

      <ScrollView contentContainerStyle={st.conteudo}>
        <Cartao style={st.capa}>
          {passo && (
            <Text style={st.etapaDe}>
              Etapa {passo.indice + 1} de {passo.total}
            </Text>
          )}
          <IconeDaTarefa icone={tarefa.icone} tamanho={64} />
          <Text style={st.capaTexto} accessibilityRole="header">
            {passo ? passo.texto : subtitulo}
          </Text>
        </Cartao>

        <Cartao style={st.relogio}>
          <View accessible accessibilityLabel={tempoParaLeitor(restante)}>
            <Anel tamanho={72} espessura={8} fracao={fracao} cor={t.cor.primaria} trilho={t.cor.linha} />
          </View>
          <View style={{ flex: 1 }}>
            {restante > 0 ? (
              <>
                <Text style={st.relogioTempo}>{formatarTempo(restante)}</Text>
                <Text style={st.meta}>{pausado ? 'Pausado' : passo ? 'restantes nesta etapa' : 'restantes'}</Text>
              </>
            ) : (
              <Text style={st.meta}>{TEMPO_ESGOTADO}</Text>
            )}
          </View>
          {pausado && <Botao titulo="Retomar" compacto aoTocar={alternarPausa} />}
        </Cartao>

        {/* modo simples: só a etapa atual, uma coisa por tela (RN-43) */}
        {tarefa.etapas.length > 0 && !t.simples && (
          <View style={{ gap: 4 }}>
            {tarefa.etapas.map((e, i) => {
              const feita = i < execucao.etapasConcluidas;
              const atual = i === execucao.etapasConcluidas;
              return (
                <View
                  key={i}
                  style={[st.etapa, atual && st.etapaAtual]}
                  accessibilityLabel={`Etapa ${i + 1}: ${e}${feita ? ', feita' : atual ? ', agora' : ''}`}
                >
                  <View
                    style={[
                      st.bolinha,
                      feita && { backgroundColor: t.cor.sucesso },
                      atual && { backgroundColor: t.cor.primaria },
                    ]}
                  >
                    {feita ? (
                      <Ionicons name="checkmark" size={16} color="#fff" />
                    ) : (
                      <Text style={[st.bolinhaTexto, atual && { color: '#fff' }]}>{i + 1}</Text>
                    )}
                  </View>
                  <Text style={[st.etapaTexto, atual && { fontWeight: '800' }, feita && { color: t.cor.textoSuave }]}>
                    {e}
                  </Text>
                </View>
              );
            })}
          </View>
        )}

        {precisaFoto && (
          <View style={{ gap: 8 }}>
            <Text style={st.secao}>Foto para conferência</Text>
            {/* Fase 3: câmera de verdade (expo-image-picker). Por enquanto a foto é simulada. */}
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
      </ScrollView>

      <View style={st.acoes}>
        <Botao titulo={rotulo} icone={<Ionicons name="checkmark" size={20} color="#fff" />} aoTocar={avancar} />
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <View style={{ flex: 1 }}>
            <Botao
              titulo="Modo foco"
              variante="secundario"
              icone={<Ionicons name="radio-button-on-outline" size={18} color={t.cor.texto} />}
              aoTocar={() => setFoco(true)}
            />
          </View>
          <View style={{ flex: 1 }}>
            <Botao
              titulo="Preciso de ajuda"
              variante="ajuda"
              icone={<Ionicons name="help-circle-outline" size={18} color="#7A4A00" />}
              aoTocar={pedirAjuda}
            />
          </View>
        </View>
      </View>
      {gavetaDeAjuda}
    </Tela>
  );
}

function ManterTelaAcesa() {
  useKeepAwake();
  return null;
}

function Topo({ titulo, pontos }: { titulo: string; pontos?: number }) {
  const t = useTema();
  const st = useEstilos(criarEstilos);
  return (
    <View style={st.topo}>
      <Pressable onPress={() => router.back()} accessibilityRole="button" accessibilityLabel="Voltar" style={st.voltar}>
        <Ionicons name="chevron-back" size={22} color={t.cor.texto} />
      </Pressable>
      <Text style={st.titulo} accessibilityRole="header" numberOfLines={1}>
        {titulo}
      </Text>
      {pontos !== undefined && <Selo texto={`★ ${pontos}`} tom="pontos" />}
    </View>
  );
}

function Conclusao({
  tarefa,
  execucao,
  proxima,
}: {
  tarefa: Tarefa;
  execucao: Execucao;
  proxima: AtividadeDoDia | null;
}) {
  const st = useEstilos(criarEstilos);
  const r = resumoDaConclusao(tarefa, execucao);
  const confirmada = execucao.status === 'confirmada';
  return (
    <Tela style={st.fim}>
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', alignSelf: 'stretch' }}>
        <View style={st.fimIcone}>
          <Ionicons name="checkmark" size={64} color="#fff" />
        </View>
        <Text style={st.fimTitulo} accessibilityRole="header">
          Tarefa concluída
        </Text>
        <Text style={st.fimTexto}>
          {confirmada
            ? `"${tarefa.titulo}" está feita.`
            : `"${tarefa.titulo}" foi enviada para confirmação. Os pontos entram assim que um responsável confirmar.`}
        </Text>
        <View style={{ flexDirection: 'row', gap: 10, marginTop: 24, alignSelf: 'stretch' }}>
          <Cartao style={{ flex: 1 }}>
            <Text style={st.fimNumero}>{r.pontos}</Text>
            <Text style={st.meta}>{r.situacao}</Text>
          </Cartao>
          <Cartao style={{ flex: 1 }}>
            <Text style={st.fimNumero}>{r.habilidade}</Text>
            <Text style={st.meta}>habilidade que você treinou</Text>
          </Cartao>
        </View>
      </View>
      <View style={{ alignSelf: 'stretch', gap: 10, paddingBottom: 16 }}>
        {proxima && (
          <Botao
            titulo={`Próxima: ${proxima.tarefa.titulo}`}
            aoTocar={() => router.replace(`/tarefa/${proxima.execucao.id}`)}
          />
        )}
        <Botao titulo="Voltar ao mapa" variante={proxima ? 'secundario' : 'primario'} aoTocar={() => router.back()} />
      </View>
    </Tela>
  );
}

const criarEstilos = (t: Tema) =>
  StyleSheet.create({
    topo: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 16, paddingVertical: 8 },
    voltar: {
      width: 48,
      height: 48,
      borderRadius: 14,
      backgroundColor: t.cor.superficie,
      alignItems: 'center',
      justifyContent: 'center',
    },
    titulo: { flex: 1, fontSize: 19, fontWeight: '800', color: t.cor.texto },
    tituloGrande: { fontSize: 26, fontWeight: '800', color: t.cor.texto },
    progresso: { flexDirection: 'row', gap: 6, paddingHorizontal: 16, paddingBottom: 4 },
    traco: { flex: 1, height: 6, borderRadius: 3, backgroundColor: t.cor.linha },
    conteudo: { padding: 16, gap: 14, paddingBottom: 24 },
    capa: { alignItems: 'center', paddingVertical: 18, gap: 6 },
    etapaDe: { fontSize: 14, fontWeight: '700', color: t.cor.textoSuave },
    capaTexto: { fontSize: 22, fontWeight: '800', color: t.cor.texto, textAlign: 'center' },
    relogio: { flexDirection: 'row', alignItems: 'center', gap: 16 },
    relogioTempo: { fontSize: 30, fontWeight: '800', color: t.cor.texto, fontVariant: ['tabular-nums'] },
    meta: { fontSize: 15, color: t.cor.textoSuave },
    secao: { fontSize: 15, fontWeight: '800', color: t.cor.texto },
    etapa: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10, borderRadius: 12, minHeight: 44 },
    etapaAtual: { backgroundColor: t.tom.primaria },
    bolinha: {
      width: 28,
      height: 28,
      borderRadius: 14,
      backgroundColor: t.cor.linha,
      alignItems: 'center',
      justifyContent: 'center',
    },
    bolinhaTexto: { fontWeight: '800', fontSize: 13, color: t.cor.texto },
    etapaTexto: { fontSize: 16, color: t.cor.texto, flex: 1 },
    erro: { color: t.cor.perigo, fontWeight: '700', fontSize: 15 },
    acoes: { padding: 16, gap: 10, borderTopWidth: 1, borderTopColor: t.cor.linha, backgroundColor: t.cor.fundo },
    fundoModal: { flex: 1, backgroundColor: 'rgba(12,16,36,.5)' },
    gaveta: {
      backgroundColor: t.cor.superficie,
      borderTopLeftRadius: 28,
      borderTopRightRadius: 28,
      padding: 20,
      paddingBottom: 36,
      gap: 10,
    },
    alca: { width: 44, height: 5, borderRadius: 3, backgroundColor: t.cor.linha, alignSelf: 'center', marginBottom: 6 },
    gavetaTitulo: { fontSize: 22, fontWeight: '800', color: t.cor.texto },
    foco: { flex: 1, backgroundColor: FOCO.fundo, paddingHorizontal: 20, paddingTop: 56, paddingBottom: 28 },
    focoAviso: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      alignSelf: 'center',
      backgroundColor: FOCO.superficie,
      borderRadius: 999,
      paddingHorizontal: 14,
      paddingVertical: 6,
    },
    focoAvisoTexto: { color: FOCO.suave, fontSize: 14, fontWeight: '700' },
    focoTitulo: { color: FOCO.texto, fontSize: 28, fontWeight: '800', textAlign: 'center', marginTop: 24 },
    focoSub: { color: FOCO.suave, fontSize: 16, textAlign: 'center', marginTop: 4 },
    focoNumero: { color: FOCO.texto, fontSize: 64, fontWeight: '800', fontVariant: ['tabular-nums'] },
    focoUnidade: { color: FOCO.suave, fontSize: 16 },
    focoPrincipal: {
      minHeight: 56,
      borderRadius: 16,
      backgroundColor: FOCO.anel,
      flexDirection: 'row',
      gap: 8,
      alignItems: 'center',
      justifyContent: 'center',
    },
    focoPrincipalTexto: { color: FOCO.fundo, fontSize: 17, fontWeight: '800' },
    focoSecundario: {
      flex: 1,
      minHeight: 52,
      borderRadius: 16,
      flexDirection: 'row',
      gap: 6,
      alignItems: 'center',
      justifyContent: 'center',
    },
    focoSair: { borderWidth: 2, borderColor: FOCO.trilho },
    focoSecundarioTexto: { color: FOCO.texto, fontSize: 16, fontWeight: '800' },
    focoDica: { color: FOCO.suave, fontSize: 13, textAlign: 'center' },
    fim: { alignItems: 'center', paddingHorizontal: 20 },
    fimIcone: {
      width: 112,
      height: 112,
      borderRadius: 34,
      backgroundColor: t.cor.sucesso,
      alignItems: 'center',
      justifyContent: 'center',
    },
    fimTitulo: { fontSize: 28, fontWeight: '800', color: t.cor.texto, marginTop: 24 },
    fimTexto: { fontSize: 17, color: t.cor.textoSuave, textAlign: 'center', marginTop: 8, lineHeight: 25 },
    fimNumero: { fontSize: 20, fontWeight: '800', color: t.cor.texto },
  });
