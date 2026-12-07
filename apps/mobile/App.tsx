import { useEffect, useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { carregarMeuDia, type MeuDia } from '@rumo/application';
import { FAMILIA_EXEMPLO } from '@rumo/infra';
import type { Turno } from '@rumo/domain';
import { criarDependencias } from './src/dependencias';
import { tema } from './src/tema';

const NOME_DO_TURNO: Record<Turno, string> = { manha: 'Manhã', tarde: 'Tarde', noite: 'Noite' };
const STATUS = { pendente: 'Pendente', aguardando: 'A confirmar', confirmada: 'Feita' } as const;
const t = tema('claro');

/** Fase 0: prova que mobile → casos de uso → domínio → adaptador estão ligados. */
export default function App() {
  const deps = useMemo(criarDependencias, []);
  const bia = FAMILIA_EXEMPLO.criancas[0];
  const [dia, setDia] = useState<MeuDia | null>(null);

  useEffect(() => {
    carregarMeuDia(deps)(bia.id).then(setDia);
  }, [deps, bia.id]);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={s.tela}>
        <StatusBar style="dark" />
        <Text style={s.titulo} accessibilityRole="header">
          Rumo
        </Text>
        {dia && (
          <Text style={s.sub}>
            Meu dia de {bia.nome} · {NOME_DO_TURNO[dia.turnoAtual]}
          </Text>
        )}
        {dia?.agora && (
          <View style={s.agora} accessible accessibilityLabel={`Agora: ${dia.agora.tarefa.titulo}`}>
            <Text style={s.icone}>{dia.agora.tarefa.icone}</Text>
            <View>
              <Text style={s.rotulo}>Agora</Text>
              <Text style={s.nomeAgora}>{dia.agora.tarefa.titulo}</Text>
            </View>
          </View>
        )}
        <FlatList
          data={dia?.atividades ?? []}
          keyExtractor={(a) => a.execucao.id}
          contentContainerStyle={{ gap: 8 }}
          renderItem={({ item: a }) => (
            <View style={s.item} accessible accessibilityLabel={`${a.tarefa.titulo}, ${STATUS[a.execucao.status]}`}>
              <Text style={s.icone}>{a.tarefa.icone}</Text>
              <View style={{ flex: 1 }}>
                <Text style={s.nome}>{a.tarefa.titulo}</Text>
                <Text style={s.sub}>
                  {NOME_DO_TURNO[a.turno]}
                  {a.tarefa.horario.tipo === 'hora' ? ` · ${a.tarefa.horario.hora}` : ''}
                </Text>
              </View>
              <Text style={s.status}>{STATUS[a.execucao.status]}</Text>
            </View>
          )}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const s = StyleSheet.create({
  tela: { flex: 1, backgroundColor: t.cor.fundo, paddingHorizontal: 16 },
  titulo: { fontSize: t.tipo.titulo, fontWeight: '700', color: t.cor.texto, marginTop: 8 },
  sub: { fontSize: t.tipo.legenda, color: t.cor.textoSuave },
  agora: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
    marginVertical: 16,
    padding: 14,
    borderRadius: t.raio.l,
    backgroundColor: t.cor.superficie,
    borderWidth: 2,
    borderColor: t.cor.destaque,
  },
  rotulo: { fontSize: t.tipo.legenda, fontWeight: '700', color: t.cor.textoSuave },
  nomeAgora: { fontSize: t.tipo.subtitulo, fontWeight: '700', color: t.cor.texto },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: t.toque.minimo,
    padding: 12,
    borderRadius: t.raio.m,
    backgroundColor: t.cor.superficie,
  },
  icone: { fontSize: 28 },
  nome: { fontSize: t.tipo.corpo, fontWeight: '700', color: t.cor.texto },
  status: { fontSize: t.tipo.legenda, fontWeight: '700', color: t.cor.textoSuave },
});
