import { useState } from 'react';
import { Image, Modal, Pressable, StyleSheet, Text, View, type ImageSourcePropType } from 'react-native';
import type { AtividadeDoDia, MarcadorDoMapa, TemaDoMapa, Turno } from '@rumo/domain';
import { horaMarcada } from '@rumo/domain';
import { cenarioDoMapa } from '@rumo/tokens';
import { NOME_DO_LOCAL, posicionarMarcadores } from '../constantes';
import { Cartao, Selo } from './componentes';
import { useEstilos, useTema, type Tema } from './tema';
import classicoManha from '../../assets/mapa/mapa-classico-manha.jpg';
import classicoTarde from '../../assets/mapa/mapa-classico-tarde.jpg';
import classicoNoite from '../../assets/mapa/mapa-classico-noite.jpg';
import natalManha from '../../assets/mapa/mapa-natal-manha.jpg';
import natalTarde from '../../assets/mapa/mapa-natal-tarde.jpg';
import natalNoite from '../../assets/mapa/mapa-natal-noite.jpg';
import { IconeDaTarefa } from './icone';

/** Arquivos das ilustrações (RT-27), pelo nome usado em temasDoMapa. O Metro precisa de imports estáticos. */
const IMAGENS: Record<string, ImageSourcePropType> = {
  'mapa-classico-manha.jpg': classicoManha,
  'mapa-classico-tarde.jpg': classicoTarde,
  'mapa-classico-noite.jpg': classicoNoite,
  'mapa-natal-manha.jpg': natalManha,
  'mapa-natal-tarde.jpg': natalTarde,
  'mapa-natal-noite.jpg': natalNoite,
};

/** Ilustração do tema no turno atual (RN-45). */
export function imagemDoMapa(tema: TemaDoMapa, turno: Turno): ImageSourcePropType {
  return IMAGENS[cenarioDoMapa(tema, turno).imagem]!;
}

const BOLHA = 46;
const BOLHA_AGORA = 60;

/**
 * Mapa da casa (RN-10b): ilustração do tema no turno atual (RN-45) + marcadores por cômodo.
 * Destaque para a atividade de agora (RN-10), agrupamento com 3+ (RN-10c), selo de hora (RN-10a).
 * Não mostra a posição da criança: só ambientes e atividades.
 */
