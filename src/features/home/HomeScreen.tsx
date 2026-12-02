import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Botao from '../../components/Botao';
import CookieButton from '../../components/CookieButton';
import { cores, espaco } from '../../theme/theme';
import { bolachas, ganhoPorToque, type Jogo } from '../jogo';

type Props = { jogo: Jogo; onApanhar: () => void; onLoja: () => void; onNovaPartida: () => void };

export default function HomeScreen({ jogo, onApanhar, onLoja, onNovaPartida }: Props) {
  const atingiuMeta = jogo.produzidas >= jogo.meta;
  return (
    <ScrollView contentContainerStyle={styles.pagina}>
      <Text style={styles.nome}>{jogo.nome} · {jogo.dificuldade}</Text>
      <View style={styles.jogo}>
        <Text style={styles.saldo}>{bolachas(jogo.saldo)}</Text>
        <Text style={styles.texto}>Ganhas {bolachas(ganhoPorToque(jogo))} por toque</Text>
        <CookieButton onPress={onApanhar} />
        <Text style={styles.progresso}>Produção: {jogo.produzidas} / {bolachas(jogo.meta)}</Text>
        {atingiuMeta && <Text style={styles.progresso}>Meta atingida!</Text>}
        <Botao titulo="Loja" onPress={onLoja} />
        {atingiuMeta && <Botao titulo="Nova partida" onPress={onNovaPartida} />}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  pagina: { flexGrow: 1, padding: espaco.grande, backgroundColor: cores.fundo },
  nome: { color: cores.secundario, fontSize: 16 },
  jogo: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', gap: espaco.medio, paddingVertical: espaco.medio },
  saldo: { color: cores.texto, fontWeight: 'bold', fontSize: 34 },
  texto: { color: cores.secundario, fontSize: 17 },
  progresso: { color: cores.texto, fontWeight: 'bold', fontSize: 18 },
});
