import { View, Text, Image, StyleSheet } from 'react-native';
import Botao from '../components/Botao';

export default function InicioScreen({ aoIniciar }) {
  return (
    <View style={styles.container}>
      <Image
        source={require('../assets/logotipo_anacode.png')}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.slogan}>
        Aprenda. Programe. Evolua.
      </Text>

      <Image
        source={require('../assets/naja/naja_feliz.png')}
        style={styles.naja}
        resizeMode="contain"
      />

      <Text style={styles.descricao}>
        Sua aventura pelo mundo da programação começa aqui!
      </Text>

      <View style={styles.botao}>
        <Botao
          titulo="Continuar jornada"
          onPress={aoIniciar}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF9F1',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },
  logo: {
    width: 260,
    height: 100,
  },
  slogan: {
    fontSize: 16,
    color: '#647873',
    marginTop: 5,
  },
  naja: {
    width: 260,
    height: 260,
    marginVertical: 25,
  },
  descricao: {
    fontSize: 17,
    color: '#263D39',
    textAlign: 'center',
    lineHeight: 25,
    marginBottom: 20,
  },
  botao: { width: '100%' },
});