export function MapaDoDia({
  marcadores,
  tema,
  turno,
  aoAbrir,
}: {
  marcadores: MarcadorDoMapa[];
  tema: TemaDoMapa;
  turno: Turno;
  aoAbrir: (a: AtividadeDoDia) => void;
}) {
  const t = useTema();
  const st = useEstilos(criarEstilos);
  const [area, setArea] = useState({ w: 0, h: 0 });
  const [grupo, setGrupo] = useState<AtividadeDoDia[] | null>(null);
  const cenario = cenarioDoMapa(tema, turno);
  const escuro = cenario.escuro;

  // ocupa toda a largura; se a imagem sobrar na vertical, corta em cima e embaixo
  // mantendo a casa (foco do tema) no meio da área, sem deixar faixa vazia
  const { proporcao, foco } = cenario;
  const largura = area.w;
  const altura = largura / proporcao;
  const topo =
    altura > area.h
      ? Math.min(0, Math.max(area.h - altura, area.h / 2 - (altura * foco) / 100))
      : (area.h - altura) / 2;

  return (
    <View
      style={[st.area, { backgroundColor: cenario.fundo }]}
      onLayout={(e) => setArea({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height })}
    >
      {largura > 0 && (
        <View
          style={{ position: 'absolute', left: 0, top: topo, width: largura, height: altura }}
          accessibilityLabel="Mapa da casa"
        >
          <Image
            source={imagemDoMapa(tema, turno)}
            style={{ position: 'absolute', left: 0, top: 0, width: largura, height: altura }}
            resizeMode="contain"
            accessibilityIgnoresInvertColors
          />
          {posicionarMarcadores(marcadores, tema, turno).map((p) => {
            const m = p.marcador;
            const agora = m.tipo === 'atividade' ? m.prioritaria : m.contemPrioritaria;
            const tamanho = m.tipo === 'atividade' && m.prioritaria ? BOLHA_AGORA : BOLHA;
            const atividade = m.tipo === 'atividade' ? m.atividade : null;
            const hora = atividade && atividade.execucao.status === 'pendente' ? horaMarcada(atividade.tarefa) : null;
            return (
              <Pressable
                key={p.chave}
                onPress={() => (m.tipo === 'grupo' ? setGrupo(m.atividades) : aoAbrir(m.atividade))}
                accessibilityRole="button"
                accessibilityLabel={p.descricao}
                style={[
                  st.marcador,
                  { left: (p.x / 100) * largura - 60, top: (p.y / 100) * altura - tamanho - 8, zIndex: agora ? 3 : 2 },
                ]}
                hitSlop={4}
              >
                <View
                  style={[
                    st.bolha,
                    { width: tamanho, height: tamanho, borderRadius: tamanho * 0.3 },
                    escuro && st.bolhaEscura,
                    m.tipo === 'atividade' && m.prioritaria && st.bolhaAgora,
                    m.tipo === 'grupo' && st.bolhaGrupo,
                    hora ? st.bolhaHora : null,
                  ]}
                >
                  <IconeDaTarefa
                    icone={m.tipo === 'grupo' ? m.atividades[0]!.tarefa.icone : m.atividade.tarefa.icone}
                    tamanho={tamanho * 0.62}
                  />
                  {m.tipo === 'grupo' && (
                    <View style={[st.selo, { backgroundColor: t.cor.primaria }]}>
                      <Text style={st.seloTexto}>{m.atividades.length}</Text>
                    </View>
                  )}
                  {atividade?.execucao.status === 'confirmada' && (
                    <View style={[st.selo, { backgroundColor: t.cor.sucesso }]}>
                      <Text style={st.seloTexto}>✓</Text>
                    </View>
                  )}
                  {atividade?.execucao.status === 'aguardando' && (
                    <View style={[st.selo, { backgroundColor: t.cor.aguardando }]}>
                      <Text style={st.seloTexto}>…</Text>
                    </View>
                  )}
                  {hora && (
                    <View style={st.horaFaixa} pointerEvents="none">
                      <View style={st.hora}>
                        <Text style={st.horaTexto} numberOfLines={1}>
                          {hora}
                        </Text>
                      </View>
                    </View>
                  )}
                </View>
                <View
                  style={[
                    st.ponta,
                    escuro && st.pontaEscura,
                    m.tipo === 'atividade' && m.prioritaria && { backgroundColor: '#fff' },
                  ]}
                />
                {/* Rótulo só no destaque e nos grupos, para não poluir o mapa; o leitor de tela sempre lê a descrição */}
                {(agora || m.tipo === 'grupo') && (
                  <View style={[st.rotulo, agora && st.rotuloAgora]}>
                    <Text numberOfLines={1} style={[st.rotuloTexto, agora && { color: t.cor.fundo }]}>
                      {p.rotulo}
                    </Text>
                  </View>
                )}
              </Pressable>
            );
          })}
        </View>
      )}

      <Modal
        visible={!!grupo}
        transparent
        animationType={t.animacoes ? 'slide' : 'none'}
        onRequestClose={() => setGrupo(null)}
      >
        <Pressable style={st.fundoModal} onPress={() => setGrupo(null)} accessibilityLabel="Fechar" />
        <View style={st.gaveta}>
          <View style={st.alca} />
          <Text style={st.gavetaTitulo} accessibilityRole="header">
            {grupo ? NOME_DO_LOCAL[grupo[0]!.tarefa.local] : ''}
          </Text>
          <Text style={st.gavetaSub}>{grupo?.length} tarefas. Faça na ordem que preferir.</Text>
          {grupo?.map((a) => (
            <Pressable
              key={a.execucao.id}
              onPress={() => (setGrupo(null), aoAbrir(a))}
              accessibilityRole="button"
              accessibilityLabel={`${a.tarefa.titulo}, ${a.tarefa.pontos} pontos`}
            >
              <Cartao style={st.itemGrupo}>
                <IconeDaTarefa icone={a.tarefa.icone} tamanho={30} />
                <Text style={st.itemGrupoTitulo}>{a.tarefa.titulo}</Text>
                <Selo
                  texto={horaMarcada(a.tarefa) ?? `★ ${a.tarefa.pontos}`}
                  tom={horaMarcada(a.tarefa) ? 'hora' : 'neutro'}
                />
              </Cartao>
            </Pressable>
          ))}
        </View>
      </Modal>
    </View>
  );
}

