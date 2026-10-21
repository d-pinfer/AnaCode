import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function TelaVazia({ titulo }) {
  return (
    <View style={styles.container}>
      <Ionicons
        name="construct-outline"
        size={50}
        color="#72CBA8"
      />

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
    backgroundColor: '#FFF9F1',
  },
  titulo: {
    color: '#263D39',
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 15,
  },
  texto: {
    color: '#647873',
    marginTop: 10,
    fontSize: 16,
  },
});