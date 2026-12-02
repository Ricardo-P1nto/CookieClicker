import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Botao from '../../components/Botao';
import FormField from '../../components/FormField';
import { cores, espaco } from '../../theme/theme';
import { dificuldades, type Configuracao, type Dificuldade } from '../jogo';

type Props = { onComecar: (configuracao: Configuracao) => void };

export default function NewGameScreen({ onComecar }: Props) {
  const [nome, setNome] = useState('');
  const [dificuldade, setDificuldade] = useState<Dificuldade | null>(null);
  const [meta, setMeta] = useState('');
  const [tentou, setTentou] = useState(false);
  const valorMeta = Number(meta);
  const nomeValido = nome.trim().length > 0;
  const metaValida = Number.isSafeInteger(valorMeta) && valorMeta > 0;

  function comecar() {
    setTentou(true);
    if (nomeValido && dificuldade && metaValida) {
      onComecar({ nome: nome.trim(), dificuldade, meta: valorMeta });
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.pagina} keyboardShouldPersistTaps="handled">
      <FormField label="Nome do jogador" erro={tentou && !nomeValido ? 'Escreve o teu nome.' : ''}>
        <TextInput style={styles.input} value={nome} onChangeText={setNome} />
      </FormField>
      <FormField label="Dificuldade" erro={tentou && !dificuldade ? 'Escolhe uma dificuldade.' : ''}>
        <View style={styles.opcoes}>
          {dificuldades.map((opcao) => (
            <TouchableOpacity key={opcao} onPress={() => setDificuldade(opcao)}
              style={[styles.opcao, opcao === dificuldade && styles.ativa]}>
              <Text style={opcao === dificuldade ? styles.textoAtivo : styles.texto}>{opcao}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </FormField>
      <FormField label="Meta de bolachas" erro={tentou && !metaValida ? 'Indica um número inteiro maior que zero.' : ''}>
        <TextInput style={styles.input} keyboardType="number-pad" value={meta} onChangeText={setMeta} />
      </FormField>
      <Botao titulo="Começar" onPress={comecar} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  pagina: { flexGrow: 1, backgroundColor: cores.fundo, padding: espaco.grande, gap: espaco.grande },
  input: { padding: 12, fontSize: 18, borderWidth: 1, borderRadius: 8, borderColor: cores.borda, backgroundColor: cores.cartao, color: cores.texto },
  opcoes: { flexDirection: 'row', flexWrap: 'wrap', gap: espaco.pequeno },
  opcao: { padding: 12, borderWidth: 1, borderRadius: 8, borderColor: cores.borda, backgroundColor: cores.cartao },
  ativa: { backgroundColor: cores.botao, borderColor: cores.botao },
  texto: { color: cores.texto },
  textoAtivo: { color: cores.cartao, fontWeight: 'bold' },
});
