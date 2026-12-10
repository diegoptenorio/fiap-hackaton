import { useEffect, useState, type ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { Session } from '@supabase/supabase-js';
import { salvarCrianca } from '@rumo/application';
import { ErroDeDominio } from '@rumo/domain';
import { uuidV4 } from '@rumo/infra';
import {
  aceitarConvite,
  criarFamilia,
  dependenciasSupabase,
  entrarNaFamiliaDeExemplo,
  meusConvites,
  mensagemDeEntrada,
  minhaFamilia,
  type ConviteRecebido,
} from '@rumo/infra/supabase';
import { CORES_DE_PERFIL } from '../constantes';
import { supabase } from '../estado/supabase';
import { Avatar, Botao, Carregando } from '../ui/componentes';
import { t } from '../ui/tema';

const mensagem = (e: unknown) =>
  e instanceof ErroDeDominio ? e.message : mensagemDeEntrada(e instanceof Error ? e.message : String(e));

/**
 * Entrada do responsável com Supabase (RN-02) e primeiro acesso (RN-08):
 * criar a família com o primeiro filho, aceitar um convite (RN-05) ou usar a família de exemplo.
 */
export function Entrada({ aoEntrarNaFamilia }: { aoEntrarNaFamilia: () => Promise<void> }) {
  const [sessao, setSessao] = useState<Session | null | undefined>(undefined);
  useEffect(() => {
    const db = supabase();
    db.auth.getSession().then(({ data }) => setSessao(data.session));
    const { data } = db.auth.onAuthStateChange((_e, s) => setSessao(s));
    return () => data.subscription.unsubscribe();
  }, []);

  if (sessao === undefined) return <Carregando />;
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: t.cor.fundo }}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={st.conteudo} keyboardShouldPersistTaps="handled">
          <View style={st.logo}>
            <View style={st.logoIcone}>
              <Text style={{ color: '#fff', fontSize: 20 }}>🧭</Text>
            </View>
            <Text style={st.logoTexto}>Rumo</Text>
          </View>
          {sessao ? <PrimeiroAcesso sessao={sessao} aoEntrarNaFamilia={aoEntrarNaFamilia} /> : <Conta />}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function Conta() {
  const [criando, setCriando] = useState(false);
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);

  const enviar = async () => {
    setErro(null);
    setEnviando(true);
    const db = supabase();
    const r = criando
      ? await db.auth.signUp({ email: email.trim(), password: senha, options: { data: { nome: nome.trim() } } })
      : await db.auth.signInWithPassword({ email: email.trim(), password: senha });
    setEnviando(false);
    if (r.error) setErro(mensagemDeEntrada(r.error.message));
    else if (criando && !r.data.session)
      setErro('Conta criada. Confirme o e-mail para entrar (ou desligue "Confirm email" no Supabase).');
  };

  return (
    <View style={st.cartao}>
      <Text style={st.titulo} accessibilityRole="header">
        {criando ? 'Criar conta do responsável' : 'Entrar como responsável'}
      </Text>
      <Text style={st.suave}>
        {criando
          ? 'Depois você cria a família e adiciona os filhos.'
          : 'Os filhos usam o app no aparelho da família, sem senha.'}
      </Text>
      {criando && (
        <Campo rotulo="Seu nome">
          <TextInput
            value={nome}
            onChangeText={setNome}
            style={st.entrada}
            autoComplete="name"
            accessibilityLabel="Seu nome"
          />
        </Campo>
      )}
      <Campo rotulo="E-mail">
        <TextInput
          value={email}
          onChangeText={setEmail}
          style={st.entrada}
          autoCapitalize="none"
          keyboardType="email-address"
          autoComplete="email"
          accessibilityLabel="E-mail"
        />
      </Campo>
      <Campo rotulo={criando ? 'Senha (pelo menos 6 caracteres)' : 'Senha'}>
        <TextInput
          value={senha}
          onChangeText={setSenha}
          style={st.entrada}
          secureTextEntry
          autoComplete={criando ? 'new-password' : 'current-password'}
          accessibilityLabel="Senha"
        />
      </Campo>
      {erro && (
        <Text style={st.erro} accessibilityRole="alert">
          {erro}
        </Text>
      )}
      <Botao
        titulo={enviando ? 'Aguarde…' : criando ? 'Criar conta' : 'Entrar'}
        desativado={enviando || !email || !senha}
        aoTocar={() => void enviar()}
      />
      <Link
        texto={criando ? 'Já tenho conta: entrar' : 'Primeira vez? Criar conta'}
        aoTocar={() => (setErro(null), setCriando(!criando))}
      />
    </View>
  );
}

