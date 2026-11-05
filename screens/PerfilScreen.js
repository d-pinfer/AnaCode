import { useState, useEffect } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ScrollView, ActivityIndicator
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import firebase from '../config/config';
import NajaMensagem from '../components/NajaMensagem';

export default function PerfilScreen() {
  const usuario = firebase.auth().currentUser;

  const [perfil, setPerfil] = useState(null);
  const [nome, setNome] = useState('');
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    if (!usuario) {
      setCarregando(false);
      return;
    }

    const referencia = firebase.database()
      .ref('usuarios/' + usuario.uid);

    function receberDados(snapshot) {
      setPerfil(snapshot.val());
      setCarregando(false);
    }

    function receberErro() {
      setErro('Não foi possível carregar os dados.');
      setCarregando(false);
    }

    referencia.on('value', receberDados, receberErro);

    return () => referencia.off('value', receberDados);
  }, [usuario?.uid]);

  async function completarPerfil() {
    if (!nome.trim()) {
      setErro('Digite seu nome!');
      return;
    }

    try {
      await firebase.database()
        .ref('usuarios/' + usuario.uid)
        .set({
          nome: nome.trim(),
          email: usuario.email,
          xp: 0,
          nivel: 1
        });

      setErro('');
    } catch (e) {
      setErro('Erro ao salvar o perfil.');
    }
  }

  async function sair() {
    try {
      await firebase.auth().signOut();
    } catch (e) {
      setErro('Não foi possível sair da conta.');
    }
  }

  if (carregando) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator size="large" color="#348F75" />
      </View>
    );
  }

  const licoes = perfil?.licoes || {};

  const concluidas = Object.values(licoes).filter(
    status => status === 'concluida' || status === 'perfeita'
  ).length;

  return (
    <ScrollView
      style={styles.tela}
      contentContainerStyle={styles.container}
    >
      <Text style={styles.titulo}>Meu Perfil</Text>

      <NajaMensagem
        imagem={require('../assets/naja/naja_orgulhosa.png')}
        fala={
          (perfil?.xp || 0) >= 100
            ? 'Olha só esse XP! Estou começando a achar que você vai roubar meu emprego.'
            : 'Todo grande programador começa com uma linha de código. E uns errinhos também!'
        }
      />

      {perfil ? (
        <>
          <View style={styles.card}>
            <View style={styles.avatar}>
              <Ionicons
                name="person"
                size={45}
                color="#348F75"
              />
            </View>

            <Text style={styles.nome}>{perfil.nome}</Text>
            <Text style={styles.email}>{perfil.email}</Text>

            <Text style={styles.etiqueta}>
              Nível {perfil.nivel || 1}
            </Text>
          </View>

          <View style={styles.linha}>
            <View style={styles.cardPequeno}>
              <Ionicons name="flash" size={28} color="#348F75" />
              <Text style={styles.numero}>{perfil.xp || 0}</Text>
              <Text style={styles.legenda}>XP acumulado</Text>
            </View>

            <View style={styles.cardPequeno}>
              <Ionicons name="book" size={28} color="#348F75" />
              <Text style={styles.numero}>{concluidas}</Text>
              <Text style={styles.legenda}>Lições concluídas</Text>
            </View>
          </View>

          <View style={styles.card}>
            <Text style={styles.subtitulo}>Progresso do nível</Text>

            <Text style={styles.email}>
              {(perfil.xp || 0) % 100} / 100 XP
            </Text>

            <View style={styles.barra}>
              <View
                style={[
                  styles.progresso,
                  { width: `${(perfil.xp || 0) % 100}%` }
                ]}
              />
            </View>

            <Text style={styles.legenda}>
              Continue aprendendo para evoluir!
            </Text>
          </View>
        </>
      ) : (
        <View style={styles.card}>
          <Text style={styles.subtitulo}>
            Complete seu perfil
          </Text>

          <Text style={styles.legenda}>
            Sua conta existe, mas ainda não encontramos seus dados.
          </Text>

          <TextInput
            style={styles.campo}
            placeholder="Seu nome"
            placeholderTextColor="#647873"
            value={nome}
            onChangeText={setNome}
          />

          <TouchableOpacity
            style={styles.botao}
            onPress={completarPerfil}
          >
            <Text style={styles.textoBotao}>Salvar perfil</Text>
          </TouchableOpacity>
        </View>
      )}

      {erro !== '' && (
        <Text style={styles.erro}>{erro}</Text>
      )}

      <TouchableOpacity style={styles.botaoSair} onPress={sair}>
        <Ionicons
          name="log-out-outline"
          size={20}
          color="#D65C65"
        />
        <Text style={styles.textoSair}>Sair da conta</Text>
      </TouchableOpacity>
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
  centro: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF9F1',
  },
  titulo: {
    color: '#263D39',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  subtitulo: {
    color: '#263D39',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#E5EBE5',
  },
  avatar: {
    backgroundColor: '#E5F5EC',
    width: 85,
    height: 85,
    borderRadius: 45,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  nome: {
    color: '#263D39',
    fontSize: 24,
    fontWeight: 'bold',
  },
  email: {
    color: '#647873',
    fontSize: 14,
    marginTop: 8,
    marginBottom: 15,
    textAlign: 'center',
  },
  etiqueta: {
    color: '#348F75',
    backgroundColor: '#E5F5EC',
    padding: 10,
    borderRadius: 10,
    fontWeight: 'bold',
  },
  linha: {
    flexDirection: 'row',
    gap: 12,
  },
  cardPequeno: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#E5EBE5',
  },
  numero: {
    color: '#263D39',
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 10,
  },
  legenda: {
    color: '#647873',
    fontSize: 13,
    textAlign: 'center',
    marginTop: 5,
  },
  barra: {
    backgroundColor: '#E3E9E3',
    width: '100%',
    height: 12,
    borderRadius: 12,
    overflow: 'hidden',
    marginVertical: 10,
  },
  progresso: {
    height: '100%',
    backgroundColor: '#72CBA8',
  },
  campo: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E5EBE5',
    borderWidth: 1,
    borderRadius: 14,
    padding: 15,
    marginTop: 15,
    width: '100%',
    fontSize: 16,
    color: '#263D39',
  },
  botao: {
    backgroundColor: '#348F75',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    width: '100%',
    marginTop: 15,
  },
  textoBotao: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  erro: {
    backgroundColor: '#FCEAEC',
    color: '#D65C65',
    padding: 12,
    borderRadius: 10,
    textAlign: 'center',
    marginBottom: 15,
  },
  botaoSair: {
    backgroundColor: '#FCEAEC',
    padding: 16,
    borderRadius: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  textoSair: {
    color: '#D65C65',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
