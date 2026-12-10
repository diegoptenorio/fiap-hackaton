import type { ReactNode } from 'react';
import { View } from 'react-native';

/**
 * Relógio visual em anel (RN-11, RN-13), sem biblioteca de SVG: duas metades recortadas,
 * cada uma com um arco de 180° que gira. `fracao` vai de 1 (cheio) a 0 (vazio), no sentido horário a partir do topo.
 */
export function Anel({
  tamanho,
  espessura,
  fracao,
  cor,
  trilho,
  children,
}: {
  tamanho: number;
  espessura: number;
  fracao: number;
  cor: string;
  trilho: string;
  children?: ReactNode;
}) {
  const f = Math.min(1, Math.max(0, fracao));
  const angDireita = 360 * Math.min(f, 0.5); // 0..180
  const angEsquerda = 180 + 360 * Math.max(f - 0.5, 0); // 180..360
  const arco = (lado: 'direita' | 'esquerda', rotacao: number) => (
    <View
      style={{
        position: 'absolute',
        top: 0,
        left: lado === 'direita' ? tamanho / 2 : 0,
        width: tamanho / 2,
        height: tamanho,
        overflow: 'hidden',
      }}
    >
      <View
        style={{
          position: 'absolute',
          top: 0,
          left: lado === 'direita' ? -tamanho / 2 : 0,
          width: tamanho,
          height: tamanho,
          borderRadius: tamanho / 2,
          borderWidth: espessura,
          borderColor: 'transparent',
          ...(lado === 'direita'
            ? { borderTopColor: cor, borderRightColor: cor }
            : { borderBottomColor: cor, borderLeftColor: cor }),
          transform: [{ rotate: `${rotacao}deg` }],
        }}
      />
    </View>
  );
  return (
    <View style={{ width: tamanho, height: tamanho }}>
      <View
        style={{
          position: 'absolute',
          width: tamanho,
          height: tamanho,
          borderRadius: tamanho / 2,
          borderWidth: espessura,
          borderColor: trilho,
        }}
      />
      {f > 0 && arco('direita', angDireita - 135)}
      {f > 0.5 && arco('esquerda', angEsquerda - 315)}
      <View style={{ position: 'absolute', inset: 0, alignItems: 'center', justifyContent: 'center' }}>{children}</View>
    </View>
  );
}
