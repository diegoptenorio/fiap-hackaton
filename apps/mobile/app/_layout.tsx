import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ProvedorDoApp } from '../src/estado/contexto';
import { Carregando } from '../src/ui/componentes';
import { FONTES_LEXEND, t } from '../src/ui/tema';
import lexendRegular from '../assets/fonts/Lexend_400Regular.ttf';
import lexendNegrito from '../assets/fonts/Lexend_700Bold.ttf';

export default function Raiz() {
  // Lexend para a leitura facilitada (RN-42). Se ainda não carregou, o texto usa a fonte do sistema.
  useFonts({
    [FONTES_LEXEND.regular]: lexendRegular,
    [FONTES_LEXEND.negrito]: lexendNegrito,
  });
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <ProvedorDoApp carregando={<Carregando />}>
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: t.cor.fundo } }} />
      </ProvedorDoApp>
    </SafeAreaProvider>
  );
}
