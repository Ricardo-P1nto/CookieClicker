import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import Botao from '../../components/Botao';
import UpgradeCard from '../../components/UpgradeCard';
import type { RootStackParamList } from '../../navigation/types';
import { cores, espaco } from '../../theme/theme';
import { bolachas, custoNiveis, type Jogo } from '../jogo';

type Props = NativeStackScreenProps<RootStackParamList, 'Shop'> & { jogo: Jogo };

export default function ShopScreen({ navigation, jogo }: Props) {
  const [pesquisa, setPesquisa] = useState('');
  const termo = pesquisa.trim().toLowerCase();
  const visiveis = jogo.melhorias.filter((m) => m.titulo.toLowerCase().includes(termo));

  return (
    <View style={styles.pagina}>
      <Text style={styles.saldo}>Saldo: {bolachas(jogo.saldo)}</Text>
      <Botao titulo="Ver carrinho" onPress={() => navigation.navigate('Cart')} />
      <TextInput style={styles.pesquisa} placeholder="Pesquisar melhorias por nome" value={pesquisa} onChangeText={setPesquisa} />
      <FlatList data={visiveis} keyExtractor={(item) => item.id} contentContainerStyle={styles.lista}
        keyboardShouldPersistTaps="handled" ListEmptyComponent={<Text>Nenhuma melhoria corresponde à pesquisa.</Text>}
        renderItem={({ item }) => (
          <UpgradeCard melhoria={item} preco={custoNiveis(item, 1, jogo.dificuldade)}
            onPress={() => navigation.navigate('UpgradeDetail', { id: item.id })} />
        )} />
    </View>
  );
}

const styles = StyleSheet.create({
  pagina: { flex: 1, padding: espaco.medio, gap: espaco.medio, backgroundColor: cores.fundo },
  saldo: { fontSize: 22, fontWeight: 'bold', color: cores.texto },
  pesquisa: { borderWidth: 1, borderColor: cores.borda, borderRadius: 8, padding: 12, color: cores.texto, backgroundColor: cores.cartao },
  lista: { gap: espaco.medio, paddingBottom: espaco.grande },
});
