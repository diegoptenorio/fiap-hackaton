import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';
import { t } from '../../../src/ui/tema';

/** Menu da criança: Meu dia · Progresso · Loja. */
export default function AbasDaCrianca() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: t.cor.primaria,
        tabBarInactiveTintColor: t.cor.textoSuave,
        tabBarLabelStyle: { fontSize: 13, fontWeight: '700' },
        tabBarStyle: { minHeight: 64 },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Meu dia', tabBarIcon: ({ color }) => <Ionicons name="map-outline" size={24} color={color} /> }} />
      <Tabs.Screen name="progresso" options={{ title: 'Progresso', tabBarIcon: ({ color }) => <Ionicons name="star-outline" size={24} color={color} /> }} />
      <Tabs.Screen name="loja" options={{ title: 'Loja', tabBarIcon: ({ color }) => <Ionicons name="gift-outline" size={24} color={color} /> }} />
    </Tabs>
  );
}
