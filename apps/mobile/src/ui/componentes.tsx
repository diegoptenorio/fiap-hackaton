import { useEffect, type ReactNode } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { inicial } from '@rumo/domain';
import { useEstilos, useTema, type Tema } from './tema';

export function Tela({ children, style }: { children?: ReactNode; style?: StyleProp<ViewStyle> }) {
  const s = useEstilos(criarEstilos);
  return (
    <SafeAreaView style={[s.tela, style]} edges={['top', 'left', 'right']}>
      {children}
    </SafeAreaView>
  );
}

export function Carregando() {
  const t = useTema();
  const s = useEstilos(criarEstilos);
  return (
    <View style={[s.tela, s.centro]}>
      <ActivityIndicator size="large" color={t.cor.primaria} accessibilityLabel="Carregando" />
    </View>
  );
}

type VarianteBotao = 'primario' | 'secundario' | 'contorno' | 'ajuda' | 'sucesso';

export function Botao({
  titulo,
  aoTocar,
  variante = 'primario',
  desativado,
  icone,
  compacto,
  rotulo,
}: {
  titulo: string;
  aoTocar: () => void;
  variante?: VarianteBotao;
  desativado?: boolean;
  icone?: ReactNode;
  compacto?: boolean;
  rotulo?: string;
}) {
  const s = useEstilos(criarEstilos);
  const t = useTema();
  const v = variantes(t)[variante];
  return (
    <Pressable
      onPress={aoTocar}
      disabled={desativado}
      accessibilityRole="button"
      accessibilityLabel={rotulo ?? titulo}
      accessibilityState={{ disabled: !!desativado }}
      style={({ pressed }) => [
        s.botao,
        compacto && s.botaoCompacto,
        { backgroundColor: v.fundo, borderColor: v.borda },
        pressed && { opacity: 0.85 },
        desativado && { opacity: 0.5 },
      ]}
    >
      {icone}
      <Text style={[s.botaoTexto, compacto && { fontSize: 15 }, { color: v.texto }]}>{titulo}</Text>
    </Pressable>
  );
}

const variantes = (t: Tema): Record<VarianteBotao, { fundo: string; texto: string; borda: string }> => ({
  primario: { fundo: t.cor.primaria, texto: t.cor.sobrePrimaria, borda: t.cor.primaria },
  secundario: { fundo: t.cor.superficie2, texto: t.cor.texto, borda: t.cor.superficie2 },
  contorno: { fundo: 'transparent', texto: t.cor.texto, borda: t.cor.linha },
  ajuda: { fundo: t.tom.aguardando, texto: t.escuro ? t.cor.aguardando : '#7A4A00', borda: t.tom.aguardando },
  sucesso: { fundo: t.tom.sucesso, texto: t.cor.sucesso, borda: t.tom.sucesso },
});

export function Cartao({
  children,
  style,
  destaque,
}: {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  destaque?: boolean;
}) {
  const s = useEstilos(criarEstilos);
  return <View style={[s.cartao, destaque && s.cartaoDestaque, style]}>{children}</View>;
}

export type TomDoSelo = 'neutro' | 'pontos' | 'sucesso' | 'aguardando' | 'hora' | 'escola' | 'primario';

export function Selo({ texto, tom = 'neutro' }: { texto: string; tom?: TomDoSelo }) {
  const s = useEstilos(criarEstilos);
  const t = useTema();
  const c = tonsDoSelo(t)[tom];
  return (
    <View style={[s.selo, { backgroundColor: c.fundo }]}>
      <Text style={[s.seloTexto, { color: c.texto }]}>{texto}</Text>
    </View>
  );
}

const tonsDoSelo = (t: Tema): Record<TomDoSelo, { fundo: string; texto: string }> => ({
  neutro: { fundo: t.cor.superficie2, texto: t.cor.textoSuave },
  pontos: { fundo: t.tom.destaque, texto: t.escuro ? t.cor.destaque : t.cor.sobreDestaque },
  sucesso: { fundo: t.tom.sucesso, texto: t.cor.sucesso },
  aguardando: { fundo: t.tom.aguardando, texto: t.escuro ? t.cor.aguardando : '#8A5300' },
  hora: { fundo: t.tom.hora, texto: t.cor.horaMarcada },
  escola: { fundo: t.tom.escola, texto: t.cor.escola },
  primario: { fundo: t.tom.primaria, texto: t.cor.primaria },
});

