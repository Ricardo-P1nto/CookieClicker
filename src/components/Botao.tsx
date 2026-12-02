import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { cores, espaco } from '../theme/theme';

type Props = { titulo: string; onPress: () => void; disabled?: boolean };

export default function Botao({ titulo, onPress, disabled = false }: Props) {
  return (
    <TouchableOpacity style={[styles.botao, disabled && styles.inativo]} activeOpacity={0.7} onPress={onPress} disabled={disabled}>
      <Text style={styles.texto}>{titulo}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  inativo: { opacity: 0.5 },
  botao: { padding: 12, paddingHorizontal: espaco.medio, borderRadius: 8, backgroundColor: cores.botao },
  texto: { color: cores.cartao, fontSize: 16, fontWeight: 'bold', textAlign: 'center' },
});
