import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ProvedorDoApp } from '../src/estado/contexto';
import { Carregando } from '../src/ui/componentes';
import { t } from '../src/ui/tema';

export default function Raiz() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <ProvedorDoApp carregando={<Carregando />}>
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: t.cor.fundo } }} />
      </ProvedorDoApp>
    </SafeAreaProvider>
  );
}
