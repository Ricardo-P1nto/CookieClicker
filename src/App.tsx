import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AppNavigator from './navigation/AppNavigator';
import type { RootStackParamList } from './navigation/types';

const Stack = createNativeStackNavigator<RootStackParamList>();
export type StackDoJogo = typeof Stack;

export default function App() {
  return <AppNavigator Stack={Stack} />;
}
