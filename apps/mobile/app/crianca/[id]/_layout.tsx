import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { carregarPreferencias } from '@rumo/application';
import { useDados } from '../../../src/estado/usar-dados';
import { ProvedorDeTema, useTema } from '../../../src/ui/tema';

/** Menu da criança: Meu dia · Progresso · Loja. Tudo aqui dentro segue as preferências dela (RN-40 a RN-44). */
export default function AbasDaCrianca() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { dados: preferencias } = useDados((d) => carregarPreferencias(d)(id), [id]);
  return (
    <ProvedorDeTema preferencias={preferencias}>
      <Abas />
    </ProvedorDeTema>
  );
}

function Abas() {
  const t = useTema();
  return (
    <>
      <StatusBar style={t.escuro ? 'light' : 'dark'} />
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: t.cor.primaria,
          tabBarInactiveTintColor: t.cor.textoSuave,
          tabBarLabelStyle: { fontSize: Math.round(13 * t.escala), fontWeight: '700' },
          tabBarStyle: { minHeight: 64, backgroundColor: t.cor.superficie, borderTopColor: t.cor.linha },
          sceneStyle: { backgroundColor: t.cor.fundo },
          animation: t.animacoes ? 'shift' : 'none',
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: 'Meu dia',
            tabBarIcon: ({ color }) => <Ionicons name="map-outline" size={24} color={color} />,
          }}
        />
        <Tabs.Screen
          name="progresso"
          options={{
            title: 'Progresso',
            tabBarIcon: ({ color }) => <Ionicons name="star-outline" size={24} color={color} />,
          }}
        />
        <Tabs.Screen
          name="loja"
          options={{
            title: 'Loja',
            tabBarIcon: ({ color }) => <Ionicons name="gift-outline" size={24} color={color} />,
          }}
        />
      </Tabs>
    </>
  );
}
