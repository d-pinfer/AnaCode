import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function TelaVazia({ titulo }) {
  return (
    <View style={styles.container}>
      <Ionicons name="construct-outline" size={50} color="#A78BFA" />

      <Text style={styles.titulo}>{titulo}</Text>
      <Text style={styles.texto}>Em desenvolvimento...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#151329',
  },
  titulo: {
    color: '#fff',
    fontSize: 26,
    fontWeight: 'bold',
    marginTop: 15,
  },
  texto: {
    color: '#C4B5FD',
    marginTop: 10,
  },
});
