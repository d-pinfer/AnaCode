import { useState, useEffect } from 'react';
import {
  View, Text, ScrollView, StyleSheet, Alert, ActivityIndicator
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import firebase from '../config/config';

import Botao from '../components/Botao';
import NajaMensagem from '../components/NajaMensagem';

export default function PerfilScreen() {
  const [perfil, setPerfil] = useState({});
  const [carregando, setCarregando] = useState(true);

  // Busca os dados do usuário.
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

    function erro() {
      setCarregando(false);
      Alert.alert('Erro', 'Não foi possível carregar o perfil.');
    }

    ref.on('value', atualizar, erro);
    return () => ref.off('value', atualizar);
  }, []);

  // Calcula a evolução.
  const xp = Number(perfil.xp) || 0;
  const nivel = Math.floor(xp / 100) + 1;
  const concluidas = Object.values(perfil.licoes || {}).filter(
    licao => licao === 'concluida' || licao === 'perfeita'
  ).length;

  // Sai da conta.
  async function sair() {
    try {
      await firebase.auth().signOut();
    } catch (erro) {
      Alert.alert('Erro', 'Não foi possível sair da conta.');
    }
  }

  if (carregando) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator size="large" color="#348F75" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.tela} contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Meu Perfil</Text>

      <NajaMensagem
        imagem={require('../assets/naja/naja_orgulhosa.png')}
        fala="Olha só até onde você chegou! Continue estudando e evoluindo. Estou de olho no seu progresso!"
      />

      <View style={styles.card}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={45} color="#348F75" />
        </View>

        <Text style={styles.nome}>{perfil.nome || 'Programador'}</Text>
        <Text style={styles.email}>
          {perfil.email || firebase.auth().currentUser?.email}
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.secao}>Seu progresso</Text>

        <View style={styles.linha}>
          <View style={styles.item}>
            <Ionicons name="star" size={25} color="#F4BF62" />
            <Text style={styles.valor}>{nivel}</Text>
            <Text style={styles.legenda}>Nível</Text>
          </View>

          <View style={styles.item}>
            <Ionicons name="flash" size={25} color="#348F75" />
            <Text style={styles.valor}>{xp}</Text>
            <Text style={styles.legenda}>XP</Text>
          </View>

          <View style={styles.item}>
            <Ionicons name="book" size={25} color="#348F75" />
            <Text style={styles.valor}>{concluidas}</Text>
            <Text style={styles.legenda}>Lições</Text>
          </View>
        </View>

        <Text style={styles.progressoTexto}>
          Próximo nível: {xp % 100} / 100 XP
        </Text>

        <View style={styles.barra}>
          <View style={[styles.preenchimento, { width: `${xp % 100}%` }]} />
        </View>
      </View>

      <Botao
        titulo="Sair da conta"
        cor="#FCEAEC"
        corTexto="#D65C65"
        onPress={sair}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1, backgroundColor: '#FFF9F1' },
  centro: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#FFF9F1' },
  container: { padding: 20, paddingBottom: 40 },
  titulo: { fontSize: 28, fontWeight: 'bold', color: '#263D39' },
  card: { backgroundColor: '#FFFFFF', borderRadius: 20, padding: 20, marginVertical: 10, alignItems: 'center' },
  avatar: { width: 90, height: 90, borderRadius: 45, backgroundColor: '#E5F5EC', alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  nome: { fontSize: 22, fontWeight: 'bold', color: '#263D39' },
  email: { color: '#647873', marginTop: 5 },
  secao: { fontSize: 18, fontWeight: 'bold', color: '#263D39', alignSelf: 'flex-start', marginBottom: 20 },
  linha: { flexDirection: 'row', justifyContent: 'space-around', width: '100%' },
  item: { alignItems: 'center' },
  valor: { fontSize: 24, fontWeight: 'bold', color: '#263D39', marginTop: 7 },
  legenda: { fontSize: 13, color: '#647873' },
  progressoTexto: { color: '#647873', marginTop: 25, alignSelf: 'flex-start' },
  barra: { height: 10, borderRadius: 10, backgroundColor: '#E3E9E3', width: '100%', marginTop: 10, overflow: 'hidden' },
  preenchimento: { height: '100%', backgroundColor: '#72CBA8' }
});