export function Avatar({ nome, cor, tamanho = 44 }: { nome: string; cor: string; tamanho?: number }) {
  const s = useEstilos(criarEstilos);
  return (
    <View style={[s.avatar, { width: tamanho, height: tamanho, borderRadius: tamanho * 0.32, backgroundColor: cor }]}>
      <Text style={[s.avatarTexto, { fontSize: tamanho * 0.42 }]}>{inicial(nome)}</Text>
    </View>
  );
}

/** Opção selecionável (chips de formulário e filtros). */
export function Opcao({
  titulo,
  selecionada,
  aoTocar,
  quadrada,
  icone,
}: {
  titulo: string;
  selecionada: boolean;
  aoTocar: () => void;
  quadrada?: boolean;
  /** Desenho no lugar do texto; o título vira só o rótulo acessível. */
  icone?: ReactNode;
}) {
  const t = useTema();
  const s = useEstilos(criarEstilos);
  return (
    <Pressable
      onPress={aoTocar}
      accessibilityRole="button"
      accessibilityState={{ selected: selecionada }}
      accessibilityLabel={titulo}
      style={[s.opcao, quadrada && s.opcaoQuadrada, selecionada && s.opcaoSelecionada]}
    >
      {icone ?? (
        <Text style={[s.opcaoTexto, quadrada && { fontSize: 24 }, selecionada && { color: t.cor.primaria }]}>
          {titulo}
        </Text>
      )}
    </Pressable>
  );
}

/** Aviso temporário com o resultado da ação (UX-03). Some sozinho depois de alguns segundos. */
export function Aviso({
  titulo,
  detalhe,
  acao,
  aoFechar,
  tipo = 'sucesso',
}: {
  titulo: string;
  detalhe?: string;
  acao?: { titulo: string; aoTocar: () => void };
  aoFechar: () => void;
  /** Erro usa ícone de atenção e cor de perigo (UX-03). */
  tipo?: 'sucesso' | 'erro';
}) {
  const t = useTema();
  const s = useEstilos(criarEstilos);
  useEffect(() => {
    const id = setTimeout(aoFechar, 5000);
    return () => clearTimeout(id);
  }, [aoFechar, titulo]);
  return (
    <View style={s.aviso} accessibilityLiveRegion="polite" accessibilityRole="alert">
      <View style={[s.avisoIcone, tipo === 'erro' && { backgroundColor: t.cor.perigo }]}>
        <Text style={{ color: '#fff', fontWeight: '800' }}>{tipo === 'erro' ? '!' : '✓'}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={s.avisoTitulo}>{titulo}</Text>
        {detalhe ? <Text style={s.avisoDetalhe}>{detalhe}</Text> : null}
      </View>
      {acao && (
        <Pressable onPress={acao.aoTocar} accessibilityRole="button" style={s.avisoAcao}>
          <Text style={s.avisoAcaoTexto}>{acao.titulo}</Text>
        </Pressable>
      )}
    </View>
  );
}

export function Vazio({ emoji, titulo, texto }: { emoji: string; titulo: string; texto: string }) {
  const s = useEstilos(criarEstilos);
  return (
    <View style={s.vazio}>
      <View style={s.vazioIcone}>
        <Text style={{ fontSize: 48 }}>{emoji}</Text>
      </View>
      <Text style={s.vazioTitulo}>{titulo}</Text>
      <Text style={s.vazioTexto}>{texto}</Text>
    </View>
  );
}

/**
 * Estado de carga de uma tela (UX-03): carregando, falha com "Tentar de novo",
 * ou "não encontrado" quando terminou sem dados.
 */
