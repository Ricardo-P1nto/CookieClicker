import { StyleSheet, Text, View } from 'react-native';

type HeaderProps = {
  title: string;
};

export default function Header({ title }: HeaderProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 64,
    paddingBottom: 16,
    backgroundColor: '#fff8ef',
  },
  title: {
    color: '#482e21',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
