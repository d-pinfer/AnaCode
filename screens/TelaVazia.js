import { View, Text, StyleSheet } from 'react-native';
import NajaMensagem from '../components/NajaMensagem';

export default function TelaVazia({ titulo }) {
  const conquistas = titulo === 'Conquistas';

  const imagem = conquistas
    ? require('../assets/naja/naja_empolgada.png')
    : require('../assets/naja/naja_professora.png');

  const fala = conquistas
    ? 'Troféus, medalhas e glória digital! Já estou preparando um lugar para sua platina.'
    : 'Bem-vindo à NajAI! O que vamos fazer aqui? Hehe... em breve você descobre!';

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>{titulo}</Text>

      <NajaMensagem
        imagem={imagem}
        fala={fala}
      />

      <View style={styles.card}>
        <Text style={styles.subtitulo}>
          Em construção
        </Text>

        <Text style={styles.texto}>
          {conquistas
            ? 'Aqui ficarão suas conquistas, desafios especiais e a tão desejada platina.'
            : 'Uma novidade está chegando ao Anacode!'}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF9F1',
    padding: 20,
  },
  titulo: {
    color: '#263D39',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E5EBE5',
  },
  subtitulo: {
    color: '#348F75',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  texto: {
    color: '#647873',
    fontSize: 15,
    lineHeight: 23,
  },
});
