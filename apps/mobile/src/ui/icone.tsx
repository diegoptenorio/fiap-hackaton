import { Image, Text, type ImageSourcePropType } from 'react-native';
import { chaveDoIcone, type ChaveDeIcone } from '@rumo/apresentacao';
import licao from '../../assets/icones/licao.png';
import escova from '../../assets/icones/escova.png';
import cama from '../../assets/icones/cama.png';
import louca from '../../assets/icones/louca.png';
import roupa from '../../assets/icones/roupa.png';
import planta from '../../assets/icones/planta.png';
import banho from '../../assets/icones/banho.png';
import vassoura from '../../assets/icones/vassoura.png';
import leitura from '../../assets/icones/leitura.png';
import mochila from '../../assets/icones/mochila.png';
import pet from '../../assets/icones/pet.png';
import prova from '../../assets/icones/prova.png';
import cenoura from '../../assets/icones/cenoura.png';
import compras from '../../assets/icones/compras.png';
import sabonete from '../../assets/icones/sabonete.png';
import musica from '../../assets/icones/musica.png';

const IMAGEM: Record<ChaveDeIcone, ImageSourcePropType> = {
  licao,
  escova,
  cama,
  louca,
  roupa,
  planta,
  banho,
  vassoura,
  leitura,
  mochila,
  pet,
  prova,
  cenoura,
  compras,
  sabonete,
  musica,
};

/** Ícone flat da tarefa; emojis sem desenho aparecem como texto. Decorativo: o rótulo vem do elemento pai. */
export function IconeDaTarefa({ icone, tamanho }: { icone: string; tamanho: number }) {
  const chave = chaveDoIcone(icone);
  if (!chave) return <Text style={{ fontSize: tamanho * 0.85 }}>{icone}</Text>;
  return (
    <Image
      source={IMAGEM[chave]}
      style={{ width: tamanho, height: tamanho }}
      resizeMode="contain"
      accessible={false}
      accessibilityIgnoresInvertColors
    />
  );
}
