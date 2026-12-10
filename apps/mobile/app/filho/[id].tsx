import Ionicons from '@expo/vector-icons/Ionicons';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState, type ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { carregarPreferencias, salvarAcessibilidade, salvarCrianca } from '@rumo/application';
import { ErroDeDominio, type NivelDeTexto, type Preferencias } from '@rumo/domain';
import { useApp } from '../../src/estado/contexto';
import { useDados } from '../../src/estado/usar-dados';
import { CORES_DE_PERFIL, FAMILIA_ID, RESPONSAVEL_ATUAL, TEXTO_DAS_PREFERENCIAS as TX } from '../../src/constantes';
import { Avatar, Botao, Cartao, Opcao, Tela, Carga } from '../../src/ui/componentes';
import { t } from '../../src/ui/tema';

/** Perfil do filho (RN-03, RN-25) e preferências de acessibilidade (RN-40 a RN-44). "novo" cadastra um filho. */
export default function Filho() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const novo = id === 'novo';
  const { deps, atualizar, executar } = useApp();
  const {
    dados,
    erro: erroDeCarga,
    carregando,
    recarregar,
  } = useDados(
    async (d) =>
      novo
        ? { crianca: null, preferencias: null }
        : { crianca: await d.criancas.porId(id), preferencias: await carregarPreferencias(d)(id) },
    [id],
  );
  const [f, setF] = useState({ nome: '', nascimento: '', turma: '', escola: '', cor: CORES_DE_PERFIL[0]! });
  const [erro, setErro] = useState<string | null>(null);
  const [salvo, setSalvo] = useState(false);

  useEffect(() => {
    const c = dados?.crianca;
    if (c)
      setF({ nome: c.nome, nascimento: c.nascimento ?? '', turma: c.turma ?? '', escola: c.escola ?? '', cor: c.cor });
  }, [dados?.crianca]);

  const salvar = async () => {
    try {
      setErro(null);
      await salvarCrianca(deps)(
        {
          id: novo ? deps.ids.novo() : id,
          familiaId: FAMILIA_ID,
          nome: f.nome,
          cor: f.cor,
          nascimento: f.nascimento,
          turma: f.turma,
          escola: f.escola,
        },
        RESPONSAVEL_ATUAL.id,
      );
      atualizar();
      if (novo) router.back();
      else setSalvo(true);
    } catch (e) {
      setErro(e instanceof ErroDeDominio ? e.message : 'Não foi possível salvar agora. Tente de novo.');
    }
  };

  const ajustar = (m: Partial<Omit<Preferencias, 'temaDoMapa'>>) =>
    executar(async () => {
      await salvarAcessibilidade(deps)(id, m);
      atualizar();
    });

  if (!dados)
    return (
      <Tela>
        <Carga erro={erroDeCarga} carregando={carregando} aoTentar={recarregar} />
      </Tela>
    );
  const p = dados.preferencias;

  return (
    <Tela>
      <View style={st.topo}>
        <Pressable
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="Voltar"
          style={st.voltar}
        >
          <Ionicons name="chevron-back" size={22} color={t.cor.texto} />
        </Pressable>
        <Text style={st.titulo} accessibilityRole="header" numberOfLines={1}>
          {novo ? 'Adicionar filho' : f.nome || 'Filho'}
        </Text>
      </View>
      <ScrollView contentContainerStyle={st.conteudo} keyboardShouldPersistTaps="handled">
        <Text style={st.secao} accessibilityRole="header">
          Perfil
        </Text>
        <Campo rotulo="Nome">
          <TextInput
            value={f.nome}
            onChangeText={(nome) => (setSalvo(false), setF({ ...f, nome }))}
            style={st.entrada}
            accessibilityLabel="Nome"
            placeholder="Ex.: Bia"
          />
        </Campo>
        <Campo rotulo="Nascimento" dica="AAAA-MM-DD">
          <TextInput
            value={f.nascimento}
            onChangeText={(nascimento) => (setSalvo(false), setF({ ...f, nascimento }))}
            style={st.entrada}
            accessibilityLabel="Data de nascimento"
            placeholder="2017-03-10"
            keyboardType="numbers-and-punctuation"
          />
        </Campo>
        <Campo rotulo="Escola e turma" dica="opcional">
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <TextInput
              value={f.escola}
              onChangeText={(escola) => (setSalvo(false), setF({ ...f, escola }))}
              style={[st.entrada, { flex: 1 }]}
              accessibilityLabel="Escola"
              placeholder="FIAP School"
            />
            <TextInput
              value={f.turma}
              onChangeText={(turma) => (setSalvo(false), setF({ ...f, turma }))}
              style={[st.entrada, { flex: 1 }]}
              accessibilityLabel="Turma"
              placeholder="5º ano B"
            />
          </View>
        </Campo>
        <Campo rotulo="Cor do perfil">
          <View style={st.cores}>
            {CORES_DE_PERFIL.map((cor) => (
              <Pressable
                key={cor}
                onPress={() => (setSalvo(false), setF({ ...f, cor }))}
                accessibilityRole="radio"
                accessibilityState={{ checked: f.cor === cor }}
                accessibilityLabel={`Cor ${cor}`}
              >
                <View style={[st.cor, f.cor === cor && st.corSel]}>
                  <Avatar nome={f.nome || '?'} cor={cor} tamanho={40} />
                </View>
              </Pressable>
            ))}
          </View>
        </Campo>
        {erro && (
          <Text style={st.erro} accessibilityRole="alert">
            {erro}
          </Text>
        )}
        <Botao
          titulo={salvo ? 'Perfil salvo ✓' : novo ? 'Adicionar filho' : 'Salvar perfil'}
          variante={salvo ? 'sucesso' : 'primario'}
          aoTocar={salvar}
        />

        {p && (
          <>
            <Text style={[st.secao, { marginTop: 16 }]} accessibilityRole="header">
              Acessibilidade
            </Text>
            <Text style={st.sub}>
              Vale na hora, no celular e na web. O tema do mapa é escolha de {f.nome || 'cada filho'}.
            </Text>
            <Campo rotulo={TX.nivelDeTexto.titulo} dica={TX.nivelDeTexto.dica}>
              <View style={st.opcoes}>
                {([1, 2, 3, 4] as NivelDeTexto[]).map((n) => (
                  <Pressable
                    key={n}
                    onPress={() => ajustar({ nivelDeTexto: n })}
                    accessibilityRole="radio"
                    accessibilityState={{ checked: p.nivelDeTexto === n }}
                    accessibilityLabel={`Tamanho ${n} de 4`}
                    style={[st.tamanho, p.nivelDeTexto === n && st.tamanhoSel]}
                  >
                    <Text
                      style={{
                        fontSize: 13 + n * 4,
                        fontWeight: '800',
                        color: p.nivelDeTexto === n ? t.cor.primaria : t.cor.texto,
                      }}
                    >
                      A
                    </Text>
                  </Pressable>
                ))}
              </View>
            </Campo>
            <Par
              rotulo={TX.altoContraste.titulo}
              nao={TX.altoContraste.nao}
              sim={TX.altoContraste.sim}
              valor={p.altoContraste}
              aoMudar={(v) => ajustar({ altoContraste: v })}
            />
            <Par
              rotulo={TX.temaEscuro.titulo}
              nao={TX.temaEscuro.nao}
              sim={TX.temaEscuro.sim}
              valor={p.temaEscuro}
              aoMudar={(v) => ajustar({ temaEscuro: v })}
            />
            <Par
              rotulo={TX.leituraFacilitada.titulo}
              nao={TX.leituraFacilitada.nao}
              sim={TX.leituraFacilitada.sim}
              valor={p.leituraFacilitada}
              aoMudar={(v) => ajustar({ leituraFacilitada: v })}
            />
            <Par
              rotulo={TX.modoSimples.titulo}
              nao={TX.modoSimples.nao}
              sim={TX.modoSimples.sim}
              valor={p.modoSimples}
              aoMudar={(v) => ajustar({ modoSimples: v })}
            />
            <Interruptor
              titulo={TX.movimentoReduzido.titulo}
              dica={TX.movimentoReduzido.dica}
              valor={p.movimentoReduzido}
              aoMudar={(v) => ajustar({ movimentoReduzido: v })}
            />
            <Interruptor
              titulo={TX.sons.titulo}
              dica={TX.sons.dica}
              valor={p.sons}
              aoMudar={(v) => ajustar({ sons: v })}
            />
          </>
        )}
      </ScrollView>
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

function Par({
  rotulo,
  nao,
  sim,
  valor,
  aoMudar,
}: {
  rotulo: string;
  nao: string;
  sim: string;
  valor: boolean;
  aoMudar: (v: boolean) => void;
}) {
  return (
    <Campo rotulo={rotulo}>
      <View style={st.opcoes}>
        <Opcao titulo={nao} selecionada={!valor} aoTocar={() => aoMudar(false)} />
        <Opcao titulo={sim} selecionada={valor} aoTocar={() => aoMudar(true)} />
      </View>
    </Campo>
  );
}

function Interruptor({
  titulo,
  dica,
  valor,
  aoMudar,
}: {
  titulo: string;
  dica: string;
  valor: boolean;
  aoMudar: (v: boolean) => void;
}) {
  return (
    <Cartao style={st.linhaSwitch}>
      <View style={{ flex: 1 }}>
        <Text style={st.rotulo}>{titulo}</Text>
        <Text style={st.sub}>{dica}</Text>
      </View>
      <Switch value={valor} onValueChange={aoMudar} accessibilityLabel={titulo} />
    </Cartao>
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
  titulo: { flex: 1, fontSize: 20, fontWeight: '800', color: t.cor.texto },
  conteudo: { padding: 16, gap: 14, paddingBottom: 40 },
  secao: { fontSize: 17, fontWeight: '800', color: t.cor.texto },
  sub: { fontSize: 13, color: t.cor.textoSuave },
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
  cores: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  cor: { padding: 3, borderRadius: 16, borderWidth: 3, borderColor: 'transparent' },
  corSel: { borderColor: t.cor.texto },
  opcoes: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tamanho: {
    width: 56,
    height: 52,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: t.cor.linha,
    backgroundColor: t.cor.superficie,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tamanhoSel: { borderColor: t.cor.primaria, backgroundColor: '#EEF2FD' },
  linhaSwitch: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  erro: { color: t.cor.perigo, fontWeight: '700', fontSize: 15 },
});
