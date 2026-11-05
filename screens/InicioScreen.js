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

      <Text style={styles.mensagem}>
        Sua jornada na programação começa aqui!
      </Text>

      <Botao
        titulo="Começar Jornada"
        onPress={aoIniciar}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignItems: 'center',
    padding: 20,
  },

  logo: {
    width: 250,
    height: 100,
  },

  slogan: {
    color: '#348F75',
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'center',
  },

  naja: {
    width: 220,
    height: 220,
    alignSelf: 'center',
    marginBottom: 15,
  },

  mensagem: {
    color: '#647873',
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 15,
  },
});