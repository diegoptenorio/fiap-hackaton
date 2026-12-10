import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState, type ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { excluirTarefa, salvarTarefa } from '@rumo/application';
import {
  ErroDeDominio,
  type Categoria,
  type DiaDaSemana,
  type Local,
  type NivelConfirmacao,
  type Turno,
} from '@rumo/domain';
import { useApp } from '../src/estado/contexto';
import { useDados } from '../src/estado/usar-dados';
import {
  alternarDia,
  dadosDoFormulario,
  DIAS_CURTOS,
  DIAS_POR_EXTENSO,
  formularioDaTarefa,
  formularioVazio,
  type FormularioDeTarefa,
  FAMILIA_ID,
  ICONES_DE_TAREFA,
  ajustarDuracao,
  NOME_DO_ICONE,
  chaveDoIcone,
  NOME_DA_CATEGORIA,
  NOME_DO_LOCAL,
  NOME_DO_NIVEL,
  NOME_DO_TURNO,
  RESPONSAVEL_ATUAL,
} from '../src/constantes';
import { Botao, Opcao, Tela, Carga } from '../src/ui/componentes';
import { t } from '../src/ui/tema';
import { IconeDaTarefa } from '../src/ui/icone';

/** Criar e editar tarefa (RN-22, RN-28, RN-12, RN-10b). */
export default function EditarTarefa() {
  const params = useLocalSearchParams<{ id?: string; criancaId?: string }>();
  const { deps, atualizar, executar } = useApp();
  const {
    dados,
    erro: erroDeCarga,
    carregando,
    recarregar,
  } = useDados(
    async (d) => ({
      tarefa: params.id ? await d.tarefas.porId(params.id) : null,
      criancas: await d.criancas.daFamilia(FAMILIA_ID),
    }),
    [params.id],
  );
  const [f, setF] = useState<FormularioDeTarefa | null>(null);
  const [novaEtapa, setNovaEtapa] = useState('');
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    if (dados && !f)
      setF(
        dados.tarefa
          ? formularioDaTarefa(dados.tarefa)
          : formularioVazio(params.criancaId ?? dados.criancas[0]?.id ?? ''),
      );
  }, [dados, f, params.criancaId]);

  if (!dados || !f)
    return (
      <Tela>
        <Carga erro={erroDeCarga} carregando={carregando} aoTentar={recarregar} />
      </Tela>
    );
  const muda = (parcial: Partial<FormularioDeTarefa>) => setF({ ...f, ...parcial });
  const editando = !!dados.tarefa;

  const salvar = async () => {
    try {
      setErro(null);
      await salvarTarefa(deps)(
        dadosDoFormulario(f, { id: dados.tarefa?.id ?? deps.ids.novo(), familiaId: FAMILIA_ID }),
        RESPONSAVEL_ATUAL.id,
      );
      atualizar();
      router.back();
    } catch (e) {
      setErro(e instanceof ErroDeDominio ? e.message : 'Não foi possível salvar. Tente de novo.');
    }
  };

  const excluir = () =>
    executar(async () => {
      if (!dados.tarefa) return;
      await excluirTarefa(deps)({ tarefaId: dados.tarefa.id, responsavelId: RESPONSAVEL_ATUAL.id });
      atualizar();
      router.back();
    });

  return (
    <Tela>
      <View style={st.topo}>
        <Pressable
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="Voltar"
          style={st.voltar}
        >
          <Text style={{ fontSize: 22, color: t.cor.texto }}>‹</Text>
        </Pressable>
        <Text style={st.titulo} accessibilityRole="header">
          {editando ? 'Editar tarefa' : 'Nova tarefa'}
        </Text>
      </View>

      <ScrollView contentContainerStyle={st.conteudo} keyboardShouldPersistTaps="handled">
        <Campo rotulo="Título">
          <TextInput
            value={f.titulo}
            onChangeText={(titulo) => muda({ titulo })}
            placeholder="Ex.: Lição de casa"
            style={st.entrada}
            accessibilityLabel="Título da tarefa"
          />
        </Campo>

        <Campo rotulo="Ícone">
          <View style={st.opcoes}>
            {ICONES_DE_TAREFA.map((i) => (
              <Opcao
                key={i}
                titulo={NOME_DO_ICONE[chaveDoIcone(i)!]}
                icone={<IconeDaTarefa icone={i} tamanho={32} />}
                quadrada
                selecionada={f.icone === i}
                aoTocar={() => muda({ icone: i })}
              />
            ))}
          </View>
        </Campo>

        <Campo rotulo="Para quem">
          <View style={st.opcoes}>
            {dados.criancas.map((c) => (
              <Opcao
                key={c.id}
                titulo={c.nome}
                selecionada={f.criancaId === c.id}
                aoTocar={() => muda({ criancaId: c.id })}
              />
            ))}
          </View>
        </Campo>

        <Campo rotulo="Categoria" dica="alimenta a habilidade">
          <View style={st.opcoes}>
            {(Object.keys(NOME_DA_CATEGORIA) as Categoria[]).map((c) => (
              <Opcao
                key={c}
                titulo={NOME_DA_CATEGORIA[c]}
                selecionada={f.categoria === c}
                aoTocar={() => muda({ categoria: c })}
              />
            ))}
          </View>
        </Campo>

        <Campo rotulo="Local no mapa">
          <View style={st.opcoes}>
            {(Object.keys(NOME_DO_LOCAL) as Local[]).map((l) => (
              <Opcao key={l} titulo={NOME_DO_LOCAL[l]} selecionada={f.local === l} aoTocar={() => muda({ local: l })} />
            ))}
          </View>
        </Campo>

        <Campo rotulo="Etapas" dica="opcional">
          {f.etapas.map((e, i) => (
            <View key={i} style={st.etapa}>
              <Text style={st.etapaNum}>{i + 1}</Text>
              <Text style={{ flex: 1, fontSize: 15, color: t.cor.texto }}>{e}</Text>
              <Pressable
                onPress={() => muda({ etapas: f.etapas.filter((_, j) => j !== i) })}
                accessibilityRole="button"
                accessibilityLabel={`Remover etapa ${e}`}
                style={st.remover}
              >
                <Text style={{ fontSize: 18, color: t.cor.textoSuave }}>✕</Text>
              </Pressable>
            </View>
          ))}
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <TextInput
              value={novaEtapa}
              onChangeText={setNovaEtapa}
              placeholder="Nova etapa"
              style={[st.entrada, { flex: 1 }]}
              accessibilityLabel="Nova etapa"
              onSubmitEditing={() =>
                novaEtapa.trim() && (muda({ etapas: [...f.etapas, novaEtapa.trim()] }), setNovaEtapa(''))
              }
            />
            <Botao
              titulo="Adicionar"
              variante="secundario"
              compacto
              aoTocar={() => novaEtapa.trim() && (muda({ etapas: [...f.etapas, novaEtapa.trim()] }), setNovaEtapa(''))}
            />
          </View>
        </Campo>

        <Campo rotulo="Repetir">
          <View style={st.dias}>
            {DIAS_CURTOS.map((d, i) => {
              const dia = i as DiaDaSemana;
              const sel = f.recorrencia.includes(dia);
              return (
                <Pressable
                  key={i}
                  onPress={() => muda({ recorrencia: alternarDia(f.recorrencia, dia) })}
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: sel }}
                  accessibilityLabel={DIAS_POR_EXTENSO[i]}
                  style={[st.dia, sel && st.diaSel]}
                >
                  <Text style={[st.diaTexto, sel && { color: '#fff' }]}>{d}</Text>
                </Pressable>
              );
            })}
          </View>
        </Campo>

        <Campo rotulo="Quando">
          <View style={st.opcoes}>
            {(['manha', 'tarde', 'noite'] as Turno[]).map((tu) => (
              <Opcao
                key={tu}
                titulo={NOME_DO_TURNO[tu]}
                selecionada={f.quando === tu}
                aoTocar={() => muda({ quando: tu })}
              />
            ))}
            <Opcao titulo="Hora marcada" selecionada={f.quando === 'hora'} aoTocar={() => muda({ quando: 'hora' })} />
          </View>
          {f.quando === 'hora' && (
            <TextInput
              value={f.hora}
              onChangeText={(hora) => muda({ hora })}
              placeholder="HH:MM"
              keyboardType="numbers-and-punctuation"
              maxLength={5}
              style={[st.entrada, { marginTop: 8, width: 120 }]}
              accessibilityLabel="Hora marcada, no formato horas e minutos"
            />
          )}
        </Campo>

        <Campo rotulo="Como confirmar">
          {(Object.keys(NOME_DO_NIVEL) as NivelConfirmacao[]).map((n) => {
            const sel = f.nivelConfirmacao === n;
            return (
              <Pressable
                key={n}
                onPress={() => muda({ nivelConfirmacao: n })}
                accessibilityRole="radio"
                accessibilityState={{ checked: sel }}
                style={[st.nivel, sel && st.nivelSel]}
              >
                <View style={[st.radio, sel && st.radioSel]} />
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 15, fontWeight: '800', color: t.cor.texto }}>{NOME_DO_NIVEL[n].titulo}</Text>
                  <Text style={{ fontSize: 13, color: t.cor.textoSuave }}>{NOME_DO_NIVEL[n].descricao}</Text>
                </View>
              </Pressable>
            );
          })}
        </Campo>

        <Campo rotulo="Pontos">
          <View style={st.stepper}>
            <Pressable
              onPress={() => muda({ pontos: Math.max(0, f.pontos - 5) })}
              accessibilityRole="button"
              accessibilityLabel="Menos 5 pontos"
              style={st.stepBotao}
            >
              <Text style={st.stepSinal}>−</Text>
            </Pressable>
            <Text style={st.stepValor} accessibilityLiveRegion="polite">
              ★ {f.pontos}
            </Text>
            <Pressable
              onPress={() => muda({ pontos: Math.min(500, f.pontos + 5) })}
              accessibilityRole="button"
              accessibilityLabel="Mais 5 pontos"
              style={st.stepBotao}
            >
              <Text style={st.stepSinal}>+</Text>
            </Pressable>
          </View>
        </Campo>

        <Campo rotulo="Tempo estimado">
          <View style={st.stepper}>
            <Pressable
              onPress={() => muda({ duracao: ajustarDuracao(f.duracao, -1) })}
              accessibilityRole="button"
              accessibilityLabel="Menos tempo"
              style={st.stepBotao}
            >
              <Text style={st.stepSinal}>−</Text>
            </Pressable>
            <Text style={st.stepValor} accessibilityLiveRegion="polite">
              {f.duracao} min
            </Text>
            <Pressable
              onPress={() => muda({ duracao: ajustarDuracao(f.duracao, 1) })}
              accessibilityRole="button"
              accessibilityLabel="Mais tempo"
              style={st.stepBotao}
            >
              <Text style={st.stepSinal}>+</Text>
            </Pressable>
          </View>
        </Campo>

        <View style={st.linhaSwitch}>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 15, fontWeight: '800', color: t.cor.texto }}>Eu escolho</Text>
            <Text style={{ fontSize: 13, color: t.cor.textoSuave }}>Deixar escolher a ordem ou 1 entre 3 opções</Text>
          </View>
          <Switch
            value={f.euEscolho !== 'nao'}
            onValueChange={(v) => muda({ euEscolho: v ? 'ordem' : 'nao' })}
            accessibilityLabel="Eu escolho"
            trackColor={{ true: t.cor.sucesso, false: t.cor.linha }}
          />
        </View>
        {f.euEscolho !== 'nao' && (
          <View style={{ gap: 8 }}>
            <View style={st.opcoes}>
              <Opcao
                titulo="Ordem livre"
                selecionada={f.euEscolho === 'ordem'}
                aoTocar={() => muda({ euEscolho: 'ordem' })}
              />
              <Opcao
                titulo="1 de 3 opções"
                selecionada={f.euEscolho === 'opcoes'}
                aoTocar={() => muda({ euEscolho: 'opcoes' })}
              />
            </View>
            {f.euEscolho === 'opcoes' &&
              f.opcoes.map((o, i) => (
                <TextInput
                  key={i}
                  value={o}
                  onChangeText={(v) => {
                    const opcoes = [...f.opcoes] as FormularioDeTarefa['opcoes'];
                    opcoes[i] = v;
                    muda({ opcoes });
                  }}
                  placeholder={`Opção ${i + 1}`}
                  style={st.entrada}
                  accessibilityLabel={`Opção ${i + 1}`}
                />
              ))}
          </View>
        )}

        {erro && (
          <Text style={st.erro} accessibilityRole="alert">
            {erro}
          </Text>
        )}
        {editando && <Botao titulo="Excluir tarefa" variante="contorno" aoTocar={excluir} />}
      </ScrollView>

      <View style={st.rodape}>
        <Botao titulo="Salvar tarefa" aoTocar={salvar} />
      </View>
    </Tela>
  );
}

