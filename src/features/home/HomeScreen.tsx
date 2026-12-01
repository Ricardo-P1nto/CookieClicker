import { Ionicons } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import Header from '../../componentes/header';
import type { RootStackParamList } from '../../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
  const [cookies, setCookies] = useState(0);

  return (
    <View style={styles.container}>
      <Header title="CookieClicker" />
      <View style={styles.game}>
        <Text style={styles.counter}>{cookies} {cookies === 1 ? 'cookie' : 'cookies'}</Text>
        <TouchableOpacity
          activeOpacity={0.65}
          onPress={() => setCookies((total) => total + 1)}
        >
          <Image source={require('../../../assets/cookie.png')} style={styles.cookie} />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.shopButton}
          activeOpacity={0.7}
          onPress={() => navigation.navigate('Shop')}
        >
          <Ionicons name="storefront-outline" size={22} color="#fff8ef" />
          <Text style={styles.shopLabel}>Loja</Text>
        </TouchableOpacity>
      </View>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  game: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 24,
  },
  counter: {
    color: '#482e21',
    fontSize: 32,
    fontWeight: 'bold',
  },
  cookie: {
    width: 224,
    height: 224,
    borderRadius: 112,
  },
  shopButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 12,
    borderRadius: 12,
    backgroundColor: '#68422e',
  },
  shopLabel: {
    color: '#fff8ef',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
