import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';
import { t } from '../../src/ui/tema';

/** Menu dos responsáveis. Fase 2 acrescenta Semana e Família. */
export default function AbasDoResponsavel() {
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
      <Tabs.Screen
        name="index"
        options={{
          title: 'Aprovar',
          tabBarIcon: ({ color }) => <Ionicons name="checkmark-done-outline" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="tarefas"
        options={{
          title: 'Rotina',
          tabBarIcon: ({ color }) => <Ionicons name="calendar-outline" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="recompensas"
        options={{ title: 'Loja', tabBarIcon: ({ color }) => <Ionicons name="gift-outline" size={24} color={color} /> }}
      />
    </Tabs>
  );
}