const criarEstilos = (t: Tema) =>
  StyleSheet.create({
    area: { flex: 1, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
    marcador: { position: 'absolute', width: 120, alignItems: 'center' },
    bolha: {
      backgroundColor: t.cor.superficie,
      borderWidth: 2,
      borderColor: t.cor.superficie,
      alignItems: 'center',
      justifyContent: 'center',
      shadowColor: '#141832',
      shadowOpacity: 0.28,
      shadowRadius: 8,
      shadowOffset: { width: 0, height: 4 },
      elevation: 5,
    },
    bolhaEscura: { backgroundColor: '#FFF6E5', borderColor: '#FFD98A' },
    bolhaAgora: { backgroundColor: t.cor.destaque, borderColor: '#fff', borderWidth: 3 },
    bolhaGrupo: { borderStyle: 'dashed', borderColor: t.cor.primaria },
    bolhaHora: { borderStyle: 'dashed', borderColor: t.cor.horaMarcada },
    ponta: {
      width: 12,
      height: 12,
      backgroundColor: t.cor.superficie,
      transform: [{ rotate: '45deg' }],
      marginTop: -7,
    },
    pontaEscura: { backgroundColor: '#FFD98A' },
    rotulo: {
      marginTop: 4,
      backgroundColor: t.cor.superficie,
      paddingHorizontal: 8,
      paddingVertical: 2,
      borderRadius: 8,
      maxWidth: 120,
    },
    rotuloAgora: { backgroundColor: t.cor.texto },
    rotuloTexto: { fontSize: 12, fontWeight: '800', color: t.cor.texto },
    selo: {
      position: 'absolute',
      top: -8,
      right: -10,
      minWidth: 22,
      height: 22,
      borderRadius: 11,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 2,
      borderColor: '#fff',
      paddingHorizontal: 4,
    },
    seloTexto: { color: '#fff', fontSize: 12, fontWeight: '800' },
    // faixa mais larga que a bolha, para o horário nunca quebrar linha
    horaFaixa: { position: 'absolute', top: -12, left: -20, right: -20, alignItems: 'center' },
    hora: {
      backgroundColor: t.cor.horaMarcada,
      borderRadius: 999,
      paddingHorizontal: 7,
      minWidth: 44,
      alignItems: 'center',
    },
    horaTexto: { color: '#fff', fontSize: 11, fontWeight: '800' },
    fundoModal: { flex: 1, backgroundColor: 'rgba(12,16,36,.5)' },
    gaveta: {
      backgroundColor: t.cor.superficie,
      borderTopLeftRadius: 28,
      borderTopRightRadius: 28,
      padding: 20,
      paddingBottom: 36,
      gap: 8,
    },
    alca: { width: 44, height: 5, borderRadius: 3, backgroundColor: t.cor.linha, alignSelf: 'center', marginBottom: 6 },
    gavetaTitulo: { fontSize: 22, fontWeight: '800', color: t.cor.texto },
    gavetaSub: { fontSize: 15, color: t.cor.textoSuave, marginBottom: 6 },
    itemGrupo: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 64 },
    itemGrupoTitulo: { flex: 1, fontSize: 16, fontWeight: '800', color: t.cor.texto },
  });
