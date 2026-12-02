import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useEffect } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import Botao from '../../components/Botao';
import type { RootStackParamList } from '../../navigation/types';
import { cores, espaco } from '../../theme/theme';
import { bolachas, custoNiveis, totalCarrinho, type AcaoCarrinho, type Jogo } from '../jogo';

type Props = NativeStackScreenProps<RootStackParamList, 'Cart'> & {
  jogo: Jogo;
  onAjustar: (id: string, acao: AcaoCarrinho) => void;
  onComprar: () => void;
};

export default function CartScreen({ navigation, jogo, onAjustar, onComprar }: Props) {
  const artigos = jogo.melhorias.filter((m) => m.noCarrinho > 0);
  const distintos = artigos.length;
  const total = totalCarrinho(jogo);
  const emFalta = total - jogo.saldo;

  useEffect(() => {
    navigation.setOptions({ title: `Carrinho (${distintos} ${distintos === 1 ? 'artigo' : 'artigos'})` });
  }, [navigation, distintos]);

  function comprar() {
    onComprar();
    navigation.popTo('Home');
  }

  return (
    <View style={styles.pagina}>
      <Text style={styles.saldo}>Saldo: {bolachas(jogo.saldo)}</Text>
      <FlatList data={artigos} keyExtractor={(item) => item.id}
        contentContainerStyle={styles.lista} ListEmptyComponent={<Text>O carrinho está vazio.</Text>}
        renderItem={({ item }) => (
          <View style={styles.cartao}>
            <Text style={styles.titulo}>{item.titulo}</Text>
            <Text>Quantidade: {item.noCarrinho}</Text>
            <Text>Subtotal: {bolachas(custoNiveis(item, item.noCarrinho, jogo.dificuldade))}</Text>
            <View style={styles.acoes}>
              <Botao titulo="−" onPress={() => onAjustar(item.id, 'menos')} />
              <Botao titulo="+" disabled={item.nivel + item.noCarrinho >= item.limite}
                onPress={() => onAjustar(item.id, 'mais')} />
              <Botao titulo="Remover" onPress={() => onAjustar(item.id, 'remover')} />
            </View>
          </View>
        )} />
      <Text style={styles.titulo}>Total: {bolachas(total)}</Text>
      {emFalta > 0 && <Text>Saldo em falta: {bolachas(emFalta)}</Text>}
      {distintos > 0 && <Botao titulo="Confirmar compra" disabled={emFalta > 0} onPress={comprar} />}
      <Botao titulo="Voltar ao jogo" onPress={() => navigation.popTo('Home')} />
    </View>
  );
}

const styles = StyleSheet.create({
  pagina: { flex: 1, padding: espaco.medio, gap: espaco.pequeno, backgroundColor: cores.fundo },
  saldo: { fontSize: 18, color: cores.texto },
  lista: { gap: espaco.medio, paddingBottom: espaco.medio },
  cartao: { padding: espaco.medio, gap: espaco.pequeno, backgroundColor: cores.cartao, borderRadius: 12 },
  titulo: { fontSize: 20, color: cores.texto, fontWeight: 'bold' },
  acoes: { flexDirection: 'row', flexWrap: 'wrap', gap: espaco.pequeno },
});