function Campo({ rotulo, dica, children }: { rotulo: string; dica?: string; children: ReactNode }) {
  return (
    <View style={{ gap: 6 }}>
      <Text style={st.rotulo}>
        {rotulo}
        {dica ? <Text style={st.dica}> · {dica}</Text> : null}
      </Text>
      {children}
    </View>
  );
}

const st = StyleSheet.create({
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
  conteudo: { padding: 16, gap: 18, paddingBottom: 32 },
  rotulo: { fontSize: 14, fontWeight: '800', color: t.cor.texto },
  dica: { fontWeight: '400', color: t.cor.textoSuave },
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
  etapa: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 46,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: t.cor.linha,
    backgroundColor: t.cor.superficie,
    paddingLeft: 10,
  },
  etapaNum: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: t.cor.superficie2,
    textAlign: 'center',
    lineHeight: 24,
    fontWeight: '800',
    fontSize: 12,
    color: t.cor.texto,
  },
  remover: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  dias: { flexDirection: 'row', gap: 6 },
  dia: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: t.cor.linha,
    backgroundColor: t.cor.superficie,
    alignItems: 'center',
    justifyContent: 'center',
  },
  diaSel: { backgroundColor: t.cor.primaria, borderColor: t.cor.primaria },
  diaTexto: { fontWeight: '800', fontSize: 15, color: t.cor.texto },
  nivel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: t.cor.linha,
    backgroundColor: t.cor.superficie,
  },
  nivelSel: { borderColor: t.cor.primaria },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: t.cor.linha },
  radioSel: { borderWidth: 7, borderColor: t.cor.primaria },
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
    backgroundColor: t.cor.superficie,
    borderRadius: 14,
    padding: 12,
  },
  erro: { color: t.cor.perigo, fontWeight: '700', fontSize: 15 },
  rodape: { padding: 16, borderTopWidth: 1, borderTopColor: t.cor.linha, backgroundColor: t.cor.fundo },
});
