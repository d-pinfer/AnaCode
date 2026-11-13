import { useState, useEffect } from 'react';
import {
  View, Text, ScrollView, StyleSheet
} from 'react-native';

import firebase from '../config/config';
import CardLicao from '../components/CardLicao';
import NajaMensagem from '../components/NajaMensagem';

const aulas = [
  { id: 1, titulo: 'Primeiros Passos', descricao: 'Introdução ao Python' },
  { id: 2, titulo: 'Mundo das Variáveis', descricao: 'Variáveis e tipos de dados' },
  { id: 3, titulo: 'Calculando Ideias', descricao: 'Operadores matemáticos' },
  { id: 4, titulo: 'Conversando com o Código', descricao: 'Entrada de dados' },
  { id: 5, titulo: 'Desafio Final', descricao: 'Revisão do Mundo 1' },
];

export default function JornadaScreen({ aoAbrirLicao }) {
  const [licoes, setLicoes] = useState({});

  useEffect(() => {
    const usuario = firebase.auth().currentUser;
    if (!usuario) return;

    const ref = firebase.database()
      .ref('usuarios/' + usuario.uid + '/licoes');

    function atualizar(snapshot) {
      setLicoes(snapshot.val() || {});
    }

    ref.on('value', atualizar);
    return () => ref.off('value', atualizar);
  }, []);

  function obterEstado(id) {
    if (licoes[id] === 'perfeita') return 'perfeita';
    if (licoes[id] === 'concluida') return 'concluida';

    if (id === 1) return 'disponivel';

    const anterior = licoes[id - 1];

    if (anterior === 'concluida' || anterior === 'perfeita') {
      return 'disponivel';
    }

    return 'bloqueada';
  }

  const concluidas = aulas.filter(a =>
    licoes[a.id] === 'concluida' ||
    licoes[a.id] === 'perfeita'
  ).length;

  return (
    <ScrollView
      style={styles.tela}
      contentContainerStyle={styles.container}
    >
      <Text style={styles.titulo}>Sua Jornada</Text>

      <Text style={styles.subtitulo}>
        Cada lição é uma nova descoberta!
      </Text>

      <NajaMensagem
        imagem={require('../assets/naja/naja_professora.png')}
        fala="Bem-vindo ao Vale das Variáveis! Acerte pelo menos 3 perguntas para avançar."
      />

      <View style={styles.mundo}>
        <Text style={styles.nomeMundo}>
          Mundo 1 — Vale das Variáveis
        </Text>

        <Text style={styles.progresso}>
          {concluidas} de 5 lições concluídas
        </Text>

        <View style={styles.barra}>
          <View
            style={[
              styles.preenchimento,
              { width: `${concluidas * 20}%` }
            ]}
          />
        </View>
      </View>

      {aulas.map(aula => (
        <CardLicao
          key={aula.id}
          numero={aula.id}
          titulo={aula.titulo}
          descricao={aula.descricao}
          estado={obterEstado(aula.id)}
          onPress={() => aoAbrirLicao(aula.id)}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: '#FFF9F1',
  },
  container: {
    padding: 20,
    paddingBottom: 40,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#263D39',
  },
  subtitulo: {
    fontSize: 15,
    color: '#647873',
    marginTop: 5,
  },
  mundo: {
    backgroundColor: '#E5F5EC',
    borderRadius: 20,
    padding: 20,
    marginVertical: 20,
  },
  nomeMundo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#263D39',
  },
  progresso: {
    color: '#348F75',
    marginTop: 10,
  },
  barra: {
    height: 10,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    marginTop: 12,
    overflow: 'hidden',
  },
  preenchimento: {
    height: '100%',
    backgroundColor: '#348F75',
  },
});
