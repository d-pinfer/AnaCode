import { useState } from 'react';
import { View, StyleSheet } from 'react-native';

import InicioScreen from './screens/InicioScreen';
import JornadaScreen from './screens/JornadaScreen';
import LicaoScreen from './screens/LicaoScreen';

export default function App() {
  const [tela, setTela] = useState('inicio');

  return (
    <View style={styles.container}>
      {tela === 'inicio' ? (
        <InicioScreen
          aoIniciar={() => setTela('jornada')}
        />
      ) : tela === 'jornada' ? (
        <JornadaScreen
          aoVoltar={() => setTela('inicio')}
          aoAbrirLicao={() => setTela('licao')}
        />
      ) : (
        <LicaoScreen
          aoVoltar={() => setTela('jornada')}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#151329',
    justifyContent: 'center',
    alignItems: 'center',
  },
});