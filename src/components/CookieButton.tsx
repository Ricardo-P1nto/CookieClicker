import { Image, StyleSheet, TouchableOpacity } from 'react-native';

type Props = { onPress: () => void };

export default function CookieButton({ onPress }: Props) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.65} accessibilityLabel="Apanhar bolacha" accessibilityRole="button">
      <Image source={require('../../assets/cookie.png')} style={styles.bolacha} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({ bolacha: { width: 224, height: 224, borderRadius: 112 } });
