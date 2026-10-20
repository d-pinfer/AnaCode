import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Botao from '../components/Botao';

export default function InicioScreen({ aoIniciar }) {
  return (
    <View style={styles.container}>
      <Ionicons name="code-slash" size={65} color="#A78BFA" />

      <Text style={styles.titulo}>CodeQuest</Text>
      <Text style={styles.subtitulo}>Aprenda. Programe. Evolua.</Text>

      <Botao titulo="Começar Jornada" onPress={aoIniciar} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: 20,
  },
  titulo: {
    color: '#fff',
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 15,
  },
  subtitulo: {
    color: '#C4B5FD',
    fontSize: 16,
    marginTop: 10,
    marginBottom: 15,
  },
});
