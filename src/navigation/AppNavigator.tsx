import { NavigationContainer } from '@react-navigation/native';
import { useState } from 'react';
import type { StackDoJogo } from '../App';
import CartScreen from '../features/cart/CartScreen';
import HomeScreen from '../features/home/HomeScreen';
import { alterarQuantidade, apanharBolacha, confirmarCompra, criarPartida, type AcaoCarrinho, type Jogo } from '../features/jogo';
import NewGameScreen from '../features/newGame/NewGameScreen';
import ShopScreen from '../features/shop/ShopScreen';
import UpgradeDetailScreen from '../features/shop/UpgradeDetailScreen';

export default function AppNavigator({ Stack }: { Stack: StackDoJogo }) {
  const [jogo, setJogo] = useState<Jogo | null>(null);

  function atualizar(acao: (atual: Jogo) => Jogo) {
    setJogo((atual) => atual && acao(atual));
  }

  function ajustar(id: string, acao: AcaoCarrinho) {
    atualizar((atual) => alterarQuantidade(atual, id, acao));
  }

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {jogo === null ? (
          <Stack.Screen name="NewGame" options={{ title: 'Nova partida' }}>
            {() => <NewGameScreen onComecar={(config) => setJogo(criarPartida(config))} />}
          </Stack.Screen>
        ) : (
          <>
            <Stack.Screen name="Home" options={{ title: 'Jogo de bolachas' }}>
              {({ navigation }) => <HomeScreen jogo={jogo} onApanhar={() => atualizar(apanharBolacha)}
                onLoja={() => navigation.navigate('Shop')} onNovaPartida={() => setJogo(null)} />}
            </Stack.Screen>
            <Stack.Screen name="Shop" options={{ title: 'Loja' }}>
              {(props) => <ShopScreen {...props} jogo={jogo} />}
            </Stack.Screen>
            <Stack.Screen name="UpgradeDetail" options={{ title: 'Detalhe da melhoria' }}>
              {(props) => <UpgradeDetailScreen {...props} jogo={jogo} onAdicionar={(id) => ajustar(id, 'mais')} />}
            </Stack.Screen>
            <Stack.Screen name="Cart" options={{ title: 'Carrinho' }}>
              {(props) => <CartScreen {...props} jogo={jogo} onAjustar={ajustar}
                onComprar={() => atualizar(confirmarCompra)} />}
            </Stack.Screen>
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
