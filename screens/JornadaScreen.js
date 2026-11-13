import { useState, useEffect } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import firebase from '../config/config';
import { aulas } from '../data/aulas';
import NajaMensagem from '../components/NajaMensagem';

export default function JornadaScreen({ aoAbrirLicao }) {
  const [licoes, setLicoes] = useState({});

  useEffect(() => {
    const usuario = firebase.auth().currentUser;
    if (!usuario) return;

    const ref = firebase.database().ref('usuarios/' + usuario.uid + '/licoes');

    function atualizar(snapshot) {
      setLicoes(snapshot.val() || {});
    }

    ref.on('value', atualizar);
    return () => ref.off('value', atualizar);
  }, []);

  const concluidas = aulas.filter(aula =>
    licoes[aula.id] === 'concluida' || licoes[aula.id] === 'perfeita'
  ).length;

  return (
    <ScrollView style={styles.tela} contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Sua Jornada</Text>
      <Text style={styles.subtitulo}>Cada lição é uma nova descoberta!</Text>

      <NajaMensagem
        imagem={require('../assets/naja/naja_professora.png')}
        fala="Bem-vindo ao Vale das Variáveis! Acerte pelo menos 3 perguntas para avançar."
      />

      <View style={styles.mundo}>
        <Text style={styles.mundoTitulo}>Mundo 1 — Vale das Variáveis</Text>
        <Text style={styles.progresso}>
          {concluidas} de {aulas.length} lições concluídas
        </Text>

        <View style={styles.barra}>
          <View style={[styles.preenchimento, {
            width: `${concluidas / aulas.length * 100}%`
          }]} />
        </View>
      </View>

      {aulas.map(aula => {
        const status = licoes[aula.id];
        const concluida = status === 'concluida' || status === 'perfeita';

        const bloqueada = !concluida && aula.id > 1 &&
          licoes[aula.id - 1] !== 'concluida' &&
          licoes[aula.id - 1] !== 'perfeita';

        let mensagem = 'Disponível';
        let icone = 'play-circle';
        let cor = '#348F75';
        let fundo = '#FFFFFF';

        if (status === 'perfeita') {
          mensagem = 'Gabaritada';
          icone = 'star';
          cor = '#B78A35';
          fundo = '#FFF3D7';
        } else if (concluida) {
          mensagem = 'Concluída';
          icone = 'checkmark-circle';
          fundo = '#E5F5EC';
        } else if (bloqueada) {
          mensagem = 'Bloqueada';
          icone = 'lock-closed';
          cor = '#A5ACA8';
          fundo = '#F0F2F0';
        }

        return (
          <TouchableOpacity
            key={aula.id}
            style={[styles.card, { backgroundColor: fundo }]}
            onPress={() => aoAbrirLicao(aula.id)}
            disabled={bloqueada}
          >
            <View style={styles.numero}>
              <Text style={styles.numeroTexto}>{aula.id}</Text>
            </View>

            <View style={styles.info}>
              <Text style={styles.cardTitulo}>{aula.titulo}</Text>
              <Text style={styles.descricao}>{aula.descricao}</Text>
              <Text style={[styles.status, { color: cor }]}>
                {mensagem}
              </Text>
            </View>

            <Ionicons name={icone} size={25} color={cor} />
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1, backgroundColor: '#FFF9F1' },
  container: { padding: 20, paddingBottom: 40 },
  titulo: { fontSize: 28, fontWeight: 'bold', color: '#263D39' },
  subtitulo: { fontSize: 15, color: '#647873', marginTop: 5 },
  mundo: { backgroundColor: '#E5F5EC', borderRadius: 20, padding: 20, marginVertical: 20 },
  mundoTitulo: { fontSize: 20, fontWeight: 'bold', color: '#263D39' },
  progresso: { color: '#348F75', marginTop: 10 },
  barra: { height: 10, backgroundColor: '#FFFFFF', borderRadius: 10, marginTop: 12, overflow: 'hidden' },
  preenchimento: { height: '100%', backgroundColor: '#348F75' },
  card: { borderRadius: 20, padding: 16, marginBottom: 12, flexDirection: 'row', alignItems: 'center', gap: 12, borderWidth: 1, borderColor: '#E5EBE5' },
  numero: { width: 42, height: 42, borderRadius: 12, backgroundColor: '#E5F5EC', justifyContent: 'center', alignItems: 'center' },
  numeroTexto: { fontSize: 18, fontWeight: 'bold', color: '#348F75' },
  info: { flex: 1 },
  cardTitulo: { fontSize: 16, fontWeight: 'bold', color: '#263D39' },
  descricao: { fontSize: 13, color: '#647873', marginTop: 3 },
  status: { fontSize: 12, fontWeight: 'bold', marginTop: 6 }
});