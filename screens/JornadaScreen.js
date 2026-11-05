import { useState, useEffect } from 'react';
import { Text, ScrollView, StyleSheet } from 'react-native';
import CardLicao from '../components/CardLicao';
import firebase from '../config/config';
import NajaMensagem from '../components/NajaMensagem';

export default function JornadaScreen({ aoAbrirLicao }) {
  const [licoesSalvas, setLicoesSalvas] = useState({});
  const [erro, setErro] = useState('');

  const licoes = [
    { id: 1, titulo: 'Introdução ao Python' },
    { id: 2, titulo: 'Variáveis e dados' },
    { id: 3, titulo: 'Operadores matemáticos' },
    { id: 4, titulo: 'Entrada de dados' },
    { id: 5, titulo: 'Desafio final' },
  ];

  useEffect(() => {
    const usuario = firebase.auth().currentUser;
    if (!usuario) return;

    const referencia = firebase.database()
      .ref('usuarios/' + usuario.uid);

    function receber(snapshot) {
      const dados = snapshot.val();

      if (!dados) {
        setErro('Complete seu perfil antes de começar.');
        return;
      }

      setLicoesSalvas(dados.licoes || {});
      setErro('');
    }

    referencia.on('value', receber, () => {
      setErro('Erro ao carregar o progresso.');
    });

    return () => referencia.off('value', receber);
  }, []);

  function obterStatus(id) {
    if (licoesSalvas[id]) {
      return licoesSalvas[id];
    }

    if (id === 1) return 'disponivel';

    const anterior = licoesSalvas[id - 1];

    if (anterior === 'concluida' || anterior === 'perfeita') {
      return 'disponivel';
    }

    return 'bloqueada';
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.mundo}>MUNDO 1</Text>
      <Text style={styles.titulo}>Vale das Variáveis</Text>

      <NajaMensagem
        imagem={require('../assets/naja/naja_professora.png')}
        fala="Acerte pelo menos 3 de 5 perguntas para avançar! Não fui eu que inventei essa regra... quer dizer, talvez."
      />

      {erro !== '' && (
        <Text style={styles.erro}>{erro}</Text>
      )}

      {licoes.map((licao) => (
        <CardLicao
          key={licao.id}
          titulo={licao.titulo}
          status={obterStatus(licao.id)}
          aoPressionar={() => {
            if (erro === '') aoAbrirLicao(licao.id);
          }}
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
  erro: {
    color: '#D65C65',
    backgroundColor: '#FCEAEC',
    padding: 12,
    borderRadius: 12,
    marginBottom: 15,
    textAlign: 'center',
  },
});
