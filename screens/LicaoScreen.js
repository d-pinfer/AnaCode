import { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Botao from '../components/Botao';

export default function LicaoScreen({ aoVoltar }) {
  const [resposta, setResposta] = useState(null);
  const alternativas = ['105', '15', 'x + y'];

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>
        Qual é a saída deste código?
      </Text>

      <Text style={styles.codigo}>
        {'x = 10\ny = 5\nprint(x + y)'}
      </Text>

      {alternativas.map((alternativa) => (
        <Botao
          key={alternativa}
          titulo={alternativa}
          onPress={() => setResposta(alternativa)}
        />
      ))}
      <Text style={styles.titulo}>
        Resposta selecionada: {resposta}
      </Text>

      <Botao
        titulo="Voltar"
        onPress={aoVoltar}
        cor="#353044"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    width: '100%',
  },
  titulo: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  codigo: {
    color: '#86EFAC',
    backgroundColor: '#262238',
    padding: 20,
    borderRadius: 10,
    fontSize: 16,
  },
});