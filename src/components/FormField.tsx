import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { cores, espaco } from '../theme/theme';

type Props = { label: string; erro: string; children: ReactNode };

export default function FormField({ label, erro, children }: Props) {
  return (
    <View style={styles.campo}>
      <Text style={styles.label}>{label}</Text>
      {children}
      {erro ? <Text style={styles.erro}>{erro}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  campo: { gap: espaco.pequeno },
  label: { fontSize: 17, fontWeight: 'bold', color: cores.texto },
  erro: { color: cores.erro },
});
