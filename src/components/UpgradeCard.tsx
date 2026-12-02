import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { bolachas, type Melhoria } from '../features/jogo';
import { cores, espaco } from '../theme/theme';

type Props = { melhoria: Melhoria; preco: number; onPress: () => void };

export default function UpgradeCard({ melhoria, preco, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.cartao} activeOpacity={0.7} onPress={onPress}>
      <Text style={styles.titulo}>{melhoria.titulo}</Text>
      <Text>Nível {melhoria.nivel} de {melhoria.limite}</Text>
      <Text>+{bolachas(melhoria.bonus)} por toque e por nível</Text>
      <Text style={styles.preco}>{melhoria.nivel === melhoria.limite ? 'Nível máximo' : `Próximo nível: ${bolachas(preco)}`}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  cartao: { padding: espaco.medio, gap: espaco.pequeno, backgroundColor: cores.cartao, borderRadius: 12 },
  titulo: { fontWeight: 'bold', fontSize: 20, color: cores.texto },
  preco: { fontWeight: 'bold', color: cores.botao, fontSize: 16 },
});
