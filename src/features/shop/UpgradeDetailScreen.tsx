import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScrollView, StyleSheet, Text } from 'react-native';
import Botao from '../../components/Botao';
import type { RootStackParamList } from '../../navigation/types';
import { cores, espaco } from '../../theme/theme';
import { bolachas, precoNivel, type Jogo } from '../jogo';

type Props = NativeStackScreenProps<RootStackParamList, 'UpgradeDetail'> & {
  jogo: Jogo;
  onAdicionar: (id: string) => void;
};

export default function UpgradeDetailScreen({ navigation, route, jogo, onAdicionar }: Props) {
  const item = jogo.melhorias.find((m) => m.id === route.params.id);
  if (!item) return <Text>Melhoria indisponível.</Text>;
  const podeAdicionar = item.nivel + item.noCarrinho < item.limite;
  return (
    <ScrollView contentContainerStyle={styles.pagina}>
      <Text style={styles.titulo}>{item.titulo}</Text>
      <Text style={styles.texto}>Nível atual: {item.nivel} de {item.limite}</Text>
      <Text style={styles.texto}>Cada nível acrescenta {bolachas(item.bonus)} por toque.</Text>
      {item.nivel < item.limite ? (
        <Text style={styles.texto}>Próximo nível: {bolachas(precoNivel(item, item.nivel + 1, jogo.dificuldade))}</Text>
      ) : <Text>Nível máximo atingido</Text>}
      <Text style={styles.texto}>Quantidade no carrinho: {item.noCarrinho}</Text>
      {podeAdicionar && (
        <Botao titulo={`Adicionar ao carrinho · ${bolachas(precoNivel(item, item.nivel + item.noCarrinho + 1, jogo.dificuldade))}`}
          onPress={() => onAdicionar(item.id)} />
      )}
      <Botao titulo="Ver carrinho" onPress={() => navigation.navigate('Cart')} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  pagina: { flexGrow: 1, padding: espaco.grande, gap: espaco.medio, backgroundColor: cores.fundo },
  titulo: { fontSize: 26, fontWeight: 'bold', color: cores.texto },
  texto: { fontSize: 17, color: cores.texto },
});
