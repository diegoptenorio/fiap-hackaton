import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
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
import { carregarFamilia, convidarResponsavel } from '@rumo/application';
import { ErroDeDominio } from '@rumo/domain';
import { useApp } from '../../src/estado/contexto';
import { useDados } from '../../src/estado/usar-dados';
import { descreverCrianca, FAMILIA_ID, RESPONSAVEL_ATUAL } from '../../src/constantes';
import { Avatar, Aviso, Botao, Cartao, Selo, Tela, Carga } from '../../src/ui/componentes';
import { t } from '../../src/ui/tema';

/** Família (RN-04, RN-05, RN-24, RN-25): filhos, responsáveis, convite e histórico. */
export default function Familia() {
  const { deps, atualizar } = useApp();
  const { dados, erro: erroDeCarga, carregando, recarregar } = useDados((d) => carregarFamilia(d)(FAMILIA_ID));
  const [convidando, setConvidando] = useState(false);
  const [email, setEmail] = useState('');
  const [erro, setErro] = useState<string | null>(null);
  const [aviso, setAviso] = useState<string | null>(null);
  const hoje = new Date();
  if (!dados)
    return (
      <Tela>
        <Carga erro={erroDeCarga} carregando={carregando} aoTentar={recarregar} />
      </Tela>
    );

  const convidar = async () => {
    try {
      setErro(null);
      const c = await convidarResponsavel(deps)({ familiaId: FAMILIA_ID, email, responsavelId: RESPONSAVEL_ATUAL.id });
      setConvidando(false);
      setEmail('');
      setAviso(c.email);
      atualizar();
    } catch (e) {
      setErro(e instanceof ErroDeDominio ? e.message : 'Não foi possível convidar agora. Tente de novo.');
    }
  };

  return (
    <Tela>
      <ScrollView contentContainerStyle={st.conteudo}>
        <Text style={st.titulo} accessibilityRole="header">
          Família
        </Text>

        <Text style={st.secao} accessibilityRole="header">
          Filhos
        </Text>
        {dados.criancas.map((c) => (
          <Pressable
            key={c.id}
            onPress={() => router.push(`/filho/${c.id}`)}
            accessibilityRole="button"
            accessibilityLabel={`${c.nome}, ${descreverCrianca(c, hoje)}. Editar perfil e preferências`}
          >
            <Cartao style={st.linha}>
              <Avatar nome={c.nome} cor={c.cor} tamanho={44} />
              <View style={{ flex: 1 }}>
                <Text style={st.nome}>{c.nome}</Text>
                <Text style={st.sub}>{descreverCrianca(c, hoje) || 'Toque para completar o perfil'}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={t.cor.textoSuave} />
            </Cartao>
          </Pressable>
        ))}
        <Pressable onPress={() => router.push('/filho/novo')} accessibilityRole="button" style={st.acao}>
          <Ionicons name="add" size={20} color={t.cor.primaria} />
          <Text style={st.acaoTexto}>Adicionar filho</Text>
        </Pressable>

        <Text style={st.secao} accessibilityRole="header">
          Responsáveis
        </Text>
        {dados.responsaveis.map((r) => (
          <Cartao key={r.id} style={st.linha}>
            <Avatar nome={r.nome} cor="#B35F8A" tamanho={44} />
            <View style={{ flex: 1 }}>
              <Text style={st.nome}>{r.nome}</Text>
              <Text style={st.sub}>{r.id === RESPONSAVEL_ATUAL.id ? 'Você' : r.email}</Text>
            </View>
          </Cartao>
        ))}
        {dados.convitesPendentes.map((c) => (
          <Cartao key={c.id} style={st.linha}>
            <Avatar nome={c.email} cor="#8A93B0" tamanho={44} />
            <View style={{ flex: 1 }}>
              <Text style={st.nome} numberOfLines={1}>
                {c.email}
              </Text>
              <Text style={st.sub}>Convite enviado · aguardando</Text>
            </View>
            <Selo texto="Pendente" tom="aguardando" />
          </Cartao>
        ))}
        <Pressable onPress={() => (setErro(null), setConvidando(true))} accessibilityRole="button" style={st.acao}>
          <Ionicons name="add" size={20} color={t.cor.primaria} />
          <Text style={st.acaoTexto}>Convidar responsável</Text>
        </Pressable>

        <Text style={st.secao} accessibilityRole="header">
          Mais
        </Text>
        <Pressable onPress={() => router.push('/historico')} accessibilityRole="button">
          <Cartao style={st.linha}>
            <Ionicons name="time-outline" size={26} color={t.cor.primaria} />
            <Text style={[st.nome, { flex: 1 }]}>Histórico de aprovações</Text>
            <Ionicons name="chevron-forward" size={20} color={t.cor.textoSuave} />
          </Cartao>
        </Pressable>
      </ScrollView>

      {aviso && (
        <Aviso
          titulo="Convite enviado"
          detalhe={`${aviso} recebe o link para entrar na família.`}
          aoFechar={() => setAviso(null)}
        />
      )}

      <Modal visible={convidando} transparent animationType="slide" onRequestClose={() => setConvidando(false)}>
        <Pressable style={st.fundoModal} onPress={() => setConvidando(false)} accessibilityLabel="Fechar" />
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={st.gaveta}>
          <Text style={st.gavetaTitulo} accessibilityRole="header">
            Convidar responsável
          </Text>
          <Text style={st.sub}>
            A pessoa recebe um link, cria a própria senha e entra com as mesmas permissões que você.
          </Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="email@exemplo.com"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            style={st.entrada}
            accessibilityLabel="E-mail do responsável"
          />
          {erro && (
            <Text style={st.erro} accessibilityRole="alert">
              {erro}
            </Text>
          )}
          <Botao titulo="Enviar convite" aoTocar={convidar} />
          <Botao titulo="Cancelar" variante="secundario" aoTocar={() => setConvidando(false)} />
        </KeyboardAvoidingView>
      </Modal>
    </Tela>
  );
}

const st = StyleSheet.create({
  conteudo: { padding: 16, gap: 10, paddingBottom: 32 },
  titulo: { fontSize: 26, fontWeight: '800', color: t.cor.texto },
  secao: { fontSize: 15, fontWeight: '800', color: t.cor.texto, marginTop: 10 },
  linha: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  nome: { fontSize: 16, fontWeight: '800', color: t.cor.texto },
  sub: { fontSize: 13, color: t.cor.textoSuave },
  acao: { flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 44, paddingHorizontal: 4 },
  acaoTexto: { color: t.cor.primaria, fontWeight: '800', fontSize: 15 },
  fundoModal: { flex: 1, backgroundColor: 'rgba(12,16,36,.5)' },
  gaveta: {
    backgroundColor: t.cor.superficie,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 20,
    paddingBottom: 36,
    gap: 12,
  },
  gavetaTitulo: { fontSize: 22, fontWeight: '800', color: t.cor.texto },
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
  erro: { color: t.cor.perigo, fontWeight: '700', fontSize: 15 },
});
