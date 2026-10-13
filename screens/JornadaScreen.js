import { ScrollView, Text, StyleSheet } from 'react-native';
import Botao from '../components/Botao';
import CardLicao from '../components/CardLicao';

export default function JornadaScreen({ aoVoltar, aoAbrirLicao }) {
  const licoes = [
    { id: 1, titulo: 'Introdução ao Python', status: 'concluida' },
    { id: 2, titulo: 'Variáveis e dados', status: 'disponivel' },
    { id: 3, titulo: 'Operadores matemáticos', status: 'bloqueada' },
    { id: 4, titulo: 'Entrada de dados', status: 'bloqueada' },
    { id: 5, titulo: 'Desafio final', status: 'bloqueada' },
  ];

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.container}
    >
      <Text style={styles.titulo}>Vale das Variáveis</Text>

      <Text style={styles.subtitulo}>
        Sua jornada no Python começa aqui!
      </Text>

      {licoes.map((licao) => (
        <CardLicao
          key={licao.id}
          titulo={licao.titulo}
          status={licao.status}
          aoPressionar={() => aoAbrirLicao(licao.id)}
        />
      ))}

      <Botao
        titulo="Voltar"
        onPress={aoVoltar}
        cor="#353044"
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    width: '100%',
  },
  container: {
    padding: 20,
    alignItems: 'center',
    flexGrow: 1,
    justifyContent: 'center',
  },
  titulo: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  subtitulo: {
    color: '#C4B5FD',
    fontSize: 16,
    marginTop: 10,
    marginBottom: 25,
    textAlign: 'center',
  },
});