import { Text, ScrollView, StyleSheet } from 'react-native';
import CardLicao from '../components/CardLicao';

export default function JornadaScreen({ aoAbrirLicao }) {
  const licoes = [
    { id: 1, titulo: 'Introdução ao Python', status: 'perfeita' },
    { id: 2, titulo: 'Variáveis e dados', status: 'disponivel' },
    { id: 3, titulo: 'Operadores matemáticos', status: 'bloqueada' },
    { id: 4, titulo: 'Entrada de dados', status: 'bloqueada' },
    { id: 5, titulo: 'Desafio final', status: 'bloqueada' },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.mundo}>MUNDO 1</Text>
      <Text style={styles.titulo}>Vale das Variáveis</Text>
      <Text style={styles.subtitulo}>
        Aprenda os fundamentos de Python!
      </Text>

      {licoes.map((licao) => (
        <CardLicao
          key={licao.id}
          titulo={licao.titulo}
          status={licao.status}
          aoPressionar={aoAbrirLicao}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 40,
    backgroundColor: '#FFF9F1',
  },
  mundo: {
    color: '#348F75',
    fontSize: 14,
    fontWeight: 'bold',
  },
  titulo: {
    color: '#263D39',
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 10,
  },
  subtitulo: {
    color: '#647873',
    fontSize: 16,
    marginTop: 10,
    marginBottom: 25,
  },
});
