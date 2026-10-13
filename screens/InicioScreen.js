import { View, Text, StyleSheet } from 'react-native';
import Botao from '../components/Botao';

export default function InicioScreen({ aoIniciar }) {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>CodeQuest</Text>

      <Text style={styles.subtitulo}>
        Aprenda. Programe. Evolua.
      </Text>

      <Botao titulo="Começar Jornada" onPress={aoIniciar} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: 20,
    width: '100%',
  },
  titulo: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  subtitulo: {
    color: '#C4B5FD',
    fontSize: 16,
    marginTop: 10,
    textAlign: 'center',
  },
});