import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { carregarLoja, pedirTroca } from '@rumo/application';
import { ErroDeDominio, type Recompensa } from '@rumo/domain';
import { useApp } from '../../../src/estado/contexto';
import { useDados } from '../../../src/estado/usar-dados';
import { botaoDaLoja, textoDePedidos } from '../../../src/constantes';
import { Aviso, Botao, Cartao, Tela, Vazio, Carga } from '../../../src/ui/componentes';
import { useEstilos, useTema, type Tema } from '../../../src/ui/tema';

/**
 * Loja de trocas (RN-15): experiências da família (RN-23). Pedir reserva os pontos até um
 * responsável aprovar; se recusar, voltam (RN-36). O saldo nunca fica negativo (RN-32).
 */
export default function Loja() {
  const t = useTema();
  const st = useEstilos(criarEstilos);
  const { id } = useLocalSearchParams<{ id: string }>();
  const { deps, atualizar } = useApp();
  const { dados, erro: erroDeCarga, carregando, recarregar } = useDados((d) => carregarLoja(d)(id), [id]);
  const [escolhida, setEscolhida] = useState<Recompensa | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const [aviso, setAviso] = useState<string | null>(null);

  if (!dados)
    return (
      <Tela>
        <Carga erro={erroDeCarga} carregando={carregando} aoTentar={recarregar} />
      </Tela>
    );
  const { carteira, recompensas, aguardando } = dados;

  const confirmar = async () => {
    if (!escolhida) return;
    try {
      setErro(null);
      await pedirTroca(deps)({ criancaId: id, recompensaId: escolhida.id });
      setAviso(escolhida.titulo);
      setEscolhida(null);
      atualizar();
    } catch (e) {
      setErro(e instanceof ErroDeDominio ? e.message : 'Não foi possível pedir agora. Tente de novo.');
    }
  };

  return (
    <Tela>
      <ScrollView contentContainerStyle={st.conteudo}>
        <Text style={st.titulo} accessibilityRole="header">
          Loja de trocas
        </Text>

        <View
          style={st.saldo}
          accessible
          accessibilityLabel={`Seus pontos: ${carteira.disponivel}. ${aguardando.length ? textoDePedidos(aguardando.length) : ''}`}
        >
          <View style={{ flex: 1 }}>
            <Text style={st.saldoRotulo}>Seus pontos</Text>
            <Text style={st.saldoValor}>{carteira.disponivel} ★</Text>
          </View>
          {aguardando.length > 0 && (
            <View style={{ alignItems: 'flex-end', maxWidth: '55%' }}>
              <Text style={st.saldoRotulo}>
                {aguardando.length === 1 ? 'Pedido aguardando' : textoDePedidos(aguardando.length)}
              </Text>
              <Text style={st.saldoPedido} numberOfLines={1}>
                {aguardando[0]!.recompensa.icone} {aguardando[0]!.recompensa.titulo}
              </Text>
              <Text style={st.saldoRotulo}>{carteira.reservado} ★ reservados</Text>
            </View>
          )}
        </View>

        <Text style={st.secao} accessibilityRole="header">
          Combinados da família
        </Text>
        {recompensas.length === 0 ? (
          <Vazio
            emoji="🎁"
            titulo="Nenhuma experiência ainda"
            texto="Peça para um responsável cadastrar as experiências da família."
          />
        ) : (
          <View style={st.grade}>
            {recompensas.map((r) => {
              const b = botaoDaLoja(carteira, r.custo);
              return (
                <Cartao key={r.id} style={st.item}>
                  <View style={st.itemIcone}>
                    <Text style={{ fontSize: 40 }}>{r.icone}</Text>
                  </View>
                  <Text style={st.itemTitulo} numberOfLines={2}>
                    {r.titulo}
                  </Text>
                  <Text style={st.itemCusto}>★ {r.custo}</Text>
                  <Botao
                    titulo={b.texto}
                    compacto
                    variante={b.pode ? 'primario' : 'secundario'}
                    desativado={!b.pode}
                    rotulo={
                      b.pode
                        ? `Trocar por ${r.titulo}, ${r.custo} pontos`
                        : `${r.titulo}: ${b.texto.toLowerCase()} pontos`
                    }
                    aoTocar={() => (setErro(null), setEscolhida(r))}
                  />
                </Cartao>
              );
            })}
          </View>
        )}
      </ScrollView>

      {aviso && (
        <Aviso
          titulo="Pedido enviado"
          detalhe={`"${aviso}" está esperando um responsável aprovar.`}
          aoFechar={() => setAviso(null)}
        />
      )}

      <Modal
        visible={!!escolhida}
        transparent
        animationType={t.animacoes ? 'slide' : 'none'}
        onRequestClose={() => setEscolhida(null)}
      >
        <Pressable style={st.fundoModal} onPress={() => setEscolhida(null)} accessibilityLabel="Fechar" />
        {escolhida && (
          <View style={st.gaveta}>
            <View style={st.alca} />
            <View style={[st.itemIcone, { alignSelf: 'center', width: 88, height: 88 }]}>
              <Text style={{ fontSize: 48 }}>{escolhida.icone}</Text>
            </View>
            <Text style={st.gavetaTitulo} accessibilityRole="header">
              Trocar por "{escolhida.titulo}"?
            </Text>
            <Text style={st.gavetaTexto}>
              Custa {escolhida.custo} pontos. Eles ficam reservados até um responsável aprovar. Se não for aprovado, os
              pontos voltam para você.
            </Text>
            <View style={st.conta}>
              <Text style={st.contaTexto}>Depois do pedido</Text>
              <Text style={st.contaValor}>{carteira.disponivel - escolhida.custo} ★ disponíveis</Text>
            </View>
            {erro && (
              <Text style={st.erro} accessibilityRole="alert">
                {erro}
              </Text>
            )}
            <Botao titulo="Pedir troca" aoTocar={confirmar} />
            <Botao titulo="Agora não" variante="secundario" aoTocar={() => setEscolhida(null)} />
          </View>
        )}
      </Modal>
    </Tela>
  );
}