function PrimeiroAcesso({ sessao, aoEntrarNaFamilia }: { sessao: Session; aoEntrarNaFamilia: () => Promise<void> }) {
  const nomeDaConta = String(sessao.user.user_metadata?.nome ?? '').trim();
  const sobrenome = nomeDaConta.split(' ').slice(1).join(' ');
  const [nome, setNome] = useState(nomeDaConta);
  const [familia, setFamilia] = useState(sobrenome ? `Família ${sobrenome}` : '');
  const [filho, setFilho] = useState('');
  const [convites, setConvites] = useState<ConviteRecebido[]>([]);
  const [erro, setErro] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    meusConvites(supabase())
      .then(setConvites)
      .catch(() => setConvites([]));
  }, []);

  const fazer = async (acao: () => Promise<unknown>) => {
    setErro(null);
    setEnviando(true);
    try {
      await acao();
      await aoEntrarNaFamilia();
    } catch (e) {
      setErro(mensagem(e));
    } finally {
      setEnviando(false);
    }
  };

  const criar = () =>
    fazer(async () => {
      if (!nome.trim() || !familia.trim() || !filho.trim())
        throw new Error('Preencha seu nome, o nome da família e o do primeiro filho.');
      const db = supabase();
      const familiaId = await criarFamilia(db, familia.trim(), nome.trim());
      const eu = await minhaFamilia(db);
      await salvarCrianca(dependenciasSupabase(db))(
        { id: uuidV4(), familiaId, nome: filho, cor: CORES_DE_PERFIL[0]! },
        eu?.responsavel.id ?? 'primeiro-acesso',
      );
    });

  return (
    <View style={st.cartao}>
      <Text style={st.titulo} accessibilityRole="header">
        Primeiro acesso
      </Text>
      <Text style={st.suave}>Conta: {sessao.user.email}</Text>
      <Campo rotulo="Seu nome">
        <TextInput value={nome} onChangeText={setNome} style={st.entrada} accessibilityLabel="Seu nome" />
      </Campo>

      {convites.length > 0 && (
        <Campo rotulo="Convites para você">
          {convites.map((c) => (
            <Botao
              key={c.id}
              titulo={`Entrar na ${c.nomeDaFamilia}`}
              variante="sucesso"
              desativado={enviando}
              aoTocar={() => void fazer(() => aceitarConvite(supabase(), c.id, nome.trim() || 'Responsável'))}
            />
          ))}
        </Campo>
      )}

      <Text style={st.subtitulo}>Criar a família</Text>
      <Campo rotulo="Nome da família">
        <TextInput
          value={familia}
          onChangeText={setFamilia}
          placeholder="Família Souza"
          style={st.entrada}
          accessibilityLabel="Nome da família"
        />
      </Campo>
      <Campo rotulo="Primeiro filho">
        <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
          <Avatar nome={filho || '?'} cor={CORES_DE_PERFIL[0]!} tamanho={44} />
          <TextInput
            value={filho}
            onChangeText={setFilho}
            placeholder="Nome"
            style={[st.entrada, { flex: 1 }]}
            accessibilityLabel="Nome do primeiro filho"
          />
        </View>
      </Campo>
      {erro && (
        <Text style={st.erro} accessibilityRole="alert">
          {erro}
        </Text>
      )}
      <Botao titulo="Criar família" desativado={enviando} aoTocar={() => void criar()} />
      <Text style={st.suave}>
        Depois, em Família, você completa o perfil, adiciona outros filhos e convida outro responsável.
      </Text>
      <Link texto="Usar a família de exemplo" aoTocar={() => void fazer(() => entrarNaFamiliaDeExemplo(supabase()))} />
      <Link texto="Sair da conta" aoTocar={() => void supabase().auth.signOut()} />
    </View>
  );
}

function Campo({ rotulo, children }: { rotulo: string; children: ReactNode }) {
  return (
    <View style={{ gap: 6 }}>
      <Text style={st.rotulo}>{rotulo}</Text>
      {children}
    </View>
  );
}

function Link({ texto, aoTocar }: { texto: string; aoTocar: () => void }) {
  return (
    <Pressable onPress={aoTocar} accessibilityRole="button" style={st.link}>
      <Text style={st.linkTexto}>{texto}</Text>
    </Pressable>
  );
}

const st = StyleSheet.create({
  conteudo: { padding: 20, gap: 24, flexGrow: 1, justifyContent: 'center' },
  logo: { flexDirection: 'row', alignItems: 'center', gap: 10, justifyContent: 'center' },
  logoIcone: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: t.cor.primaria,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoTexto: { fontSize: 30, fontWeight: '800', color: t.cor.texto },
  cartao: { backgroundColor: t.cor.superficie, borderRadius: 24, padding: 20, gap: 14, elevation: 2 },
  titulo: { fontSize: 24, fontWeight: '800', color: t.cor.texto },
  subtitulo: { fontSize: 17, fontWeight: '800', color: t.cor.texto, marginTop: 6 },
  suave: { fontSize: 15, color: t.cor.textoSuave },
  rotulo: { fontSize: 14, fontWeight: '800', color: t.cor.texto },
  entrada: {
    minHeight: 52,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: t.cor.linha,
    backgroundColor: t.cor.fundo,
    paddingHorizontal: 14,
    fontSize: 16,
    color: t.cor.texto,
  },
  erro: { color: '#B4233F', fontWeight: '700', fontSize: 15 },
  link: { minHeight: t.toque.minimo, alignItems: 'center', justifyContent: 'center' },
  linkTexto: { color: t.cor.primaria, fontWeight: '800', fontSize: 15 },
});
