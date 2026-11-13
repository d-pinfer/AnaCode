import { useState, useEffect } from 'react';
import {
  View, Text, ScrollView, StyleSheet, ActivityIndicator
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import firebase from '../config/config';
import NajaMensagem from '../components/NajaMensagem';

export default function ConquistasScreen() {
  const [perfil, setPerfil] = useState({});
  const [carregando, setCarregando] = useState(true);

  // Busca os dados do jogador.
  useEffect(() => {
    const usuario = firebase.auth().currentUser;
    if (!usuario) {
      setCarregando(false);
      return;
    }

    const ref = firebase.database().ref('usuarios/' + usuario.uid);

    function atualizar(snapshot) {
      setPerfil(snapshot.val() || {});
      setCarregando(false);
    }

    ref.on('value', atualizar, () => setCarregando(false));
    return () => ref.off('value', atualizar);
  }, []);

  // Calcula o progresso.
  const licoes = perfil.licoes || {};
  const estatisticas = perfil.estatisticas || {};
  const xp = Number(perfil.xp) || 0;

  const concluidas = [1, 2, 3, 4, 5].filter(id =>
    ['concluida', 'perfeita'].includes(licoes[id])
  ).length;

  const perfeitas = [1, 2, 3, 4, 5].filter(id =>
    licoes[id] === 'perfeita'
  ).length;

  const acertos = Number(estatisticas.acertos) || 0;
  const erros = Number(estatisticas.erros) || 0;

  // As 15 conquistas.
  const conquistas = [
    { nome: 'Primeiros Passos', descricao: 'Conclua sua primeira lição.', atual: concluidas, meta: 1, icone: 'footsteps', raridade: 'Bronze' },
    { nome: 'Aquecendo os Bits', descricao: 'Conclua 3 lições.', atual: concluidas, meta: 3, icone: 'flame', raridade: 'Bronze' },
    { nome: 'Explorador do Vale', descricao: 'Conclua as 5 lições.', atual: concluidas, meta: 5, icone: 'map', raridade: 'Bronze' },
    { nome: 'Na Mosca!', descricao: 'Acerte sua primeira pergunta.', atual: acertos, meta: 1, icone: 'locate', raridade: 'Bronze' },
    { nome: 'Errar é Humano', descricao: 'Tenha sua primeira resposta errada.', atual: erros, meta: 1, icone: 'heart-dislike', raridade: 'Bronze' },

    { nome: 'Conhecimento Acumulado', descricao: 'Acerte 10 perguntas.', atual: acertos, meta: 10, icone: 'school', raridade: 'Prata' },
    { nome: 'Programador Dedicado', descricao: 'Acerte 25 perguntas.', atual: acertos, meta: 25, icone: 'book', raridade: 'Prata' },
    { nome: 'Mestre das Respostas', descricao: 'Acerte 50 perguntas.', atual: acertos, meta: 50, icone: 'ribbon', raridade: 'Prata' },
    { nome: 'Caçador de Bugs', descricao: 'Acumule 10 erros.', atual: erros, meta: 10, icone: 'bug', raridade: 'Prata' },
    { nome: 'Colecionador de Bugs', descricao: 'Acumule 20 erros.', atual: erros, meta: 20, icone: 'bug-outline', raridade: 'Prata' },

    { nome: 'Primeiros 50 XP', descricao: 'Acumule 50 XP.', atual: xp, meta: 50, icone: 'flash', raridade: 'Ouro' },
    { nome: 'Primeiros 100 XP', descricao: 'Acumule 100 XP.', atual: xp, meta: 100, icone: 'flash', raridade: 'Ouro' },
    { nome: 'Lenda do XP', descricao: 'Acumule 200 XP.', atual: xp, meta: 200, icone: 'trophy', raridade: 'Ouro' },
    { nome: 'Gabaritei!', descricao: 'Gabarite uma lição.', atual: perfeitas, meta: 1, icone: 'star', raridade: 'Ouro' },
    { nome: 'Perfeccionista', descricao: 'Gabarite todas as 5 lições.', atual: perfeitas, meta: 5, icone: 'sparkles', raridade: 'Ouro' }
  ];

  const obtidas = conquistas.filter(c => c.atual >= c.meta).length;
  const platina = obtidas === 15;

  const cores = {
    Bronze: '#AD754F',
    Prata: '#78848A',
    Ouro: '#B78A35'
  };

  if (carregando) {
    return (
      <View style={styles.carregando}>
        <ActivityIndicator size="large" color="#348F75" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.tela} contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Conquistas</Text>
      <Text style={styles.subtitulo}>Seu legado como programador!</Text>

      <NajaMensagem
        imagem={require('../assets/naja/naja_orgulhosa.png')}
        fala={platina
          ? 'Você conquistou a Platina! Até eu estou impressionada!'
          : 'Um programador coleciona bugs... e troféus!'}
      />

      <View style={styles.resumo}>
        <Ionicons name="trophy" size={35} color="#B78A35" />
        <Text style={styles.contador}>{obtidas + (platina ? 1 : 0)} / 16</Text>
        <Text style={styles.subtitulo}>Troféus desbloqueados</Text>

        <View style={styles.barra}>
          <View style={[styles.progresso, {
            width: `${(obtidas + (platina ? 1 : 0)) / 16 * 100}%`
          }]} />
        </View>
      </View>

      {conquistas.map((c, i) => {
        const completa = c.atual >= c.meta;

        return (
          <View key={i} style={styles.card}>
            <View style={styles.icone}>
              <Ionicons
                name={c.icone}
                size={27}
                color={completa ? cores[c.raridade] : '#A5ACA8'}
              />
            </View>

            <View style={styles.info}>
              <Text style={styles.nome}>{c.nome}</Text>
              <Text style={styles.descricao}>{c.descricao}</Text>
              <Text style={[styles.estado, {
                color: completa ? '#348F75' : '#647873'
              }]}>
                {completa ? 'Conquistada!' : `${Math.min(c.atual, c.meta)} / ${c.meta}`}
              </Text>
            </View>

            <Ionicons
              name={completa ? 'checkmark-circle' : 'lock-closed'}
              size={22}
              color={completa ? '#348F75' : '#A5ACA8'}
            />
          </View>
        );
      })}

      <View style={styles.platina}>
        <Ionicons name="diamond" size={40} color={platina ? '#B78A35' : '#A5ACA8'} />
        <Text style={styles.nome}>Platina Anacode</Text>
        <Text style={styles.descricao}>Desbloqueie todas as outras 15 conquistas.</Text>
        <Text style={styles.estado}>
          {platina ? 'PLATINA DESBLOQUEADA!' : `${obtidas} / 15`}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1, backgroundColor: '#FFF9F1' },
  container: { padding: 20, paddingBottom: 40 },
  carregando: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#FFF9F1' },
  titulo: { fontSize: 28, fontWeight: 'bold', color: '#263D39' },
  subtitulo: { fontSize: 14, color: '#647873', marginTop: 5 },
  resumo: { backgroundColor: '#FFFFFF', borderRadius: 20, padding: 20, alignItems: 'center', marginVertical: 15 },
  contador: { fontSize: 30, fontWeight: 'bold', color: '#263D39', marginTop: 5 },
  barra: { width: '100%', height: 9, backgroundColor: '#E3E9E3', borderRadius: 10, marginTop: 15, overflow: 'hidden' },
  progresso: { height: '100%', backgroundColor: '#72CBA8' },
  card: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 15, marginBottom: 10, flexDirection: 'row', alignItems: 'center', gap: 12 },
  icone: { width: 50, height: 50, borderRadius: 12, backgroundColor: '#F5F5F5', justifyContent: 'center', alignItems: 'center' },
  info: { flex: 1 },
  nome: { fontSize: 16, fontWeight: 'bold', color: '#263D39' },
  descricao: { fontSize: 13, color: '#647873', marginTop: 4 },
  estado: { fontSize: 12, fontWeight: 'bold', marginTop: 6 },
  platina: { backgroundColor: '#FFFBF0', borderWidth: 1, borderColor: '#E9C978', borderRadius: 20, padding: 20, alignItems: 'center', marginTop: 15 }
});