const criarEstilos = (t: Tema) =>
  StyleSheet.create({
    conteudo: { padding: 16, gap: 12, paddingBottom: 32 },
    titulo: { fontSize: 28, fontWeight: '800', color: t.cor.texto },
    saldo: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      backgroundColor: t.cor.primaria,
      borderRadius: 20,
      padding: 16,
    },
    saldoRotulo: { color: t.cor.sobrePrimaria, opacity: 0.85, fontSize: 13, fontWeight: '700' },
    saldoValor: { color: t.cor.sobrePrimaria, fontSize: 32, fontWeight: '800' },
    saldoPedido: { color: t.cor.sobrePrimaria, fontSize: 15, fontWeight: '800' },
    secao: { fontSize: 16, fontWeight: '800', color: t.cor.texto, marginTop: 4 },
    grade: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
    item: { width: '48%', flexGrow: 1, gap: 6 },
    itemIcone: {
      height: 76,
      borderRadius: 14,
      backgroundColor: t.cor.superficie2,
      alignItems: 'center',
      justifyContent: 'center',
    },
    itemTitulo: { fontSize: 16, fontWeight: '800', color: t.cor.texto, minHeight: 40 },
    itemCusto: { fontSize: 14, color: t.cor.textoSuave, fontWeight: '700' },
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
    gavetaTitulo: { fontSize: 22, fontWeight: '800', color: t.cor.texto, textAlign: 'center' },
    gavetaTexto: { fontSize: 16, color: t.cor.textoSuave, textAlign: 'center', lineHeight: 23 },
    conta: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      backgroundColor: t.cor.superficie2,
      borderRadius: 14,
      padding: 14,
    },
    contaTexto: { fontSize: 15, color: t.cor.textoSuave },
    contaValor: { fontSize: 15, fontWeight: '800', color: t.cor.texto },
    erro: { color: t.cor.perigo, fontWeight: '700', fontSize: 15, textAlign: 'center' },
  });