export function Carga({
  erro,
  carregando,
  aoTentar,
}: {
  erro: string | null;
  carregando: boolean;
  aoTentar: () => void;
}) {
  const t = useTema();
  const s = useEstilos(criarEstilos);
  if (erro) {
    return (
      <View style={s.vazio} accessibilityRole="alert">
        <View style={[s.vazioIcone, { backgroundColor: t.tom.aguardando }]}>
          <Text style={{ fontSize: 44 }}>⚠️</Text>
        </View>
        <Text style={s.vazioTitulo}>Não deu para carregar</Text>
        <Text style={s.vazioTexto}>Confira a conexão e tente de novo. Nada do que você fez foi perdido.</Text>
        <View style={{ marginTop: 16, alignSelf: 'stretch' }}>
          <Botao titulo="Tentar de novo" aoTocar={aoTentar} />
        </View>
      </View>
    );
  }
  if (carregando) {
    return (
      <View style={[s.vazio, { paddingTop: 96 }]}>
        <ActivityIndicator size="large" color={t.cor.primaria} accessibilityLabel="Carregando" />
      </View>
    );
  }
  return <Vazio emoji="🔎" titulo="Não encontramos isso" texto="Pode ter sido removido. Volte e escolha de novo." />;
}

const criarEstilos = (t: Tema) =>
  StyleSheet.create({
    tela: { flex: 1, backgroundColor: t.cor.fundo },
    centro: { alignItems: 'center', justifyContent: 'center' },
    botao: {
      minHeight: t.toque.botao,
      borderRadius: t.raio.m,
      borderWidth: 2,
      paddingHorizontal: 18,
      flexDirection: 'row',
      gap: 8,
      alignItems: 'center',
      justifyContent: 'center',
    },
    botaoCompacto: { minHeight: t.toque.minimo, paddingHorizontal: 12, borderRadius: 12 },
    botaoTexto: { fontSize: 17, fontWeight: '800' },
    cartao: {
      backgroundColor: t.cor.superficie,
      borderRadius: t.raio.l,
      padding: 12,
      shadowColor: '#1C2440',
      shadowOpacity: 0.08,
      shadowRadius: 10,
      shadowOffset: { width: 0, height: 4 },
      elevation: 2,
    },
    cartaoDestaque: { borderWidth: 2, borderColor: t.cor.destaque },
    selo: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999, alignSelf: 'flex-start' },
    seloTexto: { fontSize: 13, fontWeight: '800' },
    avatar: { alignItems: 'center', justifyContent: 'center' },
    avatarTexto: { color: '#fff', fontWeight: '800' },
    opcao: {
      minHeight: t.toque.minimo,
      paddingHorizontal: 14,
      borderRadius: 12,
      borderWidth: 2,
      borderColor: t.cor.linha,
      backgroundColor: t.cor.superficie,
      justifyContent: 'center',
      alignItems: 'center',
    },
    opcaoQuadrada: { width: 48, paddingHorizontal: 0 },
    opcaoSelecionada: { borderColor: t.cor.primaria, backgroundColor: t.tom.primaria },
    opcaoTexto: { fontSize: 15, fontWeight: '700', color: t.cor.texto },
    aviso: {
      position: 'absolute',
      left: 16,
      right: 16,
      bottom: 16,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      backgroundColor: t.cor.texto,
      borderRadius: 16,
      padding: 12,
      elevation: 6,
    },
    avisoIcone: {
      width: 32,
      height: 32,
      borderRadius: 10,
      backgroundColor: t.cor.sucesso,
      alignItems: 'center',
      justifyContent: 'center',
    },
    avisoTitulo: { color: t.cor.fundo, fontWeight: '800', fontSize: 15 },
    avisoDetalhe: { color: t.cor.fundo, opacity: 0.8, fontSize: 13 },
    avisoAcao: { minHeight: t.toque.minimo, justifyContent: 'center', paddingHorizontal: 8 },
    avisoAcaoTexto: { color: t.escuro ? t.cor.sobrePrimaria : '#9FB4FF', fontWeight: '800', fontSize: 15 },
    vazio: { alignItems: 'center', paddingHorizontal: 24, paddingTop: 48 },
    vazioIcone: {
      width: 104,
      height: 104,
      borderRadius: 32,
      backgroundColor: t.tom.sucesso,
      alignItems: 'center',
      justifyContent: 'center',
    },
    vazioTitulo: { fontSize: 22, fontWeight: '800', color: t.cor.texto, marginTop: 18 },
    vazioTexto: { fontSize: 15, color: t.cor.textoSuave, textAlign: 'center', marginTop: 6, lineHeight: 22 },
  });
